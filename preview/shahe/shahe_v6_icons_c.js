window.SHAHE_ICONS = Object.assign(window.SHAHE_ICONS || {}, {
  item_hoodie: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 144">
  <defs>
    <filter id="v6_ih_w" x="-14%" y="-14%" width="128%" height="128%">
      <feTurbulence type="fractalNoise" baseFrequency="0.048" numOctaves="2" seed="301" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="5.2" xChannelSelector="R" yChannelSelector="G" result="d"/>
      <feGaussianBlur in="d" stdDeviation="1.5"/>
    </filter>
    <filter id="v6_ih_t" x="-6%" y="-6%" width="112%" height="112%">
      <feTurbulence type="fractalNoise" baseFrequency="0.46 0.46" numOctaves="3" seed="303" result="g"/>
      <feDiffuseLighting in="g" surfaceScale="2.4" diffuseConstant="1.18" lighting-color="#FFF6E6" result="l">
        <feDistantLight azimuth="225" elevation="56"/>
      </feDiffuseLighting>
      <feComposite in="l" in2="SourceAlpha" operator="in" result="c"/>
      <feBlend in="SourceGraphic" in2="c" mode="multiply"/>
    </filter>
    <filter id="v6_ih_b" x="-10%" y="-10%" width="120%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency="0.09 0.27" numOctaves="3" seed="305" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="1.8" xChannelSelector="R" yChannelSelector="G" result="r"/>
      <feColorMatrix in="n" type="matrix" values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 2.2 0 0 0 -0.22" result="f"/>
      <feComposite in="r" in2="f" operator="in"/>
    </filter>
  </defs>
  <path d="M10 22 C24 20 35 23 46 21 M84 18 C96 16 108 19 118 17" stroke="#A6865B" stroke-width="1.0" opacity="0.28" fill="none" stroke-linecap="round"/>
  <g filter="url(#v6_ih_w)">
    <path d="M42 18 C54 9 75 9 86 19 L95 34 L113 46 L120 104 L98 108 L92 74 L92 130 L36 130 L36 74 L30 108 L8 104 L15 46 L33 34 Z" fill="#5D8C66" opacity="0.50"/>
  </g>
  <g filter="url(#v6_ih_t)">
    <path d="M46 21 C56 14 72 14 82 21 L90 36 L107 48 L114 100 L99 104 L90 68 L89 125 L39 125 L38 68 L29 104 L14 100 L21 48 L38 36 Z" fill="#467252"/>
    <path d="M64 36 L90 42 L89 125 L64 125 Z M90 48 L107 49 L114 100 L99 104 Z" fill="#33573D"/>
    <path d="M49 27 C57 20 71 20 79 27 L73 45 C67 49 61 49 55 45 Z" fill="#253F2D"/>
    <path d="M44 84 L84 84 L87 110 L41 110 Z" fill="#3B6246"/>
    <path d="M39 114 L89 114 L89 125 L39 125 Z M14 94 L30 98 L29 104 L14 100 Z M98 98 L114 94 L114 100 L99 104 Z" fill="#2B4B35"/>
    <path d="M44 84 L84 84 L87 110 L41 110 Z" fill="none" stroke="#E5BE70" stroke-width="1.9" stroke-dasharray="4 3" stroke-linecap="round"/>
    <path d="M51 29 C58 23 70 23 77 29" fill="none" stroke="#E5BE70" stroke-width="1.8" stroke-dasharray="3.5 2.5" stroke-linecap="round"/>
    <path d="M45 115 L45 124 M52 115 L52 124 M59 115 L59 124 M66 115 L66 124 M73 115 L73 124 M80 115 L80 124 M86 115 L86 124" stroke="#7EA888" stroke-width="1.6" stroke-linecap="round"/>
    <path d="M56 46 C55 56 54 66 54 74 M72 46 C73 56 74 66 74 74" fill="none" stroke="#E8C276" stroke-width="3.4" stroke-dasharray="2.6 1.8" stroke-linecap="round"/>
    <circle cx="54" cy="75" r="2.6" fill="#C99238"/>
    <circle cx="74" cy="75" r="2.6" fill="#C99238"/>
    <path d="M44 54 L56 60 M43 63 L56 68 M72 60 L85 54 M72 68 L85 63" stroke="#243E2C" stroke-width="1.6" stroke-linecap="round" opacity="0.58"/>
  </g>
  <g filter="url(#v6_ih_b)">
    <path d="M44 19 C54 11 74 11 84 19 L92 34 L86 37 L79 24 C71 19 57 19 49 24 L42 37 L36 34 Z" fill="#16110C"/>
    <path d="M39 34 C31 38 23 42 18 48 C13 65 11 83 10 103 L17 104 C18 85 20 68 25 53 C29 47 36 43 43 39 Z" fill="#16110C"/>
    <path d="M89 34 C97 38 105 42 110 48 C115 65 117 83 118 103 L111 104 C110 85 108 68 103 53 C99 47 92 43 85 39 Z" fill="#16110C"/>
    <path d="M37 64 L29 105 L23 103 L31 62 Z M91 64 L99 105 L105 103 L97 62 Z" fill="#16110C"/>
    <path d="M36 66 L36 128 L42 128 L42 66 Z M92 66 L92 128 L86 128 L86 66 Z" fill="#16110C"/>
    <path d="M36 123 C54 121 74 121 92 123 L91 129 C74 127 54 127 37 129 Z" fill="#16110C"/>
    <path d="M48 28 C57 20 71 20 80 28 L74 47 C67 51 61 51 54 47 Z M53 30 L57 42 C61 45 67 45 71 42 L75 30 C69 26 59 26 53 30 Z" fill="#16110C"/>
  </g>
  <g transform="translate(103, 118) rotate(-4)">
    <rect x="0" y="0" width="12" height="13" rx="1.2" fill="#C93424" opacity="0.90"/>
    <path d="M3 4 L9 4 M6 4 L6 9.5 M3.5 9 L8.5 9" stroke="#FFF6E6" stroke-width="1.2" fill="none"/>
  </g>
</svg>`,

  item_jeans: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 156">
  <defs>
    <filter id="v6_ij_w" x="-14%" y="-14%" width="128%" height="128%">
      <feTurbulence type="fractalNoise" baseFrequency="0.048" numOctaves="2" seed="311" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="5.0" xChannelSelector="R" yChannelSelector="G" result="d"/>
      <feGaussianBlur in="d" stdDeviation="1.5"/>
    </filter>
    <filter id="v6_ij_t" x="-6%" y="-6%" width="112%" height="112%">
      <feTurbulence type="fractalNoise" baseFrequency="0.52 0.32" numOctaves="3" seed="313" result="g"/>
      <feDiffuseLighting in="g" surfaceScale="2.4" diffuseConstant="1.18" lighting-color="#FFF6E6" result="l">
        <feDistantLight azimuth="225" elevation="56"/>
      </feDiffuseLighting>
      <feComposite in="l" in2="SourceAlpha" operator="in" result="c"/>
      <feBlend in="SourceGraphic" in2="c" mode="multiply"/>
    </filter>
    <filter id="v6_ij_b" x="-10%" y="-10%" width="120%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency="0.09 0.28" numOctaves="3" seed="315" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="1.8" xChannelSelector="R" yChannelSelector="G" result="r"/>
      <feColorMatrix in="n" type="matrix" values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 2.2 0 0 0 -0.22" result="f"/>
      <feComposite in="r" in2="f" operator="in"/>
    </filter>
  </defs>
  <path d="M10 34 C22 32 32 35 42 33 M88 26 C100 24 109 27 119 25" stroke="#A6865B" stroke-width="1.0" opacity="0.28" fill="none" stroke-linecap="round"/>
  <g filter="url(#v6_ij_w)">
    <path d="M31 14 L97 13 L101 56 L106 142 L72 143 L65 66 L61 66 L54 143 L22 142 L27 56 Z" fill="#5282AE" opacity="0.48"/>
  </g>
  <g filter="url(#v6_ij_t)">
    <path d="M34 16 L94 16 L98 56 L102 128 L75 129 L65 62 L61 62 L51 129 L26 128 L30 56 Z" fill="#416E97"/>
    <path d="M64 16 L94 16 L98 56 L102 127 L75 128 L65 62 Z" fill="#2E5376"/>
    <path d="M35 54 L48 54 L44 124 L29 124 Z" fill="#5E8DB8" opacity="0.52"/>
    <path d="M25 126 L53 127 L52 141 L24 140 Z M74 127 L103 126 L104 140 L75 141 Z" fill="#F2E2C4"/>
    <path d="M25 126 L53 127 L53 130 L25 129 Z M74 127 L103 126 L103 129 L74 130 Z" fill="#C97A5A" opacity="0.58"/>
    <path d="M35 28 L93 28 M64 28 L64 60 M65 33 C73 36 74 46 66 54 M35 36 C44 38 49 45 48 55 M93 36 C84 38 79 45 80 55 M26 126 L52 127 M75 127 L102 126" fill="none" stroke="#E8B85C" stroke-width="2.1" stroke-dasharray="4 2.6" stroke-linecap="round"/>
    <path d="M46 16 L46 28 M82 16 L82 28" stroke="#254059" stroke-width="4.5" stroke-linecap="round"/>
    <path d="M36 74 L51 70 M35 88 L50 84 M77 72 L92 76 M78 86 L93 90" stroke="#76A3CA" stroke-width="1.4" stroke-linecap="round" opacity="0.56"/>
    <circle cx="64" cy="22" r="4.2" fill="#B57B32"/>
    <circle cx="63.3" cy="21.3" r="2.4" fill="#F2CA74"/>
    <circle cx="44" cy="37" r="2.2" fill="#D9A044"/>
    <circle cx="84" cy="37" r="2.2" fill="#D9A044"/>
  </g>
  <g filter="url(#v6_ij_b)">
    <path d="M31 13 C52 11 75 11 96 13 L96 19 C75 17 52 17 31 19 Z" fill="#16110C"/>
    <path d="M31 15 C28 42 25 92 21 142 L28 143 C32 92 35 43 38 16 Z" fill="#16110C"/>
    <path d="M92 15 C96 42 99 92 105 142 L98 143 C93 92 90 43 86 16 Z" fill="#16110C"/>
    <path d="M60 61 C57 87 54 114 51 142 L45 141 C48 113 51 86 56 60 Z M66 61 C70 87 73 114 77 142 L71 143 C67 114 64 87 61 61 Z" fill="#16110C"/>
    <path d="M22 137 C33 138 43 138 53 137 L53 143 C43 144 33 144 22 143 Z M72 138 C83 138 93 138 104 137 L104 143 C93 144 83 144 72 144 Z" fill="#16110C"/>
  </g>
</svg>`,

  item_cap: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 144 104">
  <defs>
    <filter id="v6_ic_w" x="-14%" y="-14%" width="128%" height="128%">
      <feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves="2" seed="321" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="4.8" xChannelSelector="R" yChannelSelector="G" result="d"/>
      <feGaussianBlur in="d" stdDeviation="1.4"/>
    </filter>
    <filter id="v6_ic_t" x="-6%" y="-6%" width="112%" height="112%">
      <feTurbulence type="fractalNoise" baseFrequency="0.44 0.44" numOctaves="3" seed="323" result="g"/>
      <feDiffuseLighting in="g" surfaceScale="2.2" diffuseConstant="1.18" lighting-color="#FFF5E2" result="l">
        <feDistantLight azimuth="225" elevation="56"/>
      </feDiffuseLighting>
      <feComposite in="l" in2="SourceAlpha" operator="in" result="c"/>
      <feBlend in="SourceGraphic" in2="c" mode="multiply"/>
    </filter>
    <filter id="v6_ic_b" x="-10%" y="-10%" width="120%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency="0.09 0.27" numOctaves="3" seed="325" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="1.8" xChannelSelector="R" yChannelSelector="G" result="r"/>
      <feColorMatrix in="n" type="matrix" values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 2.2 0 0 0 -0.22" result="f"/>
      <feComposite in="r" in2="f" operator="in"/>
    </filter>
  </defs>
  <g filter="url(#v6_ic_w)">
    <path d="M22 68 C22 34 43 16 70 17 C94 18 109 36 109 64 L132 77 C118 89 90 92 58 88 C38 85 25 79 22 68 Z" fill="#DA7552" opacity="0.50"/>
  </g>
  <g filter="url(#v6_ic_t)">
    <path d="M26 66 C27 36 45 20 70 20 C91 21 104 37 104 65 L26 66 Z" fill="#C95E3E"/>
    <path d="M70 20 C91 21 104 37 104 65 L70 66 Z" fill="#A44026"/>
    <path d="M32 50 C38 32 51 24 65 23 L61 64 L29 64 Z" fill="#DF7857" opacity="0.72"/>
    <path d="M44 65 C74 63 106 66 130 77 C116 88 84 91 52 85 C42 83 38 74 44 65 Z" fill="#8A321C"/>
    <path d="M51 69 C78 68 104 70 123 77 M55 75 C80 74 102 76 117 81" stroke="#EAB87A" stroke-width="1.8" stroke-dasharray="4 2.8" fill="none" stroke-linecap="round"/>
    <path d="M66 21 C62 36 60 50 60 65 M76 22 C84 36 88 50 88 65" stroke="#EAB87A" stroke-width="1.8" stroke-dasharray="3.5 2.5" fill="none" stroke-linecap="round"/>
    <circle cx="48" cy="36" r="2.6" fill="#E8BE70"/>
    <circle cx="88" cy="37" r="2.6" fill="#D4A252"/>
  </g>
  <g filter="url(#v6_ic_b)">
    <circle cx="68" cy="15" r="5.8" fill="#16110C"/>
    <path d="M22 67 C22 35 42 15 70 15 C94 16 109 35 109 65 L102 65 C102 39 90 23 70 22 C47 22 29 39 29 67 Z" fill="#16110C"/>
    <path d="M20 65 C48 61 81 61 109 66 L108 72 C80 67 49 67 21 71 Z" fill="#16110C"/>
    <path d="M46 66 C76 63 108 66 134 77 C125 88 94 94 56 88 C44 86 38 80 38 71 L45 71 C46 76 51 80 59 82 C90 86 116 82 125 77 C103 70 76 68 46 71 Z" fill="#16110C"/>
  </g>
  <g transform="translate(119, 14) rotate(5)">
    <rect x="0" y="0" width="12" height="12" rx="1.2" fill="#C93424" opacity="0.90"/>
    <path d="M3 4 L9 4 M6 4 L6 9.5" stroke="#FFF6E6" stroke-width="1.2" fill="none"/>
  </g>
</svg>`,

  item_glasses: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128">
  <defs>
    <filter id="v6_ig_w" x="-14%" y="-14%" width="128%" height="128%">
      <feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves="2" seed="331" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="4.8" xChannelSelector="R" yChannelSelector="G" result="d"/>
      <feGaussianBlur in="d" stdDeviation="1.4"/>
    </filter>
    <filter id="v6_ig_t" x="-10%" y="-10%" width="120%" height="120%">
      <feGaussianBlur in="SourceAlpha" stdDeviation="1.2" result="b"/>
      <feSpecularLighting in="b" surfaceScale="3.2" specularConstant="1.05" specularExponent="22" lighting-color="#FFFDF6" result="s">
        <feDistantLight azimuth="225" elevation="58"/>
      </feSpecularLighting>
      <feComposite in="s" in2="SourceAlpha" operator="in" result="sc"/>
      <feComposite in="SourceGraphic" in2="sc" operator="arithmetic" k1="0" k2="1" k3="0.72" k4="0"/>
    </filter>
    <filter id="v6_ig_b" x="-10%" y="-10%" width="120%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency="0.09 0.27" numOctaves="3" seed="335" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="1.7" xChannelSelector="R" yChannelSelector="G" result="r"/>
      <feColorMatrix in="n" type="matrix" values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 2.2 0 0 0 -0.22" result="f"/>
      <feComposite in="r" in2="f" operator="in"/>
    </filter>
  </defs>
  <g filter="url(#v6_ig_w)">
    <circle cx="37" cy="72" r="25" fill="#89B8B0" opacity="0.46"/>
    <circle cx="91" cy="72" r="25" fill="#89B8B0" opacity="0.46"/>
  </g>
  <g filter="url(#v6_ig_t)">
    <circle cx="37" cy="72" r="21" fill="#C6E2DC"/>
    <circle cx="91" cy="72" r="21" fill="#C6E2DC"/>
    <path d="M22 64 C27 54 38 51 48 55 C38 58 29 65 24 76 Z" fill="#EFF9F6" opacity="0.86"/>
    <path d="M76 64 C81 54 92 51 102 55 C92 58 83 65 78 76 Z" fill="#EFF9F6" opacity="0.86"/>
    <circle cx="37" cy="72" r="22" fill="none" stroke="#C98F3B" stroke-width="5.5"/>
    <circle cx="91" cy="72" r="22" fill="none" stroke="#C98F3B" stroke-width="5.5"/>
  </g>
  <g filter="url(#v6_ig_b)">
    <path d="M37 46 C52 46 63 57 63 72 C63 87 52 98 37 98 C22 98 11 87 11 72 C11 57 22 46 37 46 Z M37 53 C26 53 18 61 18 72 C18 83 26 91 37 91 C48 91 56 83 56 72 C56 61 48 53 37 53 Z" fill="#16110C"/>
    <path d="M91 46 C106 46 117 57 117 72 C117 87 106 98 91 98 C76 98 65 87 65 72 C65 57 76 46 91 46 Z M91 53 C80 53 72 61 72 72 C72 83 80 91 91 91 C102 91 110 83 110 72 C110 61 102 53 91 53 Z" fill="#16110C"/>
    <path d="M58 67 C62 61 66 61 70 67 L68 74 C65 69 63 69 60 74 Z" fill="#16110C"/>
    <path d="M12 63 L28 30 C32 27 38 27 42 31 L39 36 C36 34 33 34 32 37 L18 66 Z" fill="#23170D"/>
    <path d="M116 63 L100 30 C96 27 90 27 86 31 L89 36 C92 34 95 34 96 37 L110 66 Z" fill="#23170D"/>
  </g>
  <path d="M26 64 L35 57 M80 64 L89 57" stroke="#FFFFFF" stroke-width="3.4" stroke-linecap="round" opacity="0.90"/>
</svg>`,

  item_sneakers: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128">
  <defs>
    <filter id="v6_is_w" x="-14%" y="-14%" width="128%" height="128%">
      <feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves="2" seed="341" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="4.8" xChannelSelector="R" yChannelSelector="G" result="d"/>
      <feGaussianBlur in="d" stdDeviation="1.4"/>
    </filter>
    <filter id="v6_is_t" x="-6%" y="-6%" width="112%" height="112%">
      <feTurbulence type="fractalNoise" baseFrequency="0.40 0.40" numOctaves="3" seed="343" result="g"/>
      <feDiffuseLighting in="g" surfaceScale="2.2" diffuseConstant="1.18" lighting-color="#FFF5E2" result="l">
        <feDistantLight azimuth="225" elevation="56"/>
      </feDiffuseLighting>
      <feComposite in="l" in2="SourceAlpha" operator="in" result="c"/>
      <feBlend in="SourceGraphic" in2="c" mode="multiply"/>
    </filter>
    <filter id="v6_is_b" x="-10%" y="-10%" width="120%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency="0.09 0.27" numOctaves="3" seed="345" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="1.8" xChannelSelector="R" yChannelSelector="G" result="r"/>
      <feColorMatrix in="n" type="matrix" values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 2.2 0 0 0 -0.22" result="f"/>
      <feComposite in="r" in2="f" operator="in"/>
    </filter>
  </defs>
  <g filter="url(#v6_is_w)">
    <path d="M14 86 L18 41 C31 44 43 42 52 33 L72 60 C87 63 105 66 115 78 L115 98 L14 98 Z" fill="#DC5D42" opacity="0.50"/>
  </g>
  <g filter="url(#v6_is_t)">
    <path d="M20 44 L51 36 L71 61 L110 76 L112 87 L19 87 Z" fill="#C9462D"/>
    <path d="M20 62 L68 62 L106 78 L110 86 L19 86 Z" fill="#A6341F" opacity="0.65"/>
    <path d="M87 69 C101 70 111 76 113 87 L86 87 Z" fill="#F5E7CE"/>
    <path d="M15 86 L115 86 L115 99 L15 99 Z" fill="#F8EEDC"/>
    <path d="M24 54 C37 54 49 62 58 76 M22 72 L78 72" fill="none" stroke="#F0C778" stroke-width="1.9" stroke-dasharray="3.5 2.5" stroke-linecap="round"/>
    <path d="M58 46 L70 43 M65 55 L77 52 M73 63 L85 60" stroke="#FFF7E8" stroke-width="4.2" stroke-linecap="round"/>
    <path d="M18 93 L112 93" stroke="#B83B24" stroke-width="2.0" opacity="0.72"/>
  </g>
  <g filter="url(#v6_is_b)">
    <path d="M14 88 L18 39 L26 40 C34 44 43 42 50 31 L56 32 L73 57 C90 60 107 65 116 79 L117 101 L13 101 Z M24 47 L21 84 L109 84 C105 71 89 67 69 64 L52 40 C44 48 34 50 24 47 Z M20 90 L20 95 L110 95 L110 90 Z" fill="#16110C"/>
  </g>
</svg>`,

  item_trench: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 148">
  <defs>
    <filter id="v6_it_w" x="-14%" y="-14%" width="128%" height="128%">
      <feTurbulence type="fractalNoise" baseFrequency="0.048" numOctaves="2" seed="351" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="5.0" xChannelSelector="R" yChannelSelector="G" result="d"/>
      <feGaussianBlur in="d" stdDeviation="1.4"/>
    </filter>
    <filter id="v6_it_t" x="-6%" y="-6%" width="112%" height="112%">
      <feTurbulence type="fractalNoise" baseFrequency="0.42 0.36" numOctaves="3" seed="353" result="g"/>
      <feDiffuseLighting in="g" surfaceScale="2.2" diffuseConstant="1.18" lighting-color="#FFF5E2" result="l">
        <feDistantLight azimuth="225" elevation="56"/>
      </feDiffuseLighting>
      <feComposite in="l" in2="SourceAlpha" operator="in" result="c"/>
      <feBlend in="SourceGraphic" in2="c" mode="multiply"/>
    </filter>
    <filter id="v6_it_b" x="-10%" y="-10%" width="120%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency="0.09 0.27" numOctaves="3" seed="355" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="1.8" xChannelSelector="R" yChannelSelector="G" result="r"/>
      <feColorMatrix in="n" type="matrix" values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 2.2 0 0 0 -0.22" result="f"/>
      <feComposite in="r" in2="f" operator="in"/>
    </filter>
  </defs>
  <g filter="url(#v6_it_w)">
    <path d="M43 15 L85 15 L109 34 L118 96 L98 100 L91 64 L97 134 L31 134 L37 64 L30 100 L10 96 L19 34 Z" fill="#D9AC6F" opacity="0.50"/>
  </g>
  <g filter="url(#v6_it_t)">
    <path d="M46 17 L82 17 L104 36 L113 92 L98 96 L89 60 L94 130 L34 130 L39 60 L30 96 L15 92 L24 36 Z" fill="#C9985A"/>
    <path d="M64 18 L82 18 L104 36 L112 91 L98 95 L89 60 L94 129 L64 129 Z" fill="#AA783E"/>
    <path d="M46 18 L64 56 L41 49 Z" fill="#E3BC7E"/>
    <path d="M82 18 L64 56 L87 49 Z" fill="#BE8A4C"/>
    <path d="M35 70 L93 70 L93 80 L35 80 Z" fill="#7D4C20"/>
    <path d="M18 82 L31 85 M97 85 L110 82" stroke="#7D4C20" stroke-width="5" stroke-linecap="round"/>
    <path d="M38 122 L90 122" stroke="#F0D298" stroke-width="1.8" stroke-dasharray="4 3" stroke-linecap="round"/>
  </g>
  <g filter="url(#v6_it_b)">
    <path d="M43 13 L85 13 L109 32 L118 96 L110 98 L102 38 L82 20 L46 20 L26 38 L18 98 L10 96 L19 32 Z" fill="#16110C"/>
    <path d="M39 58 L32 99 L25 97 L32 56 Z M89 58 L96 99 L103 97 L96 56 Z" fill="#16110C"/>
    <path d="M35 61 L29 133 L36 134 L41 62 Z M93 61 L99 133 L92 134 L87 62 Z" fill="#16110C"/>
    <path d="M30 128 C52 126 76 126 98 128 L97 135 C76 133 52 133 31 135 Z" fill="#16110C"/>
    <path d="M45 18 L64 53 L83 18 L88 22 L64 63 L40 22 Z" fill="#16110C"/>
    <path d="M61 56 L67 56 L67 130 L61 130 Z" fill="#16110C"/>
    <rect x="56" y="68" width="16" height="14" rx="1.5" fill="#E8BE68" stroke="#16110C" stroke-width="2.6"/>
    <circle cx="52" cy="54" r="3.4" fill="#16110C"/>
    <circle cx="76" cy="54" r="3.4" fill="#16110C"/>
    <circle cx="52" cy="94" r="3.4" fill="#16110C"/>
    <circle cx="76" cy="94" r="3.4" fill="#16110C"/>
    <circle cx="52" cy="112" r="3.4" fill="#16110C"/>
    <circle cx="76" cy="112" r="3.4" fill="#16110C"/>
  </g>
  <g transform="translate(103, 120) rotate(5)">
    <rect x="0" y="0" width="12" height="13" rx="1.2" fill="#C93424" opacity="0.90"/>
    <path d="M3 4 L9 4 M6 4 L6 9.5" stroke="#FFF6E6" stroke-width="1.2" fill="none"/>
  </g>
</svg>`,

  item_scarf: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128">
  <defs>
    <filter id="v6_isc_w" x="-14%" y="-14%" width="128%" height="128%">
      <feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves="2" seed="361" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="4.8" xChannelSelector="R" yChannelSelector="G" result="d"/>
      <feGaussianBlur in="d" stdDeviation="1.4"/>
    </filter>
    <filter id="v6_isc_t" x="-6%" y="-6%" width="112%" height="112%">
      <feTurbulence type="fractalNoise" baseFrequency="0.50 0.28" numOctaves="3" seed="363" result="g"/>
      <feDiffuseLighting in="g" surfaceScale="2.6" diffuseConstant="1.18" lighting-color="#FFF5E2" result="l">
        <feDistantLight azimuth="225" elevation="56"/>
      </feDiffuseLighting>
      <feComposite in="l" in2="SourceAlpha" operator="in" result="c"/>
      <feBlend in="SourceGraphic" in2="c" mode="multiply"/>
    </filter>
    <filter id="v6_isc_b" x="-10%" y="-10%" width="120%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency="0.09 0.27" numOctaves="3" seed="365" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="1.8" xChannelSelector="R" yChannelSelector="G" result="r"/>
      <feColorMatrix in="n" type="matrix" values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 2.2 0 0 0 -0.22" result="f"/>
      <feComposite in="r" in2="f" operator="in"/>
    </filter>
  </defs>
  <g filter="url(#v6_isc_w)">
    <path d="M26 24 C44 13 84 13 98 28 C106 38 102 56 88 64 L92 114 L60 114 L56 66 C34 66 20 52 26 24 Z" fill="#D95036" opacity="0.52"/>
  </g>
  <g filter="url(#v6_isc_t)">
    <path d="M61 58 L90 58 L93 106 L59 106 Z" fill="#B53220"/>
    <path d="M60 88 L92 88 L92 96 L60 96 Z" fill="#F2D7A0"/>
    <path d="M29 28 C44 16 84 16 96 29 C103 38 100 55 86 62 C68 68 42 68 29 58 C21 51 21 36 29 28 Z" fill="#CE422C"/>
    <path d="M35 39 C52 34 74 34 90 40" stroke="#F2D7A0" stroke-width="5.5" fill="none" stroke-linecap="round"/>
    <path d="M38 48 C54 44 74 44 88 49" stroke="#8C2214" stroke-width="3.0" fill="none" stroke-linecap="round" opacity="0.65"/>
    <path d="M66 64 L66 84 M75 64 L75 84 M84 64 L84 84" stroke="#8C2214" stroke-width="2.2" stroke-dasharray="4 3" stroke-linecap="round" opacity="0.62"/>
  </g>
  <g filter="url(#v6_isc_b)">
    <path d="M27 26 C43 13 85 13 98 28 C107 39 102 58 87 65 C68 71 40 71 27 60 C18 52 18 35 27 26 Z M32 32 C26 38 26 49 32 54 C43 63 67 63 83 58 C95 53 98 40 92 33 C82 21 45 21 32 32 Z" fill="#16110C"/>
    <path d="M57 63 L63 63 L63 108 L57 108 Z M87 60 L93 60 L95 108 L89 108 Z M57 103 L95 103 L95 109 L57 109 Z" fill="#16110C"/>
    <path d="M62 108 L60 122 L65 122 L67 108 Z M71 108 L70 123 L75 123 L76 108 Z M80 108 L80 123 L85 123 L85 108 Z M89 108 L90 122 L95 122 L94 108 Z" fill="#8C1E14"/>
  </g>
</svg>`,

  item_hair: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 144 108">
  <defs>
    <filter id="v6_ihr_w" x="-14%" y="-14%" width="128%" height="128%">
      <feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves="2" seed="371" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="4.8" xChannelSelector="R" yChannelSelector="G" result="d"/>
      <feGaussianBlur in="d" stdDeviation="1.4"/>
    </filter>
    <filter id="v6_ihr_t" x="-6%" y="-6%" width="112%" height="112%">
      <feTurbulence type="fractalNoise" baseFrequency="0.16 0.34" numOctaves="3" seed="373" result="g"/>
      <feDiffuseLighting in="g" surfaceScale="2.4" diffuseConstant="1.18" lighting-color="#FFF2DC" result="l">
        <feDistantLight azimuth="220" elevation="54"/>
      </feDiffuseLighting>
      <feComposite in="l" in2="SourceAlpha" operator="in" result="c"/>
      <feBlend in="SourceGraphic" in2="c" mode="multiply"/>
    </filter>
    <filter id="v6_ihr_b" x="-10%" y="-10%" width="120%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency="0.08 0.30" numOctaves="3" seed="375" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="1.8" xChannelSelector="R" yChannelSelector="G" result="r"/>
      <feColorMatrix in="n" type="matrix" values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 2.2 0 0 0 -0.22" result="f"/>
      <feComposite in="r" in2="f" operator="in"/>
    </filter>
  </defs>
  <g filter="url(#v6_ihr_w)">
    <path d="M22 92 C14 72 18 39 32 22 C46 7 74 5 94 14 C112 22 117 41 110 60 C105 72 95 79 86 82 C92 69 92 52 83 43 C74 34 60 38 54 50 C49 62 51 80 41 93 Z" fill="#4B423A" opacity="0.46"/>
    <path d="M84 51 L128 70 C131 74 131 79 127 84 L114 103 L72 84 L81 57 Z" fill="#D9A354" opacity="0.54"/>
  </g>
  <g filter="url(#v6_ihr_t)">
    <path d="M26 93 C16 76 19 46 31 28 C44 10 70 7 91 14 C109 20 116 37 110 56 C106 68 98 76 89 81 L85 72 C92 64 93 52 87 43 C80 34 66 36 59 46 C52 57 54 73 48 86 C43 96 34 100 26 93 Z" fill="#3B2E25"/>
    <path d="M35 80 C30 62 34 40 46 27 C57 15 74 13 89 19 L86 25 C73 20 59 22 50 33 C40 45 37 63 40 79 Z" fill="#634E3F"/>
    <path d="M86 52 L126 70 C129 72 129 77 126 82 L114 102 L108 99 L116 84 L112 82 L104 98 L98 95 L106 80 L102 78 L94 94 L88 91 L96 76 L92 74 L84 90 L78 87 L86 72 L82 70 L74 84 L70 81 L81 57 Z" fill="#C99245"/>
    <path d="M86 52 L125 70 C127 72 127 76 124 80 L82 61 Z" fill="#E8BD73"/>
    <path d="M83 60 L122 78 L119 83 L80 65 Z" fill="#C4734E"/>
    <path d="M87 54 L124 71" stroke="#FFF4D8" stroke-width="1.8" stroke-linecap="round" opacity="0.78"/>
  </g>
  <g filter="url(#v6_ihr_b)">
    <path d="M25 96 C14 79 17 48 29 27 C42 8 68 5 91 12 C110 18 118 35 113 56 C109 68 100 77 90 82 L86 76 C94 69 99 60 100 49 C100 36 92 25 80 21 C64 16 48 23 39 38 C30 55 28 76 35 91 Z" fill="#15110D"/>
    <path d="M40 96 C48 85 49 71 50 58 C51 43 57 33 69 30 C80 28 89 34 92 44 C95 53 92 63 87 72 L82 68 C86 61 87 52 84 45 C81 38 73 36 67 39 C59 43 57 52 56 64 C55 77 53 90 44 100 Z" fill="#17120D"/>
    <path d="M84 50 L128 69 C132 73 131 78 127 84 L121 80 C123 77 124 75 122 73 L87 58 L82 67 L77 64 Z" fill="#23180F"/>
    <path d="M82 69 L73 85 L77 87 L86 71 Z M92 73 L83 89 L87 91 L96 75 Z M102 78 L93 94 L97 96 L106 80 Z M112 82 L103 98 L107 100 L116 84 Z" fill="#23180F"/>
  </g>
</svg>`,

  ink_dots: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 36">
  <defs>
    <filter id="v6_id_b" x="-14%" y="-14%" width="128%" height="128%">
      <feTurbulence type="fractalNoise" baseFrequency="0.18" numOctaves="2" seed="381" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="1.6" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
  </defs>
  <g filter="url(#v6_id_b)" fill="#241B14">
    <ellipse cx="14" cy="19" rx="4.4" ry="3.8" opacity="0.82"/>
    <circle cx="27" cy="12" r="2.6" opacity="0.72"/>
    <ellipse cx="38" cy="23" rx="3.4" ry="2.8" opacity="0.78"/>
    <circle cx="51" cy="15" r="2.0" opacity="0.64"/>
    <circle cx="22" cy="27" r="1.7" opacity="0.58"/>
    <circle cx="46" cy="28" r="1.4" opacity="0.52"/>
  </g>
</svg>`,

  ink_swash: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 18" preserveAspectRatio="none">
  <defs>
    <filter id="v6_isw_b" x="-4%" y="-20%" width="108%" height="140%">
      <feTurbulence type="fractalNoise" baseFrequency="0.06 0.34" numOctaves="3" seed="385" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="1.9" xChannelSelector="R" yChannelSelector="G" result="r"/>
      <feColorMatrix in="n" type="matrix" values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 2.4 0 0 0 -0.28" result="f"/>
      <feComposite in="r" in2="f" operator="in"/>
    </filter>
  </defs>
  <g filter="url(#v6_isw_b)">
    <path d="M4 9 C42 4 118 5 196 9 C244 11 286 10 316 7 C286 13 238 14 188 12 C116 9 48 12 4 13 Z" fill="#2B2118" opacity="0.86"/>
    <path d="M26 7 C92 6 168 8 242 10" stroke="#1E1610" stroke-width="1.6" fill="none" stroke-linecap="round" opacity="0.72"/>
  </g>
</svg>`,

  ink_dry: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 18" preserveAspectRatio="none">
  <defs>
    <filter id="v6_idr_b" x="-5%" y="-20%" width="110%" height="140%">
      <feTurbulence type="fractalNoise" baseFrequency="0.08 0.42" numOctaves="3" seed="389" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="2.1" xChannelSelector="R" yChannelSelector="G" result="r"/>
      <feColorMatrix in="n" type="matrix" values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 2.9 0 0 0 -0.52" result="f"/>
      <feComposite in="r" in2="f" operator="in"/>
    </filter>
  </defs>
  <g filter="url(#v6_idr_b)" fill="#2A2017">
    <path d="M4 6 C38 3 94 4 148 7 C162 8 172 7 176 6 C164 11 138 11 104 10 C64 8 28 10 4 11 Z" opacity="0.84"/>
    <path d="M18 12 C56 10 108 11 160 13 C130 15 74 14 18 14 Z" opacity="0.62"/>
  </g>
</svg>`,

  ink_seal: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48">
  <defs>
    <filter id="v6_isl_t" x="-8%" y="-8%" width="116%" height="116%">
      <feTurbulence type="fractalNoise" baseFrequency="0.34" numOctaves="3" seed="395" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="1.3" xChannelSelector="R" yChannelSelector="G" result="r"/>
      <feColorMatrix in="n" type="matrix" values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 2.2 0 0 0 -0.18" result="m"/>
      <feComposite in="r" in2="m" operator="in"/>
    </filter>
  </defs>
  <g filter="url(#v6_isl_t)">
    <rect x="3" y="3" width="42" height="42" rx="3.2" fill="#BA2B1D"/>
    <rect x="6.5" y="6.5" width="35" height="35" rx="1.6" fill="none" stroke="#FFF4E0" stroke-width="2.1"/>
    <!-- 篆意「河」（左）与「沙」（右） -->
    <g stroke="#FFF4E0" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" fill="none">
      <!-- 右：沙 -->
      <path d="M27 12 L29 15 M26 20 L29 22 M27 33 L29 28"/>
      <path d="M35 12 L35 28 M32 17 L32 23 M38 17 L38 23 M38 25 C37 31 33 34 29 36"/>
      <!-- 左：河 -->
      <path d="M11 12 L13 15 M10 20 L13 22 M11 33 L13 28"/>
      <path d="M15 13 L23 13 M21 13 L21 35 L19 35 M15 20 L19 20 L19 27 L15 27 Z"/>
    </g>
  </g>
</svg>`
});
