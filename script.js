
const scroller = document.querySelector('.scroller');

scroller.addEventListener('wheel', (event) => {

  if (event.ctrlKey || Math.abs(event.deltaX) >= Math.abs(event.deltaY)) return;


  const max = scroller.scrollWidth - scroller.clientWidth;
  const next = Math.max(0, Math.min(max, scroller.scrollLeft + event.deltaY));
  if (next === scroller.scrollLeft) return;

  event.preventDefault();
  scroller.scrollLeft = next;
}, { passive: false });

/*
//I waisted 20 Minutes :D

document.querySelector('.next-link').addEventListener('click', (event) => {
  event.preventDefault();
  const map = document.querySelector('#map');
  scroller.scrollTo({ left: map.offsetLeft, behavior: 'smooth' });
});
*/