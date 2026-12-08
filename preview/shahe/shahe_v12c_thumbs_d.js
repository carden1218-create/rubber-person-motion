(function () {
  'use strict';

  window.SHAHE_THUMBS = window.SHAHE_THUMBS || {};

  Object.assign(window.SHAHE_THUMBS, {
    // 裤子：休闲裤（象牙白与浅青灰折裥直筒裤 + 墨黑腰带 + 青绿扣环）
    thumb_pants_chinos:
      '<svg viewBox="0 0 160 160" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
        '<polygon points="36,142 124,142 132,149 28,149" fill="#26242B" opacity="0.16"/>' +
        // 左裤腿（象牙白亮面 + 浅灰折裥）
        '<polygon points="40,36 80,36 80,74 70,140 38,140" fill="#F6F3EE"/>' +
        '<polygon points="56,36 72,36 66,140 52,140" fill="#E6E0D6"/>' +
        // 右裤腿（微暗灰白刻面）
        '<polygon points="80,36 120,36 122,140 90,140 80,74" fill="#DDD7CE"/>' +
        '<polygon points="94,36 110,36 112,140 98,140" fill="#CCC5BA"/>' +
        // 墨黑编织腰带 + 青绿方扣 + 珊瑚红腰袢
        '<polygon points="40,22 120,22 120,38 40,38" fill="#26242B"/>' +
        '<polygon points="71,20 89,20 89,40 71,40" fill="#3FB5AE"/>' +
        '<polygon points="76,25 84,25 84,35 76,35" fill="#26242B"/>' +
        '<polygon points="52,20 58,20 58,40 52,40" fill="#FF6B57"/>' +
        // 两侧斜插袋折影
        '<polygon points="40,42 54,42 42,64" fill="#C4BDB2"/>' +
        '<polygon points="120,42 106,42 118,64" fill="#B5AEA2"/>' +
        // 裤脚微收折边（青绿内衬细节）
        '<polygon points="38,134 70,134 70,142 38,142" fill="#3FB5AE"/>' +
        '<polygon points="90,134 122,134 122,142 90,142" fill="#247D78"/>' +
      '</svg>',

    // 鞋：运动鞋（真，粉色低多边形厚底潮鞋 + 象牙白中底 + 青绿折线 + 珊瑚红鞋舌）
    thumb_sneakers:
      '<svg viewBox="0 0 160 160" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
        '<polygon points="16,120 144,120 150,130 10,130" fill="#26242B" opacity="0.18"/>' +
        // 墨黑防滑外底 + 象牙白雕塑厚中底
        '<polygon points="16,112 144,112 140,122 20,122" fill="#26242B"/>' +
        '<polygon points="14,98 146,98 144,112 16,112" fill="#F6F3EE"/>' +
        '<polygon points="86,98 146,98 144,112 86,112" fill="#E3DDD4"/>' +
        // 粉色刻面鞋身
        '<polygon points="22,98 28,50 58,60 94,78 140,86 146,98" fill="#F28CA6"/>' +
        '<polygon points="58,60 94,78 140,86 146,98 76,98" fill="#E8628A"/>' +
        // 墨黑后跟稳定片与鞋领
        '<polygon points="22,98 26,68 46,74 44,98" fill="#26242B"/>' +
        '<polygon points="28,50 50,46 62,62 36,62" fill="#26242B"/>' +
        // 珊瑚红高立鞋舌
        '<polygon points="56,58 72,42 86,58 72,70" fill="#FF6B57"/>' +
        // 青绿折线飞翼侧标
        '<polygon points="50,84 82,68 78,84 106,82 74,95 78,86" fill="#3FB5AE"/>' +
        // 象牙白粗鞋带斜条
        '<polygon points="78,65 92,60 96,65 82,70" fill="#F6F3EE"/>' +
        '<polygon points="90,72 104,67 108,72 94,77" fill="#F6F3EE"/>' +
      '</svg>',

    // 鞋：短靴（墨黑硬朗机能短靴 + 珊瑚红锯齿厚底 + 青绿侧松紧片 + 粉色鞋提）
    thumb_shoes_boots:
      '<svg viewBox="0 0 160 160" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
        '<polygon points="24,132 140,132 146,140 18,140" fill="#26242B" opacity="0.18"/>' +
        // 粉色后跟鞋提环
        '<polygon points="26,30 42,26 44,44 28,44" fill="#E8628A"/>' +
        // 靴筒与鞋面（墨黑 + 炭灰双面刻面）
        '<polygon points="32,36 78,36 86,78 134,94 138,112 28,112" fill="#26242B"/>' +
        '<polygon points="32,36 58,36 62,84 28,112" fill="#3E3B4A"/>' +
        '<polygon points="86,78 134,94 138,112 88,112" fill="#353240"/>' +
        // 侧边青绿切尔西弹性插片
        '<polygon points="44,46 66,46 68,86 46,86" fill="#3FB5AE"/>' +
        '<polygon points="56,46 66,46 68,86 56,86" fill="#247D78"/>' +
        // 珊瑚红厚沿条 + 墨黑厚齿底
        '<polygon points="26,110 140,110 138,120 28,120" fill="#FF6B57"/>' +
        '<polygon points="26,120 74,120 72,134 28,134" fill="#26242B"/>' +
        '<polygon points="88,120 138,120 134,132 90,132" fill="#26242B"/>' +
        // 鞋头象牙白硬朗反光切面
        '<polygon points="104,92 126,97 122,104 100,99" fill="#F6F3EE" opacity="0.65"/>' +
      '</svg>',

    // 鞋：乐福鞋（青绿几何皮面 + 象牙白马鞍带 + 珊瑚红硬币菱标 + 粉色沿边）
    thumb_shoes_loafers:
      '<svg viewBox="0 0 160 160" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
        '<polygon points="18,120 144,120 150,128 12,128" fill="#26242B" opacity="0.16"/>' +
        // 墨黑方跟与薄底 + 粉色沿条
        '<polygon points="18,108 62,108 60,122 20,122" fill="#26242B"/>' +
        '<polygon points="60,108 142,108 138,118 60,118" fill="#26242B"/>' +
        '<polygon points="18,102 144,102 142,109 18,109" fill="#E8628A"/>' +
        // 青绿刻面乐福鞋身
        '<polygon points="20,102 26,64 56,74 78,60 138,84 144,102" fill="#3FB5AE"/>' +
        '<polygon points="78,60 138,84 144,102 76,102" fill="#247D78"/>' +
        // 鞋口内衬（墨黑）
        '<polygon points="34,66 74,62 66,76 38,76" fill="#26242B"/>' +
        // 象牙白横跨马鞍饰带
        '<polygon points="68,66 96,74 88,102 62,102" fill="#F6F3EE"/>' +
        '<polygon points="82,70 96,74 88,102 76,102" fill="#E4DDD4"/>' +
        // 马鞍带上的珊瑚红几何“硬币”菱形
        '<polygon points="79,76 87,84 79,92 71,84" fill="#FF6B57"/>' +
      '</svg>',

    // 配饰：针织围巾（真，珊瑚红与粉色几何拼色围巾 + 青绿条纹 + 象牙白流苏）
    thumb_scarf:
      '<svg viewBox="0 0 160 160" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
        '<polygon points="36,136 124,136 130,144 30,144" fill="#26242B" opacity="0.14"/>' +
        // 左侧垂带（粉色 + 青绿横条）
        '<polygon points="44,58 76,62 68,128 36,122" fill="#F28CA6"/>' +
        '<polygon points="41,92 72,96 70,110 39,106" fill="#3FB5AE"/>' +
        // 右侧垂带（珊瑚红 + 墨黑斜纹）
        '<polygon points="84,60 116,56 124,132 92,136" fill="#FF6B57"/>' +
        '<polygon points="90,98 120,94 122,110 92,114" fill="#26242B"/>' +
        // 象牙白几何流苏
        '<polygon points="36,122 68,128 66,140 34,134" fill="#F6F3EE"/>' +
        '<polygon points="92,136 124,132 126,144 94,148" fill="#F6F3EE"/>' +
        // 颈部粗厚立体围环（粉红与深粉刻面）
        '<polygon points="24,42 80,26 136,42 128,72 80,82 32,72" fill="#E8628A"/>' +
        '<polygon points="24,42 80,26 80,82 32,72" fill="#F6A4BA"/>' +
        // 围环斜条装饰
        '<polygon points="46,35 64,31 58,77 42,74" fill="#3FB5AE"/>' +
        '<polygon points="96,31 114,35 110,74 92,78" fill="#FF6B57"/>' +
        // 中央交叉折结
        '<polygon points="66,44 94,44 90,78 70,78" fill="#26242B"/>' +
        '<polygon points="72,50 88,50 86,72 74,72" fill="#7ED8D2"/>' +
      '</svg>',

    // 配饰：手表（八角刻面潮流腕表，青黑表带 + 粉色表圈 + 象牙白表盘 + 珊瑚红指针）
    thumb_acc_watch:
      '<svg viewBox="0 0 160 160" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
        '<polygon points="56,142 104,142 110,148 50,148" fill="#26242B" opacity="0.14"/>' +
        // 上下墨黑与青绿分段表带
        '<polygon points="58,14 102,14 98,52 62,52" fill="#26242B"/>' +
        '<polygon points="66,14 94,14 92,46 68,46" fill="#3FB5AE"/>' +
        '<polygon points="62,108 98,108 102,146 58,146" fill="#26242B"/>' +
        '<polygon points="68,114 92,114 94,146 66,146" fill="#247D78"/>' +
        // 右侧珊瑚红旋钮表冠
        '<polygon points="114,72 124,72 124,88 114,88" fill="#FF6B57"/>' +
        // 八角表壳（墨黑外框 + 粉色内圈）
        '<polygon points="62,44 98,44 116,62 116,98 98,116 62,116 44,98 44,62" fill="#26242B"/>' +
        '<polygon points="66,50 94,50 110,66 110,94 94,110 66,110 50,94 50,66" fill="#E8628A"/>' +
        // 象牙白八角表盘
        '<polygon points="68,56 92,56 104,68 104,92 92,104 68,104 56,92 56,68" fill="#F6F3EE"/>' +
        // 四个主刻度
        '<polygon points="78,58 82,58 82,65 78,65" fill="#26242B"/>' +
        '<polygon points="78,95 82,95 82,102 78,102" fill="#26242B"/>' +
        '<polygon points="58,78 65,78 65,82 58,82" fill="#26242B"/>' +
        '<polygon points="95,78 102,78 102,82 95,82" fill="#26242B"/>' +
        // 珊瑚红分针与墨黑时针
        '<polygon points="78,80 82,80 82,64 78,64" fill="#26242B"/>' +
        '<polygon points="80,78 96,70 98,74 82,82" fill="#FF6B57"/>' +
        '<polygon points="80,76 84,80 80,84 76,80" fill="#26242B"/>' +
      '</svg>',

    // 配饰：项链（折线墨黑挂绳 + 青绿刻面玉石菱坠 + 珊瑚红盘结珠）
    thumb_acc_necklace:
      '<svg viewBox="0 0 160 160" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
        '<polygon points="54,138 106,138 112,145 48,145" fill="#26242B" opacity="0.14"/>' +
        // 几何折角挂链
        '<polygon points="44,18 52,18 56,56 80,82 74,88 48,60" fill="#26242B"/>' +
        '<polygon points="116,18 108,18 104,56 80,82 86,88 112,60" fill="#3E3B4A"/>' +
        // 颈链装饰小珠（粉色 + 青绿）
        '<polygon points="50,52 58,52 58,60 50,60" fill="#F28CA6"/>' +
        '<polygon points="102,52 110,52 110,60 102,60" fill="#F28CA6"/>' +
        // 珊瑚红中国结扣珠
        '<polygon points="73,74 87,74 89,86 71,86" fill="#FF6B57"/>' +
        '<polygon points="76,77 84,77 84,83 76,83" fill="#F6F3EE"/>' +
        // 主吊坠：青绿低多边形菱形玉佩
        '<polygon points="80,84 104,110 80,140 56,110" fill="#3FB5AE"/>' +
        '<polygon points="80,84 104,110 80,140" fill="#247D78"/>' +
        '<polygon points="80,94 94,110 80,128 66,110" fill="#7ED8D2"/>' +
        '<polygon points="80,94 94,110 80,128" fill="#3FB5AE"/>' +
        // 吊坠中心粉色星菱
        '<polygon points="80,104 86,110 80,116 74,110" fill="#E8628A"/>' +
      '</svg>',

    // 配饰：托特包（象牙白帆布刻面包身 + 青绿拼色底 + 粉色前袋 + 珊瑚红菱形贴标）
    thumb_acc_bag:
      '<svg viewBox="0 0 160 160" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
        '<polygon points="28,136 132,136 140,144 20,144" fill="#26242B" opacity="0.16"/>' +
        // 墨黑立体双提手
        '<polygon points="54,54 54,24 106,24 106,54 96,54 96,34 64,34 64,54" fill="#26242B"/>' +
        '<polygon points="62,54 62,32 98,32 98,54 90,54 90,40 70,40 70,54" fill="#3E3B4A"/>' +
        // 托特包主体（象牙白帆布刻面）
        '<polygon points="30,52 130,52 124,136 36,136" fill="#F6F3EE"/>' +
        '<polygon points="80,52 130,52 124,136 80,136" fill="#E6E0D6"/>' +
        // 青绿撞色包底加固层
        '<polygon points="34,104 126,104 124,136 36,136" fill="#3FB5AE"/>' +
        '<polygon points="80,104 126,104 124,136 80,136" fill="#247D78"/>' +
        // 粉色外贴口袋
        '<polygon points="48,70 112,70 110,114 50,114" fill="#F28CA6"/>' +
        '<polygon points="80,70 112,70 110,114 80,114" fill="#E8628A"/>' +
        // 珊瑚红路牌菱形贴纸徽章
        '<polygon points="80,80 92,92 80,104 68,92" fill="#FF6B57"/>' +
        '<polygon points="80,86 86,92 80,98 74,92" fill="#F6F3EE"/>' +
        // 包口墨黑压边条
        '<polygon points="30,52 130,52 129,59 31,59" fill="#26242B"/>' +
      '</svg>'
  });
})();
