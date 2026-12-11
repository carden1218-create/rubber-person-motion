/* ==========================================================================
   沙河造人台 v13 r9 — 手工古风图标大画幅精修与捏脸新图标（在 r8/r8b/r8c 之后加载）
   1) 统一贴边细八角窗格框（外缘 1.5..46.5，框厚 2.5，主体占 ~80%+ 画幅，小尺寸视觉显著放大）
   2) 全套最小线宽与留白缝 ≥ 2 单位，坐标对齐整数/.5，零半透明细线叠加，18–24px 下极锐利
   3) 全部人物图标严格为光头卵形棱面剪影（无发无嘴），侧面与背面轮廓彻底拉开区分
   4) 上衣重绘为一眼可辨的交领右衽广袖汉服；配饰与颜色统一纳入八角窗格框
   5) 新增 6 枚捏脸专属古风图标：r8_face_head / eyes / brow / blush / random / reset
   颜色严格遵循 var(--ico-ink, currentColor)、var(--ico-fill)、var(--ico-accent)
   ========================================================================== */

Object.assign(window.SHAHE_ICONS = window.SHAHE_ICONS || {}, {
  /* 01 身体：贴边细八角窗格框 + 大画幅光头棱面全身站立剪影 */
  r8_tab_body: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" fill="none">
    <path d="M 8,1.5 L 40,1.5 L 46.5,8 L 46.5,40 L 40,46.5 L 8,46.5 L 1.5,40 L 1.5,8 Z M 9.5,4 L 4,9.5 L 4,38.5 L 9.5,44 L 38.5,44 L 44,38.5 L 44,9.5 L 38.5,4 Z" fill="var(--ico-ink, currentColor)" fill-rule="evenodd"/>
    <polygon points="9.5,4 38.5,4 44,9.5 44,38.5 38.5,44 9.5,44 4,38.5 4,9.5" fill="var(--ico-fill, rgba(72, 62, 50, 0.16))"/>
    <!-- 左半受光面（实墨，主体占高 36/48） -->
    <path d="M 23,6 L 18.5,8.5 L 18,16.5 L 20.5,18.5 L 12,20.5 L 9.5,31 L 13.5,31.5 L 15.5,24.5 L 17,25 L 16.5,32 L 17.5,42 L 22,42 L 23,32.5 Z" fill="var(--ico-ink, currentColor)"/>
    <!-- 右半切面背光面 -->
    <path d="M 25,6 L 29.5,8.5 L 30,16.5 L 27.5,18.5 L 36,20.5 L 38.5,31 L 34.5,31.5 L 32.5,24.5 L 31,25 L 31.5,32 L 30.5,42 L 26,42 L 25,32.5 Z" fill="var(--ico-ink, currentColor)" opacity="0.72"/>
    <circle cx="21" cy="12" r="1.5" fill="var(--ico-accent, #C43B3A)"/>
    <circle cx="27" cy="12" r="1.5" fill="var(--ico-accent, #C43B3A)"/>
  </svg>`,

  /* 02 头部：贴边细八角窗格框 + 大画幅光头棱面卵形头与细颈（无发无肩） */
  r8_tab_head: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" fill="none">
    <path d="M 8,1.5 L 40,1.5 L 46.5,8 L 46.5,40 L 40,46.5 L 8,46.5 L 1.5,40 L 1.5,8 Z M 9.5,4 L 4,9.5 L 4,38.5 L 9.5,44 L 38.5,44 L 44,38.5 L 44,9.5 L 38.5,4 Z" fill="var(--ico-ink, currentColor)" fill-rule="evenodd"/>
    <polygon points="9.5,4 38.5,4 44,9.5 44,38.5 38.5,44 9.5,44 4,38.5 4,9.5" fill="var(--ico-fill, rgba(72, 62, 50, 0.16))"/>
    <!-- 大号光头卵形头 + 细颈（左实右切面，中缝 2 单位） -->
    <path d="M 23,7.5 L 16,11 L 13.5,19.5 L 15,30 L 19.5,34.5 L 19.5,42 L 23,42 Z" fill="var(--ico-ink, currentColor)"/>
    <path d="M 25,7.5 L 32,11 L 34.5,19.5 L 33,30 L 28.5,34.5 L 28.5,42 L 25,42 Z" fill="var(--ico-ink, currentColor)" opacity="0.72"/>
    <circle cx="19.5" cy="19.5" r="2.5" fill="var(--ico-accent, #C43B3A)"/>
    <circle cx="28.5" cy="19.5" r="2.5" fill="var(--ico-accent, #C43B3A)"/>
  </svg>`,

  /* 03 眼睛：贴边细八角窗格框 + 大画幅笔触杏目 */
  r8_tab_eyes: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" fill="none">
    <path d="M 8,1.5 L 40,1.5 L 46.5,8 L 46.5,40 L 40,46.5 L 8,46.5 L 1.5,40 L 1.5,8 Z M 9.5,4 L 4,9.5 L 4,38.5 L 9.5,44 L 38.5,44 L 44,38.5 L 44,9.5 L 38.5,4 Z" fill="var(--ico-ink, currentColor)" fill-rule="evenodd"/>
    <polygon points="9.5,4 38.5,4 44,9.5 44,38.5 38.5,44 9.5,44 4,38.5 4,9.5" fill="var(--ico-fill, rgba(72, 62, 50, 0.16))"/>
    <!-- 粗细有致的笔触上眼睑 -->
    <path d="M 7,25 C 12.5,15.5 20.5,13 25.5,13.5 C 32,14 37.5,18 41,23 C 36.5,20.5 31.5,18 24.5,18 C 18,18 12.5,20.5 7,25 Z" fill="var(--ico-ink, currentColor)"/>
    <!-- 下眼睑 -->
    <path d="M 10,27.5 C 15.5,33 22,34.5 28.5,33.5 C 33.5,32.5 37,29.5 39.5,26.5 C 35.5,29 31,30.5 24.5,30.5 C 18.5,30.5 14,29.5 10,27.5 Z" fill="var(--ico-ink, currentColor)"/>
    <!-- 眼瞳与朱砂眼芒 -->
    <circle cx="24" cy="24.5" r="5.5" fill="var(--ico-ink, currentColor)"/>
    <circle cx="26" cy="22.5" r="2" fill="var(--ico-accent, #C43B3A)"/>
  </svg>`,

  /* 04 上衣：贴边细八角窗格框 + 一眼可辨的交领右衽广袖汉服上衣 */
  r8_tab_top: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" fill="none">
    <path d="M 8,1.5 L 40,1.5 L 46.5,8 L 46.5,40 L 40,46.5 L 8,46.5 L 1.5,40 L 1.5,8 Z M 9.5,4 L 4,9.5 L 4,38.5 L 9.5,44 L 38.5,44 L 44,38.5 L 44,9.5 L 38.5,4 Z" fill="var(--ico-ink, currentColor)" fill-rule="evenodd"/>
    <polygon points="9.5,4 38.5,4 44,9.5 44,38.5 38.5,44 9.5,44 4,38.5 4,9.5" fill="var(--ico-fill, rgba(72, 62, 50, 0.16))"/>
    <!-- 左广袖 + 左前襟（斜向压至右腰，清晰 V 形交领） -->
    <path d="M 17.5,8.5 L 7,14.5 L 6.5,30 L 13,30 L 14,21.5 L 14,28.5 L 31,28.5 L 17.5,8.5 Z" fill="var(--ico-ink, currentColor)"/>
    <!-- 右广袖 + 右衽斜襟（与左襟之间留 2.5 单位清晰斜领白缝） -->
    <path d="M 30.5,8.5 L 41,14.5 L 41.5,30 L 35,30 L 34,21.5 L 34,26.5 L 22,9.5 L 24,12.5 L 27.5,8.5 Z" fill="var(--ico-ink, currentColor)" opacity="0.76"/>
    <!-- 腰带留白隔开的下摆 -->
    <path d="M 13.5,31.5 L 34.5,31.5 L 36,40.5 L 12,40.5 Z" fill="var(--ico-ink, currentColor)"/>
    <!-- 交领腰带朱砂玉结与垂带 -->
    <polygon points="29.5,27 33,30 29.5,33 26,30" fill="var(--ico-accent, #C43B3A)"/>
    <path d="M 29.5,32.5 L 31.5,39.5 L 28,39 Z" fill="var(--ico-accent, #C43B3A)"/>
  </svg>`,

  /* 05 裤子：贴边细八角窗格框 + 大画幅古风阔腿长裤与回纹裤脚 */
  r8_tab_pants: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" fill="none">
    <path d="M 8,1.5 L 40,1.5 L 46.5,8 L 46.5,40 L 40,46.5 L 8,46.5 L 1.5,40 L 1.5,8 Z M 9.5,4 L 4,9.5 L 4,38.5 L 9.5,44 L 38.5,44 L 44,38.5 L 44,9.5 L 38.5,4 Z" fill="var(--ico-ink, currentColor)" fill-rule="evenodd"/>
    <polygon points="9.5,4 38.5,4 44,9.5 44,38.5 38.5,44 9.5,44 4,38.5 4,9.5" fill="var(--ico-fill, rgba(72, 62, 50, 0.16))"/>
    <!-- 高腰头 -->
    <rect x="13" y="8" width="22" height="4" fill="var(--ico-ink, currentColor)"/>
    <!-- 左阔腿裤管 + 2.5 单位留白裤脚回纹边 -->
    <path d="M 13,14 L 23,14 L 22,34.5 L 9.5,34.5 Z" fill="var(--ico-ink, currentColor)"/>
    <path d="M 9,37 L 22,37 L 21.5,40.5 L 8.5,40.5 Z" fill="var(--ico-ink, currentColor)"/>
    <!-- 右阔腿裤管 + 裤脚回纹边 -->
    <path d="M 25,14 L 35,14 L 38.5,34.5 L 26,34.5 Z" fill="var(--ico-ink, currentColor)" opacity="0.74"/>
    <path d="M 26,37 L 39,37 L 39.5,40.5 L 26.5,40.5 Z" fill="var(--ico-ink, currentColor)" opacity="0.74"/>
    <!-- 腰间朱砂系带结 -->
    <polygon points="24,7.5 27,10.5 24,13.5 21,10.5" fill="var(--ico-accent, #C43B3A)"/>
    <path d="M 24,13 L 26.5,21.5 L 24,20.5 L 22.5,13.5 Z" fill="var(--ico-accent, #C43B3A)"/>
  </svg>`,

  /* 06 鞋：贴边细八角窗格框 + 大画幅低帮翘头云履布鞋 */
  r8_tab_shoes: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" fill="none">
    <path d="M 8,1.5 L 40,1.5 L 46.5,8 L 46.5,40 L 40,46.5 L 8,46.5 L 1.5,40 L 1.5,8 Z M 9.5,4 L 4,9.5 L 4,38.5 L 9.5,44 L 38.5,44 L 44,38.5 L 44,9.5 L 38.5,4 Z" fill="var(--ico-ink, currentColor)" fill-rule="evenodd"/>
    <polygon points="9.5,4 38.5,4 44,9.5 44,38.5 38.5,44 9.5,44 4,38.5 4,9.5" fill="var(--ico-fill, rgba(72, 62, 50, 0.16))"/>
    <!-- 翘头云履鞋身（宽大饱满、低帮高翘） -->
    <path d="M 9,17.5 C 13.5,19.5 17,23.5 22,23.5 C 28,23.5 33,21 36.5,14 C 39,16.5 40.5,21.5 38,26.5 C 35,31.5 29.5,33.5 21.5,33.5 L 8.5,33.5 L 8,22.5 Z" fill="var(--ico-ink, currentColor)"/>
    <!-- 留白 2.5 单位隔开的厚布鞋底 -->
    <path d="M 8.5,36 L 23,36 C 30,36 35,34 38,30 L 39.5,32 C 36,37 30.5,39.5 22.5,39.5 L 8.5,39.5 Z" fill="var(--ico-ink, currentColor)" opacity="0.72"/>
    <!-- 翘头朱砂云纹 -->
    <path d="M 28.5,27 C 32,26.5 34.5,24.5 35.5,20.5 C 33.5,23 31,24 28,24 Z" fill="var(--ico-accent, #C43B3A)"/>
    <circle cx="35.5" cy="18.5" r="2" fill="var(--ico-accent, #C43B3A)"/>
  </svg>`,

  /* 07 配饰：贴边细八角窗格框 + 大画幅如意云头玉佩与流苏 */
  r8_tab_acc: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" fill="none">
    <path d="M 8,1.5 L 40,1.5 L 46.5,8 L 46.5,40 L 40,46.5 L 8,46.5 L 1.5,40 L 1.5,8 Z M 9.5,4 L 4,9.5 L 4,38.5 L 9.5,44 L 38.5,44 L 44,38.5 L 44,9.5 L 38.5,4 Z" fill="var(--ico-ink, currentColor)" fill-rule="evenodd"/>
    <polygon points="9.5,4 38.5,4 44,9.5 44,38.5 38.5,44 9.5,44 4,38.5 4,9.5" fill="var(--ico-fill, rgba(72, 62, 50, 0.16))"/>
    <!-- 顶部如意玉扣 -->
    <path d="M 24,6 L 29,9.5 L 26.5,12 L 21.5,12 L 19,9.5 Z" fill="var(--ico-ink, currentColor)"/>
    <!-- 饱满玉璧环（中空菱形孔） -->
    <path d="M 24,11.5 C 31.5,11.5 36.5,16.5 36.5,23 C 36.5,29.5 31.5,34.5 24,34.5 C 16.5,34.5 11.5,29.5 11.5,23 C 11.5,16.5 16.5,11.5 24,11.5 Z M 24,17.5 L 18.5,23 L 24,28.5 L 29.5,23 Z" fill="var(--ico-ink, currentColor)" fill-rule="evenodd"/>
    <!-- 朱砂结珠与流苏 -->
    <circle cx="24" cy="36" r="2.5" fill="var(--ico-accent, #C43B3A)"/>
    <path d="M 22,38.5 L 19,42.5 L 22.5,41.5 L 24,43 L 25.5,41.5 L 29,42.5 L 26,38.5 Z" fill="var(--ico-ink, currentColor)"/>
  </svg>`,

  /* 08 颜色：贴边细八角窗格框 + 大画幅端砚与斜置朱砂毛笔 */
  r8_tab_color: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" fill="none">
    <path d="M 8,1.5 L 40,1.5 L 46.5,8 L 46.5,40 L 40,46.5 L 8,46.5 L 1.5,40 L 1.5,8 Z M 9.5,4 L 4,9.5 L 4,38.5 L 9.5,44 L 38.5,44 L 44,38.5 L 44,9.5 L 38.5,4 Z" fill="var(--ico-ink, currentColor)" fill-rule="evenodd"/>
    <polygon points="9.5,4 38.5,4 44,9.5 44,38.5 38.5,44 9.5,44 4,38.5 4,9.5" fill="var(--ico-fill, rgba(72, 62, 50, 0.16))"/>
    <!-- 方正端砚外框与砚池 -->
    <path d="M 9,20 L 31,20 L 33,22 L 33,39 L 31,41 L 9,41 L 7,39 L 7,22 Z M 10,23 L 10,38 L 30,38 L 30,23 Z" fill="var(--ico-ink, currentColor)" fill-rule="evenodd"/>
    <path d="M 12,25.5 L 28,25.5 C 27.5,30 24.5,32 20,32 C 15.5,32 12.5,30 12,25.5 Z" fill="var(--ico-ink, currentColor)" opacity="0.76"/>
    <!-- 右上斜置传统毛笔杆 -->
    <path d="M 38,7 L 41.5,10.5 L 27.5,26 L 23.5,22 Z" fill="var(--ico-ink, currentColor)"/>
    <!-- 饱满水滴形朱砂笔锋 -->
    <path d="M 23.5,22 L 27.5,26 C 25,30.5 21,32 17.5,31 C 18,27 20,24 23.5,22 Z" fill="var(--ico-accent, #C43B3A)"/>
    <!-- 右下朱砂色珠 -->
    <circle cx="38" cy="36.5" r="3" fill="var(--ico-accent, #C43B3A)"/>
  </svg>`,

  /* 14 正面视角：大画幅光头棱面正对小人 + 两侧对称云纹（最小线宽 ≥2.5） */
  r8_view_front: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" fill="none">
    <!-- 左侧简练厚实祥云纹 -->
    <path d="M 13.5,19 C 9.5,16.5 4.5,18 3.5,22 C 2.5,25.5 5,29 8.5,29 C 10.5,29 12,27.5 11.5,25.5 C 9.5,26 7,25 7.5,22.5 C 8,20.5 10.5,20.5 13.5,21.5 Z" fill="var(--ico-ink, currentColor)" opacity="0.80"/>
    <!-- 右侧对称祥云纹 -->
    <path d="M 34.5,19 C 38.5,16.5 43.5,18 44.5,22 C 45.5,25.5 43,29 39.5,29 C 37.5,29 36,27.5 36.5,25.5 C 38.5,26 41,25 40.5,22.5 C 40,20.5 37.5,20.5 34.5,21.5 Z" fill="var(--ico-ink, currentColor)" opacity="0.80"/>
    <!-- 中央光头棱面小人（无发无嘴） -->
    <path d="M 23,5 L 17.5,8 L 16.5,22 L 19.5,25.5 L 13,29 L 11.5,40 L 23,40 Z" fill="var(--ico-ink, currentColor)"/>
    <path d="M 25,5 L 30.5,8 L 31.5,22 L 28.5,25.5 L 35,29 L 36.5,40 L 25,40 Z" fill="var(--ico-ink, currentColor)" opacity="0.72"/>
    <circle cx="20.5" cy="14.5" r="2" fill="var(--ico-accent, #C43B3A)"/>
    <circle cx="27.5" cy="14.5" r="2" fill="var(--ico-accent, #C43B3A)"/>
    <rect x="11" y="42.5" width="26" height="2.5" rx="1" fill="var(--ico-ink, currentColor)" opacity="0.62"/>
  </svg>`,

  /* 15 侧面视角：明显朝右的光头棱面侧身轮廓（突出鼻尖 + 单眼 + 斜向侧肩） */
  r8_view_side: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" fill="none">
    <!-- 前侧受光面：光头圆顶→前额→突出鼻尖→下巴→前斜肩胸 -->
    <path d="M 22.5,5 L 30,8 L 32.5,15.5 L 38.5,19.5 L 33,22 L 33,25.5 L 28,27.5 L 36,33 L 34.5,40 L 22.5,40 Z" fill="var(--ico-ink, currentColor)"/>
    <!-- 后脑与后背切面（直背、明显非对称侧身） -->
    <path d="M 20.5,5 L 14,8 L 11,14.5 L 11.5,24 L 15.5,28 L 10.5,31.5 L 10,40 L 20.5,40 Z" fill="var(--ico-ink, currentColor)" opacity="0.72"/>
    <!-- 靠右单眼 -->
    <circle cx="29" cy="15" r="2.2" fill="var(--ico-accent, #C43B3A)"/>
    <!-- 右向指尖折笔 -->
    <path d="M 40,14.5 L 45,19.5 L 40,24.5 L 38,22.5 L 41,19.5 L 38,16.5 Z" fill="var(--ico-ink, currentColor)" opacity="0.74"/>
    <rect x="9.5" y="42.5" width="27" height="2.5" rx="1" fill="var(--ico-ink, currentColor)" opacity="0.62"/>
  </svg>`,

  /* 16 背面视角：光头棱面后脑勺 + 背脊中线 + 肩胛两条分面线（无眼无发） */
  r8_view_back: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" fill="none">
    <!-- 左后脑与左上肩（实墨） -->
    <path d="M 22.5,5.5 L 16.5,8.5 L 15.5,22.5 L 19,26 L 10.5,30 L 9.5,40 L 14.5,40 L 21.5,31 L 22.5,31 Z" fill="var(--ico-ink, currentColor)"/>
    <!-- 左下背脊切面（以 2.5 单位肩胛斜线与左上肩明显隔开） -->
    <path d="M 17.5,40 L 22.5,40 L 22.5,33.5 Z" fill="var(--ico-ink, currentColor)" opacity="0.82"/>
    <!-- 右后脑与右上肩（浅切面，中轴 3 单位背脊中线极清晰） -->
    <path d="M 25.5,5.5 L 31.5,8.5 L 32.5,22.5 L 29,26 L 37.5,30 L 38.5,40 L 33.5,40 L 26.5,31 L 25.5,31 Z" fill="var(--ico-ink, currentColor)" opacity="0.66"/>
    <!-- 右下背脊切面（肩胛第二条分面线） -->
    <path d="M 30.5,40 L 25.5,40 L 25.5,33.5 Z" fill="var(--ico-ink, currentColor)" opacity="0.54"/>
    <!-- 后颈朱砂菱形印记 -->
    <polygon points="24,25.5 27,28.5 24,31.5 21,28.5" fill="var(--ico-accent, #C43B3A)"/>
    <rect x="10" y="42.5" width="28" height="2.5" rx="1" fill="var(--ico-ink, currentColor)" opacity="0.62"/>
  </svg>`,

  /* 新增捏脸 01：脸型/头型（贴边八角窗格框 + 光头侧影 + 量尺刻度） */
  r8_face_head: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" fill="none">
    <path d="M 8,1.5 L 40,1.5 L 46.5,8 L 46.5,40 L 40,46.5 L 8,46.5 L 1.5,40 L 1.5,8 Z M 9.5,4 L 4,9.5 L 4,38.5 L 9.5,44 L 38.5,44 L 44,38.5 L 44,9.5 L 38.5,4 Z" fill="var(--ico-ink, currentColor)" fill-rule="evenodd"/>
    <polygon points="9.5,4 38.5,4 44,9.5 44,38.5 38.5,44 9.5,44 4,38.5 4,9.5" fill="var(--ico-fill, rgba(72, 62, 50, 0.16))"/>
    <!-- 光头侧影（占左侧 2/3） -->
    <path d="M 18,9 L 25.5,11.5 L 27.5,18.5 L 31.5,22 L 27.5,24.5 L 27,29.5 L 22.5,32 L 22.5,40 L 13,40 L 13,31 L 10,26.5 L 10,14 Z" fill="var(--ico-ink, currentColor)"/>
    <circle cx="24" cy="18.5" r="2" fill="var(--ico-accent, #C43B3A)"/>
    <!-- 右侧古风量尺与刻度（粗细清晰 ≥2.5 单位） -->
    <rect x="35.5" y="9.5" width="3" height="29" fill="var(--ico-ink, currentColor)"/>
    <rect x="32" y="10.5" width="4" height="2.5" fill="var(--ico-ink, currentColor)"/>
    <rect x="31" y="22.5" width="5" height="3" fill="var(--ico-accent, #C43B3A)"/>
    <rect x="32" y="35" width="4" height="2.5" fill="var(--ico-ink, currentColor)"/>
  </svg>`,

  /* 新增捏脸 02：眼型（贴边八角窗格框 + 成对切面杏目） */
  r8_face_eyes: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" fill="none">
    <path d="M 8,1.5 L 40,1.5 L 46.5,8 L 46.5,40 L 40,46.5 L 8,46.5 L 1.5,40 L 1.5,8 Z M 9.5,4 L 4,9.5 L 4,38.5 L 9.5,44 L 38.5,44 L 44,38.5 L 44,9.5 L 38.5,4 Z" fill="var(--ico-ink, currentColor)" fill-rule="evenodd"/>
    <polygon points="9.5,4 38.5,4 44,9.5 44,38.5 38.5,44 9.5,44 4,38.5 4,9.5" fill="var(--ico-fill, rgba(72, 62, 50, 0.16))"/>
    <!-- 左眼 -->
    <path d="M 7,24 C 10,18 15,17 21,21 C 19,27 12.5,29 7,24 Z" fill="var(--ico-ink, currentColor)"/>
    <circle cx="14.5" cy="23" r="2.5" fill="var(--ico-accent, #C43B3A)"/>
    <!-- 右眼 -->
    <path d="M 41,24 C 38,18 33,17 27,21 C 29,27 35.5,29 41,24 Z" fill="var(--ico-ink, currentColor)"/>
    <circle cx="33.5" cy="23" r="2.5" fill="var(--ico-accent, #C43B3A)"/>
    <!-- 眼下微弧衬托 -->
    <path d="M 10,32.5 Q 15,35 20,32.5 M 28,32.5 Q 33,35 38,32.5" stroke="var(--ico-ink, currentColor)" stroke-width="2.2" stroke-linecap="round" opacity="0.62"/>
  </svg>`,

  /* 新增捏脸 03：眉毛（贴边八角窗格框 + 一对笔触远山眉 + 眉心印） */
  r8_face_brow: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" fill="none">
    <path d="M 8,1.5 L 40,1.5 L 46.5,8 L 46.5,40 L 40,46.5 L 8,46.5 L 1.5,40 L 1.5,8 Z M 9.5,4 L 4,9.5 L 4,38.5 L 9.5,44 L 38.5,44 L 44,38.5 L 44,9.5 L 38.5,4 Z" fill="var(--ico-ink, currentColor)" fill-rule="evenodd"/>
    <polygon points="9.5,4 38.5,4 44,9.5 44,38.5 38.5,44 9.5,44 4,38.5 4,9.5" fill="var(--ico-fill, rgba(72, 62, 50, 0.16))"/>
    <!-- 左远山剑眉（笔触由粗至细） -->
    <path d="M 7.5,24.5 C 11,16.5 16.5,14.5 21.5,17 L 20.5,21.5 C 16.5,20 12,21 7.5,24.5 Z" fill="var(--ico-ink, currentColor)"/>
    <!-- 右远山剑眉 -->
    <path d="M 40.5,24.5 C 37,16.5 31.5,14.5 26.5,17 L 27.5,21.5 C 31.5,20 36,21 40.5,24.5 Z" fill="var(--ico-ink, currentColor)"/>
    <!-- 眉心朱砂菱印 -->
    <polygon points="24,22 27.5,27 24,32 20.5,27" fill="var(--ico-accent, #C43B3A)"/>
    <!-- 下方简洁眼位提示线 -->
    <path d="M 10,33.5 L 18.5,33.5 M 29.5,33.5 L 38,33.5" stroke="var(--ico-ink, currentColor)" stroke-width="2.5" stroke-linecap="round" opacity="0.58"/>
  </svg>`,

  /* 新增捏脸 04：腮红/花钿（贴边八角窗格框 + 眉心四瓣花钿 + 双颊红晕） */
  r8_face_blush: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" fill="none">
    <path d="M 8,1.5 L 40,1.5 L 46.5,8 L 46.5,40 L 40,46.5 L 8,46.5 L 1.5,40 L 1.5,8 Z M 9.5,4 L 4,9.5 L 4,38.5 L 9.5,44 L 38.5,44 L 44,38.5 L 44,9.5 L 38.5,4 Z" fill="var(--ico-ink, currentColor)" fill-rule="evenodd"/>
    <polygon points="9.5,4 38.5,4 44,9.5 44,38.5 38.5,44 9.5,44 4,38.5 4,9.5" fill="var(--ico-fill, rgba(72, 62, 50, 0.16))"/>
    <!-- 居中朱砂四瓣花钿 -->
    <path d="M 24,9 C 27,12 27,15.5 24,18 C 21,15.5 21,12 24,9 Z" fill="var(--ico-accent, #C43B3A)"/>
    <path d="M 24,27 C 27,24 27,20.5 24,18 C 21,20.5 21,24 24,27 Z" fill="var(--ico-accent, #C43B3A)"/>
    <path d="M 15,18 C 18,15 21.5,15 24,18 C 21.5,21 18,21 15,18 Z" fill="var(--ico-accent, #C43B3A)"/>
    <path d="M 33,18 C 30,15 26.5,15 24,18 C 26.5,21 30,21 33,18 Z" fill="var(--ico-accent, #C43B3A)"/>
    <circle cx="24" cy="18" r="2.2" fill="var(--ico-ink, currentColor)"/>
    <!-- 双颊斜韵腮红印 -->
    <ellipse cx="14.5" cy="33.5" rx="5.5" ry="3.5" fill="var(--ico-ink, currentColor)" opacity="0.76"/>
    <ellipse cx="33.5" cy="33.5" rx="5.5" ry="3.5" fill="var(--ico-ink, currentColor)" opacity="0.76"/>
    <circle cx="14.5" cy="33.5" r="2" fill="var(--ico-accent, #C43B3A)"/>
    <circle cx="33.5" cy="33.5" r="2" fill="var(--ico-accent, #C43B3A)"/>
  </svg>`,

  /* 新增捏脸 05：随机脸（古铜钱 + 三点骰点） */
  r8_face_random: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" fill="none">
    <path d="M 24,3.5 C 35.5,3.5 44.5,12.5 44.5,24 C 44.5,35.5 35.5,44.5 24,44.5 C 12.5,44.5 3.5,35.5 3.5,24 C 3.5,12.5 12.5,3.5 24,3.5 Z M 24,8 C 15,8 8,15 8,24 C 8,33 15,40 24,40 C 33,40 40,33 40,24 C 40,15 33,8 24,8 Z" fill="var(--ico-ink, currentColor)" fill-rule="evenodd"/>
    <circle cx="24" cy="24" r="16" fill="var(--ico-fill, rgba(72, 62, 50, 0.16))"/>
    <!-- 内方孔框（粗 2.5 单位） -->
    <path d="M 15,15 L 33,15 L 33,33 L 15,33 Z M 18,18 L 18,30 L 30,30 L 30,18 Z" fill="var(--ico-ink, currentColor)" fill-rule="evenodd"/>
    <!-- 三点斜排骰点 -->
    <circle cx="20.5" cy="20.5" r="2" fill="var(--ico-ink, currentColor)"/>
    <circle cx="24" cy="24" r="2.2" fill="var(--ico-accent, #C43B3A)"/>
    <circle cx="27.5" cy="27.5" r="2" fill="var(--ico-ink, currentColor)"/>
  </svg>`,

  /* 新增捏脸 06：恢复默认（回旋云纹复位箭头） */
  r8_face_reset: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" fill="none">
    <path d="M 21,6 L 7.5,16.5 L 20.5,26.5 L 18.5,19.5 C 27.5,18.5 34.5,22 36,28.5 C 37.5,33.5 33.5,38 28.5,37.5 C 25,37.5 23,35 24,32 C 24.5,30.5 26,30 27.5,30.5 C 26.5,28 23.5,27.5 21,29.5 C 18,32 18.5,37.5 22.5,40.5 C 28,44.5 36.5,43 41,37 C 45.5,30.5 43,20.5 35.5,15.5 C 30.5,12.5 24.5,11.5 18.5,13 Z" fill="var(--ico-ink, currentColor)"/>
    <circle cx="26" cy="33.5" r="2.5" fill="var(--ico-accent, #C43B3A)"/>
  </svg>`
});
