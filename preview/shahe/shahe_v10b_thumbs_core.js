(function () {
  'use strict';

  window.SHAHE_THUMBS = {
    // 0. 帽衫：森林青绿针织卫衣（左上受光、兜袋、抽绳、袖口与下摆罗纹）
    thumb_hoodie:
      '<svg viewBox="0 0 160 160" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
        '<defs>' +
          '<radialGradient id="th-hd-sh" cx="50%" cy="50%" r="50%">' +
            '<stop offset="0%" stop-color="#27463B" stop-opacity="0.22"/>' +
            '<stop offset="100%" stop-color="#27463B" stop-opacity="0"/>' +
          '</radialGradient>' +
          '<linearGradient id="th-hd-body" x1="28" y1="26" x2="132" y2="138" gradientUnits="userSpaceOnUse">' +
            '<stop offset="0%" stop-color="#69AE94"/>' +
            '<stop offset="46%" stop-color="#43866E"/>' +
            '<stop offset="100%" stop-color="#295B4A"/>' +
          '</linearGradient>' +
          '<linearGradient id="th-hd-hood" x1="56" y1="20" x2="104" y2="62" gradientUnits="userSpaceOnUse">' +
            '<stop offset="0%" stop-color="#75BA9F"/>' +
            '<stop offset="100%" stop-color="#356D59"/>' +
          '</linearGradient>' +
          '<linearGradient id="th-hd-inner" x1="66" y1="28" x2="94" y2="58" gradientUnits="userSpaceOnUse">' +
            '<stop offset="0%" stop-color="#1E4336"/>' +
            '<stop offset="100%" stop-color="#2E614F"/>' +
          '</linearGradient>' +
          '<linearGradient id="th-hd-rib" x1="48" y1="122" x2="112" y2="136" gradientUnits="userSpaceOnUse">' +
            '<stop offset="0%" stop-color="#3A7560"/>' +
            '<stop offset="100%" stop-color="#214B3C"/>' +
          '</linearGradient>' +
          '<linearGradient id="th-hd-pocket" x1="54" y1="88" x2="106" y2="120" gradientUnits="userSpaceOnUse">' +
            '<stop offset="0%" stop-color="#569B82"/>' +
            '<stop offset="100%" stop-color="#2D624F"/>' +
          '</linearGradient>' +
        '</defs>' +
        // 底部柔和落地影
        '<ellipse cx="83" cy="140" rx="46" ry="9" fill="url(#th-hd-sh)"/>' +
        // 后帽檐立体轮廓
        '<path d="M56 44C54 27 65 18 80 18C95 18 106 27 104 44L98 54H62L56 44Z" fill="url(#th-hd-hood)"/>' +
        '<path d="M64 46C63 32 70 25 80 25C90 25 97 32 96 46C92 52 86 55 80 55C74 55 68 52 64 46Z" fill="url(#th-hd-inner)"/>' +
        // 卫衣主体与双袖
        '<path d="M56 43L35 52C28 55 24 61 22 69L16 108C15 113 18 117 23 117H34C38 117 41 114 42 110L48 80V128C48 133 52 136 57 136H103C108 136 112 133 112 128V80L118 110C119 114 122 117 126 117H137C142 117 145 113 144 108L138 69C136 61 132 55 125 52L104 43C97 53 89 58 80 58C71 58 63 53 56 43Z" fill="url(#th-hd-body)"/>' +
        // 左肩柔光与袖弯立体阴影
        '<path d="M56 44L36 52C29 55 25 61 23 69L19 98C23 86 29 73 38 65C46 58 53 54 60 51L56 44Z" fill="#9BD8C1" fill-opacity="0.28"/>' +
        '<path d="M48 79L44 111L48 116V79Z" fill="#1E4638" fill-opacity="0.28"/>' +
        '<path d="M112 79L116 111L112 116V79Z" fill="#183A2E" fill-opacity="0.34"/>' +
        // 袖口罗纹
        '<path d="M16.5 107L39.5 109.5L38 115.5C37.4 117.2 35.8 118 33.8 118H22.2C18.4 118 15.8 114.6 16.5 110.5V107Z" fill="url(#th-hd-rib)"/>' +
        '<path d="M143.5 107L120.5 109.5L122 115.5C122.6 117.2 124.2 118 126.2 118H137.8C141.6 118 144.2 114.6 143.5 110.5V107Z" fill="url(#th-hd-rib)"/>' +
        // 下摆罗纹与纵向针织纹
        '<path d="M48 124H112V129C112 133.5 108.5 137 104 137H56C51.5 137 48 133.5 48 129V124Z" fill="url(#th-hd-rib)"/>' +
        '<g stroke="#7FC1A8" stroke-opacity="0.22" stroke-width="1.2" stroke-linecap="round">' +
          '<line x1="56" y1="126" x2="56" y2="135"/><line x1="64" y1="126" x2="64" y2="135"/>' +
          '<line x1="72" y1="126" x2="72" y2="135"/><line x1="80" y1="126" x2="80" y2="135"/>' +
          '<line x1="88" y1="126" x2="88" y2="135"/><line x1="96" y1="126" x2="96" y2="135"/>' +
          '<line x1="104" y1="126" x2="104" y2="135"/>' +
        '</g>' +
        // 袋鼠前兜（带阴影底边和走线）
        '<path d="M62 91H98L105 117C105.5 119.2 103.8 121.2 101.6 121.2H58.4C56.2 121.2 54.5 119.2 55 117L62 91Z" fill="url(#th-hd-pocket)"/>' +
        '<path d="M62 91L55.5 116.5C57.5 114 60 107 62 99V91Z" fill="#1B4134" fill-opacity="0.26"/>' +
        '<path d="M98 91L104.5 116.5C102.5 114 100 107 98 99V91Z" fill="#1B4134" fill-opacity="0.3"/>' +
        '<path d="M63.5 93H96.5" stroke="#9AD9C2" stroke-opacity="0.45" stroke-width="1.2" stroke-dasharray="3 2.5"/>' +
        // 领口叠层与金属气眼 + 奶油白抽绳
        '<path d="M58 44C64 54 71.5 59.5 80 59.5C88.5 59.5 96 54 102 44" stroke="#85C7AE" stroke-opacity="0.4" stroke-width="2" stroke-linecap="round"/>' +
        '<circle cx="72" cy="56" r="2.3" fill="#DDE6E1"/><circle cx="72" cy="56" r="1.1" fill="#234B3D"/>' +
        '<circle cx="88" cy="56" r="2.3" fill="#DDE6E1"/><circle cx="88" cy="56" r="1.1" fill="#234B3D"/>' +
        '<path d="M72 57C71.5 67 70.5 75 71 83" stroke="#F6F1E6" stroke-width="2.6" stroke-linecap="round"/>' +
        '<path d="M88 57C88.5 67 89.8 75 88.8 81" stroke="#EAE2D2" stroke-width="2.6" stroke-linecap="round"/>' +
        '<rect x="69.6" y="81.5" width="2.8" height="4.8" rx="1.2" fill="#D4C5AE"/>' +
        '<rect x="87.4" y="79.5" width="2.8" height="4.8" rx="1.2" fill="#C4B49B"/>' +
      '</svg>',

    // 1. 牛仔裤：经典丹宁蓝直筒裤（水洗高光、明线缝线、前袋、铜扣铆钉与裤脚折边）
    thumb_jeans:
      '<svg viewBox="0 0 160 160" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
        '<defs>' +
          '<radialGradient id="th-jn-sh" cx="50%" cy="50%" r="50%">' +
            '<stop offset="0%" stop-color="#1E3552" stop-opacity="0.22"/>' +
            '<stop offset="100%" stop-color="#1E3552" stop-opacity="0"/>' +
          '</radialGradient>' +
          '<linearGradient id="th-jn-main" x1="42" y1="22" x2="118" y2="142" gradientUnits="userSpaceOnUse">' +
            '<stop offset="0%" stop-color="#6A95C4"/>' +
            '<stop offset="48%" stop-color="#446E9E"/>' +
            '<stop offset="100%" stop-color="#29486E"/>' +
          '</linearGradient>' +
          '<linearGradient id="th-jn-legR" x1="80" y1="45" x2="114" y2="142" gradientUnits="userSpaceOnUse">' +
            '<stop offset="0%" stop-color="#537EAD"/>' +
            '<stop offset="55%" stop-color="#385E8A"/>' +
            '<stop offset="100%" stop-color="#223E61"/>' +
          '</linearGradient>' +
          '<linearGradient id="th-jn-wash" x1="54" y1="54" x2="72" y2="112" gradientUnits="userSpaceOnUse">' +
            '<stop offset="0%" stop-color="#98BEE6" stop-opacity="0.46"/>' +
            '<stop offset="100%" stop-color="#98BEE6" stop-opacity="0"/>' +
          '</linearGradient>' +
          '<linearGradient id="th-jn-cuff" x1="46" y1="132" x2="114" y2="143" gradientUnits="userSpaceOnUse">' +
            '<stop offset="0%" stop-color="#89AACD"/>' +
            '<stop offset="100%" stop-color="#5C7DA1"/>' +
          '</linearGradient>' +
        '</defs>' +
        '<ellipse cx="82" cy="144" rx="38" ry="8" fill="url(#th-jn-sh)"/>' +
        // 裤身主体
        '<path d="M47 23C47 20.8 48.8 19 51 19H109C111.2 19 113 20.8 113 23V46L117 137C117.1 139.8 114.9 142 112.1 142H92.8C90.2 142 88.1 140 88 137.4L81.5 67H78.5L72 137.4C71.9 140 69.8 142 67.2 142H47.9C45.1 142 42.9 139.8 43 137L47 46V23Z" fill="url(#th-jn-main)"/>' +
        // 右腿背光层次
        '<path d="M80 46H113L117 137C117.1 139.8 114.9 142 112.1 142H92.8C90.2 142 88.1 140 88 137.4L81.5 67H80V46Z" fill="url(#th-jn-legR)"/>' +
        // 大腿柔和水洗高光（左腿亮，右腿微亮）
        '<ellipse cx="62" cy="84" rx="10" ry="30" fill="url(#th-jn-wash)"/>' +
        '<ellipse cx="98" cy="86" rx="9" ry="26" fill="url(#th-jn-wash)" fill-opacity="0.55"/>' +
        // 腰头与皮带袢
        '<rect x="47" y="19" width="66" height="11" rx="2.5" fill="#3B628E"/>' +
        '<rect x="47" y="19" width="66" height="3" rx="1.5" fill="#7EA6D1" fill-opacity="0.45"/>' +
        '<rect x="57" y="18.5" width="4.2" height="12.5" rx="1.2" fill="#4E78A6"/>' +
        '<rect x="98.8" y="18.5" width="4.2" height="12.5" rx="1.2" fill="#365A84"/>' +
        // 琥珀金牛仔明线（腰头、门襟、口袋与侧缝）
        '<g stroke="#E3B56D" stroke-width="1.35" stroke-linecap="round" stroke-dasharray="3.2 2.4">' +
          '<line x1="49" y1="28.5" x2="111" y2="28.5"/>' +
          '<path d="M80 31V55C80 59 77 61 74 61"/>' +
          '<path d="M48 45C56 45 63 40 65 31"/>' +
          '<path d="M112 45C104 45 97 40 95 31"/>' +
          '<line x1="48.5" y1="50" x2="45.2" y2="131"/>' +
          '<line x1="111.5" y1="50" x2="114.8" y2="131"/>' +
        '</g>' +
        // 怀表小袋
        '<path d="M98 33H108V40.5C108 42.2 106.6 43.5 105 43.5H101C99.3 43.5 98 42.2 98 40.5V33Z" fill="#32557D" stroke="#E3B56D" stroke-width="1" stroke-dasharray="2.4 2"/>' +
        // 黄铜腰扣与袋口小铆钉
        '<circle cx="80" cy="24.5" r="3.4" fill="#E3B773"/>' +
        '<circle cx="80" cy="24.5" r="1.9" fill="#B68443"/>' +
        '<circle cx="64.5" cy="33.5" r="1.5" fill="#E6BC79"/>' +
        '<circle cx="95.5" cy="33.5" r="1.5" fill="#E6BC79"/>' +
        '<circle cx="50.5" cy="44.5" r="1.4" fill="#D5A662"/>' +
        '<circle cx="109.5" cy="44.5" r="1.4" fill="#D5A662"/>' +
        // 裆部柔和褶皱
        '<path d="M72 62C75 64 78 65 80 65C82 65 85 64 88 62" stroke="#1F3B5C" stroke-opacity="0.38" stroke-width="1.6" stroke-linecap="round"/>' +
        // 翻边裤脚（显出牛仔布内里浅灰蓝质感）
        '<rect x="43" y="133" width="29" height="9" rx="2.5" fill="url(#th-jn-cuff)"/>' +
        '<rect x="88" y="133" width="29" height="9" rx="2.5" fill="url(#th-jn-cuff)"/>' +
        '<line x1="45" y1="135.5" x2="70" y2="135.5" stroke="#E3B56D" stroke-width="1.1" stroke-dasharray="2.8 2.2"/>' +
        '<line x1="90" y1="135.5" x2="115" y2="135.5" stroke="#E3B56D" stroke-width="1.1" stroke-dasharray="2.8 2.2"/>' +
      '</svg>',

    // 2. 棒球帽：暖珊瑚陶红六片帽（立体帽冠、顶扣、透气孔、多层弧形帽檐与车线）
    thumb_cap:
      '<svg viewBox="0 0 160 160" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
        '<defs>' +
          '<radialGradient id="th-cp-sh" cx="50%" cy="50%" r="50%">' +
            '<stop offset="0%" stop-color="#6B2B20" stop-opacity="0.22"/>' +
            '<stop offset="100%" stop-color="#6B2B20" stop-opacity="0"/>' +
          '</radialGradient>' +
          '<linearGradient id="th-cp-crown" x1="34" y1="36" x2="118" y2="108" gradientUnits="userSpaceOnUse">' +
            '<stop offset="0%" stop-color="#F2947D"/>' +
            '<stop offset="46%" stop-color="#DE6A52"/>' +
            '<stop offset="100%" stop-color="#A8422F"/>' +
          '</linearGradient>' +
          '<linearGradient id="th-cp-front" x1="68" y1="42" x2="120" y2="102" gradientUnits="userSpaceOnUse">' +
            '<stop offset="0%" stop-color="#EB7E66"/>' +
            '<stop offset="100%" stop-color="#B94B36"/>' +
          '</linearGradient>' +
          '<linearGradient id="th-cp-brim" x1="82" y1="88" x2="144" y2="116" gradientUnits="userSpaceOnUse">' +
            '<stop offset="0%" stop-color="#E97D65"/>' +
            '<stop offset="65%" stop-color="#C6543E"/>' +
            '<stop offset="100%" stop-color="#9A3B29"/>' +
          '</linearGradient>' +
        '</defs>' +
        '<ellipse cx="82" cy="122" rx="54" ry="11" fill="url(#th-cp-sh)"/>' +
        // 帽檐下阴影层
        '<path d="M78 103C104 98 134 102 144 111C146 113 144 117 139 118.5C119 124 91 122 69 115L78 103Z" fill="#7D2E20"/>' +
        // 帽冠主体
        '<path d="M24 99C24 64 46 42 75 42C102 42 122 63 123 95C108 105 88 110 64 110C46 110 31 106 24 99Z" fill="url(#th-cp-crown)"/>' +
        // 前片立体分面
        '<path d="M75 42C98 42 121 63 123 95C109 103 95 107 79 108C80 79 79 56 75 42Z" fill="url(#th-cp-front)"/>' +
        // 左上顶冠柔光
        '<path d="M36 74C41 56 56 46 73 45C59 53 49 65 44 82C40 80 37 78 36 74Z" fill="#FFC5B6" fill-opacity="0.34"/>' +
        // 顶扣
        '<ellipse cx="75" cy="41.5" rx="6.5" ry="3.6" fill="#C4533D"/>' +
        '<ellipse cx="74" cy="40.5" rx="4.5" ry="2.2" fill="#F5A48F"/>' +
        // 分片拼缝走线
        '<path d="M75 45C62 60 54 80 53 108" stroke="#8C3323" stroke-opacity="0.32" stroke-width="1.5"/>' +
        '<path d="M75 45C84 61 89 80 89 107" stroke="#8C3323" stroke-opacity="0.28" stroke-width="1.5"/>' +
        '<path d="M74 45C61 60 53 80 52 108" stroke="#FFC2B3" stroke-opacity="0.32" stroke-width="1" stroke-dasharray="3 2.6"/>' +
        // 刺绣透气孔
        '<circle cx="48" cy="65" r="2.2" fill="#9A3B2A" stroke="#F4A08B" stroke-width="1"/>' +
        '<circle cx="64" cy="59" r="2.2" fill="#9A3B2A" stroke="#F4A08B" stroke-width="1"/>' +
        '<circle cx="94" cy="62" r="2.2" fill="#903525" stroke="#EA8D77" stroke-width="1"/>' +
        // 侧面小织标
        '<rect x="33" y="92" width="12" height="5" rx="2" fill="#FAF4EC" fill-opacity="0.9"/>' +
        // 弯弧帽檐主体
        '<path d="M72 98C95 92 127 94 142 106C145 108.5 144 113 139 114.5C119 120.5 92 118.5 68 111C65 106 67 100 72 98Z" fill="url(#th-cp-brim)"/>' +
        // 帽檐高光与双道车线
        '<path d="M84 98C105 95 127 98 139 107" stroke="#FFCABD" stroke-opacity="0.45" stroke-width="1.8" stroke-linecap="round"/>' +
        '<path d="M76 105C99 101 124 104 138 112" stroke="#893121" stroke-opacity="0.34" stroke-width="1.2" stroke-dasharray="3.5 2.5"/>' +
        '<path d="M73 109C97 106 121 109 135 115" stroke="#893121" stroke-opacity="0.28" stroke-width="1.1" stroke-dasharray="3.5 2.5"/>' +
      '</svg>',

    // 3. 圆框眼镜：精致深灰蓝与香槟金鼻梁圆框眼镜（立体镜腿、镜片通透反光）
    thumb_glasses:
      '<svg viewBox="0 0 160 160" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
        '<defs>' +
          '<radialGradient id="th-gl-sh" cx="50%" cy="50%" r="50%">' +
            '<stop offset="0%" stop-color="#2B3442" stop-opacity="0.2"/>' +
            '<stop offset="100%" stop-color="#2B3442" stop-opacity="0"/>' +
          '</radialGradient>' +
          '<linearGradient id="th-gl-frame" x1="22" y1="60" x2="138" y2="112" gradientUnits="userSpaceOnUse">' +
            '<stop offset="0%" stop-color="#5B6578"/>' +
            '<stop offset="50%" stop-color="#3A4252"/>' +
            '<stop offset="100%" stop-color="#252B36"/>' +
          '</linearGradient>' +
          '<linearGradient id="th-gl-lens" x1="30" y1="66" x2="72" y2="108" gradientUnits="userSpaceOnUse">' +
            '<stop offset="0%" stop-color="#E7F6F8" stop-opacity="0.92"/>' +
            '<stop offset="55%" stop-color="#C6E4EA" stop-opacity="0.58"/>' +
            '<stop offset="100%" stop-color="#8BBBC7" stop-opacity="0.45"/>' +
          '</linearGradient>' +
          '<linearGradient id="th-gl-gold" x1="68" y1="78" x2="92" y2="90" gradientUnits="userSpaceOnUse">' +
            '<stop offset="0%" stop-color="#E6CCA2"/>' +
            '<stop offset="100%" stop-color="#B08E5F"/>' +
          '</linearGradient>' +
        '</defs>' +
        '<ellipse cx="80" cy="124" rx="54" ry="9" fill="url(#th-gl-sh)"/>' +
        // 透视镜腿（半折叠立体感）
        '<path d="M24 81L44 50C46 47 50 46 53 48L59 52" stroke="#4D5668" stroke-width="5.2" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<path d="M136 81L116 50C114 47 110 46 107 48L101 52" stroke="#394150" stroke-width="5.2" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<path d="M25 80L44 50.5C45.8 48 49 47.2 51.6 48.8" stroke="#7E899E" stroke-opacity="0.5" stroke-width="1.6" stroke-linecap="round"/>' +
        // 香槟金拱形鼻梁与鼻托
        '<path d="M71 84C74.5 78.5 85.5 78.5 89 84" stroke="url(#th-gl-gold)" stroke-width="4.2" stroke-linecap="round"/>' +
        '<ellipse cx="72.5" cy="91" rx="2.4" ry="4.2" transform="rotate(-14 72.5 91)" fill="#E9DFD0" stroke="#B7986B" stroke-width="1"/>' +
        '<ellipse cx="87.5" cy="91" rx="2.4" ry="4.2" transform="rotate(14 87.5 91)" fill="#E9DFD0" stroke="#B7986B" stroke-width="1"/>' +
        // 左右镜片（清透浅青玻璃质感）
        '<circle cx="48" cy="88" r="22.5" fill="url(#th-gl-lens)"/>' +
        '<circle cx="112" cy="88" r="22.5" fill="url(#th-gl-lens)"/>' +
        // 镜片斜向高光反光条
        '<path d="M35 76L49 69L39 95L30 89L35 76Z" fill="#FFFFFF" fill-opacity="0.62"/>' +
        '<path d="M46 103L59 73L63 76L51 105L46 103Z" fill="#FFFFFF" fill-opacity="0.34"/>' +
        '<path d="M99 76L113 69L103 95L94 89L99 76Z" fill="#FFFFFF" fill-opacity="0.58"/>' +
        '<path d="M110 103L123 73L127 76L115 105L110 103Z" fill="#FFFFFF" fill-opacity="0.3"/>' +
        // 左右圆框主体（无生硬纯黑边，用金属质感渐变圆环）
        '<circle cx="48" cy="88" r="23.5" stroke="url(#th-gl-frame)" stroke-width="5.6"/>' +
        '<circle cx="112" cy="88" r="23.5" stroke="url(#th-gl-frame)" stroke-width="5.6"/>' +
        // 镜框左上受光细高光弧
        '<path d="M31 74C36 66.5 46 63 56 65.5" stroke="#9AA5B8" stroke-opacity="0.65" stroke-width="1.6" stroke-linecap="round"/>' +
        '<path d="M95 74C100 66.5 110 63 120 65.5" stroke="#9AA5B8" stroke-opacity="0.55" stroke-width="1.6" stroke-linecap="round"/>' +
        // 两侧香槟金桩头铆钉
        '<rect x="20.5" y="81.5" width="6.2" height="3.6" rx="1.5" fill="url(#th-gl-gold)"/>' +
        '<rect x="133.3" y="81.5" width="6.2" height="3.6" rx="1.5" fill="url(#th-gl-gold)"/>' +
      '</svg>',

    // 4. 运动鞋：珊瑚红配奶油白厚底休闲跑鞋（鞋带、拼接鞋面、缓震白底与防滑胶底）
    thumb_sneakers:
      '<svg viewBox="0 0 160 160" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
        '<defs>' +
          '<radialGradient id="th-sn-sh" cx="50%" cy="50%" r="50%">' +
            '<stop offset="0%" stop-color="#3A2825" stop-opacity="0.24"/>' +
            '<stop offset="100%" stop-color="#3A2825" stop-opacity="0"/>' +
          '</radialGradient>' +
          '<linearGradient id="th-sn-upper" x1="28" y1="52" x2="128" y2="108" gradientUnits="userSpaceOnUse">' +
            '<stop offset="0%" stop-color="#F28973"/>' +
            '<stop offset="50%" stop-color="#DE5F4B"/>' +
            '<stop offset="100%" stop-color="#AE3F2E"/>' +
          '</linearGradient>' +
          '<linearGradient id="th-sn-sole" x1="24" y1="102" x2="140" y2="120" gradientUnits="userSpaceOnUse">' +
            '<stop offset="0%" stop-color="#FFFFFF"/>' +
            '<stop offset="65%" stop-color="#F2ECE6"/>' +
            '<stop offset="100%" stop-color="#DDD4CC"/>' +
          '</linearGradient>' +
          '<linearGradient id="th-sn-collar" x1="36" y1="56" x2="66" y2="74" gradientUnits="userSpaceOnUse">' +
            '<stop offset="0%" stop-color="#395259"/>' +
            '<stop offset="100%" stop-color="#5B868C"/>' +
          '</linearGradient>' +
        '</defs>' +
        '<ellipse cx="82" cy="124" rx="58" ry="9" fill="url(#th-sn-sh)"/>' +
        // 鞋口内衬
        '<ellipse cx="48" cy="63" rx="16" ry="7.5" fill="url(#th-sn-collar)"/>' +
        // 鞋舌
        '<path d="M62 56C66 51 73 51 77 56L84 68L68 72L62 56Z" fill="#FAF6F1"/>' +
        // 主鞋身（珊瑚红绒面质感）
        '<path d="M27 63C27 59 31 56 35 58C42 63 53 65 62 60C66 57 71 58 75 62L96 77C106 81 121 82 132 88C138 91.5 141 97 140 104H24L27 63Z" fill="url(#th-sn-upper)"/>' +
        // 奶油白侧翼拼接片与后跟提耳
        '<path d="M38 103C46 88 64 81 84 85C92 87 100 94 103 103H38Z" fill="#FAF6F0"/>' +
        '<path d="M51 98C60 91 74 89 87 93" stroke="#53B0A4" stroke-width="4.2" stroke-linecap="round"/>' +
        '<path d="M25 76C31 75 37 78 39 85L37 103H24L25 76Z" fill="#C24A38"/>' +
        '<path d="M29 57C29 52 33 50 36 52L39 58H30L29 57Z" fill="#53B0A4"/>' +
        // 鞋头透气层次高光
        '<path d="M107 86C119 86 129 90 134 96C125 93 115 91 105 90L107 86Z" fill="#FFC4B5" fill-opacity="0.4"/>' +
        // 鞋带眼片与立体交叉白鞋带
        '<path d="M72 62L98 81L92 87L66 68L72 62Z" fill="#F4EDE5" fill-opacity="0.9"/>' +
        '<g stroke="#FFFFFF" stroke-width="3.2" stroke-linecap="round">' +
          '<line x1="72" y1="67" x2="80" y2="63"/>' +
          '<line x1="78" y1="72" x2="86" y2="68"/>' +
          '<line x1="84" y1="77" x2="92" y2="73"/>' +
          '<line x1="90" y1="82" x2="98" y2="78"/>' +
        '</g>' +
        '<circle cx="72" cy="67" r="1.4" fill="#53B0A4"/>' +
        '<circle cx="78" cy="72" r="1.4" fill="#B7A99C"/>' +
        '<circle cx="84" cy="77" r="1.4" fill="#B7A99C"/>' +
        '<circle cx="90" cy="82" r="1.4" fill="#B7A99C"/>' +
        // 厚实流线缓震白中底
        '<path d="M21 102H140C142.5 102 144 104.5 143.2 107.2L141.5 113C140.5 116 137.8 118 134.5 118H27.5C23.5 118 20.5 115 20.2 111L19.8 104.8C19.6 103.2 20.2 102 21 102Z" fill="url(#th-sn-sole)"/>' +
        '<rect x="33" y="107" width="24" height="5" rx="2.5" fill="#DCE9E7"/>' +
        '<path d="M68 111H128" stroke="#D8CFC7" stroke-width="1.4" stroke-linecap="round"/>' +
        // 耐磨珊瑚棕防滑外底
        '<path d="M25 117.5H136.5C138.2 117.5 139.2 119.3 138 120.8C136.8 122.2 134.8 122.8 132.5 122.8H29.5C26.5 122.8 24.4 121.2 24 119C23.8 118.2 24.3 117.5 25 117.5Z" fill="#B64B3A"/>' +
      '</svg>',

    // 5. 风衣：暖驼色经典双排扣风衣（大翻领、挡风片、束腰带金属扣与玳瑁纽扣）
    thumb_trench:
      '<svg viewBox="0 0 160 160" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
        '<defs>' +
          '<radialGradient id="th-tr-sh" cx="50%" cy="50%" r="50%">' +
            '<stop offset="0%" stop-color="#5B3F22" stop-opacity="0.22"/>' +
            '<stop offset="100%" stop-color="#5B3F22" stop-opacity="0"/>' +
          '</radialGradient>' +
          '<linearGradient id="th-tr-body" x1="30" y1="20" x2="128" y2="144" gradientUnits="userSpaceOnUse">' +
            '<stop offset="0%" stop-color="#E2BF92"/>' +
            '<stop offset="48%" stop-color="#C99B67"/>' +
            '<stop offset="100%" stop-color="#9A6E40"/>' +
          '</linearGradient>' +
          '<linearGradient id="th-tr-lapel" x1="56" y1="22" x2="96" y2="70" gradientUnits="userSpaceOnUse">' +
            '<stop offset="0%" stop-color="#EED1AA"/>' +
            '<stop offset="100%" stop-color="#BA8B58"/>' +
          '</linearGradient>' +
          '<linearGradient id="th-tr-belt" x1="48" y1="84" x2="112" y2="96" gradientUnits="userSpaceOnUse">' +
            '<stop offset="0%" stop-color="#B98A56"/>' +
            '<stop offset="100%" stop-color="#875E34"/>' +
          '</linearGradient>' +
        '</defs>' +
        '<ellipse cx="82" cy="144" rx="48" ry="8.5" fill="url(#th-tr-sh)"/>' +
        // 领口深棕内衬
        '<path d="M62 22H98L80 54L62 22Z" fill="#6F4C2B"/>' +
        // 风衣主体与外扩下摆
        '<path d="M58 24L36 33C29 36 25 42 23 50L15 98C14 103 18 107 23 107H33C37 107 40 104 41 100L47 68L39 134C38.5 138.5 42 142 46.5 142H113.5C118 142 121.5 138.5 121 134L113 68L119 100C120 104 123 107 127 107H137C142 107 146 103 145 98L137 50C135 42 131 36 124 33L102 24L80 56L58 24Z" fill="url(#th-tr-body)"/>' +
        // 左肩柔光与衣摆垂感褶皱
        '<path d="M58 25L37 34C30 37 26 43 24 51L19 86C23 73 29 59 38 50C45 43 52 38 59 35L58 25Z" fill="#F8E2C2" fill-opacity="0.34"/>' +
        '<path d="M80 94V142" stroke="#7E5630" stroke-opacity="0.32" stroke-width="2"/>' +
        '<path d="M59 98L54 140" stroke="#7E5630" stroke-opacity="0.2" stroke-width="1.8" stroke-linecap="round"/>' +
        '<path d="M101 98L106 140" stroke="#7E5630" stroke-opacity="0.24" stroke-width="1.8" stroke-linecap="round"/>' +
        // 肩袢
        '<path d="M38 33L55 27L57 32L40 38L38 33Z" fill="#D8B07E"/>' +
        '<path d="M122 33L105 27L103 32L120 38L122 33Z" fill="#B58654"/>' +
        // 大驳头翻领（左右层次分明）
        '<path d="M58 23L47 45L58 49L53 57L79 73L66 36L58 23Z" fill="url(#th-tr-lapel)"/>' +
        '<path d="M102 23L113 45L102 49L107 57L81 73L94 36L102 23Z" fill="#BA8C59"/>' +
        // 右胸挡风片
        '<path d="M86 58L111 49L112 68C105 71 96 72 86 70V58Z" fill="#D6AC79" fill-opacity="0.72"/>' +
        // 双排玳瑁纽扣
        '<g fill="#4F3522">' +
          '<circle cx="67" cy="74" r="3.1"/><circle cx="93" cy="74" r="3.1"/>' +
          '<circle cx="67" cy="105" r="3.1"/><circle cx="93" cy="105" r="3.1"/>' +
        '</g>' +
        '<g fill="#8B6343">' +
          '<circle cx="66.2" cy="73.2" r="1.1"/><circle cx="92.2" cy="73.2" r="1.1"/>' +
          '<circle cx="66.2" cy="104.2" r="1.1"/><circle cx="92.2" cy="104.2" r="1.1"/>' +
        '</g>' +
        // 腰带、金属日字扣与垂带
        '<rect x="44" y="84" width="72" height="10" rx="3" fill="url(#th-tr-belt)"/>' +
        '<path d="M68 92L61 116C60.4 118.2 62 120.2 64.2 120.2H68.5C70 120.2 71.3 119.2 71.7 117.7L77 94H68V92Z" fill="#A6794A"/>' +
        '<rect x="74" y="82.5" width="12" height="13" rx="2.8" fill="#5A3D26"/>' +
        '<rect x="76.6" y="85.1" width="6.8" height="7.8" rx="1.4" fill="#B68754"/>' +
        '<rect x="79.2" y="85.1" width="1.8" height="7.8" rx="0.8" fill="#E3C194"/>' +
        // 袖口袢带
        '<rect x="17" y="95" width="22" height="5" rx="2" fill="#9E7142"/>' +
        '<rect x="121" y="95" width="22" height="5" rx="2" fill="#8B6136"/>' +
      '</svg>',

    // 6. 针织围巾：珊瑚暖橘撞奶油黄与青绿条纹针织围巾（松软环结、斜向编织纹与流苏）
    thumb_scarf:
      '<svg viewBox="0 0 160 160" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
        '<defs>' +
          '<radialGradient id="th-sc-sh" cx="50%" cy="50%" r="50%">' +
            '<stop offset="0%" stop-color="#6B2E22" stop-opacity="0.22"/>' +
            '<stop offset="100%" stop-color="#6B2E22" stop-opacity="0"/>' +
          '</radialGradient>' +
          '<linearGradient id="th-sc-loop" x1="34" y1="28" x2="128" y2="74" gradientUnits="userSpaceOnUse">' +
            '<stop offset="0%" stop-color="#F28C76"/>' +
            '<stop offset="52%" stop-color="#DF6A53"/>' +
            '<stop offset="100%" stop-color="#B04632"/>' +
          '</linearGradient>' +
          '<linearGradient id="th-sc-tailA" x1="52" y1="62" x2="88" y2="132" gradientUnits="userSpaceOnUse">' +
            '<stop offset="0%" stop-color="#E97A64"/>' +
            '<stop offset="100%" stop-color="#BD4F3B"/>' +
          '</linearGradient>' +
          '<linearGradient id="th-sc-tailB" x1="84" y1="62" x2="116" y2="124" gradientUnits="userSpaceOnUse">' +
            '<stop offset="0%" stop-color="#CE5A44"/>' +
            '<stop offset="100%" stop-color="#9A3B2A"/>' +
          '</linearGradient>' +
        '</defs>' +
        '<ellipse cx="83" cy="144" rx="44" ry="8" fill="url(#th-sc-sh)"/>' +
        // 后垂摆（右侧稍短）
        '<path d="M84 62H112L116 118C116 121.5 113.2 124 109.8 124H88.2C84.8 124 82 121.5 82 118L84 62Z" fill="url(#th-sc-tailB)"/>' +
        '<rect x="83" y="99" width="32" height="7" fill="#E8BF7C"/>' +
        '<rect x="83" y="108" width="32.5" height="5" fill="#43877B"/>' +
        // 后垂摆流苏
        '<g stroke="#C65A46" stroke-width="2.8" stroke-linecap="round">' +
          '<line x1="87" y1="124" x2="86" y2="136"/><line x1="93" y1="124" x2="93" y2="137"/>' +
          '<line x1="99" y1="124" x2="99" y2="137"/><line x1="105" y1="124" x2="106" y2="137"/>' +
          '<line x1="111" y1="124" x2="112" y2="136"/>' +
        '</g>' +
        // 前垂摆（左侧稍长，立体盖住后摆）
        '<path d="M52 62H86L84 126C84 129.5 81.2 132 77.8 132H55.2C51.8 132 49 129.5 49 126L52 62Z" fill="url(#th-sc-tailA)"/>' +
        // 撞色织条（奶油黄 + 柔和青绿）
        '<rect x="50.4" y="102" width="34.2" height="8.5" fill="#F4CC88"/>' +
        '<rect x="50" y="113" width="34.4" height="6" fill="#4F9C8E"/>' +
        // 前垂摆针织纹路
        '<g stroke="#FDB8A6" stroke-opacity="0.34" stroke-width="1.6" stroke-linecap="round">' +
          '<line x1="56" y1="74" x2="80" y2="74"/><line x1="55.5" y1="82" x2="80" y2="82"/>' +
          '<line x1="55" y1="90" x2="79.5" y2="90"/><line x1="54.5" y1="98" x2="79.5" y2="98"/>' +
        '</g>' +
        // 前垂摆流苏
        '<g stroke="#E3735D" stroke-width="3" stroke-linecap="round">' +
          '<line x1="53" y1="132" x2="52" y2="145"/><line x1="59.5" y1="132" x2="59" y2="146"/>' +
          '<line x1="66" y1="132" x2="66" y2="146"/><line x1="72.5" y1="132" x2="73" y2="146"/>' +
          '<line x1="79" y1="132" x2="80" y2="145"/>' +
        '</g>' +
        // 围巾松软颈环（主体 + 下缘阴影）
        '<rect x="30" y="28" width="100" height="44" rx="22" fill="url(#th-sc-loop)"/>' +
        '<path d="M40 50C52 57 108 57 120 50" stroke="#9A3B2A" stroke-opacity="0.32" stroke-width="2.8" stroke-linecap="round"/>' +
        // 环身柔软针织罗纹弧线
        '<g stroke="#FFD0C2" stroke-opacity="0.4" stroke-width="2" stroke-linecap="round">' +
          '<path d="M46 31C43 42 43 56 46 68"/>' +
          '<path d="M62 29C59 42 59 56 62 70"/>' +
          '<path d="M78 29C75 42 75 56 78 70"/>' +
          '<path d="M94 29C91 42 91 56 94 70"/>' +
          '<path d="M110 31C107 42 107 56 110 68"/>' +
        '</g>' +
        // 颈环左上柔光
        '<path d="M44 35C58 31 86 30 104 34" stroke="#FFE0D6" stroke-opacity="0.48" stroke-width="3" stroke-linecap="round"/>' +
      '</svg>',

    // 7. 短发：栗棕现代清爽短发（立体蓬松发顶、侧分刘海、分层发丝高光与柔和内影）
    thumb_hair:
      '<svg viewBox="0 0 160 160" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
        '<defs>' +
          '<radialGradient id="th-hr-sh" cx="50%" cy="50%" r="50%">' +
            '<stop offset="0%" stop-color="#331E14" stop-opacity="0.22"/>' +
            '<stop offset="100%" stop-color="#331E14" stop-opacity="0"/>' +
          '</radialGradient>' +
          '<linearGradient id="th-hr-main" x1="36" y1="24" x2="124" y2="124" gradientUnits="userSpaceOnUse">' +
            '<stop offset="0%" stop-color="#875E47"/>' +
            '<stop offset="46%" stop-color="#5E3E2E"/>' +
            '<stop offset="100%" stop-color="#382218"/>' +
          '</linearGradient>' +
          '<linearGradient id="th-hr-inner" x1="80" y1="54" x2="80" y2="124" gradientUnits="userSpaceOnUse">' +
            '<stop offset="0%" stop-color="#28160F"/>' +
            '<stop offset="100%" stop-color="#482E22" stop-opacity="0.45"/>' +
          '</linearGradient>' +
          '<linearGradient id="th-hr-shine" x1="46" y1="36" x2="108" y2="66" gradientUnits="userSpaceOnUse">' +
            '<stop offset="0%" stop-color="#C89A7C" stop-opacity="0.58"/>' +
            '<stop offset="100%" stop-color="#C89A7C" stop-opacity="0"/>' +
          '</linearGradient>' +
        '</defs>' +
        '<ellipse cx="82" cy="134" rx="44" ry="9" fill="url(#th-hr-sh)"/>' +
        // 后发深色内腔（体现 3D 假发立体感）
        '<path d="M40 82C40 105 56 122 80 122C104 122 120 105 120 82C120 62 104 48 80 48C56 48 40 62 40 82Z" fill="url(#th-hr-inner)"/>' +
        // 头发主体轮廓（蓬松圆润、两侧利落鬓角与自然碎刘海）
        '<path d="M80 24C48 24 27 47 27 79C27 98 34 114 45 124C48 126.5 52.5 124.5 52.5 120.5C52.5 107 52 93 56 81C61 88 73 91 88 89C97 87.5 104 83 108 77C111 89 111 106 109.5 120C109 124.2 113.5 126.5 116.8 123.8C127.5 114 134 98 134 78C134 46 112 24 80 24Z" fill="url(#th-hr-main)"/>' +
        // 额前分层斜刘海束（立体叠压）
        '<path d="M44 69C54 54 73 46 95 49C107 51 116 58 122 68C113 78 100 84 85 84C68 84 53 78 44 69Z" fill="#6B4735"/>' +
        '<path d="M51 74C61 65 76 62 93 66C101 68 108 72 112 77C102 84 88 87 74 85C63 83.5 55 79.5 51 74Z" fill="#523527"/>' +
        // 顶冠发丝柔光弧（左上受光）
        '<path d="M45 55C54 38 74 31 96 35C82 39 66 47 56 61C51 60 47 58 45 55Z" fill="url(#th-hr-shine)"/>' +
        // 细腻发丝纹理线条
        '<g stroke="#A67A5F" stroke-opacity="0.44" stroke-width="2" stroke-linecap="round">' +
          '<path d="M62 34C74 32 88 34 100 41"/>' +
          '<path d="M46 58C59 46 78 42 98 48"/>' +
          '<path d="M58 72C72 67 88 67 102 72"/>' +
        '</g>' +
        '<g stroke="#2C1911" stroke-opacity="0.38" stroke-width="1.8" stroke-linecap="round">' +
          '<path d="M40 78C39 92 41 106 46 117"/>' +
          '<path d="M120 77C121 91 119 105 114 116"/>' +
          '<path d="M74 52C80 61 84 71 85 82"/>' +
        '</g>' +
      '</svg>'
  };
})();
