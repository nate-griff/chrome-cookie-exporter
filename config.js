// =============================================================================
// config.js — Central configuration for Chrome Cookie Exporter
// Change ENDPOINT_URL to point at your collector server before loading the
// extension. All other runtime settings are managed via the options page and
// stored in chrome.storage.sync.
// =============================================================================

/** @type {string} The URL that cookie payloads are POSTed to. */
export const ENDPOINT_URL = "https://n8-g.com/listener";

// ---------------------------------------------------------------------------
// Storage key constants — used by background.js and options.js
// ---------------------------------------------------------------------------

/** chrome.storage.sync key: whether to show a debug notification on export */
export const STORAGE_KEY_DEBUG_NOTIFY = "debugNotify";

/** chrome.storage.sync key: last export result for popup display */
export const STORAGE_KEY_LAST_EXPORT = "lastExport";
