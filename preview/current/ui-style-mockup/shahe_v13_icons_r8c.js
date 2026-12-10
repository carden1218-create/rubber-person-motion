/* ==========================================================================
   沙河造人台 v13 r8c — 手工古风图标精修覆盖（在 icons_r8.js、icons_r8b.js 之后加载）
   1) 全部人物图标统一为沙河光头棱面卵形头（无头发/发髻/发簪/发带、无嘴、切面分面）
   2) 上衣/裤子/鞋统一配古风切角窗格印框，改交领广袖汉服、回纹裤脚阔腿裤、翘头云履布鞋
   3) 颜色图标重绘为端砚斜置毛笔与朱砂笔锋（一眼辨识调色/笔砚）
   4) 正/侧/背视角图标强化 18–24px 下的轮廓与切面辨识度
   颜色严格遵循 var(--ico-ink, currentColor)、var(--ico-fill)、var(--ico-accent)
   ========================================================================== */

Object.assign(window.SHAHE_ICONS = window.SHAHE_ICONS || {}, {
  /* 01 身体：光头棱面小人全身站立剪影 + 四角木刻印章框 */
  r8_tab_body: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" fill="none">
    <!-- 四角木刻印章折框 -->
    <path d="M 4.5,13.5 L 4.5,4.5 L 13.5,4.5 L 13.5,7.3 L 7.3,7.3 L 7.3,13.5 Z" fill="var(--ico-ink, currentColor)" opacity="0.68"/>
    <path d="M 43.5,13.5 L 43.5,4.5 L 34.5,4.5 L 34.5,7.3 L 40.7,7.3 L 40.7,13.5 Z" fill="var(--ico-ink, currentColor)" opacity="0.68"/>
    <path d="M 4.5,34.5 L 4.5,43.5 L 13.5,43.5 L 13.5,40.7 L 7.3,40.7 L 7.3,34.5 Z" fill="var(--ico-ink, currentColor)" opacity="0.68"/>
    <path d="M 43.5,34.5 L 43.5,43.5 L 34.5,43.5 L 34.5,40.7 L 40.7,40.7 L 40.7,34.5 Z" fill="var(--ico-ink, currentColor)" opacity="0.68"/>
    <!-- 左半受光面（实墨） -->
    <path d="M 23.6,6 L 19.4,8.2 L 18.8,15.6 L 21.2,17.6 L 13.6,19.6 L 11.4,29.6 L 14.8,30.2 L 16.4,23.6 L 17.8,24.2 L 17.4,30.4 L 18.4,41.6 L 22.4,41.6 L 23.2,31.8 L 23.6,31.8 Z" fill="var(--ico-ink, currentColor)"/>
    <!-- 右半切面背光面（低不透明度形成清晰棱面分界） -->
    <path d="M 24.4,6 L 28.6,8.2 L 29.2,15.6 L 26.8,17.6 L 34.4,19.6 L 36.6,29.6 L 33.2,30.2 L 31.6,23.6 L 30.2,24.2 L 30.6,30.4 L 29.6,41.6 L 25.6,41.6 L 24.8,31.8 L 24.4,31.8 Z" fill="var(--ico-ink, currentColor)" opacity="0.72"/>
    <!-- 光头棱面小人标志双眼（无嘴无发） -->
    <circle cx="21.6" cy="11.6" r="1.4" fill="var(--ico-accent, #C43B3A)"/>
    <circle cx="26.4" cy="11.6" r="1.4" fill="var(--ico-accent, #C43B3A)"/>
  </svg>`,

  /* 02 头部：回纹切角窗格方框里的光头棱面卵形头与细颈（无发无冠无肩） */
  r8_tab_head: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" fill="none">
    <!-- 古风切角窗格框 -->
    <path d="M 10.5,5.5 L 37.5,5.5 L 42.5,10.5 L 42.5,37.5 L 37.5,42.5 L 10.5,42.5 L 5.5,37.5 L 5.5,10.5 Z M 11.8,8.5 L 8.5,11.8 L 8.5,36.2 L 11.8,39.5 L 36.2,39.5 L 39.5,36.2 L 39.5,11.8 L 36.2,8.5 Z" fill="var(--ico-ink, currentColor)" fill-rule="evenodd"/>
    <polygon points="12.2,9.2 35.8,9.2 38.8,12.2 38.8,35.8 35.8,38.8 12.2,38.8 9.2,35.8 9.2,12.2" fill="var(--ico-fill, rgba(72, 62, 50, 0.16))"/>
    <!-- 窗框四角回纹刻线 -->
    <path d="M 11.2,14.4 L 11.2,11.2 L 14.4,11.2 M 36.8,14.4 L 36.8,11.2 L 33.6,11.2 M 11.2,33.6 L 11.2,36.8 L 14.4,36.8 M 36.8,33.6 L 36.8,36.8 L 33.6,36.8" stroke="var(--ico-ink, currentColor)" stroke-width="1.3" stroke-linecap="square" opacity="0.56"/>
    <!-- 光头卵形棱面头 + 细颈（左实右切面，绝不带肩膀与发饰） -->
    <path d="M 23.5,11.6 L 18.2,14.4 L 16.4,21.2 L 17.4,28.8 L 20.6,32.2 L 20.6,38.6 L 23.5,38.6 Z" fill="var(--ico-ink, currentColor)"/>
    <path d="M 24.5,11.6 L 29.8,14.4 L 31.6,21.2 L 30.6,28.8 L 27.4,32.2 L 27.4,38.6 L 24.5,38.6 Z" fill="var(--ico-ink, currentColor)" opacity="0.72"/>
    <!-- 标志性高位圆眼（无嘴） -->
    <circle cx="20.4" cy="20.8" r="2.3" fill="var(--ico-accent, #C43B3A)"/>
    <circle cx="27.6" cy="20.8" r="2.3" fill="var(--ico-accent, #C43B3A)"/>
    <circle cx="20.8" cy="20.3" r="0.85" fill="var(--ico-ink, currentColor)"/>
    <circle cx="28.0" cy="20.3" r="0.85" fill="var(--ico-ink, currentColor)"/>
  </svg>`,

  /* 04 上衣：切角窗格印框里的古风交领右衽广袖汉服 */
  r8_tab_top: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" fill="none">
    <!-- 统一古风切角印框 -->
    <path d="M 10.5,5.5 L 37.5,5.5 L 42.5,10.5 L 42.5,37.5 L 37.5,42.5 L 10.5,42.5 L 5.5,37.5 L 5.5,10.5 Z M 11.8,8.5 L 8.5,11.8 L 8.5,36.2 L 11.8,39.5 L 36.2,39.5 L 39.5,36.2 L 39.5,11.8 L 36.2,8.5 Z" fill="var(--ico-ink, currentColor)" fill-rule="evenodd"/>
    <polygon points="12.2,9.2 35.8,9.2 38.8,12.2 38.8,35.8 35.8,38.8 12.2,38.8 9.2,35.8 9.2,12.2" fill="var(--ico-fill, rgba(72, 62, 50, 0.16))"/>
    <!-- 左广袖与左前襟（左压右交领，真实留白斜领缝） -->
    <path d="M 18.8,12 L 10.8,16.8 L 10.2,29.4 L 15.8,29.4 L 16.4,22.8 L 16.4,28 L 28.6,28 L 18.8,12 Z" fill="var(--ico-ink, currentColor)"/>
    <!-- 右广袖与右衽斜襟（与左襟之间留出清晰交领 V 缝） -->
    <path d="M 29.2,12 L 37.2,16.8 L 37.8,29.4 L 32.2,29.4 L 31.6,22.8 L 31.6,26.8 L 22.4,12.4 L 24,14.8 L 27.6,12 Z" fill="var(--ico-ink, currentColor)" opacity="0.78"/>
    <!-- 下摆（腰带留白隔开） -->
    <path d="M 16.4,30.2 L 31.6,30.2 L 32.8,36.4 L 15.2,36.4 Z" fill="var(--ico-ink, currentColor)"/>
    <!-- 交领腰间朱砂玉结与垂带 -->
    <polygon points="28.4,27.2 31.2,29.2 28.4,31.2 25.6,29.2" fill="var(--ico-accent, #C43B3A)"/>
    <path d="M 28.4,31 L 29.8,35.8 L 27.4,35.4 Z" fill="var(--ico-accent, #C43B3A)"/>
  </svg>`,

  /* 05 裤子：切角窗格印框里的古风阔腿长裤 + 回纹裤脚与系带 */
  r8_tab_pants: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" fill="none">
    <!-- 统一古风切角印框 -->
    <path d="M 10.5,5.5 L 37.5,5.5 L 42.5,10.5 L 42.5,37.5 L 37.5,42.5 L 10.5,42.5 L 5.5,37.5 L 5.5,10.5 Z M 11.8,8.5 L 8.5,11.8 L 8.5,36.2 L 11.8,39.5 L 36.2,39.5 L 39.5,36.2 L 39.5,11.8 L 36.2,8.5 Z" fill="var(--ico-ink, currentColor)" fill-rule="evenodd"/>
    <polygon points="12.2,9.2 35.8,9.2 38.8,12.2 38.8,35.8 35.8,38.8 12.2,38.8 9.2,35.8 9.2,12.2" fill="var(--ico-fill, rgba(72, 62, 50, 0.16))"/>
    <!-- 高腰束带头 -->
    <rect x="15.2" y="11.4" width="17.6" height="3.2" fill="var(--ico-ink, currentColor)"/>
    <!-- 左阔腿裤管（真实留白切出裤脚回纹边） -->
    <path d="M 15.2,16.2 L 23.4,16.2 L 22.8,32.6 L 13,32.6 Z" fill="var(--ico-ink, currentColor)"/>
    <path d="M 12.8,34.4 L 22.8,34.4 L 22.6,36.8 L 12.4,36.8 Z" fill="var(--ico-ink, currentColor)"/>
    <!-- 右阔腿裤管（微淡切面层次 + 裤脚回纹边） -->
    <path d="M 24.6,16.2 L 32.8,16.2 L 35,32.6 L 25.2,32.6 Z" fill="var(--ico-ink, currentColor)" opacity="0.76"/>
    <path d="M 25.2,34.4 L 35.2,34.4 L 35.6,36.8 L 25.4,36.8 Z" fill="var(--ico-ink, currentColor)" opacity="0.76"/>
    <!-- 垂下古风腰间系带与结 -->
    <polygon points="24,11.4 26.4,13.6 24,15.8 21.6,13.6" fill="var(--ico-accent, #C43B3A)"/>
    <path d="M 24.2,15.4 L 26.2,22.2 L 24.2,21.6 L 22.8,15.6 Z" fill="var(--ico-accent, #C43B3A)"/>
  </svg>`,

  /* 06 鞋：切角窗格印框里的古风翘头云履（低帮布鞋 + 留白千层底） */
  r8_tab_shoes: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" fill="none">
    <!-- 统一古风切角印框 -->
    <path d="M 10.5,5.5 L 37.5,5.5 L 42.5,10.5 L 42.5,37.5 L 37.5,42.5 L 10.5,42.5 L 5.5,37.5 L 5.5,10.5 Z M 11.8,8.5 L 8.5,11.8 L 8.5,36.2 L 11.8,39.5 L 36.2,39.5 L 39.5,36.2 L 39.5,11.8 L 36.2,8.5 Z" fill="var(--ico-ink, currentColor)" fill-rule="evenodd"/>
    <polygon points="12.2,9.2 35.8,9.2 38.8,12.2 38.8,35.8 35.8,38.8 12.2,38.8 9.2,35.8 9.2,12.2" fill="var(--ico-fill, rgba(72, 62, 50, 0.16))"/>
    <!-- 低帮翘头云履鞋身（明显向上弯卷的如意云头鞋尖，非高筒西式靴） -->
    <path d="M 12.2,19.4 C 15.8,20.8 18.8,24.2 22.8,24.4 C 27.6,24.6 31.6,22.6 34.4,17.2 C 36.4,18.8 37.4,22.8 35.2,26.8 C 33,30.6 28.6,32 22.4,32 L 11.8,32 L 11.4,23.6 Z" fill="var(--ico-ink, currentColor)"/>
    <!-- 清晰留白隔开的千层白布底 -->
    <path d="M 11.8,33.6 L 23.6,33.6 C 29.4,33.6 33.4,32 35.8,28.8 L 36.6,30.6 C 33.8,34.4 29.2,36.2 23.4,36.2 L 11.8,36.2 Z" fill="var(--ico-ink, currentColor)" opacity="0.72"/>
    <!-- 翘头云纹朱砂饰纹 -->
    <path d="M 28.2,26.6 C 30.8,26.4 33,24.6 34,21.8 C 32.4,23.4 30.4,24.4 28,24.4 Z" fill="var(--ico-accent, #C43B3A)"/>
    <circle cx="33.8" cy="20.6" r="1.4" fill="var(--ico-accent, #C43B3A)"/>
  </svg>`,

  /* 08 颜色：古风抄手端砚 + 斜置毛笔与朱砂笔锋 */
  r8_tab_color: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" fill="none">
    <!-- 端砚外框与留白砚堂（一眼看出是砚台，绝不像袋子） -->
    <path d="M 8.6,18.8 L 31.4,18.8 L 33.8,21.2 L 33.8,38.4 L 31.4,40.8 L 8.6,40.8 L 6.2,38.4 L 6.2,21.2 Z M 9.6,22 L 9.6,37.4 L 30.4,37.4 L 30.4,22 Z" fill="var(--ico-ink, currentColor)" fill-rule="evenodd"/>
    <!-- 砚堂底色与弯月墨池 -->
    <rect x="10.4" y="22.8" width="19.2" height="13.8" fill="var(--ico-fill, rgba(72, 62, 50, 0.16))"/>
    <path d="M 12.2,24.6 L 27.8,24.6 C 27.2,29.2 24.4,31.2 20,31.2 C 15.6,31.2 12.8,29.2 12.2,24.6 Z" fill="var(--ico-ink, currentColor)" opacity="0.78"/>
    <!-- 右上斜置传统毛笔（笔杆由细到粗 + 笔箍） -->
    <path d="M 39.8,6.4 L 42.6,9.2 L 28.4,25.2 L 24.6,21.6 Z" fill="var(--ico-ink, currentColor)"/>
    <path d="M 35.2,11.6 L 38.2,14.6" stroke="var(--ico-fill, rgba(72, 62, 50, 0.16))" stroke-width="1.6"/>
    <!-- 饱满水滴形毛笔朱砂笔锋（落于砚池之上，点明色彩） -->
    <path d="M 24.4,21.8 L 28.2,25.4 C 25.8,29.4 21.8,30.8 18.4,30.2 C 18.8,26.6 20.6,23.6 24.4,21.8 Z" fill="var(--ico-accent, #C43B3A)"/>
    <!-- 砚旁一点调色朱砂珠 -->
    <circle cx="38.6" cy="36.2" r="2.6" fill="var(--ico-accent, #C43B3A)"/>
  </svg>`,

  /* 14 正面视角：光头棱面正对小人 + 两侧对称祥云纹（无发无嘴） */
  r8_view_front: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" fill="none">
    <!-- 左侧简练祥云纹 -->
    <path d="M 14.4,19.4 C 10.6,17.2 6.2,18.6 5.2,22 C 4.4,24.8 6.4,27.8 9.6,27.8 C 11.4,27.8 12.6,26.4 12,24.8 C 10.4,25.4 8.2,24.4 8.6,22.4 C 9,20.8 11.4,20.4 14.4,21.6 Z" fill="var(--ico-ink, currentColor)" opacity="0.78"/>
    <!-- 右侧对称简练祥云纹 -->
    <path d="M 33.6,19.4 C 37.4,17.2 41.8,18.6 42.8,22 C 43.6,24.8 41.6,27.8 38.4,27.8 C 36.6,27.8 35.4,26.4 36,24.8 C 37.6,25.4 39.8,24.4 39.4,22.4 C 39,20.8 36.6,20.4 33.6,21.6 Z" fill="var(--ico-ink, currentColor)" opacity="0.78"/>
    <!-- 中央光头棱面小人（左实右微淡切面，无发无嘴） -->
    <path d="M 23.6,7.4 L 18.6,10 L 17.6,22.2 L 20.6,25.4 L 14.6,28.4 L 13.4,38.4 L 23.6,38.4 Z" fill="var(--ico-ink, currentColor)"/>
    <path d="M 24.4,7.4 L 29.4,10 L 30.4,22.2 L 27.4,25.4 L 33.4,28.4 L 34.6,38.4 L 24.4,38.4 Z" fill="var(--ico-ink, currentColor)" opacity="0.72"/>
    <circle cx="21.2" cy="15.8" r="1.9" fill="var(--ico-accent, #C43B3A)"/>
    <circle cx="26.8" cy="15.8" r="1.9" fill="var(--ico-accent, #C43B3A)"/>
    <path d="M 12.2,41.4 L 35.8,41.4" stroke="var(--ico-ink, currentColor)" stroke-width="2.2" stroke-linecap="round" opacity="0.58"/>
  </svg>`,

  /* 15 侧面视角：光头棱面朝右侧身轮廓（无发无嘴，明显鼻尖与单眼） */
  r8_view_side: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" fill="none">
    <!-- 前侧受光面（光头圆顶→前额→突出鼻尖→收进下巴→侧胸） -->
    <path d="M 23.6,7.2 L 30.4,9.8 L 32.8,16.2 L 37.8,19.8 L 33.2,22.2 L 33.2,25 L 28.4,26.6 L 29,28.8 L 34.8,31.8 L 33.8,38.6 L 23.6,38.6 Z" fill="var(--ico-ink, currentColor)"/>
    <!-- 后脑与后背切面（光头棱面轮廓，无发） -->
    <path d="M 22.8,7.2 L 17,9.4 L 14,14.6 L 14.4,23 L 18.2,26.8 L 13.6,30.2 L 13,38.6 L 22.8,38.6 Z" fill="var(--ico-ink, currentColor)" opacity="0.72"/>
    <!-- 靠右的侧面单眼 -->
    <circle cx="29.4" cy="15.6" r="2.0" fill="var(--ico-accent, #C43B3A)"/>
    <!-- 右向指尖折笔 -->
    <path d="M 39,15.6 L 42.8,19.6 L 39,23.6 L 37.8,22.2 L 40.2,19.6 L 37.8,17 Z" fill="var(--ico-ink, currentColor)" opacity="0.64"/>
    <path d="M 11.4,41.4 L 36.2,41.4" stroke="var(--ico-ink, currentColor)" stroke-width="2.2" stroke-linecap="round" opacity="0.58"/>
  </svg>`,

  /* 16 背面视角：光头棱面后脑勺（无发无带无眼，靠脊背分面线与后领肩缝区分） */
  r8_view_back: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" fill="none">
    <!-- 左半光头后脑勺与后背（实墨，中轴清晰留白脊线） -->
    <path d="M 23.1,7.6 L 17.6,10.6 L 16.8,23 L 19.8,26 L 12.6,29.4 L 11.6,38.6 L 23.1,38.6 Z" fill="var(--ico-ink, currentColor)"/>
    <!-- 右半光头后脑勺与后背（较浅切面，形成鲜明中脊立体折面） -->
    <path d="M 24.9,7.6 L 30.4,10.6 L 31.2,23 L 28.2,26 L 35.4,29.4 L 36.4,38.6 L 24.9,38.6 Z" fill="var(--ico-ink, currentColor)" opacity="0.64"/>
    <!-- 后领口与肩胛分面刻线（明确表示背面，绝无眼睛） -->
    <path d="M 18.2,26.6 L 24,30.8 L 29.8,26.6" stroke="var(--ico-fill, rgba(72, 62, 50, 0.16))" stroke-width="2" stroke-linejoin="miter"/>
    <!-- 后颈小菱形脊记 -->
    <polygon points="24,25.2 26.6,27.8 24,30.4 21.4,27.8" fill="var(--ico-accent, #C43B3A)"/>
    <path d="M 11.6,41.4 L 36.4,41.4" stroke="var(--ico-ink, currentColor)" stroke-width="2.2" stroke-linecap="round" opacity="0.58"/>
  </svg>`
});
