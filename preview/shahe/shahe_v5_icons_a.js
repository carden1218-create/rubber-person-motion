window.SHAHE_ICONS = Object.assign(window.SHAHE_ICONS || {}, {
  tab_body: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none">
  <defs>
    <radialGradient id="ib_ink" cx="50%" cy="48%" r="48%">
      <stop offset="0%" stop-color="#3C2F26" stop-opacity="0.16"/>
      <stop offset="72%" stop-color="#6B5340" stop-opacity="0.06"/>
      <stop offset="100%" stop-color="#6B5340" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ib_wood" x1="20%" y1="10%" x2="82%" y2="90%">
      <stop offset="0%" stop-color="#E8B98A" stop-opacity="0.72"/>
      <stop offset="55%" stop-color="#D4956A" stop-opacity="0.62"/>
      <stop offset="100%" stop-color="#A86943" stop-opacity="0.48"/>
    </linearGradient>
    <linearGradient id="ib_rouge" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#C8533B" stop-opacity="0.42"/>
      <stop offset="100%" stop-color="#C8533B" stop-opacity="0.1"/>
    </linearGradient>
  </defs>
  <!-- 底层淡墨晕染 -->
  <ellipse cx="33" cy="35" rx="22" ry="23" fill="url(#ib_ink)"/>
  <path d="M25 25 C28 22 39 22 42 26 L45 43 C42 48 39 54 37 56 L26 55 C23 48 22 34 25 25 Z" fill="url(#ib_wood)"/>
  <ellipse cx="32.5" cy="14.5" rx="6.2" ry="7.4" fill="url(#ib_wood)"/>
  <path d="M21 31 C18 36 16.5 43 17.5 48 C19.5 48 21.5 44 23 36 Z" fill="url(#ib_rouge)"/>
  <path d="M43 29 C47 34 49 42 47.5 48 C45 48 43.5 43 42 35 Z" fill="url(#ib_rouge)"/>
  <!-- 白描粗细变化墨线：头部（留断笔） -->
  <path d="M26.8 14.5 C26.6 9.5 29.4 6.8 32.8 7.0 C36.5 7.2 38.8 10.2 38.4 14.8 C38.0 18.6 35.8 21.2 32.4 21.5 C29.5 21.7 27.6 19.6 27.0 16.8" stroke="#2B211A" stroke-width="2.1" stroke-linecap="round"/>
  <path d="M28.2 10.2 C30.5 8.2 34.8 8.3 36.8 11.2" stroke="#2B211A" stroke-width="0.9" stroke-linecap="round" opacity="0.55"/>
  <!-- 肩颈与木偶躯干主墨线 -->
  <path d="M29.5 21.6 C26.2 23.2 21.5 24.4 19.2 28.0 C16.6 32.0 15.2 40.5 16.4 47.6" stroke="#2B211A" stroke-width="2.2" stroke-linecap="round"/>
  <path d="M35.8 21.5 C39.5 22.8 44.2 24.8 46.2 28.6 C48.4 32.8 49.5 40.8 48.0 47.5" stroke="#2B211A" stroke-width="1.9" stroke-linecap="round"/>
  <path d="M23.5 31.2 C23.2 37.8 24.4 43.2 25.0 48.0 C24.6 52.0 24.0 55.2 24.4 58.2" stroke="#2B211A" stroke-width="2.0" stroke-linecap="round"/>
  <path d="M41.2 31.5 C41.4 38.2 40.2 43.5 39.6 48.2 C40.2 52.2 40.8 55.4 40.4 58.0" stroke="#2B211A" stroke-width="1.7" stroke-linecap="round"/>
  <path d="M32.4 48.5 C32.2 52.2 32.0 55.5 32.2 58.2" stroke="#2B211A" stroke-width="1.6" stroke-linecap="round"/>
  <!-- 木偶关节刻线与腰带榫卯 -->
  <path d="M24.2 38.2 C29.0 39.6 35.8 39.5 40.4 38.0" stroke="#2B211A" stroke-width="1.35" stroke-linecap="round"/>
  <path d="M25.0 45.8 C29.6 47.4 35.2 47.2 39.5 45.6" stroke="#2B211A" stroke-width="1.5" stroke-linecap="round"/>
  <circle cx="21.5" cy="28.6" r="1.6" stroke="#2B211A" stroke-width="1.1" fill="#F4E7D1"/>
  <circle cx="43.2" cy="28.8" r="1.6" stroke="#2B211A" stroke-width="1.1" fill="#F4E7D1"/>
  <!-- 躯干中缝木纹与飞白 -->
  <path d="M32.4 23.2 C32.2 28.5 32.5 33.8 32.3 37.5" stroke="#5A4230" stroke-width="0.85" stroke-dasharray="5 2.5" opacity="0.7"/>
  <path d="M27.4 26.8 C28.6 30.2 28.4 34.0 27.6 36.8" stroke="#6E4F37" stroke-width="0.7" opacity="0.45"/>
  <path d="M36.8 27.2 C36.2 30.5 36.5 34.2 37.2 36.8" stroke="#6E4F37" stroke-width="0.7" opacity="0.45"/>
  <path d="M19.8 31.8 C18.6 36.5 18.2 41.2 18.6 45.2" stroke="#2B211A" stroke-width="0.8" stroke-dasharray="4 2 2 2" opacity="0.55"/>
  <!-- 墨点落韵 -->
  <circle cx="49.5" cy="22.5" r="1.1" fill="#3B2E24" opacity="0.45"/>
  <circle cx="15.2" cy="24.2" r="0.8" fill="#B84A32" opacity="0.5"/>
</svg>`,

  tab_eyes: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none">
  <defs>
    <radialGradient id="ie_ink" cx="50%" cy="52%" r="46%">
      <stop offset="0%" stop-color="#3B312B" stop-opacity="0.15"/>
      <stop offset="100%" stop-color="#3B312B" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ie_iris" cx="46%" cy="44%" r="54%">
      <stop offset="0%" stop-color="#4A6898" stop-opacity="0.92"/>
      <stop offset="68%" stop-color="#344B7A" stop-opacity="0.88"/>
      <stop offset="100%" stop-color="#223254" stop-opacity="0.95"/>
    </radialGradient>
    <linearGradient id="ie_lid" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#C88D68" stop-opacity="0.12"/>
      <stop offset="50%" stop-color="#C2785A" stop-opacity="0.34"/>
      <stop offset="100%" stop-color="#C88D68" stop-opacity="0.08"/>
    </linearGradient>
  </defs>
  <!-- 底层淡墨与眼睑淡赭晕染 -->
  <ellipse cx="32" cy="34" rx="25" ry="16" fill="url(#ie_ink)"/>
  <path d="M11 32 C19 20 43 18 54 30 C45 24 22 25 11 32 Z" fill="url(#ie_lid)"/>
  <path d="M10.5 34.5 C19.5 22.5 42.5 21.5 53.5 32.5 C45.5 44.5 21.5 45.0 10.5 34.5 Z" fill="#FAF4E8" fill-opacity="0.88"/>
  <!-- 深靛蓝瞳孔（呼应小人眼色） -->
  <circle cx="32.2" cy="33.2" r="9.4" fill="url(#ie_iris)"/>
  <circle cx="32.2" cy="33.2" r="4.6" fill="#1F2A44"/>
  <!-- 虹膜手绘细刻放射纹 -->
  <path d="M32.2 25.0 L32.2 27.6 M37.8 27.4 L36.0 29.2 M40.2 33.2 L37.6 33.2 M37.6 38.8 L35.8 37.0 M26.6 27.4 L28.4 29.2 M24.2 33.2 L26.8 33.2 M26.8 38.8 L28.6 37.0" stroke="#7A96C2" stroke-width="0.75" stroke-linecap="round" opacity="0.65"/>
  <!-- 上眼睑丹凤墨线（起笔重、收笔挑） -->
  <path d="M8.5 35.0 C15.2 25.5 25.8 20.6 36.2 21.6 C44.8 22.4 51.2 26.8 56.5 31.2 C52.2 29.2 46.8 25.6 36.5 24.4 C25.6 23.2 16.5 27.8 10.2 35.4 Z" fill="#261D17"/>
  <!-- 下眼睑细墨线（留断笔） -->
  <path d="M12.5 36.2 C20.8 43.2 34.2 44.6 44.6 40.4" stroke="#2B211A" stroke-width="1.65" stroke-linecap="round"/>
  <path d="M47.8 38.6 C50.5 36.8 52.6 34.8 54.0 32.8" stroke="#2B211A" stroke-width="1.25" stroke-linecap="round"/>
  <!-- 双眼皮淡墨折线与眉弓飞白 -->
  <path d="M16.2 24.2 C25.5 17.5 39.2 17.2 49.5 23.0" stroke="#3B2E24" stroke-width="1.15" stroke-linecap="round" opacity="0.72"/>
  <path d="M12.0 16.8 C22.5 12.2 37.8 11.4 51.8 16.2" stroke="#2B211A" stroke-width="1.8" stroke-linecap="round" stroke-dasharray="18 2.5 9 2 6" opacity="0.55"/>
  <!-- 眼尾睫毛笔触 -->
  <path d="M49.5 26.8 L54.2 23.2 M52.2 28.6 L56.8 26.2 M45.2 24.5 L48.6 20.6" stroke="#261D17" stroke-width="1.15" stroke-linecap="round"/>
  <!-- 眼角朱砂淡点 -->
  <path d="M10.5 34.8 C12.4 33.8 13.8 34.6 13.6 36.0" stroke="#B84B36" stroke-width="1.2" stroke-linecap="round" opacity="0.65"/>
  <circle cx="55.2" cy="18.2" r="0.9" fill="#3B2E24" opacity="0.4"/>
</svg>`,

  tab_hair: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none">
  <defs>
    <linearGradient id="ih_wash" x1="15%" y1="10%" x2="85%" y2="90%">
      <stop offset="0%" stop-color="#4A3425" stop-opacity="0.78"/>
      <stop offset="60%" stop-color="#352419" stop-opacity="0.86"/>
      <stop offset="100%" stop-color="#221710" stop-opacity="0.55"/>
    </linearGradient>
    <linearGradient id="ih_comb" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#DFB26B" stop-opacity="0.85"/>
      <stop offset="100%" stop-color="#B07938" stop-opacity="0.78"/>
    </linearGradient>
  </defs>
  <!-- 底层淡墨晕染 -->
  <path d="M14 48 C10 34 15 14 31 12 C46 11 52 25 49 44 C45 36 41 25 32 23 C23 22 19 36 14 48 Z" fill="#3B2D22" fill-opacity="0.16" transform="translate(2,2)"/>
  <!-- 发髻与长发主色块（水墨浓淡） -->
  <path d="M14.5 49.5 C10.8 37.2 12.8 16.8 28.2 12.6 C41.8 8.8 50.8 19.4 49.6 35.8 C49.0 43.2 46.8 48.5 43.8 52.0 C44.6 42.5 44.2 31.2 38.8 25.4 C33.5 19.8 25.5 22.8 21.8 31.2 C19.0 37.6 18.2 44.2 14.5 49.5 Z" fill="url(#ih_wash)"/>
  <!-- 白描发丝粗细墨线（外轮廓与飞白） -->
  <path d="M13.2 51.2 C9.6 37.8 12.2 15.8 27.6 11.4 C41.5 7.6 52.2 18.2 50.8 35.5 C50.2 43.5 47.6 49.2 44.2 53.5" stroke="#221811" stroke-width="2.1" stroke-linecap="round"/>
  <path d="M17.2 46.8 C18.8 35.6 22.2 24.4 31.4 23.0 C39.8 21.8 44.0 30.8 44.2 42.6" stroke="#221811" stroke-width="1.65" stroke-linecap="round"/>
  <!-- 内部发丝飞白与流向线 -->
  <path d="M21.0 17.6 C27.2 13.8 36.2 13.6 42.4 18.8" stroke="#EFE2CC" stroke-width="1.2" stroke-linecap="round" opacity="0.58"/>
  <path d="M16.2 29.8 C18.6 21.8 24.2 17.5 32.0 17.2 C39.2 17.0 44.5 22.5 46.5 31.0" stroke="#EFE2CC" stroke-width="0.9" stroke-linecap="round" stroke-dasharray="12 3 8" opacity="0.45"/>
  <path d="M15.4 39.2 C16.6 32.5 18.6 26.8 22.2 23.5" stroke="#221811" stroke-width="1.0" stroke-linecap="round"/>
  <path d="M46.2 38.5 C46.4 32.2 44.8 26.5 41.2 23.2" stroke="#221811" stroke-width="1.0" stroke-linecap="round"/>
  <!-- 末梢散丝（开放笔端） -->
  <path d="M14.2 49.0 C12.4 52.5 11.2 54.4 9.8 55.6 M16.4 48.2 C15.8 51.8 15.2 54.2 14.2 56.2" stroke="#2B2018" stroke-width="1.05" stroke-linecap="round"/>
  <path d="M45.8 49.5 C46.8 52.6 47.6 54.5 49.0 55.8" stroke="#2B2018" stroke-width="1.0" stroke-linecap="round"/>
  <!-- 右侧插着一把小木梳（檀木淡彩） -->
  <g transform="translate(36,36) rotate(24)">
    <path d="M2 2 C7 -1 15 -1 20 2 L20 7 L2 7 Z" fill="url(#ih_comb)" stroke="#2B211A" stroke-width="1.35" stroke-linejoin="round"/>
    <path d="M4 7 L4 14.5 M7 7 L7 15 M10 7 L10 15 M13 7 L13 15 M16 7 L16 14.5 M18.5 7 L18.5 13.8" stroke="#2B211A" stroke-width="1.15" stroke-linecap="round"/>
    <path d="M6 3.5 L16 3.5" stroke="#FFF4DC" stroke-width="0.8" opacity="0.6"/>
  </g>
</svg>`,

  tab_hat: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none">
  <defs>
    <linearGradient id="iht_crown" x1="18%" y1="12%" x2="82%" y2="85%">
      <stop offset="0%" stop-color="#D47452" stop-opacity="0.84"/>
      <stop offset="60%" stop-color="#B55538" stop-opacity="0.82"/>
      <stop offset="100%" stop-color="#8A3B26" stop-opacity="0.72"/>
    </linearGradient>
    <linearGradient id="iht_brim" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#9A452C" stop-opacity="0.88"/>
      <stop offset="100%" stop-color="#5E291A" stop-opacity="0.86"/>
    </linearGradient>
  </defs>
  <!-- 淡墨阴影晕染 -->
  <ellipse cx="33" cy="46.5" rx="23" ry="5.5" fill="#3B2E24" fill-opacity="0.14"/>
  <!-- 帽冠与帽檐矿彩填充（略微错位显手工感） -->
  <path d="M12.5 39.5 C12.8 23.2 21.8 15.8 32.8 16.0 C43.5 16.2 49.2 24.5 49.0 37.5 C40.5 39.2 23.0 40.5 12.5 39.5 Z" fill="url(#iht_crown)"/>
  <path d="M27.0 37.8 C36.5 35.5 49.2 36.2 57.5 41.2 C54.5 45.2 43.2 46.5 32.0 43.8 C27.8 42.8 25.4 40.2 27.0 37.8 Z" fill="url(#iht_brim)"/>
  <!-- 帽顶纽扣 -->
  <path d="M29.4 15.8 C29.8 13.2 34.4 13.0 35.0 15.6" fill="#D9A756" stroke="#2B211A" stroke-width="1.4" stroke-linecap="round"/>
  <!-- 白描粗细墨线外廓 -->
  <path d="M11.6 39.2 C11.8 23.0 20.6 15.0 32.4 15.2 C43.6 15.4 49.8 23.8 49.8 36.6" stroke="#281E17" stroke-width="2.2" stroke-linecap="round"/>
  <path d="M10.8 39.2 C19.2 41.5 28.8 41.2 38.2 39.5" stroke="#281E17" stroke-width="1.8" stroke-linecap="round"/>
  <path d="M26.2 38.5 C36.4 35.4 49.6 35.8 58.2 41.0 C54.8 45.8 42.6 47.0 30.8 44.0 C27.8 43.2 25.8 41.6 24.8 40.2" stroke="#281E17" stroke-width="2.0" stroke-linecap="round" stroke-linejoin="round"/>
  <!-- 六片帽缝拼线与明线针脚 -->
  <path d="M32.2 15.6 C27.2 22.8 24.8 31.2 24.4 40.0" stroke="#281E17" stroke-width="1.35" stroke-linecap="round"/>
  <path d="M32.6 15.8 C38.5 22.2 41.4 29.8 41.8 37.2" stroke="#281E17" stroke-width="1.15" stroke-linecap="round" opacity="0.82"/>
  <path d="M30.5 17.5 C26.0 24.0 23.8 31.4 23.4 39.2" stroke="#F7E8D0" stroke-width="0.7" stroke-dasharray="2 2.2" opacity="0.65"/>
  <!-- 帽檐弧形缝线与飞白高光 -->
  <path d="M30.5 40.2 C39.5 38.8 48.2 39.5 54.2 42.0" stroke="#F5DFC2" stroke-width="0.85" stroke-dasharray="3.5 2" opacity="0.72"/>
  <path d="M16.2 28.5 C18.8 22.8 23.2 19.2 28.0 17.8" stroke="#F8E7D2" stroke-width="1.3" stroke-linecap="round" opacity="0.45"/>
  <!-- 金属透气孔 -->
  <circle cx="20.4" cy="26.4" r="1.25" stroke="#281E17" stroke-width="1.0" fill="#F2DEC2"/>
  <circle cx="32.5" cy="23.2" r="1.25" stroke="#281E17" stroke-width="1.0" fill="#F2DEC2"/>
  <circle cx="42.8" cy="25.8" r="1.15" stroke="#281E17" stroke-width="0.95" fill="#F2DEC2"/>
</svg>`,

  tab_glasses: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none">
  <defs>
    <radialGradient id="ig_lens" cx="38%" cy="35%" r="62%">
      <stop offset="0%" stop-color="#F6F2E4" stop-opacity="0.75"/>
      <stop offset="68%" stop-color="#9EB5A5" stop-opacity="0.34"/>
      <stop offset="100%" stop-color="#6B8575" stop-opacity="0.42"/>
    </radialGradient>
    <linearGradient id="ig_gold" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#E2B964"/>
      <stop offset="50%" stop-color="#A67A34"/>
      <stop offset="100%" stop-color="#5E421B"/>
    </linearGradient>
  </defs>
  <!-- 淡墨投影 -->
  <ellipse cx="32" cy="48.5" rx="22" ry="4.5" fill="#3B2E24" fill-opacity="0.13"/>
  <!-- 后方镜腿（透视微斜） -->
  <path d="M10.2 35.5 L19.6 20.5 C21.2 18.2 24.0 18.0 25.5 20.2" stroke="#3A2B1F" stroke-width="1.75" stroke-linecap="round"/>
  <path d="M53.8 34.8 L46.2 21.0 C44.8 18.5 42.2 18.2 40.6 20.4" stroke="#3A2B1F" stroke-width="1.5" stroke-linecap="round" opacity="0.82"/>
  <!-- 镜片淡石绿水彩晕染 -->
  <circle cx="19.5" cy="37.5" r="10.4" fill="url(#ig_lens)"/>
  <circle cx="44.8" cy="36.8" r="10.0" fill="url(#ig_lens)"/>
  <!-- 金铜细框衬底 -->
  <circle cx="19.5" cy="37.5" r="10.4" stroke="url(#ig_gold)" stroke-width="2.8"/>
  <circle cx="44.8" cy="36.8" r="10.0" stroke="url(#ig_gold)" stroke-width="2.6"/>
  <!-- 白描粗细变化墨线（留断笔） -->
  <path d="M10.8 32.0 C13.2 27.6 19.0 26.0 24.4 28.0 C29.4 29.8 31.2 35.8 29.2 41.2 C27.2 46.4 21.2 49.0 15.8 47.4 C10.8 45.8 8.4 40.4 9.5 35.2" stroke="#261D17" stroke-width="1.85" stroke-linecap="round"/>
  <path d="M35.6 32.6 C37.8 27.8 43.4 25.8 48.6 27.4 C53.8 29.0 56.2 34.8 54.4 40.0 C52.6 45.2 46.8 48.0 41.4 46.2 C37.2 44.8 34.8 40.8 34.8 36.2" stroke="#261D17" stroke-width="1.75" stroke-linecap="round"/>
  <!-- 鼻梁金桥与鼻托 -->
  <path d="M29.6 35.4 C31.2 32.2 33.8 32.2 35.4 35.0" stroke="#261D17" stroke-width="1.9" stroke-linecap="round"/>
  <path d="M30.2 35.6 C31.6 33.2 33.4 33.2 34.8 35.2" stroke="#DFB45E" stroke-width="0.9" stroke-linecap="round"/>
  <ellipse cx="28.4" cy="39.5" rx="1.2" ry="2.2" transform="rotate(-14 28.4 39.5)" fill="#EBD7B4" stroke="#261D17" stroke-width="0.9"/>
  <ellipse cx="36.2" cy="39.2" rx="1.2" ry="2.2" transform="rotate(14 36.2 39.2)" fill="#EBD7B4" stroke="#261D17" stroke-width="0.9"/>
  <!-- 镜片斜向飞白反光笔触 -->
  <path d="M13.5 34.8 L19.2 29.8 M14.8 38.8 L22.4 32.2" stroke="#FFFBF0" stroke-width="1.25" stroke-linecap="round" opacity="0.82"/>
  <path d="M39.2 34.2 L44.4 29.6 M40.5 38.0 L47.6 31.8" stroke="#FFFBF0" stroke-width="1.15" stroke-linecap="round" opacity="0.78"/>
  <!-- 铰链小铆钉 -->
  <rect x="8.2" y="34.2" width="2.8" height="2.2" rx="0.6" fill="#C99B49" stroke="#261D17" stroke-width="0.8"/>
  <rect x="53.4" y="33.4" width="2.6" height="2.2" rx="0.6" fill="#C99B49" stroke="#261D17" stroke-width="0.8"/>
</svg>`,

  tab_top: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none">
  <defs>
    <linearGradient id="it_green" x1="15%" y1="10%" x2="85%" y2="90%">
      <stop offset="0%" stop-color="#5E876A" stop-opacity="0.84"/>
      <stop offset="55%" stop-color="#44694F" stop-opacity="0.84"/>
      <stop offset="100%" stop-color="#2D4A36" stop-opacity="0.76"/>
    </linearGradient>
    <linearGradient id="it_inner" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#263B2D" stop-opacity="0.85"/>
      <stop offset="100%" stop-color="#3E5C48" stop-opacity="0.4"/>
    </linearGradient>
  </defs>
  <!-- 淡墨底晕 -->
  <ellipse cx="33" cy="36" rx="23" ry="20" fill="#3B2E24" fill-opacity="0.12"/>
  <!-- 苔绿矿彩衣身（略错位） -->
  <path d="M23.5 14.5 L12.5 21.8 L8.5 34.2 L16.2 37.5 L19.8 29.5 L19.2 51.5 C26.8 53.2 38.2 53.0 45.2 51.0 L44.6 29.6 L48.4 37.0 L55.8 33.4 L51.4 21.2 L40.5 14.5 C36.5 18.8 27.8 18.8 23.5 14.5 Z" fill="url(#it_green)"/>
  <path d="M24.2 14.6 C27.8 19.6 36.2 19.6 39.8 14.6 C36.8 12.8 27.4 12.8 24.2 14.6 Z" fill="url(#it_inner)"/>
  <!-- 白描粗细变化墨线外廓（留透气断笔） -->
  <path d="M23.8 13.8 L12.0 21.0 L7.8 34.4 L16.0 37.8 L19.2 29.8" stroke="#251C16" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M40.2 13.8 L52.0 20.8 L56.4 33.6 L48.6 37.2 L45.0 29.6" stroke="#251C16" stroke-width="1.95" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M19.4 31.8 L18.6 51.8 C25.2 53.6 36.8 53.6 44.8 51.4" stroke="#251C16" stroke-width="2.0" stroke-linecap="round"/>
  <path d="M45.0 31.8 L45.6 49.4" stroke="#251C16" stroke-width="1.75" stroke-linecap="round"/>
  <!-- 领口立领与门襟 -->
  <path d="M23.6 14.0 C26.6 19.4 37.4 19.4 40.4 14.0" stroke="#251C16" stroke-width="1.8" stroke-linecap="round"/>
  <path d="M25.2 12.8 C28.8 11.4 35.2 11.4 38.8 12.8" stroke="#251C16" stroke-width="1.3" stroke-linecap="round"/>
  <path d="M32.0 18.5 L32.0 52.2" stroke="#251C16" stroke-width="1.35" stroke-linecap="round"/>
  <!-- 纽扣与盘扣细笔 -->
  <circle cx="34.4" cy="24.2" r="1.2" fill="#E6C27A" stroke="#251C16" stroke-width="0.9"/>
  <circle cx="34.4" cy="31.8" r="1.2" fill="#E6C27A" stroke="#251C16" stroke-width="0.9"/>
  <circle cx="34.4" cy="39.4" r="1.2" fill="#E6C27A" stroke="#251C16" stroke-width="0.9"/>
  <!-- 胸袋与布褶细线 -->
  <path d="M36.5 25.8 L42.5 25.8 L42.5 32.4 L39.5 34.0 L36.5 32.4 Z" stroke="#251C16" stroke-width="1.15" stroke-linejoin="round" fill="#3B5B44" fill-opacity="0.28"/>
  <path d="M22.2 44.2 C25.0 42.6 27.6 43.2 29.4 45.2" stroke="#251C16" stroke-width="0.95" stroke-linecap="round" opacity="0.7"/>
  <path d="M21.0 49.0 C27.8 50.4 36.2 50.4 43.2 48.8" stroke="#E8DFCE" stroke-width="0.8" stroke-dasharray="2.5 2" opacity="0.65"/>
  <!-- 飞白布纹高光 -->
  <path d="M14.2 23.2 L11.4 32.0 M49.6 22.8 L52.6 31.2" stroke="#F4ECDC" stroke-width="0.95" stroke-linecap="round" opacity="0.5"/>
</svg>`,

  tab_coat: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none">
  <defs>
    <linearGradient id="ic_camel" x1="15%" y1="5%" x2="85%" y2="95%">
      <stop offset="0%" stop-color="#D8B37C" stop-opacity="0.86"/>
      <stop offset="55%" stop-color="#BA8E55" stop-opacity="0.84"/>
      <stop offset="100%" stop-color="#8C6434" stop-opacity="0.74"/>
    </linearGradient>
    <linearGradient id="ic_lapel" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#E5C898" stop-opacity="0.88"/>
      <stop offset="100%" stop-color="#B88B52" stop-opacity="0.76"/>
    </linearGradient>
  </defs>
  <!-- 淡墨阴影底晕 -->
  <ellipse cx="32.5" cy="56.5" rx="18" ry="4.2" fill="#3B2E24" fill-opacity="0.16"/>
  <!-- 长风衣主色块 -->
  <path d="M23.5 11.5 L15.5 16.5 L11.2 42.0 L17.6 43.2 L20.4 27.5 L17.8 55.2 L46.8 55.0 L43.8 27.5 L46.6 43.0 L53.0 41.6 L48.8 16.2 L40.5 11.5 Z" fill="url(#ic_camel)"/>
  <!-- 大翻领淡彩 -->
  <path d="M23.8 11.5 L31.8 25.0 L21.4 26.8 L18.2 19.2 Z" fill="url(#ic_lapel)"/>
  <path d="M40.2 11.5 L32.2 25.0 L42.6 26.8 L45.8 19.2 Z" fill="url(#ic_lapel)"/>
  <!-- 白描粗细变化墨线外廓 -->
  <path d="M23.5 11.0 L15.0 16.0 L10.6 42.2 L17.4 43.4 L20.2 27.5" stroke="#281E17" stroke-width="2.0" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M40.5 11.0 L49.0 15.8 L53.4 41.8 L46.8 43.2 L43.8 27.4" stroke="#281E17" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M19.8 30.2 L17.4 55.5 C24.8 56.8 38.5 56.8 46.8 55.2" stroke="#281E17" stroke-width="2.1" stroke-linecap="round"/>
  <path d="M44.2 30.0 L46.4 53.2" stroke="#281E17" stroke-width="1.75" stroke-linecap="round"/>
  <!-- 翻领与双排扣线 -->
  <path d="M23.8 11.2 L32.0 24.8 L40.2 11.2" stroke="#281E17" stroke-width="1.65" stroke-linejoin="round"/>
  <path d="M23.5 11.2 L19.2 19.4 L22.2 21.0 L20.6 25.6 L31.8 24.8" stroke="#281E17" stroke-width="1.25" stroke-linejoin="round"/>
  <path d="M40.5 11.2 L44.8 19.4 L41.8 21.0 L43.4 25.6 L32.2 24.8" stroke="#281E17" stroke-width="1.25" stroke-linejoin="round"/>
  <path d="M32.0 25.0 L31.6 55.4" stroke="#281E17" stroke-width="1.2" stroke-linecap="round"/>
  <!-- 腰带与铜扣（朱砂/焦茶点缀） -->
  <path d="M19.2 34.4 L44.8 34.4 L45.0 38.2 L19.0 38.2 Z" fill="#9A4E33" fill-opacity="0.72" stroke="#281E17" stroke-width="1.35"/>
  <rect x="29.4" y="33.8" width="5.2" height="5.0" rx="0.8" fill="#E3BA68" stroke="#281E17" stroke-width="1.15"/>
  <!-- 双排纽扣 -->
  <circle cx="27.2" cy="29.2" r="1.2" fill="#4B3220"/>
  <circle cx="36.8" cy="29.2" r="1.2" fill="#4B3220"/>
  <circle cx="26.8" cy="43.5" r="1.2" fill="#4B3220"/>
  <circle cx="37.2" cy="43.5" r="1.2" fill="#4B3220"/>
  <!-- 下摆垂坠褶皱与袖扣带 -->
  <path d="M23.5 41.2 L22.2 53.8 M40.6 41.0 L41.8 53.6" stroke="#5A3F23" stroke-width="0.95" stroke-linecap="round" opacity="0.65"/>
  <path d="M11.6 38.6 L17.6 39.6 M46.4 39.4 L52.4 38.4" stroke="#281E17" stroke-width="1.2" stroke-linecap="round"/>
</svg>`,

  tab_pants: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none">
  <defs>
    <linearGradient id="ip_denim" x1="15%" y1="5%" x2="85%" y2="95%">
      <stop offset="0%" stop-color="#587C9E" stop-opacity="0.86"/>
      <stop offset="55%" stop-color="#416080" stop-opacity="0.86"/>
      <stop offset="100%" stop-color="#2D4560" stop-opacity="0.78"/>
    </linearGradient>
    <linearGradient id="ip_cuff" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#D9D2C0" stop-opacity="0.88"/>
      <stop offset="100%" stop-color="#A8B8C6" stop-opacity="0.82"/>
    </linearGradient>
  </defs>
  <!-- 淡墨阴影 -->
  <ellipse cx="32.5" cy="56.5" rx="16.5" ry="3.8" fill="#3B2E24" fill-opacity="0.15"/>
  <!-- 靛青牛仔裤水彩主色 -->
  <path d="M19.8 11.2 L44.8 11.2 L47.2 53.8 L36.6 54.0 L32.2 28.4 L28.0 54.0 L17.2 53.8 Z" fill="url(#ip_denim)"/>
  <!-- 裤脚翻边浅色 -->
  <path d="M17.2 50.2 L28.2 50.2 L27.8 54.4 L17.0 54.4 Z" fill="url(#ip_cuff)"/>
  <path d="M36.4 50.2 L47.2 50.2 L47.4 54.4 L36.6 54.4 Z" fill="url(#ip_cuff)"/>
  <!-- 白描粗细变化墨线外廓 -->
  <path d="M19.4 10.6 L45.0 10.6 L47.6 54.4 L36.4 54.4 L32.2 28.6 L28.0 54.4 L16.8 54.4 L19.0 15.2" stroke="#241C16" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/>
  <!-- 腰头、皮带袢与铜扣 -->
  <path d="M19.4 15.4 L45.0 15.4" stroke="#241C16" stroke-width="1.5" stroke-linecap="round"/>
  <path d="M24.2 10.8 L24.2 15.8 M32.2 10.8 L32.2 15.6 M40.2 10.8 L40.2 15.8" stroke="#241C16" stroke-width="1.35" stroke-linecap="round"/>
  <circle cx="32.2" cy="13.2" r="1.4" fill="#DFB25C" stroke="#241C16" stroke-width="0.9"/>
  <!-- 门襟与斜插口袋（带金色明线） -->
  <path d="M32.2 15.6 L32.2 26.8 C30.4 26.8 29.4 25.4 29.4 23.6" stroke="#241C16" stroke-width="1.25" stroke-linecap="round"/>
  <path d="M19.4 22.8 C22.8 22.5 25.4 19.6 25.8 15.6" stroke="#241C16" stroke-width="1.3" stroke-linecap="round"/>
  <path d="M45.0 22.8 C41.6 22.5 39.0 19.6 38.6 15.6" stroke="#241C16" stroke-width="1.3" stroke-linecap="round"/>
  <path d="M19.6 24.4 C23.6 24.0 26.6 20.6 27.2 16.2" stroke="#E5C073" stroke-width="0.75" stroke-dasharray="2 1.8" opacity="0.85"/>
  <path d="M44.8 24.4 C40.8 24.0 37.8 20.6 37.2 16.2" stroke="#E5C073" stroke-width="0.75" stroke-dasharray="2 1.8" opacity="0.85"/>
  <!-- 膝盖折痕与水洗飞白 -->
  <path d="M19.5 34.5 C22.5 33.4 25.2 33.8 27.2 35.2 M37.2 34.8 C39.8 33.6 42.5 33.8 44.8 35.0" stroke="#241C16" stroke-width="1.0" stroke-linecap="round" opacity="0.65"/>
  <path d="M22.5 29.0 L21.4 45.2 M41.8 28.8 L42.8 45.0" stroke="#EAF1F6" stroke-width="1.2" stroke-linecap="round" stroke-dasharray="9 3 4" opacity="0.42"/>
  <path d="M17.2 50.2 L28.0 50.2 M36.6 50.2 L47.2 50.2" stroke="#241C16" stroke-width="1.3"/>
</svg>`,

  tab_shoes: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none">
  <defs>
    <linearGradient id="is_red" x1="10%" y1="15%" x2="90%" y2="85%">
      <stop offset="0%" stop-color="#D66446" stop-opacity="0.88"/>
      <stop offset="60%" stop-color="#B8472D" stop-opacity="0.86"/>
      <stop offset="100%" stop-color="#8A301D" stop-opacity="0.78"/>
    </linearGradient>
    <linearGradient id="is_sole" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#F7EFE0"/>
      <stop offset="100%" stop-color="#D8C7AB"/>
    </linearGradient>
  </defs>
  <!-- 淡墨阴影 -->
  <ellipse cx="33" cy="51.5" rx="24" ry="4.5" fill="#3B2E24" fill-opacity="0.16"/>
  <!-- 鞋身朱砂红帆布淡彩 -->
  <path d="M13.5 22.5 L25.0 21.8 L34.2 33.4 C41.5 34.8 49.5 36.2 53.5 41.5 L53.5 45.2 L12.0 45.2 Z" fill="url(#is_red)"/>
  <!-- 鞋底与鞋头米白橡胶 -->
  <path d="M11.2 44.6 L54.6 44.6 C55.2 47.4 53.8 49.5 50.2 49.6 L12.4 49.6 C10.8 49.6 10.6 46.8 11.2 44.6 Z" fill="url(#is_sole)"/>
  <path d="M43.8 37.0 C48.8 37.8 53.2 40.0 54.4 44.6 L43.2 44.6 Z" fill="#F4EAD6"/>
  <!-- 白描粗细变化墨线外廓 -->
  <path d="M13.2 21.8 L25.2 21.2 L34.4 33.0 C41.8 34.4 50.4 35.8 54.5 41.6 C55.6 43.2 55.6 47.8 52.8 49.4 L12.0 49.4 C10.2 49.2 10.4 44.8 11.4 43.2 L12.8 25.2" stroke="#261D17" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/>
  <!-- 鞋底包边与防滑齿痕 -->
  <path d="M11.2 44.6 L54.4 44.6" stroke="#261D17" stroke-width="1.65" stroke-linecap="round"/>
  <path d="M14.5 47.0 L51.5 47.0" stroke="#9B442E" stroke-width="0.95" stroke-linecap="round" opacity="0.72"/>
  <path d="M16 49.6 L16 51.0 M22 49.6 L22 51.0 M28 49.6 L28 51.0 M34 49.6 L34 51.0 M40 49.6 L40 51.0 M46 49.6 L46 51.0" stroke="#261D17" stroke-width="1.15" stroke-linecap="round"/>
  <!-- 鞋帮拼接线、明线针脚与鞋头弧线 -->
  <path d="M23.5 22.0 C23.2 30.8 27.6 38.2 35.8 44.4" stroke="#261D17" stroke-width="1.35" stroke-linecap="round"/>
  <path d="M21.4 23.6 C21.2 31.6 25.0 38.2 32.5 43.8" stroke="#F7E8D0" stroke-width="0.8" stroke-dasharray="2.4 2" opacity="0.78"/>
  <path d="M43.2 36.8 C44.2 39.8 44.2 42.4 43.6 44.4" stroke="#261D17" stroke-width="1.25" stroke-linecap="round"/>
  <!-- 金属鞋带孔与手绘鞋带蝴蝶结 -->
  <circle cx="27.4" cy="25.2" r="1.2" fill="#E3B966" stroke="#261D17" stroke-width="0.85"/>
  <circle cx="29.8" cy="28.6" r="1.2" fill="#E3B966" stroke="#261D17" stroke-width="0.85"/>
  <circle cx="32.4" cy="31.8" r="1.2" fill="#E3B966" stroke="#261D17" stroke-width="0.85"/>
  <path d="M27.6 24.8 C31.4 22.8 34.4 23.8 33.2 26.2 M27.4 25.0 C29.8 20.6 33.2 19.6 35.2 22.2 M29.8 28.4 L34.6 27.2 M32.4 31.6 L37.2 30.4" stroke="#261D17" stroke-width="1.25" stroke-linecap="round"/>
  <!-- 踝部圆形布标 -->
  <circle cx="18.2" cy="32.2" r="3.2" fill="#F4E7D1" stroke="#261D17" stroke-width="1.05"/>
  <path d="M16.8 32.2 L19.6 32.2 M18.2 30.8 L18.2 33.6" stroke="#B8472D" stroke-width="0.9" stroke-linecap="round"/>
</svg>`,

  tab_acc: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none">
  <defs>
    <radialGradient id="ia_jade" cx="38%" cy="34%" r="64%">
      <stop offset="0%" stop-color="#D8E8D4" stop-opacity="0.92"/>
      <stop offset="58%" stop-color="#88B094" stop-opacity="0.84"/>
      <stop offset="100%" stop-color="#4D785B" stop-opacity="0.82"/>
    </radialGradient>
    <linearGradient id="ia_silk" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#D44A32"/>
      <stop offset="100%" stop-color="#962818"/>
    </linearGradient>
  </defs>
  <!-- 淡墨背景晕染 -->
  <ellipse cx="32.5" cy="34" rx="18" ry="22" fill="#3B2E24" fill-opacity="0.11"/>
  <!-- 上方朱红丝绳与中国结 -->
  <path d="M32 6.5 C29.5 6.5 29.0 11.2 32 13.4 C35.0 11.2 34.5 6.5 32 6.5 Z" stroke="url(#ia_silk)" stroke-width="2.1"/>
  <path d="M26.5 16.0 C26.5 13.6 29.8 13.4 32 15.6 C34.2 13.4 37.5 13.6 37.5 16.0 C37.5 18.4 34.2 18.6 32 16.4 C29.8 18.6 26.5 18.4 26.5 16.0 Z" fill="#C94630" fill-opacity="0.72" stroke="#261D17" stroke-width="1.35"/>
  <!-- 平安扣玉佩主色（青玉淡彩） -->
  <path fill-rule="evenodd" d="M32 20.4 A12.8 12.8 0 1 0 32 46.0 A12.8 12.8 0 1 0 32 20.4 Z M32 28.4 A4.8 4.8 0 1 1 32 38.0 A4.8 4.8 0 1 1 32 28.4 Z" fill="url(#ia_jade)"/>
  <!-- 白描玉佩外环与内孔墨线（留断笔） -->
  <path d="M22.2 24.4 C25.2 21.0 30.2 19.6 35.0 20.6 C41.4 22.0 45.6 28.2 44.6 34.8 C43.6 41.4 37.8 46.2 31.0 45.8 C24.2 45.4 19.0 39.8 19.2 33.0 C19.3 30.4 20.0 28.0 21.2 26.0" stroke="#261D17" stroke-width="2.0" stroke-linecap="round"/>
  <circle cx="32.0" cy="33.2" r="4.8" stroke="#261D17" stroke-width="1.6"/>
  <!-- 玉璧暗刻云纹与飞白玉光 -->
  <path d="M23.5 31.2 C24.2 27.6 27.2 24.8 31.0 24.4" stroke="#F8FBF4" stroke-width="1.35" stroke-linecap="round" opacity="0.78"/>
  <path d="M37.4 26.2 C39.4 28.0 40.4 30.8 40.0 33.6 C39.6 36.2 38.0 38.2 35.8 39.4" stroke="#365942" stroke-width="0.95" stroke-linecap="round" stroke-dasharray="5 2.2" opacity="0.7"/>
  <path d="M24.6 37.6 C26.2 40.0 28.8 41.4 31.8 41.6" stroke="#365942" stroke-width="0.95" stroke-linecap="round" opacity="0.65"/>
  <!-- 底部金珠与流苏 -->
  <circle cx="32.0" cy="48.2" r="2.6" fill="#E3B862" stroke="#261D17" stroke-width="1.25"/>
  <path d="M29.8 50.8 C28.2 54.0 27.2 57.0 26.4 59.5 M31.2 51.0 C30.6 54.5 30.2 57.5 30.0 60.2 M32.8 51.0 C33.4 54.5 33.8 57.5 34.2 60.2 M34.2 50.8 C35.8 54.0 36.8 57.0 37.8 59.4" stroke="url(#ia_silk)" stroke-width="1.6" stroke-linecap="round"/>
  <path d="M28.6 52.8 C27.8 55.2 27.2 57.4 26.8 58.8 M35.4 52.6 C36.2 55.0 36.8 57.2 37.4 58.6" stroke="#261D17" stroke-width="0.75" stroke-linecap="round" opacity="0.55"/>
</svg>`,

  tab_color: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none">
  <defs>
    <radialGradient id="icl_dish" cx="42%" cy="38%" r="60%">
      <stop offset="0%" stop-color="#FAF4E6"/>
      <stop offset="72%" stop-color="#E5DAC2"/>
      <stop offset="100%" stop-color="#C5B698"/>
    </radialGradient>
  </defs>
  <!-- 淡墨阴影底晕 -->
  <ellipse cx="33" cy="36" rx="24" ry="20" fill="#3B2E24" fill-opacity="0.14"/>
  <!-- 仿宋青瓷梅花调色碟 -->
  <path d="M12.5 31.2 C11.8 20.4 21.6 13.0 34.4 13.8 C46.8 14.6 54.6 22.8 53.2 33.8 C52.2 41.6 46.8 49.4 36.8 50.6 C31.4 51.2 29.8 46.8 26.4 45.8 C21.8 44.4 13.2 41.6 12.5 31.2 Z" fill="url(#icl_dish)"/>
  <!-- 白描粗细墨线碟边（留断笔） -->
  <path d="M12.2 31.4 C11.4 20.2 21.4 12.6 34.6 13.4 C47.2 14.2 55.2 22.6 53.6 34.0 C52.4 42.2 46.6 50.0 36.4 51.0 C31.2 51.5 29.6 47.0 26.2 46.0 C21.8 44.6 14.4 42.2 12.8 34.4" stroke="#261D17" stroke-width="2.1" stroke-linecap="round"/>
  <!-- 碟内沿线与冰裂开片纹 -->
  <path d="M16.2 30.8 C16.4 22.6 24.4 16.8 34.6 17.4 C44.2 18.0 49.8 24.2 49.0 32.8" stroke="#6E5F4C" stroke-width="0.9" stroke-dasharray="14 3 7" opacity="0.55"/>
  <path d="M31.0 28.5 L35.2 33.4 L32.8 38.6 M35.2 33.4 L40.4 34.2" stroke="#8C7D66" stroke-width="0.65" opacity="0.45"/>
  <!-- 四格国画矿彩颜料团（晕染感） -->
  <!-- 朱砂红 -->
  <ellipse cx="22.8" cy="26.4" rx="5.2" ry="4.4" fill="#C94630" fill-opacity="0.86"/>
  <path d="M18.4 25.6 C19.4 22.6 24.8 21.6 27.4 24.6" stroke="#261D17" stroke-width="1.1" stroke-linecap="round"/>
  <!-- 藤黄 -->
  <ellipse cx="34.4" cy="22.2" rx="4.8" ry="3.8" fill="#DCAA44" fill-opacity="0.88"/>
  <path d="M30.2 21.4 C31.8 18.8 36.8 18.6 38.8 21.4" stroke="#261D17" stroke-width="1.05" stroke-linecap="round"/>
  <!-- 石绿 -->
  <ellipse cx="43.8" cy="29.4" rx="4.8" ry="4.2" fill="#4D7E5E" fill-opacity="0.86"/>
  <path d="M39.8 28.6 C41.4 25.8 46.2 25.8 48.2 28.6" stroke="#261D17" stroke-width="1.05" stroke-linecap="round"/>
  <!-- 靛青 -->
  <ellipse cx="38.4" cy="40.8" rx="5.0" ry="4.0" fill="#3D5A88" fill-opacity="0.86"/>
  <path d="M34.2 40.4 C35.8 37.6 40.8 37.6 42.8 40.2" stroke="#261D17" stroke-width="1.05" stroke-linecap="round"/>
  <!-- 拇指孔与颜料小飞点 -->
  <ellipse cx="22.8" cy="38.2" rx="3.4" ry="2.8" fill="#FAF2E2" stroke="#261D17" stroke-width="1.5"/>
  <circle cx="29.4" cy="32.4" r="1.1" fill="#C94630" opacity="0.65"/>
  <circle cx="32.2" cy="30.6" r="0.7" fill="#3D5A88" opacity="0.6"/>
</svg>`,

  tab_paint: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none">
  <defs>
    <linearGradient id="ipn_bamboo" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#D9B272"/>
      <stop offset="55%" stop-color="#B88746"/>
      <stop offset="100%" stop-color="#7D5424"/>
    </linearGradient>
    <linearGradient id="ipn_stroke" x1="0%" y1="50%" x2="100%" y2="50%">
      <stop offset="0%" stop-color="#C8462E" stop-opacity="0.88"/>
      <stop offset="72%" stop-color="#B83B24" stop-opacity="0.74"/>
      <stop offset="100%" stop-color="#B83B24" stop-opacity="0.18"/>
    </linearGradient>
  </defs>
  <!-- 纸面新扫出的一道朱砂水墨飞白横笔 -->
  <path d="M10.5 52.8 C20.2 47.4 33.8 46.8 46.8 50.2 C50.8 51.2 53.8 50.4 55.6 49.0 C51.2 53.8 42.4 55.6 31.2 53.8 C21.8 52.2 14.8 53.4 10.5 52.8 Z" fill="url(#ipn_stroke)"/>
  <path d="M22.0 50.4 C31.0 49.4 40.2 50.2 48.2 51.8" stroke="#FAF2E2" stroke-width="0.9" stroke-dasharray="6 2.5 3 2" opacity="0.65"/>
  <!-- 淡墨阴影 -->
  <path d="M18 46 L52 14" stroke="#3B2E24" stroke-width="7" stroke-linecap="round" opacity="0.1"/>
  <!-- 竹管毛笔杆 -->
  <path d="M26.2 34.4 L48.2 11.4 C49.6 10.0 52.0 10.2 53.2 11.6 C54.4 13.0 54.4 15.2 52.8 16.6 L30.8 39.2 Z" fill="url(#ipn_bamboo)"/>
  <!-- 白描笔杆外廓（粗细变化） -->
  <path d="M25.8 34.2 L48.0 11.0 C49.6 9.4 52.2 9.6 53.6 11.2 C55.0 12.8 54.8 15.4 53.2 17.0 L31.2 39.6" stroke="#261D17" stroke-width="2.0" stroke-linecap="round" stroke-linejoin="round"/>
  <!-- 竹节刻线与骨斗 -->
  <path d="M33.2 26.6 L38.0 31.4 M41.2 18.4 L46.0 23.2" stroke="#261D17" stroke-width="1.35" stroke-linecap="round"/>
  <path d="M26.0 34.0 L31.2 39.4 L28.4 42.0 L23.4 36.8 Z" fill="#F2E4C8" stroke="#261D17" stroke-width="1.4" stroke-linejoin="round"/>
  <!-- 兼毫笔锋（尖端蘸墨带朱砂） -->
  <path d="M23.4 37.0 C19.2 39.2 15.2 43.4 12.2 49.4 C18.4 47.4 23.8 44.6 28.2 41.8 Z" fill="#2A2019"/>
  <path d="M23.4 37.0 C21.0 38.4 18.8 40.4 17.2 42.8 L22.4 45.2 C24.6 44.2 26.6 43.0 28.2 41.8 Z" fill="#E9DEC8" fill-opacity="0.72"/>
  <path d="M15.8 45.2 C14.2 47.0 13.0 48.2 12.2 49.4 C14.4 48.8 16.6 48.0 18.6 47.0" fill="#B83B24" fill-opacity="0.82"/>
  <path d="M23.2 37.0 C18.8 39.4 15.0 43.6 12.0 49.6 C18.4 47.6 24.0 44.8 28.4 41.8" stroke="#221811" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"/>
  <!-- 笔杆高光与飞墨点 -->
  <path d="M30.5 32.0 L47.2 14.8" stroke="#FFF4DC" stroke-width="0.95" stroke-linecap="round" stroke-dasharray="10 3 5" opacity="0.6"/>
  <circle cx="15.4" cy="36.2" r="1.2" fill="#2B2018" opacity="0.58"/>
  <circle cx="11.2" cy="40.8" r="0.85" fill="#B83B24" opacity="0.65"/>
  <circle cx="51.2" cy="46.4" r="1.0" fill="#B83B24" opacity="0.55"/>
</svg>`
});
