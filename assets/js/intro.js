/* Shows the logo intro once per browser session. Loaded in <head> so the
   overlay is in place before the page paints. */
(function () {
  try {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (sessionStorage.getItem("ts_intro")) return;
    sessionStorage.setItem("ts_intro", "1");
    var root = document.documentElement;
    root.classList.add("show-intro");
    // Failsafe: if main.js never runs, still end the intro so the page can scroll and the hero shows
    setTimeout(function () {
      if (root.classList.contains("show-intro")) { root.classList.remove("show-intro"); root.classList.add("intro-done"); }
    }, 3000);
  } catch (e) { /* storage blocked: skip the intro */ }
})();
