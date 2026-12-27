(function () {
  var nav = document.getElementById("nav");
  var overlay = document.getElementById("overlay");
  var hamburger = document.getElementById("hamburger");
  var navPill = document.getElementById("navPill");
  var navPillLabel = document.getElementById("navPillLabel");
  var hero = document.getElementById("home");
  var watchBtn = document.getElementById("watchBtn");
  var watchSection = document.getElementById("watch-section");
  var introVideo = document.getElementById("introVideo");
  var seeDoneBtn = document.getElementById("seeDoneBtn");
  var copyEmailBtn = document.getElementById("copyEmailBtn");
  var copyStatus = document.getElementById("copyStatus");
  var open = false;

  setTimeout(function () { nav && nav.classList.add("nav-mounted"); }, 100);
  setTimeout(function () { hero && hero.classList.add("hero-mounted"); }, 300);

  function setOpen(next) {
    open = next;
    overlay && overlay.classList.toggle("open", open);
    hamburger && hamburger.classList.toggle("open", open);
    if (navPillLabel) navPillLabel.textContent = open ? "Close" : "Navigate";
    hamburger && hamburger.setAttribute("aria-expanded", String(open));
    navPill && navPill.setAttribute("aria-expanded", String(open));
    document.body.classList.toggle("menu-open", open);
  }

  hamburger && hamburger.addEventListener("click", function () { setOpen(!open); });
  navPill && navPill.addEventListener("click", function () { setOpen(!open); });

  overlay && overlay.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () { setOpen(false); });
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && open) setOpen(false);
  });

  // Cross-fade girl video out and clean background image in on scroll
  function updateBgFade() {
    var girlLayer = document.querySelector(".bg-layer-girl");
    var cleanLayer = document.querySelector(".bg-layer-clean");
    if (!girlLayer) return;

    var maxScroll = Math.max(window.innerHeight * 0.5, 200);
    var progress = Math.min(Math.max(window.scrollY / maxScroll, 0), 1);

    girlLayer.style.opacity = String(1 - progress);
    girlLayer.style.transform = "scale(" + (1 + progress * 0.03).toFixed(3) + ")";

    if (cleanLayer) {
      cleanLayer.style.opacity = String(progress);
      cleanLayer.style.transform = "scale(" + (1.03 - progress * 0.03).toFixed(3) + ")";
    }
  }

  function onScroll() {
    nav && nav.classList.toggle("scrolled", window.scrollY > 40);
    updateBgFade();
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  watchBtn && watchBtn.addEventListener("click", function () {
    watchSection && watchSection.scrollIntoView({ behavior: "smooth" });
    var sourceEl = introVideo && introVideo.querySelector("source");
    if (introVideo && sourceEl && sourceEl.getAttribute("src")) {
      introVideo.play().catch(function () {});
    }
  });

  // By the end of the video, show/highlight "See what I've done" to go to experience.html
  introVideo && introVideo.addEventListener("ended", function () {
    if (seeDoneBtn) {
      seeDoneBtn.classList.add("ready-pulse");
      seeDoneBtn.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  });

  copyEmailBtn && copyEmailBtn.addEventListener("click", function () {
    var email = "ilhamerrami0@gmail.com";
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(email).then(function () {
        if (copyStatus) copyStatus.textContent = "Copied " + email;
      }).catch(function () {
        if (copyStatus) copyStatus.textContent = email;
      });
    } else if (copyStatus) {
      copyStatus.textContent = email;
    }
  });

  document.querySelectorAll(".project-item[data-thumb]").forEach(function (card) {
    var src = card.getAttribute("data-thumb");
    var box = card.querySelector(".thumb-box");
    var img = card.querySelector(".thumb-img");
    if (!src || !box || !img) return;

    var probe = new Image();
    probe.onload = function () {
      img.src = src;
      box.hidden = false;
    };
    probe.onerror = function () {
      box.hidden = true;
    };
    probe.src = src;
  });
})();