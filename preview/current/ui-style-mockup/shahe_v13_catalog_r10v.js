/* 沙河造人台 v13 r10e — 女生服饰/发型目录与棱面矢量缩略图扩展（在 shahe_v12b_catalog_r9p.js 之后、main 之前加载） */

(function () {
  var catalog = window.SHAHE_CATALOG;
  if (catalog && Array.isArray(catalog.ITEMS)) {
    var existingKeys = new Set(catalog.ITEMS.map(function (it) { return it && it.key; }));
    var additions = [
      { index: 42, key: 'dress_long',     slot: 'top',    name: '长裙' },
      { index: 43, key: 'skirt_pleated',  slot: 'bottom', name: '百褶短裙' },
      { index: 44, key: 'dress_ruqun',    slot: 'top',    name: '交领襦裙' },
      { index: 45, key: 'hair_buns',      slot: 'hair',   name: '双髻' },
      { index: 46, key: 'hair_bob',       slot: 'hair',   name: '波波头' },
      { index: 47, key: 'hair_ponytail',  slot: 'hair',   name: '高马尾' },
      { index: 48, key: 'hair_longbangs', slot: 'hair',   name: '齐刘海长发' },
      { index: 49, key: 'hair_buzz',      slot: 'hair',   name: '寸头' },
      { index: 50, key: 'hair_spiky',     slot: 'hair',   name: '刺猬头' },
      { index: 51, key: 'hair_sidepart',  slot: 'hair',   name: '侧分短发' },
      { index: 52, key: 'hair_slick',     slot: 'hair',   name: '背头' },
      { index: 53, key: 'hair_midpart',   slot: 'hair',   name: '中分短发' },
      { index: 54, key: 'hair_curly',     slot: 'hair',   name: '卷发' }
    ];
    for (var i = 0; i < additions.length; i++) {
      if (!existingKeys.has(additions[i].key)) {
        catalog.ITEMS.push(additions[i]);
      }
    }

    if (Array.isArray(catalog.TAB_GROUPS)) {
      // 1: 头部 -> 发型组替换为 6 张卡片
      var headGroups = catalog.TAB_GROUPS[1];
      if (Array.isArray(headGroups)) {
        for (var h = 0; h < headGroups.length; h++) {
          if (headGroups[h] && headGroups[h].groupKey === 'hair') {
            headGroups[h].cards = [
              { id: 'hair_none',      label: '光头',       thumb: 'thumb_hair_bald',      action: 'clearSlot', slot: 'hair' },
              { id: 'hair_short',     label: '短发',       thumb: 'thumb_hair_short',     itemIndex: 7 },
              { id: 'hair_buzz',      label: '寸头',       thumb: 'thumb_hair_buzz',      itemIndex: 49 },
              { id: 'hair_spiky',     label: '刺猬头',     thumb: 'thumb_hair_spiky',     itemIndex: 50 },
              { id: 'hair_sidepart',  label: '侧分短发',   thumb: 'thumb_hair_sidepart',  itemIndex: 51 },
              { id: 'hair_slick',     label: '背头',       thumb: 'thumb_hair_slick',     itemIndex: 52 },
              { id: 'hair_midpart',   label: '中分短发',   thumb: 'thumb_hair_midpart',   itemIndex: 53 },
              { id: 'hair_curly',     label: '卷发',       thumb: 'thumb_hair_curly',     itemIndex: 54 },
              { id: 'hair_buns',      label: '双髻',       thumb: 'thumb_hair_buns',      itemIndex: 45 },
              { id: 'hair_bob',       label: '波波头',     thumb: 'thumb_hair_bob',       itemIndex: 46 },
              { id: 'hair_ponytail',  label: '高马尾',     thumb: 'thumb_hair_ponytail',  itemIndex: 47 },
              { id: 'hair_longbangs', label: '齐刘海长发', thumb: 'thumb_hair_longbangs', itemIndex: 48 }
            ];
            break;
          }
        }
      }

      // 3: 上衣组过滤瘦身 + 末尾追加 长裙(42)
      var topGroups = catalog.TAB_GROUPS[3];
      if (Array.isArray(topGroups) && topGroups[0] && Array.isArray(topGroups[0].cards)) {
        var removedTops = { top_crew: 1, top_cardigan: 1, top_vest: 1 };
        topGroups[0].cards = topGroups[0].cards.filter(function (c) { return c && !removedTops[c.id]; });
        var topCards = topGroups[0].cards;
        if (!topCards.some(function (c) { return c.id === 'top_dress_long'; })) {
          topCards.push({ id: 'top_dress_long', label: '长裙', thumb: 'thumb_dress_long', itemIndex: 42 });
        }
      }

      // 4: 裤子组过滤瘦身 + 末尾追加 百褶短裙(43)
      var bottomGroups = catalog.TAB_GROUPS[4];
      if (Array.isArray(bottomGroups) && bottomGroups[0] && Array.isArray(bottomGroups[0].cards)) {
        var removedPants = { pants_chinos: 1, pants_cord: 1, pants_jogger: 1, pants_flare: 1 };
        bottomGroups[0].cards = bottomGroups[0].cards.filter(function (c) { return c && !removedPants[c.id]; });
        var bottomCards = bottomGroups[0].cards;
        if (!bottomCards.some(function (c) { return c.id === 'pants_skirt_pleated'; })) {
          bottomCards.push({ id: 'pants_skirt_pleated', label: '百褶短裙', thumb: 'thumb_skirt_pleated', itemIndex: 43 });
        }
      }

      // 5: 鞋组过滤瘦身
      var shoeGroups = catalog.TAB_GROUPS[5];
      if (Array.isArray(shoeGroups) && shoeGroups[0] && Array.isArray(shoeGroups[0].cards)) {
        var removedShoes = { shoes_canvas: 1, shoes_basketball: 1, shoes_loafers: 1 };
        shoeGroups[0].cards = shoeGroups[0].cards.filter(function (c) { return c && !removedShoes[c.id]; });
      }

      // 6: 配饰组过滤瘦身
      var accGroups = catalog.TAB_GROUPS[6];
      if (Array.isArray(accGroups) && accGroups[0] && Array.isArray(accGroups[0].cards)) {
        accGroups[0].cards = accGroups[0].cards.filter(function (c) { return c && c.id !== 'acc_bracelet'; });
      }

      // 7: 颜色组过滤瘦身（去掉彩虹、粉青渐层，保留 6 色）
      var colorGroups = catalog.TAB_GROUPS[7];
      if (Array.isArray(colorGroups) && colorGroups[0] && Array.isArray(colorGroups[0].cards)) {
        colorGroups[0].cards = colorGroups[0].cards.filter(function (c) {
          return c && c.id !== 'col_rainbow' && c.id !== 'col_gradient';
        });
      }
    }
  }

  window.SHAHE_THUMBS = window.SHAHE_THUMBS || {};
  Object.assign(window.SHAHE_THUMBS, {
    // 长裙：青灰连衣长裙，收腰 A 字大裙摆，11 个多边形
    thumb_dress_long: '<svg viewBox="0 0 160 160" fill="none" xmlns="http://www.w3.org/2000/svg">' +
      '<polygon points="64,26 80,31 96,26 106,38 98,54 62,54 54,38" fill="#6F9A9D"/>' +
      '<polygon points="54,38 62,54 50,58 44,44" fill="#5B8487"/>' +
      '<polygon points="106,38 116,44 110,58 98,54" fill="#537A7D"/>' +
      '<polygon points="62,54 80,54 80,70 64,70" fill="#7CA7AA"/>' +
      '<polygon points="80,54 98,54 96,70 80,70" fill="#638D90"/>' +
      '<polygon points="63,69 97,69 98,76 62,76" fill="#E8DFCE"/>' +
      '<polygon points="62,76 80,76 68,138 40,136" fill="#78A3A6"/>' +
      '<polygon points="80,76 98,76 120,136 92,138" fill="#5A8386"/>' +
      '<polygon points="68,76 92,76 94,140 66,140" fill="#6B9699"/>' +
      '<polygon points="66,133 94,133 94,140 66,140" fill="#4D7376"/>' +
      '<polygon points="40,130 66,133 66,140 40,136" fill="#5B8487"/>' +
      '</svg>',

    // 百褶短裙：靛灰高腰棱面百褶裙 + 浅米裙边，13 个多边形
    thumb_skirt_pleated: '<svg viewBox="0 0 160 160" fill="none" xmlns="http://www.w3.org/2000/svg">' +
      '<polygon points="52,44 108,44 110,56 50,56" fill="#324258"/>' +
      '<polygon points="50,56 64,56 54,116 34,114" fill="#4B607D"/>' +
      '<polygon points="64,56 72,56 66,118 54,116" fill="#374861"/>' +
      '<polygon points="72,56 80,56 80,119 66,118" fill="#536A88"/>' +
      '<polygon points="80,56 88,56 94,118 80,119" fill="#3C4E68"/>' +
      '<polygon points="88,56 96,56 106,116 94,118" fill="#4B607D"/>' +
      '<polygon points="96,56 110,56 126,114 106,116" fill="#324258"/>' +
      '<polygon points="34,108 54,110 54,116 34,114" fill="#E6DFCF"/>' +
      '<polygon points="54,110 66,112 66,118 54,116" fill="#CFC6B3"/>' +
      '<polygon points="66,112 80,113 80,119 66,118" fill="#EDE6D7"/>' +
      '<polygon points="80,113 94,112 94,118 80,119" fill="#D5CCB9"/>' +
      '<polygon points="94,112 126,108 126,114 94,118" fill="#C4BBA7"/>' +
      '</svg>',

    // 交领襦裙：米白交领右衽上襦 + 朱砂系带 + 靛青高腰长裙，14 个多边形
    thumb_dress_ruqun: '<svg viewBox="0 0 160 160" fill="none" xmlns="http://www.w3.org/2000/svg">' +
      '<polygon points="62,28 80,36 98,28 112,42 102,64 58,64 48,42" fill="#EFE9DC"/>' +
      '<polygon points="48,42 58,64 42,72 34,54" fill="#DDD5C5"/>' +
      '<polygon points="112,42 126,54 118,72 102,64" fill="#D2C9B7"/>' +
      '<polygon points="62,28 86,58 80,62 58,34" fill="#C24C3E"/>' +
      '<polygon points="98,28 76,54 81,58 102,34" fill="#A63E32"/>' +
      '<polygon points="57,62 103,62 105,71 55,71" fill="#C24C3E"/>' +
      '<polygon points="55,71 80,71 68,140 38,136" fill="#496A88"/>' +
      '<polygon points="80,71 105,71 122,136 92,140" fill="#34506B"/>' +
      '<polygon points="68,71 92,71 94,142 66,142" fill="#3F5E7B"/>' +
      '<polygon points="75,71 82,71 78,108 72,106" fill="#C24C3E"/>' +
      '<polygon points="82,71 88,71 92,102 86,104" fill="#A63E32"/>' +
      '<polygon points="66,136 94,136 94,142 66,142" fill="#2A4259"/>' +
      '</svg>',

    // 光头：粉色无发棱面光头 + 颈部，与其它发型卡同风格同取景
    thumb_hair_bald: '<svg viewBox="0 0 160 160" fill="none" xmlns="http://www.w3.org/2000/svg">' +
      '<polygon points="71,118 89,118 91,140 69,140" fill="#DE7D96"/>' +
      '<polygon points="80,118 89,118 91,140 80,140" fill="#D16F89"/>' +
      '<polygon points="56,56 66,40 80,36 94,40 104,56 104,108 80,124 56,108" fill="#F29DB4"/>' +
      '<polygon points="80,36 94,40 104,56 104,108 80,124" fill="#E3859E"/>' +
      '<polygon points="62,48 72,39 80,36 86,44 74,56 62,56" fill="#F8B5C7"/>' +
      '<polygon points="64,46 74,40 78,44 68,51" fill="#FCD0DC"/>' +
      '</svg>',

    // 短发：粉色头部 + 深色有层次短发（顶部3个微圆尖角 + 碎刘海 + 两侧耳上短鬓）
    thumb_hair_short: '<svg viewBox="0 0 160 160" fill="none" xmlns="http://www.w3.org/2000/svg">' +
      '<polygon points="48,68 52,48 58,38 63,38 69,46 76,32 82,32 89,45 97,38 103,39 109,50 112,68 111,88 103,92 57,92 49,88" fill="#2D2A33"/>' +
      '<polygon points="58,38 63,38 69,46 76,32 82,32 89,45 80,58 62,56" fill="#443F4F"/>' +
      '<polygon points="89,45 97,38 103,39 109,50 96,58 84,56" fill="#383442"/>' +
      '<polygon points="48,68 56,64 57,92 49,88" fill="#363240"/>' +
      '<polygon points="112,68 104,64 103,92 111,88" fill="#1F1C24"/>' +
      '<polygon points="56,74 80,68 104,74 102,114 80,126 58,114" fill="#F29DB4"/>' +
      '<polygon points="80,68 104,74 102,114 80,126" fill="#E3859E"/>' +
      '<polygon points="52,62 66,58 63,76 55,78" fill="#2B2832"/>' +
      '<polygon points="65,58 80,56 76,75 68,72" fill="#3A3544"/>' +
      '<polygon points="78,56 94,58 92,76 82,72" fill="#292630"/>' +
      '<polygon points="92,58 108,62 105,78 96,74" fill="#221F28"/>' +
      '</svg>',

    // 寸头：极贴头皮大棱面壳 + 干净微 M 形折线发际线
    thumb_hair_buzz: '<svg viewBox="0 0 160 160" fill="none" xmlns="http://www.w3.org/2000/svg">' +
      '<polygon points="54,68 58,50 70,44 90,44 102,50 106,68 105,78 55,78" fill="#2D2A33"/>' +
      '<polygon points="58,50 70,44 80,44 80,62 66,58" fill="#464152"/>' +
      '<polygon points="80,44 90,44 102,50 94,58 80,62" fill="#3A3544"/>' +
      '<polygon points="54,68 58,50 66,58 58,68" fill="#35313E"/>' +
      '<polygon points="106,68 102,50 94,58 102,68" fill="#221F28"/>' +
      '<polygon points="56,68 66,60 80,65 94,60 104,68 102,114 80,126 58,114" fill="#F29DB4"/>' +
      '<polygon points="80,65 94,60 104,68 102,114 80,126" fill="#E3859E"/>' +
      '<polygon points="54,66 58,68 58,79 54,77" fill="#2B2832"/>' +
      '<polygon points="102,68 106,66 106,77 102,79" fill="#1F1C24"/>' +
      '</svg>',

    // 刺猬头：底部重叠粗短棱锥尖簇（正面锯齿轮廓）
    thumb_hair_spiky: '<svg viewBox="0 0 160 160" fill="none" xmlns="http://www.w3.org/2000/svg">' +
      '<polygon points="48,68 42,42 54,44 58,28 65,28 71,40 77,22 84,22 90,40 96,28 103,28 107,44 118,42 112,68 106,84 54,84" fill="#2D2A33"/>' +
      '<polygon points="42,42 54,44 62,58 50,64" fill="#3A3544"/>' +
      '<polygon points="58,28 65,28 74,56 56,56" fill="#464152"/>' +
      '<polygon points="77,22 84,22 92,54 68,54" fill="#4B4656"/>' +
      '<polygon points="96,28 103,28 104,56 86,56" fill="#413D4B"/>' +
      '<polygon points="118,42 107,44 98,58 110,64" fill="#26232C"/>' +
      '<polygon points="56,66 80,62 104,66 102,114 80,126 58,114" fill="#F29DB4"/>' +
      '<polygon points="80,62 104,66 102,114 80,126" fill="#E3859E"/>' +
      '<polygon points="53,64 58,64 58,84 53,82" fill="#2B2832"/>' +
      '<polygon points="102,64 107,64 107,82 102,84" fill="#1F1C24"/>' +
      '</svg>',

    // 侧分短发：近景大裁切 + 明显皮肤色偏分缝竖线 + 大块斜扫刘海三角（左右强烈不对称）
    thumb_hair_sidepart: '<svg viewBox="0 0 160 160" fill="none" xmlns="http://www.w3.org/2000/svg">' +
      '<polygon points="24,86 26,38 56,16 98,22 106,36 116,32 134,48 136,86 128,108 32,108" fill="#2D2A33"/>' +
      '<polygon points="26,38 56,16 98,22 94,54 26,76" fill="#4B4656"/>' +
      '<polygon points="114,34 134,48 136,86 120,82 114,56" fill="#26232C"/>' +
      '<polygon points="36,96 98,48 108,24 114,54 124,74 120,136 80,150 40,136" fill="#F29DB4"/>' +
      '<polygon points="80,62 98,48 108,24 114,54 124,74 120,136 80,150" fill="#E3859E"/>' +
      '<polygon points="24,62 98,38 94,56 28,98" fill="#3A3544"/>' +
      '<polygon points="28,74 88,50 78,68 32,100" fill="#464152"/>' +
      '<polygon points="116,50 136,62 130,104 120,98" fill="#1F1C24"/>' +
      '<polygon points="26,88 38,94 38,112 28,108" fill="#24212A"/>' +
      '</svg>',

    // 背头：近景 3/4 微侧 + 超高大面积露额 + 向上向后隆起的 4 条粗明暗后梳条纹
    thumb_hair_slick: '<svg viewBox="0 0 160 160" fill="none" xmlns="http://www.w3.org/2000/svg">' +
      '<polygon points="30,78 36,34 62,14 114,16 134,36 132,96 116,104 34,98" fill="#2D2A33"/>' +
      '<polygon points="36,34 62,14 78,14 58,54 34,62" fill="#4B4656"/>' +
      '<polygon points="78,14 96,15 84,52 58,54" fill="#1F1C24"/>' +
      '<polygon points="96,15 116,18 112,56 84,52" fill="#4B4656"/>' +
      '<polygon points="116,18 134,36 132,74 112,56" fill="#24212A"/>' +
      '<polygon points="34,62 76,50 118,62 114,72 76,60 38,70" fill="#1F1C24"/>' +
      '<polygon points="38,70 76,60 114,72 110,136 74,150 40,134" fill="#F29DB4"/>' +
      '<polygon points="76,60 114,72 110,136 74,150" fill="#E3859E"/>' +
      '<polygon points="114,68 132,68 128,110 112,114" fill="#26232C"/>' +
      '<polygon points="30,68 40,70 40,100 32,98" fill="#24212A"/>' +
      '</svg>',

    // 中分短发：近景大裁切 + 正中粗深 V 露额三角 + 左右对称大“八”字帘
    thumb_hair_midpart: '<svg viewBox="0 0 160 160" fill="none" xmlns="http://www.w3.org/2000/svg">' +
      '<polygon points="20,86 28,36 56,20 80,34 104,20 132,36 140,86 130,118 30,118" fill="#2D2A33"/>' +
      '<polygon points="28,36 56,20 76,34 68,62 24,78" fill="#4B4656"/>' +
      '<polygon points="84,34 104,20 132,36 136,78 92,62" fill="#3A3544"/>' +
      '<polygon points="42,102 64,64 80,30 96,64 118,102 116,138 80,150 44,138" fill="#F29DB4"/>' +
      '<polygon points="80,30 96,64 118,102 116,138 80,150" fill="#E3859E"/>' +
      '<polygon points="24,54 74,34 52,96 22,108" fill="#464152"/>' +
      '<polygon points="86,34 136,54 138,108 108,96" fill="#26232C"/>' +
      '<polygon points="20,86 40,94 40,120 26,116" fill="#24212A"/>' +
      '<polygon points="120,94 140,86 134,116 120,120" fill="#1F1C24"/>' +
      '</svg>',

    // 卷发：大块多面体蓬松团块错落排布
    thumb_hair_curly: '<svg viewBox="0 0 160 160" fill="none" xmlns="http://www.w3.org/2000/svg">' +
      '<polygon points="42,74 40,52 52,36 68,26 92,26 108,36 120,52 118,74 112,92 48,92" fill="#2D2A33"/>' +
      '<polygon points="64,28 80,22 96,28 94,46 66,46" fill="#4B4656"/>' +
      '<polygon points="44,44 62,34 68,52 52,60 40,54" fill="#44404F"/>' +
      '<polygon points="98,34 116,44 120,54 108,60 92,52" fill="#3A3544"/>' +
      '<polygon points="56,72 80,66 104,72 102,114 80,126 58,114" fill="#F29DB4"/>' +
      '<polygon points="80,66 104,72 102,114 80,126" fill="#E3859E"/>' +
      '<polygon points="52,54 70,50 72,68 56,72" fill="#413D4B"/>' +
      '<polygon points="72,50 92,52 90,68 72,66" fill="#35313E"/>' +
      '<polygon points="90,52 108,56 104,72 90,68" fill="#292630"/>' +
      '<polygon points="40,60 54,60 56,86 44,88" fill="#2B2832"/>' +
      '<polygon points="106,60 120,60 116,88 104,86" fill="#1F1C24"/>' +
      '</svg>',

    // 双髻：深墨多面体发冠 + 两侧棱面发髻 + 现代小发圈
    thumb_hair_buns: '<svg viewBox="0 0 160 160" fill="none" xmlns="http://www.w3.org/2000/svg">' +
      '<polygon points="34,54 44,34 62,38 64,58 46,64" fill="#3B3744"/>' +
      '<polygon points="44,34 62,38 56,52 38,48" fill="#4B4656"/>' +
      '<polygon points="126,54 116,34 98,38 96,58 114,64" fill="#26232C"/>' +
      '<polygon points="116,34 98,38 104,52 122,48" fill="#35313E"/>' +
      '<polygon points="48,68 62,48 80,44 98,48 112,68 106,82 80,74 54,82" fill="#2D2A33"/>' +
      '<polygon points="62,48 80,44 98,48 80,62" fill="#413D4B"/>' +
      '<polygon points="48,68 56,80 54,104 44,96" fill="#25222A"/>' +
      '<polygon points="112,68 104,80 106,104 116,96" fill="#1F1C24"/>' +
      '<polygon points="56,82 80,74 104,82 102,116 80,126 58,116" fill="#F29DB4"/>' +
      '<polygon points="80,74 104,82 102,116 80,126" fill="#E3859E"/>' +
      '<polygon points="49,61 61,49 65,53 53,65" fill="#9E3F45"/>' +
      '<polygon points="51,60 60,51 62,53 53,62" fill="#BA575D"/>' +
      '<polygon points="99,49 111,61 107,65 95,53" fill="#9E3F45"/>' +
      '<polygon points="100,51 109,60 107,62 98,53" fill="#BA575D"/>' +
      '</svg>',

    // 波波头：圆蘑菇形齐下巴轮廓（两侧圆鼓内扣至下巴）+ 全宽平直齐刘海
    thumb_hair_bob: '<svg viewBox="0 0 160 160" fill="none" xmlns="http://www.w3.org/2000/svg">' +
      '<polygon points="28,82 36,46 60,28 100,28 124,46 132,82 126,112 108,124 52,124 34,112" fill="#2D2A33"/>' +
      '<polygon points="36,46 60,28 100,28 114,48 46,48" fill="#464152"/>' +
      '<polygon points="28,82 48,68 54,110 62,124 52,124 34,112" fill="#3A3544"/>' +
      '<polygon points="132,82 112,68 106,110 98,124 108,124 126,112" fill="#1E1B24"/>' +
      '<polygon points="52,72 108,72 104,112 80,122 56,112" fill="#F29DB4"/>' +
      '<polygon points="80,72 108,72 104,112 80,122" fill="#E3859E"/>' +
      '<polygon points="44,48 116,48 116,74 44,74" fill="#2B2832"/>' +
      '<polygon points="56,48 92,48 92,74 56,74" fill="#3E3A4A"/>' +
      '<polygon points="92,48 116,48 116,74 92,74" fill="#221F28"/>' +
      '</svg>',

    // 高马尾：3/4侧视，额前利落无厚刘海，头顶后方高束大马尾 + 深红细发圈
    thumb_hair_ponytail: '<svg viewBox="0 0 160 160" fill="none" xmlns="http://www.w3.org/2000/svg">' +
      '<polygon points="94,42 122,26 144,44 146,84 134,126 118,112 122,74 108,54 92,50" fill="#28252E"/>' +
      '<polygon points="96,40 122,26 144,44 128,62 108,50" fill="#423D4D"/>' +
      '<polygon points="128,62 146,84 134,126 122,94" fill="#1D1A22"/>' +
      '<polygon points="34,68 46,42 68,34 90,42 96,68 92,98 76,104 42,96" fill="#2D2A33"/>' +
      '<polygon points="46,42 68,34 88,42 74,56 50,58" fill="#464152"/>' +
      '<polygon points="36,68 62,60 80,68 82,106 60,120 40,108" fill="#F29DB4"/>' +
      '<polygon points="62,60 80,68 82,106 60,120" fill="#E3859E"/>' +
      '<polygon points="88,38 100,34 104,46 92,50" fill="#9E3F45"/>' +
      '<polygon points="90,40 99,37 101,43 92,46" fill="#BA575D"/>' +
      '</svg>',

    // 齐刘海长发：水平厚齐刘海盖到眉毛 + 两侧长直发垂至肩下
    thumb_hair_longbangs: '<svg viewBox="0 0 160 160" fill="none" xmlns="http://www.w3.org/2000/svg">' +
      '<polygon points="34,54 52,28 80,24 108,28 126,54 130,148 30,148" fill="#24212A"/>' +
      '<polygon points="34,54 54,54 50,148 30,148" fill="#35313E"/>' +
      '<polygon points="106,54 126,54 130,148 110,148" fill="#1B1820"/>' +
      '<polygon points="52,28 80,24 108,28 102,52 58,52" fill="#44404F"/>' +
      '<polygon points="54,78 106,78 104,114 80,126 56,114" fill="#F29DB4"/>' +
      '<polygon points="80,78 106,78 104,114 80,126" fill="#E3859E"/>' +
      '<polygon points="72,122 88,122 90,148 70,148" fill="#E2859D"/>' +
      '<polygon points="52,52 108,52 108,78 52,78" fill="#2D2A33"/>' +
      '<polygon points="56,52 84,52 84,78 56,78" fill="#3D3847"/>' +
      '<polygon points="52,74 108,74 108,78 52,78" fill="#1F1C25"/>' +
      '</svg>',

    // 女生体型缩略图：标准（粉色棱面半身像 + 圆眼 + 睫毛 + 窄肩），15 个多边形
    thumb_body_std_girl: '<svg viewBox="0 0 160 160" fill="none" xmlns="http://www.w3.org/2000/svg">' +
      '<polygon points="64,34 80,26 96,34 96,64 88,74 72,74 64,64" fill="#F49DB4"/>' +
      '<polygon points="80,26 96,34 96,64 88,74 80,74" fill="#E7839E"/>' +
      '<polygon points="73,72 87,72 88,88 72,88" fill="#E27C97"/>' +
      '<polygon points="50,96 72,86 88,86 110,96 106,138 54,138" fill="#F195AD"/>' +
      '<polygon points="80,86 88,86 110,96 106,138 80,138" fill="#DF7893"/>' +
      '<polygon points="50,96 58,96 54,138 44,138" fill="#E986A0"/>' +
      '<polygon points="102,96 110,96 116,138 106,138" fill="#D56C88"/>' +
      '<polygon points="68,48 73,45 78,48 78,54 73,57 68,54" fill="#FFFFFF"/>' +
      '<polygon points="82,48 87,45 92,48 92,54 87,57 82,54" fill="#FFFFFF"/>' +
      '<polygon points="71,49 75,49 75,54 71,54" fill="#34405A"/>' +
      '<polygon points="85,49 89,49 89,54 85,54" fill="#34405A"/>' +
      '<polygon points="65,44 70,46 69,48 64,46" fill="#2A2626"/>' +
      '<polygon points="95,44 90,46 91,48 96,46" fill="#2A2626"/>' +
      '</svg>',

    // 女生体型缩略图：偏瘦（更细肩与细腰 + 圆眼 + 睫毛），13 个多边形
    thumb_body_slim_girl: '<svg viewBox="0 0 160 160" fill="none" xmlns="http://www.w3.org/2000/svg">' +
      '<polygon points="67,30 80,22 93,30 93,60 86,70 74,70 67,60" fill="#F49DB4"/>' +
      '<polygon points="80,22 93,30 93,60 86,70 80,70" fill="#E7839E"/>' +
      '<polygon points="75,68 85,68 86,86 74,86" fill="#E27C97"/>' +
      '<polygon points="58,94 74,84 86,84 102,94 98,138 62,138" fill="#F195AD"/>' +
      '<polygon points="80,84 86,84 102,94 98,138 80,138" fill="#DF7893"/>' +
      '<polygon points="58,94 64,94 62,138 54,138" fill="#E986A0"/>' +
      '<polygon points="96,94 102,94 106,138 98,138" fill="#D56C88"/>' +
      '<polygon points="70,44 74,42 78,44 78,50 74,52 70,50" fill="#FFFFFF"/>' +
      '<polygon points="82,44 86,42 90,44 90,50 86,52 82,50" fill="#FFFFFF"/>' +
      '<polygon points="72,45 76,45 76,49 72,49" fill="#34405A"/>' +
      '<polygon points="84,45 88,45 88,49 84,49" fill="#34405A"/>' +
      '<polygon points="67,40 72,42 71,44 66,42" fill="#2A2626"/>' +
      '<polygon points="93,40 88,42 89,44 94,42" fill="#2A2626"/>' +
      '</svg>',

    // 女生体型缩略图：壮实（略宽肩厚躯干 + 圆眼 + 睫毛），13 个多边形
    thumb_body_strong_girl: '<svg viewBox="0 0 160 160" fill="none" xmlns="http://www.w3.org/2000/svg">' +
      '<polygon points="64,38 80,30 96,38 96,66 88,76 72,76 64,66" fill="#F49DB4"/>' +
      '<polygon points="80,30 96,38 96,66 88,76 80,76" fill="#E7839E"/>' +
      '<polygon points="72,74 88,74 90,88 70,88" fill="#E27C97"/>' +
      '<polygon points="40,96 70,86 90,86 120,96 114,138 46,138" fill="#F195AD"/>' +
      '<polygon points="80,86 90,86 120,96 114,138 80,138" fill="#DF7893"/>' +
      '<polygon points="40,96 50,96 46,138 34,138" fill="#E986A0"/>' +
      '<polygon points="110,96 120,96 126,138 114,138" fill="#D56C88"/>' +
      '<polygon points="68,50 73,47 78,50 78,56 73,59 68,56" fill="#FFFFFF"/>' +
      '<polygon points="82,50 87,47 92,50 92,56 87,59 82,56" fill="#FFFFFF"/>' +
      '<polygon points="71,51 75,51 75,56 71,56" fill="#34405A"/>' +
      '<polygon points="85,51 89,51 89,56 85,56" fill="#34405A"/>' +
      '<polygon points="65,46 70,48 69,50 64,48" fill="#2A2626"/>' +
      '<polygon points="95,46 90,48 91,50 96,48" fill="#2A2626"/>' +
      '</svg>'
  });
})();
