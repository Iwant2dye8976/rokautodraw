const PASSWORD_TAB_SELECTORS = [
    "#rc-tabs-0-tab-P",
    '[id$="-tab-P"]',
];
const PASSWORD_INPUT_SELECTOR = "#plogin_password";
const STORE_CONFIG = {
    lilithstore: {
        passportOrigin: "https://passport-global.lilith.com",
        storeOrigin: "https://store.lilith.com",
        storePath: "/rok",
    },
    plutomall: {
        passportOrigin: "https://passport.pup.vn",
        storeOrigin: "https://www.plutomall.com.vn",
        storePath: "/rok/vn",
    },
};

function delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

function checkAndSkipTour() {
    const skipTourBtn = document.querySelector("#skipTourBtn");
    if (skipTourBtn) {
        try {
            skipTourBtn.click();
            console.log("[LilithDraw] Clicked #skipTourBtn");
        } catch (e) {
            console.warn("[LilithDraw] Failed to click #skipTourBtn:", e);
        }
        return true;
    }
    return false;
}

function findPasswordTab() {
    checkAndSkipTour();
    for (const selector of PASSWORD_TAB_SELECTORS) {
        const tab = document.querySelector(selector);
        if (tab) return tab;
    }
    return [...document.querySelectorAll('[role="tab"], [id*="-tab-"]')]
        .find(tab => /mật khẩu|password/i.test(tab.textContent || "")) || null;
}

function waitForElement(selectorOrFinder, timeoutMs = 20000) {
    const findElement = typeof selectorOrFinder === "function"
        ? selectorOrFinder
        : () => document.querySelector(selectorOrFinder);

    return new Promise(resolve => {
        let settled = false;
        const observer = new MutationObserver(check);
        const timeout = setTimeout(() => finish(null), timeoutMs);

        function finish(element) {
            if (settled) return;
            settled = true;
            clearTimeout(timeout);
            observer.disconnect();
            resolve(element);
        }

        function check() {
            const element = findElement();
            if (element) finish(element);
        }

        check();
        if (!settled) {
            observer.observe(document, {
                childList: true,
                subtree: true,
                attributes: true,
            });
        }
    });
}

function findPasswordPanel() {
    const passwordInput = document.querySelector(PASSWORD_INPUT_SELECTOR);
    return passwordInput?.closest('[role="tabpanel"]') || null;
}

function setInputValue(input, value) {
    const setter = Object.getOwnPropertyDescriptor(
        HTMLInputElement.prototype,
        "value"
    )?.set;
    if (!setter) throw new Error("Could not set login credentials");
    setter.call(input, value);
    input.dispatchEvent(new Event("input", { bubbles: true }));
    input.dispatchEvent(new Event("change", { bubbles: true }));
}

const PASSWORD_LOGIN_ENDPOINT = "/api/v2/passport-login/password";
let latestApiResponse = null;
window.addEventListener("message", event => {
    if (event.source !== window) return;
    if (event.data?.type !== "ROK_PASSPORT_API_RESPONSE") return;
    const url = String(event.data?.url || "");
    if (url.includes(PASSWORD_LOGIN_ENDPOINT)) {
        latestApiResponse = event.data;
    }
});

function parsePassportLoginResponse(response) {
    if (!response || typeof response !== "object") return null;
    const status = Number(response.status);
    const data = response.data && typeof response.data === "object" ? response.data : null;
    const rawCode = data?.code ?? data?.ret ?? data?.err_code ?? data?.error_code;
    const code = rawCode !== undefined && rawCode !== null && rawCode !== "" ? Number(rawCode) : NaN;
    const nestedRawCode = data?.data?.err_code ?? data?.data?.error_code ?? data?.data?.code;
    const nestedCode = nestedRawCode !== undefined && nestedRawCode !== null && nestedRawCode !== "" ? Number(nestedRawCode) : NaN;
    const msg = String(
        data?.msg || data?.message || data?.err_msg || data?.error_description || data?.error || ""
    ).trim();

    const isHttpError = Number.isFinite(status) && status >= 400;
    const isCodeError = Number.isFinite(code) && code !== 0 && code !== 200;
    const isNestedError = Number.isFinite(nestedCode) && nestedCode !== 0 && nestedCode !== 200;
    const isPasswordErrorText = /incorrect|wrong|invalid.{0,15}password|password.{0,15}(error|wrong|incorrect|invalid|validate failed)|sai mật khẩu|mật khẩu không đúng|密码错误|账号或密码错误/i.test(msg);

    if (code === 100024 || isHttpError || isCodeError || isNestedError || isPasswordErrorText) {
        const errCode = isCodeError ? code : (isNestedError ? nestedCode : status);
        return {
            success: false,
            error: msg || (code === 100024 ? "Incorrect password (code 100024)" : Number.isFinite(errCode) ? `Login failed (code ${errCode})` : "Incorrect password"),
        };
    }
    if (Number.isFinite(code) && (code === 0 || code === 200)) {
        return { success: true };
    }
    return null;
}

