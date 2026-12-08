(function () {
  'use strict';

  window.SHAHE_ICONS = window.SHAHE_ICONS || {};

  Object.assign(window.SHAHE_ICONS, {
    // 身体：粉色低多边形小人半身像（刻面平涂 + v89 双眼 + 青绿底座）
    tab_body:
      '<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
        // 硬边偏移底影
        '<polygon points="15,57 20,39 26,35 26,20 34,10 44,16 44,35 50,40 53,57" fill="#26242B" opacity="0.22"/>' +
        // 底座青绿刻面条
        '<polygon points="10,54 54,54 50,60 14,60" fill="#3FB5AE"/>' +
        '<polygon points="32,54 54,54 50,60 32,60" fill="#247D78"/>' +
        // 躯干与肩部（左右明暗刻面）
        '<polygon points="12,54 17,37 26,33 32,35 32,54" fill="#F6A4BA"/>' +
        '<polygon points="32,35 38,33 47,37 52,54 32,54" fill="#E8628A"/>' +
        '<polygon points="24,33 32,38 40,33 38,31 26,31" fill="#D24B74"/>' +
        // 头部低多边形刻面
        '<polygon points="23,18 32,8 32,34 24,32 22,25" fill="#F8B6C8"/>' +
        '<polygon points="32,8 41,18 42,25 40,32 32,34" fill="#F28CA6"/>' +
        '<polygon points="32,8 41,18 37,20 32,14" fill="#E8628A"/>' +
        '<polygon points="23,18 32,8 27,20" fill="#FCCAD8"/>' +
        // v89 标志性大白眼与深蓝瞳孔
        '<polygon points="25,19 29,18 31,21 29,25 25,24 24,21" fill="#F6F3EE"/>' +
        '<polygon points="35,18 39,19 40,21 39,24 35,25 33,21" fill="#F6F3EE"/>' +
        '<polygon points="26.5,20 29,20 29.5,22.5 27.5,23.5 26,22" fill="#2E4A85"/>' +
        '<polygon points="35,20 37.5,20 38,22 36.5,23.5 34.5,22.5" fill="#2E4A85"/>' +
        // 珊瑚红肩标装饰
        '<polygon points="14,43 19,41 18,46 13,47" fill="#FF6B57"/>' +
        '<polygon points="48,12 50,9 52,12 50,15" fill="#FF6B57"/>' +
      '</svg>',

    // 头部：刻面斜戴帽檐 + 棱角发簇 + 粉色面颊剪影
    tab_head:
      '<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
        '<polygon points="18,44 21,24 35,14 52,22 57,30 47,48 31,56" fill="#26242B" opacity="0.2"/>' +
        // 粉色刻面侧脸轮廓
        '<polygon points="22,30 34,26 42,35 39,51 28,55 21,45" fill="#F6A4BA"/>' +
        '<polygon points="34,26 42,35 39,51 31,54 32,37" fill="#E8628A"/>' +
        // 墨黑棱角发簇
        '<polygon points="15,36 18,22 27,26 24,42 18,45" fill="#26242B"/>' +
        '<polygon points="18,22 26,18 29,29 22,31" fill="#413D4D"/>' +
        '<polygon points="39,34 46,31 45,42 39,46" fill="#26242B"/>' +
        // 青绿低多边形帽冠与大帽檐
        '<polygon points="17,24 27,10 42,11 47,23 32,26" fill="#3FB5AE"/>' +
        '<polygon points="27,10 42,11 47,23 35,23 32,14" fill="#247D78"/>' +
        '<polygon points="17,24 27,10 31,18 22,25" fill="#7ED8D2"/>' +
        // 向前伸出的帽檐
        '<polygon points="29,23 56,22 53,30 33,31" fill="#26242B"/>' +
        '<polygon points="33,23 56,22 53,26 35,27" fill="#3E3B4A"/>' +
        // 珊瑚红帽顶纽扣与徽章
        '<polygon points="31,7 36,7 37,11 30,11" fill="#FF6B57"/>' +
        '<polygon points="25,18 29,16 30,21 26,22" fill="#F6F3EE"/>' +
      '</svg>',

    // 眼睛：几何棱角杏眼特写（象牙白眼白 + 青绿双面虹膜 + 珊瑚红星芒）
    tab_eyes:
      '<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
        // 外框菱形眼廓底影
        '<polygon points="7,34 22,19 46,19 59,34 45,49 21,49" fill="#26242B" opacity="0.18"/>' +
        // 上下墨黑棱角眼睑
        '<polygon points="5,32 21,15 43,15 59,32 45,25 19,25" fill="#26242B"/>' +
        '<polygon points="9,33 21,47 43,47 55,33 43,42 21,42" fill="#3B3847"/>' +
        // 象牙白刻面眼白
        '<polygon points="9,32 21,21 43,21 55,32 43,43 21,43" fill="#F6F3EE"/>' +
        '<polygon points="9,32 21,21 43,21 55,32 43,27 21,27" fill="#E3DDD5"/>' +
        // 青绿刻面虹膜
        '<polygon points="24,24 32,21 40,24 42,32 40,40 32,43 24,40 22,32" fill="#3FB5AE"/>' +
        '<polygon points="32,21 40,24 42,32 40,40 32,43 32,32" fill="#247D78"/>' +
        // 墨黑瞳孔与粉色反光切面
        '<polygon points="28,28 32,26 36,28 37,32 35,36 32,38 28,36 27,32" fill="#26242B"/>' +
        '<polygon points="25,35 30,38 27,40 23,37" fill="#F28CA6"/>' +
        // 高光与外侧珊瑚红眼角星标
        '<polygon points="26,25 30,25 29,29 25,28" fill="#F6F3EE"/>' +
        '<polygon points="50,15 53,12 56,15 53,18" fill="#FF6B57"/>' +
        '<polygon points="10,19 15,15 16,18 12,21" fill="#E8628A"/>' +
      '</svg>',

    // 上衣：低多边形刻面帽衫（青绿衣身 + 墨黑兜帽与抽绳 + 珊瑚红口袋贴标）
    tab_top:
      '<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
        '<polygon points="10,50 15,21 26,13 42,13 53,21 58,50 47,56 21,56" fill="#26242B" opacity="0.2"/>' +
        // 左右袖子刻面
        '<polygon points="7,47 13,20 22,18 19,49" fill="#247D78"/>' +
        '<polygon points="57,47 51,20 42,18 45,49" fill="#1D6662"/>' +
        // 衣身左右明暗刻面
        '<polygon points="18,18 32,16 32,54 17,54" fill="#3FB5AE"/>' +
        '<polygon points="32,16 46,18 47,54 32,54" fill="#2E9690"/>' +
        // 下摆与袖口罗纹（象牙白）
        '<polygon points="17,50 47,50 46,55 18,55" fill="#F6F3EE"/>' +
        '<polygon points="7,44 19,45 18,50 8,49" fill="#F6F3EE"/>' +
        '<polygon points="45,45 57,44 56,49 46,50" fill="#E3DDD5"/>' +
        // 兜帽刻面（墨黑内衬 + 亮青外翻）
        '<polygon points="21,17 25,9 39,9 43,17 32,24" fill="#26242B"/>' +
        '<polygon points="23,14 32,19 41,14 38,21 32,25 26,21" fill="#7ED8D2"/>' +
        // 袋鼠口袋（粉色撞色）
        '<polygon points="22,36 42,36 44,47 20,47" fill="#F28CA6"/>' +
        '<polygon points="32,36 42,36 44,47 32,47" fill="#E8628A"/>' +
        // 抽绳与珊瑚红胸标
        '<polygon points="28,22 30,22 29,33 27,33" fill="#F6F3EE"/>' +
        '<polygon points="34,22 36,22 37,32 35,32" fill="#F6F3EE"/>' +
        '<polygon points="37,26 42,26 42,30 37,30" fill="#FF6B57"/>' +
      '</svg>',

    // 裤子：低多边形刻面直筒牛仔裤（深墨蓝 + 青绿亮面 + 粉色腰带 + 卷边）
    tab_pants:
      '<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
        '<polygon points="18,12 48,12 52,57 38,57 34,34 30,57 16,57" fill="#26242B" opacity="0.2"/>' +
        // 左裤腿刻面
        '<polygon points="16,16 32,16 32,30 27,55 14,55" fill="#2B5B66"/>' +
        '<polygon points="16,16 24,16 22,55 14,55" fill="#3FB5AE"/>' +
        // 右裤腿刻面（偏暗形成立体对比）
        '<polygon points="32,16 48,16 50,55 37,55 32,30" fill="#26242B"/>' +
        '<polygon points="32,16 41,16 42,55 37,55 32,30" fill="#374C56"/>' +
        // 粉色腰带与珊瑚红扣头
        '<polygon points="16,10 48,10 48,17 16,17" fill="#E8628A"/>' +
        '<polygon points="16,10 32,10 32,17 16,17" fill="#F28CA6"/>' +
        '<polygon points="29,9 35,9 35,18 29,18" fill="#FF6B57"/>' +
        // 斜插口袋细节
        '<polygon points="16,18 23,18 17,26" fill="#26242B"/>' +
        '<polygon points="48,18 41,18 47,26" fill="#3FB5AE"/>' +
        // 象牙白卷边裤脚
        '<polygon points="14,51 27,51 27,56 14,56" fill="#F6F3EE"/>' +
        '<polygon points="37,51 50,51 50,56 37,56" fill="#E3DDD5"/>' +
      '</svg>',

    // 鞋：低多边形厚底运动鞋侧影（粉色鞋面 + 象牙白中底 + 青绿折线 + 珊瑚红鞋舌）
    tab_shoes:
      '<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
        '<polygon points="8,49 12,24 25,22 39,34 57,38 58,49" fill="#26242B" opacity="0.22"/>' +
        // 鞋底（墨黑外底 + 象牙白厚中底）
        '<polygon points="6,46 57,46 55,51 8,51" fill="#26242B"/>' +
        '<polygon points="6,40 58,40 57,46 7,46" fill="#F6F3EE"/>' +
        '<polygon points="34,40 58,40 57,46 34,46" fill="#E3DDD5"/>' +
        // 鞋帮主体（粉色双刻面）
        '<polygon points="9,40 12,20 24,24 38,32 56,35 58,40" fill="#F28CA6"/>' +
        '<polygon points="24,24 38,32 56,35 58,40 31,40" fill="#E8628A"/>' +
        // 墨黑鞋领与后跟稳定片
        '<polygon points="9,40 11,28 19,31 18,40" fill="#26242B"/>' +
        '<polygon points="12,20 20,18 25,25 16,25" fill="#26242B"/>' +
        // 珊瑚红鞋舌
        '<polygon points="23,23 29,17 35,23 29,28" fill="#FF6B57"/>' +
        // 青绿闪电折线侧标
        '<polygon points="21,34 33,28 31,34 42,33 30,39 31,35" fill="#3FB5AE"/>' +
        // 象牙白鞋带斜条
        '<polygon points="31,26 36,24 38,26 33,28" fill="#F6F3EE"/>' +
        '<polygon points="36,29 41,27 43,29 38,31" fill="#F6F3EE"/>' +
      '</svg>',

    // 配饰：低多边形折角围巾结 + 青绿菱形玉坠挂饰
    tab_acc:
      '<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
        '<polygon points="12,22 52,18 54,32 42,35 45,56 32,52 24,56 26,35 12,32" fill="#26242B" opacity="0.2"/>' +
        // 围巾垂带（左右刻面）
        '<polygon points="23,28 33,28 30,54 20,51" fill="#E8628A"/>' +
        '<polygon points="33,28 43,28 46,52 36,55" fill="#FF6B57"/>' +
        '<polygon points="33,28 39,28 41,53 36,55" fill="#E0503E"/>' +
        // 围巾颈环（粉色与象牙白斜纹）
        '<polygon points="10,20 32,15 54,20 51,31 32,34 13,31" fill="#F28CA6"/>' +
        '<polygon points="32,15 54,20 51,31 32,34" fill="#E8628A"/>' +
        '<polygon points="15,21 21,19 20,31 14,30" fill="#F6F3EE"/>' +
        '<polygon points="44,19 49,20 47,30 42,31" fill="#F6F3EE"/>' +
        // 中心墨黑结扣与青绿菱形挂坠
        '<polygon points="26,22 38,22 37,33 27,33" fill="#26242B"/>' +
        '<polygon points="32,31 38,39 32,48 26,39" fill="#3FB5AE"/>' +
        '<polygon points="32,31 38,39 32,48" fill="#247D78"/>' +
        '<polygon points="32,34 35,39 32,43 29,39" fill="#7ED8D2"/>' +
      '</svg>',

    // 颜色：低多边形扇形色卡（粉/青绿/珊瑚红三片刻面色板 + 墨黑转轴）
    tab_color:
      '<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
        '<polygon points="11,48 16,17 31,14 45,19 56,33 48,54 18,54" fill="#26242B" opacity="0.2"/>' +
        // 最右侧珊瑚红色卡
        '<polygon points="24,48 44,18 56,28 39,53" fill="#FF6B57"/>' +
        '<polygon points="44,18 56,28 50,36 39,26" fill="#FF8C7A"/>' +
        // 中间青绿色卡
        '<polygon points="18,48 29,12 44,16 34,51" fill="#3FB5AE"/>' +
        '<polygon points="29,12 44,16 41,26 26,22" fill="#7ED8D2"/>' +
        // 最左侧粉色色卡
        '<polygon points="11,15 26,13 30,50 15,52" fill="#E8628A"/>' +
        '<polygon points="11,15 26,13 27,24 12,26" fill="#F6A4BA"/>' +
        // 象牙白细裁切标线
        '<polygon points="14,32 25,31 25,34 14,35" fill="#F6F3EE"/>' +
        '<polygon points="29,31 38,33 37,36 28,34" fill="#F6F3EE"/>' +
        // 底部墨黑铆钉转轴
        '<polygon points="16,44 26,41 31,49 23,55 15,52" fill="#26242B"/>' +
        '<polygon points="20,46 24,45 26,49 22,51" fill="#F6F3EE"/>' +
      '</svg>',

    // 沙河标志图形：路牌贴纸印章（象牙白贴纸外边 + 界园红日圆盘 + 低多边形古镇屋檐与青绿沙河 + 回字角纹）
    mark_seal:
      '<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
        // 八边形贴纸白边与硬边投影
        '<polygon points="25,6 57,6 76,25 76,57 57,76 25,76 6,57 6,25" fill="#26242B" opacity="0.28"/>' +
        '<polygon points="23,3 57,3 77,23 77,57 57,77 23,77 3,57 3,23" fill="#F6F3EE"/>' +
        // 墨黑印章内底板
        '<polygon points="25,8 55,8 72,25 72,55 55,72 25,72 8,55 8,25" fill="#26242B"/>' +
        // 界园志异风格：粉红-珊瑚红日圆盘（低多边形八角日）
        '<polygon points="34,16 46,16 54,24 54,36 46,44 34,44 26,36 26,24" fill="#FF6B57"/>' +
        '<polygon points="34,16 46,16 54,24 40,30 26,24" fill="#F28CA6"/>' +
        // 古镇低多边形飞檐屋顶
        '<polygon points="15,43 40,29 65,43 58,47 40,37 22,47" fill="#F6F3EE"/>' +
        '<polygon points="40,29 65,43 58,47 40,37" fill="#D7D1C9"/>' +
        '<polygon points="23,45 40,36 57,45 53,51 27,51" fill="#E8628A"/>' +
        // 青绿刻面沙河水带
        '<polygon points="12,53 34,49 48,55 68,51 62,62 46,66 30,60 18,62" fill="#3FB5AE"/>' +
        '<polygon points="34,49 48,55 46,66 30,60" fill="#7ED8D2"/>' +
        // 克制的回字纹四角刻度与十字星标
        '<path d="M16,22 L16,16 L22,16 M58,16 L64,16 L64,22 M16,58 L16,64 L22,64 M58,64 L64,64 L64,58" fill="none" stroke="#3FB5AE" stroke-width="2" stroke-linecap="square"/>' +
        '<polygon points="40,10 42,13 40,16 38,13" fill="#F6F3EE"/>' +
      '</svg>'
  });
})();
