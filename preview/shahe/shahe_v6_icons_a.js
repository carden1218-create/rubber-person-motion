window.SHAHE_ICONS = Object.assign(window.SHAHE_ICONS || {}, {
  tab_body: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128">
  <defs>
    <filter id="v6_tb_w" x="-14%" y="-14%" width="128%" height="128%">
      <feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves="2" seed="12" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="5.0" xChannelSelector="R" yChannelSelector="G" result="d"/>
      <feGaussianBlur in="d" stdDeviation="1.4"/>
    </filter>
    <filter id="v6_tb_t" x="-6%" y="-6%" width="112%" height="112%">
      <feTurbulence type="fractalNoise" baseFrequency="0.11 0.34" numOctaves="3" seed="14" result="g"/>
      <feDiffuseLighting in="g" surfaceScale="2.2" diffuseConstant="1.18" lighting-color="#FFF5E2" result="l">
        <feDistantLight azimuth="225" elevation="56"/>
      </feDiffuseLighting>
      <feComposite in="l" in2="SourceAlpha" operator="in" result="c"/>
      <feBlend in="SourceGraphic" in2="c" mode="multiply"/>
    </filter>
    <filter id="v6_tb_b" x="-10%" y="-10%" width="120%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency="0.09 0.28" numOctaves="3" seed="24" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="1.7" xChannelSelector="R" yChannelSelector="G" result="r"/>
      <feColorMatrix in="n" type="matrix" values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 2.2 0 0 0 -0.22" result="f"/>
      <feComposite in="r" in2="f" operator="in"/>
    </filter>
  </defs>
  <path d="M12 28 C26 26 38 29 48 27 M82 22 C96 20 108 23 116 21" stroke="#A6865B" stroke-width="1.0" opacity="0.28" fill="none" stroke-linecap="round"/>
  <g filter="url(#v6_tb_w)">
    <path d="M44 15 C55 8 73 9 82 17 C88 26 86 41 79 49 L104 59 C114 72 117 91 117 105 L97 108 L89 81 L86 117 L40 118 L38 82 L28 108 L11 103 C14 85 20 67 29 57 L49 49 C43 40 40 24 44 15 Z" fill="#F295A8" opacity="0.52"/>
  </g>
  <g filter="url(#v6_tb_t)">
    <path d="M50 13 L64 10 L64 47 L52 47 L46 40 L45 24 Z" fill="#F28FA2"/>
    <path d="M64 10 L78 13 L83 24 L82 40 L76 47 L64 47 Z" fill="#D25D76"/>
    <path d="M52 47 L64 47 L64 88 L41 88 L35 58 Z" fill="#EC8095"/>
    <path d="M64 47 L76 47 L93 58 L87 88 L64 88 Z" fill="#C24C66"/>
    <path d="M41 88 L64 88 L64 114 L42 114 Z" fill="#DF6C83"/>
    <path d="M64 88 L87 88 L86 114 L64 114 Z" fill="#AE3D56"/>
    <path d="M35 58 L44 68 L39 79 L29 104 L16 101 L21 77 Z" fill="#E8798E"/>
    <path d="M93 58 L107 77 L112 101 L99 104 L89 79 L84 68 Z" fill="#B8435C"/>
    <path d="M50 13 L64 10 L78 13 L75 17 L64 14 L53 17 Z M35 58 L52 47 L53 51 L38 60 Z" fill="#FCD4DC" opacity="0.72"/>
  </g>
  <ellipse cx="55.5" cy="30" rx="6.0" ry="7.2" fill="#FFFDF6"/>
  <ellipse cx="72.5" cy="30" rx="5.9" ry="7.1" fill="#FFFDF6"/>
  <circle cx="56" cy="30.2" r="3.4" fill="#324B86"/>
  <circle cx="72" cy="30.2" r="3.4" fill="#324B86"/>
  <g filter="url(#v6_tb_b)">
    <path d="M47 13 C55 7 73 7 81 14 C86 21 86 36 81 46 L76 51 L71 48 C76 41 79 31 77 22 C72 15 56 14 50 20 C46 27 46 37 52 45 L48 48 C42 38 41 22 47 13 Z" fill="#16110C"/>
    <path d="M49 46 C40 49 32 53 27 59 C20 70 15 86 12 103 L20 104 C22 88 27 72 33 63 C38 57 45 54 53 51 Z" fill="#16110C"/>
    <path d="M76 46 C85 49 94 53 100 60 C107 71 112 87 115 104 L107 105 C104 89 99 74 93 64 C88 58 81 54 73 51 Z" fill="#16110C"/>
    <path d="M38 75 C35 86 31 96 27 106 L20 104 C25 94 29 84 33 73 Z M90 75 C93 86 96 96 101 106 L108 104 C103 94 99 83 94 72 Z" fill="#16110C"/>
    <path d="M38 69 C39 85 39 101 39 116 L46 116 C46 101 46 85 44 69 Z M89 69 C88 85 88 101 87 116 L80 116 C81 101 81 85 83 69 Z" fill="#16110C"/>
    <path d="M38 111 C54 109 73 109 88 111 L87 118 C73 116 54 116 39 118 Z" fill="#16110C"/>
  </g>
  <g transform="translate(103, 12) rotate(5)">
    <rect x="0" y="0" width="13" height="14" rx="1.3" fill="#C93424" opacity="0.92"/>
    <path d="M3 3.5 L10 3.5 M6.5 3.5 L6.5 10.5 M3.5 7 L9.5 7 M3 10.5 L10 10.5" stroke="#FFF6E6" stroke-width="1.3" fill="none"/>
  </g>
</svg>`,

  tab_eyes: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128">
  <defs>
    <filter id="v6_te_w" x="-14%" y="-14%" width="128%" height="128%">
      <feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves="2" seed="21" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="4.8" xChannelSelector="R" yChannelSelector="G" result="d"/>
      <feGaussianBlur in="d" stdDeviation="1.4"/>
    </filter>
    <filter id="v6_te_t" x="-10%" y="-10%" width="120%" height="120%">
      <feGaussianBlur in="SourceAlpha" stdDeviation="1.3" result="b"/>
      <feSpecularLighting in="b" surfaceScale="3.2" specularConstant="1.0" specularExponent="22" lighting-color="#FFFDF6" result="s">
        <feDistantLight azimuth="225" elevation="58"/>
      </feSpecularLighting>
      <feComposite in="s" in2="SourceAlpha" operator="in" result="sc"/>
      <feComposite in="SourceGraphic" in2="sc" operator="arithmetic" k1="0" k2="1" k3="0.72" k4="0"/>
    </filter>
    <filter id="v6_te_b" x="-10%" y="-10%" width="120%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency="0.09 0.25" numOctaves="3" seed="33" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="1.8" xChannelSelector="R" yChannelSelector="G" result="r"/>
      <feColorMatrix in="n" type="matrix" values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 2.2 0 0 0 -0.22" result="f"/>
      <feComposite in="r" in2="f" operator="in"/>
    </filter>
  </defs>
  <path d="M10 24 C24 22 36 25 48 23 M78 106 C92 104 104 107 116 105" stroke="#A6865B" stroke-width="1.0" opacity="0.26" fill="none" stroke-linecap="round"/>
  <g filter="url(#v6_te_w)">
    <path d="M10 67 C25 40 50 30 78 34 C99 38 112 52 120 68 C106 91 83 103 57 101 C34 99 18 86 10 67 Z" fill="#D4A676" opacity="0.40"/>
  </g>
  <g filter="url(#v6_te_t)">
    <path d="M13 68 C27 43 50 35 76 38 C95 41 108 54 116 68 C104 89 83 99 58 98 C37 97 21 85 13 68 Z" fill="#FCF5E6"/>
    <path d="M16 68 C30 49 52 43 76 45 C92 47 104 56 112 67 C102 58 88 51 70 50 C48 49 29 55 16 68 Z" fill="#DFC9A8" opacity="0.65"/>
    <circle cx="65" cy="67" r="23" fill="#3C659A"/>
    <circle cx="65" cy="67" r="17" fill="#25416E"/>
    <circle cx="65" cy="67" r="10.5" fill="#131820"/>
  </g>
  <circle cx="57.5" cy="59" r="5.2" fill="#FFFFFF"/>
  <circle cx="72.5" cy="74" r="2.5" fill="#FFFDF6" opacity="0.88"/>
  <g filter="url(#v6_te_b)">
    <path d="M15 39 C36 21 72 17 109 32 L106 39 C74 26 40 30 19 45 Z" fill="#17120D"/>
    <path d="M8 68 C22 40 48 30 76 34 C97 37 111 50 121 67 L113 71 C104 57 92 46 74 43 C51 40 29 48 16 71 Z" fill="#15100B"/>
    <path d="M12 69 C26 88 46 97 70 96 C91 95 106 84 117 67 L120 71 C109 91 92 103 69 104 C44 105 22 94 9 72 Z" fill="#17120D"/>
    <path d="M65 43 C78 43 89 54 89 67 C89 80 78 91 65 91 C52 91 41 80 41 67 C41 54 52 43 65 43 Z M65 49 C55 49 47 57 47 67 C47 77 55 85 65 85 C75 85 83 77 83 67 C83 57 75 49 65 49 Z" fill="#15100B"/>
    <path d="M98 44 L112 34 L115 39 L101 49 Z M107 53 L121 46 L122 51 L109 58 Z" fill="#16110C"/>
  </g>
</svg>`,

  tab_hair: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128">
  <defs>
    <filter id="v6_thr_w" x="-14%" y="-14%" width="128%" height="128%">
      <feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves="2" seed="42" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="4.8" xChannelSelector="R" yChannelSelector="G" result="d"/>
      <feGaussianBlur in="d" stdDeviation="1.4"/>
    </filter>
    <filter id="v6_thr_t" x="-6%" y="-6%" width="112%" height="112%">
      <feTurbulence type="fractalNoise" baseFrequency="0.16 0.34" numOctaves="3" seed="26" result="g"/>
      <feDiffuseLighting in="g" surfaceScale="2.4" diffuseConstant="1.18" lighting-color="#FFF2DC" result="l">
        <feDistantLight azimuth="220" elevation="54"/>
      </feDiffuseLighting>
      <feComposite in="l" in2="SourceAlpha" operator="in" result="c"/>
      <feBlend in="SourceGraphic" in2="c" mode="multiply"/>
    </filter>
    <filter id="v6_thr_b" x="-10%" y="-10%" width="120%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency="0.08 0.30" numOctaves="3" seed="51" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="1.8" xChannelSelector="R" yChannelSelector="G" result="r"/>
      <feColorMatrix in="n" type="matrix" values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 2.2 0 0 0 -0.22" result="f"/>
      <feComposite in="r" in2="f" operator="in"/>
    </filter>
  </defs>
  <path d="M12 22 C24 20 35 23 46 21 M84 24 C96 22 108 25 117 23" stroke="#A6865B" stroke-width="1.0" opacity="0.26" fill="none" stroke-linecap="round"/>
  <g filter="url(#v6_thr_w)">
    <path d="M20 109 C10 89 13 54 25 33 C37 14 63 9 84 17 C102 24 109 43 102 63 C97 77 87 86 77 89 C84 75 85 57 76 47 C67 38 54 42 49 55 C44 68 47 89 37 105 Z" fill="#4B423A" opacity="0.46"/>
    <path d="M72 60 L114 79 C117 83 117 88 113 93 L100 114 L59 94 L69 66 Z" fill="#D9A354" opacity="0.54"/>
  </g>
  <g filter="url(#v6_thr_t)">
    <path d="M22 109 C11 92 13 61 23 39 C34 17 57 10 78 15 C98 20 107 38 102 59 C99 72 90 80 80 86 L76 77 C83 68 85 56 79 47 C72 38 59 40 52 50 C45 61 48 79 43 94 C39 107 30 115 22 109 Z" fill="#3B2E25"/>
    <path d="M29 94 C24 75 27 50 38 35 C49 21 66 18 81 24 L78 30 C65 25 51 28 42 40 C32 53 30 74 34 93 Z" fill="#634E3F"/>
    <path d="M74 61 L113 79 C116 81 116 86 113 91 L101 113 L95 110 L103 94 L99 92 L91 109 L85 106 L93 90 L89 88 L81 105 L75 102 L83 86 L79 84 L71 101 L65 98 L73 82 L69 80 L61 95 L57 92 L69 66 Z" fill="#C99245"/>
    <path d="M74 61 L112 79 C114 81 114 85 111 89 L70 70 Z" fill="#E8BD73"/>
    <path d="M71 69 L109 87 L106 92 L68 74 Z" fill="#C4734E"/>
    <path d="M75 63 L111 80" stroke="#FFF4D8" stroke-width="1.8" stroke-linecap="round" opacity="0.78"/>
  </g>
  <g filter="url(#v6_thr_b)">
    <path d="M21 112 C10 95 12 62 23 39 C34 17 57 10 80 15 C99 20 108 37 104 59 C100 72 92 81 82 86 L78 80 C86 73 91 63 92 52 C92 38 84 27 72 24 C56 20 40 28 32 45 C23 63 22 87 30 105 Z" fill="#15110D"/>
    <path d="M35 111 C43 99 44 83 44 69 C44 52 50 40 62 36 C73 33 82 39 85 50 C88 59 85 69 80 78 L75 74 C79 66 80 57 77 50 C74 43 66 41 60 44 C52 49 50 59 50 72 C50 86 48 101 39 114 Z" fill="#17120D"/>
    <path d="M72 59 L115 78 C119 82 118 87 114 93 L108 89 C110 86 111 84 109 82 L75 67 L70 76 L65 73 Z" fill="#23180F"/>
    <path d="M70 78 L61 95 L65 97 L74 80 Z M80 82 L71 99 L75 101 L84 84 Z M90 87 L81 104 L85 106 L94 89 Z M100 91 L91 108 L95 110 L104 93 Z" fill="#23180F"/>
  </g>
  <g transform="translate(12, 13) rotate(-5)">
    <rect x="0" y="0" width="13" height="13" rx="1.3" fill="#C93424" opacity="0.92"/>
    <path d="M3 4.5 L10 4.5 M3 8.5 L10 8.5 M5 2.5 L5 10.5 M8 2.5 L8 10.5" stroke="#FFF6E6" stroke-width="1.2" fill="none"/>
  </g>
</svg>`,

  tab_hat: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128">
  <defs>
    <filter id="v6_tht_w" x="-14%" y="-14%" width="128%" height="128%">
      <feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves="2" seed="58" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="4.8" xChannelSelector="R" yChannelSelector="G" result="d"/>
      <feGaussianBlur in="d" stdDeviation="1.4"/>
    </filter>
    <filter id="v6_tht_t" x="-6%" y="-6%" width="112%" height="112%">
      <feTurbulence type="fractalNoise" baseFrequency="0.44 0.44" numOctaves="3" seed="61" result="g"/>
      <feDiffuseLighting in="g" surfaceScale="2.2" diffuseConstant="1.18" lighting-color="#FFF5E2" result="l">
        <feDistantLight azimuth="225" elevation="56"/>
      </feDiffuseLighting>
      <feComposite in="l" in2="SourceAlpha" operator="in" result="c"/>
      <feBlend in="SourceGraphic" in2="c" mode="multiply"/>
    </filter>
    <filter id="v6_tht_b" x="-10%" y="-10%" width="120%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency="0.09 0.26" numOctaves="3" seed="65" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="1.8" xChannelSelector="R" yChannelSelector="G" result="r"/>
      <feColorMatrix in="n" type="matrix" values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 2.2 0 0 0 -0.22" result="f"/>
      <feComposite in="r" in2="f" operator="in"/>
    </filter>
  </defs>
  <path d="M12 28 C25 26 36 29 46 27 M82 108 C94 106 106 109 116 107" stroke="#A6865B" stroke-width="1.0" opacity="0.26" fill="none" stroke-linecap="round"/>
  <g filter="url(#v6_tht_w)">
    <path d="M20 77 C20 43 40 23 66 24 C90 25 104 43 104 73 L120 87 C107 98 81 100 54 97 C36 95 23 88 20 77 Z" fill="#DA7552" opacity="0.50"/>
  </g>
  <g filter="url(#v6_tht_t)">
    <path d="M24 75 C25 46 42 28 66 28 C87 29 99 46 99 74 L24 75 Z" fill="#C95E3E"/>
    <path d="M66 28 C87 29 99 46 99 74 L66 75 Z" fill="#A64328"/>
    <path d="M29 58 C35 40 48 32 62 31 L58 72 L26 73 Z" fill="#DE7655" opacity="0.72"/>
    <path d="M40 74 C67 72 95 75 117 86 C104 96 76 98 48 93 C39 91 35 82 40 74 Z" fill="#8A321C"/>
    <path d="M45 77 C70 76 93 78 111 85" stroke="#EAB87A" stroke-width="2.0" stroke-dasharray="4 3" fill="none" stroke-linecap="round"/>
    <path d="M62 29 C58 44 56 59 56 74 M72 30 C80 44 84 59 84 74" stroke="#EAB87A" stroke-width="1.8" stroke-dasharray="3.5 2.5" fill="none" stroke-linecap="round"/>
  </g>
  <g filter="url(#v6_tht_b)">
    <circle cx="64" cy="23" r="6.2" fill="#17120D"/>
    <path d="M20 76 C20 44 39 23 66 23 C90 24 104 43 104 74 L97 74 C97 47 85 31 66 30 C44 30 27 48 27 76 Z" fill="#16110C"/>
    <path d="M18 74 C44 70 76 70 104 75 L103 82 C75 77 45 77 19 81 Z" fill="#16110C"/>
    <path d="M42 75 C69 72 97 75 121 86 C113 96 86 102 52 96 C41 94 35 88 35 80 L42 80 C43 85 48 88 55 90 C82 94 104 90 112 85 C92 78 68 77 42 80 Z" fill="#15100B"/>
  </g>
</svg>`,

  tab_glasses: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128">
  <defs>
    <filter id="v6_tgl_w" x="-14%" y="-14%" width="128%" height="128%">
      <feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves="2" seed="72" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="4.8" xChannelSelector="R" yChannelSelector="G" result="d"/>
      <feGaussianBlur in="d" stdDeviation="1.4"/>
    </filter>
    <filter id="v6_tgl_t" x="-10%" y="-10%" width="120%" height="120%">
      <feGaussianBlur in="SourceAlpha" stdDeviation="1.2" result="b"/>
      <feSpecularLighting in="b" surfaceScale="3.2" specularConstant="1.05" specularExponent="22" lighting-color="#FFFDF6" result="s">
        <feDistantLight azimuth="225" elevation="58"/>
      </feSpecularLighting>
      <feComposite in="s" in2="SourceAlpha" operator="in" result="sc"/>
      <feComposite in="SourceGraphic" in2="sc" operator="arithmetic" k1="0" k2="1" k3="0.72" k4="0"/>
    </filter>
    <filter id="v6_tgl_b" x="-10%" y="-10%" width="120%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency="0.09 0.27" numOctaves="3" seed="81" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="1.7" xChannelSelector="R" yChannelSelector="G" result="r"/>
      <feColorMatrix in="n" type="matrix" values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 2.2 0 0 0 -0.22" result="f"/>
      <feComposite in="r" in2="f" operator="in"/>
    </filter>
  </defs>
  <path d="M12 24 C26 22 38 25 48 23 M80 106 C94 104 106 107 116 105" stroke="#A6865B" stroke-width="1.0" opacity="0.26" fill="none" stroke-linecap="round"/>
  <g filter="url(#v6_tgl_w)">
    <circle cx="37" cy="70" r="26" fill="#89B8B0" opacity="0.44"/>
    <circle cx="91" cy="70" r="26" fill="#89B8B0" opacity="0.44"/>
  </g>
  <g filter="url(#v6_tgl_t)">
    <circle cx="37" cy="70" r="21" fill="#C4E0DA"/>
    <circle cx="91" cy="70" r="21" fill="#C4E0DA"/>
    <path d="M22 62 C27 52 38 49 48 53 C38 56 29 63 24 74 Z" fill="#EDF8F5" opacity="0.85"/>
    <path d="M76 62 C81 52 92 49 102 53 C92 56 83 63 78 74 Z" fill="#EDF8F5" opacity="0.85"/>
    <circle cx="37" cy="70" r="22" fill="none" stroke="#C98F3B" stroke-width="5.5"/>
    <circle cx="91" cy="70" r="22" fill="none" stroke="#C98F3B" stroke-width="5.5"/>
  </g>
  <g filter="url(#v6_tgl_b)">
    <path d="M37 44 C52 44 63 55 63 70 C63 85 52 96 37 96 C22 96 11 85 11 70 C11 55 22 44 37 44 Z M37 51 C26 51 18 59 18 70 C18 81 26 89 37 89 C48 89 56 81 56 70 C56 59 48 51 37 51 Z" fill="#16110C"/>
    <path d="M91 44 C106 44 117 55 117 70 C117 85 106 96 91 96 C76 96 65 85 65 70 C65 55 76 44 91 44 Z M91 51 C80 51 72 59 72 70 C72 81 80 89 91 89 C102 89 110 81 110 70 C110 59 102 51 91 51 Z" fill="#16110C"/>
    <path d="M58 65 C62 59 66 59 70 65 L68 72 C65 67 63 67 60 72 Z" fill="#16110C"/>
    <path d="M12 61 L26 30 C29 27 35 27 39 30 L36 36 C33 34 31 35 30 37 L18 64 Z" fill="#23170D"/>
    <path d="M116 61 L102 30 C99 27 93 27 89 30 L92 36 C95 34 97 35 98 37 L110 64 Z" fill="#23170D"/>
  </g>
  <path d="M26 62 L35 55 M80 62 L89 55" stroke="#FFFFFF" stroke-width="3.6" stroke-linecap="round" opacity="0.90"/>
</svg>`,

  tab_top: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128">
  <defs>
    <filter id="v6_ttp_w" x="-14%" y="-14%" width="128%" height="128%">
      <feTurbulence type="fractalNoise" baseFrequency="0.048" numOctaves="2" seed="62" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="5.0" xChannelSelector="R" yChannelSelector="G" result="d"/>
      <feGaussianBlur in="d" stdDeviation="1.4"/>
    </filter>
    <filter id="v6_ttp_t" x="-6%" y="-6%" width="112%" height="112%">
      <feTurbulence type="fractalNoise" baseFrequency="0.45 0.45" numOctaves="3" seed="44" result="g"/>
      <feDiffuseLighting in="g" surfaceScale="2.3" diffuseConstant="1.18" lighting-color="#FFF6E5" result="l">
        <feDistantLight azimuth="225" elevation="56"/>
      </feDiffuseLighting>
      <feComposite in="l" in2="SourceAlpha" operator="in" result="c"/>
      <feBlend in="SourceGraphic" in2="c" mode="multiply"/>
    </filter>
    <filter id="v6_ttp_b" x="-10%" y="-10%" width="120%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency="0.09 0.27" numOctaves="3" seed="71" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="1.8" xChannelSelector="R" yChannelSelector="G" result="r"/>
      <feColorMatrix in="n" type="matrix" values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 2.2 0 0 0 -0.22" result="f"/>
      <feComposite in="r" in2="f" operator="in"/>
    </filter>
  </defs>
  <path d="M12 22 C25 20 36 23 46 21 M84 18 C96 16 108 19 118 17" stroke="#A6865B" stroke-width="1.0" opacity="0.26" fill="none" stroke-linecap="round"/>
  <g filter="url(#v6_ttp_w)">
    <path d="M44 17 C55 10 74 10 85 18 L93 31 L111 41 L119 90 L98 94 L92 64 L91 116 L35 116 L35 65 L28 94 L8 89 L19 40 L37 31 Z" fill="#5D8C65" opacity="0.50"/>
  </g>
  <g filter="url(#v6_ttp_t)">
    <path d="M48 20 C57 14 71 14 80 20 L87 33 L105 43 L114 87 L99 90 L90 58 L89 111 L39 111 L38 59 L28 90 L14 86 L23 43 L41 33 Z" fill="#467252"/>
    <path d="M64 32 L87 37 L89 111 L64 111 Z M90 43 L105 44 L114 87 L99 90 Z" fill="#355A3F"/>
    <path d="M50 26 C57 20 71 20 78 26 L73 41 C66 45 61 45 54 41 Z" fill="#274330"/>
    <path d="M44 75 L84 75 L87 99 L41 99 Z" fill="#396044"/>
    <path d="M39 102 L89 102 L89 111 L39 111 Z" fill="#2D4D37"/>
    <path d="M44 75 L84 75 L87 99 L41 99 Z" fill="none" stroke="#E5BE70" stroke-width="2.0" stroke-dasharray="4 3" stroke-linecap="round"/>
    <path d="M56 41 L54 66 M72 41 L74 66" stroke="#E8C376" stroke-width="3.6" stroke-dasharray="2.5 1.8" stroke-linecap="round"/>
    <path d="M45 103 L45 110 M53 103 L53 110 M61 103 L61 110 M69 103 L69 110 M77 103 L77 110 M84 103 L84 110" stroke="#7EA888" stroke-width="1.6" stroke-linecap="round"/>
  </g>
  <g filter="url(#v6_ttp_b)">
    <path d="M45 17 C55 9 74 9 84 17 L91 29 L85 33 L78 22 C71 17 57 17 50 22 L43 33 L37 29 Z" fill="#16110C"/>
    <path d="M40 30 C32 34 25 38 20 43 C15 58 12 74 10 91 L18 92 C20 76 23 61 27 48 C31 43 37 40 44 36 Z" fill="#16110C"/>
    <path d="M88 30 C96 34 103 38 108 43 C113 58 116 74 118 91 L110 92 C108 76 105 61 101 48 C97 43 91 40 84 36 Z" fill="#16110C"/>
    <path d="M37 56 C34 68 31 80 28 92 L21 90 C24 78 27 66 31 54 Z M91 56 C94 68 97 80 100 92 L107 90 C104 78 101 66 97 54 Z" fill="#16110C"/>
    <path d="M35 58 C35 76 35 95 35 114 L42 114 C42 95 42 76 41 58 Z M93 58 C93 76 93 95 92 114 L85 114 C86 95 86 76 87 58 Z" fill="#16110C"/>
    <path d="M35 109 C53 107 75 107 93 109 L92 116 C75 114 53 114 36 116 Z" fill="#16110C"/>
    <path d="M49 27 C57 19 72 19 80 27 L74 43 C67 48 60 48 53 43 Z M54 29 L57 39 C61 42 66 42 70 39 L74 29 C69 25 59 25 54 29 Z" fill="#16110C"/>
  </g>
  <g transform="translate(103, 102) rotate(-4)">
    <rect x="0" y="0" width="13" height="14" rx="1.3" fill="#C93424" opacity="0.92"/>
    <path d="M3 4 L10 4 M6.5 4 L6.5 10.5 M3.5 10 L9.5 10" stroke="#FFF6E6" stroke-width="1.3" fill="none"/>
  </g>
</svg>`,

  tab_coat: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128">
  <defs>
    <filter id="v6_tct_w" x="-14%" y="-14%" width="128%" height="128%">
      <feTurbulence type="fractalNoise" baseFrequency="0.048" numOctaves="2" seed="84" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="5.0" xChannelSelector="R" yChannelSelector="G" result="d"/>
      <feGaussianBlur in="d" stdDeviation="1.4"/>
    </filter>
    <filter id="v6_tct_t" x="-6%" y="-6%" width="112%" height="112%">
      <feTurbulence type="fractalNoise" baseFrequency="0.42 0.36" numOctaves="3" seed="89" result="g"/>
      <feDiffuseLighting in="g" surfaceScale="2.2" diffuseConstant="1.18" lighting-color="#FFF5E2" result="l">
        <feDistantLight azimuth="225" elevation="56"/>
      </feDiffuseLighting>
      <feComposite in="l" in2="SourceAlpha" operator="in" result="c"/>
      <feBlend in="SourceGraphic" in2="c" mode="multiply"/>
    </filter>
    <filter id="v6_tct_b" x="-10%" y="-10%" width="120%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency="0.09 0.27" numOctaves="3" seed="93" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="1.8" xChannelSelector="R" yChannelSelector="G" result="r"/>
      <feColorMatrix in="n" type="matrix" values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 2.2 0 0 0 -0.22" result="f"/>
      <feComposite in="r" in2="f" operator="in"/>
    </filter>
  </defs>
  <path d="M12 20 C24 18 35 21 45 19 M86 24 C98 22 108 25 117 23" stroke="#A6865B" stroke-width="1.0" opacity="0.26" fill="none" stroke-linecap="round"/>
  <g filter="url(#v6_tct_w)">
    <path d="M44 15 L84 15 L108 32 L117 86 L98 90 L91 56 L96 116 L32 116 L37 56 L30 90 L11 86 L20 32 Z" fill="#D9AC6F" opacity="0.50"/>
  </g>
  <g filter="url(#v6_tct_t)">
    <path d="M46 17 L82 17 L103 34 L112 83 L98 86 L89 54 L93 113 L35 113 L39 54 L30 86 L16 83 L25 34 Z" fill="#C9985A"/>
    <path d="M64 18 L82 18 L103 34 L111 82 L98 85 L89 54 L93 112 L64 112 Z" fill="#AA783E"/>
    <path d="M46 18 L64 52 L42 46 Z" fill="#DFB678"/>
    <path d="M82 18 L64 52 L86 46 Z" fill="#BE8A4C"/>
    <path d="M35 61 L93 61 L93 70 L35 70 Z" fill="#7D4C20"/>
    <path d="M38 106 L90 106" stroke="#F0D298" stroke-width="1.8" stroke-dasharray="4 3" stroke-linecap="round"/>
  </g>
  <g filter="url(#v6_tct_b)">
    <path d="M43 13 L85 13 L109 30 L118 87 L109 89 L101 36 L82 20 L46 20 L27 36 L19 89 L10 87 L19 30 Z" fill="#16110C"/>
    <path d="M39 53 L32 90 L25 88 L32 51 Z M89 53 L96 90 L103 88 L96 51 Z" fill="#16110C"/>
    <path d="M35 55 L29 116 L36 117 L41 56 Z M93 55 L99 116 L92 117 L87 56 Z" fill="#16110C"/>
    <path d="M30 111 C52 109 76 109 98 111 L97 118 C76 116 52 116 31 118 Z" fill="#16110C"/>
    <path d="M45 18 L64 49 L83 18 L88 22 L64 59 L40 22 Z" fill="#16110C"/>
    <path d="M61 52 L67 52 L67 113 L61 113 Z" fill="#16110C"/>
    <rect x="56" y="59" width="16" height="13" rx="1.5" fill="#E8BE68" stroke="#16110C" stroke-width="2.6"/>
    <circle cx="52" cy="48" r="3.4" fill="#16110C"/>
    <circle cx="76" cy="48" r="3.4" fill="#16110C"/>
    <circle cx="52" cy="84" r="3.4" fill="#16110C"/>
    <circle cx="76" cy="84" r="3.4" fill="#16110C"/>
  </g>
</svg>`,

  tab_pants: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128">
  <defs>
    <filter id="v6_tpn_w" x="-14%" y="-14%" width="128%" height="128%">
      <feTurbulence type="fractalNoise" baseFrequency="0.048" numOctaves="2" seed="81" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="5.0" xChannelSelector="R" yChannelSelector="G" result="d"/>
      <feGaussianBlur in="d" stdDeviation="1.4"/>
    </filter>
    <filter id="v6_tpn_t" x="-6%" y="-6%" width="112%" height="112%">
      <feTurbulence type="fractalNoise" baseFrequency="0.52 0.32" numOctaves="3" seed="58" result="g"/>
      <feDiffuseLighting in="g" surfaceScale="2.4" diffuseConstant="1.18" lighting-color="#FFF6E6" result="l">
        <feDistantLight azimuth="225" elevation="56"/>
      </feDiffuseLighting>
      <feComposite in="l" in2="SourceAlpha" operator="in" result="c"/>
      <feBlend in="SourceGraphic" in2="c" mode="multiply"/>
    </filter>
    <filter id="v6_tpn_b" x="-10%" y="-10%" width="120%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency="0.09 0.28" numOctaves="3" seed="89" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="1.8" xChannelSelector="R" yChannelSelector="G" result="r"/>
      <feColorMatrix in="n" type="matrix" values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 2.2 0 0 0 -0.22" result="f"/>
      <feComposite in="r" in2="f" operator="in"/>
    </filter>
  </defs>
  <path d="M10 34 C22 32 32 35 42 33 M88 26 C100 24 109 27 119 25" stroke="#A6865B" stroke-width="1.0" opacity="0.26" fill="none" stroke-linecap="round"/>
  <g filter="url(#v6_tpn_w)">
    <path d="M32 14 L95 13 L100 48 L105 115 L72 116 L65 56 L61 56 L54 116 L23 114 L29 48 Z" fill="#5282AE" opacity="0.50"/>
  </g>
  <g filter="url(#v6_tpn_t)">
    <path d="M35 16 L91 16 L96 48 L100 102 L74 103 L65 54 L61 54 L52 103 L27 102 L32 48 Z" fill="#416D96"/>
    <path d="M64 16 L91 16 L96 48 L100 101 L74 102 L65 54 Z" fill="#2E5275"/>
    <path d="M35 46 L46 46 L43 100 L29 100 Z" fill="#5A87B0" opacity="0.55"/>
    <path d="M26 101 L55 102 L54 114 L25 113 Z M72 102 L101 101 L102 114 L73 115 Z" fill="#F2E2C4"/>
    <path d="M36 26 L91 26 M36 33 C44 35 48 41 47 49 M91 33 C83 35 79 41 80 49 M27 101 L54 102 M73 102 L100 101" fill="none" stroke="#E8B85C" stroke-width="2.2" stroke-dasharray="4 2.5" stroke-linecap="round"/>
    <circle cx="64" cy="21" r="4.2" fill="#B57B32"/>
    <circle cx="63.3" cy="20.3" r="2.5" fill="#F2CA74"/>
  </g>
  <g filter="url(#v6_tpn_b)">
    <path d="M32 12 C52 10 74 10 94 12 L94 19 C74 17 52 17 32 19 Z" fill="#16110C"/>
    <path d="M32 14 C29 36 26 75 22 114 L29 115 C33 75 36 37 39 15 Z" fill="#16110C"/>
    <path d="M90 14 C94 36 98 75 104 114 L97 115 C92 75 89 37 85 15 Z" fill="#16110C"/>
    <path d="M60 53 C57 73 54 94 51 115 L45 114 C48 93 51 72 56 52 Z M66 53 C70 73 73 94 77 115 L71 116 C67 94 64 73 61 53 Z" fill="#16110C"/>
    <path d="M23 109 C34 110 44 110 54 109 L54 116 C44 117 34 117 23 116 Z M71 110 C82 110 92 110 103 109 L103 116 C92 117 82 117 71 117 Z" fill="#16110C"/>
    <path d="M61 27 L67 27 L67 54 L61 54 Z" fill="#1B1510"/>
  </g>
  <g transform="translate(105, 14) rotate(5)">
    <rect x="0" y="0" width="12" height="14" rx="1.3" fill="#C93424" opacity="0.92"/>
    <path d="M2.5 4 L9.5 4 M6 4 L6 10.5 M3 7.5 L9 7.5" stroke="#FFF6E6" stroke-width="1.2" fill="none"/>
  </g>
</svg>`,

  tab_shoes: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128">
  <defs>
    <filter id="v6_tsh_w" x="-14%" y="-14%" width="128%" height="128%">
      <feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves="2" seed="94" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="4.8" xChannelSelector="R" yChannelSelector="G" result="d"/>
      <feGaussianBlur in="d" stdDeviation="1.4"/>
    </filter>
    <filter id="v6_tsh_t" x="-6%" y="-6%" width="112%" height="112%">
      <feTurbulence type="fractalNoise" baseFrequency="0.40 0.40" numOctaves="3" seed="99" result="g"/>
      <feDiffuseLighting in="g" surfaceScale="2.2" diffuseConstant="1.18" lighting-color="#FFF5E2" result="l">
        <feDistantLight azimuth="225" elevation="56"/>
      </feDiffuseLighting>
      <feComposite in="l" in2="SourceAlpha" operator="in" result="c"/>
      <feBlend in="SourceGraphic" in2="c" mode="multiply"/>
    </filter>
    <filter id="v6_tsh_b" x="-10%" y="-10%" width="120%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency="0.09 0.27" numOctaves="3" seed="103" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="1.8" xChannelSelector="R" yChannelSelector="G" result="r"/>
      <feColorMatrix in="n" type="matrix" values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 2.2 0 0 0 -0.22" result="f"/>
      <feComposite in="r" in2="f" operator="in"/>
    </filter>
  </defs>
  <path d="M12 26 C26 24 38 27 48 25 M82 22 C96 20 108 23 118 21" stroke="#A6865B" stroke-width="1.0" opacity="0.26" fill="none" stroke-linecap="round"/>
  <g filter="url(#v6_tsh_w)">
    <path d="M15 86 L19 41 C31 44 43 42 52 33 L72 60 C87 63 105 66 115 78 L115 97 L14 97 Z" fill="#DC5D42" opacity="0.50"/>
  </g>
  <g filter="url(#v6_tsh_t)">
    <path d="M20 44 L51 36 L71 61 L110 76 L112 87 L19 87 Z" fill="#C9462D"/>
    <path d="M20 62 L68 62 L106 78 L110 86 L19 86 Z" fill="#A6341F" opacity="0.65"/>
    <path d="M87 69 C101 70 111 76 113 87 L86 87 Z" fill="#F5E7CE"/>
    <path d="M15 86 L115 86 L115 99 L15 99 Z" fill="#F8EEDC"/>
    <path d="M25 56 C37 56 49 62 58 76" fill="none" stroke="#F0C778" stroke-width="2.0" stroke-dasharray="3.5 2.5" stroke-linecap="round"/>
    <path d="M58 46 L70 43 M65 55 L77 52 M73 63 L85 60" stroke="#FFF7E8" stroke-width="4.2" stroke-linecap="round"/>
  </g>
  <g filter="url(#v6_tsh_b)">
    <path d="M14 88 L18 39 L26 40 C34 44 43 42 50 31 L56 32 L73 57 C90 60 107 65 116 79 L117 101 L13 101 Z M24 47 L21 84 L109 84 C105 71 89 67 69 64 L52 40 C44 48 34 50 24 47 Z M20 90 L20 95 L110 95 L110 90 Z" fill="#16110C"/>
  </g>
</svg>`,

  tab_acc: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128">
  <defs>
    <filter id="v6_tac_w" x="-14%" y="-14%" width="128%" height="128%">
      <feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves="2" seed="112" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="4.8" xChannelSelector="R" yChannelSelector="G" result="d"/>
      <feGaussianBlur in="d" stdDeviation="1.4"/>
    </filter>
    <filter id="v6_tac_t" x="-10%" y="-10%" width="120%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency="0.18" numOctaves="2" seed="117" result="g"/>
      <feDiffuseLighting in="g" surfaceScale="1.6" diffuseConstant="1.15" lighting-color="#FFF8EA" result="l">
        <feDistantLight azimuth="225" elevation="58"/>
      </feDiffuseLighting>
      <feComposite in="l" in2="SourceAlpha" operator="in" result="c"/>
      <feBlend in="SourceGraphic" in2="c" mode="multiply" result="m"/>
      <feGaussianBlur in="SourceAlpha" stdDeviation="1.2" result="b"/>
      <feSpecularLighting in="b" surfaceScale="3.0" specularConstant="0.95" specularExponent="22" lighting-color="#FFFDF6" result="s">
        <feDistantLight azimuth="225" elevation="58"/>
      </feSpecularLighting>
      <feComposite in="s" in2="SourceAlpha" operator="in" result="sc"/>
      <feComposite in="m" in2="sc" operator="arithmetic" k1="0" k2="1" k3="0.65" k4="0"/>
    </filter>
    <filter id="v6_tac_b" x="-10%" y="-10%" width="120%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency="0.09 0.27" numOctaves="3" seed="121" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="1.8" xChannelSelector="R" yChannelSelector="G" result="r"/>
      <feColorMatrix in="n" type="matrix" values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 2.2 0 0 0 -0.22" result="f"/>
      <feComposite in="r" in2="f" operator="in"/>
    </filter>
  </defs>
  <path d="M12 28 C25 26 36 29 46 27 M86 106 C98 104 108 107 118 105" stroke="#A6865B" stroke-width="1.0" opacity="0.26" fill="none" stroke-linecap="round"/>
  <g filter="url(#v6_tac_w)">
    <circle cx="64" cy="56" r="32" fill="#71A886" opacity="0.46"/>
    <path d="M52 88 L76 88 L83 118 L45 118 Z" fill="#D43E2B" opacity="0.54"/>
  </g>
  <g filter="url(#v6_tac_t)">
    <path d="M64 28 C79 28 92 41 92 56 C92 71 79 84 64 84 C49 84 36 71 36 56 C36 41 49 28 64 28 Z M64 46 C58 46 54 50 54 56 C54 62 58 66 64 66 C70 66 74 62 74 56 C74 50 70 46 64 46 Z" fill="#6AA380"/>
    <path d="M44 43 C51 34 65 32 76 37" fill="none" stroke="#CBE8D4" stroke-width="3.2" stroke-linecap="round" opacity="0.80"/>
    <path d="M54 87 L74 87 L72 95 L56 95 Z" fill="#D49C3B"/>
    <path d="M55 95 L48 117 L80 117 L73 95 Z" fill="#C43322"/>
  </g>
  <g filter="url(#v6_tac_b)">
    <path d="M61 9 L67 9 L67 27 L61 27 Z" fill="#8C1E14"/>
    <path d="M53 18 C57 12 71 12 75 18 C71 25 57 25 53 18 Z" fill="#A62618"/>
    <path d="M64 25 C81 25 95 39 95 56 C95 73 81 87 64 87 C47 87 33 73 33 56 C33 39 47 25 64 25 Z M64 32 C51 32 40 43 40 56 C40 69 51 80 64 80 C77 80 88 69 88 56 C88 43 77 32 64 32 Z" fill="#16110C"/>
    <path d="M64 43 C71 43 77 49 77 56 C77 63 71 69 64 69 C57 69 51 63 51 56 C51 49 57 43 64 43 Z M64 49 C60 49 57 52 57 56 C57 60 60 63 64 63 C68 63 71 60 71 56 C71 52 68 49 64 49 Z" fill="#16110C"/>
    <path d="M55 95 L48 118 L54 118 L60 95 Z M62 95 L61 119 L67 119 L66 95 Z M69 95 L74 118 L80 118 L73 95 Z" fill="#8C1C12"/>
  </g>
</svg>`,

  tab_color: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128">
  <defs>
    <filter id="v6_tcl_w" x="-14%" y="-14%" width="128%" height="128%">
      <feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves="2" seed="102" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="5.0" xChannelSelector="R" yChannelSelector="G" result="d"/>
      <feGaussianBlur in="d" stdDeviation="1.4"/>
    </filter>
    <filter id="v6_tcl_t" x="-8%" y="-8%" width="116%" height="116%">
      <feTurbulence type="fractalNoise" baseFrequency="0.18" numOctaves="2" seed="68" result="g"/>
      <feDiffuseLighting in="g" surfaceScale="1.6" diffuseConstant="1.16" lighting-color="#FFF8EA" result="l">
        <feDistantLight azimuth="225" elevation="58"/>
      </feDiffuseLighting>
      <feComposite in="l" in2="SourceAlpha" operator="in" result="c"/>
      <feBlend in="SourceGraphic" in2="c" mode="multiply" result="m"/>
      <feGaussianBlur in="SourceAlpha" stdDeviation="1.2" result="b"/>
      <feSpecularLighting in="b" surfaceScale="3.0" specularConstant="0.95" specularExponent="24" lighting-color="#FFFDF6" result="s">
        <feDistantLight azimuth="225" elevation="58"/>
      </feSpecularLighting>
      <feComposite in="s" in2="SourceAlpha" operator="in" result="sc"/>
      <feComposite in="m" in2="sc" operator="arithmetic" k1="0" k2="1" k3="0.65" k4="0"/>
    </filter>
    <filter id="v6_tcl_b" x="-10%" y="-10%" width="120%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency="0.09 0.28" numOctaves="3" seed="111" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="1.8" xChannelSelector="R" yChannelSelector="G" result="r"/>
      <feColorMatrix in="n" type="matrix" values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 2.2 0 0 0 -0.22" result="f"/>
      <feComposite in="r" in2="f" operator="in"/>
    </filter>
  </defs>
  <path d="M12 20 C24 18 35 21 45 19 M84 114 C96 112 108 115 118 113" stroke="#A6865B" stroke-width="1.0" opacity="0.26" fill="none" stroke-linecap="round"/>
  <g filter="url(#v6_tcl_w)">
    <path d="M55 22 C86 20 111 40 110 69 C109 97 89 112 62 109 C48 107 43 99 33 98 C19 97 10 83 11 65 C12 40 30 24 55 22 Z" fill="#E8C688" opacity="0.52"/>
  </g>
  <g filter="url(#v6_tcl_t)">
    <path d="M55 25 C83 23 106 41 105 68 C104 93 86 107 63 104 C50 102 45 95 36 94 C24 93 16 81 17 65 C18 43 34 27 55 25 Z" fill="#F4E6CA"/>
    <circle cx="35" cy="56" r="11.2" fill="#D4432E"/>
    <circle cx="59" cy="40" r="10.5" fill="#4D855A"/>
    <circle cx="84" cy="49" r="10.2" fill="#326391"/>
    <circle cx="45" cy="80" r="10.2" fill="#E09B2E"/>
    <path d="M111 14 L120 22 L70 77 L61 69 Z" fill="#C97D4C"/>
    <path d="M61 70 L71 78 C63 87 54 95 41 99 C47 87 54 77 61 70 Z" fill="#D13C28"/>
  </g>
  <circle cx="84" cy="84" r="9.2" fill="#FFF9EE"/>
  <circle cx="32" cy="52" r="2.3" fill="#FFF8EA" opacity="0.82"/>
  <circle cx="56" cy="36.5" r="2.2" fill="#FFF8EA" opacity="0.82"/>
  <circle cx="81" cy="45.5" r="2.2" fill="#FFF8EA" opacity="0.82"/>
  <circle cx="42" cy="76.5" r="2.1" fill="#FFF8EA" opacity="0.82"/>
  <g filter="url(#v6_tcl_b)">
    <path d="M55 20 C86 18 112 38 111 68 C110 96 90 113 63 110 C48 108 42 100 33 99 C18 98 10 84 11 65 C12 39 30 22 55 20 Z M56 27 C34 29 19 43 18 65 C17 79 24 91 35 92 C46 93 52 101 63 103 C85 105 103 91 104 68 C105 43 84 25 56 27 Z" fill="#16110C"/>
    <path d="M84 73 C91 73 96 78 95 85 C94 92 89 96 82 95 C75 94 72 88 73 81 C74 75 78 73 84 73 Z M84 78 C80 78 78 80 78 84 C78 88 80 90 84 90 C88 90 90 87 90 83 C90 80 88 78 84 78 Z" fill="#16110C"/>
    <path d="M112 11 L122 20 L71 78 L60 69 Z M112 18 L68 69 L72 72 L116 21 Z" fill="#16110C"/>
    <path d="M60 69 L71 78 C64 88 53 95 39 100 C45 87 52 77 60 69 Z M62 76 C56 82 52 87 48 92 C55 89 61 85 66 79 Z" fill="#16110C"/>
  </g>
  <g transform="translate(12, 102) rotate(-6)">
    <rect x="0" y="0" width="13" height="13" rx="1.3" fill="#C93424" opacity="0.92"/>
    <path d="M3 3.5 L10 3.5 M3 6.5 L10 6.5 M3 9.5 L10 9.5 M6.5 3.5 L6.5 9.5" stroke="#FFF6E6" stroke-width="1.2" fill="none"/>
  </g>
</svg>`,

  tab_paint: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128">
  <defs>
    <filter id="v6_tpt_w" x="-14%" y="-14%" width="128%" height="128%">
      <feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves="2" seed="132" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="5.0" xChannelSelector="R" yChannelSelector="G" result="d"/>
      <feGaussianBlur in="d" stdDeviation="1.4"/>
    </filter>
    <filter id="v6_tpt_t" x="-6%" y="-6%" width="112%" height="112%">
      <feTurbulence type="fractalNoise" baseFrequency="0.34 0.14" numOctaves="3" seed="137" result="g"/>
      <feDiffuseLighting in="g" surfaceScale="2.2" diffuseConstant="1.18" lighting-color="#FFF5E2" result="l">
        <feDistantLight azimuth="225" elevation="56"/>
      </feDiffuseLighting>
      <feComposite in="l" in2="SourceAlpha" operator="in" result="c"/>
      <feBlend in="SourceGraphic" in2="c" mode="multiply"/>
    </filter>
    <filter id="v6_tpt_b" x="-10%" y="-10%" width="120%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency="0.08 0.28" numOctaves="3" seed="141" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="1.9" xChannelSelector="R" yChannelSelector="G" result="r"/>
      <feColorMatrix in="n" type="matrix" values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 2.2 0 0 0 -0.22" result="f"/>
      <feComposite in="r" in2="f" operator="in"/>
    </filter>
  </defs>
  <path d="M12 24 C25 22 36 25 46 23 M84 112 C96 110 108 113 118 111" stroke="#A6865B" stroke-width="1.0" opacity="0.26" fill="none" stroke-linecap="round"/>
  <g filter="url(#v6_tpt_w)">
    <path d="M14 96 C26 78 44 74 58 84 C72 94 92 94 114 78 C108 98 86 112 62 108 C42 105 26 110 14 96 Z" fill="#D44630" opacity="0.68"/>
  </g>
  <g filter="url(#v6_tpt_t)">
    <path d="M98 14 L112 25 L62 82 L49 71 Z" fill="#D1A05A"/>
    <path d="M98 14 L105 19 L55 76 L49 71 Z" fill="#E8C27C"/>
    <path d="M65 53 L78 64 L62 82 L49 71 Z" fill="#CFA048"/>
    <path d="M49 71 L62 82 C51 94 37 101 22 104 C29 89 38 78 49 71 Z" fill="#2A221B"/>
    <path d="M99 17 L64 58" stroke="#FFF4D8" stroke-width="1.6" stroke-linecap="round" opacity="0.72"/>
  </g>
  <g filter="url(#v6_tpt_b)">
    <path d="M12 99 C24 80 44 76 62 88 C77 98 94 95 113 80 L117 87 C96 106 74 109 56 97 C41 88 28 91 18 105 Z" fill="#16110C"/>
    <path d="M99 10 L114 23 L63 83 L48 70 Z M100 19 L56 70 L61 75 L105 23 Z" fill="#16110C"/>
    <path d="M77 37 L91 49 L87 53 L73 41 Z M64 52 L78 64 L74 68 L60 56 Z" fill="#16110C"/>
    <path d="M48 70 L63 83 C52 96 38 103 20 107 C28 90 37 78 48 70 Z M50 78 C43 84 37 91 32 98 C42 94 49 89 55 83 Z" fill="#16110C"/>
    <circle cx="98" cy="104" r="4.2" fill="#16110C"/>
    <circle cx="110" cy="96" r="2.8" fill="#C93424"/>
  </g>
</svg>`
});
