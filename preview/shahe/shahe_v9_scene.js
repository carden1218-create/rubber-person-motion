(function () {
  'use strict';

  // 分层低多边形青绿山水场景（沙河蜿蜒、古城屋顶与城墙、桃树粉花、千里江山图色系、层间墨雾）
  // 光源统一左上，色彩饱和而和谐、明朗不发灰；中段留出舒朗暖雾空间，衬托小人与漆盘焦点。
  window.SHAHE_SCENE = {
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 680" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" fill="none" aria-hidden="true">
      <defs>
        <!-- 晴朗暖阳天空（左上暖光、右下柔和青白） -->
        <linearGradient id="sc-sky" x1="12%" y1="0%" x2="88%" y2="100%">
          <stop offset="0%" stop-color="#FBF3E0"/>
          <stop offset="38%" stop-color="#F6EFE0"/>
          <stop offset="72%" stop-color="#E7F0EA"/>
          <stop offset="100%" stop-color="#DCEAE6"/>
        </linearGradient>

        <!-- 左上暖阳柔晕 -->
        <radialGradient id="sc-sun-glow" cx="19%" cy="16%" r="36%">
          <stop offset="0%" stop-color="#FFF5D6" stop-opacity="0.95"/>
          <stop offset="36%" stop-color="#FBE4AF" stop-opacity="0.48"/>
          <stop offset="75%" stop-color="#F7E8CA" stop-opacity="0.12"/>
          <stop offset="100%" stop-color="#F7E8CA" stop-opacity="0"/>
        </radialGradient>

        <!-- 远山层间柔和墨雾 -->
        <linearGradient id="sc-mist-far" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#F9F4E8" stop-opacity="0"/>
          <stop offset="46%" stop-color="#F8F2E4" stop-opacity="0.72"/>
          <stop offset="100%" stop-color="#F6F0E3" stop-opacity="0"/>
        </linearGradient>

        <!-- 中山谷间流雾 -->
        <linearGradient id="sc-mist-mid" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#FAF5E9" stop-opacity="0"/>
          <stop offset="50%" stop-color="#F9F3E6" stop-opacity="0.76"/>
          <stop offset="100%" stop-color="#F5EFE1" stop-opacity="0"/>
        </linearGradient>

        <!-- 沙河近景轻烟 -->
        <linearGradient id="sc-mist-low" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#F7F2E6" stop-opacity="0"/>
          <stop offset="55%" stop-color="#F7F1E4" stop-opacity="0.46"/>
          <stop offset="100%" stop-color="#F7F1E4" stop-opacity="0"/>
        </linearGradient>

        <!-- 画面中心极轻日光透雾，确保粉色小人轮廓清晰 -->
        <radialGradient id="sc-center-calm" cx="50%" cy="48%" r="32%">
          <stop offset="0%" stop-color="#FBF7EE" stop-opacity="0.42"/>
          <stop offset="68%" stop-color="#F9F4E8" stop-opacity="0.16"/>
          <stop offset="100%" stop-color="#F9F4E8" stop-opacity="0"/>
        </radialGradient>

        <!-- 沙河水面青蓝渐变底 -->
        <linearGradient id="sc-river-base" x1="20%" y1="0%" x2="80%" y2="100%">
          <stop offset="0%" stop-color="#9BD0D8"/>
          <stop offset="50%" stop-color="#7CBAC8"/>
          <stop offset="100%" stop-color="#64A3B5"/>
        </linearGradient>
      </defs>

      <!-- ========== 天空与左上暖阳 ========== -->
      <rect x="0" y="0" width="960" height="680" fill="url(#sc-sky)"/>
      <rect x="0" y="0" width="960" height="440" fill="url(#sc-sun-glow)"/>

      <!-- 刻面暖阳与云气 -->
      <g opacity="0.86">
        <polygon points="182,76 206,86 216,110 206,134 182,144 158,134 148,110 158,86" fill="#FCE5B0" fill-opacity="0.56"/>
        <polygon points="182,86 199,93 206,110 199,127 182,134 165,127 158,110 165,93" fill="#FFF2CE"/>
        <polygon points="182,86 165,93 158,110 182,110" fill="#FFF9E6"/>
      </g>
      <!-- 低多边形轻云 -->
      <g opacity="0.62">
        <polygon points="274,104 328,90 384,102 362,114 294,114" fill="#FFFBF0"/>
        <polygon points="328,90 384,102 424,98 398,112 362,114" fill="#F2EAD8"/>
        <polygon points="562,84 624,70 688,82 658,95 588,95" fill="#FFFBF0"/>
        <polygon points="624,70 688,82 732,78 704,92 658,95" fill="#EDE4D2"/>
      </g>

      <!-- ========== 第 1 层：高远青绿群峰（石青与淡石绿，居中留白） ========== -->
      <g id="sc-far-mountains" opacity="0.88">
        <!-- 左侧高远主峰 -->
        <polygon points="-20,350 92,164 176,348" fill="#89BFA9"/>
        <polygon points="92,164 176,348 242,350" fill="#6796B4"/>
        <polygon points="92,164 134,218 176,348" fill="#77A7BC"/>
        <!-- 左侧次远峰（带暖赭受光脊） -->
        <polygon points="154,352 254,196 318,352" fill="#9ACAB4"/>
        <polygon points="254,196 318,352 396,352" fill="#73A0BA"/>
        <polygon points="204,274 254,196 286,262 246,304" fill="#D5BC8E" fill-opacity="0.46"/>
        <!-- 中央远谷缓山（低伏舒朗，不遮小人头部） -->
        <polygon points="338,358 438,266 510,358" fill="#A9CFC0"/>
        <polygon points="438,266 510,358 588,358" fill="#86AFC4"/>
        <polygon points="502,358 574,254 644,358" fill="#9BC6B5"/>
        <!-- 右侧高远巍峨主峰 -->
        <polygon points="582,356 716,138 776,356" fill="#83BCA7"/>
        <polygon points="716,138 776,356 862,356" fill="#5D8CAE"/>
        <polygon points="716,138 748,214 776,356" fill="#6D9CB6"/>
        <polygon points="650,248 716,138 738,216 694,278" fill="#D7BD8C" fill-opacity="0.42"/>
        <!-- 右缘远峰 -->
        <polygon points="782,356 882,174 980,356" fill="#79B19E"/>
        <polygon points="882,174 980,356 980,244" fill="#5682A4"/>
      </g>

      <!-- 层间墨雾 1：远山与中峰之间 -->
      <path d="M-20,286 Q160,256 340,282 T680,270 T980,286 L980,368 L-20,368 Z" fill="url(#sc-mist-far)"/>
      <polygon points="40,322 210,302 390,324 270,342" fill="#FAF5E9" fill-opacity="0.50"/>
      <polygon points="540,312 730,294 920,316 790,336" fill="#FAF5E9" fill-opacity="0.48"/>

      <!-- ========== 第 2 层：中景青绿山水叠嶂（千里江山图矿物蓝绿 + 暖赭山脚） ========== -->
      <g id="sc-mid-mountains">
        <!-- 左侧中景青绿山体 -->
        <polygon points="-24,458 64,242 152,458" fill="#5BA488"/>
        <polygon points="64,242 152,458 214,458" fill="#3E7C7A"/>
        <polygon points="-10,390 64,242 98,348 34,424" fill="#7BBFA2"/>
        <polygon points="-20,458 64,370 152,458" fill="#CFB07C" fill-opacity="0.72"/>
        <!-- 左中连绵青绿峰 -->
        <polygon points="118,452 224,264 294,452" fill="#63AB8E"/>
        <polygon points="224,264 294,452 384,452" fill="#467E8D"/>
        <polygon points="224,264 256,330 294,452" fill="#508C8E"/>
        <polygon points="168,368 224,264 248,340 206,404" fill="#89C7AC" fill-opacity="0.72"/>
        <polygon points="146,452 224,386 308,452" fill="#D4B580" fill-opacity="0.74"/>
        <!-- 谷口柔和缓坡（连接左右山势） -->
        <polygon points="306,440 398,334 468,440" fill="#7AB89F"/>
        <polygon points="398,334 468,440 532,440" fill="#598EA0"/>
        <polygon points="486,438 576,318 646,438" fill="#74B49A"/>
        <polygon points="576,318 646,438 712,438" fill="#518499"/>
        <!-- 右侧中景青绿主峰 -->
        <polygon points="618,448 746,232 818,448" fill="#5CA388"/>
        <polygon points="746,232 818,448 906,448" fill="#3E748B"/>
        <polygon points="684,338 746,232 778,318 726,376" fill="#84C2A8" fill-opacity="0.72"/>
        <polygon points="658,448 746,374 832,448" fill="#D2B17A" fill-opacity="0.72"/>
        <!-- 右缘叠峰 -->
        <polygon points="814,456 904,262 984,456" fill="#52977E"/>
        <polygon points="904,262 984,456 984,328" fill="#396C84"/>
      </g>

      <!-- 层间墨雾 2：山脚云带，托出古城与沙河 -->
      <path d="M-20,378 Q190,350 380,374 T760,362 T980,378 L980,454 L-20,454 Z" fill="url(#sc-mist-mid)"/>
      <polygon points="120,404 290,388 450,406 330,420" fill="#FAF5E9" fill-opacity="0.56"/>
      <polygon points="510,398 690,382 870,402 740,418" fill="#FAF5E9" fill-opacity="0.52"/>

      <!-- ========== 第 3 层：沙河古城城墙、楼阁与远亭（精致低多边形） ========== -->
      <!-- 右岸沙河古城墙与高低歇山屋顶（置于小人右侧，不遮挡主体） -->
      <g id="sc-ancient-city">
        <!-- 城基沙土缓坡 -->
        <polygon points="612,438 694,404 868,402 938,442 612,446" fill="#DEC89E"/>
        <polygon points="694,404 868,402 938,442 796,442" fill="#C9B084"/>
        <!-- 城墙主体（左上受光暖石色，右侧阴影灰褐） -->
        <polygon points="668,412 854,412 854,386 668,386" fill="#DAC39E"/>
        <polygon points="854,412 874,408 874,384 854,386" fill="#B59B76"/>
        <!-- 城垛雉堞 -->
        <polygon points="670,386 670,380 680,380 680,386 688,386 688,380 698,380 698,386 706,386 706,380 716,380 716,386 724,386 724,380 734,380 734,386 782,386 782,380 792,380 792,386 800,386 800,380 810,380 810,386 818,386 818,380 828,380 828,386 836,386 836,380 846,380 846,386" fill="#E3CFAF"/>
        <!-- 拱形城门洞 -->
        <path d="M748,412 L748,397 C748,391 753,388 758,388 C763,388 768,391 768,397 L768,412 Z" fill="#5D4A3F"/>
        <path d="M750,412 L750,398 C750,393 754,390 758,390 L758,412 Z" fill="#47372E"/>
        <!-- 城门重檐城楼（中间主楼） -->
        <polygon points="736,386 780,386 780,372 736,372" fill="#E8D8BC"/>
        <polygon points="742,386 742,373 746,373 746,386 M756,386 756,373 760,373 760,386 M770,386 770,373 774,373 774,386" fill="#BE5644"/>
        <!-- 下层飞檐屋顶 -->
        <polygon points="724,373 758,360 758,373" fill="#52748F"/>
        <polygon points="758,360 792,373 758,373" fill="#3D5A73"/>
        <!-- 上层阁身与歇山顶 -->
        <polygon points="742,363 774,363 774,353 742,353" fill="#EFE2C9"/>
        <polygon points="746,363 746,354 749,354 749,363 M767,363 767,354 770,354 770,363" fill="#C45C49"/>
        <polygon points="731,354 758,340 758,354" fill="#4A6C88"/>
        <polygon points="758,340 785,354 758,354" fill="#355068"/>
        <polygon points="749,341 767,341 765,339 751,339" fill="#D2AE6C"/>
        <!-- 左侧配殿屋顶 -->
        <polygon points="688,386 720,386 720,375 688,375" fill="#E6D6BA"/>
        <polygon points="680,376 704,365 704,376" fill="#597B96"/>
        <polygon points="704,365 728,376 704,376" fill="#42617A"/>
        <!-- 右侧角楼屋顶 -->
        <polygon points="798,386 836,386 836,373 798,373" fill="#E2D0B2"/>
        <polygon points="804,386 804,374 807,374 807,386 M827,386 827,374 830,374 830,386" fill="#B85342"/>
        <polygon points="790,374 817,361 817,374" fill="#51728D"/>
        <polygon points="817,361 844,374 817,374" fill="#3B5770"/>
      </g>

      <!-- 左岸水阁小亭（与右侧古城遥相呼应） -->
      <g id="sc-west-pavilion">
        <polygon points="154,424 222,424 214,414 162,414" fill="#D5BE97"/>
        <polygon points="170,414 206,414 206,401 170,401" fill="#ECE0C8"/>
        <polygon points="173,414 173,401 176,401 176,414 M199,414 199,401 202,401 202,414" fill="#C15947"/>
        <polygon points="160,402 188,388 188,402" fill="#567892"/>
        <polygon points="188,388 216,402 188,402" fill="#3E5C75"/>
      </g>

      <!-- ========== 第 4 层：蜿蜒沙河（青蓝色刻面河面 + 暖沙洲岸 + 小石桥） ========== -->
      <g id="sc-shahe-river">
        <!-- 河谷沙洲暖岸底 -->
        <polygon points="-20,446 312,422 444,412 586,416 980,444 980,680 -20,680" fill="#E3D2AE"/>
        <polygon points="180,454 444,412 630,432 540,510 220,516" fill="#D7C196"/>

        <!-- 蜿蜒沙河主河道（S 形由远谷流向近景） -->
        <path d="M462,402 C446,416 402,426 346,436 C268,450 202,468 216,494 C232,524 348,526 476,544 C612,562 764,578 980,618 L980,680 L-20,680 L-20,554 C68,530 144,504 166,478 C184,456 266,436 356,422 C406,414 440,408 456,402 Z" fill="url(#sc-river-base)"/>

        <!-- 河面低多边形刻面波光（青蓝、浅碧、暖阳反光） -->
        <polygon points="456,403 418,418 364,428 430,422" fill="#B5E0E5" fill-opacity="0.72"/>
        <polygon points="364,428 286,444 236,466 322,456" fill="#9ED4DC" fill-opacity="0.78"/>
        <polygon points="236,466 196,492 268,512 322,456" fill="#77B8C8" fill-opacity="0.76"/>
        <polygon points="196,492 110,524 220,544 268,512" fill="#8BC8D4" fill-opacity="0.74"/>
        <polygon points="268,512 410,526 356,568 220,544" fill="#6AAABB" fill-opacity="0.78"/>
        <polygon points="410,526 576,550 518,596 356,568" fill="#82C2CF" fill-opacity="0.72"/>
        <polygon points="576,550 742,578 680,626 518,596" fill="#63A3B6" fill-opacity="0.78"/>
        <polygon points="742,578 960,614 960,680 680,626" fill="#5997AA" fill-opacity="0.80"/>
        <polygon points="-20,554 110,524 220,544 134,616 -20,630" fill="#73B4C4" fill-opacity="0.78"/>
        <polygon points="134,616 356,568 518,596 382,680 134,680" fill="#6BAAC0" fill-opacity="0.72"/>
        <!-- 水面细碎阳光折光带 -->
        <polygon points="274,458 318,452 308,459 266,464" fill="#FBF5E2" fill-opacity="0.62"/>
        <polygon points="232,504 294,499 282,507 222,511" fill="#FBF5E2" fill-opacity="0.54"/>
        <polygon points="590,574 664,580 650,588 578,582" fill="#FBF5E2" fill-opacity="0.46"/>

        <!-- 跨河小石拱桥（左中岸） -->
        <g id="sc-stone-bridge">
          <path d="M270,450 Q298,434 326,448 L326,456 Q298,445 270,457 Z" fill="#E8D8BA"/>
          <path d="M272,450 Q298,436 324,448" stroke="#B79E77" stroke-width="1.4"/>
          <polygon points="278,456 298,448 318,455 318,458 298,451 278,459" fill="#5A8B9C" fill-opacity="0.55"/>
        </g>

        <!-- 近景沙岸护坡（左右两侧围合舞台） -->
        <polygon points="-20,442 154,468 202,514 148,576 -20,622" fill="#7FB38D"/>
        <polygon points="-20,442 154,468 106,522 -20,516" fill="#9BC8A4"/>
        <polygon points="-20,516 106,522 148,576 -20,622" fill="#639876"/>
        <polygon points="106,522 154,468 202,514 148,576" fill="#D5BC8E" fill-opacity="0.78"/>

        <polygon points="980,436 806,466 742,518 812,594 980,642" fill="#77AC87"/>
        <polygon points="980,436 806,466 854,524 980,520" fill="#94C29E"/>
        <polygon points="980,520 854,524 812,594 980,642" fill="#5C9170"/>
        <polygon points="854,524 806,466 742,518 812,594" fill="#D2B789" fill-opacity="0.76"/>
      </g>

      <!-- 近景低烟 -->
      <path d="M-20,486 Q240,468 480,482 T980,478 L980,542 L-20,542 Z" fill="url(#sc-mist-low)"/>

      <!-- ========== 第 5 层：开粉花的低多边形桃树（左右呼应，温暖生动） ========== -->
      <!-- 左侧近岸主桃树 -->
      <g id="sc-peach-left">
        <!-- 树影 -->
        <polygon points="74,548 158,538 182,554 96,564" fill="#4A775D" fill-opacity="0.34"/>
        <!-- 刻面枝干 -->
        <polygon points="118,554 126,554 129,482 121,482" fill="#634538"/>
        <polygon points="118,554 122,554 124,482 121,482" fill="#7E5B4A"/>
        <polygon points="124,504 128,498 164,468 161,464" fill="#634538"/>
        <polygon points="122,494 125,490 92,462 88,466" fill="#6E4E40"/>
        <!-- 粉花刻面树冠（左上受光浅粉、中层桃粉、右下暖玫粉） -->
        <polygon points="56,472 86,430 132,422 152,456 122,482 78,484" fill="#F29EB5"/>
        <polygon points="56,472 86,430 116,448 84,474" fill="#FAD0DC"/>
        <polygon points="132,422 174,432 192,468 154,486 122,482" fill="#E986A2"/>
        <polygon points="132,422 162,434 150,462 122,454" fill="#F7BACB"/>
        <polygon points="108,434 140,404 176,418 164,446 126,448" fill="#F6B0C3"/>
        <polygon points="108,434 140,404 146,428 122,440" fill="#FDE0E8"/>
        <!-- 枝间几枚绿叶刻面点缀 -->
        <polygon points="74,480 92,474 96,486 78,488" fill="#6BA47E"/>
        <polygon points="164,476 184,470 186,482 168,484" fill="#5A916D"/>
        <!-- 左侧远一株小桃树 -->
        <polygon points="204,472 208,472 209,446 205,446" fill="#6D4E40"/>
        <polygon points="184,448 206,426 228,444 218,458 194,458" fill="#F4A8BD"/>
        <polygon points="184,448 206,426 208,446" fill="#FCD6E1"/>
      </g>

      <!-- 右侧近岸主桃树 -->
      <g id="sc-peach-right">
        <!-- 树影 -->
        <polygon points="794,556 878,544 904,562 820,572" fill="#48755C" fill-opacity="0.34"/>
        <!-- 刻面枝干 -->
        <polygon points="842,562 850,562 848,488 840,488" fill="#614336"/>
        <polygon points="840,562 844,562 843,488 840,488" fill="#7C5949"/>
        <polygon points="842,510 845,505 804,474 800,478" fill="#6A4B3D"/>
        <polygon points="846,500 849,496 884,468 880,464" fill="#5A3E32"/>
        <!-- 粉花刻面树冠 -->
        <polygon points="776,478 806,436 854,428 874,464 842,490 798,492" fill="#F19BB2"/>
        <polygon points="776,478 806,436 834,456 802,482" fill="#FAD0DC"/>
        <polygon points="854,428 898,440 914,476 874,494 842,490" fill="#E6829E"/>
        <polygon points="854,428 884,442 872,468 844,460" fill="#F5B4C6"/>
        <polygon points="826,440 858,410 894,424 882,452 844,454" fill="#F6B0C3"/>
        <polygon points="826,440 858,410 864,434 840,446" fill="#FDE0E8"/>
        <!-- 绿叶刻面 -->
        <polygon points="792,488 810,482 814,494 796,496" fill="#69A17C"/>
        <polygon points="884,484 902,478 906,490 888,492" fill="#578D6A"/>
      </g>

      <!-- 古城脚下点缀小桃林 -->
      <g id="sc-peach-city">
        <polygon points="632,436 636,436 636,418 632,418" fill="#6D4E40"/>
        <polygon points="616,420 634,402 652,416 644,426 624,426" fill="#F3A2B8"/>
        <polygon points="616,420 634,402 635,418" fill="#FCD6E1"/>
        <polygon points="656,432 659,432 659,418 656,418" fill="#6D4E40"/>
        <polygon points="644,420 658,406 672,418 666,426 650,426" fill="#ECA0B4"/>
      </g>

      <!-- 几片轻盈飘落的桃花瓣 -->
      <g opacity="0.76">
        <polygon points="218,488 224,485 226,490 220,492" fill="#F9C5D3"/>
        <polygon points="248,514 253,511 255,516 250,518" fill="#F4A2B8"/>
        <polygon points="742,496 748,493 750,498 744,500" fill="#F9C5D3"/>
        <polygon points="712,522 717,519 719,524 714,526" fill="#F4A2B8"/>
      </g>

      <!-- 居中极轻暖日柔纱（温和降低中心背景对比，让小人与深红黑漆盘更立体突出） -->
      <rect x="0" y="0" width="960" height="680" fill="url(#sc-center-calm)"/>
    </svg>`
  };
})();
