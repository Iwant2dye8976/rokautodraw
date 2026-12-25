// Pure helpers shared by background.js (importScripts), popup.js (<script>) and test.js (require).

const SUPPORTED_LANGUAGES = ["en", "vi"];
const DEFAULT_LANGUAGE = "en";

function normalizeLanguage(lang) {
    return lang === "vi" ? "vi" : "en";
}

const REWARDS_BY_ID = {
    "1986632021321089024": { en: "200 Gems", vi: "200 Đá Quý", points: 200 },
    "1986631915360387072": { en: "3-Hour Speedup", vi: "Tăng tốc 3 giờ", points: 300 },
    "1986631781406900224": { en: "8-Hour Speedup", vi: "Tăng tốc 8 giờ", points: 600 },
    "1986631671386112000": { en: "500 Gems", vi: "500 Đá Quý", points: 500 },
    "1986631555921117184": { en: "Equipment Material Choice Chest", vi: "Rương Tự Chọn Vật Liệu Trang Bị", points: 1400 },
    "1986631409741234176": { en: "24-Hour Speedup", vi: "Tăng tốc 24 giờ", points: 1500 },
    "1986631205541543936": { en: "2,000 Gems", vi: "2.000 Đá Quý", points: 2000 },
};

const REWARD_NAME_TO_ENTRY = {};
for (const entry of Object.values(REWARDS_BY_ID)) {
    REWARD_NAME_TO_ENTRY[entry.en] = entry;
    REWARD_NAME_TO_ENTRY[entry.vi] = entry;
}

function getRewardIdByName(name) {
    const str = String(name ?? "").trim();
    if (!str) return null;
    const entry = REWARD_NAME_TO_ENTRY[str];
    if (entry) {
        for (const [id, e] of Object.entries(REWARDS_BY_ID)) {
            if (e === entry || e.en === entry.en) return id;
        }
    }
    for (const [id, e] of Object.entries(REWARDS_BY_ID)) {
        if (e.en.toLowerCase() === str.toLowerCase() || e.vi.toLowerCase() === str.toLowerCase()) return id;
    }
    return null;
}

function getRewardNameById(rewardId, lang = DEFAULT_LANGUAGE) {
    const entry = REWARDS_BY_ID[String(rewardId ?? "")];
    if (!entry) return null;
    return entry[normalizeLanguage(lang)];
}

function translateRewardName(rawName, lang = DEFAULT_LANGUAGE) {
    const str = String(rawName ?? "");
    const targetLang = normalizeLanguage(lang);
    const entry = REWARD_NAME_TO_ENTRY[str];
    if (entry) return entry[targetLang];
    const fallbackMatch = str.match(/^(?:Phần thưởng|Reward)\s+(.+)$/i);
    if (fallbackMatch) {
        return targetLang === "vi" ? `Phần thưởng ${fallbackMatch[1]}` : `Reward ${fallbackMatch[1]}`;
    }
    return str;
}

function normalizeTranslatedRewards(rewardsMap, lang = DEFAULT_LANGUAGE) {
    const normalized = {};
    if (!rewardsMap || typeof rewardsMap !== "object") return normalized;
    for (const [rawName, rawCount] of Object.entries(rewardsMap)) {
        const count = Number(rawCount) || 0;
        if (count <= 0) continue;
        const translated = translateRewardName(rawName, lang);
        normalized[translated] = (normalized[translated] || 0) + count;
    }
    return normalized;
}

