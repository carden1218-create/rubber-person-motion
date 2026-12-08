window.SHAHE_ICONS = window.SHAHE_ICONS || {};
Object.assign(window.SHAHE_ICONS, {
  tab_body: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96" fill="none">
  <!-- 极简低模底座（青绿明暗两面） -->
  <polygon points="20,76 48,71 48,84 24,82" fill="#82E3DD"/>
  <polygon points="48,71 76,76 72,82 48,84" fill="#3B9E9C"/>

  <!-- 躯干与斜肩（同线上小人粉色：左上亮、中调、右下暗） -->
  <polygon points="48,40 34,42 20,52 24,76 48,78" fill="#F3A1B2"/>
  <polygon points="48,40 62,42 76,52 72,76 48,78" fill="#E7617C"/>
  <polygon points="62,42 76,52 72,76 64,77 65,54" fill="#CF385E"/>
  <polygon points="34,42 20,52 27,54 38,45" fill="#F8B8C6"/>

  <!-- 头部（光头平滑衔接肩部、无嘴，左亮右暗 4 个主块面） -->
  <polygon points="48,10 36,16 35,34 48,34" fill="#F6B2C1"/>
  <polygon points="48,10 60,16 61,34 48,34" fill="#EE839B"/>
  <polygon points="35,34 48,34 48,42 34,42" fill="#F196AA"/>
  <polygon points="48,34 61,34 62,42 48,42" fill="#DC4B71"/>
  <polygon points="56,14 60,16 61,34 57,34" fill="#CF385E"/>

  <!-- 眼睛（严格对齐线上小人：白椭圆 + 深蓝实心圆瞳孔，无高光） -->
  <ellipse cx="42" cy="24" rx="4.2" ry="4.8" fill="#FFFFFF"/>
  <circle cx="42.2" cy="24" r="2.1" fill="#3A4F8F"/>
  <ellipse cx="54" cy="24" rx="4.2" ry="4.8" fill="#FFFFFF"/>
  <circle cx="53.8" cy="24" r="2.1" fill="#3A4F8F"/>
</svg>`,

  tab_head: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96" fill="none">
  <!-- 底部青绿低模颈托（明暗两面） -->
  <polygon points="24,72 48,66 48,84 28,80" fill="#7DE0DA"/>
  <polygon points="48,66 72,72 68,80 48,84" fill="#379896"/>

  <!-- 3/4 侧视角光头头部（9 个干净平涂多边形，左上受光） -->
  <polygon points="46,12 30,18 32,32 48,28" fill="#F8B9C7"/>
  <polygon points="46,12 64,17 62,30 48,28" fill="#F192A7"/>
  <polygon points="30,18 24,36 33,38 32,32" fill="#F5A7B8"/>
  <polygon points="32,32 48,28 48,54 28,52" fill="#F39DB0"/>
  <polygon points="48,28 62,30 66,54 48,54" fill="#E7617C"/>
  <polygon points="64,17 72,34 66,54 62,30" fill="#CF385E"/>
  <polygon points="28,52 48,54 48,74 33,71" fill="#EE869E"/>
  <polygon points="48,54 66,54 62,72 48,74" fill="#D43F65"/>
  <polygon points="66,54 72,34 69,58 62,72" fill="#B8254D"/>

  <!-- 3/4 视角双眼（白椭圆 + 深蓝实心圆瞳孔，无高光） -->
  <ellipse cx="29.5" cy="39" rx="4.2" ry="6.4" fill="#FFFFFF"/>
  <circle cx="28.4" cy="39" r="2.2" fill="#3A4F8F"/>
  <ellipse cx="43.5" cy="39.5" rx="5.6" ry="6.8" fill="#FFFFFF"/>
  <circle cx="42.4" cy="39.5" r="2.8" fill="#3A4F8F"/>
</svg>`,

  tab_eyes: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96" fill="none">
  <!-- 立体多面体眼眶（左上青绿亮面，右下玫粉暗面，共 8 个干净切面） -->
  <polygon points="10,48 28,24 48,20 48,32 32,36 22,48" fill="#8AEAE4"/>
  <polygon points="10,48 22,48 32,60 28,72" fill="#52C1BD"/>
  <polygon points="28,72 32,60 48,64 48,76" fill="#319291"/>
  <polygon points="48,20 68,24 86,48 74,48 64,36 48,32" fill="#F57A9E"/>
  <polygon points="86,48 74,48 64,60 68,72" fill="#E71C54"/>
  <polygon points="68,72 64,60 48,64 48,76" fill="#B51443"/>
  <!-- 底部厚度棱面 -->
  <polygon points="28,72 48,76 48,82 29,77" fill="#237275"/>
  <polygon points="48,76 68,72 67,77 48,82" fill="#8C0D34"/>

  <!-- 眼白椭圆与深蓝实心圆瞳孔（无高光） -->
  <ellipse cx="48" cy="48" rx="22" ry="15.5" fill="#FFFFFF"/>
  <circle cx="48" cy="48" r="9.4" fill="#3A4F8F"/>
</svg>`,

  tab_top: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96" fill="none">
  <!-- 后领深槽 -->
  <polygon points="36,16 48,14 60,16 55,25 48,27 41,25" fill="#1E6267"/>

  <!-- 左袖与右袖（左上受光，右下背光） -->
  <polygon points="36,16 14,27 18,46 31,42 34,29" fill="#8CEAE4"/>
  <polygon points="60,16 82,27 78,46 65,42 62,29" fill="#369D9B"/>
  <polygon points="82,27 86,33 82,48 78,46" fill="#237275"/>

  <!-- 衣身主块面（左亮右暗 + 右侧厚度） -->
  <polygon points="36,16 48,26 48,80 28,78 31,42" fill="#5ED1CC"/>
  <polygon points="60,16 48,26 48,80 68,78 65,42" fill="#41ABA8"/>
  <polygon points="65,42 68,78 73,75 70,40" fill="#247477"/>

  <!-- 领口与胸前玫粉撞色块面 -->
  <polygon points="34,17 48,24 48,30 36,23" fill="#FF7CA6"/>
  <polygon points="62,17 48,24 48,30 60,23" fill="#E71C54"/>
  <polygon points="30,44 48,46 48,55 29,53" fill="#FF7CA6"/>
  <polygon points="48,46 66,44 67,53 48,55" fill="#E71C54"/>

  <!-- 一处克制小高光 -->
  <polygon points="22,25 34,20 31,34 19,36" fill="#FFFFFF" opacity="0.34"/>
</svg>`
});
