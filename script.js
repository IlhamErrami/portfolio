(function () {
  const watchBtn = document.getElementById("watchBtn");
  const aboutSection = document.getElementById("about");
  const introVideo = document.getElementById("introVideo");
  const seeDoneBtn = document.getElementById("seeDoneBtn");
  const blowoffBtn = document.getElementById("blowoffBtn");
  const copyEmailBtn = document.getElementById("copyEmailBtn");
  const copyFeedback = document.getElementById("copyFeedback");

  // 1. Clicking "Watch" on Home scrolls to About & plays the video
  watchBtn?.addEventListener("click", () => {
    aboutSection?.scrollIntoView({ behavior: "smooth" });
    if (introVideo && introVideo.querySelector("source")?.getAttribute("src")) {
      introVideo.play().catch(() => {});
    }
  });

  // 2. By the end of the video, highlight "See what I've done" and take user to Experience
  introVideo?.addEventListener("ended", () => {
    seeDoneBtn?.classList.add("video-finished");
    document.getElementById("experience")?.scrollIntoView({ behavior: "smooth" });
  });

  // 3. Top-right BLOW OFF toggle
  blowoffBtn?.addEventListener("click", () => {
    const active = document.body.classList.toggle("blowoff-active");
    blowoffBtn.setAttribute("aria-pressed", String(active));
  });

  // 4. Copy Email button
  copyEmailBtn?.addEventListener("click", async () => {
    const email = "ilhamerrami0@gmail.com";
    try {
      await navigator.clipboard.writeText(email);
      if (copyFeedback) copyFeedback.textContent = "Copied ilhamerrami0@gmail.com to clipboard.";
    } catch {
      if (copyFeedback) copyFeedback.textContent = "Email: ilhamerrami0@gmail.com";
    }
  });

  // 5. Auto-load thumbnails dropped into the `project/` folder
  document.querySelectorAll(".project-card[data-thumb]").forEach((card) => {
    const src = card.getAttribute("data-thumb");
    const wrap = card.querySelector(".project-thumb-wrap");
    const img = card.querySelector(".project-thumb");
    if (!src || !wrap || !img) return;

    const probe = new Image();
    probe.onload = () => {
      img.src = src;
      wrap.hidden = false;
    };
    probe.onerror = () => {
      wrap.hidden = true;
    };
    probe.src = src;
  });
})();