const TRANSLATIONS = {
    en: {
        // Header & Navigation
        storeSelectAria: "Select store",
        switchThemeToDark: "Switch to dark mode",
        switchThemeToLight: "Switch to light mode",
        switchLangTitle: "Switch language to Tiếng Việt",
        accountLabel: "Account",
        activeAccountAria: "Selected account",
        captureBtnTitle: "Log in and get token for selected account",
        captureBtn: "Get Token",
        gettingToken: "Logging in...",
        refreshCharsTitle: "Refresh character list",
        refreshCharsAria: "Refresh",
        navDraw: "Draw",
        navAnalytics: "Luck",
        navAutomation: "Auto",
        navSystem: "System",
        mainNavAria: "Main navigation",

        // Tab 1: Draw Deck
        heroDrawAria: "Lucky draw actions",
        drawsRemaining: "{count} draws left",
        drawsRemainingPlaceholder: "- draws left",
        noToken: "No token",
        tokenExpired: "Token expired",
        tokenInvalid: "Invalid token",
        tokenOk: "Token OK",
        tokenOkRemaining: "Token OK ({days}d {hours}h left)",
        tokenSaved: "Token saved",
        drawNowBtn: "Draw this account",
        drawingBtn: "Drawing…",
        drawAllBtn: "Draw all",
        drawingAllBtn: "Drawing all…",
        rosterFilterAria: "Character filters",
        charSearchPlaceholder: "Search name, ID, or server…",
        charSearchAria: "Search characters",
        clearSearchAria: "Clear search",
        favFilterTitle: "Only draw favorite characters",
        favFilterLabel: "Favorites",
        toggleOn: "On",
        toggleOff: "Off",
        charListAria: "Character list",
        loading: "Loading…",
        loadingData: "Loading data…",
        refreshing: "Refreshing…",
        noCharsFound: "No characters found",
        noMatchingChars: "No matching characters found",
        unknownName: "Unknown name",
        viewCharHistoryAria: "View draw history for {name}",
        removeFavorite: "Remove from favorites",
        addFavorite: "Add to favorites",
        copyCharInfo: "Copy character ID and name",
        copied: "Copied",
        copiedCharInfoAria: "Copied character info",
        copyCharInfoError: "Could not copy character info",
        noDataCapturePrompt: "No data yet — click Get Token",
        clickRefreshToLoadChars: "Click Refresh to load characters",
        connectionError: "Connection error",
        extensionConnectionError: "Extension connection error",
        responseError: "Response error",
        extensionEmptyResponse: "Extension returned no data",
        tokenExpiredReloginPrompt: "Token expired. Please click Get Token to log in again.",
        readDataError: "Error reading data: {error}",
        loadFavoritesError: "Could not load favorite characters: {error}",
        updateFavoriteError: "Could not update favorite: {error}",
        saveSettingError: "Could not save setting: {error}",
        openStoreSuccess: "Store opened; token will be captured automatically",
        openStoreError: "Could not open store: {error}",
        refreshError: "Could not refresh: {error}",
        drawError: "Could not start draw: {error}",
        popupInitError: "Could not initialize popup: {error}",
        startingDraw: "Starting lucky draw...",
        startingDrawAll: "Starting sequential draw for all accounts...",
        checkCompleteNoDraws: "Check complete: no draws remaining.",

        // Character History Detail View
        backBtn: "Back",
        drawHistoryTitle: "Draw History",
        exportCsvTitle: "Export CSV file",
        exportCsvBtn: "Export CSV",
        rewardsReceivedHead: "Rewards Received",
        noHistoryToExport: "No draw history to export.",
        noDrawHistory: "No draw history yet",
        invalidHistoryResponse: "Invalid history response",
        csvHistoryNo: "No.",
        csvHistoryTime: "Time",
        csvHistoryCharacter: "Character",
        csvHistoryServer: "Server",
        csvHistoryReward: "Reward",
        csvHistoryQuantity: "Quantity",
        csvHistoryRewardId: "Reward ID",
        errorPrefix: "Error: {error}",

        // Tab 2: Analytics & Leaderboard
        rewardSummaryTitle: "Reward Statistics",
        statsScopeAria: "Statistics scope",
        statsWeekly: "This Week",
        statsAllTime: "All Time",
        noRewardsWeekly: "No rewards won this week yet.",
        noRewardsAllTime: "No reward statistics yet.",
        leaderboardTitle: "Weekly Luck Leaderboard",
        leaderboardMeta: "Resets Friday 00:05 UTC",
        shareLeaderboardTitle: "Share Leaderboard",
        shareBtn: "Share",
        shareModalTitle: "Weekly Luck Leaderboard",
        copyImageBtn: "Copy Image",
        downloadImageBtn: "Download PNG",
        sendWebhookImageBtn: "Send to Webhook",
        autoSendWebhooksToggle: "Auto-send to Webhooks",
        autoSendWebhooksDesc: "Send podium card every Friday at 00:05 UTC reset",
        channelDiscord: "Discord",
        channelTelegram: "Telegram",
        imageCopied: "Leaderboard image copied to clipboard!",
        imageCopyFailed: "Could not copy image: {error}",
        webhookImageSent: "Leaderboard image sent to {count} webhook(s)!",
        webhookImageFailed: "Failed to send image: {error}",
        noWebhooksConfigured: "No webhooks configured. Please configure in the Automation tab.",
        podiumDrawsRemainingError: "Cannot send podium: some accounts still have draws remaining.",
        top3Podium: "Top 3 Podium",
        runnersUp: "Runners-up",
        exportSuccess: "Leaderboard PNG downloaded successfully!",
        noLeaderboardData: "No luck data for this week yet.",
        pointsSuffix: "{score} pts",
        clearRewardsBtn: "Clear stats",
        noRewardsToExport: "No rewards to export.",
        confirmClearRewards: "Are you sure you want to clear all reward statistics?",
        csvScope: "Scope",
        csvReward: "Reward",
        csvQuantity: "Quantity",
        csvWeekPrefix: "Week {week}",
        csvAllTime: "All Time",
        csvRank: "Rank",
        csvCharacter: "Character",
        csvServer: "Server",
        csvLuckScore: "Luck Score",
        csvRewardDetails: "Reward Breakdown",

        // Tab 3: Automation & Accounts
        autoCheckTitle: "Auto Check Schedule",
        autoCheckModeAria: "Select check mode",
        modeUtcReset: "By UTC Reset",
        modeCustomInterval: "Custom Interval",
        utcResetDayLabel: "Target reset day",
        utcDayFriday: "Friday (RoK Event Reset)",
        utcDayEveryday: "Everyday (Daily 00:05 UTC)",
        utcDayMonday: "Every Monday",
        utcDaySunday: "Every Sunday",
        utcResetNote: "Runs at 00:05 UTC (proactively refreshes tokens at 23:50 UTC). Automatically catches up if the browser opens late.",
        intervalMinutesLabel: "Interval between checks (minutes)",
        intervalPresetsAria: "Preset check intervals",
        preset1hTitle: "1 hour (60 mins - 24x/day)",
        preset2hTitle: "2 hours (120 mins - 12x/day)",
        preset3hTitle: "3 hours (180 mins - 8x/day)",
        preset4hTitle: "4 hours (240 mins - 6x/day)",
        preset6hTitle: "6 hours (360 mins - 4x/day)",
        preset8hTitle: "8 hours (480 mins - 3x/day)",
        preset12hTitle: "12 hours (720 mins - 2x/day)",
        preset24hTitle: "24 hours (1440 mins - 1x/day)",
        autoCheckEnabledStatus: "Automatic check enabled.",
        autoCheckDisabledStatus: "Automatic check disabled.",
        updateSettingError: "Could not update setting: {error}",
        intervalSavedStatus: "Check interval set to every {minutes} min{hourText}.",
        intervalHoursSuffix: " ({hours} hr)",
        intervalSaveError: "Could not save check interval: {error}",
        intervalValidationError: "Check interval must be a whole number of minutes (1 or greater).",

        autoReloginTitle: "Accounts & Auto-Relogin",
        storeLoginTabsAria: "Store login configuration",
        addAccountBtn: "+ Add account",
        accountIsolationNote: "Each account maintains its own token and draw data.",
        saveLoginBtn: "Save credentials",
        clearLoginBtn: "Delete all",
        testPlutoAccountsBtn: "Check all Pluto",
        testLilithAccountsBtn: "Check all Lilith",
        testPlutoReloginBtn: "Relogin Pluto",
        testLilithReloginBtn: "Relogin Lilith",
        testPlutoReloginTitle: "Test selected Plutomall account",
        testLilithReloginTitle: "Test selected Lilith Store account",
        accountItemTitle: "Account {index}",
        accountItemTitleWithUser: "Account {index} ({username})",
        expandAccount: "Expand Account {index}",
        collapseAccount: "Collapse Account {index}",
        removeAccountTitle: "Remove account",
        storeAccountLabel: "{store} Account",
        passwordLabel: "Password",
        showPassword: "Show password",
        hidePassword: "Hide password",
        unnamedAccount: "Unnamed account",
        accountIncompleteError: "Every {store} account must have both a username and a password.",
        saveAccountError: "Could not save account: {error}",
        autoReloginDisabledStatus: "Auto-relogin disabled. Saved credentials are kept.",
        autoReloginEnabledStatus: "Auto-relogin enabled for {store} using saved credentials.",
        autoReloginNoCredsStatus: "No saved {store} credentials yet. Add an account and click Save credentials.",
        accountsSavedAutoStatus: "Accounts saved. Auto check will process accounts sequentially.",
        credentialsSavedStatus: "Login credentials saved.",
        saveGenericError: "Could not save: {error}",
        confirmClearAccounts: "Are you sure you want to delete all saved accounts and credentials?",
        accountsClearedStatus: "All saved accounts deleted.",
        clearAccountsError: "Could not delete credentials: {error}",
        testCannotStartError: "Could not start check: {error}",
        selectOrAddAccountPrompt: "Please select or add a {store} account before testing.",
        enterFullCredentialsPrompt: "Please enter and save both username and password for {store} before testing.",
        testingAndOpeningTabStatus: "Testing and opening {store} login tab…",
        sendRequestError: "Could not send request: {error}",
        testFailedError: "Check failed: {error}",
        openedBgTabStatus: "Opened {store} background tab. Watch status for login progress.",
        cannotStartLoginError: "Could not start login: {error}",
        cannotStartLoginFallback: "Could not start login. Check your settings and account credentials.",
        noFullStoreAccountsPrompt: "No complete {store} accounts saved yet.",
        testingSequentialAccountsStatus: "Sequentially checking {count} {store} account(s).",

        // Tab 4: System & Config
        webhookTitle: "Webhook Notifications",
        webhookUrlLabel: "Webhook URLs (one URL per line)",
        saveWebhookBtn: "Save Webhook",
        testWebhookBtn: "Send Test",
        webhookGuideTitle: "Supported webhook formats:",
        webhookEnabledStatus: "Webhook notifications enabled.",
        webhookDisabledStatus: "Webhook notifications disabled.",
        webhookSavedCountStatus: "Saved {count} Webhook URL(s).",
        webhookSavedEmptyStatus: "Webhook saved (empty list).",
        webhookSendingTest: "Sending test...",
        webhookExtError: "Extension error: {error}. Please reload the extension.",
        webhookTestSuccess: "Successfully sent {success}/{total} webhook(s)!",
        webhookTestFailed: "Send failed: {error}",
        webhookCheckUrlFallback: "Please check your URL",

        discordWebhookTitle: "Discord Webhook",
        discordWebhookUrlLabel: "Discord Webhook URLs (one URL per line)",
        saveDiscordWebhookBtn: "Save Discord",
        testDiscordWebhookBtn: "Send Test",
        discordWebhookEnabledStatus: "Discord Webhook enabled.",
        discordWebhookDisabledStatus: "Discord Webhook disabled.",
        discordWebhookSavedStatus: "Saved {count} Discord Webhook URL(s).",
        discordWebhookSavedEmptyStatus: "Discord Webhook saved (empty list).",

        telegramWebhookTitle: "Telegram Webhook",
        telegramWebhookUrlLabel: "Telegram Webhook URLs (one URL per line)",
        saveTelegramWebhookBtn: "Save Telegram",
        testTelegramWebhookBtn: "Send Test",
        telegramWebhookEnabledStatus: "Telegram Webhook enabled.",
        telegramWebhookDisabledStatus: "Telegram Webhook disabled.",
        telegramWebhookSavedStatus: "Saved {count} Telegram Webhook URL(s).",
        telegramWebhookSavedEmptyStatus: "Telegram Webhook saved (empty list).",

        configOptDiscordWebhook: "Discord Webhook notifications",
        configOptTelegramWebhook: "Telegram Webhook notifications",

        configTitle: "Export / Import Config",
        configWarningNote: "Passwords are excluded by default. Enter a passphrase below to encrypt account passwords with AES-GCM.",
        selectAll: "Select all",
        deselectAll: "Deselect all",
        selectAllSettingsAria: "Select all settings",
        deselectAllSettingsAria: "Deselect all settings",
        selectedCountLabel: "{selected}/{total} selected",
        configOptionsAria: "Select settings to export",
        configOptDrawFavoritesOnly: "Only draw favorite characters",
        configOptAutoReloginEnabled: "Auto-relogin",
        configOptAutoCheckIntervalMinutes: "Auto check interval",
        configOptAutoCheckEnabled: "Enable Auto check",
        configOptTheme: "Theme mode (Light / Dark)",
        configOptLanguage: "Language (EN / VI)",
        configOptAutoCheckMode: "Auto check mode (UTC / Interval)",
        configOptWebhookEnabled: "Enable Webhook notifications",
        configOptRewardTotals: "Reward statistics",
        configOptStoreAccounts: "Store accounts",
        configOptFavoriteRoleIds: "Favorite characters",
        configOptTokens: "Tokens",
        configPassphraseLabel: "File passphrase (optional — AES-GCM encryption)",
        configPassphrasePlaceholder: "Leave blank to omit account passwords…",
        exportConfigBtn: "Export config",
        importConfigBtn: "Import config",
        selectAtLeastOneExport: "Please select at least one setting to export.",
        noSavedSettingsInSelection: "No saved settings found in the selected items.",
        invalidSettingValueError: "Invalid value for setting {key}.",
        exportedSettingsStatus: "Exported {count} setting(s).",
        exportConfigError: "Could not export config: {error}",
        unsupportedConfigFormatError: "File does not match a supported configuration format.",
        invalidConfigSettingsError: "Settings in file are invalid or unsupported.",
        encryptedConfigPrompt: "This configuration file contains encrypted accounts. Enter decryption passphrase:",
        passphraseRequiredError: "A passphrase is required to decrypt accounts.",
        invalidDecryptedAccountsError: "Decrypted account data is invalid.",
        decryptFailedError: "Incorrect decryption passphrase or corrupted data.",
        legacyAccountMissingPairError: "File must include both username and password for {store}.",
        importedSettingsStatus: "Imported {count} setting(s) from {file}.",
        importConfigError: "Could not import config: {error}",

        languageTitle: "Language",
        languageSelectAria: "Select language",
        langEnglish: "English",
        langVietnamese: "Tiếng Việt",

        themeTitle: "Theme Mode",
        themeSelectAria: "Select theme mode",
        themeSystem: "System",
        themeLight: "Light",
        themeDark: "Dark",

        tokenTitle: "Token",
        copyTokenTitle: "Copy token",
        tokenPlaceholder: "Token will appear here after capture…",
        noTokenToCopy: "No token to copy.",
        copiedTokenAria: "Copied token",
        copiedTokenStatus: "Token copied.",
        copyTokenError: "Could not copy token",
        copyTokenErrorStatus: "Could not copy token: {error}",

        // Log Drawer & Footer
        logSectionAria: "Activity log",
        logDrawerTitle: "Activity Log",
        hideLogTitle: "Hide log",
        toggleLogTitle: "Toggle activity log",
        footerLogBtn: "Log",
        utcClockAria: "UTC Time",
        noSessionLogsYet: "No activity logs in this session yet.",

        // Background / Shared Errors, Logs & Webhooks
        embedCharacter: "👤 Character",
        embedCharacterId: "🆔 Character ID",
        embedRewards: "🎁 Rewards",
        embedNoItems: "**No items**",
        invalidManifestError: "Valid manifest not found for {store}",
        missingDrawCounterError: "Could not locate draw counter for {store} in manifest",
        invalidDrawCounterError: "Invalid draw counter for {store}",
        cannotOpenLoginTabError: "Could not open login tab.",
        reloginSeqCompleteWithFailures: "Finished checking accounts; {count} account(s) failed.",
        reloginSeqCompleteSuccess: "Completed sequential account check.",
        webhookReloginFailed: "⚠️ [ROK Auto] Login failed for {count} account(s):\n{details}",
        requestTimeoutError: "Request timed out",
        networkError: "Connection error: {error}",
        nonJsonResponseError: "Non-JSON API response (HTTP {status})",
        apiHttpError: "API returned HTTP {status}",
        enableAutoReloginFirst: "Please enable Auto-relogin before testing.",
        missingStoreCredentials: "Missing username or password for {store}.",
        storeLoginTabAlreadyOpen: "{store} login tab is already open.",
        otherLoginTabRunning: "Another auto-relogin tab is currently running.",
        cannotCreateLoginTabError: "Could not create login tab",
        loggingInBackgroundTab: "Logging into {store} in background tab",
        cannotOpenLoginWindowError: "Could not open login window: {error}",
        missingAppIdentifiersError: "Missing appUid/appId. Please reopen the store page to capture them.",
        triggerCatchUpUtc: "00:05 UTC Reset Catch-Up",
        triggerChromeStartup: "Chrome Startup",
        triggerIntervalAlarm: "Scheduled Interval",
        triggerUtcReset: "00:05 UTC Reset",
        triggerPostRelogin: "Auto-draw after relogin",
        triggerAutoCheck: "Auto Check",
        triggerDrawAll: "Draw All",
        reloginSuccessRefreshed: "Logged into {store}; refreshed {roles} character(s), {draws} draw(s) left.",
        reloginRefreshFailed: "Logged into {store}, but refresh failed: {error}",
        missingReloginStartTimeError: "Auto-relogin session start time not found.",
        noAccountSwitchPromptStatus: "No account-switch prompt on {store}; continuing with current session.",
        returnedToStoreCheckingSwitch: "Returned to {store}; checking for account-switch prompt.",
        cannotConfirmAccountSwitchError: "Could not confirm account-switch session",
        accountSwitchClickFailedError: "Found account-switch dialog but could not click the new account option.",
        accountSwitchDialogError: "Could not handle account-switch dialog: {error}",
        logHeaderAt: "{trigger} at {time}",
        logCheckingDraws: "Checking remaining draws...",
        logSkippedNoToken: "Skipped: no token",
        logSkippedExpiredToken: "Skipped: Token expired, triggering auto-relogin...",
        logCheckCompleteNoDrawsSkip: "Check complete: no draws left, skipping draw.",
        logCheckError: "Check error: {error}",
        invalidRoleListError: "Invalid character list response",
        logLoadRolesError: "Error loading character info: {error}",
        logFoundRoles: "Found {count} character(s)",
        logNoRolesFound: "No characters found",
        logFavoritesFiltered: "Favorites-only mode: filtered {matched}/{total} character(s)",
        logPausedTimeout: "Paused to avoid execution timeout; click draw again to continue.",
        rewardFallback: "Reward {id}",
        missingRewardInfoError: "Draw response missing reward information",
        missingWebpayTokenError: "Missing Plutomall draw token. Please open Plutomall or relogin to capture it.",
        logOutOfDrawsWithReason: "[{name}] Out of draws ({error})",
        logTokenExpiredStopDraw: "[{name}] Token expired, stopping draw: {error}",
        logNoDrawsLeftForRole: "[{name}] No draws left",
        logRoleError: "[{name}] Error: {error}",
        webhookDrawCompleteText: "🎲 [{store}] Completed {count} draw(s) for [{name}]!{avatar}\n{lines}",
        webhookDrawCompleteDiscord: "🎲 [{store}] Completed {count} draw(s) for **{name}**!",
        characterNotFoundError: "Character information not found",
        missingSurveyParamsError: "Missing CSRF token or survey parameters",
        invalidAccountSwitchSessionError: "No valid account-switch session",
        accountSwitchDetectedStatus: "Detected {store} account-switch prompt; selecting new account.",
        invalidTestAccountListError: "Invalid account list for testing.",
        reloginFlowAlreadyRunningError: "A relogin flow is already running. Please wait for it to finish and try again.",
        noValidReloginSessionError: "No valid auto-relogin session",
        invalidReloginReportSourceError: "Invalid login status report source",
        reloginSuccessStatus: "Logged into {store} successfully",
        reloginFailedStatus: "{store} login failed: {error}",
        reloginFailedNotificationTitle: "{store} login failed",
        loginErrorWrongPassword: "Incorrect password. Please check your password and try again.",
        loginErrorAccountNotRegistered: "Account is not registered. Please check your email/username.",
        loginErrorTimeout: "Login request timed out without confirmation.",
        unknownError: "Unknown error",
        noValidWebhookUrlError: "No valid webhook URL configured.",
        webhookTestMessage: "[ROK Auto] Webhook connection test successful!",
        allWebhooksFailedError: "All webhooks failed to send.",
        drawAlreadyRunningError: "A draw is already in progress for this store",
        noTokenInStorageError: "No token in storage. Please open the store page first.",
        tokenExpiredReloginError: "Token expired. Please capture a new token or log in again.",
        logDrawError: "Error during draw: {error}",
        invalidSurveySourceError: "Invalid survey request source",
        surveySuccessDefault: "Success",

        // Notification Toasts (Zero Emoji)
        notifySuccess: "Success",
        notifyFailed: "Failed",
        notifyError: "Error",
        notifyInfo: "Notice",
        dismissNotification: "Dismiss notification",
        reloginSuccessNotificationTitle: "{store} login verified",
        notifyCharsRefreshed: "Character list updated successfully",
        notifyCharsRefreshFailed: "Could not refresh characters: {error}",
        notifyTokenCaptured: "Token captured successfully",
        notifyTokenCaptureFailed: "Could not open store to get token: {error}",
        notifyDrawStarted: "Starting lucky draw...",
        notifyDrawCompleted: "Lucky draw completed",
        notifyLoginCheckStarted: "Checking login for {store}...",
        notifyLoginCheckSuccess: "{store} login verified successfully",
        notifyLoginCheckFailed: "{store} login failed: {error}",
        notifyLoginCheckAllStarted: "Checking {count} {store} accounts...",
        notifyLoginCheckAllCompleted: "{store} check complete: {success} passed, {failed} failed",
        notifyAccountsSaved: "Account credentials saved",
        notifyAccountsSaveFailed: "Could not save accounts: {error}",
        notifySettingsSaved: "Settings saved",
        notifySettingsSaveFailed: "Could not save setting: {error}",
        notifyWebhookSaved: "Webhook configuration saved",
        notifyConfigExported: "Configuration exported",
        notifyConfigImported: "Configuration imported successfully",
        notifyConfigImportFailed: "Could not import configuration: {error}",
        notifyDataCleared: "Data cleared successfully",
        notifyCopied: "Copied to clipboard",
        confirmDeleteTitle: "Confirm Deletion",
        confirmDeleteAccount: "Are you sure you want to delete {name}? This cannot be undone.",
        confirmClearAccountsTitle: "Delete All Accounts",
        confirmClearRewardsTitle: "Clear Draw History",
        modalCancelBtn: "Cancel",
        modalDeleteBtn: "Delete",

        // Updater
        updateAvailableTitle: "Update available: v{version}",
        updateAvailableShort: "Update available",
        updateDownloadBtn: "Download",
        updateDismissBtn: "Dismiss",
        updateTitle: "Updates",
        updateCurrentVersion: "Current version: v{version}",
        updateCheckIntervalLabel: "Auto-check interval (hours)",
        updateCheckBtn: "Check for Updates",
        updateChecking: "Checking for updates...",
        updateUpToDate: "You are on the latest version (v{version}).",
        updateAvailableStatus: "New version v{version} is available!",
        updateCheckFailed: "Update check failed: {error}",
    },
    vi: {
        // Header & Navigation
        storeSelectAria: "Chọn cửa hàng",
        switchThemeToDark: "Chuyển sang chế độ tối",
        switchThemeToLight: "Chuyển sang chế độ sáng",
        switchLangTitle: "Switch language to English",
        accountLabel: "Tài khoản",
        activeAccountAria: "Tài khoản đang chọn",
        captureBtnTitle: "Đăng nhập và lấy Token cho tài khoản đã chọn",
        captureBtn: "Lấy Token",
        gettingToken: "Đang đăng nhập...",
        refreshCharsTitle: "Làm mới danh sách nhân vật",
        refreshCharsAria: "Làm mới",
        navDraw: "Quay thưởng",
        navAnalytics: "Nhân phẩm",
        navAutomation: "Tự động",
        navSystem: "Hệ thống",
        mainNavAria: "Điều hướng chính",

        // Tab 1: Draw Deck
        heroDrawAria: "Thao tác quay thưởng",
        drawsRemaining: "{count} lượt còn lại",
        drawsRemainingPlaceholder: "- lượt còn lại",
        noToken: "Chưa có token",
        tokenExpired: "Token đã hết hạn",
        tokenInvalid: "Token không hợp lệ",
        tokenOk: "Token OK",
        tokenOkRemaining: "Token OK (còn {days}d {hours}h)",
        tokenSaved: "Token đã lưu",
        drawNowBtn: "Quay tài khoản này",
        drawingBtn: "Đang quay…",
        drawAllBtn: "Quay tất cả",
        drawingAllBtn: "Đang quay tất cả…",
        rosterFilterAria: "Bộ lọc nhân vật",
        charSearchPlaceholder: "Tìm tên, ID hoặc server…",
        charSearchAria: "Tìm kiếm nhân vật",
        clearSearchAria: "Xóa tìm kiếm",
        favFilterTitle: "Chỉ quay nhân vật yêu thích",
        favFilterLabel: "Yêu thích",
        toggleOn: "Bật",
        toggleOff: "Tắt",
        charListAria: "Danh sách nhân vật",
        loading: "Đang tải…",
        loadingData: "Đang tải dữ liệu…",
        refreshing: "Đang làm mới…",
        noCharsFound: "Không tìm thấy nhân vật",
        noMatchingChars: "Không tìm thấy nhân vật phù hợp",
        unknownName: "Không rõ tên",
        viewCharHistoryAria: "Xem lịch sử quay của {name}",
        removeFavorite: "Bỏ yêu thích",
        addFavorite: "Thêm vào yêu thích",
        copyCharInfo: "Sao chép ID và tên nhân vật",
        copied: "Đã sao chép",
        copiedCharInfoAria: "Đã sao chép thông tin nhân vật",
        copyCharInfoError: "Không thể sao chép thông tin nhân vật",
        noDataCapturePrompt: "Chưa có dữ liệu, hãy Lấy Token",
        clickRefreshToLoadChars: "Nhấn Làm mới để tải nhân vật",
        connectionError: "Lỗi kết nối",
        extensionConnectionError: "Lỗi kết nối extension",
        responseError: "Lỗi phản hồi",
        extensionEmptyResponse: "Extension không trả về dữ liệu",
        tokenExpiredReloginPrompt: "Token đã hết hạn. Vui lòng bấm Lấy Token để đăng nhập lại.",
        readDataError: "Lỗi đọc dữ liệu: {error}",
        loadFavoritesError: "Không thể tải nhân vật yêu thích: {error}",
        updateFavoriteError: "Không thể cập nhật yêu thích: {error}",
        saveSettingError: "Không thể lưu cài đặt: {error}",
        openStoreSuccess: "Đã mở cửa hàng; token sẽ được lưu tự động",
        openStoreError: "Không thể mở cửa hàng: {error}",
        refreshError: "Không thể làm mới: {error}",
        drawError: "Không thể quay thưởng: {error}",
        popupInitError: "Không thể khởi tạo popup: {error}",
        startingDraw: "Bắt đầu quay thưởng...",
        startingDrawAll: "Bắt đầu quay tuần tự tất cả tài khoản...",
        checkCompleteNoDraws: "Kiểm tra hoàn tất: không còn lượt quay nào.",

        // Character History Detail View
        backBtn: "Quay lại",
        drawHistoryTitle: "Lịch sử quay",
        exportCsvTitle: "Xuất file CSV",
        exportCsvBtn: "Xuất CSV",
        rewardsReceivedHead: "Phần thưởng đã nhận",
        noHistoryToExport: "Chưa có lịch sử quay để xuất.",
        noDrawHistory: "Chưa có lịch sử quay",
        invalidHistoryResponse: "Phản hồi lịch sử không hợp lệ",
        csvHistoryNo: "STT",
        csvHistoryTime: "Thời gian",
        csvHistoryCharacter: "Nhân vật",
        csvHistoryServer: "Server",
        csvHistoryReward: "Phần thưởng",
        csvHistoryQuantity: "Số lượng",
        csvHistoryRewardId: "Mã phần thưởng",
        errorPrefix: "Lỗi: {error}",

        // Tab 2: Analytics & Leaderboard
        rewardSummaryTitle: "Thống kê phần thưởng",
        statsScopeAria: "Phạm vi thống kê",
        statsWeekly: "Tuần này",
        statsAllTime: "Tất cả",
        noRewardsWeekly: "Chưa có phần thưởng nào trong tuần này.",
        noRewardsAllTime: "Chưa có thống kê phần thưởng nào.",
        leaderboardTitle: "Bảng xếp hạng nhân phẩm tuần",
        leaderboardMeta: "Reset Thứ Sáu 00:05 UTC",
        shareLeaderboardTitle: "Chia sẻ Bảng xếp hạng",
        shareBtn: "Chia sẻ",
        shareModalTitle: "Bảng Xếp Hạng May Mắn Tuần",
        copyImageBtn: "Sao chép ảnh",
        downloadImageBtn: "Tải ảnh PNG",
        sendWebhookImageBtn: "Gửi Webhook",
        autoSendWebhooksToggle: "Tự động gửi Webhook",
        autoSendWebhooksDesc: "Gửi ảnh bảng xếp hạng mỗi Thứ Sáu lúc 00:05 UTC",
        channelDiscord: "Discord",
        channelTelegram: "Telegram",
        imageCopied: "Đã sao chép ảnh bảng xếp hạng vào khay nhớ tạm!",
        imageCopyFailed: "Không thể sao chép ảnh: {error}",
        webhookImageSent: "Đã gửi ảnh bảng xếp hạng đến {count} webhook!",
        webhookImageFailed: "Gửi ảnh thất bại: {error}",
        noWebhooksConfigured: "Chưa cấu hình webhook. Vui lòng cấu hình ở tab Tự động.",
        podiumDrawsRemainingError: "Không thể gửi bảng xếp hạng: một số tài khoản vẫn còn lượt quay.",
        top3Podium: "Top 3 Vinh Danh",
        runnersUp: "Xếp Hạng Tiếp Theo",
        exportSuccess: "Đã tải xuống ảnh bảng xếp hạng PNG thành công!",
        noLeaderboardData: "Chưa có dữ liệu nhân phẩm tuần này.",
        pointsSuffix: "{score} đ",
        clearRewardsBtn: "Xóa thống kê",
        noRewardsToExport: "Chưa có phần thưởng nào để xuất.",
        confirmClearRewards: "Bạn có chắc muốn xóa toàn bộ thống kê phần thưởng?",
        csvScope: "Phạm vi",
        csvReward: "Phần thưởng",
        csvQuantity: "Số lượng",
        csvWeekPrefix: "Tuần {week}",
        csvAllTime: "Tất cả",
        csvRank: "Hạng",
        csvCharacter: "Nhân vật",
        csvServer: "Server",
        csvLuckScore: "Điểm nhân phẩm",
        csvRewardDetails: "Chi tiết phần thưởng",

        // Tab 3: Automation & Accounts
        autoCheckTitle: "Lịch tự động kiểm tra",
        autoCheckModeAria: "Chọn chế độ kiểm tra",
        modeUtcReset: "Theo giờ reset UTC",
        modeCustomInterval: "Định kỳ tùy chỉnh",
        utcResetDayLabel: "Mục tiêu ngày reset",
        utcDayFriday: "Thứ Sáu (Reset sự kiện RoK)",
        utcDayEveryday: "Mỗi ngày (Daily 00:05 UTC)",
        utcDayMonday: "Thứ Hai hàng tuần",
        utcDaySunday: "Chủ Nhật hàng tuần",
        utcResetNote: "Chạy lúc 00:05 UTC (tự làm mới token lúc 23:50 UTC). Tự động bù lượt nếu mở trình duyệt muộn.",
        intervalMinutesLabel: "Thời gian giữa mỗi lần kiểm tra (phút)",
        intervalPresetsAria: "Thời gian kiểm tra có sẵn",
        preset1hTitle: "1 giờ (60 phút - 24 lần/ngày)",
        preset2hTitle: "2 giờ (120 phút - 12 lần/ngày)",
        preset3hTitle: "3 giờ (180 phút - 8 lần/ngày)",
        preset4hTitle: "4 giờ (240 phút - 6 lần/ngày)",
        preset6hTitle: "6 giờ (360 phút - 4 lần/ngày)",
        preset8hTitle: "8 giờ (480 phút - 3 lần/ngày)",
        preset12hTitle: "12 giờ (720 phút - 2 lần/ngày)",
        preset24hTitle: "24 giờ (1440 phút - 1 lần/ngày)",
        autoCheckEnabledStatus: "Đã bật kiểm tra tự động.",
        autoCheckDisabledStatus: "Đã tắt kiểm tra tự động.",
        updateSettingError: "Không thể cập nhật cài đặt: {error}",
        intervalSavedStatus: "Đã đặt thời gian kiểm tra mỗi {minutes} phút{hourText}.",
        intervalHoursSuffix: " ({hours} giờ)",
        intervalSaveError: "Không thể lưu thời gian kiểm tra: {error}",
        intervalValidationError: "Thời gian kiểm tra phải là số phút nguyên từ 1 trở lên.",

        autoReloginTitle: "Tài khoản & tự đăng nhập lại",
        storeLoginTabsAria: "Cấu hình đăng nhập cửa hàng",
        addAccountBtn: "+ Thêm tài khoản",
        accountIsolationNote: "Mỗi tài khoản có token và dữ liệu quay thưởng riêng.",
        saveLoginBtn: "Lưu thông tin",
        clearLoginBtn: "Xóa tất cả",
        testPlutoAccountsBtn: "Check lần lượt Pluto",
        testLilithAccountsBtn: "Check lần lượt Lilith",
        testPlutoReloginBtn: "Relogin Pluto",
        testLilithReloginBtn: "Relogin Lilith",
        testPlutoReloginTitle: "Kiểm tra tài khoản Plutomall đang chọn",
        testLilithReloginTitle: "Kiểm tra tài khoản Lilith Store đang chọn",
        accountItemTitle: "Tài khoản {index}",
        accountItemTitleWithUser: "Tài khoản {index} ({username})",
        expandAccount: "Mở rộng Tài khoản {index}",
        collapseAccount: "Thu nhỏ Tài khoản {index}",
        removeAccountTitle: "Xóa tài khoản",
        storeAccountLabel: "Tài khoản {store}",
        passwordLabel: "Mật khẩu",
        showPassword: "Hiện mật khẩu",
        hidePassword: "Ẩn mật khẩu",
        unnamedAccount: "Tài khoản chưa đặt tên",
        accountIncompleteError: "Mỗi tài khoản {store} cần có cả tên đăng nhập và mật khẩu.",
        saveAccountError: "Không thể lưu tài khoản: {error}",
        autoReloginDisabledStatus: "Đã tắt tự đăng nhập. Thông tin đã lưu được giữ nguyên.",
        autoReloginEnabledStatus: "Đã bật tự đăng nhập {store} bằng thông tin đã lưu.",
        autoReloginNoCredsStatus: "Chưa có thông tin {store} đã lưu. Thêm tài khoản và bấm Lưu thông tin.",
        accountsSavedAutoStatus: "Đã lưu tài khoản. Auto kiểm tra sẽ xử lý lần lượt các tài khoản có token.",
        credentialsSavedStatus: "Đã lưu thông tin đăng nhập.",
        saveGenericError: "Không thể lưu: {error}",
        confirmClearAccounts: "Bạn có chắc chắn muốn xóa toàn bộ tài khoản và thông tin đã lưu?",
        accountsClearedStatus: "Đã xóa toàn bộ tài khoản đã lưu.",
        clearAccountsError: "Không thể xóa thông tin: {error}",
        testCannotStartError: "Không thể kiểm tra: {error}",
        selectOrAddAccountPrompt: "Hãy chọn hoặc thêm tài khoản {store} trước khi kiểm tra.",
        enterFullCredentialsPrompt: "Hãy nhập và lưu đủ tài khoản, mật khẩu {store} trước khi kiểm tra.",
        testingAndOpeningTabStatus: "Đang kiểm tra và mở tab đăng nhập {store}…",
        sendRequestError: "Không gửi được yêu cầu: {error}",
        testFailedError: "Kiểm tra thất bại: {error}",
        openedBgTabStatus: "Đã mở tab nền {store}. Theo dõi trạng thái để kiểm tra flow đăng nhập.",
        cannotStartLoginError: "Không thể khởi chạy đăng nhập: {error}",
        cannotStartLoginFallback: "Không thể khởi chạy đăng nhập. Kiểm tra cài đặt và thông tin tài khoản.",
        noFullStoreAccountsPrompt: "Chưa có tài khoản đầy đủ của {store}.",
        testingSequentialAccountsStatus: "Đang kiểm tra tuần tự {count} tài khoản {store}.",

        // Tab 4: System & Config
        webhookTitle: "Thông báo Webhook",
        webhookUrlLabel: "URL Webhook (mỗi dòng một URL)",
        saveWebhookBtn: "Lưu Webhook",
        testWebhookBtn: "Gửi thử nghiệm",
        webhookGuideTitle: "Định dạng webhook hỗ trợ:",
        webhookEnabledStatus: "Đã bật thông báo Webhook.",
        webhookDisabledStatus: "Đã tắt thông báo Webhook.",
        webhookSavedCountStatus: "Đã lưu {count} URL Webhook.",
        webhookSavedEmptyStatus: "Đã lưu Webhook (danh sách trống).",
        webhookSendingTest: "Đang gửi thử nghiệm...",
        webhookExtError: "Lỗi extension: {error}. Hãy tải lại tiện ích.",
        webhookTestSuccess: "Gửi thành công {success}/{total} webhook!",
        webhookTestFailed: "Gửi thất bại: {error}",
        webhookCheckUrlFallback: "Vui lòng kiểm tra lại URL",

        discordWebhookTitle: "Discord Webhook",
        discordWebhookUrlLabel: "URL Discord Webhook (mỗi dòng một URL)",
        saveDiscordWebhookBtn: "Lưu Discord",
        testDiscordWebhookBtn: "Gửi thử nghiệm",
        discordWebhookEnabledStatus: "Đã bật Discord Webhook.",
        discordWebhookDisabledStatus: "Đã tắt Discord Webhook.",
        discordWebhookSavedStatus: "Đã lưu {count} URL Discord Webhook.",
        discordWebhookSavedEmptyStatus: "Đã lưu Discord Webhook (danh sách trống).",

        telegramWebhookTitle: "Telegram Webhook",
        telegramWebhookUrlLabel: "URL Telegram Webhook (mỗi dòng một URL)",
        saveTelegramWebhookBtn: "Lưu Telegram",
        testTelegramWebhookBtn: "Gửi thử nghiệm",
        telegramWebhookEnabledStatus: "Đã bật Telegram Webhook.",
        telegramWebhookDisabledStatus: "Đã tắt Telegram Webhook.",
        telegramWebhookSavedStatus: "Đã lưu {count} URL Telegram Webhook.",
        telegramWebhookSavedEmptyStatus: "Đã lưu Telegram Webhook (danh sách trống).",

        configOptDiscordWebhook: "Thông báo Discord Webhook",
        configOptTelegramWebhook: "Thông báo Telegram Webhook",

        configTitle: "Xuất / nhập cấu hình",
        configWarningNote: "Mặc định không lưu mật khẩu. Nếu nhập mật khẩu bảo vệ bên dưới, mật khẩu tài khoản sẽ được mã hóa AES-GCM.",
        selectAll: "Chọn tất cả",
        deselectAll: "Bỏ chọn tất cả",
        selectAllSettingsAria: "Chọn tất cả cài đặt",
        deselectAllSettingsAria: "Bỏ chọn tất cả cài đặt",
        selectedCountLabel: "{selected}/{total} được chọn",
        configOptionsAria: "Chọn cài đặt cần xuất",
        configOptDrawFavoritesOnly: "Chỉ quay nhân vật yêu thích",
        configOptAutoReloginEnabled: "Auto đăng nhập lại",
        configOptAutoCheckIntervalMinutes: "Thời gian Auto kiểm tra",
        configOptAutoCheckEnabled: "Bật Auto kiểm tra",
        configOptTheme: "Chế độ giao diện (Sáng / Tối)",
        configOptLanguage: "Ngôn ngữ (EN / VI)",
        configOptAutoCheckMode: "Chế độ Auto kiểm tra (UTC / Định kỳ)",
        configOptWebhookEnabled: "Bật thông báo Webhook",
        configOptRewardTotals: "Thống kê phần thưởng",
        configOptStoreAccounts: "Tài khoản cửa hàng",
        configOptFavoriteRoleIds: "Nhân vật yêu thích",
        configOptTokens: "Token",
        configPassphraseLabel: "Mật khẩu bảo vệ file (tùy chọn — mã hóa AES-GCM)",
        configPassphrasePlaceholder: "Để trống nếu không cần lưu mật khẩu tài khoản…",
        exportConfigBtn: "Xuất cấu hình",
        importConfigBtn: "Nhập cấu hình",
        selectAtLeastOneExport: "Hãy chọn ít nhất một cài đặt để xuất.",
        noSavedSettingsInSelection: "Không có cài đặt đã lưu nào trong các mục được chọn.",
        invalidSettingValueError: "Giá trị cài đặt {key} không hợp lệ.",
        exportedSettingsStatus: "Đã xuất {count} cài đặt.",
        exportConfigError: "Không thể xuất cấu hình: {error}",
        unsupportedConfigFormatError: "File không đúng định dạng cấu hình được hỗ trợ.",
        invalidConfigSettingsError: "Cài đặt trong file không hợp lệ hoặc không được hỗ trợ.",
        encryptedConfigPrompt: "File cấu hình này có tài khoản được mã hóa. Nhập mật khẩu giải mã:",
        passphraseRequiredError: "Cần nhập mật khẩu bảo vệ để giải mã tài khoản.",
        invalidDecryptedAccountsError: "Dữ liệu tài khoản sau khi giải mã không hợp lệ.",
        decryptFailedError: "Mật khẩu giải mã không đúng hoặc dữ liệu bị hỏng.",
        legacyAccountMissingPairError: "File cần có cả tài khoản và mật khẩu {store}.",
        importedSettingsStatus: "Đã nhập {count} cài đặt từ {file}.",
        importConfigError: "Không thể nhập cấu hình: {error}",

        languageTitle: "Ngôn ngữ",
        languageSelectAria: "Chọn ngôn ngữ",
        langEnglish: "English",
        langVietnamese: "Tiếng Việt",

        themeTitle: "Chế độ giao diện",
        themeSelectAria: "Chọn chế độ giao diện",
        themeSystem: "Hệ thống",
        themeLight: "Sáng",
        themeDark: "Tối",

        tokenTitle: "Token",
        copyTokenTitle: "Sao chép token",
        tokenPlaceholder: "Token sẽ hiện ở đây sau khi lấy…",
        noTokenToCopy: "Chưa có token để sao chép.",
        copiedTokenAria: "Đã sao chép token",
        copiedTokenStatus: "Đã sao chép token.",
        copyTokenError: "Không thể sao chép token",
        copyTokenErrorStatus: "Không thể sao chép token: {error}",

        // Log Drawer & Footer
        logSectionAria: "Nhật ký hoạt động",
        logDrawerTitle: "Nhật ký hoạt động",
        hideLogTitle: "Ẩn nhật ký",
        toggleLogTitle: "Bật/tắt nhật ký hoạt động",
        footerLogBtn: "Nhật ký",
        utcClockAria: "Giờ UTC",
        noSessionLogsYet: "Chưa có nhật ký hoạt động trong phiên này.",

        // Background / Shared Errors, Logs & Webhooks
        embedCharacter: "👤 Nhân vật",
        embedCharacterId: "🆔 Character ID",
        embedRewards: "🎁 Phần thưởng",
        embedNoItems: "**Không có vật phẩm**",
        invalidManifestError: "Không tìm thấy manifest hợp lệ cho {store}",
        missingDrawCounterError: "Không xác định được bộ đếm lượt quay của {store} trong manifest",
        invalidDrawCounterError: "Bộ đếm lượt quay của {store} không hợp lệ",
        cannotOpenLoginTabError: "Không thể mở tab đăng nhập.",
        reloginSeqCompleteWithFailures: "Đã kiểm tra xong các tài khoản; {count} tài khoản thất bại.",
        reloginSeqCompleteSuccess: "Đã hoàn tất kiểm tra tuần tự các tài khoản.",
        webhookReloginFailed: "⚠️ [ROK Auto] Đăng nhập thất bại {count} tài khoản:\n{details}",
        requestTimeoutError: "Yêu cầu hết thời gian chờ",
        networkError: "Lỗi kết nối: {error}",
        nonJsonResponseError: "Phản hồi API không phải JSON (HTTP {status})",
        apiHttpError: "API trả về HTTP {status}",
        enableAutoReloginFirst: "Hãy bật Auto đăng nhập lại trước khi kiểm tra.",
        missingStoreCredentials: "Thiếu tài khoản hoặc mật khẩu {store}.",
        storeLoginTabAlreadyOpen: "Tab đăng nhập {store} đã đang mở.",
        otherLoginTabRunning: "Một tab tự đăng nhập khác đang chạy.",
        cannotCreateLoginTabError: "Không tạo được tab đăng nhập",
        loggingInBackgroundTab: "Đang đăng nhập {store} trong tab nền",
        cannotOpenLoginWindowError: "Không thể mở cửa sổ đăng nhập: {error}",
        missingAppIdentifiersError: "Thiếu appUid/appId. Hãy mở lại trang cửa hàng để lấy thông tin.",
        triggerCatchUpUtc: "Bù lượt reset 00:05 UTC",
        triggerChromeStartup: "Khởi động Chrome",
        triggerIntervalAlarm: "Alarm định kỳ",
        triggerUtcReset: "Reset 00:05 UTC",
        triggerPostRelogin: "Tự động quay sau đăng nhập",
        triggerAutoCheck: "Kiểm tra tự động",
        triggerDrawAll: "Quay tất cả",
        reloginSuccessRefreshed: "Đăng nhập {store} thành công; đã làm mới {roles} nhân vật, còn {draws} lượt.",
        reloginRefreshFailed: "Đăng nhập {store} xong nhưng làm mới thất bại: {error}",
        missingReloginStartTimeError: "Không tìm thấy thời điểm bắt đầu phiên tự đăng nhập.",
        noAccountSwitchPromptStatus: "Không xuất hiện yêu cầu đổi tài khoản {store}; đang tiếp tục với phiên cửa hàng hiện có.",
        returnedToStoreCheckingSwitch: "Đã trở về {store}; đang kiểm tra yêu cầu chuyển sang tài khoản mới.",
        cannotConfirmAccountSwitchError: "Không xác nhận được phiên đổi tài khoản",
        accountSwitchClickFailedError: "Đã thấy hộp thoại đổi tài khoản nhưng không bấm được lựa chọn tài khoản mới.",
        accountSwitchDialogError: "Không thể xử lý hộp thoại chuyển tài khoản: {error}",
        logHeaderAt: "{trigger} lúc {time}",
        logCheckingDraws: "Đang kiểm tra lượt quay...",
        logSkippedNoToken: "Bỏ qua: chưa có token",
        logSkippedExpiredToken: "Bỏ qua: Token đã hết hạn, kích hoạt tự đăng nhập lại...",
        logCheckCompleteNoDrawsSkip: "Kiểm tra hoàn tất: không còn lượt quay, bỏ qua quay thưởng.",
        logCheckError: "Lỗi kiểm tra: {error}",
        invalidRoleListError: "Phản hồi danh sách nhân vật không hợp lệ",
        logLoadRolesError: "Lỗi khi tải thông tin nhân vật: {error}",
        logFoundRoles: "Tìm thấy {count} nhân vật",
        logNoRolesFound: "Không tìm thấy nhân vật nào",
        logFavoritesFiltered: "Chỉ quay nhân vật yêu thích: lọc {matched}/{total} nhân vật",
        logPausedTimeout: "Đã tạm dừng để tránh quá thời gian chạy; có thể bấm quay lại để tiếp tục.",
        rewardFallback: "Phần thưởng {id}",
        missingRewardInfoError: "Phản hồi quay thưởng thiếu thông tin phần thưởng",
        missingWebpayTokenError: "Thiếu token quay thưởng Plutomall. Vui lòng mở Plutomall hoặc đăng nhập lại để lấy token.",
        logOutOfDrawsWithReason: "[{name}] Đã hết lượt quay ({error})",
        logTokenExpiredStopDraw: "[{name}] Token đã hết hạn, dừng quay: {error}",
        logNoDrawsLeftForRole: "[{name}] Không còn lượt quay nào",
        logRoleError: "[{name}] Lỗi: {error}",
        webhookDrawCompleteText: "🎲 [{store}] Hoàn tất {count} lượt quay cho [{name}]!{avatar}\n{lines}",
        webhookDrawCompleteDiscord: "🎲 [{store}] Hoàn tất {count} lượt quay cho **{name}**!",
        characterNotFoundError: "Không tìm thấy thông tin nhân vật",
        missingSurveyParamsError: "Thiếu mã CSRF hoặc tham số khảo sát",
        invalidAccountSwitchSessionError: "Không có phiên đổi tài khoản hợp lệ",
        accountSwitchDetectedStatus: "Đã phát hiện yêu cầu chuyển tài khoản {store}; đang chọn tài khoản mới.",
        invalidTestAccountListError: "Danh sách tài khoản kiểm tra không hợp lệ.",
        reloginFlowAlreadyRunningError: "Một luồng đăng nhập lại đang chạy. Hãy chờ luồng đó hoàn tất rồi thử lại.",
        noValidReloginSessionError: "Không có phiên tự đăng nhập hợp lệ",
        invalidReloginReportSourceError: "Nguồn báo trạng thái đăng nhập không hợp lệ",
        reloginSuccessStatus: "Đăng nhập {store} thành công",
        reloginFailedStatus: "Đăng nhập {store} thất bại: {error}",
        reloginFailedNotificationTitle: "Đăng nhập {store} thất bại",
        loginErrorWrongPassword: "Mật khẩu không đúng. Vui lòng kiểm tra lại mật khẩu.",
        loginErrorAccountNotRegistered: "Tài khoản chưa được đăng ký. Vui lòng kiểm tra lại email/tài khoản.",
        loginErrorTimeout: "Yêu cầu đăng nhập quá thời gian chờ xác nhận.",
        unknownError: "Lỗi không xác định",
        noValidWebhookUrlError: "Chưa có URL webhook nào hợp lệ.",
        webhookTestMessage: "[ROK Auto] Kiểm tra kết nối Webhook thành công!",
        allWebhooksFailedError: "Tất cả webhook đều gửi thất bại.",
        drawAlreadyRunningError: "Đang có lượt quay chạy cho cửa hàng này",
        noTokenInStorageError: "Không có token trong bộ nhớ. Vui lòng mở trang quay thưởng trước.",
        tokenExpiredReloginError: "Token đã hết hạn. Vui lòng lấy token mới hoặc đăng nhập lại.",
        logDrawError: "Lỗi khi quay thưởng: {error}",
        invalidSurveySourceError: "Nguồn yêu cầu khảo sát không hợp lệ",
        surveySuccessDefault: "Thành công",

        // Notification Toasts (Zero Emoji)
        notifySuccess: "Thành công",
        notifyFailed: "Thất bại",
        notifyError: "Lỗi",
        notifyInfo: "Thông báo",
        dismissNotification: "Đóng thông báo",
        reloginSuccessNotificationTitle: "Đăng nhập {store} thành công",
        notifyCharsRefreshed: "Đã cập nhật danh sách nhân vật",
        notifyCharsRefreshFailed: "Không thể làm mới nhân vật: {error}",
        notifyTokenCaptured: "Đã lấy token thành công",
        notifyTokenCaptureFailed: "Không thể mở cửa hàng để lấy token: {error}",
        notifyDrawStarted: "Bắt đầu quay thưởng...",
        notifyDrawCompleted: "Đã hoàn thành quay thưởng",
        notifyLoginCheckStarted: "Đang kiểm tra đăng nhập {store}...",
        notifyLoginCheckSuccess: "Đăng nhập {store} thành công",
        notifyLoginCheckFailed: "Đăng nhập {store} thất bại: {error}",
        notifyLoginCheckAllStarted: "Đang kiểm tra {count} tài khoản {store}...",
        notifyLoginCheckAllCompleted: "Kiểm tra {store} hoàn tất: {success} thành công, {failed} thất bại",
        notifyAccountsSaved: "Đã lưu thông tin tài khoản",
        notifyAccountsSaveFailed: "Không thể lưu tài khoản: {error}",
        notifySettingsSaved: "Đã lưu cài đặt",
        notifySettingsSaveFailed: "Không thể lưu cài đặt: {error}",
        notifyWebhookSaved: "Đã lưu cấu hình webhook",
        notifyConfigExported: "Đã xuất cấu hình",
        notifyConfigImported: "Đã nhập cấu hình thành công",
        notifyConfigImportFailed: "Không thể nhập cấu hình: {error}",
        notifyDataCleared: "Đã xóa dữ liệu thành công",
        notifyCopied: "Đã sao chép vào bộ nhớ tạm",
        confirmDeleteTitle: "Xác nhận xóa",
        confirmDeleteAccount: "Bạn có chắc chắn muốn xóa {name}? Thao tác này không thể hoàn tác.",
        confirmClearAccountsTitle: "Xóa tất cả tài khoản",
        confirmClearRewardsTitle: "Xóa lịch sử quay thưởng",
        modalCancelBtn: "Hủy",
        modalDeleteBtn: "Xóa",

        // Updater
        updateAvailableTitle: "Có bản cập nhật mới: v{version}",
        updateAvailableShort: "Có bản cập nhật mới",
        updateDownloadBtn: "Tải xuống",
        updateDismissBtn: "Bỏ qua",
        updateTitle: "Cập nhật",
        updateCurrentVersion: "Phiên bản hiện tại: v{version}",
        updateCheckIntervalLabel: "Chu kỳ tự động kiểm tra (giờ)",
        updateCheckBtn: "Kiểm tra cập nhật",
        updateChecking: "Đang kiểm tra cập nhật...",
        updateUpToDate: "Bạn đang dùng phiên bản mới nhất (v{version}).",
        updateAvailableStatus: "Đã có phiên bản mới v{version}!",
        updateCheckFailed: "Kiểm tra cập nhật thất bại: {error}",
    },
};

