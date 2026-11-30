// Translate vertical mouse-wheel movement into horizontal scrolling.
// No animation library, no forced section snapping.
const scroller = document.querySelector('.scroller');

scroller.addEventListener('wheel', (event) => {
  // Leave trackpad horizontal gestures and browser pinch-to-zoom alone.
  if (event.ctrlKey || Math.abs(event.deltaX) >= Math.abs(event.deltaY)) return;

  // Only intercept when there is actually somewhere to scroll.
  const max = scroller.scrollWidth - scroller.clientWidth;
  const next = Math.max(0, Math.min(max, scroller.scrollLeft + event.deltaY));
  if (next === scroller.scrollLeft) return;

  event.preventDefault();
  scroller.scrollLeft = next;
}, { passive: false });

// Clicking the intro's arrow jumps smoothly to the beginning of the map.
document.querySelector('.next-link').addEventListener('click', (event) => {
  event.preventDefault();
  const map = document.querySelector('#map');
  scroller.scrollTo({ left: map.offsetLeft, behavior: 'smooth' });
});
