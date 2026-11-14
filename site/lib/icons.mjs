// One inline SVG sprite for the whole site. Stroke icons from Feather (MIT licence), the GitHub mark from Octicons (MIT),
// and two drawn for this site: the arch-and-sprout mark and the little rover.
// Style (stroke width, caps) is set once in CSS on .ico.

export const ICONS = `<svg xmlns="http://www.w3.org/2000/svg" style="position:absolute;width:0;height:0;overflow:hidden" aria-hidden="true" focusable="false"><defs>
<symbol id="i-mark" viewBox="0 0 32 32"><path d="M6 28V14a10 10 0 0 1 20 0v14M3 28h26"/><path d="M16 28V19"/><path d="M16 22c-4.5 0-7-2.2-7-6 4.2 0 7 2.2 7 6Z"/><path d="M16 19c0-3.4 2.4-6 6.5-6 0 3.6-2.4 6-6.5 6Z"/></symbol>
<symbol id="i-sun" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4.5"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></symbol>
<symbol id="i-moon" viewBox="0 0 24 24"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z"/></symbol>
<symbol id="i-menu" viewBox="0 0 24 24"><path d="M4 7h16M4 12h16M4 17h16"/></symbol>
<symbol id="i-close" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></symbol>
<symbol id="i-arrow" viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></symbol>
<symbol id="i-arrow-left" viewBox="0 0 24 24"><path d="M19 12H5M11 6l-6 6 6 6"/></symbol>
<symbol id="i-up-right" viewBox="0 0 24 24"><path d="M7 17 17 7M8 7h9v9"/></symbol>
<symbol id="i-download" viewBox="0 0 24 24"><path d="M12 4v11M7 11l5 5 5-5M5 20h14"/></symbol>
<symbol id="i-mail" viewBox="0 0 24 24"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><path d="m22 6-10 7L2 6"/></symbol>
<symbol id="i-linkedin" viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 10.5V17M8 7.3v.1M12 17v-3.8a2.2 2.2 0 0 1 4.4 0V17M12 10.5V17"/></symbol>
<symbol id="i-github" viewBox="0 0 16 16"><path fill="currentColor" stroke="none" d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0 0 16 8c0-4.42-3.58-8-8-8z"/></symbol>
<symbol id="i-wrench" viewBox="0 0 24 24"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></symbol>
<symbol id="i-book" viewBox="0 0 24 24"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></symbol>
<symbol id="i-layers" viewBox="0 0 24 24"><path d="m12 2 10 5-10 5L2 7l10-5Z"/><path d="m2 17 10 5 10-5M2 12l10 5 10-5"/></symbol>
<symbol id="i-compass" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="m16.24 7.76-2.12 6.36-6.36 2.12 2.12-6.36 6.36-2.12Z"/></symbol>
<symbol id="i-user" viewBox="0 0 24 24"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></symbol>
<symbol id="i-pin" viewBox="0 0 24 24"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></symbol>
<symbol id="i-send" viewBox="0 0 24 24"><path d="M22 2 11 13M22 2l-7 20-4-9-9-4 20-7Z"/></symbol>
<symbol id="i-copy" viewBox="0 0 24 24"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></symbol>
<symbol id="i-check" viewBox="0 0 24 24"><path d="m20 6-11 11-5-5"/></symbol>
<symbol id="i-leaf" viewBox="0 0 24 24"><path d="M5 20c0-8.5 5-15 15-15 0 10.5-6 15.5-14 15.5"/><path d="M5 20c2-4.5 5-7.5 9-9.5"/></symbol>
<symbol id="i-rover" viewBox="0 0 48 32"><circle cx="11" cy="25.5" r="4.5"/><circle cx="24" cy="25.5" r="4.5"/><circle cx="37" cy="25.5" r="4.5"/><rect x="8" y="12.5" width="32" height="8" rx="2.5"/><path d="M33 12.5V5.5"/><rect x="29" y="1.5" width="9" height="4" rx="1.2"/><path d="M8 15.5 3.5 10.5 6.5 6.5"/></symbol>
<symbol id="i-rover-top" viewBox="0 0 24 32"><rect x="1.5" y="3" width="4" height="7" rx="1.5"/><rect x="1.5" y="12.5" width="4" height="7" rx="1.5"/><rect x="1.5" y="22" width="4" height="7" rx="1.5"/><rect x="18.5" y="3" width="4" height="7" rx="1.5"/><rect x="18.5" y="12.5" width="4" height="7" rx="1.5"/><rect x="18.5" y="22" width="4" height="7" rx="1.5"/><path d="M5.5 6.5h2M5.5 16h2M5.5 25.5h2M16.5 6.5h2M16.5 16h2M16.5 25.5h2"/><rect x="7.5" y="4" width="9" height="24" rx="2.5"/><circle cx="12" cy="10" r="2.2"/><path d="M10 17.5h4M10 21h4M10 24.5h4"/></symbol>
</defs></svg>`;

// The mark as a standalone favicon (colours follow the system theme in the browser tab)
export const FAVICON = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">
<style>.bg{fill:#1D5A41}.fg{fill:none;stroke:#F6F2E8;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}@media (prefers-color-scheme:dark){.bg{fill:#8FD3A6}.fg{stroke:#0D1711}}</style>
<rect class="bg" width="32" height="32" rx="8"/>
<g class="fg" transform="translate(4 4) scale(.75)"><path d="M6 28V14a10 10 0 0 1 20 0v14M3 28h26"/><path d="M16 28V19"/><path d="M16 22c-4.5 0-7-2.2-7-6 4.2 0 7 2.2 7 6Z"/><path d="M16 19c0-3.4 2.4-6 6.5-6 0 3.6-2.4 6-6.5 6Z"/></g>
</svg>`;