function t(key, params = {}, lang = DEFAULT_LANGUAGE) {
    const activeLang = normalizeLanguage(lang);
    const dict = TRANSLATIONS[activeLang] || TRANSLATIONS.en;
    const template = Object.prototype.hasOwnProperty.call(dict, key)
        ? dict[key]
        : Object.prototype.hasOwnProperty.call(TRANSLATIONS.en, key)
            ? TRANSLATIONS.en[key]
            : String(key);
    if (!params || typeof params !== "object") return template;
    return template.replace(/\{(\w+)\}/g, (match, paramKey) =>
        Object.prototype.hasOwnProperty.call(params, paramKey) && params[paramKey] !== undefined && params[paramKey] !== null
            ? String(params[paramKey])
            : match
    );
}

const STORE_NAMES = {
    lilithstore: "Lilith Store",
    plutomall: "Plutomall",
};

const STORE_CONFIG = {
    plutomall: {
        pageId: "1986696212380155904",
        componentId: "1986690045431939073",
        rolesApiUrl: "https://global-api.plutomall.com/webpay/user/roles",
        cardsApiUrl: "https://global-api.plutomall.com/webpay/activity/cards",
        drawApiUrl: "https://global-api.plutomall.com/webpay/activity/claimRewards",
        historyApiUrl: "https://global-api.plutomall.com/webpay/activity/rewardRecords",
        mallId: 38,
        mallActivityId: 268,
        defaultAppId: 6626468,
    },
    lilithstore: {
        pageId: "1986695937787461632",
        componentId: "1986689639322648578",
    }
};

