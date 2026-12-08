/* ==========================================================================
   沙河造人台 v13 r8 — 手工古风木刻/切面图标集（独立新增，不覆盖旧 key）
   统一规范：
   - viewBox 统一为 "0 0 48 48"，18–22px 下轮廓清晰，4× 放大亦见木刻笔触与切面层次
   - 颜色完全由 currentColor 与至多 2 个 CSS 变量控制，零滤镜、零发光、零多色渐变：
       1) var(--ico-ink, currentColor)            主墨线与剪影（未选中：深暖墨/烟灰；朱砂选中态：米白 #FFF8EC）
       2) var(--ico-fill, rgba(72, 62, 50, 0.16)) 切面平涂暗部/玉石底色（朱砂选中态可设 rgba(255, 245, 224, 0.24)）
       3) var(--ico-accent, #C43B3A)              克制点睛色：印泥点/眼芒/玉珠/衣结（朱砂选中态可设 #FFE4A8 淡金）
   - 挂载方式：通过 Object.assign 注入 window.SHAHE_ICONS，所有新 key 均以 r8_ 开头
   ========================================================================== */

Object.assign(window.SHAHE_ICONS = window.SHAHE_ICONS || {}, {
  /* 01 身体：棱角人物全身剪影 + 博物印章折角 */
  r8_tab_body: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" fill="none">
    <path d="M 6,13 L 6,6 L 13,6 L 13,8.2 L 8.2,8.2 L 8.2,13 Z" fill="var(--ico-ink, currentColor)" opacity="0.48"/>
    <path d="M 42,35 L 42,42 L 35,42 L 35,39.8 L 39.8,39.8 L 39.8,35 Z" fill="var(--ico-ink, currentColor)" opacity="0.48"/>
    <polygon points="24,6 29.2,8.6 29.8,17.4 27.2,19.4 24,19.4" fill="var(--ico-fill, rgba(72, 62, 50, 0.16))"/>
    <polygon points="24,6 18.8,8.6 18.2,17.4 20.8,19.4 24,19.4" fill="var(--ico-ink, currentColor)" opacity="0.12"/>
    <path d="M 24,5.4 L 29.8,8.4 L 30.4,17.6 L 27.8,19.6 L 34.4,21.4 L 36.2,30.2 L 33.4,31.2 L 31.8,25 L 30.6,25.6 L 31.4,32.6 L 29.8,42.2 L 25.8,42.2 L 25.2,33.4 L 22.8,33.4 L 22.2,42.2 L 18.2,42.2 L 16.6,32.6 L 17.4,25.6 L 16.2,25 L 14.6,31.2 L 11.8,30.2 L 13.6,21.4 L 20.2,19.6 L 17.6,17.6 L 18.2,8.4 Z" fill="var(--ico-ink, currentColor)"/>
    <polygon points="24,6.4 29,9 29.5,17 27,19 24,19" fill="var(--ico-fill, rgba(72, 62, 50, 0.16))"/>
    <polygon points="24,20.4 33.2,22.4 30.4,32.4 24,32.4" fill="var(--ico-fill, rgba(72, 62, 50, 0.16))"/>
    <circle cx="21.6" cy="12.2" r="1.55" fill="var(--ico-accent, #C43B3A)"/>
    <circle cx="26.4" cy="12.2" r="1.55" fill="var(--ico-accent, #C43B3A)"/>
    <path d="M 19.6,30.6 L 28.4,30.6" stroke="var(--ico-fill, rgba(72, 62, 50, 0.16))" stroke-width="1.4" stroke-linecap="square"/>
  </svg>`,

  /* 02 头部：人物棱角头肩大剪影 + 右上云角刻线 */
  r8_tab_head: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" fill="none">
    <path d="M 33,6.5 L 40.5,6.5 L 40.5,14 L 38.4,14 L 38.4,8.6 L 33,8.6 Z" fill="var(--ico-ink, currentColor)" opacity="0.46"/>
    <path d="M 24,6.5 L 33.4,11.2 L 34.6,25.6 L 29.4,30.6 L 37.8,34.4 L 39.6,41.6 L 8.4,41.6 L 10.2,34.4 L 18.6,30.6 L 13.4,25.6 L 14.6,11.2 Z" fill="var(--ico-ink, currentColor)"/>
    <polygon points="24,8 32.2,12 33.2,25 28.4,29.6 24,29.6" fill="var(--ico-fill, rgba(72, 62, 50, 0.16))"/>
    <polygon points="24,32 36.4,35.4 37.8,40.4 24,40.4" fill="var(--ico-fill, rgba(72, 62, 50, 0.16))"/>
    <ellipse cx="20.1" cy="17.8" rx="2.3" ry="2.7" fill="var(--ico-accent, #C43B3A)"/>
    <ellipse cx="27.9" cy="17.8" rx="2.3" ry="2.7" fill="var(--ico-accent, #C43B3A)"/>
    <circle cx="20.5" cy="17.3" r="0.85" fill="var(--ico-ink, currentColor)"/>
    <circle cx="28.3" cy="17.3" r="0.85" fill="var(--ico-ink, currentColor)"/>
    <path d="M 19.2,32.2 L 24,35.6 L 28.8,32.2" stroke="var(--ico-fill, rgba(72, 62, 50, 0.16))" stroke-width="1.6" stroke-linejoin="miter"/>
  </svg>`,

  /* 03 眼睛：海棠/方胜窗格中的笔触杏目 */
  r8_tab_eyes: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" fill="none">
    <path d="M 12,6.5 L 36,6.5 L 41.5,12 L 41.5,36 L 36,41.5 L 12,41.5 L 6.5,36 L 6.5,12 Z M 13.4,9.2 L 9.2,13.4 L 9.2,34.6 L 13.4,38.8 L 34.6,38.8 L 38.8,34.6 L 38.8,13.4 L 34.6,9.2 Z" fill="var(--ico-ink, currentColor)" fill-rule="evenodd"/>
    <path d="M 14.5,11.4 L 33.5,11.4 L 36.6,14.5 L 36.6,33.5 L 33.5,36.6 L 14.5,36.6 L 11.4,33.5 L 11.4,14.5 Z" fill="var(--ico-fill, rgba(72, 62, 50, 0.16))"/>
    <path d="M 11.2,24.6 C 15.8,17.2 21.8,15.6 25.4,16 C 30.2,16.5 34.4,19.6 37.2,23.2 C 33.8,21.2 29.8,19.4 24.4,19.2 C 19.4,19 15.2,21 11.2,24.6 Z" fill="var(--ico-ink, currentColor)"/>
    <path d="M 13.4,26.2 C 17.6,30.2 22.8,31.4 27.6,30.4 C 31.4,29.6 34.2,27.6 36.2,25.2 C 33.2,27.2 29.6,28.5 24.6,28.6 C 19.8,28.7 16.4,27.6 13.4,26.2 Z" fill="var(--ico-ink, currentColor)"/>
    <circle cx="24.2" cy="24.2" r="4.4" fill="var(--ico-ink, currentColor)"/>
    <circle cx="25.6" cy="22.8" r="1.45" fill="var(--ico-accent, #C43B3A)"/>
  </svg>`,

  /* 04 上衣：交领右衽汉服短襦剪影 */
  r8_tab_top: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" fill="none">
    <path d="M 17.5,8 L 24,14.6 L 30.5,8 L 41.8,14.2 L 43.2,25.6 L 36.2,26.8 L 34.4,20.2 L 34.4,40.4 L 13.6,40.4 L 13.6,20.2 L 11.8,26.8 L 4.8,25.6 L 6.2,14.2 Z" fill="var(--ico-ink, currentColor)"/>
    <polygon points="24,15.4 30.2,9.4 40.4,15 41.4,24.4 37.2,25.2 33.6,18.4 33.2,39 24,39" fill="var(--ico-fill, rgba(72, 62, 50, 0.16))"/>
    <path d="M 16.8,9.2 L 29.8,26.4 L 27.4,27.8 L 15,11 Z" fill="var(--ico-fill, rgba(72, 62, 50, 0.16))"/>
    <path d="M 29.6,9.4 L 24.2,15.4 L 25.8,17.2 L 31.2,10.8 Z" fill="var(--ico-fill, rgba(72, 62, 50, 0.16))"/>
    <rect x="13.6" y="27.2" width="20.8" height="2.6" fill="var(--ico-fill, rgba(72, 62, 50, 0.16))"/>
    <polygon points="28.6,25.8 31.8,28.5 28.6,31.2 25.4,28.5" fill="var(--ico-accent, #C43B3A)"/>
    <path d="M 28.6,31 L 29.8,36.8 L 27.6,36.2 Z" fill="var(--ico-accent, #C43B3A)"/>
  </svg>`,

  /* 05 裤子：古风阔腿长裤剪影 + 束腰玉扣 */
  r8_tab_pants: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" fill="none">
    <path d="M 12.6,7.4 L 35.4,7.4 L 38.4,40.8 L 26.8,40.8 L 24.8,23.6 L 23.2,23.6 L 21.2,40.8 L 9.6,40.8 Z" fill="var(--ico-ink, currentColor)"/>
    <polygon points="24,12.2 34.4,12.2 37,39.4 28,39.4 25.8,22.2 24,22.2" fill="var(--ico-fill, rgba(72, 62, 50, 0.16))"/>
    <rect x="12.6" y="11.6" width="22.8" height="2.2" fill="var(--ico-fill, rgba(72, 62, 50, 0.16))"/>
    <path d="M 11.2,37.2 L 20.6,37.2 M 27.4,37.2 L 36.8,37.2" stroke="var(--ico-fill, rgba(72, 62, 50, 0.16))" stroke-width="1.6"/>
    <polygon points="24,8.2 26.8,10.8 24,13.4 21.2,10.8" fill="var(--ico-accent, #C43B3A)"/>
  </svg>`,

  /* 06 鞋：翘头云履（古风布鞋/官靴侧面） */
  r8_tab_shoes: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" fill="none">
    <path d="M 9.2,15.6 L 22.8,14.2 L 24.6,23.4 C 27.8,24.4 31.8,24.2 35.2,22.2 C 37.8,20.6 39.2,17.8 40.2,15.2 C 42.4,17.4 43.2,22.4 40.6,27.8 C 38.4,32.4 33.6,35.6 26.2,36 L 8.2,36 L 7.4,31.4 Z" fill="var(--ico-ink, currentColor)"/>
    <path d="M 11,17.2 L 21.4,16.2 L 22.8,24.4 C 18.8,26.6 13.8,28 9.2,29.4 Z" fill="var(--ico-fill, rgba(72, 62, 50, 0.16))"/>
    <path d="M 7.8,33.6 L 26.4,33.6 C 32.8,33.4 37,30.8 39.4,26.4 L 40.4,28.4 C 37.6,33.6 32.8,36.6 26,36.8 L 8.2,36.8 Z" fill="var(--ico-fill, rgba(72, 62, 50, 0.16))"/>
    <path d="M 32.4,27.2 C 34.8,27 36.8,25.6 37.6,23.4 C 36.2,24.6 34.4,25.2 32.2,25 Z" fill="var(--ico-accent, #C43B3A)"/>
    <circle cx="38.2" cy="21.4" r="1.5" fill="var(--ico-accent, #C43B3A)"/>
  </svg>`,

  /* 07 配饰：如意云头环佩玉玦与流苏 */
  r8_tab_acc: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" fill="none">
    <path d="M 24,5.4 L 28.4,9.2 L 25.8,11.8 L 22.2,11.8 L 19.6,9.2 Z" fill="var(--ico-ink, currentColor)"/>
    <path d="M 24,11.6 C 31.2,11.6 36.2,16.4 36.2,23.2 C 36.2,30 31.2,34.8 24,34.8 C 16.8,34.8 11.8,30 11.8,23.2 C 11.8,16.4 16.8,11.6 24,11.6 Z M 24,17.2 L 18.4,23.2 L 24,29.2 L 29.6,23.2 Z" fill="var(--ico-ink, currentColor)" fill-rule="evenodd"/>
    <path d="M 24,12.8 C 30.2,12.8 34.8,17.2 34.8,23.2 C 34.8,29.2 30.2,33.6 24,33.6 L 24,29.2 L 29.6,23.2 L 24,17.2 Z" fill="var(--ico-fill, rgba(72, 62, 50, 0.16))"/>
    <circle cx="24" cy="36.2" r="2.3" fill="var(--ico-accent, #C43B3A)"/>
    <path d="M 22.4,38.4 L 19.8,43.2 L 22.6,42.4 L 24,44 L 25.4,42.4 L 28.2,43.2 L 25.6,38.4 Z" fill="var(--ico-ink, currentColor)"/>
  </svg>`,

  /* 08 颜色：抄手端砚与朱砂色滴 */
  r8_tab_color: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" fill="none">
    <path d="M 13.4,10.6 C 17.6,8.4 30.4,8.4 34.6,10.6 L 39.2,36.8 C 39.6,39.2 37.8,41.2 35.4,41.2 L 12.6,41.2 C 10.2,41.2 8.4,39.2 8.8,36.8 Z" fill="var(--ico-ink, currentColor)"/>
    <path d="M 15.8,14.2 C 19.2,12.8 28.8,12.8 32.2,14.2 L 34.8,33.2 C 31.2,34.4 16.8,34.4 13.2,33.2 Z" fill="var(--ico-fill, rgba(72, 62, 50, 0.16))"/>
    <path d="M 16.8,16.8 C 20.6,15.4 27.4,15.4 31.2,16.8 C 30.4,20.8 27.8,22.8 24,22.8 C 20.2,22.8 17.6,20.8 16.8,16.8 Z" fill="var(--ico-ink, currentColor)" opacity="0.72"/>
    <path d="M 33.4,19.4 C 35.4,22.6 37.4,25.2 37.4,27.8 C 37.4,30.2 35.6,32 33.4,32 C 31.2,32 29.4,30.2 29.4,27.8 C 29.4,25.2 31.4,22.6 33.4,19.4 Z" fill="var(--ico-accent, #C43B3A)"/>
    <path d="M 11.4,37.8 L 36.6,37.8" stroke="var(--ico-fill, rgba(72, 62, 50, 0.16))" stroke-width="1.6"/>
  </svg>`,

  /* 09 撤销：祥云回旋左箭头（笔触粗细渐变） */
  r8_tool_undo: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" fill="none">
    <path d="M 19.6,11.2 L 7.8,20.4 L 19.2,29.2 L 17.6,22.8 C 25.8,21.8 32.2,24.4 33.8,29.6 C 35,33.4 32.2,36.8 28.4,36.6 C 25.4,36.4 23.8,34.4 24.4,32.2 C 24.8,30.8 26.2,30.2 27.4,30.8 C 26.8,28.8 24.2,28.2 22.2,29.8 C 19.8,31.8 20.2,36 23.2,38.4 C 27.4,41.6 34.4,40.4 37.8,35.6 C 41.6,30.2 39.8,22.2 33.4,18.2 C 29,15.4 23.2,14.8 17.8,16.2 Z" fill="var(--ico-ink, currentColor)"/>
    <circle cx="26.2" cy="33.4" r="1.6" fill="var(--ico-accent, #C43B3A)"/>
  </svg>`,

  /* 10 重做：祥云回旋右箭头（对称手工平衡） */
  r8_tool_redo: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" fill="none">
    <path d="M 28.4,11.2 L 40.2,20.4 L 28.8,29.2 L 30.4,22.8 C 22.2,21.8 15.8,24.4 14.2,29.6 C 13,33.4 15.8,36.8 19.6,36.6 C 22.6,36.4 24.2,34.4 23.6,32.2 C 23.2,30.8 21.8,30.2 20.6,30.8 C 21.2,28.8 23.8,28.2 25.8,29.8 C 28.2,31.8 27.8,36 24.8,38.4 C 20.6,41.6 13.6,40.4 10.2,35.6 C 6.4,30.2 8.2,22.2 14.6,18.2 C 19,15.4 24.8,14.8 30.2,16.2 Z" fill="var(--ico-ink, currentColor)"/>
    <circle cx="21.8" cy="33.4" r="1.6" fill="var(--ico-accent, #C43B3A)"/>
  </svg>`,

  /* 11 随机：古铜方孔钱（四方刻点寓意随机卜卦） */
  r8_tool_dice: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" fill="none">
    <path d="M 24,5.8 C 34.2,5.8 42.2,13.8 42.2,24 C 42.2,34.2 34.2,42.2 24,42.2 C 13.8,42.2 5.8,34.2 5.8,24 C 5.8,13.8 13.8,5.8 24,5.8 Z M 18.2,18.2 L 18.2,29.8 L 29.8,29.8 L 29.8,18.2 Z" fill="var(--ico-ink, currentColor)" fill-rule="evenodd"/>
    <path d="M 24,9.6 C 32,9.6 38.4,16 38.4,24 C 38.4,32 32,38.4 24,38.4 C 16,38.4 9.6,32 9.6,24 C 9.6,16 16,9.6 24,9.6 Z M 16.4,16.4 L 16.4,31.6 L 31.6,31.6 L 31.6,16.4 Z" fill="var(--ico-fill, rgba(72, 62, 50, 0.16))" fill-rule="evenodd"/>
    <rect x="22.8" y="10.4" width="2.4" height="4.2" fill="var(--ico-ink, currentColor)"/>
    <rect x="22.8" y="33.4" width="2.4" height="4.2" fill="var(--ico-ink, currentColor)"/>
    <rect x="10.4" y="22.8" width="4.2" height="2.4" fill="var(--ico-ink, currentColor)"/>
    <rect x="33.4" y="22.8" width="4.2" height="2.4" fill="var(--ico-ink, currentColor)"/>
    <polygon points="24,20.8 27.2,24 24,27.2 20.8,24" fill="var(--ico-accent, #C43B3A)"/>
  </svg>`,

  /* 12 保存：古风篆印（印钮 + 切角朱文框） */
  r8_tool_save: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" fill="none">
    <path d="M 19.6,13.4 C 19.6,8.4 28.4,8.4 28.4,13.4 L 31.2,16.6 L 16.8,16.6 Z" fill="var(--ico-ink, currentColor)"/>
    <path d="M 11.4,16.6 L 36.6,16.6 L 38.8,18.8 L 38.8,39.4 L 36.6,41.6 L 11.4,41.6 L 9.2,39.4 L 9.2,18.8 Z M 12.6,20.2 L 12.6,38.2 L 35.4,38.2 L 35.4,20.2 Z" fill="var(--ico-ink, currentColor)" fill-rule="evenodd"/>
    <rect x="13.6" y="21.2" width="20.8" height="16" fill="var(--ico-fill, rgba(72, 62, 50, 0.16))"/>
    <path d="M 16.4,24.4 L 31.6,24.4 L 31.6,26.8 L 25.2,26.8 L 25.2,34.8 L 22.8,34.8 L 22.8,26.8 L 16.4,26.8 Z" fill="var(--ico-ink, currentColor)"/>
    <path d="M 16.8,31.2 L 20.4,31.2 L 20.4,35.2 L 16.8,35.2 Z" fill="var(--ico-accent, #C43B3A)"/>
    <rect x="27.6" y="29.6" width="3.8" height="5.2" fill="var(--ico-ink, currentColor)"/>
  </svg>`,

  /* 13 截图：八角借景花窗入画框 */
  r8_tool_camera: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" fill="none">
    <path d="M 15.2,7.6 L 32.8,7.6 L 40.4,15.2 L 40.4,32.8 L 32.8,40.4 L 15.2,40.4 L 7.6,32.8 L 7.6,15.2 Z M 16.8,11.2 L 11.2,16.8 L 11.2,31.2 L 16.8,36.8 L 31.2,36.8 L 36.8,31.2 L 36.8,16.8 L 31.2,11.2 Z" fill="var(--ico-ink, currentColor)" fill-rule="evenodd"/>
    <polygon points="17.2,12.2 30.8,12.2 35.8,17.2 35.8,30.8 30.8,35.8 17.2,35.8 12.2,30.8 12.2,17.2" fill="var(--ico-fill, rgba(72, 62, 50, 0.16))"/>
    <path d="M 13,31 L 20.6,21.6 L 26.2,27.8 L 30.4,23.6 L 35.2,31 L 30.8,35.4 L 17.2,35.4 Z" fill="var(--ico-ink, currentColor)"/>
    <circle cx="29.8" cy="18.4" r="2.6" fill="var(--ico-accent, #C43B3A)"/>
  </svg>`,

  /* 14 正面视角：正面切面小人 + 底座线 */
  r8_view_front: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" fill="none">
    <path d="M 24,7.4 L 31.2,10.8 L 32,22.2 L 28,25.8 L 35.6,29.2 L 37.2,36.6 L 10.8,36.6 L 12.4,29.2 L 20,25.8 L 16,22.2 L 16.8,10.8 Z" fill="var(--ico-ink, currentColor)"/>
    <polygon points="24,8.8 30,11.6 30.8,21.6 27,24.8 24,24.8" fill="var(--ico-fill, rgba(72, 62, 50, 0.16))"/>
    <circle cx="20.6" cy="16.2" r="1.9" fill="var(--ico-accent, #C43B3A)"/>
    <circle cx="27.4" cy="16.2" r="1.9" fill="var(--ico-accent, #C43B3A)"/>
    <path d="M 10,40.6 L 38,40.6 L 35.6,42.8 L 12.4,42.8 Z" fill="var(--ico-ink, currentColor)" opacity="0.65"/>
  </svg>`,

  /* 15 侧面视角：右向侧面切面小人 + 底座线 */
  r8_view_side: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" fill="none">
    <path d="M 21.8,7.4 L 29.8,10.2 L 32.6,17.2 L 30.8,18.8 L 31.6,22.8 L 27.6,25.6 L 33.4,29.4 L 34.4,36.6 L 14.6,36.6 L 15.8,28.8 L 19.6,25.4 L 16.2,21.8 L 16.4,11.6 Z" fill="var(--ico-ink, currentColor)"/>
    <polygon points="17.6,12.4 22.8,9 23.6,24.8 18,21.4" fill="var(--ico-fill, rgba(72, 62, 50, 0.16))"/>
    <circle cx="27.6" cy="15.8" r="1.9" fill="var(--ico-accent, #C43B3A)"/>
    <path d="M 11.4,40.6 L 36.6,40.6 L 34.4,42.8 L 13.6,42.8 Z" fill="var(--ico-ink, currentColor)" opacity="0.65"/>
  </svg>`,

  /* 16 背面视角：背面切面小人（无眼、背脊切线） + 底座线 */
  r8_view_back: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" fill="none">
    <path d="M 24,7.4 L 31.2,10.8 L 32,22.2 L 28,25.8 L 35.6,29.2 L 37.2,36.6 L 10.8,36.6 L 12.4,29.2 L 20,25.8 L 16,22.2 L 16.8,10.8 Z" fill="var(--ico-ink, currentColor)"/>
    <polygon points="24,8.8 30,11.6 30.8,21.6 27,24.8 24,24.8" fill="var(--ico-fill, rgba(72, 62, 50, 0.16))"/>
    <polygon points="24,27 34.2,30.2 35.6,35.4 24,35.4" fill="var(--ico-fill, rgba(72, 62, 50, 0.16))"/>
    <path d="M 24,10.2 L 24,34.4" stroke="var(--ico-fill, rgba(72, 62, 50, 0.16))" stroke-width="1.6"/>
    <polygon points="24,24.8 26.2,26.8 24,28.8 21.8,26.8" fill="var(--ico-accent, #C43B3A)"/>
    <path d="M 10,40.6 L 38,40.6 L 35.6,42.8 L 12.4,42.8 Z" fill="var(--ico-ink, currentColor)" opacity="0.65"/>
  </svg>`,

  /* 17 拖动旋转：双云纹笔触环旋 */
  r8_ui_rotate: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" fill="none">
    <path d="M 8.6,21.6 C 10.2,13.6 18.2,9.2 27.6,10.4 C 31.6,11 35,12.8 37.4,15.2 L 39.6,11.2 L 41.2,20.4 L 32,19.4 L 34.8,17.2 C 32.4,15.2 29.2,13.8 25.4,13.4 C 18.2,12.8 12.2,16.4 10.6,22.2 Z" fill="var(--ico-ink, currentColor)"/>
    <path d="M 39.4,26.4 C 37.8,34.4 29.8,38.8 20.4,37.6 C 16.4,37 13,35.2 10.6,32.8 L 8.4,36.8 L 6.8,27.6 L 16,28.6 L 13.2,30.8 C 15.6,32.8 18.8,34.2 22.6,34.6 C 29.8,35.2 35.8,31.6 37.4,25.8 Z" fill="var(--ico-ink, currentColor)"/>
    <polygon points="24,19.8 28.2,24 24,28.2 19.8,24" fill="var(--ico-accent, #C43B3A)"/>
  </svg>`
});
