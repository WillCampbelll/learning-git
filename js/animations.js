document.addEventListener("DOMContentLoaded", () => {
  if (typeof gsap === "undefined") return;

  gsap.registerPlugin(ScrollTrigger);

  function onVisible(panel, fn) {
    if (!panel) return;
    ScrollTrigger.create({
      trigger: panel,
      start: "top 85%",
      once: true,
      onEnter: fn,
    });
  }

  function drawPath(pathEl, duration = 0.8, delay = 0) {
    if (!pathEl) return;
    const len = pathEl.getTotalLength();
    gsap.set(pathEl, { strokeDasharray: len, strokeDashoffset: len });
    return gsap.to(pathEl, { strokeDashoffset: 0, duration, delay, ease: "power2.out" });
  }

  function resetSVG(svg) {
    gsap.killTweensOf(svg.querySelectorAll("*"));
    gsap.set(svg.querySelectorAll("*"), { clearProps: "all" });
  }

  const animators = {};

  animators.repo = function () {
    const svg = document.querySelector("#anim-repo");
    resetSVG(svg);
    const tl = gsap.timeline();
    tl.from(svg.querySelector(".repo-folder"), { scale: 0, transformOrigin: "center", duration: 0.5, ease: "back.out(1.4)" })
      .from(svg.querySelectorAll(".repo-file"), { opacity: 0, y: 12, stagger: 0.12, duration: 0.3 }, "-=0.15")
      .from(svg.querySelector(".git-badge"), { scale: 0, duration: 0.35, ease: "elastic.out(1, 0.6)" }, "-=0.1")
      .from(svg.querySelector(".track-ring"), { strokeDashoffset: 120, duration: 1, ease: "power2.inOut" }, "-=0.2");
  };

  animators.clone = function () {
    const svg = document.querySelector("#anim-clone");
    resetSVG(svg);
    const packet = svg.querySelector(".code-packet");
    const tl = gsap.timeline({ repeat: 1, repeatDelay: 0.9 });
    tl.from([svg.querySelector(".remote-box"), svg.querySelector(".local-box")], { opacity: 0, duration: 0.35, stagger: 0.1 })
      .from(svg.querySelector(".clone-arrow"), { scaleX: 0, transformOrigin: "0% 50%", duration: 0.4 })
      .set(packet, { opacity: 1, x: 95, y: 72 })
      .to(packet, { x: 255, y: 72, duration: 1, ease: "power1.inOut" })
      .from(svg.querySelectorAll(".local-file"), { opacity: 0, scale: 0.5, stagger: 0.1, duration: 0.25 }, "-=0.35");
  };

  animators.branch = function () {
    const svg = document.querySelector("#anim-branch");
    resetSVG(svg);
    const tl = gsap.timeline({ repeat: 1, repeatDelay: 1 });
    drawPath(svg.querySelector(".main-line"), 0.7);
    tl.from(svg.querySelector(".branch-point"), { scale: 0, transformOrigin: "center", duration: 0.25 }, 0.4)
      .add(drawPath(svg.querySelector(".branch-line"), 0.6), "-=0.05")
      .from(svg.querySelectorAll(".commit-dot"), { scale: 0, stagger: 0.1, duration: 0.2, ease: "back.out(2)" }, "-=0.25");
  };

  animators.commit = function () {
    const svg = document.querySelector("#anim-commit");
    resetSVG(svg);
    const tl = gsap.timeline({ repeat: 1, repeatDelay: 1 });
    tl.from(svg.querySelector(".snapshot-new"), { y: -35, opacity: 0, duration: 0.45, ease: "power2.out" })
      .from(svg.querySelector(".commit-msg"), { opacity: 0, x: -8, duration: 0.35 }, "-=0.15")
      .to(svg.querySelectorAll(".snapshot-stack"), { y: "+=6", stagger: 0.06, duration: 0.3 }, "-=0.2");
  };

  animators.pushpull = function () {
    const svg = document.querySelector("#anim-pushpull");
    resetSVG(svg);
    const push = svg.querySelector(".push-packet");
    const pull = svg.querySelector(".pull-packet");
    const tl = gsap.timeline({ repeat: -1, repeatDelay: 0.4 });
    tl.set(pull, { opacity: 0 })
      .set(push, { opacity: 1, x: 70, y: 78 })
      .to(push, { x: 230, y: 78, duration: 0.9, ease: "power2.inOut" })
      .set(push, { opacity: 0 })
      .set(pull, { opacity: 1, x: 230, y: 118 })
      .to(pull, { x: 70, y: 118, duration: 0.9, ease: "power2.inOut" })
      .set(pull, { opacity: 0 });
  };

  animators.diff = function () {
    const svg = document.querySelector("#anim-diff");
    resetSVG(svg);
    const tl = gsap.timeline({ repeat: 1, repeatDelay: 1 });
    tl.from(svg.querySelector(".diff-left"), { x: -12, opacity: 0, duration: 0.35 })
      .from(svg.querySelector(".diff-right"), { x: 12, opacity: 0, duration: 0.35 }, "<")
      .from(svg.querySelectorAll(".diff-remove"), { opacity: 0, x: -5, stagger: 0.1, duration: 0.3 })
      .from(svg.querySelectorAll(".diff-add"), { opacity: 0, x: 5, stagger: 0.1, duration: 0.3 }, "-=0.5")
      .from(svg.querySelector(".diff-arrow"), { scale: 0, transformOrigin: "center", duration: 0.3, ease: "back.out(2)" });
  };

  animators.merge = function () {
    const svg = document.querySelector("#anim-merge");
    resetSVG(svg);
    const tl = gsap.timeline({ repeat: 1, repeatDelay: 1.2 });
    drawPath(svg.querySelector(".merge-main"), 0.5);
    tl.add(drawPath(svg.querySelector(".merge-feature"), 0.5), 0)
      .to(svg.querySelector(".feature-head"), { x: 20, y: 40, duration: 0.9, ease: "power2.inOut" }, 0.5)
      .from(svg.querySelector(".merge-commit"), { scale: 0, duration: 0.35, ease: "elastic.out(1, 0.5)" }, "-=0.15");
  };

  animators.rebase = function () {
    const svg = document.querySelector("#anim-rebase");
    resetSVG(svg);
    const group = svg.querySelector(".rebase-commits-group");
    const tl = gsap.timeline({ repeat: 1, repeatDelay: 1.4 });
    drawPath(svg.querySelector(".rebase-main"), 0.5);
    tl.from(svg.querySelectorAll(".rebase-floating"), { scale: 0, stagger: 0.08, duration: 0.2 }, 0.3)
      .to(group, { y: -28, duration: 0.5, ease: "power2.in" })
      .to(group, { x: 48, y: 0, duration: 0.6, ease: "power2.out" })
      .to(svg.querySelectorAll(".rebase-placed"), { scale: 1, opacity: 1, stagger: 0.08, duration: 0.2, transformOrigin: "center" }, "-=0.25");
  };

  animators.conflict = function () {
    const svg = document.querySelector("#anim-conflict");
    resetSVG(svg);
    const tl = gsap.timeline({ repeat: 1, repeatDelay: 1.3 });
    tl.from(svg.querySelector(".conflict-line-a"), { x: -25, opacity: 0, duration: 0.35 })
      .from(svg.querySelector(".conflict-line-b"), { x: 25, opacity: 0, duration: 0.35 }, "<0.15")
      .from(svg.querySelector(".conflict-zone"), { scaleX: 0, transformOrigin: "center", duration: 0.4, ease: "power2.out" })
      .from(svg.querySelector(".conflict-markers"), { opacity: 0, duration: 0.25 })
      .from(svg.querySelector(".conflict-question"), { scale: 0, rotation: -15, transformOrigin: "center", duration: 0.45, ease: "elastic.out(1, 0.6)" });
  };

  animators.pr = function () {
    const svg = document.querySelector("#anim-pr");
    resetSVG(svg);
    const tl = gsap.timeline({ repeat: 1, repeatDelay: 1.2 });
    drawPath(svg.querySelector(".pr-branch"), 0.5);
    tl.from(svg.querySelector(".pr-card"), { y: 25, opacity: 0, duration: 0.45, ease: "back.out(1.4)" }, 0.3)
      .from(svg.querySelectorAll(".pr-review"), { scale: 0, stagger: 0.12, duration: 0.25, ease: "back.out(2)" }, "-=0.15")
      .from(svg.querySelector(".pr-check"), { scale: 0, duration: 0.35, ease: "elastic.out(1, 0.5)" })
      .from(svg.querySelector(".pr-merge-arrow"), { opacity: 0, x: -10, duration: 0.4 });
  };

  animators.issue = function () {
    const svg = document.querySelector("#anim-issue");
    resetSVG(svg);
    const card = svg.querySelector(".issue-card");
    const tl = gsap.timeline({ repeat: 1, repeatDelay: 1 });
    tl.from(svg.querySelectorAll(".board-col"), { scaleY: 0, transformOrigin: "bottom", stagger: 0.08, duration: 0.3 })
      .from(card, { y: -40, opacity: 0, rotation: -8, duration: 0.45, ease: "power2.out" })
      .to(card, { x: 155, y: 95, duration: 0.9, ease: "power2.inOut" })
      .from(svg.querySelector(".issue-done-badge"), { scale: 0, duration: 0.3, ease: "back.out(2)" });
  };

  onVisible(document.querySelector("#panel-repo"), animators.repo);
  onVisible(document.querySelector("#panel-clone"), animators.clone);
  onVisible(document.querySelector("#panel-branch"), animators.branch);
  onVisible(document.querySelector("#panel-commit"), animators.commit);
  onVisible(document.querySelector("#panel-pushpull"), animators.pushpull);
  onVisible(document.querySelector("#panel-diff"), animators.diff);
  onVisible(document.querySelector("#panel-merge"), animators.merge);
  onVisible(document.querySelector("#panel-rebase"), animators.rebase);
  onVisible(document.querySelector("#panel-conflict"), animators.conflict);
  onVisible(document.querySelector("#panel-pr"), animators.pr);
  onVisible(document.querySelector("#panel-issue"), animators.issue);

  document.querySelectorAll(".replay-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const fn = animators[btn.dataset.anim];
      if (fn) fn();
    });
  });
});
