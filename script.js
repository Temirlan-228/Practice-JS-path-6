(() => {
  const slider = document.getElementById("slider");
  const track = document.getElementById("track");
  const dotsWrap = document.getElementById("dots");
  if (!slider || !track || !dotsWrap) return;

  const slides = [...track.children];
  const total = slides.length;

  let index = 0;
  let startX = 0;
  let currentX = 0;
  let dragging = false;

  
  dotsWrap.innerHTML = "";
  const dots = slides.map((_, i) => {
    const d = document.createElement("button");
    d.className = "dot" + (i === 0 ? " active" : "");
    d.onclick = () => goTo(i);
    dotsWrap.appendChild(d);
    return d;
  });

  function width() {
    return slider.offsetWidth;
  }

  function setX(px, animate = true) {
    track.style.transition = animate ? "transform 260ms ease" : "none";
    track.style.transform = `translate3d(${px}px,0,0)`;
  }

  function goTo(i, animate = true) {
    index = Math.max(0, Math.min(total - 1, i));
    setX(-index * width(), animate);
    dots.forEach((d, n) => d.classList.toggle("active", n === index));
  }

  track.addEventListener("touchstart", (e) => {
    startX = e.touches[0].clientX;
    currentX = startX;
    dragging = true;
    track.style.transition = "none";
  }, { passive: true });

  track.addEventListener("touchmove", (e) => {
    if (!dragging) return;
    currentX = e.touches[0].clientX;

    const delta = currentX - startX;
    setX(-index * width() + delta, false);
  }, { passive: true });

  track.addEventListener("touchend", () => {
    if (!dragging) return;
    dragging = false;

    const delta = currentX - startX;
    const threshold = 60;

    if (delta < -threshold) goTo(index + 1);
    else if (delta > threshold) goTo(index - 1);
    else goTo(index);
  });

  window.addEventListener("resize", () => goTo(index, false));
  goTo(0, false);
})();