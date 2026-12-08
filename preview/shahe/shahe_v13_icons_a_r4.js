window.SHAHE_ICONS = window.SHAHE_ICONS || {};
Object.assign(window.SHAHE_ICONS, {
  tab_body: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96" fill="none">
  <!-- 底部青绿切面小台座（亮/暗两面） -->
  <polygon points="16,78 48,72 48,88 22,86" fill="#7CE3DD"/>
  <polygon points="48,72 80,78 74,86 48,88" fill="#2F9291"/>

  <!-- 宽肩躯干（左亮中调右暗，贴合线上小人轮廓） -->
  <polygon points="48,40 32,42 16,52 21,79 48,81" fill="#F4A2B4"/>
  <polygon points="48,40 64,42 80,52 75,79 48,81" fill="#E7617C"/>
  <polygon points="64,42 80,52 75,79 65,80 67,55" fill="#C92E57"/>
  <polygon points="32,42 16,52 24,55 37,46" fill="#F9C1CE"/>

  <!-- 圆润光头（无尖顶、无嘴，左亮右暗 4 个主块面） -->
  <polygon points="41,9 55,9 62,17 48,16 34,17" fill="#F9C0CD"/>
  <polygon points="34,17 48,16 48,42 33,42" fill="#F5A5B7"/>
  <polygon points="48,16 62,17 63,42 48,42" fill="#E96D88"/>
  <polygon points="57,16 62,17 63,42 58,42" fill="#CC335C"/>

  <!-- 眼睛（白椭圆 + 深蓝实心圆瞳孔，无高光） -->
  <ellipse cx="41.2" cy="26.5" rx="4.6" ry="5.2" fill="#FFFFFF"/>
  <circle cx="41.4" cy="26.5" r="2.3" fill="#3A4F8F"/>
  <ellipse cx="54.8" cy="26.5" rx="4.6" ry="5.2" fill="#FFFFFF"/>
  <circle cx="54.6" cy="26.5" r="2.3" fill="#3A4F8F"/>
</svg>`,

  tab_head: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96" fill="none">
  <!-- 底部青绿切面颈托 -->
  <polygon points="22,74 48,68 48,88 26,84" fill="#7CE3DD"/>
  <polygon points="48,68 74,74 70,84 48,88" fill="#2F9291"/>

  <!-- 3/4 侧视角圆润光头（双眼稳落脸部块面内，9 个平涂多边形） -->
  <polygon points="38,9 58,10 66,19 48,22 27,20" fill="#FAC2CF"/>
  <polygon points="27,20 48,22 47,54 22,52 21,34" fill="#F5A3B5"/>
  <polygon points="48,22 66,19 68,54 47,54" fill="#E7617C"/>
  <polygon points="66,19 75,35 72,57 68,54" fill="#C92E57"/>
  <polygon points="22,52 47,54 48,76 30,73" fill="#EE839B"/>
  <polygon points="47,54 68,54 64,74 48,76" fill="#D43B63"/>
  <polygon points="68,54 72,57 64,74" fill="#B32048"/>
  <!-- 一处克制小高光 -->
  <polygon points="30,22 44,23 41,34 26,33" fill="#FFFFFF" opacity="0.24"/>

  <!-- 3/4 视角双眼（白椭圆 + 深蓝实心瞳孔，无高光） -->
  <ellipse cx="30.5" cy="39.5" rx="4.4" ry="6.2" fill="#FFFFFF"/>
  <circle cx="29.6" cy="39.5" r="2.2" fill="#3A4F8F"/>
  <ellipse cx="43.5" cy="40" rx="5.6" ry="6.6" fill="#FFFFFF"/>
  <circle cx="42.5" cy="40" r="2.8" fill="#3A4F8F"/>
</svg>`,

  tab_eyes: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96" fill="none">
  <!-- 饱满立体多面体眼眶（左上青绿亮面，右下玫粉暗面，8 个干净切面） -->
  <polygon points="6,47 26,20 48,16 48,30 31,34 19,47" fill="#88EAE4"/>
  <polygon points="6,47 19,47 31,61 26,74" fill="#52C1BD"/>
  <polygon points="26,74 31,61 48,65 48,79" fill="#2E908F"/>
  <polygon points="48,16 70,20 90,47 77,47 65,34 48,30" fill="#F67A9E"/>
  <polygon points="90,47 77,47 65,61 70,74" fill="#E71C54"/>
  <polygon points="70,74 65,61 48,65 48,79" fill="#B51443"/>
  <polygon points="26,74 48,79 48,86 28,80" fill="#216E71"/>
  <polygon points="48,79 70,74 68,80 48,86" fill="#8B0E34"/>

  <!-- 眼白椭圆与深蓝实心圆瞳孔（无高光） -->
  <ellipse cx="48" cy="47.5" rx="25" ry="17.5" fill="#FFFFFF"/>
  <circle cx="48" cy="47.5" r="10.8" fill="#3A4F8F"/>
</svg>`,

  tab_top: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96" fill="none">
  <!-- 后领深槽 -->
  <polygon points="34,14 48,11 62,14 56,24 48,26 40,24" fill="#1D5F64"/>

  <!-- 左袖与右袖（饱满易辨，左上受光） -->
  <polygon points="34,14 10,27 15,49 29,44 32,29" fill="#88EAE4"/>
  <polygon points="62,14 86,27 81,49 67,44 64,29" fill="#339A98"/>
  <polygon points="86,27 90,34 85,51 81,49" fill="#216F72"/>

  <!-- 衣身主块面（左亮右暗 + 右侧厚度） -->
  <polygon points="34,14 48,25 48,84 25,82 29,44" fill="#59CEC9"/>
  <polygon points="62,14 48,25 48,84 71,82 67,44" fill="#3BA4A1"/>
  <polygon points="67,44 71,82 77,78 73,41" fill="#216F72"/>

  <!-- 领口与胸前玫粉撞色块面 -->
  <polygon points="32,15 48,23 48,30 35,22" fill="#FF7CA6"/>
  <polygon points="64,15 48,23 48,30 61,22" fill="#E71C54"/>
  <polygon points="28,44 48,46 48,57 27,55" fill="#FF7CA6"/>
  <polygon points="48,46 68,44 69,55 48,57" fill="#E71C54"/>

  <!-- 一处克制小高光 -->
  <polygon points="19,25 32,20 28,36 16,38" fill="#FFFFFF" opacity="0.34"/>
</svg>`
});
