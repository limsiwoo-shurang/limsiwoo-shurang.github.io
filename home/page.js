{
// 예약 주소: 바뀌면 이 세 줄만 고치면 됩니다
const NAVER = 'https://naver.me/5mgljUtY';
const KAKAO = 'https://pf.kakao.com/_mwTNb/chat';
const INSTA = 'https://www.instagram.com/shurang_brow';
for (const [k, u] of [['n', NAVER], ['k', KAKAO], ['i', INSTA]]) document.querySelectorAll(`[data-${k}]`).forEach((a) => { a.href = u; a.target = '_blank'; a.rel = 'noopener'; });

const still = matchMedia('(prefers-reduced-motion:reduce)').matches;
const hero = document.querySelector('.hero'), say = document.querySelector('.say'), cv = say && say.querySelector('canvas');

// 눈썹 결처럼 흐르는 가는 선
const draw = (t) => {
  const w = cv.clientWidth, h = cv.clientHeight, r = Math.min(devicePixelRatio || 1, 2);
  if (cv.width !== Math.round(w * r)) { cv.width = w * r; cv.height = h * r; }
  const x = cv.getContext('2d');
  x.setTransform(r, 0, 0, r, 0, 0); x.clearRect(0, 0, w, h); x.strokeStyle = '#b98f7e'; x.lineWidth = .7;
  const n = Math.round(h / 11), cx = w * .5, cy = h * .5;
  for (let i = -4; i < n + 4; i++) {
    x.globalAlpha = .5; x.beginPath();
    for (let px = -10; px <= w + 12; px += 12) {
      const u = (px - cx) / Math.max(w, 700), y0 = i * 11, v = (y0 - cy) / h;
      const y = y0 - Math.exp(-u * u * 9) * v * -h * .34 + Math.sin(u * 5 + i * .045 + t * 2.4) * 16 + Math.sin(u * 13 + i * .11) * 4;
      px < 0 ? x.moveTo(px, y) : x.lineTo(px, y);
    }
    x.stroke();
  }
};
let on = false;
const step = () => {
  on = false;
  if (hero && !still) {
    const span = Math.max(innerHeight * 0.85, hero.offsetHeight - innerHeight);
    hero.style.setProperty('--p', Math.min(1, Math.max(0, scrollY / span)).toFixed(4));
  }
  if (cv) { const b = say.getBoundingClientRect(); if (b.top < innerHeight && b.bottom > 0) draw(still ? 0 : (innerHeight - b.top) / innerHeight); }
};
const ask = () => { if (!on) { on = true; requestAnimationFrame(step); } };
addEventListener('scroll', ask, { passive: true }); addEventListener('resize', ask); ask();

// 전후 사진 좌우 비교 슬라이더
document.querySelectorAll('.pair.ba').forEach((el) => {
  const input = el.querySelector('input[type=range]');
  if (!input) return;
  const sync = () => el.style.setProperty('--pos', `${input.value}%`);
  input.addEventListener('input', sync);
  input.addEventListener('change', sync);
  sync();
});
}