const STORE_HOSTS = {
    lilithstore: /^store\.lilith\.com$/,
    plutomall: /^(www\.)?plutomall\.com(\.vn)?$/,
};

function isReloginStoreUrl(url, mall) {
    const hosts = STORE_HOSTS[mall];
    return Boolean(
        hosts &&
        url.protocol === "https:" &&
        hosts.test(url.hostname) &&
        url.pathname.startsWith("/rok")
    );
}

function accountStorageKey(mall, accountId, name) {
    return accountId ? `${mall}_account_${accountId}_${name}` : `${mall}_${name}`;
}

function parseJwtPayload(token) {
    if (!token || typeof token !== "string") return null;
    try {
        const parts = token.replace(/^Bearer\s+/i, "").trim().split(".");
        if (parts.length < 2) return null;
        const base64 = parts[1].replace(/-/g, "+").replace(/_/g, "/");
        const payload = JSON.parse(atob(base64.padEnd(Math.ceil(base64.length / 4) * 4, "=")));
        return payload && typeof payload === "object" ? payload : null;
    } catch {
        return null; // not a standard JWT
    }
}

function getJwtExp(token) {
    const payload = parseJwtPayload(token);
    return typeof payload?.exp === "number" ? payload.exp : null;
}

function isJwtExpired(token) {
    const exp = getJwtExp(token);
    return exp !== null && Math.floor(Date.now() / 1000) >= exp;
}

