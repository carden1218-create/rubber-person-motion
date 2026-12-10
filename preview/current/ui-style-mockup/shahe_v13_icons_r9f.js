/* ==========================================================================
   沙河造人台 v13 r9f — 八枚页签木刻古风图标重绘（在 r9 / r9b 之后加载）
   逐枚独立构图、木刻刀法粗细变化与留白线（最细 ≥2 单位，19–28px 极锐利）：
   - 统一保留贴边木刻八角窗格框（转角略重、直边略劲），主体占框内 ≥70%
   - 身体/头部保持光头、无嘴、棱面小人风格
   ========================================================================== */

Object.assign(window.SHAHE_ICONS = window.SHAHE_ICONS || {}, {
  /* 01 身体：光头棱面全身立像（一刀斜向衣纹留白 + 束腰刻线） */
  r8_tab_body: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" fill="none">
    <path d="M 8.5,1.2 L 39.5,1.2 L 46.8,8.5 L 46.8,39.5 L 39.5,46.8 L 8.5,46.8 L 1.2,39.5 L 1.2,8.5 Z M 10,3.6 L 3.8,10 L 3.8,38 L 10,44.2 L 38,44.2 L 44.2,38 L 44.2,10 L 38,3.6 Z" fill="var(--ico-ink, currentColor)" fill-rule="evenodd"/>
    <polygon points="10,3.6 38,3.6 44.2,10 44.2,38 38,44.2 10,44.2 3.8,38 3.8,10" fill="var(--ico-fill, rgba(72, 62, 50, 0.16))"/>
    <polygon points="24,6 18,9 18,16.5 21.5,18.5 26.5,18.5 30,16.5 30,9" fill="var(--ico-ink, currentColor)"/>
    <circle cx="21.5" cy="12.2" r="1.5" fill="var(--ico-accent, #C43B3A)"/>
    <circle cx="26.5" cy="12.2" r="1.5" fill="var(--ico-accent, #C43B3A)"/>
    <path d="M 20,19.5 L 11.5,21.5 L 8.5,31.5 L 13,32 L 15.5,25.5 L 17.5,26 L 16.5,31.5 L 28.5,27.5 L 20,19.5 Z" fill="var(--ico-ink, currentColor)"/>
    <path d="M 24.5,19.5 L 36.5,21.5 L 39.5,31.5 L 35,32 L 32.5,25.5 L 31,26 L 31.5,31.5 L 19.5,31.5 L 31,27 L 24.5,19.5 Z" fill="var(--ico-ink, currentColor)" opacity="0.78"/>
    <path d="M 16.5,33.8 L 22.8,33.8 L 22.2,42 L 17.5,42 Z" fill="var(--ico-ink, currentColor)"/>
    <path d="M 25.2,33.8 L 31.5,33.8 L 30.5,42 L 25.8,42 Z" fill="var(--ico-ink, currentColor)" opacity="0.78"/>
    <polygon points="29,28.5 32,30.8 29,33 26,30.8" fill="var(--ico-accent, #C43B3A)"/>
  </svg>`,

  /* 02 头部：光头棱面头颈侧前 3/4 + 一道木刻眉纹 */
  r8_tab_head: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" fill="none">
    <path d="M 9,1.4 L 39,1.4 L 46.6,9 L 46.6,39 L 39,46.6 L 9,46.6 L 1.4,39 L 1.4,9 Z M 10.2,3.8 L 3.8,10.2 L 3.8,37.8 L 10.2,44 L 37.8,44 L 44,37.8 L 44,10.2 L 37.8,3.8 Z" fill="var(--ico-ink, currentColor)" fill-rule="evenodd"/>
    <polygon points="10.2,3.8 37.8,3.8 44,10.2 44,37.8 37.8,44 10.2,44 3.8,37.8 3.8,10.2" fill="var(--ico-fill, rgba(72, 62, 50, 0.16))"/>
    <path d="M 22,6.5 L 14,10.5 L 11.5,19.5 L 13,30.5 L 17.5,34.5 L 17.5,42 L 25,42 L 25,35 L 22,6.5 Z" fill="var(--ico-ink, currentColor)"/>
    <path d="M 24.5,6.5 L 33,10 L 36.5,18.5 L 35.5,28 L 30.5,34 L 27.5,35 L 27.5,42 L 24.5,42 Z" fill="var(--ico-ink, currentColor)" opacity="0.74"/>
    <path d="M 16,15.5 C 20.5,13 26.5,13 33.5,15 L 32.5,17.8 C 26.5,16.2 21,16.5 16.8,18.2 Z" fill="var(--ico-fill, #EDE6D3)"/>
    <circle cx="23" cy="22.5" r="2.6" fill="var(--ico-accent, #C43B3A)"/>
    <circle cx="31.5" cy="22" r="2.1" fill="var(--ico-accent, #C43B3A)"/>
  </svg>`,

  /* 03 眼睛：单只木刻眼（粗细变化上睑 + 两道翘睫刻线 + 刀刻眸光） */
  r8_tab_eyes: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" fill="none">
    <path d="M 8,1.5 L 40,1.5 L 46.5,8 L 46.5,40 L 40,46.5 L 8,46.5 L 1.5,40 L 1.5,8 Z M 9.8,3.6 L 3.6,9.8 L 3.6,38.2 L 9.8,44.2 L 38.2,44.2 L 44.2,38.2 L 44.2,9.8 L 38.2,3.6 Z" fill="var(--ico-ink, currentColor)" fill-rule="evenodd"/>
    <polygon points="9.8,3.6 38.2,3.6 44.2,9.8 44.2,38.2 38.2,44.2 9.8,44.2 3.6,38.2 3.6,9.8" fill="var(--ico-fill, rgba(72, 62, 50, 0.16))"/>
    <path d="M 6.5,26.5 C 12,15 21,11.5 29.5,13 C 34.5,14 39,17 42,20.5 C 37.5,19 33,17.8 27,17.8 C 19,17.8 13,21 6.5,26.5 Z" fill="var(--ico-ink, currentColor)"/>
    <path d="M 33,14 L 38.5,10 L 36.5,15.5 Z" fill="var(--ico-ink, currentColor)"/>
    <path d="M 37.5,16.5 L 42.5,14.5 L 40,19 Z" fill="var(--ico-ink, currentColor)"/>
    <path d="M 10,29 C 16,35 24,36.5 31.5,34.5 C 35.5,33.5 38.5,31 40.5,28 C 36,30.5 31,31.8 25,31.5 C 19,31.2 14,30.5 10,29 Z" fill="var(--ico-ink, currentColor)" opacity="0.82"/>
    <path d="M 24.5,19 C 28.8,19 31.5,22 31.5,25.5 C 31.5,29 28.5,31.5 24.5,31.5 C 20.5,31.5 17.5,29 17.5,25.5 C 17.5,22 20.5,19 24.5,19 Z" fill="var(--ico-ink, currentColor)"/>
    <polygon points="27,21.5 29.5,23.5 26.5,25.5 24.5,23.5" fill="var(--ico-accent, #C43B3A)"/>
  </svg>`,

  /* 04 上衣：交领右衽广袖上衣（清晰 Y 形交领留白线 + 宽袖 + 腰带） */
  r8_tab_top: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" fill="none">
    <path d="M 8.5,1.5 L 39.5,1.5 L 46.5,8.5 L 46.5,39.5 L 39.5,46.5 L 8.5,46.5 L 1.5,39.5 L 1.5,8.5 Z M 9.6,4 L 4,9.6 L 4,38.4 L 9.6,43.8 L 38.4,43.8 L 43.8,38.4 L 43.8,9.6 L 38.4,4 Z" fill="var(--ico-ink, currentColor)" fill-rule="evenodd"/>
    <polygon points="9.6,4 38.4,4 43.8,9.6 43.8,38.4 38.4,43.8 9.6,43.8 4,38.4 4,9.6" fill="var(--ico-fill, rgba(72, 62, 50, 0.16))"/>
    <path d="M 18,8 L 6.5,14 L 6,30.5 L 13,30.5 L 14,22.5 L 14,28.2 L 29.5,28.2 L 18,8 Z" fill="var(--ico-ink, currentColor)"/>
    <path d="M 30,8 L 41.5,14 L 42,30.5 L 35,30.5 L 34,22.5 L 34,26.8 L 23.2,9.8 L 26,14.2 L 30,8 Z" fill="var(--ico-ink, currentColor)" opacity="0.76"/>
    <path d="M 13.5,31.2 L 34.5,31.2 L 36.5,41 L 11.5,41 Z" fill="var(--ico-ink, currentColor)"/>
    <polygon points="28.5,27 32.5,29.8 28.5,32.6 24.5,29.8" fill="var(--ico-accent, #C43B3A)"/>
    <path d="M 28.5,32 L 31.2,40 L 27,39.5 Z" fill="var(--ico-accent, #C43B3A)"/>
  </svg>`,

  /* 05 裤子：宽腿裤 + 刀刻折痕 + 回纹裤脚 */
  r8_tab_pants: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" fill="none">
    <path d="M 8,1.2 L 40,1.2 L 46.8,8 L 46.8,40 L 40,46.8 L 8,46.8 L 1.2,40 L 1.2,8 Z M 9.5,3.8 L 3.8,9.5 L 3.8,38.5 L 9.5,44 L 38.5,44 L 44,38.5 L 44,9.5 L 38.5,3.8 Z" fill="var(--ico-ink, currentColor)" fill-rule="evenodd"/>
    <polygon points="9.5,3.8 38.5,3.8 44,9.5 44,38.5 38.5,44 9.5,44 3.8,38.5 3.8,9.5" fill="var(--ico-fill, rgba(72, 62, 50, 0.16))"/>
    <path d="M 12.5,7.5 L 35.5,7.5 L 36,12 L 12,12 Z" fill="var(--ico-ink, currentColor)"/>
    <path d="M 12,14.5 L 22.8,14.5 L 22,33.5 L 8.5,33.5 Z" fill="var(--ico-ink, currentColor)"/>
    <path d="M 25.2,14.5 L 36,14.5 L 39.5,33.5 L 26,33.5 Z" fill="var(--ico-ink, currentColor)" opacity="0.76"/>
    <path d="M 8,36 L 22,36 L 21.8,41 L 7.5,41 Z M 10.5,37.8 L 10.5,39.2 L 19.2,39.2 L 19.2,37.8 Z" fill="var(--ico-ink, currentColor)" fill-rule="evenodd"/>
    <path d="M 26,36 L 40,36 L 40.5,41 L 26.2,41 Z M 28.8,37.8 L 28.8,39.2 L 37.5,39.2 L 37.5,37.8 Z" fill="var(--ico-ink, currentColor)" fill-rule="evenodd" opacity="0.76"/>
    <polygon points="24,7 27.2,10.2 24,13.4 20.8,10.2" fill="var(--ico-accent, #C43B3A)"/>
    <path d="M 24,13.2 L 26.5,21 L 23.5,19.8 L 22.5,13.5 Z" fill="var(--ico-accent, #C43B3A)"/>
  </svg>`,

  /* 06 鞋：古风云头布鞋（高翘云头尖 + 鞋底刀刻留白线） */
  r8_tab_shoes: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" fill="none">
    <path d="M 9,1.2 L 39,1.2 L 46.8,9 L 46.8,39 L 39,46.8 L 9,46.8 L 1.2,39 L 1.2,9 Z M 10,3.8 L 3.8,10 L 3.8,38 L 10,44.2 L 38,44.2 L 44.2,38 L 44.2,10 L 38,3.8 Z" fill="var(--ico-ink, currentColor)" fill-rule="evenodd"/>
    <polygon points="10,3.8 38,3.8 44.2,10 44.2,38 38,44.2 10,44.2 3.8,38 3.8,10" fill="var(--ico-fill, rgba(72, 62, 50, 0.16))"/>
    <path d="M 8,16 C 12.5,19.5 16.5,23 22,23 C 28,23 32.5,19.5 35.5,11.5 C 39.5,14.5 41.5,20.5 38.5,26.5 C 35.5,31.5 30,33.5 21,33.5 L 7.5,33.5 L 7,22 Z" fill="var(--ico-ink, currentColor)"/>
    <path d="M 7.5,36 L 23,36 C 30.5,36 35.5,33.8 38.5,29.5 L 40.5,31.8 C 36.8,37.2 31,40 22,40 L 7.5,40 Z" fill="var(--ico-ink, currentColor)" opacity="0.76"/>
    <path d="M 27,26.5 C 31.5,26 34.5,23.5 36,18.5 C 33.5,21.5 30.5,23 26.5,23 Z" fill="var(--ico-accent, #C43B3A)"/>
    <circle cx="35.5" cy="16.5" r="2.2" fill="var(--ico-accent, #C43B3A)"/>
  </svg>`,

  /* 07 配饰：一串挂绳玉佩荷包（结绳 + 如意牌面刻纹 + 双垂流苏） */
  r8_tab_acc: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" fill="none">
    <path d="M 8.5,1.4 L 39.5,1.4 L 46.6,8.5 L 46.6,39.5 L 39.5,46.6 L 8.5,46.6 L 1.4,39.5 L 1.4,8.5 Z M 9.8,3.6 L 3.6,9.8 L 3.6,38.2 L 9.8,44 L 38.2,44 L 44,38.2 L 44,9.8 L 38.2,3.6 Z" fill="var(--ico-ink, currentColor)" fill-rule="evenodd"/>
    <polygon points="9.8,3.6 38.2,3.6 44,9.8 44,38.2 38.2,44 9.8,44 3.6,38.2 3.6,9.8" fill="var(--ico-fill, rgba(72, 62, 50, 0.16))"/>
    <path d="M 24,5.5 L 27.5,9 L 25.5,12.5 L 22.5,12.5 L 20.5,9 Z" fill="var(--ico-ink, currentColor)"/>
    <circle cx="24" cy="14" r="2.4" fill="var(--ico-accent, #C43B3A)"/>
    <path d="M 16,16.5 L 32,16.5 L 35.5,22.5 L 33,31.5 L 24,35 L 15,31.5 L 12.5,22.5 Z M 24,20.5 L 18.5,24.8 L 24,29.2 L 29.5,24.8 Z" fill="var(--ico-ink, currentColor)" fill-rule="evenodd"/>
    <path d="M 20.5,35.5 L 17.5,42 L 21.5,41.2 L 22.8,36.2 Z" fill="var(--ico-ink, currentColor)" opacity="0.80"/>
    <path d="M 27.5,35.5 L 30.5,42 L 26.5,41.2 L 25.2,36.2 Z" fill="var(--ico-ink, currentColor)" opacity="0.80"/>
    <circle cx="24" cy="24.8" r="2" fill="var(--ico-accent, #C43B3A)"/>
  </svg>`,

  /* 08 颜色：古风端砚与朱砂毛笔（厚实砚台池 + 粗细笔杆 + 饱满朱砂锋） */
  r8_tab_color: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" fill="none">
    <path d="M 8,1.4 L 40,1.4 L 46.6,8 L 46.6,40 L 40,46.6 L 8,46.6 L 1.4,40 L 1.4,8 Z M 9.5,3.8 L 3.8,9.5 L 3.8,38.5 L 9.5,44.2 L 38.5,44.2 L 44.2,38.5 L 44.2,9.5 L 38.5,3.8 Z" fill="var(--ico-ink, currentColor)" fill-rule="evenodd"/>
    <polygon points="9.5,3.8 38.5,3.8 44.2,9.5 44.2,38.5 38.5,44.2 9.5,44.2 3.8,38.5 3.8,9.5" fill="var(--ico-fill, rgba(72, 62, 50, 0.16))"/>
    <path d="M 8.5,19.5 L 30.5,19.5 L 33.5,22.5 L 33.5,39 L 30.5,41.5 L 8.5,41.5 L 6.5,39 L 6.5,22.5 Z M 10,23 L 10,38 L 30,38 L 30,23 Z" fill="var(--ico-ink, currentColor)" fill-rule="evenodd"/>
    <path d="M 12,25.5 L 27.5,25.5 C 27,31 23.8,33.5 19.8,33.5 C 15.8,33.5 12.5,31 12,25.5 Z" fill="var(--ico-ink, currentColor)" opacity="0.76"/>
    <path d="M 38.5,6.5 L 42,10 L 28,25.5 L 23.5,21.5 Z" fill="var(--ico-ink, currentColor)"/>
    <path d="M 23.5,21.5 L 28,25.5 C 25.5,30.5 21,32.5 17,31.2 C 17.5,26.8 20,23.5 23.5,21.5 Z" fill="var(--ico-accent, #C43B3A)"/>
    <circle cx="38.5" cy="36.5" r="3" fill="var(--ico-accent, #C43B3A)"/>
  </svg>`
});