function getInPageLoginError(passwordPanel) {
    const selectors = '[role="alert"], [aria-live="assertive"], .ant-form-item-explain-error, .ant-message-error';
    const candidates = [
        ...(passwordPanel ? passwordPanel.querySelectorAll(selectors) : []),
        ...document.querySelectorAll('.ant-message-error, [role="alert"]'),
    ];
    for (const el of candidates) {
        if (el.getClientRects().length === 0) continue;
        const text = el.textContent?.trim();
        if (text) return text;
    }
    return null;
}

async function waitForLoginResult(passwordPanel, timeoutMs = 15000) {
    const deadline = Date.now() + timeoutMs;
    while (Date.now() < deadline) {
        if (latestApiResponse) {
            const parsed = parsePassportLoginResponse(latestApiResponse);
            if (parsed) return parsed;
            latestApiResponse = null;
        }

        const domError = getInPageLoginError(passwordPanel);
        if (domError) {
            return { success: false, error: domError };
        }

        await delay(200);
    }
    return { success: false, error: "Login request timed out without confirmation" };
}

async function reportFinished(success, error) {
    try {
        await chrome.runtime.sendMessage({ action: "reloginFinished", success, error });
    } catch (err) {
        console.error("[LilithDraw] Could not report relogin result:", err.message);
    }
}

(async () => {
    if (checkAndSkipTour()) {
        await delay(300);
    }

    let mall;
    try {
        let credentials;
        try {
            const response = await chrome.runtime.sendMessage({ action: "getReloginCredentials" });
            if (response?.code === "NO_SESSION") {
                credentials = null;
            } else if (response?.error) {
                throw new Error(response.error);
            } else {
                credentials = response;
            }
        } catch (err) {
            throw new Error(err.message);
        }

        if (!credentials) return;
        mall = credentials.mall;
        const config = STORE_CONFIG[mall];
        if (!config || location.origin !== config.passportOrigin) {
            throw new Error("Login page does not match store being processed.");
        }
        if (!credentials.username || !credentials.password) {
            throw new Error(`Missing username or password for ${mall === "lilithstore" ? "Lilith Store" : "Plutomall"}`);
        }

        const passwordTab = await waitForElement(findPasswordTab);
        if (!passwordTab) throw new Error("Could not find password login tab on passport.");
        checkAndSkipTour();
        passwordTab.click();

        const passwordPanel = await waitForElement(findPasswordPanel);
        if (!passwordPanel) throw new Error("Password tab selected but form did not appear.");
        const username = await waitForElement(() =>
            passwordPanel.querySelector('#plogin_username') ||
            passwordPanel.querySelector('#plogin_account') ||
            passwordPanel.querySelector('input[name="username"]') ||
            passwordPanel.querySelector('input[name="account"]') ||
            passwordPanel.querySelector('input[autocomplete="username"]') ||
            passwordPanel.querySelector('input[placeholder*="địa chỉ e-mail" i]') ||
            passwordPanel.querySelector('input[placeholder*="email" i]') ||
            passwordPanel.querySelector('input[placeholder*="tài khoản" i]') ||
            passwordPanel.querySelector('input[type="email"]') ||
            passwordPanel.querySelector('input[type="text"]')
        );
        const password = passwordPanel.querySelector(PASSWORD_INPUT_SELECTOR);
        if (!username || !password) throw new Error("Could not find email or password input on passport.");

        const termsCheckbox = passwordPanel.querySelector('input[type="checkbox"]');
        if (!termsCheckbox) throw new Error("Could not find terms agreement checkbox.");
        if (!termsCheckbox.checked) {
            const termsLabel = termsCheckbox.closest("label");
            if (!termsLabel) throw new Error("Could not find terms agreement checkbox label.");
            termsLabel.click();
        }

        setInputValue(username, credentials.username);
        setInputValue(password, credentials.password);

        const submit = passwordPanel.querySelector('button[type="submit"]');
        if (!submit) throw new Error("Could not find submit button in password tab.");
        await delay(600);
        latestApiResponse = null;
        submit.click();
        const outcome = await waitForLoginResult(passwordPanel, 15000);
        if (!outcome.success) {
            await reportFinished(false, outcome.error);
        }
    } catch (error) {
        console.error("[LilithDraw] Store auto-login failed:", error);
        if (mall) reportFinished(false, error.message);
    }
})();
