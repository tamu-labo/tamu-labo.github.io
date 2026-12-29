document.querySelectorAll('.set').forEach((el) => {
  const rows = [...el.querySelectorAll('.rows > button')];
  const shots = [...el.querySelectorAll('.pv img')];
  const pick = (i) => {
    rows.forEach((row, n) => { row.classList.toggle('on', n === i); row.setAttribute('aria-pressed', n === i); });
    shots.forEach((shot, n) => { shot.classList.toggle('on', n === i); shot.setAttribute('aria-hidden', n !== i); });
  };
  rows.forEach((row, i) => {
    row.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') pick(i); });
    row.addEventListener('focus', () => pick(i));
    row.addEventListener('click', () => pick(i));
  });
  pick(0);
});

const names = [...document.querySelectorAll('header .nv a[href^="#"]')];
if (names.length) {
  const sections = names.map((a) => document.querySelector(a.hash));
  const mark = () => {
    const here = sections.findLastIndex((s) => s.getBoundingClientRect().top < innerHeight * .45);
    names.forEach((a, n) => { if (n === here) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); });
  };
  addEventListener('scroll', mark, { passive: true });
  addEventListener('resize', mark);
  mark();
}
