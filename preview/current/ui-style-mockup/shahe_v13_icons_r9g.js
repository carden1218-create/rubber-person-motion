/* ==========================================================================
   沙河造人台 v13 r9g — 页签图标精修（在 shahe_v13_icons_r9f.js 之后加载）
   仅覆盖 r8_tab_body（圆顶光头棱面全身小人）与 r8_tab_acc（古风木刻侧视棒球帽）。
   ========================================================================== */

Object.assign(window.SHAHE_ICONS = window.SHAHE_ICONS || {}, {
  /* 01 身体：圆顶光头棱面全身立像（无发无嘴、斜肩、一刀斜衣纹、双臂下垂、双腿带小脚） */
  r8_tab_body: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" fill="none">
    <path d="M 8.5,1.2 L 39.5,1.2 L 46.8,8.5 L 46.8,39.5 L 39.5,46.8 L 8.5,46.8 L 1.2,39.5 L 1.2,8.5 Z M 10,3.6 L 3.8,10 L 3.8,38 L 10,44.2 L 38,44.2 L 44.2,38 L 44.2,10 L 38,3.6 Z" fill="var(--ico-ink, currentColor)" fill-rule="evenodd"/>
    <polygon points="10,3.6 38,3.6 44.2,10 44.2,38 38,44.2 10,44.2 3.8,38 3.8,10" fill="var(--ico-fill, rgba(72, 62, 50, 0.16))"/>
    <path d="M 24,6.2 C 28.2,6.2 30.5,8.6 30.5,12.5 L 29.8,16.6 L 26.8,18.2 L 21.2,18.2 L 18.2,16.6 L 17.5,12.5 C 17.5,8.6 19.8,6.2 24,6.2 Z" fill="var(--ico-ink, currentColor)"/>
    <circle cx="21.4" cy="12.4" r="1.45" fill="var(--ico-accent, #C43B3A)"/>
    <circle cx="26.6" cy="12.4" r="1.45" fill="var(--ico-accent, #C43B3A)"/>
    <path d="M 21,19 L 13,21.5 L 10.5,32.5 L 14,32.8 L 15.8,25.2 L 17.2,25.5 L 16.8,31.2 L 28.8,26.8 L 21,19 Z" fill="var(--ico-ink, currentColor)"/>
    <path d="M 25.2,19 L 35,21.5 L 37.5,32.5 L 34,32.8 L 32.2,25.2 L 30.8,25.5 L 31.2,31.5 L 19.5,31.5 L 30.5,27.2 L 25.2,19 Z" fill="var(--ico-ink, currentColor)" opacity="0.78"/>
    <path d="M 16.8,33 L 22.8,33 L 22.4,40.4 L 23.2,42.2 L 16.2,42.2 L 17.2,40.4 Z" fill="var(--ico-ink, currentColor)"/>
    <path d="M 25.2,33 L 31.2,33 L 30.8,40.4 L 31.8,42.2 L 24.8,42.2 L 25.6,40.4 Z" fill="var(--ico-ink, currentColor)" opacity="0.78"/>
  </svg>`,

  /* 07 配饰：古风木刻侧视棒球帽（圆顶+顶扣+一道帽缝刻线+宽帽檐朱红点睛） */
  r8_tab_acc: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" fill="none">
    <path d="M 8.5,1.4 L 39.5,1.4 L 46.6,8.5 L 46.6,39.5 L 39.5,46.6 L 8.5,46.6 L 1.4,39.5 L 1.4,8.5 Z M 9.8,3.6 L 3.6,9.8 L 3.6,38.2 L 9.8,44 L 38.2,44 L 44,38.2 L 44,9.8 L 38.2,3.6 Z" fill="var(--ico-ink, currentColor)" fill-rule="evenodd"/>
    <polygon points="9.8,3.6 38.2,3.6 44,9.8 44,38.2 38.2,44 9.8,44 3.6,38.2 3.6,9.8" fill="var(--ico-fill, rgba(72, 62, 50, 0.16))"/>
    <circle cx="20.5" cy="11.5" r="2.3" fill="var(--ico-accent, #C43B3A)"/>
    <path d="M 19.5,14 C 12.2,14.5 7.5,20 7.5,28 L 7.5,31.5 L 22,31.5 C 21.5,25 21,19 19.5,14 Z" fill="var(--ico-ink, currentColor)"/>
    <path d="M 22,14.2 C 28,15.2 32.5,20.5 33,28 L 24.5,28 C 24.2,22.2 23.4,17.8 22,14.2 Z" fill="var(--ico-ink, currentColor)" opacity="0.78"/>
    <path d="M 7.5,30 L 32.5,30 L 42.5,32.5 L 41.2,36 L 28.5,34.5 L 7.5,34 Z" fill="var(--ico-accent, #C43B3A)"/>
    <path d="M 8.5,33.5 L 28.5,34.2 L 40.5,36 L 39,37.8 L 27.5,36.5 L 8.5,36 Z" fill="var(--ico-ink, currentColor)"/>
  </svg>`
});
