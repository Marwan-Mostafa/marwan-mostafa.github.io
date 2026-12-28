/** One family of line icons for the header: the same grid, line width and round ends. */
const SHAPES = Object.freeze({
  user: '<circle cx="12" cy="8" r="4"/><path d="M4.5 20.5c.6-3.7 3.6-6 7.5-6s6.9 2.3 7.5 6"/>',
  search: '<circle cx="11" cy="11" r="6.75"/><path d="m16 16 4.5 4.5"/>',
  heart: '<path d="M12 20.25S3.5 15.5 3.5 9.25A4.75 4.75 0 0 1 12 6.35a4.75 4.75 0 0 1 8.5 2.9c0 6.25-8.5 11-8.5 11Z"/>',
  cart: '<path d="M2.75 4h2.5l2.35 11h10.15l2.25-8H5.9"/><circle cx="9" cy="19.25" r="1.25"/><circle cx="16.5" cy="19.25" r="1.25"/>',
  globe: '<circle cx="12" cy="12" r="8.75"/><ellipse cx="12" cy="12" rx="3.75" ry="8.75"/><path d="M3.25 12h17.5"/>',
  moon: '<path d="M20.25 14.25A8.5 8.5 0 1 1 9.75 3.75a6.75 6.75 0 0 0 10.5 10.5Z"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2.75v2M12 19.25v2M2.75 12h2M19.25 12h2M5.45 5.45l1.4 1.4M17.15 17.15l1.4 1.4M5.45 18.55l1.4-1.4M17.15 6.85l1.4-1.4"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  close: '<path d="m6 6 12 12M18 6 6 18"/>',
});

export function renderIcon(name, className = "") {
  return `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75"
      stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"
      class="size-[22px] shrink-0 ${className}">${SHAPES[name]}</svg>
  `;
}
