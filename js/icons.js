/**
 * Unified 1.75px stroke inline SVG icon library.
 * Zero raw emojis anywhere in the application.
 */
const SVG_ATTRS = 'viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"';

export const ICONS = {
  brand: `<svg width="20" height="20" ${SVG_ATTRS}><circle cx="6" cy="6" r="2.5"/><circle cx="18" cy="6" r="2.5"/><circle cx="12" cy="18" r="2.5"/><path d="M8.3 7.1l7.4 0M7.2 8.2l3.8 7.6M16.8 8.2l-3.8 7.6"/></svg>`,
  home: `<svg ${SVG_ATTRS}><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>`,
  quiz: `<svg ${SVG_ATTRS}><path d="M9 11l2 2 4-4"/><rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 17h8"/></svg>`,
  games: `<svg ${SVG_ATTRS}><rect x="2" y="6" width="20" height="12" rx="4"/><path d="M6 12h4M8 10v4"/><circle cx="15.5" cy="10.5" r="0.8" fill="currentColor"/><circle cx="17.5" cy="13.5" r="0.8" fill="currentColor"/></svg>`,
  book: `<svg ${SVG_ATTRS}><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21V5.5z"/><path d="M4 18.5A2.5 2.5 0 0 1 6.5 16H20"/></svg>`,
  chart: `<svg ${SVG_ATTRS}><path d="M4 20V10"/><path d="M10 20V4"/><path d="M16 20v-7"/><path d="M22 20H2"/></svg>`,
  menu: `<svg width="20" height="20" ${SVG_ATTRS}><path d="M4 7h16M4 12h16M4 17h16"/></svg>`,
  close: `<svg width="20" height="20" ${SVG_ATTRS}><path d="M18 6L6 18M6 6l12 12"/></svg>`,
  play: `<svg ${SVG_ATTRS}><polygon points="6 4 20 12 6 20 6 4"/></svg>`,
  arrowRight: `<svg ${SVG_ATTRS}><path d="M5 12h14"/><path d="M13 6l6 6-6 6"/></svg>`,
  arrowLeft: `<svg ${SVG_ATTRS}><path d="M19 12H5"/><path d="M11 6l-6 6 6 6"/></svg>`,
  refresh: `<svg ${SVG_ATTRS}><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></svg>`,
  bolt: `<svg ${SVG_ATTRS}><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>`,
  link: `<svg ${SVG_ATTRS}><path d="M10 13a5 5 0 0 0 7.5.5l2-2a5 5 0 0 0-7-7l-1.5 1.5"/><path d="M14 11a5 5 0 0 0-7.5-.5l-2 2a5 5 0 0 0 7 7l1.5-1.5"/></svg>`,
  pen: `<svg ${SVG_ATTRS}><path d="M12 19l7-7 3 3-7 7-3-3z"/><path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"/></svg>`,
  tree: `<svg ${SVG_ATTRS}><circle cx="12" cy="5" r="2.2"/><circle cx="6" cy="18" r="2.2"/><circle cx="18" cy="18" r="2.2"/><path d="M12 7.2v4.3M12 11.5L7.3 16.2M12 11.5l4.7 4.7"/></svg>`,
  check: `<svg ${SVG_ATTRS}><path d="M20 6L9 17l-5-5"/></svg>`,
  heart: `<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 21s-7.2-4.6-9.5-8.9C.9 9.1 2.6 5.5 6 5.1c2-.2 3.7.8 4.8 2.3L12 9l1.2-1.6c1.1-1.5 2.8-2.5 4.8-2.3 3.4.4 5.1 4 3.5 7-2.3 4.3-9.5 8.9-9.5 8.9z"/></svg>`,
  undo: `<svg ${SVG_ATTRS}><path d="M9 14L4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11"/></svg>`,
  spark: `<svg ${SVG_ATTRS}><path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M18.4 5.6l-2.8 2.8M8.4 15.6l-2.8 2.8"/></svg>`,
  search: `<svg width="16" height="16" ${SVG_ATTRS}><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>`,
  trash: `<svg ${SVG_ATTRS}><path d="M3 6h18"/><path d="M8 6V4h8v2"/><path d="M19 6l-1 14H6L5 6"/></svg>`,
};

export function icon(name) {
  return ICONS[name] || "";
}
