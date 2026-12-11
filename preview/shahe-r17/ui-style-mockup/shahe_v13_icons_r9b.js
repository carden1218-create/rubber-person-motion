/* ==========================================================================
   沙河造人台 v13 r9b — 图标精修覆盖（在 shahe_v13_icons_r9.js 之后加载）
   仅覆盖以下 6 枚 key，其余图标保持 r9 版不变：
   - r8_tool_undo   ：朴素清晰的向左弧形回退箭头（与恢复默认彻底区分）
   - r8_tool_redo   ：向右弧形前进箭头（撤销镜像）
   - r8_face_reset  ：八角窗格框内 300° 回旋圆环箭头环绕光头棱面小人头
   - r8_tool_dice   ：古风等轴测倒角骰子（顶面三朱砂点 + 左侧交领衣褶线）
   - r8_face_random ：同款古风等轴测倒角骰子（顶面光头棱面小人头 + 侧面朱砂点数）
   - r8_tool_camera ：四角粗取景角标 + 中央山水朱砂日 + 右下小快门圈
   颜色严格遵循 var(--ico-ink, currentColor)、var(--ico-fill)、var(--ico-accent)
   ========================================================================== */

Object.assign(window.SHAHE_ICONS = window.SHAHE_ICONS || {}, {
  /* 撤销：朴素清晰向左弧形回退箭头 */
  r8_tool_undo: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" fill="none">
    <path d="M 20.5,10 L 6.5,20.5 L 20.5,31 L 20.5,24 C 28.5,24 34,27 36,34.5 C 37,38 39.5,38 40.5,35.5 C 42,31 40.5,24.5 36.5,20.5 C 32.5,16.5 27,15.5 20.5,16 Z" fill="var(--ico-ink, currentColor)"/>
    <circle cx="38" cy="36" r="2.5" fill="var(--ico-accent, #C43B3A)"/>
  </svg>`,

  /* 重做：向右弧形前进箭头（撤销镜像） */
  r8_tool_redo: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" fill="none">
    <path d="M 27.5,10 L 41.5,20.5 L 27.5,31 L 27.5,24 C 19.5,24 14,27 12,34.5 C 11,38 8.5,38 7.5,35.5 C 6,31 7.5,24.5 11.5,20.5 C 15.5,16.5 21,15.5 27.5,16 Z" fill="var(--ico-ink, currentColor)"/>
    <circle cx="10" cy="36" r="2.5" fill="var(--ico-accent, #C43B3A)"/>
  </svg>`,

  /* 恢复默认：八角窗格框内 300° 回旋圆环箭头环绕光头棱面小人头 */
  r8_face_reset: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" fill="none">
    <path d="M 8,1.5 L 40,1.5 L 46.5,8 L 46.5,40 L 40,46.5 L 8,46.5 L 1.5,40 L 1.5,8 Z M 9.5,4 L 4,9.5 L 4,38.5 L 9.5,44 L 38.5,44 L 44,38.5 L 44,9.5 L 38.5,4 Z" fill="var(--ico-ink, currentColor)" fill-rule="evenodd"/>
    <polygon points="9.5,4 38.5,4 44,9.5 44,38.5 38.5,44 9.5,44 4,38.5 4,9.5" fill="var(--ico-fill, rgba(72, 62, 50, 0.16))"/>
    <!-- 300° 粗回旋圆环箭头（线宽 3.2，箭头尖指右上） -->
    <path d="M 38.5,25.5 C 37.5,33 31.5,38.5 24,38.5 C 16,38.5 9.5,32 9.5,24 C 9.5,16 16,9.5 24,9.5 C 28,9.5 31.5,11 34,13.5" stroke="var(--ico-ink, currentColor)" stroke-width="3.2" stroke-linecap="round"/>
    <polygon points="37,8 37.5,17 28.5,15.5" fill="var(--ico-ink, currentColor)"/>
    <!-- 中心光头棱面小人头侧影（无发无嘴） -->
    <path d="M 22.5,15.5 L 27.5,17.5 L 29,22.5 L 31,24.5 L 28.5,26 L 28,29 L 25.5,31 L 25.5,33.5 L 20,33.5 L 20,29.5 L 18,26.5 L 18,18.5 Z" fill="var(--ico-ink, currentColor)"/>
    <circle cx="26.5" cy="22" r="2" fill="var(--ico-accent, #C43B3A)"/>
  </svg>`,

  /* 随机穿搭（工具栏）：古风等轴测倒角骰子（顶面三朱砂点 + 左侧交领衣褶线） */
  r8_tool_dice: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" fill="none">
    <!-- 顶面浅底 + 粗墨倒角棱框 -->
    <polygon points="24,4.5 42.5,13.5 24,22.5 5.5,13.5" fill="var(--ico-fill, rgba(72, 62, 50, 0.16))" stroke="var(--ico-ink, currentColor)" stroke-width="2.5" stroke-linejoin="round"/>
    <!-- 左前立面（实墨，中间留 2.5 单位斜向交领衣褶白缝） -->
    <polygon points="5.5,16 22.5,24.5 22.5,36 5.5,22" fill="var(--ico-ink, currentColor)"/>
    <polygon points="5.5,25.5 22.5,39.5 22.5,43 5.5,34.5" fill="var(--ico-ink, currentColor)"/>
    <!-- 右前立面（切面暗部） -->
    <polygon points="42.5,16 25.5,24.5 25.5,43 42.5,34.5" fill="var(--ico-ink, currentColor)" opacity="0.74"/>
    <!-- 顶面三颗朱砂点数 -->
    <circle cx="17.5" cy="13.5" r="2.2" fill="var(--ico-accent, #C43B3A)"/>
    <circle cx="24" cy="13.5" r="2.2" fill="var(--ico-accent, #C43B3A)"/>
    <circle cx="30.5" cy="13.5" r="2.2" fill="var(--ico-accent, #C43B3A)"/>
    <!-- 右面两颗朱砂点数 -->
    <circle cx="31" cy="27.5" r="2" fill="var(--ico-accent, #C43B3A)"/>
    <circle cx="37" cy="32.5" r="2" fill="var(--ico-accent, #C43B3A)"/>
  </svg>`,

  /* 随机脸（捏脸条）：同款古风等轴测倒角骰子（顶面光头棱面小人头 + 侧面点数） */
  r8_face_random: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" fill="none">
    <!-- 同款顶面浅底 + 粗墨倒角棱框 -->
    <polygon points="24,4.5 42.5,13.5 24,22.5 5.5,13.5" fill="var(--ico-fill, rgba(72, 62, 50, 0.16))" stroke="var(--ico-ink, currentColor)" stroke-width="2.5" stroke-linejoin="round"/>
    <!-- 同款左前立面 -->
    <polygon points="5.5,16 22.5,24.5 22.5,43 5.5,34.5" fill="var(--ico-ink, currentColor)"/>
    <!-- 同款右前立面 -->
    <polygon points="42.5,16 25.5,24.5 25.5,43 42.5,34.5" fill="var(--ico-ink, currentColor)" opacity="0.74"/>
    <!-- 顶面居中光头棱面小人头（代替点数，无发无嘴） -->
    <polygon points="24,8 29.5,10.5 30,15.5 27,18.5 21,18.5 18,15.5 18.5,10.5" fill="var(--ico-ink, currentColor)"/>
    <circle cx="22" cy="13" r="1.4" fill="var(--ico-accent, #C43B3A)"/>
    <circle cx="26" cy="13" r="1.4" fill="var(--ico-accent, #C43B3A)"/>
    <!-- 左侧两颗、右侧一颗朱砂点数 -->
    <circle cx="11.5" cy="25" r="2" fill="var(--ico-accent, #C43B3A)"/>
    <circle cx="17" cy="34" r="2" fill="var(--ico-accent, #C43B3A)"/>
    <circle cx="34" cy="29.5" r="2.2" fill="var(--ico-accent, #C43B3A)"/>
  </svg>`,

  /* 截图：四角粗取景角标 + 中央小山朱砂日 + 右下小快门圈 */
  r8_tool_camera: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" fill="none">
    <!-- 四角粗取景角标（┏ ┓ ┗ ┛，线宽 3.5 单位） -->
    <path d="M 3.5,16.5 L 3.5,3.5 L 16.5,3.5 L 16.5,7 L 7,7 L 7,16.5 Z" fill="var(--ico-ink, currentColor)"/>
    <path d="M 44.5,16.5 L 44.5,3.5 L 31.5,3.5 L 31.5,7 L 41,7 L 41,16.5 Z" fill="var(--ico-ink, currentColor)"/>
    <path d="M 3.5,31.5 L 3.5,44.5 L 16.5,44.5 L 16.5,41 L 7,41 L 7,31.5 Z" fill="var(--ico-ink, currentColor)"/>
    <path d="M 44.5,31.5 L 44.5,44.5 L 31.5,44.5 L 31.5,41 L 41,41 L 41,31.5 Z" fill="var(--ico-ink, currentColor)"/>
    <!-- 中央取景淡底 -->
    <rect x="9.5" y="9.5" width="29" height="29" fill="var(--ico-fill, rgba(72, 62, 50, 0.16))"/>
    <!-- 中央小山与一轮朱砂日（山水截取） -->
    <polygon points="10.5,35.5 20.5,20.5 27.5,29.5 31.5,25 36.5,35.5" fill="var(--ico-ink, currentColor)"/>
    <circle cx="31" cy="16.5" r="3.5" fill="var(--ico-accent, #C43B3A)"/>
    <!-- 右下角小快门圈（一眼辨识截图） -->
    <circle cx="35" cy="35" r="5" fill="var(--ico-ink, currentColor)"/>
    <circle cx="35" cy="35" r="2.2" fill="var(--ico-accent, #C43B3A)"/>
  </svg>`
});
