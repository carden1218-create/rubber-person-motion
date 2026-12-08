window.SHAHE_SCENE = {
  // 全屏淡墨宣纸远山云烟背景（大面积留白，不抢小人戏）
  bg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice" fill="none">' +
    '<defs>' +
      '<linearGradient id="v12a-paper" x1="0" y1="0" x2="1" y2="1">' +
        '<stop offset="0%" stop-color="#F5F3F1"/>' +
        '<stop offset="52%" stop-color="#EFECEE"/>' +
        '<stop offset="100%" stop-color="#E8E6EA"/>' +
      '</linearGradient>' +
      '<radialGradient id="v12a-stage-glow" cx="46%" cy="52%" r="38%">' +
        '<stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.72"/>' +
        '<stop offset="60%" stop-color="#F4F2F0" stop-opacity="0.22"/>' +
        '<stop offset="100%" stop-color="#E9E7EA" stop-opacity="0"/>' +
      '</radialGradient>' +
      '<radialGradient id="v12a-pink-mist" cx="22%" cy="18%" r="28%">' +
        '<stop offset="0%" stop-color="#F28CA6" stop-opacity="0.11"/>' +
        '<stop offset="100%" stop-color="#F28CA6" stop-opacity="0"/>' +
      '</radialGradient>' +
      '<radialGradient id="v12a-teal-mist" cx="72%" cy="84%" r="34%">' +
        '<stop offset="0%" stop-color="#3FB5AE" stop-opacity="0.11"/>' +
        '<stop offset="100%" stop-color="#3FB5AE" stop-opacity="0"/>' +
      '</radialGradient>' +
      '<linearGradient id="v12a-mt-far" x1="0" y1="0" x2="0" y2="1">' +
        '<stop offset="0%" stop-color="#CBC7D1" stop-opacity="0.34"/>' +
        '<stop offset="100%" stop-color="#ECEAEF" stop-opacity="0"/>' +
      '</linearGradient>' +
      '<linearGradient id="v12a-mt-mid" x1="0" y1="0" x2="0" y2="1">' +
        '<stop offset="0%" stop-color="#B9B5C2" stop-opacity="0.28"/>' +
        '<stop offset="100%" stop-color="#ECEAEF" stop-opacity="0"/>' +
      '</linearGradient>' +
      '<linearGradient id="v12a-mt-teal" x1="0" y1="0" x2="0" y2="1">' +
        '<stop offset="0%" stop-color="#9AC9C6" stop-opacity="0.20"/>' +
        '<stop offset="100%" stop-color="#ECEAEF" stop-opacity="0"/>' +
      '</linearGradient>' +
      '<linearGradient id="v12a-cloud" x1="0" y1="0" x2="1" y2="0">' +
        '<stop offset="0%" stop-color="#D4D0DA" stop-opacity="0"/>' +
        '<stop offset="35%" stop-color="#D4D0DA" stop-opacity="0.32"/>' +
        '<stop offset="70%" stop-color="#DCD9E2" stop-opacity="0.26"/>' +
        '<stop offset="100%" stop-color="#D4D0DA" stop-opacity="0"/>' +
      '</linearGradient>' +
    '</defs>' +

    '<rect width="1920" height="1080" fill="url(#v12a-paper)"/>' +
    '<rect width="1920" height="1080" fill="url(#v12a-stage-glow)"/>' +
    '<rect width="1920" height="1080" fill="url(#v12a-pink-mist)"/>' +
    '<rect width="1920" height="1080" fill="url(#v12a-teal-mist)"/>' +

    '<polygon points="0,840 165,695 310,770 460,640 620,810 730,895 0,940" fill="url(#v12a-mt-far)"/>' +
    '<polygon points="0,920 140,780 280,850 420,760 560,910 0,980" fill="url(#v12a-mt-mid)"/>' +
    '<polygon points="1060,860 1240,715 1410,790 1595,620 1770,745 1920,665 1920,960 1060,960" fill="url(#v12a-mt-far)"/>' +
    '<polygon points="1220,920 1420,775 1565,830 1745,710 1920,805 1920,1000 1220,1000" fill="url(#v12a-mt-teal)"/>' +

    '<path d="M-40,220 L140,220 L185,196 L275,196 L310,214 L430,214 L390,236 L250,236 L210,254 L70,254 L20,236 L-40,236 Z" fill="url(#v12a-cloud)"/>' +
    '<path d="M1280,178 L1430,178 L1468,158 L1560,158 L1594,174 L1740,174 L1695,194 L1540,194 L1495,210 L1350,210 Z" fill="url(#v12a-cloud)"/>' +
    '<path d="M60,890 L230,890 L275,868 L410,868 L455,888 L590,888 L540,912 L370,912 L320,930 L120,930 Z" fill="url(#v12a-cloud)"/>' +
    '<path d="M1110,928 L1280,928 L1330,906 L1490,906 L1545,926 L1760,926 L1710,952 L1450,952 L1390,968 L1160,968 Z" fill="url(#v12a-cloud)"/>' +

    '<circle cx="870" cy="485" r="268" stroke="#26242B" stroke-opacity="0.06" stroke-width="1.2"/>' +
    '<circle cx="870" cy="485" r="286" stroke="#3FB5AE" stroke-opacity="0.11" stroke-width="1" stroke-dasharray="6 10"/>' +
    '<line x1="540" y1="485" x2="602" y2="485" stroke="#26242B" stroke-opacity="0.09" stroke-width="1"/>' +
    '<line x1="1138" y1="485" x2="1200" y2="485" stroke="#26242B" stroke-opacity="0.09" stroke-width="1"/>' +

    '<rect x="20" y="18" width="1880" height="1044" stroke="#26242B" stroke-opacity="0.10" stroke-width="1"/>' +
    '<path d="M20,44 V18 H46 M1874,18 H1900 V44 M20,1036 V1062 H46 M1874,1062 H1900 V1036" stroke="#3FB5AE" stroke-opacity="0.45" stroke-width="1.8"/>' +
    '<polygon points="576,220 578,226 584,228 578,230 576,236 574,230 568,228 574,226" fill="#E8628A" fill-opacity="0.32"/>' +
    '<polygon points="1162,310 1164,315 1169,317 1164,319 1162,324 1160,319 1155,317 1160,315" fill="#3FB5AE" fill-opacity="0.38"/>' +
    '<polygon points="518,742 520,747 525,749 520,751 518,756 516,751 511,749 516,747" fill="#26242B" fill-opacity="0.18"/>' +
  '</svg>',

  // 小人脚下低多边形「叠叠江南」沙河沙盘舞台（viewBox 760×320，大尺幅江南院落/石桥/水塘/古树环绕）
  stage: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 320" fill="none">' +
    '<g id="stage-shadow">' +
      '<polygon points="102,216 218,162 548,162 666,216 556,282 214,282" fill="#D5D2DC" fill-opacity="0.58"/>' +
    '</g>' +
    '<g id="stage-prism"></g>' +
    '<g id="stage-dial"></g>' +
    '<g id="stage-props-back"></g>' +
    '<g id="stage-props-front"></g>' +
  '</svg>',

  // 低多边形江南院落构件（供 main_r3.js 随底座旋转渲染，1920 下每座院落宽约 75–96px）
  stageProps: {
    // 主院落：白墙马头墙 + 墨灰两坡飞檐屋顶 + 围合小院与月洞门（宽约 96 单位）
    courtyard_main: function (x, y, s) {
      return `<g transform="translate(${x.toFixed(1)},${y.toFixed(1)}) scale(${s.toFixed(3)})">` +
        // 院落台基投影与青石地台
        '<polygon points="-48,8 48,8 38,16 -38,16" fill="#C7D3D5"/>' +
        '<polygon points="-46,6 46,6 42,10 -42,10" fill="#EBF0F0"/>' +
        // 右侧围合小院白墙与月洞门
        '<polygon points="12,6 44,6 44,-12 12,-12" fill="#FFFFFF" stroke="#26242B" stroke-opacity="0.2" stroke-width="0.9"/>' +
        '<polygon points="44,6 50,2 50,-15 44,-12" fill="#D8D4DF"/>' +
        '<polygon points="10,-12 46,-12 51,-16 14,-16" fill="#4A4654"/>' +
        '<polygon points="24,6 24,-3 28,-8 34,-8 38,-3 38,6" fill="#26242B"/>' +
        '<polygon points="26,6 26,-2 29,-6 33,-6 36,-2 36,6" fill="#9ADBD6"/>' +
        // 主屋白墙（正面受光 + 侧面背光 + 马头墙阶梯山墙）
        '<polygon points="-38,6 14,6 14,-24 -38,-24" fill="#FAF9F7"/>' +
        '<polygon points="14,6 28,-1 28,-28 14,-24" fill="#DDD9E4"/>' +
        '<polygon points="-42,-20 -38,-20 -38,-34 -32,-34 -32,-40 -24,-40 -24,-24 -42,-24" fill="#FFFFFF"/>' +
        '<polygon points="-43,-22 -38,-22 -38,-25 -43,-25" fill="#26242B"/>' +
        '<polygon points="-39,-34 -31,-34 -31,-37 -39,-37" fill="#26242B"/>' +
        '<polygon points="-33,-40 -23,-40 -23,-43 -33,-43" fill="#26242B"/>' +
        // 墨灰两坡屋顶与上翘飞檐
        '<polygon points="-46,-21 -14,-48 16,-45 20,-22" fill="#4A4654"/>' +
        '<polygon points="-14,-48 16,-45 34,-26 20,-22" fill="#26242B"/>' +
        '<polygon points="-49,-23 -43,-20 -34,-24 -46,-25" fill="#26242B"/>' +
        '<polygon points="20,-22 34,-26 39,-29 31,-23" fill="#26242B"/>' +
        // 青绿屋脊瓦与粉红门窗格栅
        '<polygon points="-16,-49 17,-46 17,-43 -16,-46" fill="#3FB5AE"/>' +
        '<polygon points="-24,6 -8,6 -8,-12 -24,-12" fill="#26242B"/>' +
        '<polygon points="-22,6 -10,6 -10,-10 -22,-10" fill="#E8628A"/>' +
        '<polygon points="-20,-6 -12,-6 -12,-1 -20,-1" fill="#FCE4EC"/>' +
        '<polygon points="-2,-10 8,-10 8,-18 -2,-18" fill="#3FB5AE"/>' +
        '<path d="M-2,-14 H8 M3,-10 V-18" stroke="#FFFFFF" stroke-width="1"/>' +
      '</g>';
    },

    // 侧厢房院落：两层江南阁楼白墙 + 飞檐重脊 + 粉花庭院（宽约 82 单位）
    courtyard_side: function (x, y, s) {
      return `<g transform="translate(${x.toFixed(1)},${y.toFixed(1)}) scale(${s.toFixed(3)})">` +
        '<polygon points="-42,7 42,7 34,14 -34,14" fill="#C7D3D5"/>' +
        // 左翼小院矮墙
        '<polygon points="-40,6 -14,6 -14,-8 -40,-8" fill="#FFFFFF"/>' +
        '<polygon points="-42,-8 -13,-8 -13,-11 -42,-11" fill="#4A4654"/>' +
        // 院内粉梅花冠
        '<polygon points="-28,-8 -36,-18 -26,-26 -16,-19 -20,-8" fill="#F28CA6"/>' +
        '<polygon points="-26,-26 -16,-19 -20,-8 -27,-14" fill="#E8628A"/>' +
        // 厢房主体白墙
        '<polygon points="-16,6 24,6 24,-22 -16,-22" fill="#FAF9F7"/>' +
        '<polygon points="24,6 38,0 38,-26 24,-22" fill="#D9D5E1"/>' +
        // 下层腰檐
        '<polygon points="-22,-10 28,-10 42,-16 24,-14 -18,-14" fill="#4A4654"/>' +
        // 上层阁楼与两坡墨灰飞檐顶
        '<polygon points="-12,-22 20,-22 20,-34 -12,-34" fill="#FFFFFF"/>' +
        '<polygon points="20,-22 32,-26 32,-37 20,-34" fill="#DDD9E4"/>' +
        '<polygon points="-22,-32 4,-52 24,-49 26,-32" fill="#4A4654"/>' +
        '<polygon points="4,-52 24,-49 38,-34 26,-32" fill="#26242B"/>' +
        '<polygon points="2,-53 25,-50 25,-47 2,-50" fill="#3FB5AE"/>' +
        // 门窗细部
        '<polygon points="-4,6 10,6 10,-6 -4,-6" fill="#26242B"/>' +
        '<polygon points="-2,6 8,6 8,-4 -2,-4" fill="#3FB5AE"/>' +
        '<polygon points="-2,-24 10,-24 10,-31 -2,-31" fill="#E8628A"/>' +
        '<path d="M4,-24 V-31" stroke="#FFFFFF" stroke-width="1"/>' +
      '</g>';
    },

    // 石桥与莲池水塘（宽约 88 单位）
    bridge_pond: function (x, y, s) {
      return `<g transform="translate(${x.toFixed(1)},${y.toFixed(1)}) scale(${s.toFixed(3)})">` +
        // 低多边形青绿水塘
        '<polygon points="-46,4 -24,-8 22,-9 46,3 28,14 -26,14" fill="#9ADBD6"/>' +
        '<polygon points="-38,4 -18,-5 18,-6 38,3 22,11 -22,11" fill="#3FB5AE" fill-opacity="0.72"/>' +
        '<polygon points="-32,5 -16,2 -4,6 -20,8" fill="#FFFFFF" fill-opacity="0.65"/>' +
        '<polygon points="14,7 30,5 34,9 18,10" fill="#FFFFFF" fill-opacity="0.55"/>' +
        // 池畔荷叶与粉莲点缀
        '<polygon points="-34,6 -27,3 -22,7 -29,10" fill="#2E8F8A"/>' +
        '<polygon points="-29,4 -27,0 -25,4" fill="#E8628A"/>' +
        '<polygon points="26,2 34,0 38,4 30,6" fill="#2E8F8A"/>' +
        '<polygon points="31,1 33,-3 35,1" fill="#F28CA6"/>' +
        // 拱形白石桥
        '<polygon points="-32,5 -16,-14 16,-14 32,5 20,5 12,-5 -12,-5 -20,5" fill="#FFFFFF"/>' +
        '<polygon points="0,-14 16,-14 32,5 20,5 12,-5 0,-5" fill="#DCD8E3"/>' +
        '<polygon points="-26,-4 -14,-20 14,-20 26,-4 20,-4 11,-14 -11,-14 -20,-4" fill="#4A4654"/>' +
        '<polygon points="-14,-20 14,-20 14,-16 -14,-16" fill="#26242B"/>' +
        // 桥栏望柱（粉青点缀）
        '<polygon points="-16,-23 -12,-23 -12,-17 -16,-17" fill="#E8628A"/>' +
        '<polygon points="12,-23 16,-23 16,-17 12,-17" fill="#E8628A"/>' +
        '<polygon points="-2,-23 2,-23 2,-17 -2,-17" fill="#3FB5AE"/>' +
      '</g>';
    },

    // 低多边形江南翠树（双树丛，宽约 44 单位）
    tree_cluster: function (x, y, s) {
      return `<g transform="translate(${x.toFixed(1)},${y.toFixed(1)}) scale(${s.toFixed(3)})">` +
        '<polygon points="-18,6 18,6 12,11 -12,11" fill="#C7D3D5"/>' +
        // 主翠松
        '<polygon points="-8,6 -4,6 -4,-10 -8,-10" fill="#4A4654"/>' +
        '<polygon points="-6,-42 10,-22 -6,-16 -22,-22" fill="#3FB5AE"/>' +
        '<polygon points="-6,-42 10,-22 -6,-16" fill="#2E8F8A"/>' +
        '<polygon points="-6,-30 13,-12 -6,-7 -25,-12" fill="#63C9C3"/>' +
        '<polygon points="-6,-30 13,-12 -6,-7" fill="#3FB5AE"/>' +
        // 侧粉花小树
        '<polygon points="10,7 13,7 13,-4 10,-4" fill="#26242B"/>' +
        '<polygon points="12,-24 22,-13 18,-3 5,-3 2,-13" fill="#F28CA6"/>' +
        '<polygon points="12,-24 22,-13 18,-3 12,-3" fill="#E8628A"/>' +
      '</g>';
    },

    // 江南亭阁与石阶（宽约 64 单位）
    pavilion: function (x, y, s) {
      return `<g transform="translate(${x.toFixed(1)},${y.toFixed(1)}) scale(${s.toFixed(3)})">` +
        '<polygon points="-30,7 30,7 24,13 -24,13" fill="#C7D3D5"/>' +
        '<polygon points="-26,5 26,5 22,8 -22,8" fill="#FAF9F7"/>' +
        // 四根朱粉亭柱
        '<polygon points="-18,5 -14,5 -14,-18 -18,-18" fill="#E8628A"/>' +
        '<polygon points="14,5 18,5 18,-18 14,-18" fill="#CE4D76"/>' +
        '<polygon points="-6,3 -3,3 -3,-18 -6,-18" fill="#F28CA6"/>' +
        '<polygon points="3,3 6,3 6,-18 3,-18" fill="#E8628A"/>' +
        // 围栏白石
        '<polygon points="-16,2 16,2 16,-3 -16,-3" fill="#FFFFFF" stroke="#26242B" stroke-opacity="0.22" stroke-width="0.8"/>' +
        // 攒尖飞檐墨灰亭顶
        '<polygon points="-32,-16 0,-42 32,-16 20,-13 -20,-13" fill="#4A4654"/>' +
        '<polygon points="0,-42 32,-16 20,-13 0,-13" fill="#26242B"/>' +
        '<polygon points="-34,-18 -24,-15 -20,-17" fill="#26242B"/>' +
        '<polygon points="34,-18 24,-15 20,-17" fill="#26242B"/>' +
        '<polygon points="0,-48 4,-42 0,-38 -4,-42" fill="#3FB5AE"/>' +
      '</g>';
    }
  },

  // 标题左侧云纹粉月装饰翼
  title_wing_l: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 118 42" fill="none">' +
    '<polygon points="2,24 18,18 32,20 26,28 10,29" fill="#9ADBD6"/>' +
    '<polygon points="12,18 28,13 40,18 30,24 16,24" fill="#3FB5AE" fill-opacity="0.72"/>' +
    '<polygon points="48,6 60,11 64,22 58,33 46,36 35,31 32,20 37,10" fill="#F28CA6"/>' +
    '<polygon points="48,6 60,11 64,22 58,33 46,36 49,21" fill="#E8628A"/>' +
    '<polygon points="46,24 62,17 78,19 86,25 76,31 58,32 48,29" fill="#26242B"/>' +
    '<polygon points="54,22 68,18 78,21 70,26 56,26" fill="#4A4654"/>' +
    '<path d="M92,21 H108 V25 H96 V23 H104" stroke="#E8628A" stroke-width="1.5"/>' +
    '<polygon points="88,16 90,19 93,21 90,23 88,26 86,23 83,21 86,19" fill="#3FB5AE"/>' +
  '</svg>',

  // 标题右侧云纹粉月装饰翼
  title_wing_r: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 118 42" fill="none">' +
    '<polygon points="116,24 100,18 86,20 92,28 108,29" fill="#9ADBD6"/>' +
    '<polygon points="106,18 90,13 78,18 88,24 102,24" fill="#3FB5AE" fill-opacity="0.72"/>' +
    '<polygon points="70,6 58,11 54,22 60,33 72,36 83,31 86,20 81,10" fill="#F28CA6"/>' +
    '<polygon points="70,6 58,11 54,22 60,33 72,36 69,21" fill="#E8628A"/>' +
    '<polygon points="72,24 56,17 40,19 32,25 42,31 60,32 70,29" fill="#26242B"/>' +
    '<polygon points="64,22 50,18 40,21 48,26 62,26" fill="#4A4654"/>' +
    '<path d="M26,21 H10 V25 H22 V23 H14" stroke="#E8628A" stroke-width="1.5"/>' +
    '<polygon points="30,16 32,19 35,21 32,23 30,26 28,23 25,21 28,19" fill="#3FB5AE"/>' +
  '</svg>',

  // 面板四角精致「回」字纹角饰
  corner_hui: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none">' +
    '<path d="M1,18 V1 H18" stroke="#3FB5AE" stroke-width="2"/>' +
    '<path d="M5,14 V5 H14 V10 H9 V8 H11" stroke="#26242B" stroke-width="1.25"/>' +
    '<rect x="19" y="1" width="3" height="2" fill="#E8628A"/>' +
    '<rect x="1" y="19" width="2" height="3" fill="#E8628A"/>' +
  '</svg>',

  // 「开始」按钮内嵌粉色红日印章图形
  start_disc: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 36 36" fill="none">' +
    '<polygon points="18,3 28,8 33,18 28,28 18,33 8,28 3,18 8,8" fill="#F28CA6"/>' +
    '<polygon points="18,3 28,8 33,18 28,28 18,33 19,17" fill="#E8628A"/>' +
    '<polygon points="14,12 25,18 14,24 16.5,18" fill="#FFFFFF"/>' +
    '<path d="M5,23 L12,21 L16,24 L9,27 Z" fill="#26242B" fill-opacity="0.72"/>' +
  '</svg>'
};
