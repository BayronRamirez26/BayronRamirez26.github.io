// Plays the three steps of the assistant demo once, when it scrolls into view.
// Without JavaScript, or with reduced motion, every step stays visible.
(function () {
  var root = document.documentElement;
  root.classList.add("js");

  var steps = document.getElementById("steps");
  var replay = document.getElementById("replay");
  if (!steps || !replay) return;

  var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduced || !("IntersectionObserver" in window)) return;

  var items = steps.querySelectorAll(".step");
  var timers = [];

  function at(ms, fn) { timers.push(setTimeout(fn, ms)); }

  function play() {
    timers.forEach(clearTimeout);
    timers = [];
    items.forEach(function (el) { el.classList.remove("shown", "marked"); });
    steps.classList.add("playing");
    replay.disabled = true;

    at(250, function () { items[0].classList.add("shown"); });
    at(1400, function () { items[1].classList.add("shown"); });
    at(2300, function () { items[1].classList.add("marked"); });
    at(3300, function () { items[2].classList.add("shown"); });
    at(4200, function () {
      steps.classList.remove("playing");
      replay.disabled = false;
    });
  }

  var observer = new IntersectionObserver(function (entries) {
    if (entries.some(function (e) { return e.isIntersecting; })) {
      observer.disconnect();
      replay.hidden = false;
      play();
    }
  }, { threshold: 0.35 });

  observer.observe(steps);
  replay.addEventListener("click", play);
})();
