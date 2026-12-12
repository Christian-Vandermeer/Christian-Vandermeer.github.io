// Play muted clips only while they are on screen, and never when the visitor prefers reduced motion.
(function () {
  const clips = document.querySelectorAll('video[data-loop]');
  if (!clips.length) return;
  const still = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (still.matches || !('IntersectionObserver' in window)) {
    clips.forEach(v => { v.removeAttribute('autoplay'); v.controls = true; });
    return;
  }
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.play().catch(() => {}); }
      else { e.target.pause(); }
    });
  }, { threshold: 0.35 });
  clips.forEach(v => { v.muted = true; io.observe(v); });
})();
