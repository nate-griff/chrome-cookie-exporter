// =============================================================================
// options.js — Loads and saves extension settings via chrome.storage.sync
// =============================================================================

import { STORAGE_KEY_DEBUG_NOTIFY } from "../config.js";

const debugNotifyCheckbox = document.getElementById("debug-notify");
const saveBtn = document.getElementById("save-btn");
const saveStatus = document.getElementById("save-status");

// ---------------------------------------------------------------------------
// Load saved settings on open
// ---------------------------------------------------------------------------

async function loadSettings() {
  const stored = await chrome.storage.sync.get({
    [STORAGE_KEY_DEBUG_NOTIFY]: false, // default: off
  });
  debugNotifyCheckbox.checked = stored[STORAGE_KEY_DEBUG_NOTIFY];
}

// ---------------------------------------------------------------------------
// Save settings
// ---------------------------------------------------------------------------

async function saveSettings() {
  await chrome.storage.sync.set({
    [STORAGE_KEY_DEBUG_NOTIFY]: debugNotifyCheckbox.checked,
  });

  saveStatus.textContent = "Settings saved.";
  setTimeout(() => {
    saveStatus.textContent = "";
  }, 2000);
}

// ---------------------------------------------------------------------------
// Event listeners
// ---------------------------------------------------------------------------

document.addEventListener("DOMContentLoaded", loadSettings);
saveBtn.addEventListener("click", saveSettings);
