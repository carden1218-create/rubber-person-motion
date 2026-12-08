window.ICONOPT = window.ICONOPT || {};
window.ICONOPT.A = {
  body: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128">
  <defs>
    <filter id="a_body_ink" x="-8%" y="-8%" width="116%" height="116%">
      <feTurbulence type="fractalNoise" baseFrequency="0.065 0.14" numOctaves="3" seed="11" result="warp"/>
      <feDisplacementMap in="SourceGraphic" in2="warp" scale="2.5" xChannelSelector="R" yChannelSelector="G" result="carved"/>
      <feTurbulence type="fractalNoise" baseFrequency="0.38 0.13" numOctaves="3" seed="17" result="grain"/>
      <feColorMatrix in="grain" type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  2.6 0 0 0 -0.38" result="mask"/>
      <feComposite in="carved" in2="mask" operator="in"/>
    </filter>
    <filter id="a_body_plate" x="-8%" y="-8%" width="116%" height="116%">
      <feTurbulence type="fractalNoise" baseFrequency="0.08 0.16" numOctaves="2" seed="23" result="warp"/>
      <feDisplacementMap in="SourceGraphic" in2="warp" scale="2.2" xChannelSelector="R" yChannelSelector="G" result="carved"/>
      <feTurbulence type="fractalNoise" baseFrequency="0.32 0.11" numOctaves="3" seed="29" result="grain"/>
      <feColorMatrix in="grain" type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  2.35 0 0 0 -0.34" result="mask"/>
      <feComposite in="carved" in2="mask" operator="in"/>
    </filter>
    <mask id="a_body_gouge">
      <rect width="128" height="128" fill="#FFF"/>
      <path d="M29 58 L35 67 L32 69 L27 60 Z M26 74 L32 86 L29 87 L24 76 Z M94 61 L100 74 L97 75 L91 63 Z M99 81 L104 92 L101 93 L96 82 Z" fill="#000"/>
      <path d="M47 64 L57 62 L56 65 L47 67 Z M46 73 L58 71 L57 74 L46 76 Z M47 83 L59 81 L58 84 L47 86 Z M48 93 L58 91 L57 94 L48 96 Z" fill="#000"/>
      <path d="M68 67 L79 69 L78 72 L67 70 Z M69 78 L81 80 L80 83 L68 81 Z M69 89 L80 91 L79 94 L68 92 Z M55 15 L63 13 L64 16 L56 18 Z M71 17 L77 20 L75 22 L69 19 Z" fill="#000"/>
      <path d="M49 48 L56 46 L55 49 L49 50 Z M73 47 L81 49 L80 51 L72 49 Z M46 105 L53 103 L53 106 L46 108 Z M74 104 L82 106 L81 109 L73 107 Z" fill="#000"/>
    </mask>
  </defs>
  <g filter="url(#a_body_plate)">
    <g transform="translate(3.2, 2.2)" mask="url(#a_body_gouge)">
      <path d="M51 14 L64 10 L77 14 L82 26 L79 41 L74 46 L76 50 L95 57 L107 79 L111 101 L98 104 L91 81 L86 73 L84 114 L44 115 L42 74 L36 82 L30 105 L17 101 L21 77 L33 56 L51 50 L53 45 L48 39 L46 25 Z" fill="#E5748A"/>
    </g>
    <g transform="translate(-2.4, 2.8)" mask="url(#a_body_gouge)">
      <path d="M64 11 L76 15 L81 27 L78 41 L73 46 L64 47 Z" fill="#C44E68"/>
      <path d="M64 51 L94 58 L106 80 L109 100 L97 102 L90 79 L85 71 L83 113 L64 114 Z" fill="#C44E68"/>
      <path d="M35 57 L43 72 L36 82 L30 103 L19 100 L23 78 Z" fill="#CF5B74"/>
    </g>
    <g transform="translate(-1.5, -1.8)">
      <ellipse cx="56" cy="29" rx="6.2" ry="7.2" fill="#FFF8EB"/>
      <ellipse cx="72" cy="29" rx="6.0" ry="7.0" fill="#FFF8EB"/>
    </g>
    <g transform="translate(1.8, -1.2)">
      <circle cx="56.5" cy="29.5" r="3.2" fill="#3B5E82"/>
      <circle cx="72.5" cy="29.5" r="3.1" fill="#3B5E82"/>
    </g>
  </g>
  <g filter="url(#a_body_ink)" mask="url(#a_body_gouge)">
    <path d="M64 8 L79 13 L85 26 L82 42 L77 48 L98 55 L110 78 L114 103 L96 107 L89 83 L86 117 L41 118 L39 83 L32 107 L14 102 L18 76 L31 54 L50 48 L45 41 L43 24 L49 12 Z M52 17 L48 26 L50 38 L55 44 L54 51 L35 58 L24 78 L20 98 L28 100 L35 78 L44 68 L46 112 L81 111 L83 68 L92 78 L99 100 L107 98 L103 79 L92 59 L73 51 L72 44 L77 39 L79 27 L74 17 L64 14 Z" fill="#2B2118"/>
    <path d="M62 12 L66 13 L65 46 L62 45 Z M62 51 L66 51 L66 114 L61 114 Z" fill="#2B2118"/>
    <path d="M46 66 L63 63 L82 66 L81 69 L63 66 L46 69 Z M45 86 L63 83 L82 86 L82 90 L63 87 L45 90 Z M46 102 L82 102 L82 105 L46 106 Z" fill="#2B2118"/>
    <path d="M51 24 C54 20 60 20 62 25 C63 30 61 36 56 36 C51 36 49 30 51 24 Z M53 26 C52 29 53 33 56 33 C59 33 60 29 59 26 C58 23 54 23 53 26 Z" fill="#2B2118"/>
    <path d="M67 24 C70 20 76 20 78 25 C79 30 77 36 72 36 C67 36 65 30 67 24 Z M69 26 C68 29 69 33 72 33 C75 33 76 29 75 26 C74 23 70 23 69 26 Z" fill="#2B2118"/>
    <circle cx="56" cy="29.5" r="1.8" fill="#2B2118"/>
    <circle cx="72" cy="29.5" r="1.8" fill="#2B2118"/>
    <path d="M11 45 L17 48 L15 50 L10 47 Z M13 55 L19 57 L18 59 L12 57 Z M109 44 L117 41 L118 44 L110 46 Z M112 54 L118 52 L119 54 L113 56 Z M26 115 L34 114 L34 117 L26 118 Z M94 115 L102 117 L101 119 L93 117 Z" fill="#2B2118" opacity="0.72"/>
  </g>
</svg>`,

  hair: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128">
  <defs>
    <filter id="a_hair_ink" x="-8%" y="-8%" width="116%" height="116%">
      <feTurbulence type="fractalNoise" baseFrequency="0.06 0.15" numOctaves="3" seed="31" result="warp"/>
      <feDisplacementMap in="SourceGraphic" in2="warp" scale="2.6" xChannelSelector="R" yChannelSelector="G" result="carved"/>
      <feTurbulence type="fractalNoise" baseFrequency="0.34 0.14" numOctaves="3" seed="37" result="grain"/>
      <feColorMatrix in="grain" type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  2.6 0 0 0 -0.36" result="mask"/>
      <feComposite in="carved" in2="mask" operator="in"/>
    </filter>
    <filter id="a_hair_plate" x="-8%" y="-8%" width="116%" height="116%">
      <feTurbulence type="fractalNoise" baseFrequency="0.08 0.14" numOctaves="2" seed="41" result="warp"/>
      <feDisplacementMap in="SourceGraphic" in2="warp" scale="2.1" xChannelSelector="R" yChannelSelector="G" result="carved"/>
      <feTurbulence type="fractalNoise" baseFrequency="0.30 0.12" numOctaves="3" seed="43" result="grain"/>
      <feColorMatrix in="grain" type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  2.4 0 0 0 -0.35" result="mask"/>
      <feComposite in="carved" in2="mask" operator="in"/>
    </filter>
    <mask id="a_hair_gouge">
      <rect width="128" height="128" fill="#FFF"/>
      <path d="M36 53 C35 34 46 22 64 21 C76 20 84 26 88 34 L84 36 C79 29 73 25 63 26 C49 27 40 37 40 53 Z" fill="#000"/>
      <path d="M29 88 C25 69 27 46 39 33 L42 36 C32 48 30 68 34 86 Z" fill="#000"/>
      <path d="M44 70 C44 51 52 38 66 35 C76 33 83 38 87 47 L83 49 C79 42 74 38 66 40 C55 42 49 53 48 69 Z" fill="#000"/>
      <path d="M18 96 C22 83 25 71 26 59 L29 60 C28 73 26 86 22 98 Z" fill="#000"/>
      <path d="M77 65 C84 58 89 48 90 38 L94 40 C93 51 87 61 80 68 Z" fill="#000"/>
      <path d="M51 30 L57 28 L57 31 L51 33 Z M68 29 L75 30 L74 33 L67 32 Z M32 95 L38 86 L40 88 L35 97 Z" fill="#000"/>
    </mask>
  </defs>
  <g filter="url(#a_hair_plate)">
    <g transform="translate(3.0, 2.4)">
      <path d="M74 62 L111 79 C114 81 114 87 111 91 L101 110 L96 108 L104 92 L100 90 L91 106 L87 104 L95 88 L91 86 L82 102 L78 100 L86 84 L82 82 L73 98 L69 96 L77 80 L73 78 L64 93 L60 91 L68 74 C70 69 72 64 74 62 Z" fill="#D2A45E"/>
    </g>
    <g transform="translate(-2.8, 2.2)" mask="url(#a_hair_gouge)">
      <path d="M23 108 C14 91 15 62 24 41 C34 19 55 11 76 16 C94 21 104 37 100 57 C97 70 89 79 81 84 C83 71 84 58 79 49 C73 40 60 40 53 50 C46 60 49 77 45 92 C41 105 32 112 23 108 Z" fill="#465D72"/>
    </g>
    <g transform="translate(2.0, -1.8)">
      <path d="M76 66 L108 81 L105 88 L73 73 Z" fill="#C97A5A"/>
    </g>
  </g>
  <g filter="url(#a_hair_ink)">
    <g mask="url(#a_hair_gouge)">
      <path d="M22 109 C11 93 13 62 23 40 C33 18 55 10 77 15 C97 20 106 37 102 58 C99 71 91 79 82 85 L77 77 C83 68 85 56 79 48 C73 39 59 40 52 50 C45 60 49 78 44 93 C40 105 31 114 22 109 Z" fill="#231B15"/>
      <path d="M16 112 C21 103 25 93 27 84 L32 87 C29 98 25 108 19 115 Z M34 113 C41 104 45 94 48 82 L53 84 C50 97 45 108 37 116 Z" fill="#231B15"/>
    </g>
    <path d="M74 61 L113 79 C116 81 116 86 113 91 L101 113 L95 110 L103 94 L100 92 L91 109 L86 106 L94 90 L91 88 L82 105 L77 102 L85 86 L82 84 L73 101 L68 98 L76 82 L73 80 L64 96 L59 93 L70 67 C71 64 73 62 74 61 Z M76 68 L74 73 L106 88 L108 83 Z" fill="#2B2118"/>
    <path d="M15 24 L23 19 L25 22 L17 27 Z M98 18 L106 23 L104 26 L96 21 Z M107 34 L114 37 L113 39 L106 37 Z M12 72 L16 64 L18 65 L14 73 Z M52 106 L58 109 L56 111 L50 108 Z" fill="#2B2118" opacity="0.72"/>
  </g>
</svg>`,

  top: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128">
  <defs>
    <filter id="a_top_ink" x="-8%" y="-8%" width="116%" height="116%">
      <feTurbulence type="fractalNoise" baseFrequency="0.065 0.14" numOctaves="3" seed="53" result="warp"/>
      <feDisplacementMap in="SourceGraphic" in2="warp" scale="2.5" xChannelSelector="R" yChannelSelector="G" result="carved"/>
      <feTurbulence type="fractalNoise" baseFrequency="0.36 0.14" numOctaves="3" seed="59" result="grain"/>
      <feColorMatrix in="grain" type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  2.6 0 0 0 -0.37" result="mask"/>
      <feComposite in="carved" in2="mask" operator="in"/>
    </filter>
    <filter id="a_top_plate" x="-8%" y="-8%" width="116%" height="116%">
      <feTurbulence type="fractalNoise" baseFrequency="0.08 0.15" numOctaves="2" seed="61" result="warp"/>
      <feDisplacementMap in="SourceGraphic" in2="warp" scale="2.2" xChannelSelector="R" yChannelSelector="G" result="carved"/>
      <feTurbulence type="fractalNoise" baseFrequency="0.32 0.12" numOctaves="3" seed="67" result="grain"/>
      <feColorMatrix in="grain" type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  2.35 0 0 0 -0.34" result="mask"/>
      <feComposite in="carved" in2="mask" operator="in"/>
    </filter>
    <mask id="a_top_gouge">
      <rect width="128" height="128" fill="#FFF"/>
      <path d="M22 68 L30 64 L31 67 L23 71 Z M20 79 L29 75 L30 78 L21 82 Z M100 66 L108 70 L107 73 L99 69 Z M102 78 L110 82 L109 85 L101 81 Z" fill="#000"/>
      <path d="M40 53 L52 50 L53 53 L41 56 Z M41 64 L51 62 L51 65 L41 67 Z M76 52 L88 55 L87 58 L75 55 Z M77 63 L87 65 L86 68 L76 66 Z" fill="#000"/>
      <path d="M48 82 L57 81 L57 84 L48 85 Z M69 82 L79 83 L78 86 L69 85 Z M43 102 L46 112 L43 113 L40 103 Z M55 103 L57 112 L54 113 L52 103 Z M68 103 L70 112 L67 113 L65 103 Z M80 102 L83 112 L80 113 L77 103 Z" fill="#000"/>
      <path d="M51 23 L59 19 L60 22 L52 26 Z M71 20 L79 24 L77 27 L69 23 Z" fill="#000"/>
    </mask>
  </defs>
  <g filter="url(#a_top_plate)">
    <g transform="translate(3.0, 2.2)" mask="url(#a_top_gouge)">
      <path d="M48 20 C56 13 73 13 81 20 L88 32 L105 42 L115 88 L99 92 L92 61 L91 112 L37 113 L36 62 L28 92 L13 87 L24 41 L41 32 Z" fill="#4B7456"/>
    </g>
    <g transform="translate(-2.4, 2.6)" mask="url(#a_top_gouge)">
      <path d="M68 35 L90 42 L91 112 L66 112 Z M92 43 L105 45 L114 87 L100 90 Z M43 75 L84 75 L86 98 L41 98 Z" fill="#31523C"/>
    </g>
    <g transform="translate(-2.0, -1.6)">
      <path d="M51 28 C57 22 71 22 77 28 L72 41 C66 44 61 44 55 41 Z" fill="#D9AE68"/>
      <path d="M56 39 L54 63 L58 63 L59 40 Z M71 39 L73 65 L69 65 L68 40 Z" fill="#DFB874"/>
    </g>
  </g>
  <g filter="url(#a_top_ink)" mask="url(#a_top_gouge)">
    <path d="M47 18 C56 10 73 10 82 18 L90 30 L108 40 L118 90 L97 95 L93 74 L93 115 L34 116 L35 74 L30 95 L10 89 L21 39 L39 30 Z M51 22 L43 34 L26 43 L17 84 L26 87 L34 55 L41 56 L40 109 L87 108 L87 56 L94 55 L101 87 L111 85 L103 44 L85 34 L77 22 C71 17 58 17 51 22 Z" fill="#2B2118"/>
    <path d="M48 28 C55 20 73 20 80 28 L75 43 C67 48 60 48 53 43 Z M53 30 L57 39 C61 42 66 42 71 39 L75 30 C70 25 58 25 53 30 Z" fill="#2B2118"/>
    <path d="M56 41 L59 41 L57 65 L53 64 Z M69 41 L72 41 L74 66 L70 66 Z" fill="#2B2118"/>
    <path d="M44 74 L84 74 L88 99 L40 99 Z M47 78 L44 95 L83 95 L80 78 Z" fill="#2B2118"/>
    <path d="M39 101 L89 100 L89 104 L39 105 Z M15 80 L28 84 L27 88 L14 84 Z M100 84 L113 80 L114 84 L101 88 Z" fill="#2B2118"/>
    <path d="M12 28 L20 31 L18 34 L11 31 Z M108 27 L116 24 L117 27 L109 30 Z M17 104 L25 102 L26 105 L18 107 Z M102 105 L110 108 L109 111 L101 108 Z" fill="#2B2118" opacity="0.72"/>
  </g>
</svg>`,

  pants: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128">
  <defs>
    <filter id="a_pants_ink" x="-8%" y="-8%" width="116%" height="116%">
      <feTurbulence type="fractalNoise" baseFrequency="0.065 0.14" numOctaves="3" seed="71" result="warp"/>
      <feDisplacementMap in="SourceGraphic" in2="warp" scale="2.4" xChannelSelector="R" yChannelSelector="G" result="carved"/>
      <feTurbulence type="fractalNoise" baseFrequency="0.36 0.13" numOctaves="3" seed="73" result="grain"/>
      <feColorMatrix in="grain" type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  2.6 0 0 0 -0.37" result="mask"/>
      <feComposite in="carved" in2="mask" operator="in"/>
    </filter>
    <filter id="a_pants_plate" x="-8%" y="-8%" width="116%" height="116%">
      <feTurbulence type="fractalNoise" baseFrequency="0.08 0.15" numOctaves="2" seed="79" result="warp"/>
      <feDisplacementMap in="SourceGraphic" in2="warp" scale="2.1" xChannelSelector="R" yChannelSelector="G" result="carved"/>
      <feTurbulence type="fractalNoise" baseFrequency="0.30 0.12" numOctaves="3" seed="83" result="grain"/>
      <feColorMatrix in="grain" type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  2.35 0 0 0 -0.34" result="mask"/>
      <feComposite in="carved" in2="mask" operator="in"/>
    </filter>
    <mask id="a_pants_gouge">
      <rect width="128" height="128" fill="#FFF"/>
      <path d="M38 48 L51 45 L52 48 L39 51 Z M37 61 L53 57 L54 60 L38 64 Z M36 74 L51 71 L52 74 L37 77 Z M35 88 L50 85 L50 88 L35 91 Z" fill="#000"/>
      <path d="M74 47 L88 50 L87 53 L73 50 Z M75 61 L90 64 L89 67 L74 64 Z M76 76 L91 79 L90 82 L75 79 Z M77 91 L91 93 L90 96 L76 94 Z" fill="#000"/>
      <path d="M43 22 L53 21 L53 24 L43 25 Z M74 22 L84 23 L84 26 L74 25 Z M52 34 L59 33 L59 36 L52 37 Z" fill="#000"/>
    </mask>
  </defs>
  <g filter="url(#a_pants_plate)">
    <g transform="translate(3.0, 2.0)" mask="url(#a_pants_gouge)">
      <path d="M35 15 L91 14 L96 47 L101 111 L73 112 L65 55 L61 55 L53 113 L26 111 L32 48 Z" fill="#466F93"/>
    </g>
    <g transform="translate(-2.4, 2.5)" mask="url(#a_pants_gouge)">
      <path d="M64 15 L91 15 L96 48 L100 101 L74 102 L65 54 Z" fill="#2E4C69"/>
      <path d="M34 45 L44 45 L41 102 L29 101 Z" fill="#355878"/>
    </g>
    <g transform="translate(-2.0, -1.5)">
      <path d="M27 101 L54 102 L53 113 L26 111 Z M73 102 L100 101 L101 112 L74 113 Z" fill="#EFE0C2"/>
      <path d="M36 25 L90 25 L90 28 L36 28 Z" fill="#C98A4B"/>
      <circle cx="64" cy="21" r="3.6" fill="#C98A4B"/>
      <circle cx="43" cy="34" r="2.2" fill="#C98A4B"/>
      <circle cx="84" cy="34" r="2.2" fill="#C98A4B"/>
    </g>
  </g>
  <g filter="url(#a_pants_ink)" mask="url(#a_pants_gouge)">
    <path d="M33 12 L94 11 L99 47 L104 115 L71 116 L64 62 L62 62 L55 117 L23 114 L29 47 Z M38 18 L35 48 L29 109 L50 110 L58 51 L68 51 L76 110 L98 109 L93 47 L89 17 Z" fill="#27211C"/>
    <path d="M35 25 L92 24 L92 28 L35 29 Z M47 14 L51 14 L50 26 L46 26 Z M77 14 L81 14 L82 26 L78 26 Z" fill="#27211C"/>
    <path d="M62 27 L66 27 L66 51 L62 51 Z M65 31 C71 33 73 41 67 48 L65 46 C69 41 68 36 64 34 Z" fill="#27211C"/>
    <path d="M36 33 C44 34 48 41 47 49 L44 48 C44 42 41 38 35 37 Z M91 33 C83 34 79 41 80 49 L83 48 C83 42 86 38 92 37 Z" fill="#27211C"/>
    <path d="M27 100 L54 101 L54 105 L27 104 Z M73 101 L101 100 L101 104 L73 105 Z" fill="#27211C"/>
    <path d="M15 35 L22 33 L23 36 L16 38 Z M105 34 L112 36 L111 39 L104 37 Z M13 84 L19 82 L20 85 L14 87 Z M107 82 L114 84 L113 87 L106 85 Z M61 78 L65 78 L65 86 L61 86 Z" fill="#27211C" opacity="0.72"/>
  </g>
</svg>`,

  color: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128">
  <defs>
    <filter id="a_color_ink" x="-8%" y="-8%" width="116%" height="116%">
      <feTurbulence type="fractalNoise" baseFrequency="0.065 0.14" numOctaves="3" seed="89" result="warp"/>
      <feDisplacementMap in="SourceGraphic" in2="warp" scale="2.4" xChannelSelector="R" yChannelSelector="G" result="carved"/>
      <feTurbulence type="fractalNoise" baseFrequency="0.36 0.13" numOctaves="3" seed="97" result="grain"/>
      <feColorMatrix in="grain" type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  2.6 0 0 0 -0.37" result="mask"/>
      <feComposite in="carved" in2="mask" operator="in"/>
    </filter>
    <filter id="a_color_plate" x="-8%" y="-8%" width="116%" height="116%">
      <feTurbulence type="fractalNoise" baseFrequency="0.08 0.15" numOctaves="2" seed="101" result="warp"/>
      <feDisplacementMap in="SourceGraphic" in2="warp" scale="2.2" xChannelSelector="R" yChannelSelector="G" result="carved"/>
      <feTurbulence type="fractalNoise" baseFrequency="0.32 0.12" numOctaves="3" seed="103" result="grain"/>
      <feColorMatrix in="grain" type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  2.35 0 0 0 -0.34" result="mask"/>
      <feComposite in="carved" in2="mask" operator="in"/>
    </filter>
    <mask id="a_color_gouge">
      <rect width="128" height="128" fill="#FFF"/>
      <path d="M22 65 C30 62 39 62 47 64 L46 67 C38 65 30 65 23 68 Z M26 78 C36 76 47 76 57 78 L56 81 C46 79 36 79 27 81 Z M35 90 C46 89 58 90 68 92 L67 95 C57 93 46 92 36 93 Z" fill="#000"/>
      <path d="M51 35 L60 33 L60 36 L51 38 Z M85 68 L94 67 L94 70 L85 71 Z" fill="#000"/>
      <circle cx="84" cy="84" r="9.5" fill="#000"/>
    </mask>
  </defs>
  <g filter="url(#a_color_plate)">
    <g transform="translate(3.0, 2.5)" mask="url(#a_color_gouge)">
      <path d="M55 24 C84 22 108 40 107 68 C106 94 87 109 64 106 C50 104 45 96 36 95 C23 94 14 82 15 65 C16 42 32 26 55 24 Z" fill="#D5AE70"/>
    </g>
    <g transform="translate(-2.2, 1.8)">
      <path d="M28 53 C32 45 43 45 46 53 C48 60 40 66 33 64 C26 63 25 57 28 53 Z" fill="#CE4331"/>
    </g>
    <g transform="translate(2.4, -1.8)">
      <path d="M51 37 C56 31 66 32 68 40 C70 47 62 52 55 50 C49 48 48 41 51 37 Z" fill="#5D8765"/>
    </g>
    <g transform="translate(-1.8, -2.0)">
      <path d="M77 45 C82 39 92 41 94 49 C95 56 87 61 81 58 C75 56 74 49 77 45 Z" fill="#3F678B"/>
    </g>
    <g transform="translate(2.2, 1.8)">
      <path d="M39 74 C44 69 54 70 55 78 C56 84 49 89 42 87 C36 85 36 78 39 74 Z" fill="#D79538"/>
    </g>
    <g transform="translate(1.8, 1.6)">
      <path d="M111 16 L118 22 L70 76 L62 69 Z" fill="#C97A5A"/>
      <path d="M62 69 L70 76 C64 84 56 91 45 95 C49 85 55 76 62 69 Z" fill="#CE4331"/>
    </g>
  </g>
  <g filter="url(#a_color_ink)">
    <g mask="url(#a_color_gouge)">
      <path d="M55 21 C86 19 111 39 110 68 C109 96 89 112 63 109 C48 107 43 99 35 98 C20 97 11 83 12 65 C13 40 31 23 55 21 Z M56 28 C35 29 20 44 19 65 C18 79 25 90 36 91 C47 92 52 100 64 102 C85 104 102 91 103 68 C104 43 83 26 56 28 Z" fill="#2B2118"/>
    </g>
    <path d="M84 72 C92 72 97 78 96 85 C95 92 89 96 82 95 C75 94 71 88 72 81 C73 75 78 72 84 72 Z M84 77 C80 77 77 80 77 84 C77 88 80 90 84 90 C88 90 91 87 91 83 C91 80 88 77 84 77 Z" fill="#2B2118"/>
    <path d="M112 12 L121 20 L71 78 L61 69 Z M112 19 L69 68 L72 71 L115 21 Z" fill="#2B2118"/>
    <path d="M61 69 L71 78 C64 87 55 94 42 98 C46 86 53 77 61 69 Z M62 76 C57 81 53 86 50 91 C56 88 61 84 65 79 Z" fill="#2B2118"/>
    <path d="M77 51 L86 59 L83 62 L74 54 Z M89 37 L98 45 L95 48 L86 40 Z" fill="#2B2118"/>
    <path d="M22 25 L29 21 L30 24 L23 28 Z M16 105 L24 103 L25 106 L17 108 Z M104 103 L112 106 L111 109 L103 106 Z M40 105 L44 107 L42 110 L38 108 Z" fill="#2B2118" opacity="0.72"/>
  </g>
</svg>`,

  save: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128">
  <defs>
    <filter id="a_save_ink" x="-8%" y="-8%" width="116%" height="116%">
      <feTurbulence type="fractalNoise" baseFrequency="0.065 0.14" numOctaves="3" seed="107" result="warp"/>
      <feDisplacementMap in="SourceGraphic" in2="warp" scale="2.5" xChannelSelector="R" yChannelSelector="G" result="carved"/>
      <feTurbulence type="fractalNoise" baseFrequency="0.38 0.14" numOctaves="3" seed="109" result="grain"/>
      <feColorMatrix in="grain" type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  2.6 0 0 0 -0.38" result="mask"/>
      <feComposite in="carved" in2="mask" operator="in"/>
    </filter>
    <filter id="a_save_plate" x="-8%" y="-8%" width="116%" height="116%">
      <feTurbulence type="fractalNoise" baseFrequency="0.08 0.15" numOctaves="2" seed="113" result="warp"/>
      <feDisplacementMap in="SourceGraphic" in2="warp" scale="2.2" xChannelSelector="R" yChannelSelector="G" result="carved"/>
      <feTurbulence type="fractalNoise" baseFrequency="0.34 0.12" numOctaves="3" seed="127" result="grain"/>
      <feColorMatrix in="grain" type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  2.35 0 0 0 -0.35" result="mask"/>
      <feComposite in="carved" in2="mask" operator="in"/>
    </filter>
    <mask id="a_save_gouge">
      <rect width="128" height="128" fill="#FFF"/>
      <path d="M44 48 L56 46 L56 49 L44 51 Z M43 59 L57 57 L57 60 L43 62 Z M44 70 L56 68 L56 71 L44 73 Z" fill="#000"/>
      <path d="M72 52 L83 54 L82 57 L71 55 Z M72 64 L84 66 L83 69 L71 67 Z" fill="#000"/>
      <path d="M31 94 L95 92 L95 96 L31 98 Z M38 102 L60 101 L60 105 L38 106 Z M68 101 L89 100 L89 104 L68 105 Z M59 95 L63 95 L63 111 L59 111 Z" fill="#000"/>
    </mask>
  </defs>
  <g filter="url(#a_save_plate)">
    <g transform="translate(2.5, 2.0)" mask="url(#a_save_gouge)">
      <path d="M21 89 L106 87 L109 114 L19 116 Z" fill="#CF402E"/>
    </g>
    <g transform="translate(-2.4, 2.2)" mask="url(#a_save_gouge)">
      <path d="M40 38 L88 37 L92 84 L36 85 Z" fill="#D2A665"/>
      <path d="M64 38 L88 37 L92 84 L64 85 Z" fill="#C47454"/>
    </g>
    <g transform="translate(2.0, -1.6)">
      <path d="M51 37 C48 24 54 14 64 14 C74 14 80 24 77 37 Z" fill="#C97A5A"/>
    </g>
  </g>
  <g filter="url(#a_save_ink)">
    <g mask="url(#a_save_gouge)">
      <path d="M22 88 L106 86 L109 115 L19 117 Z M26 92 L24 112 L103 110 L101 90 Z" fill="#9E2C1F"/>
    </g>
    <path d="M50 35 C47 22 53 11 64 11 C75 11 81 22 78 35 L91 35 L95 87 L33 88 L37 36 Z M56 35 L72 35 C74 25 70 17 64 17 C58 17 54 25 56 35 Z M42 41 L39 82 L89 81 L86 40 Z" fill="#2B2118"/>
    <circle cx="64" cy="25" r="4.2" fill="#2B2118"/>
    <path d="M62 39 L66 39 L66 82 L62 82 Z M47 50 L80 49 L81 73 L46 74 Z M51 54 L50 70 L77 69 L76 53 Z" fill="#2B2118"/>
    <path d="M54 58 L72 58 L72 62 L54 62 Z M61 54 L65 54 L65 69 L61 69 Z" fill="#2B2118"/>
    <path d="M14 54 L23 51 L24 54 L15 57 Z M13 66 L22 65 L22 68 L13 69 Z M104 51 L113 54 L112 57 L103 54 Z M105 64 L114 65 L114 68 L105 67 Z M17 27 L25 31 L23 34 L15 30 Z M102 29 L110 25 L112 28 L104 32 Z" fill="#2B2118" opacity="0.72"/>
  </g>
</svg>`
};