function isJwtExpiringSoon(token, withinMs = 30 * 60 * 1000, nowMs = Date.now()) {
    if (!token) return true;
    const exp = getJwtExp(token);
    return exp !== null && exp * 1000 <= nowMs + withinMs;
}

function isExpiredTokenResponse(json) {
    const rawCode = json?.code ?? json?.ret ?? json?.status;
    if (rawCode !== undefined && rawCode !== null) {
        const code = Number(rawCode);
        if (code === 401 || code === 403 || code === 1001 || code === 1002 || code === 20004 || code === 20005) return true;
    }
    const message = `${json?.msg ?? ""} ${json?.message ?? ""}`.toLowerCase();
    return /token.{0,30}(expired|invalid|timeout|过期|失效|无效)|(?:expired|invalid|timeout|过期|失效|无效).{0,30}token|unauthori[sz]ed|not\s*login|user\s*not\s*login|session\s*expired|login\s*expired|auth\s*fail/i.test(message);
}

function isRateLimitResponse(json) {
    const rawCode = json?.code ?? json?.ret ?? json?.status;
    if (rawCode !== undefined && rawCode !== null && Number(rawCode) === 429) {
        return true;
    }
    const message = `${json?.msg ?? ""} ${json?.message ?? ""}`;
    return /访问次数超过限制|rate\s*limit|too many requests|frequent|quá nhiều yêu cầu|vượt quá giới hạn/i.test(message);
}

function doesJwtAccountMatch(token, expectedUsername) {
    const expected = typeof expectedUsername === "string" ? expectedUsername.trim().toLowerCase() : "";
    const payload = parseJwtPayload(token);
    const actual = typeof payload?.account === "string" ? payload.account.trim().toLowerCase() : "";
    if (!expected || !actual || !expected.includes("@") || !actual.includes("@")) {
        return true;
    }
    return expected === actual;
}

function isReloginTokenFresh(tokenTimestamp, startedAt, readyAt, didAccountSwitch = false) {
    if (!Number.isFinite(tokenTimestamp)) return false;
    const minTimestamp = didAccountSwitch && Number.isFinite(readyAt) ? readyAt : startedAt;
    return Number.isFinite(minTimestamp) && tokenTimestamp >= minTimestamp;
}

function translatePassportError(rawError, lang = DEFAULT_LANGUAGE) {
    const text = String(rawError ?? "").trim();
    if (!text) return t("unknownError", {}, lang);
    if (/password\s*validate\s*failed|incorrect\s*password|wrong\s*password|invalid.{0,15}password|code\s*100024|密码错误|账号或密码错误|sai mật khẩu|mật khẩu không đúng/i.test(text)) {
        return t("loginErrorWrongPassword", {}, lang);
    }
    if (/account\s*not\s*register|not\s*registered|account.{0,15}not\s*exist|user.{0,15}not\s*exist|账号不存在|未注册|chưa được đăng ký/i.test(text)) {
        return t("loginErrorAccountNotRegistered", {}, lang);
    }
    if (/login request timed out without confirmation/i.test(text)) {
        return t("loginErrorTimeout", {}, lang);
    }
    return text;
}

function parseWebhookUrls(rawInput) {
    if (!rawInput) return [];
    const lines = Array.isArray(rawInput) ? rawInput : String(rawInput).split("\n");
    return [...new Set(lines.map(u => String(u).trim()).filter(u => u.startsWith("http")))];
}

function isHttpUrl(rawUrl) {
    if (!rawUrl || typeof rawUrl !== "string") return false;
    try {
        const parsed = new URL(rawUrl.trim());
        return parsed.protocol === "https:" || parsed.protocol === "http:";
    } catch {
        return false;
    }
}

function collectLeaderboardWebhookTargets(storage, {
    sendDiscord = true,
    sendTelegram = true,
    requireChannelEnabled = true,
} = {}) {
    const src = storage && typeof storage === "object" ? storage : {};
    const discordUrls = [...new Set([
        ...parseWebhookUrls(src.discordWebhookUrl),
        ...parseWebhookUrls(src.webhookUrl).filter(u => u.includes("discord.com") || u.includes("discordapp.com")),
    ])];
    const telegramUrls = [...new Set([
        ...parseWebhookUrls(src.telegramWebhookUrl),
        ...parseWebhookUrls(src.webhookUrl).filter(u => u.includes("api.telegram.org")),
    ])];
    const legacyFallback = src.discordWebhookEnabled === undefined &&
        src.telegramWebhookEnabled === undefined &&
        src.webhookEnabled === true;

    const allowDiscord = sendDiscord && (
        requireChannelEnabled
            ? (src.discordWebhookEnabled === true || legacyFallback)
            : (src.discordWebhookEnabled === true || discordUrls.length > 0)
    );
    const allowTelegram = sendTelegram && (
        requireChannelEnabled
            ? (src.telegramWebhookEnabled === true || legacyFallback)
            : (src.telegramWebhookEnabled === true || telegramUrls.length > 0)
    );

    const targets = [];
    if (allowDiscord) {
        for (const url of discordUrls) targets.push({ type: "discord", url });
    }
    if (allowTelegram) {
        for (const url of telegramUrls) targets.push({ type: "telegram", url });
    }
    return targets;
}

function drawRoundRect(ctx, x, y, w, h, r) {
    if (typeof ctx.roundRect === "function") {
        ctx.beginPath();
        ctx.roundRect(x, y, w, h, r);
        return;
    }
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
}

function computeLeaderboardLayout(ranked) {
    const top3 = ranked.slice(0, 3);
    const runnersUp = ranked.slice(3, 8);
    const dpr = 2;
    const baseW = 680;
    const headerH = 104;
    const podiumH = top3.length > 0 ? 275 : 80;
    const runnersH = runnersUp.length > 0 ? 46 + (runnersUp.length * 44) : 0;
    const footerH = 50;
    const baseH = headerH + podiumH + runnersH + footerH;
    const slots = [];
    if (top3.length >= 2) slots.push({ rank: 2, char: top3[1] });
    if (top3.length >= 1) slots.push({ rank: 1, char: top3[0] });
    if (top3.length >= 3) slots.push({ rank: 3, char: top3[2] });
    return { top3, runnersUp, slots, dpr, baseW, baseH };
}

