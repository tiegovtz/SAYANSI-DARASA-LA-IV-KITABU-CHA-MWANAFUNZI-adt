(function () {
  "use strict";

  var scheduled = false;
  var readingMain = null;
  var readingTabIndex = null;
  var sectionId = null;
  var videos = new WeakSet();
  var observed = new Set();
  var resizeObserver = new ResizeObserver(scheduleLayout);

  function viewportSize() {
    var viewport = window.visualViewport;
    return {
      left: viewport ? viewport.offsetLeft : 0,
      top: viewport ? viewport.offsetTop : 0,
      width: viewport ? viewport.width : window.innerWidth,
      height: viewport ? viewport.height : window.innerHeight
    };
  }

  function observe(element) {
    if (observed.has(element)) return;
    observed.add(element);
    resizeObserver.observe(element);
  }

  function setPixels(name, value) {
    var style = document.documentElement.style;
    var next = Math.round(value) + "px";
    if (style.getPropertyValue(name) !== next) style.setProperty(name, next);
  }

  function updateLayout() {
    scheduled = false;
    observed.forEach(function (element) {
      if (!element.isConnected) { resizeObserver.unobserve(element); observed.delete(element); }
    });
    var root = document.documentElement;
    var main = document.querySelector("body > main");
    var video = Array.from(document.querySelectorAll('video[src*="/video/"]')).find(function (candidate) {
      return candidate.parentElement && getComputedStyle(candidate.parentElement).position === "fixed";
    });
    if (!main || !video) {
      resizeObserver.disconnect();
      observed.clear();
      if (root.hasAttribute("data-sign-language-layout")) {
        var scrollTop = readingMain ? readingMain.scrollTop : 0;
        root.removeAttribute("data-sign-language-layout");
        if (readingMain) {
          if (readingTabIndex === null) readingMain.removeAttribute("tabindex");
          else readingMain.setAttribute("tabindex", readingTabIndex);
        }
        readingMain = null;
        window.scrollTo(0, scrollTop);
      }
      return;
    }

    var player = video.parentElement;
    player.setAttribute("data-sign-language-player", "");
    player.setAttribute("role", "region");
    player.setAttribute("aria-label", "Video ya lugha ya ishara");
    if (!videos.has(video)) {
      videos.add(video);
      video.addEventListener("loadedmetadata", scheduleLayout);
    }
    observe(player);

    var size = viewportSize();
    var topReserve = 8;
    var bottomReserve = 8;
    document.querySelectorAll("#interface-container .fixed, #nav-container .fixed").forEach(function (control) {
      if (control === player || control.contains(player)) return;
      var style = getComputedStyle(control);
      var rect = control.getBoundingClientRect();
      if (style.position !== "fixed" || style.pointerEvents === "none" || !rect.width || !rect.height || rect.height > size.height / 2) return;
      observe(control);
      if (rect.top <= size.top + 48) topReserve = Math.max(topReserve, rect.bottom - size.top + 8);
      if (rect.bottom >= size.top + size.height - 160) bottomReserve = Math.max(bottomReserve, size.top + size.height - rect.top + 8);
    });

    var side = size.width >= 1024 || (size.width >= 640 && size.height < 600);
    var playerWidth = Math.min(320, size.width - 24, side ? size.width * .32 : 320);
    var ratio = video.videoWidth && video.videoHeight ? video.videoWidth / video.videoHeight : 16 / 9;
    var availableHeight = Math.max(64, size.height - topReserve - bottomReserve - 44);
    var videoHeight = Math.min(playerWidth / ratio, side ? availableHeight : Math.max(64, size.height * .3 - 44));
    var playerTop = size.top + topReserve;
    var readingTop = side ? playerTop : playerTop + videoHeight + 44 + 8;
    setPixels("--sign-player-left", size.left + (side ? size.width - playerWidth - 8 : (size.width - playerWidth) / 2));
    setPixels("--sign-player-top", playerTop);
    setPixels("--sign-player-width", playerWidth);
    setPixels("--sign-video-height", videoHeight);
    setPixels("--sign-reading-left", size.left);
    setPixels("--sign-reading-top", readingTop);
    setPixels("--sign-reading-width", side ? size.width - playerWidth - 24 : size.width);
    setPixels("--sign-reading-height", Math.max(1, size.top + size.height - bottomReserve - readingTop));

    var currentSection = document.querySelector("#content [data-section-id]");
    var nextSectionId = currentSection ? currentSection.getAttribute("data-section-id") : null;
    var opening = !root.hasAttribute("data-sign-language-layout");
    var previousScroll = window.scrollY;
    if (main !== readingMain) {
      readingTabIndex = main.getAttribute("tabindex");
      main.setAttribute("tabindex", "0");
    }
    root.setAttribute("data-sign-language-layout", side ? "side" : "above");
    if (opening) main.scrollTop = previousScroll;
    else if (main !== readingMain || nextSectionId !== sectionId) main.scrollTop = 0;
    readingMain = main;
    sectionId = nextSectionId;
  }

  function scheduleLayout() {
    if (scheduled) return;
    scheduled = true;
    window.requestAnimationFrame(updateLayout);
  }

  new MutationObserver(scheduleLayout).observe(document.documentElement, { childList: true, subtree: true });
  window.addEventListener("resize", scheduleLayout);
  window.addEventListener("orientationchange", scheduleLayout);
  if (window.visualViewport) {
    window.visualViewport.addEventListener("resize", scheduleLayout);
    window.visualViewport.addEventListener("scroll", scheduleLayout);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", scheduleLayout, { once: true });
  else scheduleLayout();
})();
