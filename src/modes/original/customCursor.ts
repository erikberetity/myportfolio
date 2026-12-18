// Custom cursor for the original portfolio.
// Moved verbatim from the <script> tag that used to live in public/index.html,
// so it only ships when the original mode is active.
export function installCustomCursor() {
  if (document.querySelector('.custom-cursor')) return;

  const cursorEl = document.createElement('div');
  cursorEl.className = 'custom-cursor';
  document.body.appendChild(cursorEl);

  document.addEventListener('mousemove', (e) => {
    const cursor = document.querySelector<HTMLElement>('.custom-cursor');
    if (!cursor) return;
    cursor.style.left = e.clientX - 10 + 'px';
    cursor.style.top = e.clientY - 10 + 'px';
  });

  // Scale cursor on clickable elements
  document.addEventListener('mouseover', (e) => {
    const cursor = document.querySelector<HTMLElement>('.custom-cursor');
    const target = e.target as HTMLElement;
    if (cursor && (target.tagName === 'A' || target.tagName === 'BUTTON')) {
      cursor.style.transform = 'scale(1.5)';
    }
  });

  document.addEventListener('mouseout', (e) => {
    const cursor = document.querySelector<HTMLElement>('.custom-cursor');
    const target = e.target as HTMLElement;
    if (cursor && (target.tagName === 'A' || target.tagName === 'BUTTON')) {
      cursor.style.transform = 'scale(1)';
    }
  });
}