function drawLeaderboardCard(ctx, layout, weekKey, lang, {
    slotAvatars = [],
    slotRewardImgs = [],
    closeAvatars = false,
} = {}) {
    const { top3, runnersUp, slots, dpr, baseW, baseH } = layout;
    const fontSans = "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif";
    ctx.scale(dpr, dpr);

    // 1. Background
    ctx.fillStyle = "#181715";
    ctx.fillRect(0, 0, baseW, baseH);

    const glow = ctx.createRadialGradient(baseW / 2, 40, 20, baseW / 2, 40, 340);
    glow.addColorStop(0, "rgba(204, 120, 92, 0.14)");
    glow.addColorStop(1, "rgba(24, 23, 21, 0)");
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, baseW, baseH);

    ctx.strokeStyle = "#2d2a26";
    ctx.lineWidth = 1;
    drawRoundRect(ctx, 1, 1, baseW - 2, baseH - 2, 12);
    ctx.stroke();

    // 2. Header
    ctx.fillStyle = "#252320";
    drawRoundRect(ctx, 28, 22, 120, 22, 11);
    ctx.fill();
    ctx.strokeStyle = "#3d3a35";
    drawRoundRect(ctx, 28, 22, 120, 22, 11);
    ctx.stroke();

    ctx.fillStyle = "#cc785c";
    ctx.font = `bold 10px ${fontSans}`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("ROK WEEKLY AUTO", 88, 33);

    ctx.textAlign = "left";
    ctx.textBaseline = "alphabetic";
    ctx.fillStyle = "#faf9f5";
    ctx.font = `bold 20px ${fontSans}`;
    const titleText = t("shareModalTitle", {}, lang) || "Weekly Luck Leaderboard";
    ctx.fillText(titleText, 28, 70);

    ctx.fillStyle = "#a09d96";
    ctx.font = `12px ${fontSans}`;
    const metaText = `Week: ${weekKey} • ${t("leaderboardMeta", {}, lang) || "Resets Friday 00:05 UTC"}`;
    ctx.fillText(metaText, 28, 88);

    ctx.strokeStyle = "#282623";
    ctx.beginPath();
    ctx.moveTo(28, 102);
    ctx.lineTo(baseW - 28, 102);
    ctx.stroke();

    let curY = 115;

    // 3. Podium Top 3
    if (top3.length > 0) {
        const colW = 180;
        const gap = 20;
        const totalPodiumW = (slots.length * colW) + ((slots.length - 1) * gap);
        const startX = (baseW - totalPodiumW) / 2;

        const rankColors = {
            1: { main: "#d97706", grad1: "rgba(217, 119, 6, 0.28)", grad2: "rgba(37, 35, 32, 0.95)", border: "#d97706", height: 86 },
            2: { main: "#94a3b8", grad1: "rgba(148, 163, 184, 0.22)", grad2: "rgba(37, 35, 32, 0.95)", border: "#64748b", height: 68 },
            3: { main: "#cc785c", grad1: "rgba(204, 120, 92, 0.22)", grad2: "rgba(37, 35, 32, 0.95)", border: "#a9583e", height: 54 },
        };

        const podiumBaseline = curY + 248;

        for (let i = 0; i < slots.length; i++) {
            const slot = slots[i];
            const cfg = rankColors[slot.rank];
            const x = startX + (i * (colW + gap));
            const pTop = podiumBaseline - cfg.height;

            const pedGrad = ctx.createLinearGradient(x, pTop, x, podiumBaseline);
            pedGrad.addColorStop(0, cfg.grad1);
            pedGrad.addColorStop(1, cfg.grad2);
            ctx.fillStyle = pedGrad;
            drawRoundRect(ctx, x, pTop, colW, cfg.height, 8);
            ctx.fill();
            ctx.strokeStyle = cfg.border;
            ctx.lineWidth = 1.2;
            drawRoundRect(ctx, x, pTop, colW, cfg.height, 8);
            ctx.stroke();

            const topRewards = getTopCharacterRewards(slot.char.rewards, 3);
            const rewImgs = slotRewardImgs[i] || [];
            if (topRewards.length > 0) {
                if (rewImgs.some(Boolean)) {
                    const badgeW = 50;
                    const badgeH = 24;
                    const totalBadgesW = (topRewards.length * badgeW) + ((topRewards.length - 1) * 6);
                    let rx = x + ((colW - totalBadgesW) / 2);
                    const ry = pTop + 10;
                    for (let rIdx = 0; rIdx < topRewards.length; rIdx++) {
                        const r = topRewards[rIdx];
                        const rImg = rewImgs[rIdx];
                        ctx.fillStyle = "#181715";
                        drawRoundRect(ctx, rx, ry, badgeW, badgeH, 12);
                        ctx.fill();
                        ctx.strokeStyle = "#383530";
                        ctx.lineWidth = 1;
                        drawRoundRect(ctx, rx, ry, badgeW, badgeH, 12);
                        ctx.stroke();

                        if (rImg) {
                            ctx.drawImage(rImg, rx + 3, ry + 2, 20, 20);
                        }
                        ctx.fillStyle = "#faf9f5";
                        ctx.font = "bold 10px monospace";
                        ctx.textAlign = "left";
                        ctx.textBaseline = "middle";
                        ctx.fillText(`x${r.count}`, rx + 26, ry + 12);
                        rx += badgeW + 6;
                    }
                } else {
                    const rewStr = topRewards.map(r => `x${r.count} ${translateRewardName(r.name, lang)}`).join(" • ");
                    ctx.fillStyle = "#e8e0d2";
                    ctx.font = `9.5px ${fontSans}`;
                    ctx.textAlign = "center";
                    ctx.textBaseline = "alphabetic";
                    ctx.fillText(rewStr.length > 28 ? rewStr.slice(0, 26) + "…" : rewStr, x + (colW / 2), pTop + 22);
                }
            }

            const pillW = 82;
            const pillH = 19;
            const pillX = x + ((colW - pillW) / 2);
            const pillY = podiumBaseline - 25;
            ctx.fillStyle = "#181715";
            drawRoundRect(ctx, pillX, pillY, pillW, pillH, 9.5);
            ctx.fill();
            ctx.strokeStyle = cfg.border;
            ctx.lineWidth = 1;
            drawRoundRect(ctx, pillX, pillY, pillW, pillH, 9.5);
            ctx.stroke();

            ctx.fillStyle = cfg.main;
            ctx.font = "bold 10px monospace";
            ctx.textAlign = "center";
            ctx.textBaseline = "middle";
            ctx.fillText(`${Number(slot.char.score).toLocaleString()} pts`, x + (colW / 2), pillY + 9.5);

            const avatarR = slot.rank === 1 ? 26 : 22;
            const avatarX = x + (colW / 2);
            const avatarY = pTop - 44 - avatarR;

            ctx.fillStyle = cfg.main;
            ctx.font = `bold ${slot.rank === 1 ? 16 : 14}px sans-serif`;
            ctx.textAlign = "center";
            ctx.textBaseline = "middle";
            ctx.fillText(slot.rank === 1 ? "👑" : (slot.rank === 2 ? "🥈" : "🥉"), avatarX, avatarY - avatarR - 11);

            ctx.beginPath();
            ctx.arc(avatarX, avatarY, avatarR + 2.5, 0, Math.PI * 2);
            ctx.fillStyle = cfg.main;
            ctx.fill();

            ctx.beginPath();
            ctx.arc(avatarX, avatarY, avatarR, 0, Math.PI * 2);
            ctx.fillStyle = "#252320";
            ctx.fill();

            const avatarImg = slotAvatars[i];
            if (avatarImg) {
                ctx.save();
                ctx.beginPath();
                ctx.arc(avatarX, avatarY, avatarR, 0, Math.PI * 2);
                ctx.clip();
                ctx.drawImage(avatarImg, avatarX - avatarR, avatarY - avatarR, avatarR * 2, avatarR * 2);
                ctx.restore();
                if (closeAvatars && typeof avatarImg.close === "function") avatarImg.close();
            } else {
                const initials = getInitials(slot.char.name);
                ctx.fillStyle = "#faf9f5";
                ctx.font = `bold ${slot.rank === 1 ? 16 : 13}px ${fontSans}`;
                ctx.textAlign = "center";
                ctx.textBaseline = "middle";
                ctx.fillText(initials, avatarX, avatarY);
            }

            ctx.fillStyle = cfg.main;
            drawRoundRect(ctx, avatarX - 14, avatarY + avatarR - 7, 28, 15, 7.5);
            ctx.fill();
            ctx.fillStyle = "#ffffff";
            ctx.font = "bold 9.5px monospace";
            ctx.textAlign = "center";
            ctx.textBaseline = "middle";
            ctx.fillText(`#${slot.rank}`, avatarX, avatarY + avatarR + 0.5);

            ctx.fillStyle = "#faf9f5";
            ctx.font = `bold 12px ${fontSans}`;
            ctx.textAlign = "center";
            ctx.textBaseline = "middle";
            const cName = slot.char.name || slot.char.roleId;
            const cNameTrunc = cName.length > 18 ? cName.slice(0, 16) + "…" : cName;
            ctx.fillText(cNameTrunc, avatarX, pTop - 22);

            const svrStr = slot.char.svrId ? `#${slot.char.svrId}` : "";
            if (svrStr) {
                ctx.fillStyle = "#a09d96";
                ctx.font = `10px ${fontSans}`;
                ctx.fillText(svrStr, avatarX, pTop - 9);
            }
        }
        curY = podiumBaseline + 16;
    }

    // 4. Runners-up (Ranks 4 to 8)
    if (runnersUp.length > 0) {
        ctx.textAlign = "left";
        ctx.fillStyle = "#a09d96";
        ctx.font = `bold 11px ${fontSans}`;
        const runnersTitle = t("runnersUp", {}, lang) || "RUNNERS-UP";
        ctx.fillText(runnersTitle.toUpperCase(), 32, curY + 14);
        curY += 24;

        runnersUp.forEach((runner, idx) => {
            const rankNum = idx + 4;
            const rowX = 28;
            const rowW = baseW - 56;
            const rowH = 36;

            ctx.fillStyle = "#1f1e1b";
            drawRoundRect(ctx, rowX, curY, rowW, rowH, 6);
            ctx.fill();
            ctx.strokeStyle = "#2d2a26";
            ctx.lineWidth = 1;
            drawRoundRect(ctx, rowX, curY, rowW, rowH, 6);
            ctx.stroke();

            ctx.fillStyle = "#cc785c";
            ctx.font = "bold 11px monospace";
            ctx.textAlign = "left";
            ctx.fillText(`#${rankNum}`, rowX + 12, curY + 22);

            ctx.fillStyle = "#faf9f5";
            ctx.font = `bold 11px ${fontSans}`;
            const svrText = runner.svrId ? ` (#${runner.svrId})` : "";
            const fullName = `${runner.name || runner.roleId}${svrText}`;
            ctx.fillText(fullName.length > 25 ? fullName.slice(0, 23) + "…" : fullName, rowX + 44, curY + 22);

            const topRew = getTopCharacterRewards(runner.rewards, 2);
            if (topRew.length > 0) {
                const rewStr = topRew.map(r => `x${r.count} ${translateRewardName(r.name, lang)}`).join(", ");
                ctx.fillStyle = "#8e8b82";
                ctx.font = `10px ${fontSans}`;
                ctx.fillText(rewStr.length > 30 ? rewStr.slice(0, 28) + "…" : rewStr, rowX + 240, curY + 22);
            }

            ctx.fillStyle = "#252320";
            drawRoundRect(ctx, rowX + rowW - 84, curY + 7, 72, 22, 11);
            ctx.fill();
            ctx.fillStyle = "#cc785c";
            ctx.font = "bold 10.5px monospace";
            ctx.textAlign = "center";
            ctx.fillText(`${Number(runner.score).toLocaleString()} pts`, rowX + rowW - 48, curY + 22);

            curY += rowH + 6;
        });
    }

    // 5. Footer
    ctx.strokeStyle = "#282623";
    ctx.beginPath();
    ctx.moveTo(28, baseH - 36);
    ctx.lineTo(baseW - 28, baseH - 36);
    ctx.stroke();

    ctx.textAlign = "left";
    ctx.fillStyle = "#6c6a64";
    ctx.font = `10px ${fontSans}`;
    ctx.fillText("Rise of Kingdoms Weekly Auto • https://github.com/Iwant2dye8976/rokautodraw", 28, baseH - 18);

    ctx.textAlign = "right";
    const dateStr = new Date().toISOString().slice(0, 10);
    ctx.fillText(dateStr, baseW - 28, baseH - 18);
}

function buildWebhookBody(webhookUrl, text, discordPayload = null) {
    if (webhookUrl.includes("discord.com/api/webhooks") || webhookUrl.includes("discordapp.com/api/webhooks")) {
        return discordPayload || { content: text };
    }
    if (webhookUrl.includes("api.telegram.org/bot")) {
        const chatId = new URL(webhookUrl).searchParams.get("chat_id");
        return chatId ? { chat_id: chatId, text } : { text };
    }
    return { text, content: text };
}

function getWebhookPhotoEndpoint(webhookUrl) {
    if (!webhookUrl || typeof webhookUrl !== "string") return "";
    if (webhookUrl.includes("api.telegram.org/bot")) {
        return webhookUrl.replace("/sendMessage", "/sendPhoto");
    }
    return webhookUrl;
}

function buildDiscordImagePayload(title, caption) {
    return {
        content: `**${title}**`,
        embeds: [{
            title: title,
            description: caption,
            color: 16757578,
            image: { url: "attachment://leaderboard.png" },
            footer: { text: "ROK Weekly Auto" }
        }]
    };
}

function buildDrawRequest(mall, role, identifiers, token, webpayToken, lang = DEFAULT_LANGUAGE, drawApiBase = "https://plat-campaign-api.lilithgame.com") {
    const config = STORE_CONFIG[mall];
    if (!config) {
        throw new Error(`Unknown store: ${mall}`);
    }
    if (config.drawApiUrl) {
        return {
            url: config.drawApiUrl,
            options: {
                method: "POST",
                headers: {
                    accept: "application/json, text/plain, */*",
                    "content-type": "application/json",
                    token: webpayToken,
                },
                body: JSON.stringify({
                    mallId: Number(config.mallId),
                    appId: Number(identifiers.appId),
                    appUid: Number(identifiers.appUid),
                    roleId: String(role.roleId),
                    mallActivityId: Number(config.mallActivityId),
                    componentId: String(config.componentId),
                    action: "draw",
                    language: "en",
                }),
                mode: "cors",
                credentials: "omit",
            },
        };
    }
    const rolePayload = {
        name: role.name, avatar: role.avatar,
        svrId: role.svrId, svrName: "", roleId: role.roleId,
        gmEnvId: "", bbxRegion: "global",
        appId: identifiers.appId, appUid: identifiers.appUid
    };
    return {
        url: `${drawApiBase}/page/${config.pageId}/trigger`,
        options: {
            method: "POST",
            headers: {
                authorization: token,
                accept: "application/json",
                "content-type": "application/json;charset=UTF-8"
            },
            body: JSON.stringify({
                language: "en",
                role: rolePayload,
                componentId: config.componentId,
                action: "drawing",
                params: {}
            })
        },
    };
}

function extractDrawResult(result, lang = DEFAULT_LANGUAGE) {
    const rewardId = result?.data?.result?.rewardId ?? result?.data?.rewardId ?? null;
    const rewardIdStr = rewardId !== null && rewardId !== undefined ? String(rewardId) : null;
    const lottery = result?.data?.card?.benefit?.lottery;
    const lotteryRewards = Array.isArray(lottery?.rewards) ? lottery.rewards : [];
    const matchedLotteryReward = rewardIdStr
        ? lotteryRewards.find(item => item && String(item.id) === rewardIdStr)
        : null;
    const reward = (rewardIdStr ? getRewardNameById(rewardIdStr, lang) : null) ||
        (matchedLotteryReward?.name ? translateRewardName(matchedLotteryReward.name, lang) : null) ||
        (result?.data?.reward ? translateRewardName(result.data.reward, lang) : null) ||
        (rewardIdStr ? t("rewardFallback", { id: rewardIdStr }, lang) : null);
    const rawRemaining = lottery?.remainingDraws;
    const numericRemaining = rawRemaining !== undefined && rawRemaining !== null ? Number(rawRemaining) : NaN;
    const remainingDraws = Number.isFinite(numericRemaining) ? Math.max(0, numericRemaining) : null;
    return {
        rewardId: rewardIdStr,
        reward,
        remainingDraws,
    };
}

function normalizeWebpayRoles(roleList) {
    if (!Array.isArray(roleList)) return null;
    return roleList
        .filter(r => r && r.roleId !== undefined && r.roleId !== null)
        .map(r => ({
            ...r,
            roleId: String(r.roleId),
            name: r.name ?? r.userName ?? "",
            svrId: String(r.svrId ?? r.serverId ?? ""),
            svrName: r.svrName ?? r.serverName ?? "",
            avatar: r.avatar || "",
        }));
}

function normalizeWebpayHistory(json) {
    if (!json || typeof json !== "object") return json;
    const list = json?.data?.list;
    if (!Array.isArray(list)) return json;
    return {
        ...json,
        data: {
            ...json.data,
            list: list.map(item => ({
                ...item,
                timestamp: item?.timestamp ?? item?.time ?? null,
                num: item?.num ?? item?.count ?? 1,
            })),
        },
    };
}

function getRewardIcons(manifest) {
    const icons = {};
    const visited = new WeakSet();
    const visit = value => {
        if (!value || typeof value !== "object" || visited.has(value)) return;
        visited.add(value);
        if (value.id && typeof value.icon === "string" && value.icon.startsWith("http")) {
            icons[String(value.id)] = value.icon;
            if (value.name) icons[String(value.name)] = value.icon;
        }
        for (const child of Object.values(value)) visit(child);
    };
    visit(manifest);
    return icons;
}

function buildSingleDiscordRewardEmbed(storeName, role, rewards, sessionRewardIcons, lang = DEFAULT_LANGUAGE) {
    const rewardLines = Object.entries(rewards).map(([name, count]) => {
        const displayName = translateRewardName(name, lang);
        const icon = sessionRewardIcons[name] || sessionRewardIcons[displayName];
        return (icon && typeof icon === "string" && icon.startsWith("http"))
            ? `**[${displayName}](${icon}) x${count}**`
            : `**${displayName} x${count}**`;
    }).join("\n");

    const embed = {
        title: `🎉 LUCKY DRAW - ${storeName.toUpperCase()}`,
        color: 16757578,
        fields: [
            {
                name: t("embedCharacter", {}, lang),
                value: `**${role.name || "N/A"}**`,
                inline: true,
            },
            {
                name: t("embedCharacterId", {}, lang),
                value: String(role.roleId || "N/A"),
                inline: true,
            },
            {
                name: t("embedRewards", {}, lang),
                value: rewardLines || t("embedNoItems", {}, lang),
                inline: false,
            },
        ],
        footer: {
            text: `${storeName} • Lucky Draw System`,
        },
        timestamp: new Date().toISOString(),
    };

    if (role.avatar && typeof role.avatar === "string" && role.avatar.startsWith("http")) {
        embed.thumbnail = { url: role.avatar };
    }

    const firstIcon = Object.keys(rewards)
        .map(name => sessionRewardIcons[name] || sessionRewardIcons[translateRewardName(name, lang)])
        .find(u => u && typeof u === "string" && u.startsWith("http"));
    if (firstIcon) {
        embed.image = { url: firstIcon };
    }

    return embed;
}

