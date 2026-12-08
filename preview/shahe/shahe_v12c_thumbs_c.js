(function () {
  'use strict';

  window.SHAHE_THUMBS = window.SHAHE_THUMBS || {};

  Object.assign(window.SHAHE_THUMBS, {
    // 眼镜：墨镜（宽檐棱角墨镜 + 粉白顶框 + 珊瑚红与青绿炫彩反光条）
    thumb_glasses_sun:
      '<svg viewBox="0 0 160 160" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
        '<polygon points="18,108 142,108 148,118 12,118" fill="#26242B" opacity="0.16"/>' +
        // 顶眉象牙白+粉色拼接粗横梁
        '<polygon points="10,56 150,56 146,68 14,68" fill="#F6F3EE"/>' +
        '<polygon points="10,56 80,56 80,63 12,63" fill="#F28CA6"/>' +
        '<polygon points="80,56 150,56 148,63 80,63" fill="#E8628A"/>' +
        // 左墨镜镜片（墨黑刻面 + 珊瑚/青绿斜反光）
        '<polygon points="14,64 74,64 68,104 30,106 16,88" fill="#26242B"/>' +
        '<polygon points="22,68 68,68 63,99 34,101 23,86" fill="#373443"/>' +
        '<polygon points="28,96 46,68 56,68 38,98" fill="#FF6B57"/>' +
        '<polygon points="44,99 60,72 66,76 52,99" fill="#3FB5AE"/>' +
        // 右墨镜镜片
        '<polygon points="86,64 146,64 144,88 130,106 92,104" fill="#26242B"/>' +
        '<polygon points="92,68 138,68 137,86 126,101 97,99" fill="#373443"/>' +
        '<polygon points="98,96 116,68 126,68 108,98" fill="#FF6B57"/>' +
        '<polygon points="114,99 130,72 136,76 122,99" fill="#3FB5AE"/>' +
        // 鼻梁墨黑双桥
        '<polygon points="72,66 88,66 86,74 74,74" fill="#26242B"/>' +
      '</svg>',

    // 上衣：帽衫（真，青绿刻面衣身 + 墨黑连帽与袖口 + 粉色袋鼠兜 + 珊瑚红胸标）
    thumb_hoodie:
      '<svg viewBox="0 0 160 160" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
        '<polygon points="26,136 134,136 142,145 18,145" fill="#26242B" opacity="0.16"/>' +
        // 左右长袖刻面
        '<polygon points="16,120 32,48 54,42 46,124" fill="#247D78"/>' +
        '<polygon points="144,120 128,48 106,42 114,124" fill="#1C635F"/>' +
        // 衣身左右明暗平涂
        '<polygon points="44,42 80,38 80,136 42,136" fill="#3FB5AE"/>' +
        '<polygon points="80,38 116,42 118,136 80,136" fill="#2E9690"/>' +
        // 墨黑罗纹袖口与下摆
        '<polygon points="16,112 46,115 45,126 18,123" fill="#26242B"/>' +
        '<polygon points="114,115 144,112 142,123 115,126" fill="#26242B"/>' +
        '<polygon points="42,126 118,126 116,137 44,137" fill="#26242B"/>' +
        // 立体兜帽（墨黑内衬 + 亮青外翻）
        '<polygon points="52,42 62,18 98,18 108,42 80,58" fill="#26242B"/>' +
        '<polygon points="56,34 80,46 104,34 98,52 80,62 62,52" fill="#7ED8D2"/>' +
        // 象牙白抽绳
        '<polygon points="71,54 75,54 73,82 69,82" fill="#F6F3EE"/>' +
        '<polygon points="85,54 89,54 91,80 87,80" fill="#F6F3EE"/>' +
        // 粉色大袋鼠口袋 + 珊瑚红标牌
        '<polygon points="54,90 106,90 112,118 48,118" fill="#F28CA6"/>' +
        '<polygon points="80,90 106,90 112,118 80,118" fill="#E8628A"/>' +
        '<polygon points="90,64 104,64 104,74 90,74" fill="#FF6B57"/>' +
      '</svg>',

    // 上衣：风衣（真，象牙白与深墨灰长款双排扣风衣 + 青绿大翻领 + 珊瑚红腰带）
    thumb_trench:
      '<svg viewBox="0 0 160 160" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
        '<polygon points="28,140 132,140 140,148 20,148" fill="#26242B" opacity="0.16"/>' +
        // 左右袖管
        '<polygon points="18,112 34,42 54,36 44,116" fill="#DDD7CE"/>' +
        '<polygon points="142,112 126,42 106,36 116,116" fill="#C9C2B8"/>' +
        // 长款微A字衣身（象牙白刻面）
        '<polygon points="44,36 80,32 80,142 36,142" fill="#F6F3EE"/>' +
        '<polygon points="80,32 116,36 124,142 80,142" fill="#E6E0D6"/>' +
        // 青绿大翻领 + 墨黑内搭立领
        '<polygon points="62,24 98,24 80,58" fill="#26242B"/>' +
        '<polygon points="50,34 66,24 80,62 56,56" fill="#3FB5AE"/>' +
        '<polygon points="110,34 94,24 80,62 104,56" fill="#247D78"/>' +
        // 珊瑚红束腰腰带与飘带
        '<polygon points="42,84 118,84 119,95 41,95" fill="#FF6B57"/>' +
        '<polygon points="74,82 88,82 88,97 74,97" fill="#26242B"/>' +
        '<polygon points="78,95 88,95 96,124 84,126" fill="#E8628A"/>' +
        // 双排墨黑纽扣
        '<polygon points="64,66 70,66 70,72 64,72" fill="#26242B"/>' +
        '<polygon points="90,66 96,66 96,72 90,72" fill="#26242B"/>' +
        '<polygon points="62,106 68,106 68,112 62,112" fill="#26242B"/>' +
        '<polygon points="92,106 98,106 98,112 92,112" fill="#26242B"/>' +
      '</svg>',

    // 上衣：T恤（象牙白宽松短袖 + 墨黑滚边领 + 胸前粉青几何沙河印花）
    thumb_top_tee:
      '<svg viewBox="0 0 160 160" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
        '<polygon points="34,134 126,134 134,142 26,142" fill="#26242B" opacity="0.14"/>' +
        // 短袖左右刻面
        '<polygon points="14,78 36,34 54,34 46,84" fill="#F6F3EE"/>' +
        '<polygon points="146,78 124,34 106,34 114,84" fill="#E3DDD4"/>' +
        // 墨黑袖口滚边
        '<polygon points="14,72 47,77 46,84 15,79" fill="#26242B"/>' +
        '<polygon points="146,72 113,77 114,84 145,79" fill="#26242B"/>' +
        // 衣身刻面
        '<polygon points="44,34 80,34 80,136 42,136" fill="#F6F3EE"/>' +
        '<polygon points="80,34 116,34 118,136 80,136" fill="#EAE4DB"/>' +
        // 墨黑圆领滚边
        '<polygon points="60,32 80,44 100,32 104,38 80,52 56,38" fill="#26242B"/>' +
        // 胸前沙河几何拼贴印花（红日 + 粉山 + 青水）
        '<polygon points="80,58 92,68 80,78 68,68" fill="#FF6B57"/>' +
        '<polygon points="56,96 74,72 90,96" fill="#E8628A"/>' +
        '<polygon points="74,96 92,76 106,96" fill="#3FB5AE"/>' +
        '<polygon points="54,102 106,102 102,110 58,110" fill="#26242B"/>' +
      '</svg>',

    // 上衣：衬衫（青绿刻面翻领长袖衬衫 + 象牙白领片门襟 + 粉色胸袋）
    thumb_top_shirt:
      '<svg viewBox="0 0 160 160" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
        '<polygon points="30,136 130,136 138,144 22,144" fill="#26242B" opacity="0.15"/>' +
        // 长袖
        '<polygon points="18,118 34,42 54,36 46,120" fill="#7ED8D2"/>' +
        '<polygon points="142,118 126,42 106,36 114,120" fill="#247D78"/>' +
        // 衬衫衣身
        '<polygon points="44,36 80,34 80,136 42,136" fill="#7ED8D2"/>' +
        '<polygon points="80,34 116,36 118,136 80,136" fill="#3FB5AE"/>' +
        // 象牙白尖翻领与中缝门襟
        '<polygon points="75,44 85,44 85,136 75,136" fill="#F6F3EE"/>' +
        '<polygon points="54,32 80,46 64,60 48,40" fill="#F6F3EE"/>' +
        '<polygon points="106,32 80,46 96,60 112,40" fill="#E6E0D6"/>' +
        // 象牙白袖口
        '<polygon points="18,108 46,112 45,121 19,117" fill="#F6F3EE"/>' +
        '<polygon points="114,112 142,108 141,117 115,121" fill="#E6E0D6"/>' +
        // 粉色胸袋 + 珊瑚红插笔细节
        '<polygon points="90,66 110,66 108,86 92,86" fill="#F28CA6"/>' +
        '<polygon points="96,56 101,56 100,66 95,66" fill="#FF6B57"/>' +
        // 墨黑三粒扣
        '<polygon points="78,64 82,64 82,69 78,69" fill="#26242B"/>' +
        '<polygon points="78,86 82,86 82,91 78,91" fill="#26242B"/>' +
        '<polygon points="78,108 82,108 82,113 78,113" fill="#26242B"/>' +
      '</svg>',

    // 上衣：毛衣（粉色撞色菱格针织毛衣 + 珊瑚红领口下摆 + 青黑几何纹带）
    thumb_top_sweater:
      '<svg viewBox="0 0 160 160" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
        '<polygon points="28,136 132,136 140,144 20,144" fill="#26242B" opacity="0.15"/>' +
        // 毛衣双袖
        '<polygon points="16,116 32,42 54,36 46,120" fill="#F28CA6"/>' +
        '<polygon points="144,116 128,42 106,36 114,120" fill="#D54D76"/>' +
        // 毛衣衣身
        '<polygon points="44,36 80,34 80,136 42,136" fill="#F6A4BA"/>' +
        '<polygon points="80,34 116,36 118,136 80,136" fill="#E8628A"/>' +
        // 珊瑚红厚罗纹领口、袖口、下摆
        '<polygon points="56,30 104,30 98,46 62,46" fill="#FF6B57"/>' +
        '<polygon points="42,124 118,124 116,137 44,137" fill="#FF6B57"/>' +
        '<polygon points="16,108 46,112 45,121 17,117" fill="#26242B"/>' +
        '<polygon points="114,112 144,108 143,117 115,121" fill="#26242B"/>' +
        // 胸前墨黑底条 + 青绿象牙白菱格提花
        '<polygon points="43,66 117,66 117,92 43,92" fill="#26242B"/>' +
        '<polygon points="58,69 68,79 58,89 48,79" fill="#3FB5AE"/>' +
        '<polygon points="80,69 90,79 80,89 70,79" fill="#F6F3EE"/>' +
        '<polygon points="102,69 112,79 102,89 92,79" fill="#3FB5AE"/>' +
      '</svg>',

    // 裤子：牛仔裤（真，深青蓝刻面直筒牛仔裤 + 粉色腰带 + 象牙白卷边）
    thumb_jeans:
      '<svg viewBox="0 0 160 160" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
        '<polygon points="38,142 122,142 130,149 30,149" fill="#26242B" opacity="0.16"/>' +
        // 左裤腿明暗刻面
        '<polygon points="42,36 80,36 80,72 68,140 36,140" fill="#2D6A78"/>' +
        '<polygon points="42,36 62,36 55,140 36,140" fill="#3FB5AE"/>' +
        // 右裤腿偏暗刻面
        '<polygon points="80,36 118,36 124,140 92,140 80,72" fill="#26242B"/>' +
        '<polygon points="80,36 102,36 104,140 92,140 80,72" fill="#354B57"/>' +
        // 膝部几何折面高光
        '<polygon points="42,84 64,80 62,96 40,98" fill="#7ED8D2" opacity="0.55"/>' +
        '<polygon points="96,80 118,84 120,98 98,96" fill="#4B6675" opacity="0.55"/>' +
        // 粉色腰带 + 珊瑚红皮带扣
        '<polygon points="42,22 118,22 118,38 42,38" fill="#E8628A"/>' +
        '<polygon points="42,22 80,22 80,38 42,38" fill="#F28CA6"/>' +
        '<polygon points="72,20 88,20 88,40 72,40" fill="#FF6B57"/>' +
        // 两侧斜插兜
        '<polygon points="42,40 58,40 44,58" fill="#26242B"/>' +
        '<polygon points="118,40 102,40 116,58" fill="#3FB5AE"/>' +
        // 象牙白卷边裤脚
        '<polygon points="36,130 68,130 68,142 36,142" fill="#F6F3EE"/>' +
        '<polygon points="92,130 124,130 124,142 92,142" fill="#E3DDD4"/>' +
      '</svg>',

    // 裤子：短裤（墨黑工装短裤 + 青绿大侧袋 + 珊瑚红腰绳与边条）
    thumb_pants_shorts:
      '<svg viewBox="0 0 160 160" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
        '<polygon points="30,124 130,124 138,132 22,132" fill="#26242B" opacity="0.16"/>' +
        // 左右裤腿主体（墨黑与炭灰）
        '<polygon points="36,44 80,44 80,86 70,122 26,118" fill="#3D3A47"/>' +
        '<polygon points="80,44 124,44 134,118 90,122 80,86" fill="#26242B"/>' +
        // 珊瑚红松紧腰头 + 象牙白抽绳
        '<polygon points="36,30 124,30 124,46 36,46" fill="#FF6B57"/>' +
        '<polygon points="36,30 80,30 80,46 36,46" fill="#FF8472"/>' +
        '<polygon points="73,42 78,42 75,68 70,68" fill="#F6F3EE"/>' +
        '<polygon points="82,42 87,42 90,68 85,68" fill="#F6F3EE"/>' +
        // 青绿立体工装侧袋
        '<polygon points="28,70 50,72 48,104 26,102" fill="#3FB5AE"/>' +
        '<polygon points="28,70 50,72 49,80 27,78" fill="#7ED8D2"/>' +
        '<polygon points="110,72 132,70 134,102 112,104" fill="#247D78"/>' +
        '<polygon points="110,72 132,70 133,78 111,80" fill="#3FB5AE"/>' +
        // 裤脚粉色细边
        '<polygon points="26,112 71,116 70,122 26,118" fill="#E8628A"/>' +
        '<polygon points="89,116 134,112 134,118 90,122" fill="#E8628A"/>' +
      '</svg>'
  });
})();
