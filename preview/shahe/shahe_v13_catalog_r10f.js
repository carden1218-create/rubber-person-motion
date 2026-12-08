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
      { index: 48, key: 'hair_longbangs', slot: 'hair',   name: '齐刘海长发' }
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
              { id: 'hair_none',      label: '无',         labelBoy: '光头', action: 'clearSlot', slot: 'hair' },
              { id: 'hair_short',     label: '短发',       thumb: 'thumb_hair',           itemIndex: 7 },
              { id: 'hair_buns',      label: '双髻',       thumb: 'thumb_hair_buns',      itemIndex: 45 },
              { id: 'hair_bob',       label: '波波头',     thumb: 'thumb_hair_bob',       itemIndex: 46 },
              { id: 'hair_ponytail',  label: '高马尾',     thumb: 'thumb_hair_ponytail',  itemIndex: 47 },
              { id: 'hair_longbangs', label: '齐刘海长发', thumb: 'thumb_hair_longbangs', itemIndex: 48 }
            ];
            break;
          }
        }
      }

      // 3: 上衣组末尾追加 长裙(42)、交领襦裙(44)
      var topGroups = catalog.TAB_GROUPS[3];
      if (Array.isArray(topGroups) && topGroups[0] && Array.isArray(topGroups[0].cards)) {
        var topCards = topGroups[0].cards;
        if (!topCards.some(function (c) { return c.id === 'top_dress_long'; })) {
          topCards.push({ id: 'top_dress_long', label: '长裙', thumb: 'thumb_dress_long', itemIndex: 42 });
        }
        if (!topCards.some(function (c) { return c.id === 'top_dress_ruqun'; })) {
          topCards.push({ id: 'top_dress_ruqun', label: '交领襦裙', thumb: 'thumb_dress_ruqun', itemIndex: 44 });
        }
      }

      // 4: 裤子组末尾追加 百褶短裙(43)
      var bottomGroups = catalog.TAB_GROUPS[4];
      if (Array.isArray(bottomGroups) && bottomGroups[0] && Array.isArray(bottomGroups[0].cards)) {
        var bottomCards = bottomGroups[0].cards;
        if (!bottomCards.some(function (c) { return c.id === 'pants_skirt_pleated'; })) {
          bottomCards.push({ id: 'pants_skirt_pleated', label: '百褶短裙', thumb: 'thumb_skirt_pleated', itemIndex: 43 });
        }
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

    // 双髻：深墨多面体发冠 + 两侧棱面发髻 + 朱砂金簪，13 个多边形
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
      '<polygon points="94,40 134,26 136,30 96,44" fill="#C4483B"/>' +
      '<polygon points="130,24 139,23 141,31 132,33" fill="#D9B46E"/>' +
      '</svg>',

    // 波波头：齐下巴多面体短发壳，10 个多边形
    thumb_hair_bob: '<svg viewBox="0 0 160 160" fill="none" xmlns="http://www.w3.org/2000/svg">' +
      '<polygon points="44,58 60,36 80,32 100,36 116,58 122,108 106,120 54,120 38,108" fill="#2D2A33"/>' +
      '<polygon points="60,36 80,32 100,36 88,58 64,58" fill="#423E4C"/>' +
      '<polygon points="44,58 60,58 54,120 38,108" fill="#373340"/>' +
      '<polygon points="100,58 116,58 122,108 106,120" fill="#221F27"/>' +
      '<polygon points="56,74 80,68 104,74 102,114 80,124 58,114" fill="#F29DB4"/>' +
      '<polygon points="80,68 104,74 102,114 80,124" fill="#E3859E"/>' +
      '<polygon points="52,58 80,54 108,58 104,74 80,68 56,74" fill="#2D2A33"/>' +
      '</svg>',

    // 高马尾：头顶束发 + 凌厉尖尾高马尾，11 个多边形
    thumb_hair_ponytail: '<svg viewBox="0 0 160 160" fill="none" xmlns="http://www.w3.org/2000/svg">' +
      '<polygon points="86,32 114,26 128,50 124,96 108,136 98,104 102,62 84,48" fill="#28252E"/>' +
      '<polygon points="94,30 114,26 128,50 112,72 98,54" fill="#3C3846"/>' +
      '<polygon points="112,72 124,96 108,136 102,102" fill="#1F1C24"/>' +
      '<polygon points="46,66 58,42 80,36 100,44 106,68 80,66" fill="#2D2A33"/>' +
      '<polygon points="58,42 80,36 96,44 80,58" fill="#433F4D"/>' +
      '<polygon points="50,66 80,62 104,68 102,114 80,124 54,114" fill="#F29DB4"/>' +
      '<polygon points="80,62 104,68 102,114 80,124" fill="#E3859E"/>' +
      '<polygon points="82,34 98,32 100,42 84,44" fill="#C4483B"/>' +
      '</svg>',

    // 齐刘海长发：平齐刘海 + 垂肩长发片，11 个多边形
    thumb_hair_longbangs: '<svg viewBox="0 0 160 160" fill="none" xmlns="http://www.w3.org/2000/svg">' +
      '<polygon points="40,56 56,32 80,28 104,32 120,56 124,136 36,136" fill="#25222B"/>' +
      '<polygon points="40,56 56,56 52,136 36,136" fill="#35313E"/>' +
      '<polygon points="104,56 120,56 124,136 108,136" fill="#1E1B23"/>' +
      '<polygon points="56,32 80,28 104,32 98,54 62,54" fill="#413D4B"/>' +
      '<polygon points="56,74 104,74 102,114 80,124 58,114" fill="#F29DB4"/>' +
      '<polygon points="80,74 104,74 102,114 80,124" fill="#E3859E"/>' +
      '<polygon points="54,54 106,54 106,74 54,74" fill="#2D2A33"/>' +
      '<polygon points="62,54 84,54 84,74 62,74" fill="#3B3744"/>' +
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