function getRoleDrawCount(manifest, mall, lang = DEFAULT_LANGUAGE) {
    const componentId = STORE_CONFIG[mall]?.componentId;
    if (!componentId || !manifest || typeof manifest !== "object") {
        throw new Error(t("invalidManifestError", { store: STORE_NAMES[mall] }, lang));
    }

    const cards = manifest?.data?.cards;
    if (Array.isArray(cards)) {
        const targetActivityId = STORE_CONFIG[mall]?.mallActivityId;
        const hasRemaining = lottery =>
            lottery && Object.prototype.hasOwnProperty.call(lottery, "remainingDraws");
        const lotteries = cards.map(card => ({
            mallActivityId: card?.mallActivityId,
            lottery: card?.benefit?.lottery,
        })).filter(entry => hasRemaining(entry.lottery));

        const matchingByComponent = lotteries.filter(
            entry => String(entry.lottery.componentId) === componentId
        );
        const matchingByActivity = matchingByComponent.length > 0
            ? matchingByComponent
            : lotteries.filter(
                entry => targetActivityId !== undefined && Number(entry.mallActivityId) === Number(targetActivityId)
            );
        const candidates = matchingByActivity.length > 0 ? matchingByActivity : lotteries;
        if (candidates.length === 0) return 0;

        const rawCount = candidates[0].lottery.remainingDraws;
        if (typeof rawCount === "string" && rawCount.trim() === "") {
            throw new Error(t("invalidDrawCounterError", { store: STORE_NAMES[mall] }, lang));
        }
        const count = Number(rawCount);
        if (!Number.isSafeInteger(count) || count < 0) {
            throw new Error(t("invalidDrawCounterError", { store: STORE_NAMES[mall] }, lang));
        }
        return count;
    }

    const counters = [];
    const visited = new WeakSet();
    const visit = value => {
        if (!value || typeof value !== "object" || visited.has(value)) return;
        visited.add(value);

        if (
            value.params &&
            typeof value.params === "object" &&
            Object.prototype.hasOwnProperty.call(value.params, "curDrawTimes")
        ) {
            const identifiers = [
                value.componentId,
                value.component_id,
                value.componentID,
                value.id,
                value.cid,
            ].filter(identifier => identifier !== undefined && identifier !== null)
                .map(String);
            counters.push({
                rawCount: value.params.curDrawTimes,
                matchesComponent: identifiers.includes(componentId),
            });
        }

        for (const child of Object.values(value)) visit(child);
    };
    visit(manifest);

    const matchingCounters = counters.filter(counter => counter.matchesComponent);
    const candidates = matchingCounters.length > 0
        ? matchingCounters
        : counters.length === 1 ? counters : [];
    if (candidates.length !== 1) {
        throw new Error(
            t("missingDrawCounterError", { store: STORE_NAMES[mall] }, lang)
        );
    }

    const rawCount = candidates[0].rawCount;
    if (typeof rawCount === "string" && rawCount.trim() === "") {
        throw new Error(t("invalidDrawCounterError", { store: STORE_NAMES[mall] }, lang));
    }
    const count = Number(rawCount);
    if (!Number.isSafeInteger(count) || count < 0) {
        throw new Error(t("invalidDrawCounterError", { store: STORE_NAMES[mall] }, lang));
    }
    return count;
}

function getNextUtcResetTime(targetDay = "5", referenceTime = Date.now()) {
    const now = new Date(referenceTime);
    const target = new Date(Date.UTC(
        now.getUTCFullYear(),
        now.getUTCMonth(),
        now.getUTCDate(),
        0, 5, 0, 0
    ));

    if (targetDay === "everyday" || targetDay === "daily") {
        if (target.getTime() <= now.getTime()) {
            target.setUTCDate(target.getUTCDate() + 1);
        }
        return target.getTime();
    }

    const dayNum = Number(targetDay);
    let daysToAdd = (dayNum - now.getUTCDay() + 7) % 7;
    if (daysToAdd === 0 && target.getTime() <= now.getTime()) {
        daysToAdd = 7;
    }
    target.setUTCDate(target.getUTCDate() + daysToAdd);
    return target.getTime();
}

function getPreResetReloginTime(targetDay = "5", referenceTime = Date.now()) {
    const nextReset = getNextUtcResetTime(targetDay, referenceTime);
    const preReset = nextReset - 15 * 60 * 1000;
    if (preReset > referenceTime) return preReset;
    const periodMs = (targetDay === "everyday" || targetDay === "daily")
        ? 24 * 60 * 60 * 1000
        : 7 * 24 * 60 * 60 * 1000;
    return preReset + periodMs;
}

function getCurrentWeekKey(now = new Date()) {
    const d = now instanceof Date ? now : new Date(now);
    const candidate = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()));
    let daysSinceFriday = (d.getUTCDay() - 5 + 7) % 7;
    if (daysSinceFriday === 0) {
        const friResetToday = Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate(), 0, 5, 0, 0);
        if (d.getTime() < friResetToday) daysSinceFriday = 7;
    }
    candidate.setUTCDate(candidate.getUTCDate() - daysSinceFriday);
    return candidate.toISOString().slice(0, 10);
}

function getTodayUtcDateString(d = new Date()) {
    return new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate())).toISOString().slice(0, 10);
}

function getPreviousUtcResetTime(targetDay = "5", referenceTime = Date.now()) {
    const nextReset = getNextUtcResetTime(targetDay, referenceTime);
    const periodMs = (targetDay === "everyday" || targetDay === "daily")
        ? 24 * 60 * 60 * 1000
        : 7 * 24 * 60 * 60 * 1000;
    return nextReset - periodMs;
}

function isUtcResetMissed(now, targetDay = "5", lastCheckedDate) {
    const nowTime = now instanceof Date ? now.getTime() : Number(now || Date.now());
    const lastResetTime = getPreviousUtcResetTime(targetDay, nowTime);
    const lastResetDateStr = getTodayUtcDateString(new Date(lastResetTime));
    return !lastCheckedDate || lastCheckedDate < lastResetDateStr;
}

function normalizeSearchText(str) {
    return String(str ?? "")
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/đ/g, "d")
        .replace(/Đ/g, "D");
}

