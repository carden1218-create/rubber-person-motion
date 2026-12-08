window.SHAHE_ICONS = Object.assign(window.SHAHE_ICONS || {}, {
  tool_undo: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128">
  <defs>
    <filter id="v6_tu_w" x="-14%" y="-14%" width="128%" height="128%">
      <feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves="2" seed="201" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="4.8" xChannelSelector="R" yChannelSelector="G" result="d"/>
      <feGaussianBlur in="d" stdDeviation="1.4"/>
    </filter>
    <filter id="v6_tu_t" x="-6%" y="-6%" width="112%" height="112%">
      <feTurbulence type="fractalNoise" baseFrequency="0.28 0.16" numOctaves="3" seed="203" result="g"/>
      <feDiffuseLighting in="g" surfaceScale="2.2" diffuseConstant="1.18" lighting-color="#FFF5E2" result="l">
        <feDistantLight azimuth="225" elevation="56"/>
      </feDiffuseLighting>
      <feComposite in="l" in2="SourceAlpha" operator="in" result="c"/>
      <feBlend in="SourceGraphic" in2="c" mode="multiply"/>
    </filter>
    <filter id="v6_tu_b" x="-10%" y="-10%" width="120%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency="0.09 0.27" numOctaves="3" seed="205" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="1.8" xChannelSelector="R" yChannelSelector="G" result="r"/>
      <feColorMatrix in="n" type="matrix" values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 2.2 0 0 0 -0.22" result="f"/>
      <feComposite in="r" in2="f" operator="in"/>
    </filter>
  </defs>
  <g filter="url(#v6_tu_w)">
    <path d="M52 20 L14 55 L53 88 L54 67 C78 65 96 74 96 96 C96 104 92 110 86 114 C107 109 118 92 115 72 C111 49 86 38 53 40 Z" fill="#C98D44" opacity="0.52"/>
  </g>
  <g filter="url(#v6_tu_t)">
    <path d="M50 25 L19 54 L51 82 L51 64 C77 62 96 72 97 95 C97 101 94 106 90 110 C106 104 114 89 111 72 C107 52 84 42 51 44 Z" fill="#B87A35"/>
    <path d="M50 25 L19 54 L36 55 L51 44 C78 43 99 51 107 65 C101 51 82 43 51 44 Z" fill="#E6BC72" opacity="0.78"/>
    <path d="M62 56 C78 57 93 64 102 76" stroke="#5A8B78" stroke-width="4.5" fill="none" stroke-linecap="round" opacity="0.55"/>
  </g>
  <g filter="url(#v6_tu_b)">
    <path d="M53 18 L12 54 L54 90 L55 70 C76 68 92 76 93 95 C93 102 89 107 83 111 L87 116 C109 111 120 92 116 70 C112 46 88 35 55 38 L53 18 Z M46 34 L47 46 C80 43 103 52 108 72 C110 83 106 94 98 101 C100 76 80 61 48 63 L47 75 L23 54 Z" fill="#16110C"/>
  </g>
</svg>`,

  tool_redo: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128">
  <defs>
    <filter id="v6_tr_w" x="-14%" y="-14%" width="128%" height="128%">
      <feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves="2" seed="211" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="4.8" xChannelSelector="R" yChannelSelector="G" result="d"/>
      <feGaussianBlur in="d" stdDeviation="1.4"/>
    </filter>
    <filter id="v6_tr_t" x="-6%" y="-6%" width="112%" height="112%">
      <feTurbulence type="fractalNoise" baseFrequency="0.28 0.16" numOctaves="3" seed="213" result="g"/>
      <feDiffuseLighting in="g" surfaceScale="2.2" diffuseConstant="1.18" lighting-color="#FFF5E2" result="l">
        <feDistantLight azimuth="225" elevation="56"/>
      </feDiffuseLighting>
      <feComposite in="l" in2="SourceAlpha" operator="in" result="c"/>
      <feBlend in="SourceGraphic" in2="c" mode="multiply"/>
    </filter>
    <filter id="v6_tr_b" x="-10%" y="-10%" width="120%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency="0.09 0.27" numOctaves="3" seed="215" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="1.8" xChannelSelector="R" yChannelSelector="G" result="r"/>
      <feColorMatrix in="n" type="matrix" values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 2.2 0 0 0 -0.22" result="f"/>
      <feComposite in="r" in2="f" operator="in"/>
    </filter>
  </defs>
  <g filter="url(#v6_tr_w)">
    <path d="M76 20 L114 55 L75 88 L74 67 C50 65 32 74 32 96 C32 104 36 110 42 114 C21 109 10 92 13 72 C17 49 42 38 75 40 Z" fill="#C98D44" opacity="0.52"/>
  </g>
  <g filter="url(#v6_tr_t)">
    <path d="M78 25 L109 54 L77 82 L77 64 C51 62 32 72 31 95 C31 101 34 106 38 110 C22 104 14 89 17 72 C21 52 44 42 77 44 Z" fill="#B87A35"/>
    <path d="M78 25 L109 54 L92 55 L77 44 C50 43 29 51 21 65 C27 51 46 43 77 44 Z" fill="#E6BC72" opacity="0.78"/>
    <path d="M66 56 C50 57 35 64 26 76" stroke="#5A8B78" stroke-width="4.5" fill="none" stroke-linecap="round" opacity="0.55"/>
  </g>
  <g filter="url(#v6_tr_b)">
    <path d="M75 18 L116 54 L74 90 L73 70 C52 68 36 76 35 95 C35 102 39 107 45 111 L41 116 C19 111 8 92 12 70 C16 46 40 35 73 38 L75 18 Z M82 34 L81 46 C48 43 25 52 20 72 C18 83 22 94 30 101 C28 76 48 61 80 63 L81 75 L105 54 Z" fill="#16110C"/>
  </g>
</svg>`,

  tool_dice: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128">
  <defs>
    <filter id="v6_td_w" x="-14%" y="-14%" width="128%" height="128%">
      <feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves="2" seed="221" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="4.8" xChannelSelector="R" yChannelSelector="G" result="d"/>
      <feGaussianBlur in="d" stdDeviation="1.4"/>
    </filter>
    <filter id="v6_td_t" x="-6%" y="-6%" width="112%" height="112%">
      <feTurbulence type="fractalNoise" baseFrequency="0.22 0.28" numOctaves="3" seed="223" result="g"/>
      <feDiffuseLighting in="g" surfaceScale="2.1" diffuseConstant="1.18" lighting-color="#FFF7E8" result="l">
        <feDistantLight azimuth="225" elevation="56"/>
      </feDiffuseLighting>
      <feComposite in="l" in2="SourceAlpha" operator="in" result="c"/>
      <feBlend in="SourceGraphic" in2="c" mode="multiply"/>
    </filter>
    <filter id="v6_td_b" x="-10%" y="-10%" width="120%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency="0.09 0.27" numOctaves="3" seed="225" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="1.8" xChannelSelector="R" yChannelSelector="G" result="r"/>
      <feColorMatrix in="n" type="matrix" values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 2.2 0 0 0 -0.22" result="f"/>
      <feComposite in="r" in2="f" operator="in"/>
    </filter>
  </defs>
  <g filter="url(#v6_td_w)">
    <path d="M64 13 L113 38 L111 91 L64 116 L17 91 L15 38 Z" fill="#E3C896" opacity="0.54"/>
  </g>
  <g filter="url(#v6_td_t)">
    <polygon points="64,16 110,40 64,63 18,40" fill="#F9EED7"/>
    <polygon points="18,40 64,63 64,113 20,89" fill="#E7D0A6"/>
    <polygon points="110,40 64,63 64,113 108,89" fill="#C7A46E"/>
    <path d="M23 41 L64 60 L105 41" fill="none" stroke="#FFFDF4" stroke-width="2.2" opacity="0.72"/>
  </g>
  <ellipse cx="64" cy="39" rx="10.5" ry="7.2" fill="#C93322"/>
  <circle cx="34" cy="61" r="5.6" fill="#18130E"/>
  <circle cx="42" cy="76" r="5.6" fill="#18130E"/>
  <circle cx="50" cy="91" r="5.6" fill="#18130E"/>
  <circle cx="77" cy="70" r="5.2" fill="#18130E"/>
  <circle cx="96" cy="60" r="5.2" fill="#18130E"/>
  <circle cx="86" cy="76" r="5.2" fill="#C93322"/>
  <circle cx="77" cy="93" r="5.2" fill="#18130E"/>
  <circle cx="96" cy="83" r="5.2" fill="#18130E"/>
  <g filter="url(#v6_td_b)">
    <path d="M64 12 L114 38 L112 92 L64 118 L16 92 L14 38 Z M64 20 L22 41 L24 88 L64 110 L104 88 L106 41 Z" fill="#16110C"/>
    <path d="M18 40 L64 62 L110 40 L110 46 L67 67 L67 113 L61 113 L61 67 L18 46 Z" fill="#16110C"/>
  </g>
</svg>`,

  tool_seal: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128">
  <defs>
    <filter id="v6_ts_w" x="-14%" y="-14%" width="128%" height="128%">
      <feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves="2" seed="121" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="5.0" xChannelSelector="R" yChannelSelector="G" result="d"/>
      <feGaussianBlur in="d" stdDeviation="1.4"/>
    </filter>
    <filter id="v6_ts_t" x="-6%" y="-6%" width="112%" height="112%">
      <feTurbulence type="fractalNoise" baseFrequency="0.18 0.24" numOctaves="3" seed="82" result="g"/>
      <feDiffuseLighting in="g" surfaceScale="2.2" diffuseConstant="1.18" lighting-color="#FFF5E2" result="l">
        <feDistantLight azimuth="225" elevation="56"/>
      </feDiffuseLighting>
      <feComposite in="l" in2="SourceAlpha" operator="in" result="c"/>
      <feBlend in="SourceGraphic" in2="c" mode="multiply" result="m"/>
      <feGaussianBlur in="SourceAlpha" stdDeviation="1.1" result="b"/>
      <feSpecularLighting in="b" surfaceScale="2.6" specularConstant="0.82" specularExponent="20" lighting-color="#FFFDF5" result="s">
        <feDistantLight azimuth="225" elevation="58"/>
      </feSpecularLighting>
      <feComposite in="s" in2="SourceAlpha" operator="in" result="sc"/>
      <feComposite in="m" in2="sc" operator="arithmetic" k1="0" k2="1" k3="0.52" k4="0"/>
    </filter>
    <filter id="v6_ts_b" x="-10%" y="-10%" width="120%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency="0.09 0.28" numOctaves="3" seed="131" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="1.8" xChannelSelector="R" yChannelSelector="G" result="r"/>
      <feColorMatrix in="n" type="matrix" values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 2.2 0 0 0 -0.22" result="f"/>
      <feComposite in="r" in2="f" operator="in"/>
    </filter>
  </defs>
  <g filter="url(#v6_ts_w)">
    <path d="M17 87 L110 85 L113 116 L15 118 Z" fill="#D5422E" opacity="0.62"/>
  </g>
  <g filter="url(#v6_ts_t)">
    <path d="M21 89 L107 87 L110 113 L18 115 Z" fill="#C43322"/>
    <path d="M35 97 L93 96 L93 100 L35 101 Z M42 104 L59 104 L59 108 L42 108 Z M68 103 L87 103 L87 107 L68 107 Z M61 95 L66 95 L66 110 L61 110 Z" fill="#FFF3DC"/>
    <path d="M51 37 C48 23 54 12 64 12 C74 12 80 23 77 37 Z" fill="#CE845B"/>
    <path d="M38 36 L64 36 L64 86 L34 87 Z" fill="#E2B976"/>
    <path d="M64 36 L90 36 L94 86 L64 86 Z" fill="#C48F4E"/>
    <path d="M48 49 L80 48 L81 73 L47 74 Z" fill="#D2A058"/>
    <path d="M36 82 L92 81 L94 86 L34 87 Z" fill="#A63424" opacity="0.72"/>
  </g>
  <g filter="url(#v6_ts_b)">
    <path d="M20 88 L108 86 L111 115 L17 117 Z M26 93 L24 111 L104 109 L102 92 Z" fill="#7D1C12"/>
    <path d="M50 36 C47 22 53 10 64 10 C75 10 81 22 78 36 L91 36 L96 87 L32 88 L37 37 Z M55 36 L73 36 C75 24 70 16 64 16 C58 16 53 24 55 36 Z M42 41 L39 82 L89 81 L86 41 Z" fill="#16110C"/>
    <circle cx="64" cy="24" r="4.2" fill="#16110C"/>
    <path d="M47 48 L81 47 L82 74 L46 75 Z M52 53 L51 69 L77 68 L76 52 Z" fill="#2A1D13"/>
    <path d="M55 59 L73 59 L73 63 L55 63 Z M62 53 L66 53 L66 69 L62 69 Z" fill="#2A1D13"/>
  </g>
  <g transform="translate(103, 14) rotate(6)">
    <rect x="0" y="0" width="12" height="12" rx="1.2" fill="#C93424" opacity="0.92"/>
    <path d="M3 3.5 L9 3.5 M6 3.5 L6 9.5 M3.5 6.5 L8.5 6.5" stroke="#FFF6E6" stroke-width="1.2" fill="none"/>
  </g>
</svg>`,

  tool_scroll: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128">
  <defs>
    <filter id="v6_tsc_w" x="-14%" y="-14%" width="128%" height="128%">
      <feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves="2" seed="231" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="4.8" xChannelSelector="R" yChannelSelector="G" result="d"/>
      <feGaussianBlur in="d" stdDeviation="1.4"/>
    </filter>
    <filter id="v6_tsc_t" x="-6%" y="-6%" width="112%" height="112%">
      <feTurbulence type="fractalNoise" baseFrequency="0.30 0.22" numOctaves="3" seed="233" result="g"/>
      <feDiffuseLighting in="g" surfaceScale="2.0" diffuseConstant="1.18" lighting-color="#FFF7E6" result="l">
        <feDistantLight azimuth="225" elevation="56"/>
      </feDiffuseLighting>
      <feComposite in="l" in2="SourceAlpha" operator="in" result="c"/>
      <feBlend in="SourceGraphic" in2="c" mode="multiply"/>
    </filter>
    <filter id="v6_tsc_b" x="-10%" y="-10%" width="120%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency="0.09 0.27" numOctaves="3" seed="235" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="1.8" xChannelSelector="R" yChannelSelector="G" result="r"/>
      <feColorMatrix in="n" type="matrix" values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 2.2 0 0 0 -0.22" result="f"/>
      <feComposite in="r" in2="f" operator="in"/>
    </filter>
  </defs>
  <g filter="url(#v6_tsc_w)">
    <rect x="20" y="25" width="88" height="78" rx="4" fill="#E8D2A4" opacity="0.56"/>
  </g>
  <g filter="url(#v6_tsc_t)">
    <rect x="22" y="28" width="84" height="72" fill="#F8EED8"/>
    <rect x="22" y="28" width="84" height="10" fill="#BFA06A"/>
    <rect x="22" y="90" width="84" height="10" fill="#BFA06A"/>
    <path d="M27 83 C40 60 54 55 68 68 C79 78 90 54 102 64 L102 86 L27 86 Z" fill="#638275" opacity="0.72"/>
    <circle cx="84" cy="48" r="8" fill="#D45038" opacity="0.80"/>
    <rect x="10" y="18" width="14" height="92" rx="5" fill="#7D4A26"/>
    <rect x="104" y="18" width="14" height="92" rx="5" fill="#7D4A26"/>
    <rect x="12" y="12" width="10" height="8" rx="2" fill="#D9A84E"/>
    <rect x="12" y="108" width="10" height="8" rx="2" fill="#D9A84E"/>
    <rect x="106" y="12" width="10" height="8" rx="2" fill="#D9A84E"/>
    <rect x="106" y="108" width="10" height="8" rx="2" fill="#D9A84E"/>
  </g>
  <g filter="url(#v6_tsc_b)">
    <path d="M23 25 L105 25 L105 32 L23 32 Z M23 96 L105 96 L105 103 L23 103 Z" fill="#16110C"/>
    <path d="M9 17 L25 17 L25 111 L9 111 Z M15 23 L15 105 L19 105 L19 23 Z" fill="#16110C"/>
    <path d="M103 17 L119 17 L119 111 L103 111 Z M109 23 L109 105 L113 105 L113 23 Z" fill="#16110C"/>
    <path d="M30 82 C42 61 55 57 68 68 C78 76 89 58 99 65 L98 70 C89 64 78 82 66 73 C55 64 45 67 34 85 Z" fill="#1D2B26"/>
  </g>
  <g transform="translate(32, 42) rotate(-3)">
    <rect x="0" y="0" width="10" height="11" rx="1" fill="#C93424" opacity="0.90"/>
    <path d="M2.5 3.5 L7.5 3.5 M5 3.5 L5 8.5" stroke="#FFF6E6" stroke-width="1.1" fill="none"/>
  </g>
</svg>`,

  tool_coin: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128">
  <defs>
    <filter id="v6_tcn_w" x="-14%" y="-14%" width="128%" height="128%">
      <feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves="2" seed="241" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="4.8" xChannelSelector="R" yChannelSelector="G" result="d"/>
      <feGaussianBlur in="d" stdDeviation="1.4"/>
    </filter>
    <filter id="v6_tcn_t" x="-6%" y="-6%" width="112%" height="112%">
      <feTurbulence type="fractalNoise" baseFrequency="0.26" numOctaves="3" seed="243" result="g"/>
      <feDiffuseLighting in="g" surfaceScale="2.4" diffuseConstant="1.18" lighting-color="#FFF5DC" result="l">
        <feDistantLight azimuth="225" elevation="56"/>
      </feDiffuseLighting>
      <feComposite in="l" in2="SourceAlpha" operator="in" result="c"/>
      <feBlend in="SourceGraphic" in2="c" mode="multiply"/>
    </filter>
    <filter id="v6_tcn_b" x="-10%" y="-10%" width="120%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency="0.09 0.27" numOctaves="3" seed="245" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="1.8" xChannelSelector="R" yChannelSelector="G" result="r"/>
      <feColorMatrix in="n" type="matrix" values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 2.2 0 0 0 -0.22" result="f"/>
      <feComposite in="r" in2="f" operator="in"/>
    </filter>
    <mask id="v6_tcn_h">
      <rect width="128" height="128" fill="#FFF"/>
      <rect x="49" y="49" width="30" height="30" fill="#000"/>
    </mask>
  </defs>
  <g filter="url(#v6_tcn_w)">
    <circle cx="64" cy="64" r="51" fill="#C99642" opacity="0.48"/>
  </g>
  <g filter="url(#v6_tcn_t)" mask="url(#v6_tcn_h)">
    <circle cx="64" cy="64" r="47" fill="#C6913B"/>
    <circle cx="64" cy="64" r="39" fill="#B27D2C"/>
    <path d="M26 42 C34 28 50 20 68 21 C51 28 36 38 28 54 Z" fill="#EBD08A" opacity="0.72"/>
    <path d="M84 26 C99 35 107 52 104 71 C98 58 90 42 78 32 Z M28 79 C36 94 52 104 70 104 C54 97 41 88 33 74 Z" fill="#5D917B" opacity="0.72"/>
  </g>
  <g filter="url(#v6_tcn_b)">
    <path d="M64 13 C92 13 115 36 115 64 C115 92 92 115 64 115 C36 115 13 92 13 64 C13 36 36 13 64 13 Z M64 21 C40 21 21 40 21 64 C21 88 40 107 64 107 C88 107 107 88 107 64 C107 40 88 21 64 21 Z" fill="#16110C"/>
    <path d="M46 46 L82 46 L82 82 L46 82 Z M52 52 L52 76 L76 76 L76 52 Z" fill="#16110C"/>
    <path d="M61 28 L67 28 L67 41 L61 41 Z M61 87 L67 87 L67 100 L61 100 Z M28 61 L41 61 L41 67 L28 67 Z M87 61 L100 61 L100 67 L87 67 Z" fill="#2A1D10"/>
  </g>
</svg>`,

  tool_reset: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128">
  <defs>
    <filter id="v6_trs_w" x="-14%" y="-14%" width="128%" height="128%">
      <feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves="2" seed="251" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="4.8" xChannelSelector="R" yChannelSelector="G" result="d"/>
      <feGaussianBlur in="d" stdDeviation="1.4"/>
    </filter>
    <filter id="v6_trs_t" x="-6%" y="-6%" width="112%" height="112%">
      <feTurbulence type="fractalNoise" baseFrequency="0.26" numOctaves="3" seed="253" result="g"/>
      <feDiffuseLighting in="g" surfaceScale="2.2" diffuseConstant="1.18" lighting-color="#FFF5E0" result="l">
        <feDistantLight azimuth="225" elevation="56"/>
      </feDiffuseLighting>
      <feComposite in="l" in2="SourceAlpha" operator="in" result="c"/>
      <feBlend in="SourceGraphic" in2="c" mode="multiply"/>
    </filter>
    <filter id="v6_trs_b" x="-10%" y="-10%" width="120%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency="0.09 0.27" numOctaves="3" seed="255" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="1.8" xChannelSelector="R" yChannelSelector="G" result="r"/>
      <feColorMatrix in="n" type="matrix" values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 2.2 0 0 0 -0.22" result="f"/>
      <feComposite in="r" in2="f" operator="in"/>
    </filter>
  </defs>
  <g filter="url(#v6_trs_w)">
    <circle cx="64" cy="64" r="46" fill="none" stroke="#C98A42" stroke-width="18" stroke-dasharray="218 75" stroke-linecap="round" opacity="0.54"/>
  </g>
  <g filter="url(#v6_trs_t)">
    <path d="M88 22 C79 17 70 15 60 16 C34 18 15 41 17 67 C19 93 42 112 68 110 C91 108 108 91 111 69 L95 67 C93 82 81 94 66 95 C49 96 34 83 32 66 C31 48 44 33 61 31 C68 31 74 32 80 35 L70 48 L109 49 L102 10 Z" fill="#BA7B34"/>
    <path d="M23 55 C26 36 42 22 61 21 C71 20 80 23 87 28" fill="none" stroke="#EBC476" stroke-width="5" stroke-linecap="round" opacity="0.72"/>
    <path d="M36 96 C49 105 68 107 84 99" fill="none" stroke="#5A8B76" stroke-width="5" stroke-linecap="round" opacity="0.62"/>
  </g>
  <g filter="url(#v6_trs_b)">
    <path d="M104 6 L113 53 L64 51 L75 37 C70 35 66 34 61 34 C45 36 33 50 35 66 C36 82 50 94 66 93 C79 92 90 81 92 67 L114 69 C110 94 90 112 67 113 C39 115 15 94 13 67 C11 39 32 15 59 13 C69 12 79 14 87 19 L104 6 Z M60 20 C37 22 20 42 21 66 C23 90 43 107 66 105 C85 104 101 91 105 73 L98 73 C94 88 81 99 66 100 C46 101 29 86 28 66 C26 46 41 29 61 27 C69 27 77 29 83 34 L77 44 L104 45 L99 17 L88 26 C80 21 70 19 60 20 Z" fill="#16110C"/>
  </g>
</svg>`,

  view_front: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128">
  <defs>
    <filter id="v6_vf_t" x="-6%" y="-6%" width="112%" height="112%">
      <feTurbulence type="fractalNoise" baseFrequency="0.25" numOctaves="3" seed="261" result="g"/>
      <feDiffuseLighting in="g" surfaceScale="2.2" diffuseConstant="1.18" lighting-color="#FFF5DC" result="l">
        <feDistantLight azimuth="225" elevation="56"/>
      </feDiffuseLighting>
      <feComposite in="l" in2="SourceAlpha" operator="in" result="c"/>
      <feBlend in="SourceGraphic" in2="c" mode="multiply"/>
    </filter>
    <filter id="v6_vf_b" x="-10%" y="-10%" width="120%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency="0.09 0.27" numOctaves="3" seed="263" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="1.7" xChannelSelector="R" yChannelSelector="G" result="r"/>
      <feColorMatrix in="n" type="matrix" values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 2.2 0 0 0 -0.22" result="f"/>
      <feComposite in="r" in2="f" operator="in"/>
    </filter>
  </defs>
  <g filter="url(#v6_vf_t)">
    <circle cx="64" cy="64" r="52" fill="#C6913B"/>
    <circle cx="64" cy="64" r="43" fill="#B57E2E"/>
    <path d="M24 44 C34 25 56 17 77 20 C56 26 38 38 28 57 Z" fill="#EBD08A" opacity="0.65"/>
    <path d="M88 26 C104 37 111 56 107 76 C100 61 93 44 80 32 Z" fill="#5A8F79" opacity="0.68"/>
    <path d="M46 37 C54 27 74 27 82 37 C86 46 85 59 79 67 L99 78 L100 102 L28 102 L29 78 L49 67 C43 59 42 46 46 37 Z" fill="#F298AA"/>
  </g>
  <ellipse cx="55" cy="49" rx="6.2" ry="7.4" fill="#FFFDF6"/>
  <ellipse cx="73" cy="49" rx="6.2" ry="7.4" fill="#FFFDF6"/>
  <circle cx="55.5" cy="49.5" r="3.4" fill="#2F4A86"/>
  <circle cx="72.5" cy="49.5" r="3.4" fill="#2F4A86"/>
  <g filter="url(#v6_vf_b)">
    <path d="M64 10 C94 10 118 34 118 64 C118 94 94 118 64 118 C34 118 10 94 10 64 C10 34 34 10 64 10 Z M64 18 C39 18 18 39 18 64 C18 89 39 110 64 110 C89 110 110 89 110 64 C110 39 89 18 64 18 Z" fill="#16110C"/>
    <path d="M45 34 C54 24 74 24 83 34 C88 43 87 58 81 66 L102 77 L102 100 L95 100 L95 81 L74 70 C79 61 81 47 77 39 C71 32 57 32 51 39 C47 47 49 61 54 70 L33 81 L33 100 L26 100 L26 77 L47 66 C41 58 40 43 45 34 Z" fill="#16110C"/>
  </g>
</svg>`,

  view_side: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128">
  <defs>
    <filter id="v6_vs_t" x="-6%" y="-6%" width="112%" height="112%">
      <feTurbulence type="fractalNoise" baseFrequency="0.25" numOctaves="3" seed="271" result="g"/>
      <feDiffuseLighting in="g" surfaceScale="2.2" diffuseConstant="1.18" lighting-color="#FFF5DC" result="l">
        <feDistantLight azimuth="225" elevation="56"/>
      </feDiffuseLighting>
      <feComposite in="l" in2="SourceAlpha" operator="in" result="c"/>
      <feBlend in="SourceGraphic" in2="c" mode="multiply"/>
    </filter>
    <filter id="v6_vs_b" x="-10%" y="-10%" width="120%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency="0.09 0.27" numOctaves="3" seed="273" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="1.7" xChannelSelector="R" yChannelSelector="G" result="r"/>
      <feColorMatrix in="n" type="matrix" values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 2.2 0 0 0 -0.22" result="f"/>
      <feComposite in="r" in2="f" operator="in"/>
    </filter>
  </defs>
  <g filter="url(#v6_vs_t)">
    <circle cx="64" cy="64" r="52" fill="#C6913B"/>
    <circle cx="64" cy="64" r="43" fill="#B57E2E"/>
    <path d="M24 44 C34 25 56 17 77 20 C56 26 38 38 28 57 Z" fill="#EBD08A" opacity="0.65"/>
    <path d="M22 76 C31 94 49 107 69 108 C52 100 38 90 29 73 Z" fill="#5A8F79" opacity="0.68"/>
    <path d="M47 36 C55 27 75 28 83 38 C87 48 86 60 80 68 L94 79 L95 102 L42 102 L42 78 L50 67 C45 58 43 45 47 36 Z" fill="#F298AA"/>
  </g>
  <ellipse cx="55" cy="49" rx="5.5" ry="7.4" fill="#FFFDF6"/>
  <circle cx="53.5" cy="49.5" r="3.2" fill="#2F4A86"/>
  <g filter="url(#v6_vs_b)">
    <path d="M64 10 C94 10 118 34 118 64 C118 94 94 118 64 118 C34 118 10 94 10 64 C10 34 34 10 64 10 Z M64 18 C39 18 18 39 18 64 C18 89 39 110 64 110 C89 110 110 89 110 64 C110 39 89 18 64 18 Z" fill="#16110C"/>
    <path d="M46 34 C55 24 76 25 84 36 C89 46 88 59 82 68 L97 79 L97 100 L90 100 L90 83 L75 71 C80 61 82 48 78 40 C72 32 57 31 51 39 C48 46 49 58 54 67 L46 79 L46 100 L39 100 L39 77 L47 65 C42 56 41 43 46 34 Z" fill="#16110C"/>
    <path d="M65 73 L72 73 L72 100 L65 100 Z" fill="#2A1D14" opacity="0.72"/>
  </g>
</svg>`,

  view_back: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128">
  <defs>
    <filter id="v6_vb_t" x="-6%" y="-6%" width="112%" height="112%">
      <feTurbulence type="fractalNoise" baseFrequency="0.25" numOctaves="3" seed="281" result="g"/>
      <feDiffuseLighting in="g" surfaceScale="2.2" diffuseConstant="1.18" lighting-color="#FFF5DC" result="l">
        <feDistantLight azimuth="225" elevation="56"/>
      </feDiffuseLighting>
      <feComposite in="l" in2="SourceAlpha" operator="in" result="c"/>
      <feBlend in="SourceGraphic" in2="c" mode="multiply"/>
    </filter>
    <filter id="v6_vb_b" x="-10%" y="-10%" width="120%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency="0.09 0.27" numOctaves="3" seed="283" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="1.7" xChannelSelector="R" yChannelSelector="G" result="r"/>
      <feColorMatrix in="n" type="matrix" values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 2.2 0 0 0 -0.22" result="f"/>
      <feComposite in="r" in2="f" operator="in"/>
    </filter>
  </defs>
  <g filter="url(#v6_vb_t)">
    <circle cx="64" cy="64" r="52" fill="#C6913B"/>
    <circle cx="64" cy="64" r="43" fill="#B57E2E"/>
    <path d="M24 44 C34 25 56 17 77 20 C56 26 38 38 28 57 Z" fill="#EBD08A" opacity="0.65"/>
    <path d="M88 26 C104 37 111 56 107 76 C100 61 93 44 80 32 Z" fill="#5A8F79" opacity="0.68"/>
    <path d="M46 37 C54 27 74 27 82 37 C86 46 85 59 79 67 L99 78 L100 102 L28 102 L29 78 L49 67 C43 59 42 46 46 37 Z" fill="#DF7A90"/>
    <path d="M64 30 C74 30 81 36 84 48 L80 67 L99 78 L100 102 L64 102 Z" fill="#C45C74"/>
  </g>
  <g filter="url(#v6_vb_b)">
    <path d="M64 10 C94 10 118 34 118 64 C118 94 94 118 64 118 C34 118 10 94 10 64 C10 34 34 10 64 10 Z M64 18 C39 18 18 39 18 64 C18 89 39 110 64 110 C89 110 110 89 110 64 C110 39 89 18 64 18 Z" fill="#16110C"/>
    <path d="M45 34 C54 24 74 24 83 34 C88 43 87 58 81 66 L102 77 L102 100 L95 100 L95 81 L74 70 C79 61 81 47 77 39 C71 32 57 32 51 39 C47 47 49 61 54 70 L33 81 L33 100 L26 100 L26 77 L47 66 C41 58 40 43 45 34 Z" fill="#16110C"/>
    <path d="M62 32 L66 32 L66 100 L62 100 Z" fill="#2A181C" opacity="0.58"/>
  </g>
</svg>`,

  deco_cloud_l: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 32">
  <defs>
    <filter id="v6_dcl_b" x="-10%" y="-10%" width="120%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency="0.10 0.28" numOctaves="3" seed="291" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="1.5" xChannelSelector="R" yChannelSelector="G" result="r"/>
      <feColorMatrix in="n" type="matrix" values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 2.1 0 0 0 -0.20" result="f"/>
      <feComposite in="r" in2="f" operator="in"/>
    </filter>
  </defs>
  <g filter="url(#v6_dcl_b)">
    <path d="M6 21 C5 14 12 10 19 13 C23 5 36 4 41 12 C48 9 57 13 57 20 C57 25 51 28 44 28 L16 28 C10 28 6 25 6 21 Z M12 20 C12 23 15 24 19 24 L43 24 C48 24 52 22 52 19 C52 15 46 13 40 16 L38 17 L37 14 C34 8 25 8 22 15 L21 18 L18 16 C14 14 12 17 12 20 Z" fill="#F2CE6E"/>
    <path d="M21 20 C26 15 35 15 40 20 L38 22 C34 19 27 19 23 22 Z" fill="#FFF3C4"/>
    <path d="M2 24 C5 23 8 23 11 24" stroke="#E5B74C" stroke-width="2.2" stroke-linecap="round" fill="none"/>
  </g>
</svg>`,

  deco_cloud_r: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 32">
  <defs>
    <filter id="v6_dcr_b" x="-10%" y="-10%" width="120%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency="0.10 0.28" numOctaves="3" seed="297" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="1.5" xChannelSelector="R" yChannelSelector="G" result="r"/>
      <feColorMatrix in="n" type="matrix" values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 2.1 0 0 0 -0.20" result="f"/>
      <feComposite in="r" in2="f" operator="in"/>
    </filter>
  </defs>
  <g filter="url(#v6_dcr_b)">
    <path d="M58 21 C59 14 52 10 45 13 C41 5 28 4 23 12 C16 9 7 13 7 20 C7 25 13 28 20 28 L48 28 C54 28 58 25 58 21 Z M52 20 C52 23 49 24 45 24 L21 24 C16 24 12 22 12 19 C12 15 18 13 24 16 L26 17 L27 14 C30 8 39 8 42 15 L43 18 L46 16 C50 14 52 17 52 20 Z" fill="#F2CE6E"/>
    <path d="M43 20 C38 15 29 15 24 20 L26 22 C30 19 37 19 41 22 Z" fill="#FFF3C4"/>
    <path d="M62 24 C59 23 56 23 53 24" stroke="#E5B74C" stroke-width="2.2" stroke-linecap="round" fill="none"/>
  </g>
</svg>`
});
