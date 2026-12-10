/* ==========================================================================
   沙河造人台 v13 r8b — 手工古风图标覆盖补丁（在 shahe_v13_icons_r8.js 之后加载）
   重绘 5 个易混淆人像类图标，使轮廓与意象一眼区分：
   - r8_tab_body   ：完整站立棱角人物全身剪影 + 四角印章折框
   - r8_tab_head   ：回纹窗格方框内的棱角头颈（无肩膀）+ 古风玉冠斜簪
   - r8_view_front ：正对人物剪影 + 两侧对称祥云纹
   - r8_view_side  ：清晰朝右的侧身轮廓（突出鼻尖/额棱、单眼、侧胸）
   - r8_view_back  ：背向后脑勺 + 高束发髻 + 垂下双丝发带（无眼）
   颜色严格遵循 var(--ico-ink, currentColor)、var(--ico-fill)、var(--ico-accent)
   ========================================================================== */

Object.assign(window.SHAHE_ICONS = window.SHAHE_ICONS || {}, {
  /* 01 身体：完整站立棱角人物全身剪影 + 四角印章框 */
  r8_tab_body: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" fill="none">
    <!-- 四角印章折框（粗细有致的木刻边角） -->
    <path d="M 5,13.5 L 5,5 L 13.5,5 L 13.5,7.6 L 7.6,7.6 L 7.6,13.5 Z" fill="var(--ico-ink, currentColor)" opacity="0.62"/>
    <path d="M 43,13.5 L 43,5 L 34.5,5 L 34.5,7.6 L 40.4,7.6 L 40.4,13.5 Z" fill="var(--ico-ink, currentColor)" opacity="0.62"/>
    <path d="M 5,34.5 L 5,43 L 13.5,43 L 13.5,40.4 L 7.6,40.4 L 7.6,34.5 Z" fill="var(--ico-ink, currentColor)" opacity="0.62"/>
    <path d="M 43,34.5 L 43,43 L 34.5,43 L 34.5,40.4 L 40.4,40.4 L 40.4,34.5 Z" fill="var(--ico-ink, currentColor)" opacity="0.62"/>
    <!-- 完整站立棱角小人全身剪影（头+肩+双臂+双长腿） -->
    <path d="M 24,6.4 L 28.4,8.6 L 28.8,15.6 L 26.6,17.4 L 34.2,19.4 L 36.2,29.2 L 32.8,29.8 L 31.2,23.2 L 29.8,23.8 L 30.2,30.2 L 29.2,41.2 L 25.4,41.2 L 24.8,31.6 L 23.2,31.6 L 22.6,41.2 L 18.8,41.2 L 17.8,30.2 L 18.2,23.8 L 16.8,23.2 L 15.2,29.8 L 11.8,29.2 L 13.8,19.4 L 21.4,17.4 L 19.2,15.6 L 19.6,8.6 Z" fill="var(--ico-ink, currentColor)"/>
    <!-- 右半切面平涂分面 -->
    <polygon points="24,7.4 27.6,9.2 27.9,15.2 26,16.8 24,16.8" fill="var(--ico-fill, rgba(72, 62, 50, 0.16))"/>
    <polygon points="24,18.2 33,20.2 34.8,28.4 33.4,28.6 31.6,22 29,22.8 29.2,29.8 24,29.8" fill="var(--ico-fill, rgba(72, 62, 50, 0.16))"/>
    <!-- 双眼与腰间印记 -->
    <circle cx="22" cy="11.6" r="1.25" fill="var(--ico-accent, #C43B3A)"/>
    <circle cx="26" cy="11.6" r="1.25" fill="var(--ico-accent, #C43B3A)"/>
    <rect x="19.6" y="28.2" width="8.8" height="1.7" fill="var(--ico-fill, rgba(72, 62, 50, 0.16))"/>
  </svg>`,

  /* 02 头部：回纹窗格方框里的棱角头颈（无肩膀）+ 古风玉冠发簪 */
  r8_tab_head: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" fill="none">
    <!-- 外围古风回纹切角窗框 -->
    <path d="M 10,6 L 38,6 L 42,10 L 42,38 L 38,42 L 10,42 L 6,38 L 6,10 Z M 11.4,8.8 L 8.8,11.4 L 8.8,36.6 L 11.4,39.2 L 36.6,39.2 L 39.2,36.6 L 39.2,11.4 L 36.6,8.8 Z" fill="var(--ico-ink, currentColor)" fill-rule="evenodd"/>
    <!-- 窗框四角回纹刻线 -->
    <path d="M 11,14 L 11,11 L 14,11 M 37,14 L 37,11 L 34,11 M 11,34 L 11,37 L 14,37 M 37,34 L 37,37 L 34,37" stroke="var(--ico-ink, currentColor)" stroke-width="1.35" stroke-linecap="square" opacity="0.58"/>
    <!-- 古风斜插发簪（笔触尖细）+ 簪头玉珠 -->
    <path d="M 13.4,17.4 L 33.8,11.6 L 34.4,13.8 L 14.2,19 Z" fill="var(--ico-ink, currentColor)"/>
    <circle cx="35.6" cy="12.2" r="2.4" fill="var(--ico-accent, #C43B3A)"/>
    <!-- 小玉冠/发髻 -->
    <path d="M 20.6,14.8 L 22.2,10.6 L 25.8,10.6 L 27.4,14.8 Z" fill="var(--ico-ink, currentColor)"/>
    <!-- 纯棱角头部加细颈（绝不带肩膀） -->
    <path d="M 24,13.6 L 31.6,17.2 L 32.4,28.8 L 27.6,33 L 27.2,38.4 L 20.8,38.4 L 20.4,33 L 15.6,28.8 L 16.4,17.2 Z" fill="var(--ico-ink, currentColor)"/>
    <polygon points="24,14.8 30.4,18 31.2,28.2 26.8,32 24,32" fill="var(--ico-fill, rgba(72, 62, 50, 0.16))"/>
    <!-- 标志性切面小人双眼 -->
    <ellipse cx="20.6" cy="23.2" rx="2.1" ry="2.5" fill="var(--ico-accent, #C43B3A)"/>
    <ellipse cx="27.4" cy="23.2" rx="2.1" ry="2.5" fill="var(--ico-accent, #C43B3A)"/>
    <circle cx="21" cy="22.8" r="0.8" fill="var(--ico-ink, currentColor)"/>
    <circle cx="27.8" cy="22.8" r="0.8" fill="var(--ico-ink, currentColor)"/>
  </svg>`,

  /* 14 正面视角：正对小人 + 两侧对称祥云纹 */
  r8_view_front: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" fill="none">
    <!-- 左侧对称祥云纹（粗细笔触） -->
    <path d="M 14.8,20.2 C 11.4,18.4 7.4,19.4 6.2,22.4 C 5.2,24.8 6.8,27.6 9.6,27.8 C 11.6,28 12.8,26.6 12.2,25 C 11.8,24 10.6,23.8 9.8,24.4 C 10.4,23.2 9.4,21.8 8.2,22.4 C 7.2,23 7.4,24.6 8.8,25.2 C 6.6,25.4 4.8,23.2 5.4,20.6 C 6.2,17.2 10.8,15.8 14.8,18.2 Z" fill="var(--ico-ink, currentColor)" opacity="0.82"/>
    <path d="M 12.6,31.2 C 9.4,30.6 6.8,32.2 6.4,34.4 C 8.4,33.6 10.8,33.4 13,33.6 Z" fill="var(--ico-ink, currentColor)" opacity="0.65"/>
    <!-- 右侧对称祥云纹 -->
    <path d="M 33.2,20.2 C 36.6,18.4 40.6,19.4 41.8,22.4 C 42.8,24.8 41.2,27.6 38.4,27.8 C 36.4,28 35.2,26.6 35.8,25 C 36.2,24 37.4,23.8 38.2,24.4 C 37.6,23.2 38.6,21.8 39.8,22.4 C 40.8,23 40.6,24.6 39.2,25.2 C 41.4,25.4 43.2,23.2 42.6,20.6 C 41.8,17.2 37.2,15.8 33.2,18.2 Z" fill="var(--ico-ink, currentColor)" opacity="0.82"/>
    <path d="M 35.4,31.2 C 38.6,30.6 41.2,32.2 41.6,34.4 C 39.6,33.6 37.2,33.4 35,33.6 Z" fill="var(--ico-ink, currentColor)" opacity="0.65"/>
    <!-- 中央正对棱角小人 -->
    <path d="M 24,7.8 L 29.8,10.6 L 30.4,22.4 L 27.2,25.4 L 33.2,28.2 L 34.4,38.4 L 13.6,38.4 L 14.8,28.2 L 20.8,25.4 L 17.6,22.4 L 18.2,10.6 Z" fill="var(--ico-ink, currentColor)"/>
    <polygon points="24,9.2 28.8,11.6 29.2,21.8 26.4,24.4 24,24.4" fill="var(--ico-fill, rgba(72, 62, 50, 0.16))"/>
    <circle cx="21.2" cy="16.2" r="1.8" fill="var(--ico-accent, #C43B3A)"/>
    <circle cx="26.8" cy="16.2" r="1.8" fill="var(--ico-accent, #C43B3A)"/>
    <path d="M 12.6,41.2 L 35.4,41.2" stroke="var(--ico-ink, currentColor)" stroke-width="2" stroke-linecap="round" opacity="0.55"/>
  </svg>`,

  /* 15 侧面视角：明显朝右的侧身剪影（鼻尖额棱朝右、侧面单眼、侧胸背） */
  r8_view_side: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" fill="none">
    <!-- 明显朝右的侧面头颈肩剪影（前额→突出鼻尖→收进下巴→挺胸→直背） -->
    <path d="M 22.4,7.4 L 30.6,9.8 L 32.8,16.2 L 37.6,19.8 L 33.2,21.8 L 33.4,24.8 L 28.4,26.2 L 29,28.4 L 34.8,31.6 L 33.8,38.6 L 13.2,38.6 L 13.6,30.2 L 18.2,26.8 L 14.2,22.6 L 13.8,13.6 L 17.2,8.8 Z" fill="var(--ico-ink, currentColor)"/>
    <!-- 左侧后脑与背脊切面暗部 -->
    <polygon points="18.2,9.8 23.2,8.8 23.8,26 15.6,22.2 15.2,14.2" fill="var(--ico-fill, rgba(72, 62, 50, 0.16))"/>
    <polygon points="15,31 23.6,29 22.8,37.4 14.6,37.4" fill="var(--ico-fill, rgba(72, 62, 50, 0.16))"/>
    <!-- 靠右的侧面单眼 -->
    <circle cx="29.4" cy="15.8" r="2.0" fill="var(--ico-accent, #C43B3A)"/>
    <!-- 右侧朝向风纹/指向小折笔 -->
    <path d="M 38.8,15.6 L 42.4,19.6 L 38.8,23.6 L 37.6,22.2 L 39.8,19.6 L 37.6,17 Z" fill="var(--ico-ink, currentColor)" opacity="0.62"/>
    <path d="M 11.4,41.4 L 36.2,41.4" stroke="var(--ico-ink, currentColor)" stroke-width="2" stroke-linecap="round" opacity="0.55"/>
  </svg>`,

  /* 16 背面视角：后脑勺 + 高束发髻 + 垂下飘逸发带（完全无眼） */
  r8_view_back: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" fill="none">
    <!-- 高束发髻 -->
    <path d="M 24,5.2 C 27.6,5.2 29.8,7.4 29.4,10.8 L 18.6,10.8 C 18.2,7.4 20.4,5.2 24,5.2 Z" fill="var(--ico-ink, currentColor)"/>
    <!-- 束发朱砂/金玉发环 -->
    <rect x="18.6" y="10.2" width="10.8" height="2.6" rx="1.2" fill="var(--ico-accent, #C43B3A)"/>
    <!-- 背向后脑勺与双肩剪影（完全无眼） -->
    <path d="M 24,12.8 L 31.2,15.4 L 31.6,25.2 L 28,27.8 L 35.6,30.8 L 36.8,38.6 L 11.2,38.6 L 12.4,30.8 L 20,27.8 L 16.4,25.2 L 16.8,15.4 Z" fill="var(--ico-ink, currentColor)"/>
    <!-- 背面切面脊线与平涂阴影 -->
    <polygon points="24,14 30,16.2 30.4,24.6 27,27 24,27" fill="var(--ico-fill, rgba(72, 62, 50, 0.16))"/>
    <polygon points="24,29 34.4,31.8 35.4,37.4 24,37.4" fill="var(--ico-fill, rgba(72, 62, 50, 0.16))"/>
    <!-- 垂下飘逸双丝发带（自发环向右下轻拂，粗细笔触极具古风辨识度） -->
    <path d="M 27.6,12.6 C 32.8,16.4 35.2,23.2 33.4,30.8 C 32.4,34.4 30.2,36.6 28.4,37.6 C 31.6,34.8 33,29.4 32.4,24.2 C 31.8,19.4 29.6,15.4 26.2,13.2 Z" fill="var(--ico-accent, #C43B3A)"/>
    <path d="M 25.4,13.2 C 28.6,18.2 29.4,24.4 26.8,31.4 C 28,25.8 27.2,19.4 24.4,13.8 Z" fill="var(--ico-accent, #C43B3A)" opacity="0.84"/>
    <path d="M 11.6,41.4 L 36.4,41.4" stroke="var(--ico-ink, currentColor)" stroke-width="2" stroke-linecap="round" opacity="0.55"/>
  </svg>`
});