function parseSearchQuery(rawQuery) {
    const q = String(rawQuery ?? "").trim().toLowerCase();
    if (!q) return null;
    const qClean = q.replace(/^#/, "");
    return { q, qClean, qNorm: normalizeSearchText(qClean) };
}

function matchesSearch(role, rawQuery, parsedQuery) {
    const parsed = parsedQuery || parseSearchQuery(rawQuery);
    if (!parsed) return true;
    const { q, qClean, qNorm } = parsed;
    const name = String(role?.name ?? "").toLowerCase();
    const id = String(role?.roleId ?? "").toLowerCase();
    const svr = String(role?.svrId ?? "").toLowerCase();
    return name.includes(q) || id.includes(q) || svr.includes(qClean) ||
        name.includes(qClean) || id.includes(qClean) ||
        normalizeSearchText(name).includes(qNorm) ||
        normalizeSearchText(svr).includes(qNorm);
}

function escapeCsvCell(cell) {
    let str = String(cell ?? "");
    if (/^[=+\-@]/.test(str)) {
        str = "'" + str;
    }
    return `"${str.replace(/"/g, '""')}"`;
}

function toCsv(rows) {
    return "\uFEFF" + rows
        .map(row => row.map(escapeCsvCell).join(","))
        .join("\r\n");
}

function hasValidCredentials(account) {
    return Boolean(
        account &&
        typeof account.username === "string" &&
        account.username.trim() !== "" &&
        typeof account.password === "string" &&
        account.password !== ""
    );
}

function stripStoreAccountsPasswords(storeAccounts) {
    if (!storeAccounts || typeof storeAccounts !== "object") return storeAccounts;
    const stripped = {};
    for (const [mall, accounts] of Object.entries(storeAccounts)) {
        stripped[mall] = Array.isArray(accounts)
            ? accounts.map(acc => ({ id: acc.id, username: acc.username, password: "" }))
            : [];
    }
    return stripped;
}

function mergeRewardTotals(existing, sessionRewards) {
    const totals = { ...(existing || {}) };
    for (const [name, count] of Object.entries(sessionRewards || {})) {
        totals[name] = (totals[name] || 0) + count;
    }
    return totals;
}

const REWARD_POINTS = {
    "2.000 Đá Quý": 2000,
    "2,000 Gems": 2000,
    "Tăng tốc 24 giờ": 1500,
    "24-Hour Speedup": 1500,
    "Rương Tự Chọn Vật Liệu Trang Bị": 1400,
    "Equipment Material Choice Chest": 1400,
    "Tăng tốc 8 giờ": 600,
    "8-Hour Speedup": 600,
    "500 Đá Quý": 500,
    "500 Gems": 500,
    "Tăng tốc 3 giờ": 300,
    "3-Hour Speedup": 300,
    "200 Đá Quý": 200,
    "200 Gems": 200,
};

function getRewardPoints(rewardName) {
    return Object.prototype.hasOwnProperty.call(REWARD_POINTS, rewardName)
        ? REWARD_POINTS[rewardName]
        : 100;
}

function filterRolesForDraw(roles, favIds, drawFavoritesOnly) {
    const favSet = new Set((Array.isArray(favIds) ? favIds : []).map(id => String(id ?? "")));
    const sorted = [...(roles || [])].sort((a, b) => {
        const aFav = favSet.has(String(a?.roleId ?? "")) ? 1 : 0;
        const bFav = favSet.has(String(b?.roleId ?? "")) ? 1 : 0;
        return bFav - aFav;
    });
    if (drawFavoritesOnly) {
        const favRoles = sorted.filter(r => favSet.has(String(r?.roleId ?? "")));
        if (favRoles.length > 0) {
            return { rolesToDraw: favRoles, filteredByFavorites: true };
        }
    }
    return { rolesToDraw: sorted, filteredByFavorites: false };
}

function mergeReloginQueue(existingQueue, activeMall, activeAccountId, itemsToAdd) {
    const merged = Array.isArray(existingQueue) && existingQueue.length > 0
        ? [...existingQueue]
        : (activeMall ? [{ mall: activeMall, accountId: activeAccountId }] : []);
    for (const item of Array.isArray(itemsToAdd) ? itemsToAdd : []) {
        if (!item?.mall) continue;
        if (!merged.some(q => q.mall === item.mall && q.accountId === item.accountId)) {
            merged.push({ mall: item.mall, accountId: item.accountId });
        }
    }
    return merged;
}

function progressReloginQueue(queue, currentIndex, expectedMall, expectedAccountId, failure = null) {
    if (!Array.isArray(queue) || !queue[currentIndex]) return null;
    const current = queue[currentIndex];
    if (current.mall !== expectedMall || current.accountId !== expectedAccountId) return null;
    const failures = failure ? [{ mall: expectedMall, accountId: expectedAccountId, error: failure }] : [];
    const nextIndex = currentIndex + 1;
    if (nextIndex < queue.length) {
        return { nextIndex, nextItem: queue[nextIndex], failures, finished: false };
    }
    return { nextIndex, nextItem: null, failures, finished: true };
}

function getAlarmSyncPlan({ enabled, mode, intervalMinutes, utcResetDay }) {
    if (!enabled) {
        return { toClear: ["dailyResetCheck", "utcResetCheck", "utcPreResetRelogin"], toCreate: null, activeMode: "none" };
    }
    if (mode === "utcReset") {
        const periodInMinutes = (utcResetDay === "everyday" || utcResetDay === "daily") ? 24 * 60 : 7 * 24 * 60;
        return {
            toClear: ["dailyResetCheck"],
            toCreate: { name: "utcResetCheck", periodInMinutes },
            activeMode: "utcReset",
        };
    }
    return {
        toClear: ["utcResetCheck", "utcPreResetRelogin"],
        toCreate: { name: "dailyResetCheck", periodInMinutes: intervalMinutes || 60 },
        activeMode: "interval",
    };
}

function mergeWeeklyStats(existingWeeklyStats, weekKey, mall, roleRewardsEntries) {
    const isSameWeek = existingWeeklyStats && existingWeeklyStats.weekKey === weekKey;
    const rewardTotals = isSameWeek && existingWeeklyStats.rewardTotals
        ? { ...existingWeeklyStats.rewardTotals }
        : {};
    const characterScores = isSameWeek && existingWeeklyStats.characterScores
        ? { ...existingWeeklyStats.characterScores }
        : {};

    for (const entry of roleRewardsEntries || []) {
        const role = entry?.role;
        const rewards = entry?.rewards || {};
        if (!role?.roleId) continue;

        const charKey = `${mall}:${role.roleId}`;
        const prev = characterScores[charKey] || {
            name: role.name || String(role.roleId),
            roleId: String(role.roleId),
            svrId: String(role.svrId || ""),
            avatar: role.avatar || "",
            mall,
            score: 0,
            draws: 0,
            rewards: {},
        };
        const mergedCharRewards = { ...(prev.rewards || {}) };
        let addedScore = 0;
        let addedDraws = 0;

        for (const [rewardName, count] of Object.entries(rewards)) {
            const num = Number(count) || 0;
            if (num <= 0) continue;
            rewardTotals[rewardName] = (rewardTotals[rewardName] || 0) + num;
            mergedCharRewards[rewardName] = (mergedCharRewards[rewardName] || 0) + num;
            addedScore += getRewardPoints(rewardName) * num;
            addedDraws += num;
        }

        characterScores[charKey] = {
            ...prev,
            name: role.name || prev.name,
            svrId: String(role.svrId || prev.svrId || ""),
            avatar: role.avatar || prev.avatar || "",
            score: (prev.score || 0) + addedScore,
            draws: (prev.draws || 0) + addedDraws,
            rewards: mergedCharRewards,
        };
    }

    return { weekKey, rewardTotals, characterScores };
}

function getTopCharacterRewards(rewardsObj, limit = 3) {
    if (!rewardsObj || typeof rewardsObj !== "object") return [];
    return Object.entries(rewardsObj)
        .map(([name, count]) => ({
            name,
            count: Number(count) || 1,
            points: getRewardPoints(name),
        }))
        .filter(item => item.count > 0)
        .sort((a, b) => (b.points - a.points) || (b.count - a.count))
        .slice(0, limit);
}

function getRankedCharacterScores(characterScores) {
    if (!characterScores || typeof characterScores !== "object") return [];
    return Object.values(characterScores)
        .filter(item => item && item.score > 0)
        .sort((a, b) => (b.score - a.score) || ((b.draws || 0) - (a.draws || 0)));
}

function getInitials(name) {
    return String(name ?? "")
        .trim()
        .split(/\s+/)
        .filter(Boolean)
        .slice(0, 2)
        .map(part => part[0]?.toLocaleUpperCase() || "")
        .join("") || "?";
}

function extractAllAccountsDraws(storageData, storeAccounts, storeConfig = STORE_CONFIG) {
    const results = [];
    if (!storageData || typeof storageData !== "object") return results;
    const malls = storeConfig && typeof storeConfig === "object" ? Object.keys(storeConfig) : ["plutomall", "lilithstore"];

    for (const mall of malls) {
        const accounts = storeAccounts && typeof storeAccounts === "object" ? storeAccounts[mall] : undefined;
        const profiles = Array.isArray(accounts) && accounts.length > 0 ? accounts : [{ id: undefined }];
        for (const profile of profiles) {
            const id = profile?.id;
            const token = storageData[accountStorageKey(mall, id, "token")] ?? null;
            const isValidToken = storageData[accountStorageKey(mall, id, "isValidToken")] ?? null;
            const rawDraws = storageData[accountStorageKey(mall, id, "drawsLeft")];
            const drawsLeft = Number.isFinite(Number(rawDraws)) && rawDraws !== null && rawDraws !== undefined ? Number(rawDraws) : null;
            const isDrawing = Boolean(storageData[accountStorageKey(mall, id, "isDrawing")]);

            results.push({
                mall,
                accountId: id,
                token,
                isValidToken,
                drawsLeft,
                isDrawing,
            });
        }
    }
    return results;
}

function hasAccountsWithDrawsLeft(accounts) {
    if (!Array.isArray(accounts) || accounts.length === 0) return false;
    return accounts.some(acc => {
        if (!acc) return false;
        if (typeof acc === "number") return acc > 0;
        if (acc.isDrawing) return true;
        const draws = Number(acc.drawsLeft);
        if (Number.isFinite(draws) && draws > 0) return true;
        if (acc.token && acc.isValidToken !== false && (acc.drawsLeft === null || acc.drawsLeft === undefined)) {
            return true;
        }
        return false;
    });
}

function bytesToBase64(bytes) {
    let binary = "";
    for (let i = 0; i < bytes.length; i++) binary += String.fromCharCode(bytes[i]);
    return btoa(binary);
}

function base64ToBytes(b64) {
    const binary = atob(b64);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
    return bytes;
}

async function deriveAesGcmKey(passphrase, saltBytes, iterations = 100000) {
    const enc = new TextEncoder();
    const baseKey = await crypto.subtle.importKey(
        "raw",
        enc.encode(passphrase),
        "PBKDF2",
        false,
        ["deriveKey"]
    );
    return crypto.subtle.deriveKey(
        { name: "PBKDF2", salt: saltBytes, iterations, hash: "SHA-256" },
        baseKey,
        { name: "AES-GCM", length: 256 },
        false,
        ["encrypt", "decrypt"]
    );
}

async function encryptJsonWithPassphrase(data, passphrase) {
    const salt = crypto.getRandomValues(new Uint8Array(16));
    const iv = crypto.getRandomValues(new Uint8Array(12));
    const iterations = 100000;
    const key = await deriveAesGcmKey(passphrase, salt, iterations);
    const encoded = new TextEncoder().encode(JSON.stringify(data));
    const cipherBuf = await crypto.subtle.encrypt({ name: "AES-GCM", iv }, key, encoded);
    return {
        kdf: "PBKDF2-SHA256",
        iterations,
        cipher: "AES-GCM",
        salt: bytesToBase64(salt),
        iv: bytesToBase64(iv),
        data: bytesToBase64(new Uint8Array(cipherBuf)),
    };
}

async function decryptJsonWithPassphrase(envelope, passphrase, lang = DEFAULT_LANGUAGE) {
    try {
        const salt = base64ToBytes(envelope.salt);
        const iv = base64ToBytes(envelope.iv);
        const cipherBytes = base64ToBytes(envelope.data);
        const iterations = envelope.iterations === undefined ? 100000 : Number(envelope.iterations);
        if (!Number.isSafeInteger(iterations) || iterations < 100000 || iterations > 1000000) {
            throw new Error("Invalid PBKDF2 iteration count");
        }
        const key = await deriveAesGcmKey(passphrase, salt, iterations);
        const plainBuf = await crypto.subtle.decrypt({ name: "AES-GCM", iv }, key, cipherBytes);
        return JSON.parse(new TextDecoder().decode(plainBuf));
    } catch {
        throw new Error(t("decryptFailedError", {}, lang));
    }
}

function buildExportSettings(selectedKeys, storedSettings, currentSettings) {
    const settings = {};
    for (const key of selectedKeys) {
        if (Object.prototype.hasOwnProperty.call(storedSettings, key)) {
            settings[key] = storedSettings[key];
        } else if (Object.prototype.hasOwnProperty.call(currentSettings, key)) {
            settings[key] = currentSettings[key];
        }
    }
    if (selectedKeys.includes("webhookEnabled") && typeof storedSettings.webhookUrl === "string") {
        settings.webhookUrl = storedSettings.webhookUrl;
    }
    if (selectedKeys.includes("discordWebhookEnabled") && (typeof storedSettings.discordWebhookUrl === "string" || typeof currentSettings.discordWebhookUrl === "string")) {
        settings.discordWebhookUrl = storedSettings.discordWebhookUrl ?? currentSettings.discordWebhookUrl;
    }
    if (selectedKeys.includes("telegramWebhookEnabled") && (typeof storedSettings.telegramWebhookUrl === "string" || typeof currentSettings.telegramWebhookUrl === "string")) {
        settings.telegramWebhookUrl = storedSettings.telegramWebhookUrl ?? currentSettings.telegramWebhookUrl;
    }
    if (selectedKeys.includes("autoCheckMode") && (storedSettings.utcResetDay || currentSettings.utcResetDay)) {
        settings.utcResetDay = storedSettings.utcResetDay || currentSettings.utcResetDay || "5";
    }
    if (selectedKeys.includes("rewardTotals") && storedSettings.weeklyStats && typeof storedSettings.weeklyStats === "object") {
        settings.weeklyStats = storedSettings.weeklyStats;
    }
    return settings;
}

const CONFIG_SETTING_VALIDATORS = {
    drawFavoritesOnly: value => typeof value === "boolean",
    autoReloginEnabled: value => typeof value === "boolean",
    autoCheckIntervalMinutes: value => Number.isSafeInteger(value) && value >= 1,
    autoCheckEnabled: value => typeof value === "boolean",
    autoCheckMode: value => typeof value === "string" && ["utcReset", "interval"].includes(value),
    theme: value => typeof value === "string" && ["light", "dark", "system"].includes(value),
    language: value => typeof value === "string" && SUPPORTED_LANGUAGES.includes(value),
    utcResetDay: value => typeof value === "string" || Number.isInteger(value),
    lastUtcResetDate: value => typeof value === "string",
    webhookEnabled: value => typeof value === "boolean",
    webhookUrl: value => typeof value === "string",
    discordWebhookEnabled: value => typeof value === "boolean",
    discordWebhookUrl: value => typeof value === "string",
    telegramWebhookEnabled: value => typeof value === "boolean",
    telegramWebhookUrl: value => typeof value === "string",
    autoLeaderboardWebhookEnabled: value => typeof value === "boolean",
    autoLeaderboardDiscord: value => typeof value === "boolean",
    autoLeaderboardTelegram: value => typeof value === "boolean",
    lastLeaderboardSentWeekKey: value => typeof value === "string",
    rewardTotals: value => Boolean(value && typeof value === "object" && !Array.isArray(value)),
    weeklyStats: value => Boolean(
        value && typeof value === "object" && !Array.isArray(value) &&
        typeof value.weekKey === "string" &&
        value.rewardTotals && typeof value.rewardTotals === "object" && !Array.isArray(value.rewardTotals) &&
        value.characterScores && typeof value.characterScores === "object" && !Array.isArray(value.characterScores)
    ),
    encryptedStoreAccounts: value => Boolean(
        value && typeof value === "object" && !Array.isArray(value) &&
        typeof value.salt === "string" && typeof value.iv === "string" && typeof value.data === "string"
    ),
    storeAccounts: value => Boolean(value && typeof value === "object" &&
        !Array.isArray(value) && ["plutomall", "lilithstore"].every(mall =>
            Array.isArray(value[mall]) &&
            value[mall].every(account =>
                account && typeof account.id === "string" &&
                /^[A-Za-z0-9-]+$/.test(account.id) &&
                typeof account.username === "string" && typeof account.password === "string"
            ) &&
            new Set(value[mall].map(account => account?.id)).size === value[mall].length
        )),
    favoriteRoleIds: value => Boolean(value && typeof value === "object" &&
        !Array.isArray(value) && ["plutomall", "lilithstore"].every(mall =>
            value[mall] && typeof value[mall] === "object" &&
            !Array.isArray(value[mall]) &&
            Object.entries(value[mall]).every(([accountId, roleIds]) =>
                (!accountId || /^[A-Za-z0-9-]+$/.test(accountId)) &&
                Array.isArray(roleIds) && roleIds.every(roleId => typeof roleId === "string")
            )
        )),
    tokens: value => Boolean(value && typeof value === "object" &&
        !Array.isArray(value) && ["plutomall", "lilithstore"].every(mall =>
            value[mall] && typeof value[mall] === "object" &&
            !Array.isArray(value[mall]) &&
            Object.entries(value[mall]).every(([accountId, token]) =>
                (!accountId || /^[A-Za-z0-9-]+$/.test(accountId)) &&
                typeof token === "string"
            )
        )),
    plutomallUsername: value => typeof value === "string",
    plutomallPassword: value => typeof value === "string",
    lilithstoreUsername: value => typeof value === "string",
    lilithstorePassword: value => typeof value === "string",
};

const POPUP_TABS = ["draw", "analytics", "automation", "system"];

function normalizePopupTab(tab) {
    return POPUP_TABS.includes(tab) ? tab : "draw";
}

const GITHUB_RELEASE_API_URL = "https://api.github.com/repos/Iwant2dye8976/rokautodraw/releases/latest";
const DEFAULT_UPDATE_CHECK_INTERVAL_HOURS = 12;

function normalizeVersionParts(version) {
    if (typeof version !== "string") return [];
    const cleaned = version.trim().replace(/^v/i, "").split("-")[0];
    if (!cleaned) return [];
    return cleaned.split(".").map(part => {
        const num = Number.parseInt(part, 10);
        return Number.isFinite(num) && num >= 0 ? num : 0;
    });
}

/**
 * Compare two semver-like version strings (e.g. "v1.6.9" vs "1.6.8").
 * Returns 1 if a > b, -1 if a < b, 0 if equal.
 */
function compareVersions(a, b) {
    const partsA = normalizeVersionParts(a);
    const partsB = normalizeVersionParts(b);
    const len = Math.max(partsA.length, partsB.length);
    for (let i = 0; i < len; i++) {
        const numA = partsA[i] ?? 0;
        const numB = partsB[i] ?? 0;
        if (numA > numB) return 1;
        if (numA < numB) return -1;
    }
    return 0;
}

/**
 * Parse a GitHub Releases API response into a normalized release object.
 */
function parseGitHubRelease(data) {
    if (!data || typeof data !== "object" || typeof data.tag_name !== "string") {
        return null;
    }
    const version = data.tag_name.trim().replace(/^v/i, "");
    if (!version) return null;
    return {
        version,
        tagName: data.tag_name.trim(),
        name: typeof data.name === "string" ? data.name.trim() : data.tag_name.trim(),
        body: typeof data.body === "string" ? data.body.trim() : "",
        htmlUrl: typeof data.html_url === "string" ? data.html_url : "",
        publishedAt: typeof data.published_at === "string" ? data.published_at : "",
    };
}

/**
 * Determine whether an automatic update check should run based on cache timestamp and interval.
 */
function shouldCheckForUpdates(lastCheckedAt, intervalHours = DEFAULT_UPDATE_CHECK_INTERVAL_HOURS, now = Date.now()) {
    const hours = Number.isFinite(Number(intervalHours)) && Number(intervalHours) >= 1
        ? Number(intervalHours)
        : DEFAULT_UPDATE_CHECK_INTERVAL_HOURS;
    if (!Number.isFinite(Number(lastCheckedAt)) || Number(lastCheckedAt) <= 0) {
        return true;
    }
    return now - Number(lastCheckedAt) >= hours * 3600 * 1000;
}

function formatReleaseSummary(rawBody, maxLen = 160) {
    if (!rawBody || typeof rawBody !== "string") return "";
    const lines = rawBody
        .split(/\r?\n/)
        .map(line => line.trim())
        .filter(line => line && !/^\*{0,2}full changelog\*{0,2}:?\s*https?:\/\//i.test(line))
        .filter(line => !/^https?:\/\/\S+$/i.test(line))
        .map(line => line
            .replace(/^#{1,6}\s+/, "")
            .replace(/^[-*+]\s+/, "• ")
            .replace(/\*\*(.*?)\*\*/g, "$1")
            .replace(/`([^`]+)`/g, "$1")
            .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
            .trim()
        )
        .filter(Boolean);
    const text = lines.join("\n");
    return text.length > maxLen ? `${text.slice(0, maxLen).trimEnd()}…` : text;
}

function buildRoleAvatarMap(storageObj) {
    const map = {};
    if (!storageObj || typeof storageObj !== "object") return map;
    for (const [key, val] of Object.entries(storageObj)) {
        if (key.endsWith("_roles") && Array.isArray(val)) {
            for (const r of val) {
                if (r?.roleId && r?.avatar) {
                    map[String(r.roleId)] = r.avatar;
                }
            }
        }
    }
    return map;
}

if (typeof module !== "undefined") {
    module.exports = {
        STORE_CONFIG, STORE_NAMES, isReloginStoreUrl, accountStorageKey,
        parseJwtPayload, getJwtExp, isJwtExpired, isJwtExpiringSoon, isExpiredTokenResponse, isRateLimitResponse, doesJwtAccountMatch, isReloginTokenFresh, translatePassportError, parseWebhookUrls, isHttpUrl, collectLeaderboardWebhookTargets, drawRoundRect, computeLeaderboardLayout, drawLeaderboardCard, buildWebhookBody,
        getWebhookPhotoEndpoint, buildDiscordImagePayload, buildRoleAvatarMap,
        getRewardIcons, buildDrawRequest, extractDrawResult, normalizeWebpayRoles, normalizeWebpayHistory, buildSingleDiscordRewardEmbed, getRoleDrawCount,
        getNextUtcResetTime, getPreResetReloginTime, getPreviousUtcResetTime, getCurrentWeekKey, getTodayUtcDateString, isUtcResetMissed,
        normalizeSearchText, parseSearchQuery, matchesSearch, toCsv, escapeCsvCell,
        stripStoreAccountsPasswords, hasValidCredentials, mergeRewardTotals, REWARD_POINTS, getRewardPoints,
        filterRolesForDraw, mergeReloginQueue, progressReloginQueue, getAlarmSyncPlan, mergeWeeklyStats, getTopCharacterRewards, getRankedCharacterScores, getInitials, encryptJsonWithPassphrase, decryptJsonWithPassphrase,
        extractAllAccountsDraws, hasAccountsWithDrawsLeft,
        buildExportSettings, CONFIG_SETTING_VALIDATORS, POPUP_TABS, normalizePopupTab,
        SUPPORTED_LANGUAGES, DEFAULT_LANGUAGE, normalizeLanguage,
        REWARDS_BY_ID, getRewardNameById, getRewardIdByName, translateRewardName, normalizeTranslatedRewards,
        TRANSLATIONS, t,
        GITHUB_RELEASE_API_URL, DEFAULT_UPDATE_CHECK_INTERVAL_HOURS,
        compareVersions, parseGitHubRelease, shouldCheckForUpdates, formatReleaseSummary,
    };
}
