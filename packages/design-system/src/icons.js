/**
 * Three Eyes icon set. 24px grid, 1.5px stroke, round caps, drawn for this brand.
 * Each value is the inner SVG markup; render inside <svg viewBox="0 0 24 24" class="te-icon">.
 * Shapes favour circles and arcs to echo the three-circle mark.
 */
export const icons = {
  "arrow-right": '<path d="M4.5 12h14.5M13.5 6.5 19 12l-5.5 5.5"/>',
  "arrow-up-right": '<path d="M7 17 17 7M9 7h8v8"/>',
  "chevron-down": '<path d="m6.5 9.5 5.5 5.5 5.5-5.5"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  close: '<path d="m6.5 6.5 11 11M17.5 6.5l-11 11"/>',
  menu: '<path d="M4 8h16M4 16h16"/>',
  verified: '<circle cx="12" cy="12" r="8.25"/><path d="m8.4 12.2 2.4 2.4 4.8-5"/>',
  unverified: '<circle cx="12" cy="12" r="8.25"/><path d="M8.75 12h6.5"/>',
  info: '<circle cx="12" cy="12" r="8.25"/><path d="M12 11v5"/><circle cx="12" cy="7.9" r=".4" fill="currentColor"/>',
  alert: '<circle cx="12" cy="12" r="8.25"/><path d="M12 7.5V13"/><circle cx="12" cy="16.1" r=".4" fill="currentColor"/>',
  search: '<circle cx="10.5" cy="10.5" r="6"/><path d="m15 15 5 5"/>',
  document: '<path d="M6.5 3.75h7l4 4v12.5h-11z"/><path d="M13.5 3.75v4h4M9.5 12.5h5M9.5 16h5"/>',
  person: '<circle cx="12" cy="8.5" r="3.75"/><path d="M5 20c.6-3.7 3.4-6 7-6s6.4 2.3 7 6"/>',
  building: '<path d="M4.75 20.25V5.5l7-2v16.75M11.75 9.5h7.5v10.75M3 20.25h18"/><path d="M7.5 8.5h1.5M7.5 12h1.5M7.5 15.5h1.5M14.75 13h1.5M14.75 16.5h1.5"/>',
  clock: '<circle cx="12" cy="12" r="8.25"/><path d="M12 7.5V12l3 2"/>',
  globe: '<circle cx="12" cy="12" r="8.25"/><path d="M3.75 12h16.5M12 3.75c2.3 2.3 3.4 5 3.4 8.25S14.3 17.95 12 20.25C9.7 17.95 8.6 15.25 8.6 12S9.7 6.05 12 3.75z"/>',
  code: '<rect x="3.75" y="6.75" width="16.5" height="10.5" rx="2"/><path d="M7.5 12h.01M10.5 12h.01M13.5 12h.01M16.5 12h.01" stroke-width="2.2"/>',
  phone: '<path d="M8.6 3.9 6 4.2C4.8 4.4 4 5.5 4.2 6.7c1 6.9 6.3 12.2 13.1 13.1 1.2.2 2.3-.6 2.5-1.8l.3-2.6-3.9-1.7-1.9 1.9a12 12 0 0 1-5.9-5.9l1.9-1.9z"/>',
  mail: '<rect x="3.75" y="5.75" width="16.5" height="12.5" rx="2"/><path d="m4.5 7 7.5 6 7.5-6"/>',
  "eye-circles": '<circle cx="12" cy="9" r="6.5"/><circle cx="12" cy="15" r="6.5"/><circle cx="12" cy="12" r="1.6" fill="currentColor"/>',
  shield: '<path d="M12 3.5 5 6v5.5c0 4.3 2.9 7.6 7 9 4.1-1.4 7-4.7 7-9V6z"/>',
  scale: '<path d="M12 4v16M7 20h10M5 7h14"/><path d="m5 7-2.5 6h5zM19 7l-2.5 6h5z"/>',
  sparkline: '<path d="M3.5 16.5 8 12l3.5 3 4-6 5 4"/>',
  upload: '<path d="M12 15.5V4.5M7.5 9 12 4.5 16.5 9M4.5 15v4.5h15V15"/>',
  calendar: '<rect x="3.75" y="5.25" width="16.5" height="15" rx="2"/><path d="M3.75 10h16.5M8 3.5v3.5M16 3.5v3.5"/>',
};

export function iconSvg(name, { label, className = "te-icon" } = {}) {
  const inner = icons[name];
  if (!inner) throw new Error(`Unknown icon: ${name}`);
  const a11y = label ? `role="img" aria-label="${label}"` : 'aria-hidden="true" focusable="false"';
  return `<svg viewBox="0 0 24 24" class="${className}" ${a11y}>${inner}</svg>`;
}
