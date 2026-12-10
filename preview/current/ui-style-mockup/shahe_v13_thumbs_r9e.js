/* ==========================================================================
   沙河造人台 v13 r9e — 新增鞋履与配饰棱面矢量缩略图（在 thumbs_r6.js 之后加载）
   风格对齐 shahe_v12b_thumbs_r6.js：viewBox 0 0 160 160、纯多边形棱面、无描边、
   配色与 F3/F4 3D 模型一一对应。
   ========================================================================== */

window.SHAHE_THUMBS = window.SHAHE_THUMBS || {};
Object.assign(window.SHAHE_THUMBS, {
  // 帆布鞋：低帮藏青 #324766 + 白橡胶鞋头 + 黑滚边薄硫化底 + 侧面徽章 + 白鞋带
  thumb_shoes_canvas: '<svg viewBox="0 0 160 160" fill="none" xmlns="http://www.w3.org/2000/svg">' +
    '<polygon points="18,116 142,116 144,124 16,124" fill="#383F49"/>' +
    '<polygon points="84,116 142,116 144,124 84,124" fill="#272C34"/>' +
    '<polygon points="18,104 142,104 142,116 18,116" fill="#F4F1EA"/>' +
    '<polygon points="88,104 142,104 142,116 88,116" fill="#E3DFD6"/>' +
    '<polygon points="18,101 142,101 142,105 18,105" fill="#262E3A"/>' +
    '<polygon points="22,64 56,56 76,66 108,82 108,101 20,101" fill="#324766"/>' +
    '<polygon points="22,64 56,56 64,74 44,101 20,101" fill="#425C82"/>' +
    '<polygon points="20,70 36,66 36,101 20,101" fill="#253650"/>' +
    '<polygon points="104,80 128,84 140,94 142,101 104,101" fill="#F7F5EF"/>' +
    '<polygon points="122,84 140,94 142,101 118,101" fill="#E4E0D6"/>' +
    '<polygon points="62,56 78,64 72,72 56,64" fill="#4C6891"/>' +
    '<polygon points="74,67 86,71 84,76 72,72" fill="#F7F6F2"/>' +
    '<polygon points="84,72 96,76 94,81 82,77" fill="#F7F6F2"/>' +
    '<polygon points="94,77 106,81 104,86 92,82" fill="#F7F6F2"/>' +
    '<polygon points="48,76 58,76 62,84 58,92 48,92 44,84" fill="#F4F1EA"/>' +
    '<polygon points="51,80 55,80 57,84 55,88 51,88 49,84" fill="#D64352"/>' +
    '<polygon points="20,106 32,106 32,114 20,114" fill="#D64352"/>' +
    '</svg>',

  // 拖鞋：青绿 #4BB4B0 厚底 + 浅青脚床 + 深墨蓝斜切宽鞋带 + 玫红斜饰条
  thumb_shoes_slides: '<svg viewBox="0 0 160 160" fill="none" xmlns="http://www.w3.org/2000/svg">' +
    '<polygon points="18,112 142,110 144,122 16,122" fill="#2A6B69"/>' +
    '<polygon points="82,111 142,110 144,122 82,122" fill="#1E5250"/>' +
    '<polygon points="16,92 140,92 146,102 142,112 18,112 14,102" fill="#4BB4B0"/>' +
    '<polygon points="16,92 84,92 80,112 18,112 14,102" fill="#63CCC8"/>' +
    '<polygon points="22,88 134,88 138,94 20,94" fill="#D9F0EE"/>' +
    '<polygon points="16,84 30,86 28,94 16,94" fill="#3B9A97"/>' +
    '<polygon points="130,88 144,84 146,96 132,96" fill="#5BC4C0"/>' +
    '<polygon points="52,58 106,56 118,94 46,94" fill="#2D394B"/>' +
    '<polygon points="52,58 84,57 90,94 46,94" fill="#3F4F66"/>' +
    '<polygon points="56,52 98,50 106,62 52,64" fill="#4B5D78"/>' +
    '<polygon points="74,54 90,53 102,94 86,94" fill="#E5556D"/>' +
    '<polygon points="84,54 90,53 102,94 96,94" fill="#C93E56"/>' +
    '<polygon points="54,84 62,84 64,90 56,90" fill="#E5556D"/>' +
    '</svg>',

  // 篮球鞋：高帮包踝 + 厚中底气垫窗 + 红金侧面大斜纹 + 外翻鞋舌 + 分色块
  thumb_shoes_basketball: '<svg viewBox="0 0 160 160" fill="none" xmlns="http://www.w3.org/2000/svg">' +
    '<polygon points="18,124 144,124 146,134 16,134" fill="#232934"/>' +
    '<polygon points="84,124 144,124 146,134 84,134" fill="#171B22"/>' +
    '<polygon points="18,104 142,108 144,124 18,124" fill="#F5F7FA"/>' +
    '<polygon points="82,106 142,108 144,124 82,124" fill="#DCE2EA"/>' +
    '<polygon points="28,110 58,110 58,120 28,120" fill="#E6A94C"/>' +
    '<polygon points="68,112 96,112 94,122 70,122" fill="#2C3442"/>' +
    '<polygon points="24,38 66,34 72,62 66,106 20,106" fill="#262E3B"/>' +
    '<polygon points="24,38 48,36 44,106 20,106" fill="#354052"/>' +
    '<polygon points="24,32 66,28 68,42 24,44" fill="#DF384C"/>' +
    '<polygon points="62,24 84,34 78,56 62,50" fill="#F2F5F8"/>' +
    '<polygon points="72,22 92,30 86,42 68,36" fill="#DF384C"/>' +
    '<polygon points="48,60 112,76 112,108 46,106" fill="#EDF1F6"/>' +
    '<polygon points="108,76 132,84 142,98 142,108 106,108" fill="#272F3C"/>' +
    '<polygon points="20,66 48,66 44,106 18,106" fill="#DF384C"/>' +
    '<polygon points="56,96 96,74 108,82 68,104" fill="#DF384C"/>' +
    '<polygon points="72,102 106,84 114,90 80,106" fill="#E6A94C"/>' +
    '<polygon points="16,42 24,38 22,56 14,54" fill="#E6A94C"/>' +
    '</svg>',

  // 雨靴：及小腿高筒亮黄 #E8B62C + 深炭防滑齿轮底 + 鞋口深炭折边 + 提耳与侧扣
  thumb_shoes_rain: '<svg viewBox="0 0 160 160" fill="none" xmlns="http://www.w3.org/2000/svg">' +
    '<polygon points="28,126 136,126 138,138 26,138" fill="#2D333C"/>' +
    '<polygon points="34,136 46,136 46,143 34,143" fill="#1F242B"/>' +
    '<polygon points="58,136 70,136 70,143 58,143" fill="#1F242B"/>' +
    '<polygon points="84,136 96,136 96,143 84,143" fill="#1F242B"/>' +
    '<polygon points="110,136 122,136 122,143 110,143" fill="#1F242B"/>' +
    '<polygon points="28,116 136,116 136,126 28,126" fill="#3D4550"/>' +
    '<polygon points="34,34 86,34 84,92 126,96 136,108 136,118 28,118 32,88" fill="#E8B62C"/>' +
    '<polygon points="34,34 60,34 56,118 28,118 32,88" fill="#F4C948"/>' +
    '<polygon points="94,96 126,96 136,108 136,118 96,118" fill="#D4A11B"/>' +
    '<polygon points="30,24 90,24 88,38 32,38" fill="#2D333C"/>' +
    '<polygon points="60,24 90,24 88,38 60,38" fill="#1F242B"/>' +
    '<polygon points="30,12 42,12 42,26 32,26" fill="#2D333C"/>' +
    '<polygon points="78,14 88,14 88,26 78,26" fill="#3D4550"/>' +
    '<polygon points="64,46 88,46 88,56 64,56" fill="#2D333C"/>' +
    '<polygon points="74,44 84,44 84,58 74,58" fill="#DCE2E8"/>' +
    '<polygon points="28,42 36,42 34,112 28,112" fill="#C99614"/>' +
    '</svg>',

  // 老爹鞋：厚重波浪多层中底 + 雾霾蓝/珊瑚橙不规则拼色覆片 + 粗鞋带
  thumb_shoes_dad: '<svg viewBox="0 0 160 160" fill="none" xmlns="http://www.w3.org/2000/svg">' +
    '<polygon points="14,122 146,122 148,134 12,134" fill="#383E48"/>' +
    '<polygon points="84,122 146,122 148,134 84,134" fill="#262B33"/>' +
    '<polygon points="12,102 54,98 86,106 146,100 148,122 14,122" fill="#F5F3ED"/>' +
    '<polygon points="84,106 146,100 148,122 84,122" fill="#E3DFD6"/>' +
    '<polygon points="26,104 54,100 50,118 22,118" fill="#E26A54"/>' +
    '<polygon points="86,108 118,104 114,118 82,118" fill="#5C82A6"/>' +
    '<polygon points="22,62 62,56 96,72 138,84 142,102 18,102" fill="#CFD5DC"/>' +
    '<polygon points="18,68 46,62 42,102 16,102" fill="#3D4654"/>' +
    '<polygon points="104,78 134,84 144,96 144,102 104,102" fill="#EAE7DF"/>' +
    '<polygon points="128,84 144,94 144,102 126,102" fill="#5C82A6"/>' +
    '<polygon points="48,74 84,68 78,96 42,98" fill="#E26A54"/>' +
    '<polygon points="76,74 110,82 104,100 72,98" fill="#5C82A6"/>' +
    '<polygon points="56,48 76,54 70,70 52,64" fill="#EAE7DF"/>' +
    '<polygon points="74,62 88,68 85,74 71,68" fill="#FFFFFF"/>' +
    '<polygon points="86,68 100,74 97,80 83,74" fill="#FFFFFF"/>' +
    '<polygon points="98,74 112,80 109,86 95,80" fill="#FFFFFF"/>' +
    '<polygon points="14,56 26,56 24,70 14,68" fill="#E26A54"/>' +
    '</svg>',

  // 头戴耳机：深炭折面头梁 + 青绿内垫 + 金属滑轨 + 双侧红环棱面耳罩
  thumb_acc_headphones: '<svg viewBox="0 0 160 160" fill="none" xmlns="http://www.w3.org/2000/svg">' +
    '<polygon points="34,76 42,40 66,22 94,22 118,40 126,76 114,76 108,46 88,34 72,34 52,46 46,76" fill="#2C3442"/>' +
    '<polygon points="42,40 66,22 80,22 80,34 72,34 52,46" fill="#424E63"/>' +
    '<polygon points="54,44 72,34 88,34 106,44 102,52 86,42 74,42 58,52" fill="#4BB4B0"/>' +
    '<polygon points="34,72 44,72 44,92 34,92" fill="#B8C2CE"/>' +
    '<polygon points="116,72 126,72 126,92 116,92" fill="#9AA6B5"/>' +
    '<polygon points="22,86 44,82 48,132 24,136 16,112" fill="#2C3442"/>' +
    '<polygon points="22,86 34,84 36,134 24,136 16,112" fill="#3D485C"/>' +
    '<polygon points="44,86 56,90 58,128 46,132" fill="#1C212A"/>' +
    '<polygon points="22,96 34,94 35,126 24,128 19,112" fill="#E04A60"/>' +
    '<polygon points="25,104 31,103 32,118 26,119" fill="#4BB4B0"/>' +
    '<polygon points="116,82 138,86 144,112 136,136 112,132" fill="#252C38"/>' +
    '<polygon points="104,90 116,86 114,132 102,128" fill="#1C212A"/>' +
    '<polygon points="126,94 138,96 141,112 136,128 125,126" fill="#C43B50"/>' +
    '<polygon points="129,103 135,104 134,119 128,118" fill="#3C9A96"/>' +
    '</svg>',

  // 双肩包：石板蓝 #395572 主仓 + 斜切顶盖 + 前副袋白拉链 + 焦糖标 + 侧袋水杯 + 双肩带
  thumb_acc_backpack: '<svg viewBox="0 0 160 160" fill="none" xmlns="http://www.w3.org/2000/svg">' +
    '<polygon points="66,18 94,18 98,32 88,32 86,25 74,25 72,32 62,32" fill="#283240"/>' +
    '<polygon points="36,38 50,34 46,126 30,122" fill="#2A3340"/>' +
    '<polygon points="110,34 124,38 130,122 114,126" fill="#202733"/>' +
    '<polygon points="44,32 116,32 122,56 122,134 38,134 38,56" fill="#395572"/>' +
    '<polygon points="44,32 80,32 80,134 38,134 38,56" fill="#476788"/>' +
    '<polygon points="48,28 112,28 120,54 40,54" fill="#54779C"/>' +
    '<polygon points="80,28 112,28 120,54 80,54" fill="#3F5D7C"/>' +
    '<polygon points="48,78 112,78 114,124 46,124" fill="#2B4158"/>' +
    '<polygon points="48,78 80,78 80,124 46,124" fill="#334D68"/>' +
    '<polygon points="52,84 108,84 108,90 52,90" fill="#DCE3EA"/>' +
    '<polygon points="70,58 90,58 90,72 70,72" fill="#C88C4E"/>' +
    '<polygon points="80,58 90,58 90,72 80,72" fill="#A9713B"/>' +
    '<polygon points="122,86 134,88 134,124 122,126" fill="#2A3E54"/>' +
    '<polygon points="124,62 134,62 134,88 124,88" fill="#52C1BD"/>' +
    '<polygon points="26,88 38,86 38,126 26,124" fill="#334C66"/>' +
    '</svg>',

  // 手环：宽深墨金属手环 + 亮金折边 + 珊瑚粉/青玉双细彩圈叠戴 + 青玉菱形宝石扣
  thumb_acc_bracelet: '<svg viewBox="0 0 160 160" fill="none" xmlns="http://www.w3.org/2000/svg">' +
    '<polygon points="34,54 62,40 98,40 126,54 120,66 96,54 64,54 40,66" fill="#E5657B"/>' +
    '<polygon points="80,40 98,40 126,54 120,66 96,54 80,54" fill="#C74B61"/>' +
    '<polygon points="24,72 56,56 104,56 136,72 136,96 104,112 56,112 24,96" fill="#2E3848"/>' +
    '<polygon points="24,72 56,56 80,56 80,112 56,112 24,96" fill="#3E4B60"/>' +
    '<polygon points="24,68 56,52 104,52 136,68 136,74 104,58 56,58 24,74" fill="#D6AA5C"/>' +
    '<polygon points="24,94 56,110 104,110 136,94 136,100 104,116 56,116 24,100" fill="#B88E46"/>' +
    '<polygon points="34,114 62,126 98,126 126,114 120,104 96,116 64,116 40,104" fill="#52C1BD"/>' +
    '<polygon points="80,126 98,126 126,114 120,104 96,116 80,116" fill="#3A9B98"/>' +
    '<polygon points="62,72 98,72 104,84 98,96 62,96 56,84" fill="#D6AA5C"/>' +
    '<polygon points="80,72 98,72 104,84 98,96 80,96" fill="#BC9146"/>' +
    '<polygon points="80,74 92,84 80,94 68,84" fill="#52C1BD"/>' +
    '<polygon points="80,74 92,84 80,94" fill="#3A9B98"/>' +
    '</svg>'
});
