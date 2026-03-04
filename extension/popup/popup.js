// =============================================================================
// popup.js — Reads last export result from chrome.storage.local and renders it
// =============================================================================

import { STORAGE_KEY_LAST_EXPORT } from "../config.js";

document.addEventListener("DOMContentLoaded", async () => {
  // Wire up the Settings link to open the options page
  document.getElementById("options-link").addEventListener("click", () => {
    chrome.runtime.openOptionsPage();
  });

  const stored = await chrome.storage.local.get(STORAGE_KEY_LAST_EXPORT);
  const result = stored[STORAGE_KEY_LAST_EXPORT];

  if (!result) return; // No export has run yet — defaults already shown

  // Status badge
  const badge = document.getElementById("status-badge");
  if (result.success) {
    badge.textContent = "Success";
    badge.className = "badge success";
  } else {
    badge.textContent = "Error";
    badge.className = "badge error";

    if (result.error) {
      const errorEl = document.getElementById("error-detail");
      errorEl.textContent = result.error;
      errorEl.style.display = "block";
    }
  }

  // Domain
  document.getElementById("last-domain").textContent = result.domain || "—";

  // Cookie count
  document.getElementById("cookie-count").textContent =
    result.cookieCount !== undefined ? result.cookieCount : "—";

  // Timestamp — format to local readable string
  if (result.timestamp) {
    const d = new Date(result.timestamp);
    document.getElementById("timestamp").textContent = d.toLocaleString();
  }
});
