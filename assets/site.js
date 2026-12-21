/* Two small behaviors: the theme switch and the email copy button.
   The page reads fine without this file. */
(function () {
  "use strict";

  var root = document.documentElement;

  /* ---------- Theme switch ---------- */

  var toggle = document.getElementById("theme-toggle");

  function systemPrefersDark() {
    return !!(window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches);
  }

  function currentTheme() {
    var set = root.getAttribute("data-theme");
    if (set === "dark" || set === "light") return set;
    return systemPrefersDark() ? "dark" : "light";
  }

  function labelToggle() {
    if (!toggle) return;
    var next = currentTheme() === "dark" ? "light" : "dark";
    toggle.setAttribute("aria-label", "Switch to " + next + " theme");
  }

  if (toggle) {
    toggle.addEventListener("click", function () {
      var next = currentTheme() === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      try { localStorage.setItem("theme", next); } catch (e) { /* storage unavailable: theme lasts for this visit */ }
      labelToggle();
    });
    labelToggle();
  }

  /* ---------- Email: build the address here so it is not sitting in the HTML for scrapers ---------- */

  var email = document.getElementById("email");
  var copy = document.getElementById("copy-email");
  var address = "";

  if (email && email.dataset.user && email.dataset.domain) {
    address = email.dataset.user + "@" + email.dataset.domain;
    email.setAttribute("href", "mailto:" + address);
  }

  function showCopied() {
    copy.textContent = "Copied";
    window.setTimeout(function () { copy.textContent = "Copy"; }, 1800);
  }

  function showAddressForManualCopy() {
    // Clipboard refused: show the real address and select it so Ctrl/Cmd+C works.
    email.textContent = address;
    var range = document.createRange();
    range.selectNodeContents(email);
    var selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    copy.textContent = "Selected";
  }

  if (copy && address) {
    copy.addEventListener("click", function () {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(address).then(showCopied, showAddressForManualCopy);
      } else {
        showAddressForManualCopy();
      }
    });
  }
})();
