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

    // 宣纸冷白底与极淡彩墨晕染
    '<rect width="1920" height="1080" fill="url(#v12a-paper)"/>' +
    '<rect width="1920" height="1080" fill="url(#v12a-stage-glow)"/>' +
    '<rect width="1920" height="1080" fill="url(#v12a-pink-mist)"/>' +
    '<rect width="1920" height="1080" fill="url(#v12a-teal-mist)"/>' +

    // 极淡远山折面（左右两侧轻托，中央完全留白）
    '<polygon points="0,840 165,695 310,770 460,640 620,810 730,895 0,940" fill="url(#v12a-mt-far)"/>' +
    '<polygon points="0,920 140,780 280,850 420,760 560,910 0,980" fill="url(#v12a-mt-mid)"/>' +
    '<polygon points="1060,860 1240,715 1410,790 1595,620 1770,745 1920,665 1920,960 1060,960" fill="url(#v12a-mt-far)"/>' +
    '<polygon points="1220,920 1420,775 1565,830 1745,710 1920,805 1920,1000 1220,1000" fill="url(#v12a-mt-teal)"/>' +

    // 淡墨云烟条带（左上与右下轻盈掠过）
    '<path d="M-40,220 L140,220 L185,196 L275,196 L310,214 L430,214 L390,236 L250,236 L210,254 L70,254 L20,236 L-40,236 Z" fill="url(#v12a-cloud)"/>' +
    '<path d="M1280,178 L1430,178 L1468,158 L1560,158 L1594,174 L1740,174 L1695,194 L1540,194 L1495,210 L1350,210 Z" fill="url(#v12a-cloud)"/>' +
    '<path d="M60,890 L230,890 L275,868 L410,868 L455,888 L590,888 L540,912 L370,912 L320,930 L120,930 Z" fill="url(#v12a-cloud)"/>' +
    '<path d="M1110,928 L1280,928 L1330,906 L1490,906 L1545,926 L1760,926 L1710,952 L1450,952 L1390,968 L1160,968 Z" fill="url(#v12a-cloud)"/>' +

    // 中央舞台极淡粉月圆环暗纹（衬托小人而不抢戏）
    '<circle cx="870" cy="485" r="268" stroke="#26242B" stroke-opacity="0.06" stroke-width="1.2"/>' +
    '<circle cx="870" cy="485" r="286" stroke="#3FB5AE" stroke-opacity="0.11" stroke-width="1" stroke-dasharray="6 10"/>' +
    '<line x1="540" y1="485" x2="602" y2="485" stroke="#26242B" stroke-opacity="0.09" stroke-width="1"/>' +
    '<line x1="1138" y1="485" x2="1200" y2="485" stroke="#26242B" stroke-opacity="0.09" stroke-width="1"/>' +

    // 极克制的细墨边框线与十字星标（界园 + 余烬的现代感）
    '<rect x="20" y="18" width="1880" height="1044" stroke="#26242B" stroke-opacity="0.10" stroke-width="1"/>' +
    '<path d="M20,44 V18 H46 M1874,18 H1900 V44 M20,1036 V1062 H46 M1874,1062 H1900 V1036" stroke="#3FB5AE" stroke-opacity="0.45" stroke-width="1.8"/>' +
    '<polygon points="576,220 578,226 584,228 578,230 576,236 574,230 568,228 574,226" fill="#E8628A" fill-opacity="0.32"/>' +
    '<polygon points="1162,310 1164,315 1169,317 1164,319 1162,324 1160,319 1155,317 1160,315" fill="#3FB5AE" fill-opacity="0.38"/>' +
    '<polygon points="518,742 520,747 525,749 520,751 518,756 516,751 511,749 516,747" fill="#26242B" fill-opacity="0.18"/>' +
  '</svg>',

  // 小人脚下低多边形「沙河沙盘」舞台（俯视八角刻面台面 + 边缘微缩瓦房/小桥/陶罐/小树 + 细线刻度）
  stage: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 250" fill="none">' +
    // 地面硬边淡墨投影
    '<g id="stage-shadow">' +
      '<polygon points="110,168 188,128 418,128 498,168 424,218 186,218" fill="#D9D5DC" fill-opacity="0.62"/>' +
    '</g>' +
    // 八角刻面台座侧面与顶面（由 main.js 随旋转重绘光影与刻度）
    '<g id="stage-prism"></g>' +
    // 随旋转转动的俯视刻度盘与沙河细流
    '<g id="stage-dial"></g>' +
    // 沿台面边缘随旋转公转的微缩低多边形沙盘点缀（后景层：在人物脚后）
    '<g id="stage-props-back"></g>' +
    // 沿台面边缘随旋转公转的微缩低多边形沙盘点缀（前景层：在人物脚前边缘，绝不遮挡小人）
    '<g id="stage-props-front"></g>' +
  '</svg>',

  // 标题左侧云纹粉月装饰翼（界园志异风格）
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

  // 标题右侧云纹粉月装饰翼（镜像设计）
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
