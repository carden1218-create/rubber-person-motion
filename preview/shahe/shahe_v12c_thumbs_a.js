(function () {
  'use strict';

  window.SHAHE_THUMBS = window.SHAHE_THUMBS || {};

  Object.assign(window.SHAHE_THUMBS, {
    // 体型：标准（粉色刻面小人半身轮廓，匀称肩宽）
    thumb_body_std:
      '<svg viewBox="0 0 160 160" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
        // 沙盘底座片
        '<polygon points="34,138 126,138 134,148 26,148" fill="#3FB5AE" opacity="0.32"/>' +
        '<polygon points="44,134 116,134 122,141 38,141" fill="#26242B" opacity="0.14"/>' +
        // 手臂外侧刻面
        '<polygon points="36,92 48,80 54,138 38,138" fill="#F28CA6"/>' +
        '<polygon points="124,92 112,80 106,138 122,138" fill="#D9537B"/>' +
        // 躯干左右明暗平涂刻面
        '<polygon points="48,80 80,76 80,138 50,138" fill="#F7A7BC"/>' +
        '<polygon points="80,76 112,80 110,138 80,138" fill="#E8628A"/>' +
        // 颈部与锁骨暗面
        '<polygon points="64,66 80,70 96,66 98,79 80,84 62,79" fill="#DC5980"/>' +
        // 头部低多边形光头刻面
        '<polygon points="62,36 80,22 80,72 64,68 59,52" fill="#F9BACB"/>' +
        '<polygon points="80,22 98,36 101,52 96,68 80,72" fill="#F28CA6"/>' +
        '<polygon points="62,36 80,22 72,38" fill="#FDD0DD"/>' +
        '<polygon points="80,22 98,36 90,40 80,31" fill="#E8628A"/>' +
        // v89 双眼（白色刻面眼白 + 深蓝瞳孔）
        '<polygon points="65,42 74,40 77,47 74,54 66,53 63,47" fill="#F6F3EE"/>' +
        '<polygon points="86,40 95,42 97,47 94,53 86,54 83,47" fill="#F6F3EE"/>' +
        '<polygon points="68,44 73,44 74,49 70,51 67,48" fill="#2E4A85"/>' +
        '<polygon points="87,44 92,44 93,48 90,51 86,49" fill="#2E4A85"/>' +
        // 底座标准刻度点
        '<polygon points="75,142 85,142 80,147" fill="#FF6B57"/>' +
      '</svg>',

    // 体型：偏瘦（修长细窄肩线与纤细躯干）
    thumb_body_slim:
      '<svg viewBox="0 0 160 160" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
        '<polygon points="46,138 114,138 120,148 40,148" fill="#3FB5AE" opacity="0.32"/>' +
        '<polygon points="54,134 106,134 111,141 49,141" fill="#26242B" opacity="0.14"/>' +
        // 修长细臂
        '<polygon points="50,90 59,80 61,138 51,138" fill="#F28CA6"/>' +
        '<polygon points="110,90 101,80 99,138 109,138" fill="#D9537B"/>' +
        // 纤细躯干
        '<polygon points="58,80 80,77 80,138 60,138" fill="#F7A7BC"/>' +
        '<polygon points="80,77 102,80 100,138 80,138" fill="#E8628A"/>' +
        // 细长颈部
        '<polygon points="69,63 80,66 91,63 93,79 80,83 67,79" fill="#DC5980"/>' +
        // 偏窄头部刻面
        '<polygon points="65,31 80,18 80,67 67,64 63,48" fill="#F9BACB"/>' +
        '<polygon points="80,18 95,31 97,48 93,64 80,67" fill="#F28CA6"/>' +
        '<polygon points="65,31 80,18 73,34" fill="#FDD0DD"/>' +
        // v89 双眼
        '<polygon points="67,38 75,37 77,43 74,49 68,48 66,43" fill="#F6F3EE"/>' +
        '<polygon points="85,37 93,38 94,43 92,48 86,49 83,43" fill="#F6F3EE"/>' +
        '<polygon points="70,40 74,40 74.5,45 71,46.5 69,44" fill="#2E4A85"/>' +
        '<polygon points="86,40 90,40 91,44 89,46.5 85.5,45" fill="#2E4A85"/>' +
        // 纵向拉长提示微标
        '<polygon points="80,10 84,15 76,15" fill="#3FB5AE"/>' +
      '</svg>',

    // 体型：壮实（宽阔棱角肩部 + 厚实胸膛与粗壮手臂）
    thumb_body_strong:
      '<svg viewBox="0 0 160 160" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
        '<polygon points="22,138 138,138 146,148 14,148" fill="#3FB5AE" opacity="0.32"/>' +
        '<polygon points="30,134 130,134 136,141 24,141" fill="#26242B" opacity="0.14"/>' +
        // 粗壮双臂刻面
        '<polygon points="22,92 38,74 48,138 26,138" fill="#F28CA6"/>' +
        '<polygon points="138,92 122,74 112,138 134,138" fill="#D24973"/>' +
        // 宽厚倒梯形躯干
        '<polygon points="38,74 80,70 80,138 44,138" fill="#F7A7BC"/>' +
        '<polygon points="80,70 122,74 116,138 80,138" fill="#E8628A"/>' +
        '<polygon points="44,74 80,92 116,74 112,102 80,108 48,102" fill="#F28CA6" opacity="0.55"/>' +
        // 粗壮颈部
        '<polygon points="60,64 80,68 100,64 104,76 80,82 56,76" fill="#DC5980"/>' +
        // 扎实头部刻面
        '<polygon points="61,38 80,25 80,70 63,67 58,53" fill="#F9BACB"/>' +
        '<polygon points="80,25 99,38 102,53 97,67 80,70" fill="#F28CA6"/>' +
        '<polygon points="61,38 80,25 71,40" fill="#FDD0DD"/>' +
        // v89 双眼
        '<polygon points="65,44 74,42 77,48 74,55 66,54 63,48" fill="#F6F3EE"/>' +
        '<polygon points="86,42 95,44 97,48 94,54 86,55 83,48" fill="#F6F3EE"/>' +
        '<polygon points="68,46 73,46 74,50.5 70,52 67,49.5" fill="#2E4A85"/>' +
        '<polygon points="87,46 92,46 93,49.5 90,52 86,50.5" fill="#2E4A85"/>' +
        // 宽肩珊瑚红侧标
        '<polygon points="15,82 22,78 22,86" fill="#FF6B57"/>' +
        '<polygon points="145,82 138,78 138,86" fill="#FF6B57"/>' +
      '</svg>',

    // 发型：短发（真，利落刻面短发 + 淡粉面模 + 珊瑚红发卡）
    thumb_hair:
      '<svg viewBox="0 0 160 160" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
        '<polygon points="48,136 112,136 120,144 40,144" fill="#26242B" opacity="0.14"/>' +
        // 淡粉人台面颊底模
        '<polygon points="52,72 108,72 104,116 80,134 56,116" fill="#F6B8C8"/>' +
        '<polygon points="80,72 108,72 104,116 80,134" fill="#EDA0B6"/>' +
        // 墨黑短发主体（棱角碎刘海与耳侧鬓角）
        '<polygon points="38,76 42,42 64,22 98,22 120,44 122,78 108,86 104,64 88,58 76,66 64,58 54,68 50,86" fill="#26242B"/>' +
        // 顶面高光刻面
        '<polygon points="42,42 64,22 84,22 72,44 50,52" fill="#433F52"/>' +
        '<polygon points="84,22 98,22 114,42 96,48 78,36" fill="#353242"/>' +
        // 刘海锯齿层次刻面
        '<polygon points="54,54 68,44 74,64 62,60" fill="#4D485E"/>' +
        '<polygon points="74,44 92,42 96,62 82,56" fill="#3D394A"/>' +
        // 耳侧鬓角挑染青绿边 + 珊瑚红斜发卡
        '<polygon points="40,76 50,70 52,92 43,90" fill="#3FB5AE"/>' +
        '<polygon points="94,46 111,40 113,47 96,53" fill="#FF6B57"/>' +
        '<polygon points="96,49 101,47 102,51 97,53" fill="#F6F3EE"/>' +
      '</svg>',

    // 发型：长发（垂坠披肩刻面长直发 + 粉色中分高光带）
    thumb_hair_long:
      '<svg viewBox="0 0 160 160" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
        '<polygon points="34,140 126,140 132,147 28,147" fill="#26242B" opacity="0.14"/>' +
        // 背后长发垂片
        '<polygon points="34,54 126,54 134,136 106,142 54,142 26,136" fill="#26242B"/>' +
        '<polygon points="26,136 34,54 54,58 46,140" fill="#3C374A"/>' +
        '<polygon points="106,142 108,58 126,54 134,136" fill="#1E1C23"/>' +
        // 面颊底模
        '<polygon points="56,64 104,64 100,108 80,124 60,108" fill="#F6B8C8"/>' +
        '<polygon points="80,64 104,64 100,108 80,124" fill="#EDA0B6"/>' +
        // 顶部中分长刘海
        '<polygon points="34,54 52,22 80,18 80,52 54,68 46,96 34,90" fill="#383446"/>' +
        '<polygon points="80,18 108,22 126,54 126,90 114,96 106,68 80,52" fill="#26242B"/>' +
        '<polygon points="52,22 80,18 76,36 46,44" fill="#4D485E"/>' +
        // 发尾青绿与粉色层次反光切面
        '<polygon points="36,112 48,108 46,136 30,134" fill="#E8628A"/>' +
        '<polygon points="112,110 124,114 128,134 114,138" fill="#3FB5AE"/>' +
        // 顶心小星标发饰
        '<polygon points="80,19 84,25 80,31 76,25" fill="#F6F3EE"/>' +
      '</svg>',

    // 发型：卷发（蓬松多面体波浪卷 + 青绿折角发带）
    thumb_hair_curly:
      '<svg viewBox="0 0 160 160" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
        '<polygon points="34,136 126,136 132,144 28,144" fill="#26242B" opacity="0.14"/>' +
        // 左侧叠层几何卷簇
        '<polygon points="24,62 42,38 60,52 52,82 30,84" fill="#3B3749"/>' +
        '<polygon points="22,86 48,76 58,104 42,126 24,112" fill="#26242B"/>' +
        // 右侧叠层几何卷簇
        '<polygon points="136,62 118,38 100,52 108,82 130,84" fill="#26242B"/>' +
        '<polygon points="138,86 112,76 102,104 118,126 136,112" fill="#353142"/>' +
        // 头顶蓬松多面发冠
        '<polygon points="40,44 62,18 98,18 120,44 104,64 56,64" fill="#26242B"/>' +
        '<polygon points="48,38 68,20 90,26 76,46 54,48" fill="#4E4960"/>' +
        // 面颊底模
        '<polygon points="56,64 104,64 100,108 80,124 60,108" fill="#F6B8C8"/>' +
        '<polygon points="80,64 104,64 100,108 80,124" fill="#EDA0B6"/>' +
        // 青绿折角发带 + 珊瑚红结扣
        '<polygon points="44,48 80,38 116,48 112,57 80,48 48,57" fill="#3FB5AE"/>' +
        '<polygon points="80,38 116,48 112,57 80,48" fill="#247D78"/>' +
        '<polygon points="73,37 87,37 85,48 75,48" fill="#FF6B57"/>' +
        // 卷发亮面切角
        '<polygon points="28,96 42,92 44,106 32,110" fill="#524D64"/>' +
        '<polygon points="116,94 130,98 126,110 114,106" fill="#464257"/>' +
      '</svg>',

    // 发型：马尾（高扎侧甩刻面大马尾 + 珊瑚红发圈）
    thumb_hair_ponytail:
      '<svg viewBox="0 0 160 160" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
        '<polygon points="40,138 128,138 136,145 34,145" fill="#26242B" opacity="0.14"/>' +
        // 向右上方甩出的立体刻面大马尾
        '<polygon points="94,34 128,26 146,56 140,106 118,128 116,86 106,56" fill="#26242B"/>' +
        '<polygon points="98,34 128,26 142,56 122,64 108,48" fill="#49445B"/>' +
        '<polygon points="122,64 142,56 140,106 122,114" fill="#363244"/>' +
        '<polygon points="118,96 134,92 126,122 118,128" fill="#E8628A"/>' +
        // 面颊底模（略偏左平衡构图）
        '<polygon points="44,68 94,68 90,112 69,128 48,112" fill="#F6B8C8"/>' +
        '<polygon points="69,68 94,68 90,112 69,128" fill="#EDA0B6"/>' +
        // 贴头皮利落发冠
        '<polygon points="34,74 38,38 64,22 92,26 102,48 94,74 84,60 66,56 48,66" fill="#26242B"/>' +
        '<polygon points="38,38 64,22 84,26 68,46 44,54" fill="#433F52"/>' +
        // 珊瑚红与象牙白发圈结
        '<polygon points="88,28 104,24 108,42 94,46" fill="#FF6B57"/>' +
        '<polygon points="94,26 104,24 106,33 96,35" fill="#F6F3EE"/>' +
      '</svg>',

    // 帽子：棒球帽（真，3/4 视角低多边形鸭舌帽，青绿帽冠 + 墨黑大帽檐 + 珊瑚红顶扣）
    thumb_cap:
      '<svg viewBox="0 0 160 160" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
        // 桌面硬投影
        '<polygon points="26,118 134,110 144,122 36,130" fill="#26242B" opacity="0.18"/>' +
        // 帽冠左前亮面（青绿）
        '<polygon points="24,96 34,54 74,36 86,94" fill="#3FB5AE"/>' +
        '<polygon points="34,54 74,36 78,62 42,74" fill="#7ED8D2"/>' +
        // 帽冠右侧暗面（深青绿）
        '<polygon points="74,36 112,48 122,88 86,94" fill="#247D78"/>' +
        // 粉色侧片撞色拼块
        '<polygon points="24,96 42,74 78,62 86,94" fill="#F28CA6"/>' +
        '<polygon points="24,96 56,88 86,94 64,104 28,104" fill="#E8628A"/>' +
        // 向前右侧伸出的硬朗墨黑帽檐
        '<polygon points="56,92 146,84 136,112 72,116" fill="#26242B"/>' +
        '<polygon points="78,90 146,84 140,98 84,102" fill="#3E3B4B"/>' +
        // 帽檐底沿珊瑚红细条
        '<polygon points="72,112 136,108 134,113 74,117" fill="#FF6B57"/>' +
        // 帽顶珊瑚红纽扣
        '<polygon points="67,31 81,31 82,39 66,39" fill="#FF6B57"/>' +
        // 前片象牙白几何徽章
        '<polygon points="62,58 74,52 78,66 66,72" fill="#F6F3EE"/>' +
        '<polygon points="67,60 72,58 73,64 68,66" fill="#26242B"/>' +
      '</svg>'
  });
})();
