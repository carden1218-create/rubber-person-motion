window.ICONOPT = window.ICONOPT || {};
window.ICONOPT.B = {
  body: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128">
  <defs>
    <filter id="b_body_wash" x="-14%" y="-14%" width="128%" height="128%">
      <feTurbulence type="fractalNoise" baseFrequency="0.045" numOctaves="3" seed="12" result="w1"/>
      <feDisplacementMap in="SourceGraphic" in2="w1" scale="5.5" xChannelSelector="R" yChannelSelector="G" result="bleed"/>
      <feGaussianBlur in="bleed" stdDeviation="1.4" result="soft"/>
      <feTurbulence type="fractalNoise" baseFrequency="0.22" numOctaves="3" seed="19" result="gran"/>
      <feColorMatrix in="gran" type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  1.4 0 0 0 0.15" result="gmask"/>
      <feComposite in="soft" in2="gmask" operator="in"/>
    </filter>
    <filter id="b_body_brush" x="-10%" y="-10%" width="120%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency="0.09 0.28" numOctaves="3" seed="24" result="dry"/>
      <feDisplacementMap in="SourceGraphic" in2="dry" scale="1.9" xChannelSelector="R" yChannelSelector="G" result="rough"/>
      <feColorMatrix in="dry" type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  2.7 0 0 0 -0.45" result="feibai"/>
      <feComposite in="rough" in2="feibai" operator="in"/>
    </filter>
    <filter id="b_body_seal" x="-12%" y="-12%" width="124%" height="124%">
      <feTurbulence type="fractalNoise" baseFrequency="0.26" numOctaves="2" seed="31" result="s"/>
      <feDisplacementMap in="SourceGraphic" in2="s" scale="1.2" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
  </defs>
  <g opacity="0.26">
    <path d="M12 29 C26 27 38 30 50 28 M79 18 C92 17 104 20 116 18 M15 96 C29 94 42 98 54 95 M84 85 C96 84 108 87 118 85" stroke="#B69870" stroke-width="0.9" fill="none" stroke-linecap="round"/>
    <path d="M22 52 C27 51 31 53 36 52 M96 44 C103 43 108 45 113 44 M64 118 C75 117 85 119 94 117" stroke="#C5A87E" stroke-width="0.8" fill="none" stroke-linecap="round"/>
  </g>
  <g filter="url(#b_body_wash)">
    <path d="M47 16 C56 9 72 10 80 18 C85 26 83 39 76 47 L99 56 C108 69 112 87 113 102 L97 105 L88 79 L85 115 L41 116 L39 80 L29 105 L14 100 C17 83 22 65 31 55 L50 47 C45 38 43 24 47 16 Z" fill="#EC8A9C" opacity="0.62"/>
    <path d="M51 15 L65 11 L78 16 L81 30 L75 45 L93 55 L106 82 L108 99 L98 100 L89 75 L84 112 L44 112 L40 74 L30 99 L20 97 L25 76 L35 56 L53 48 L47 36 Z" fill="#DF6C82" opacity="0.74"/>
    <path d="M64 13 L77 18 L80 32 L74 45 L64 46 Z M64 51 L91 57 L104 82 L107 98 L98 99 L88 74 L83 111 L64 112 Z" fill="#C44D67" opacity="0.52"/>
    <path d="M35 113 C48 110 78 110 92 114 C86 119 42 119 35 113 Z" fill="#B89B75" opacity="0.35"/>
  </g>
  <ellipse cx="56" cy="29" rx="5.5" ry="6.6" fill="#FFF9EE"/>
  <ellipse cx="72" cy="29" rx="5.4" ry="6.5" fill="#FFF9EE"/>
  <circle cx="56.5" cy="29.5" r="2.9" fill="#3B5F82"/>
  <circle cx="72.5" cy="29.5" r="2.8" fill="#3B5F82"/>
  <g filter="url(#b_body_brush)">
    <path d="M50 15 C56 10 71 10 78 15 C82 21 83 34 78 43 L73 48 L70 46 C75 40 78 30 76 21 C72 14 58 13 52 19 C48 25 48 35 53 43 L50 45 C45 36 44 22 50 15 Z" fill="#2E2620"/>
    <path d="M51 47 C43 50 35 53 31 58 C25 68 20 84 17 100 L22 101 C25 86 29 70 35 61 C39 56 46 53 53 50 Z" fill="#2E2620"/>
    <path d="M74 47 C82 50 91 53 96 59 C103 69 107 84 110 101 L105 102 C102 86 98 72 92 62 C87 56 80 53 72 50 Z" fill="#2E2620"/>
    <path d="M39 74 C36 84 33 93 29 103 L24 101 C28 91 32 82 36 72 Z M89 74 C92 84 95 93 99 102 L103 101 C99 91 96 81 92 71 Z" fill="#2E2620"/>
    <path d="M41 69 C42 84 42 99 42 114 L46 114 C46 99 46 84 44 69 Z M85 69 C85 84 85 99 84 114 L80 114 C81 99 81 84 82 69 Z" fill="#2E2620"/>
    <path d="M40 112 C54 110 73 110 86 112 L85 116 C72 114 55 114 41 116 Z" fill="#2E2620"/>
    <path d="M63 14 C64 25 64 36 63 46 L65 46 C66 36 66 25 65 14 Z M63 51 C64 71 64 92 63 111 L65 111 C66 92 66 71 65 51 Z" fill="#3D3229" opacity="0.72"/>
    <path d="M47 67 C57 64 70 64 81 67 L80 69 C70 66 57 66 47 69 Z M46 88 C57 85 71 85 81 88 L81 90 C70 87 57 87 46 90 Z" fill="#3D3229" opacity="0.68"/>
    <path d="M52 24 C55 21 60 22 61 26 C62 31 60 35 56 35 C52 35 50 31 51 26 M53 26 C52 30 53 33 56 33 C59 33 60 30 59 26 C58 23 54 23 53 26 Z" fill="#2A221C"/>
    <path d="M68 24 C71 21 76 22 77 26 C78 31 76 35 72 35 C68 35 66 31 67 26 M69 26 C68 30 69 33 72 33 C75 33 76 30 75 26 C74 23 70 23 69 26 Z" fill="#2A221C"/>
    <circle cx="56.5" cy="29.5" r="1.4" fill="#1F1914"/>
    <circle cx="72.5" cy="29.5" r="1.4" fill="#1F1914"/>
  </g>
  <g filter="url(#b_body_seal)" transform="translate(101, 14) rotate(4)">
    <rect x="0" y="0" width="12" height="13" rx="1.4" fill="#C93B2B" opacity="0.9"/>
    <path d="M3 3 L9 3 M6 3 L6 10 M3.5 6.5 L8.5 6.5 M3 10 L9 10" stroke="#FFF6E6" stroke-width="1.1" fill="none"/>
  </g>
</svg>`,

  hair: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128">
  <defs>
    <filter id="b_hair_wash" x="-14%" y="-14%" width="128%" height="128%">
      <feTurbulence type="fractalNoise" baseFrequency="0.048" numOctaves="3" seed="42" result="w1"/>
      <feDisplacementMap in="SourceGraphic" in2="w1" scale="5.0" xChannelSelector="R" yChannelSelector="G" result="bleed"/>
      <feGaussianBlur in="bleed" stdDeviation="1.5" result="soft"/>
      <feTurbulence type="fractalNoise" baseFrequency="0.20" numOctaves="3" seed="47" result="gran"/>
      <feColorMatrix in="gran" type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  1.4 0 0 0 0.16" result="gmask"/>
      <feComposite in="soft" in2="gmask" operator="in"/>
    </filter>
    <filter id="b_hair_brush" x="-10%" y="-10%" width="120%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency="0.08 0.30" numOctaves="3" seed="51" result="dry"/>
      <feDisplacementMap in="SourceGraphic" in2="dry" scale="2.0" xChannelSelector="R" yChannelSelector="G" result="rough"/>
      <feColorMatrix in="dry" type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  2.8 0 0 0 -0.48" result="feibai"/>
      <feComposite in="rough" in2="feibai" operator="in"/>
    </filter>
    <filter id="b_hair_seal" x="-12%" y="-12%" width="124%" height="124%">
      <feTurbulence type="fractalNoise" baseFrequency="0.28" numOctaves="2" seed="57" result="s"/>
      <feDisplacementMap in="SourceGraphic" in2="s" scale="1.2" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
  </defs>
  <g opacity="0.26">
    <path d="M10 21 C24 20 35 23 47 21 M84 26 C97 24 107 27 117 25 M16 112 C32 110 44 114 58 112" stroke="#B69870" stroke-width="0.9" fill="none" stroke-linecap="round"/>
  </g>
  <g filter="url(#b_hair_wash)">
    <path d="M21 107 C11 88 14 55 26 35 C38 15 62 10 83 18 C100 25 107 43 101 63 C96 76 86 84 77 87 C84 74 85 56 76 47 C67 38 54 42 49 54 C44 67 48 87 38 103 C33 111 26 113 21 107 Z" fill="#57524C" opacity="0.46"/>
    <path d="M25 101 C17 84 20 57 31 39 C41 21 63 17 80 23 C94 28 100 43 95 60 C92 70 86 76 80 80 C84 67 84 52 75 44 C66 36 53 40 48 53 C44 65 46 84 37 98 Z" fill="#2F2A25" opacity="0.65"/>
    <path d="M74 62 L111 79 C114 82 114 87 111 91 L99 111 L61 92 L71 67 Z" fill="#D5A45C" opacity="0.62"/>
    <path d="M76 66 L109 81 L106 89 L72 74 Z" fill="#C47751" opacity="0.65"/>
  </g>
  <g filter="url(#b_hair_brush)">
    <path d="M23 110 C12 94 14 63 24 41 C34 19 56 12 78 17 C96 22 105 38 101 58 C98 70 90 79 81 84 L79 80 C86 73 91 63 92 52 C92 38 84 27 72 24 C56 20 40 28 32 45 C23 63 22 86 29 103 Z" fill="#211C18"/>
    <path d="M35 108 C43 97 44 82 44 68 C44 52 50 40 62 37 C72 34 81 40 84 50 C86 58 84 68 79 76 L76 74 C79 66 80 57 77 50 C74 43 66 41 60 44 C52 48 50 58 50 71 C50 85 48 99 39 111 Z" fill="#251F1A"/>
    <path d="M28 96 C26 76 29 53 40 38 C49 26 64 21 77 26 L75 30 C64 26 52 31 44 42 C34 55 32 76 34 95 Z" fill="#2B2520" opacity="0.86"/>
    <path d="M16 113 C22 103 26 93 28 82 L31 84 C29 96 25 107 19 115 Z M31 115 C37 106 41 96 44 85 L47 87 C44 98 40 109 34 117 Z M42 109 C47 101 50 93 52 84 L54 86 C52 95 49 104 44 111 Z" fill="#26201B"/>
    <path d="M51 34 C59 29 70 29 79 35 L77 38 C69 33 60 33 52 37 Z M84 44 C88 52 88 61 84 70 L81 69 C84 61 84 53 81 46 Z" fill="#2A241F" opacity="0.78"/>
    <path d="M74 61 L113 79 C116 82 115 86 112 91 L107 88 C109 85 110 83 108 82 L75 67 L70 76 L67 74 Z" fill="#3B2E22"/>
    <path d="M73 74 L106 89 L104 92 L71 77 Z" fill="#3B2E22"/>
    <path d="M71 78 L63 94 L66 95 L74 79 Z M79 82 L71 98 L74 99 L82 83 Z M87 86 L79 102 L82 103 L90 87 Z M95 90 L87 106 L90 107 L98 91 Z M103 93 L95 109 L98 110 L106 94 Z" fill="#3B2E22"/>
  </g>
  <g filter="url(#b_hair_seal)" transform="translate(13, 15) rotate(-5)">
    <rect x="0" y="0" width="12" height="12" rx="1.2" fill="#C93B2B" opacity="0.9"/>
    <path d="M3 4 L9 4 M3 8 L9 8 M4.5 2.5 L4.5 9.5 M7.5 2.5 L7.5 9.5" stroke="#FFF6E6" stroke-width="1.0" fill="none"/>
  </g>
</svg>`,

  top: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128">
  <defs>
    <filter id="b_top_wash" x="-14%" y="-14%" width="128%" height="128%">
      <feTurbulence type="fractalNoise" baseFrequency="0.045" numOctaves="3" seed="62" result="w1"/>
      <feDisplacementMap in="SourceGraphic" in2="w1" scale="5.5" xChannelSelector="R" yChannelSelector="G" result="bleed"/>
      <feGaussianBlur in="bleed" stdDeviation="1.5" result="soft"/>
      <feTurbulence type="fractalNoise" baseFrequency="0.21" numOctaves="3" seed="67" result="gran"/>
      <feColorMatrix in="gran" type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  1.4 0 0 0 0.16" result="gmask"/>
      <feComposite in="soft" in2="gmask" operator="in"/>
    </filter>
    <filter id="b_top_brush" x="-10%" y="-10%" width="120%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency="0.09 0.27" numOctaves="3" seed="71" result="dry"/>
      <feDisplacementMap in="SourceGraphic" in2="dry" scale="1.9" xChannelSelector="R" yChannelSelector="G" result="rough"/>
      <feColorMatrix in="dry" type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  2.7 0 0 0 -0.45" result="feibai"/>
      <feComposite in="rough" in2="feibai" operator="in"/>
    </filter>
    <filter id="b_top_seal" x="-12%" y="-12%" width="124%" height="124%">
      <feTurbulence type="fractalNoise" baseFrequency="0.27" numOctaves="2" seed="73" result="s"/>
      <feDisplacementMap in="SourceGraphic" in2="s" scale="1.2" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
  </defs>
  <g opacity="0.26">
    <path d="M12 24 C25 22 36 25 46 23 M86 19 C98 18 109 21 118 19 M14 107 C26 105 37 108 48 106" stroke="#B69870" stroke-width="0.9" fill="none" stroke-linecap="round"/>
  </g>
  <g filter="url(#b_top_wash)">
    <path d="M46 19 C56 12 73 12 83 20 L91 32 L108 42 L117 88 L98 92 L92 64 L91 114 L35 114 L35 65 L28 92 L10 87 L21 41 L39 32 Z" fill="#6E9474" opacity="0.56"/>
    <path d="M49 21 C57 16 71 16 79 21 L86 34 L103 44 L112 86 L99 88 L90 58 L89 110 L39 110 L38 59 L28 88 L16 84 L25 43 L42 34 Z" fill="#466F52" opacity="0.72"/>
    <path d="M67 36 L89 44 L89 109 L65 109 Z M91 45 L103 46 L111 85 L99 87 Z M43 76 L84 76 L86 98 L42 98 Z" fill="#2B4B36" opacity="0.52"/>
    <path d="M51 27 C57 22 71 22 77 27 L72 41 C66 44 61 44 55 41 Z" fill="#D8AC63" opacity="0.78"/>
  </g>
  <g filter="url(#b_top_brush)">
    <path d="M47 19 C56 12 73 12 82 19 L89 30 L85 32 L78 22 C71 17 57 17 50 22 L43 32 L39 30 Z" fill="#2A231C"/>
    <path d="M41 31 C34 35 27 38 22 43 C18 57 15 72 13 88 L18 89 C20 73 23 59 27 46 C31 41 37 38 43 35 Z" fill="#2A231C"/>
    <path d="M87 31 C94 35 101 38 106 43 C110 57 113 72 115 88 L110 89 C108 74 105 59 101 46 C97 41 91 38 85 35 Z" fill="#2A231C"/>
    <path d="M36 56 C33 67 31 78 28 89 L23 88 C26 77 29 66 32 55 Z M92 56 C95 67 97 78 100 89 L105 88 C102 77 99 66 96 55 Z" fill="#2A231C"/>
    <path d="M37 59 C37 76 37 94 37 112 L41 112 C41 94 41 76 40 59 Z M91 59 C91 76 91 94 90 112 L86 112 C87 94 87 76 88 59 Z" fill="#2A231C"/>
    <path d="M36 110 C53 108 74 108 91 110 L90 114 C74 112 53 112 37 114 Z" fill="#2A231C"/>
    <path d="M50 28 C57 21 71 21 78 28 L73 42 C67 46 60 46 54 42 Z M54 29 L57 39 C61 42 66 42 70 39 L74 29 C69 25 59 25 54 29 Z" fill="#2A231C"/>
    <path d="M56 41 C55 49 55 57 54 64 L57 64 C58 57 58 49 59 41 Z M70 41 C71 49 71 57 72 65 L69 65 C68 57 68 49 67 41 Z" fill="#A97834"/>
    <path d="M44 75 C57 74 71 74 84 75 L87 98 L41 98 Z M47 78 L44 95 L83 95 L81 78 Z" fill="#2A231C" opacity="0.88"/>
    <path d="M40 102 C56 101 72 101 88 102 L88 105 C72 104 56 104 40 105 Z M15 82 L27 85 L26 88 L14 85 Z M101 85 L113 82 L114 85 L102 88 Z" fill="#2A231C" opacity="0.82"/>
    <path d="M46 50 C52 54 57 56 62 56 M82 51 C76 55 71 57 67 57" stroke="#243A2B" stroke-width="1.8" fill="none" stroke-linecap="round" opacity="0.62"/>
  </g>
  <g filter="url(#b_top_seal)" transform="translate(102, 102) rotate(-4)">
    <rect x="0" y="0" width="12" height="13" rx="1.2" fill="#C93B2B" opacity="0.9"/>
    <path d="M3 3.5 L9 3.5 M6 3.5 L6 10 M3.5 9.5 L8.5 9.5" stroke="#FFF6E6" stroke-width="1.1" fill="none"/>
  </g>
</svg>`,

  pants: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128">
  <defs>
    <filter id="b_pants_wash" x="-14%" y="-14%" width="128%" height="128%">
      <feTurbulence type="fractalNoise" baseFrequency="0.045" numOctaves="3" seed="81" result="w1"/>
      <feDisplacementMap in="SourceGraphic" in2="w1" scale="5.2" xChannelSelector="R" yChannelSelector="G" result="bleed"/>
      <feGaussianBlur in="bleed" stdDeviation="1.5" result="soft"/>
      <feTurbulence type="fractalNoise" baseFrequency="0.21" numOctaves="3" seed="85" result="gran"/>
      <feColorMatrix in="gran" type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  1.4 0 0 0 0.16" result="gmask"/>
      <feComposite in="soft" in2="gmask" operator="in"/>
    </filter>
    <filter id="b_pants_brush" x="-10%" y="-10%" width="120%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency="0.09 0.28" numOctaves="3" seed="89" result="dry"/>
      <feDisplacementMap in="SourceGraphic" in2="dry" scale="1.9" xChannelSelector="R" yChannelSelector="G" result="rough"/>
      <feColorMatrix in="dry" type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  2.7 0 0 0 -0.46" result="feibai"/>
      <feComposite in="rough" in2="feibai" operator="in"/>
    </filter>
    <filter id="b_pants_seal" x="-12%" y="-12%" width="124%" height="124%">
      <feTurbulence type="fractalNoise" baseFrequency="0.27" numOctaves="2" seed="93" result="s"/>
      <feDisplacementMap in="SourceGraphic" in2="s" scale="1.2" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
  </defs>
  <g opacity="0.26">
    <path d="M10 34 C22 33 32 35 42 34 M88 28 C100 26 109 29 119 27 M12 96 C23 95 33 97 42 96" stroke="#B69870" stroke-width="0.9" fill="none" stroke-linecap="round"/>
  </g>
  <g filter="url(#b_pants_wash)">
    <path d="M34 15 L93 14 L98 48 L103 113 L73 114 L65 56 L61 56 L53 114 L25 112 L31 48 Z" fill="#5D87AD" opacity="0.56"/>
    <path d="M36 16 L90 16 L95 48 L99 102 L74 103 L65 54 L61 54 L52 103 L28 102 L33 48 Z" fill="#3D678F" opacity="0.72"/>
    <path d="M64 16 L90 16 L95 48 L99 101 L74 102 L65 54 Z M35 44 L46 44 L43 101 L29 100 Z" fill="#264766" opacity="0.48"/>
    <path d="M27 101 L54 102 L53 112 L26 111 Z M73 102 L100 101 L101 112 L74 113 Z" fill="#F2E4C8" opacity="0.88"/>
  </g>
  <g filter="url(#b_pants_brush)">
    <path d="M34 14 C53 12 73 12 92 14 L92 18 C73 16 53 16 34 18 Z" fill="#27221D"/>
    <path d="M34 15 C31 35 28 74 24 112 L29 113 C33 74 35 36 38 16 Z" fill="#27221D"/>
    <path d="M90 15 C94 36 97 74 102 112 L97 113 C93 74 90 36 86 16 Z" fill="#27221D"/>
    <path d="M61 54 C58 73 55 93 52 113 L48 112 C51 92 54 72 58 53 Z M65 54 C69 73 72 93 76 113 L72 114 C68 93 65 73 62 54 Z" fill="#27221D"/>
    <path d="M25 110 C35 111 44 111 53 110 L53 114 C44 115 35 115 25 114 Z M72 111 C82 111 91 111 101 110 L101 114 C91 115 82 115 72 115 Z" fill="#27221D"/>
    <path d="M35 25 C53 24 73 24 91 25 L91 28 C73 27 53 27 35 28 Z" fill="#A9743A"/>
    <circle cx="64" cy="21" r="3.2" fill="#B57D3E"/>
    <path d="M63 26 C63 35 63 44 63 53 L66 53 C66 44 66 35 66 26 Z M66 31 C71 34 72 41 67 48 L65 46 C69 41 68 36 65 34 Z" fill="#2A241E"/>
    <path d="M36 33 C43 35 47 41 46 49 L43 48 C44 42 41 38 35 36 Z M90 33 C83 35 79 41 80 49 L83 48 C82 42 85 38 91 36 Z" fill="#2A241E"/>
    <path d="M27 100 C36 101 45 101 54 101 L54 104 C45 104 36 104 27 103 Z M73 101 C82 101 91 101 100 100 L100 103 C91 104 82 104 73 104 Z" fill="#2A241E" opacity="0.86"/>
    <path d="M37 64 C43 62 49 62 53 64 M36 78 C42 77 48 77 51 79 M75 65 C81 63 87 63 91 65 M76 80 C82 79 88 79 92 81" stroke="#223C55" stroke-width="1.8" fill="none" stroke-linecap="round" opacity="0.65"/>
  </g>
  <g filter="url(#b_pants_seal)" transform="translate(105, 16) rotate(5)">
    <rect x="0" y="0" width="11" height="13" rx="1.2" fill="#C93B2B" opacity="0.9"/>
    <path d="M2.5 3.5 L8.5 3.5 M5.5 3.5 L5.5 10 M3 7 L8 7" stroke="#FFF6E6" stroke-width="1.0" fill="none"/>
  </g>
</svg>`,

  color: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128">
  <defs>
    <filter id="b_color_wash" x="-14%" y="-14%" width="128%" height="128%">
      <feTurbulence type="fractalNoise" baseFrequency="0.048" numOctaves="3" seed="102" result="w1"/>
      <feDisplacementMap in="SourceGraphic" in2="w1" scale="5.5" xChannelSelector="R" yChannelSelector="G" result="bleed"/>
      <feGaussianBlur in="bleed" stdDeviation="1.6" result="soft"/>
      <feTurbulence type="fractalNoise" baseFrequency="0.21" numOctaves="3" seed="107" result="gran"/>
      <feColorMatrix in="gran" type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  1.4 0 0 0 0.16" result="gmask"/>
      <feComposite in="soft" in2="gmask" operator="in"/>
    </filter>
    <filter id="b_color_brush" x="-10%" y="-10%" width="120%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency="0.09 0.28" numOctaves="3" seed="111" result="dry"/>
      <feDisplacementMap in="SourceGraphic" in2="dry" scale="1.9" xChannelSelector="R" yChannelSelector="G" result="rough"/>
      <feColorMatrix in="dry" type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  2.7 0 0 0 -0.46" result="feibai"/>
      <feComposite in="rough" in2="feibai" operator="in"/>
    </filter>
    <filter id="b_color_seal" x="-12%" y="-12%" width="124%" height="124%">
      <feTurbulence type="fractalNoise" baseFrequency="0.27" numOctaves="2" seed="115" result="s"/>
      <feDisplacementMap in="SourceGraphic" in2="s" scale="1.2" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
  </defs>
  <g opacity="0.26">
    <path d="M12 22 C24 20 35 23 45 21 M84 114 C96 112 108 115 118 113 M10 88 C18 87 24 89 31 88" stroke="#B69870" stroke-width="0.9" fill="none" stroke-linecap="round"/>
  </g>
  <g filter="url(#b_color_wash)">
    <path d="M55 24 C84 22 108 41 107 69 C106 95 87 110 62 107 C48 105 43 97 34 96 C21 95 13 82 14 65 C15 41 31 26 55 24 Z" fill="#E3C794" opacity="0.62"/>
    <path d="M56 29 C81 27 101 44 100 68 C99 90 83 102 62 100 C49 99 44 91 35 90 C25 89 19 79 20 65 C21 44 35 30 56 29 Z" fill="#F3E5C8" opacity="0.72"/>
    <circle cx="36" cy="56" r="11.5" fill="#D44A34" opacity="0.80"/>
    <circle cx="59" cy="41" r="10.5" fill="#5D8C67" opacity="0.78"/>
    <circle cx="84" cy="49" r="10.0" fill="#3D698F" opacity="0.78"/>
    <circle cx="46" cy="79" r="10.0" fill="#DDA03B" opacity="0.82"/>
    <path d="M62 71 L70 77 C63 86 55 93 43 97 C48 86 55 77 62 71 Z" fill="#CF402E" opacity="0.82"/>
    <path d="M111 16 L118 22 L70 76 L62 70 Z" fill="#C98A54" opacity="0.75"/>
  </g>
  <circle cx="84" cy="84" r="8.2" fill="#FFF8ED"/>
  <g filter="url(#b_color_brush)">
    <path d="M55 22 C85 20 110 39 109 68 C108 95 89 111 63 108 C49 106 43 98 34 97 C20 96 12 83 13 65 C14 40 31 24 55 22 Z M56 26 C34 28 18 42 17 65 C16 80 23 92 35 93 C46 94 51 102 63 104 C86 106 104 92 105 68 C106 42 84 24 56 26 Z" fill="#332920"/>
    <path d="M84 74 C90 74 95 79 94 85 C93 91 88 94 82 93 C76 92 73 87 74 81 C75 76 79 74 84 74 Z M84 77 C80 77 77 80 77 84 C77 88 80 90 84 90 C88 90 91 87 91 83 C91 80 88 77 84 77 Z" fill="#332920"/>
    <path d="M112 13 L120 20 L71 77 L62 69 Z M112 18 L68 69 L71 72 L115 20 Z" fill="#2A221B"/>
    <path d="M62 69 L71 77 C64 86 54 93 41 97 C46 86 53 77 62 69 Z M63 75 C57 81 53 86 49 91 C56 88 61 84 66 78 Z" fill="#2A221B"/>
    <path d="M77 51 L86 59 L84 61 L75 53 Z M91 35 L100 43 L98 45 L89 37 Z" fill="#2A221B"/>
    <path d="M29 98 C35 103 43 106 51 107" stroke="#A64030" stroke-width="1.8" fill="none" stroke-linecap="round" opacity="0.65"/>
  </g>
  <g filter="url(#b_color_seal)" transform="translate(12, 102) rotate(-6)">
    <rect x="0" y="0" width="12" height="12" rx="1.2" fill="#C93B2B" opacity="0.9"/>
    <path d="M3 3 L9 3 M3 6 L9 6 M3 9 L9 9 M6 3 L6 9" stroke="#FFF6E6" stroke-width="1.0" fill="none"/>
  </g>
</svg>`,

  save: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128">
  <defs>
    <filter id="b_save_wash" x="-14%" y="-14%" width="128%" height="128%">
      <feTurbulence type="fractalNoise" baseFrequency="0.048" numOctaves="3" seed="121" result="w1"/>
      <feDisplacementMap in="SourceGraphic" in2="w1" scale="5.2" xChannelSelector="R" yChannelSelector="G" result="bleed"/>
      <feGaussianBlur in="bleed" stdDeviation="1.5" result="soft"/>
      <feTurbulence type="fractalNoise" baseFrequency="0.22" numOctaves="3" seed="127" result="gran"/>
      <feColorMatrix in="gran" type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  1.4 0 0 0 0.16" result="gmask"/>
      <feComposite in="soft" in2="gmask" operator="in"/>
    </filter>
    <filter id="b_save_brush" x="-10%" y="-10%" width="120%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency="0.09 0.28" numOctaves="3" seed="131" result="dry"/>
      <feDisplacementMap in="SourceGraphic" in2="dry" scale="1.9" xChannelSelector="R" yChannelSelector="G" result="rough"/>
      <feColorMatrix in="dry" type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  2.7 0 0 0 -0.46" result="feibai"/>
      <feComposite in="rough" in2="feibai" operator="in"/>
    </filter>
    <filter id="b_save_seal" x="-12%" y="-12%" width="124%" height="124%">
      <feTurbulence type="fractalNoise" baseFrequency="0.28" numOctaves="2" seed="137" result="s"/>
      <feDisplacementMap in="SourceGraphic" in2="s" scale="1.2" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
  </defs>
  <g opacity="0.26">
    <path d="M12 28 C25 26 36 29 47 27 M86 24 C98 23 109 26 118 24 M14 78 C24 77 32 79 40 78" stroke="#B69870" stroke-width="0.9" fill="none" stroke-linecap="round"/>
  </g>
  <g filter="url(#b_save_wash)">
    <path d="M19 88 L108 86 L111 115 L17 117 Z" fill="#D54532" opacity="0.72"/>
    <path d="M24 91 L103 90 L105 112 L22 113 Z" fill="#C43322" opacity="0.65"/>
    <path d="M39 38 L89 37 L93 84 L35 85 Z" fill="#D7AC6C" opacity="0.70"/>
    <path d="M64 38 L89 37 L93 84 L64 85 Z" fill="#C47855" opacity="0.58"/>
    <path d="M51 37 C48 24 54 14 64 14 C74 14 80 24 77 37 Z" fill="#CA7F5C" opacity="0.76"/>
  </g>
  <g filter="url(#b_save_brush)">
    <path d="M23 90 L104 88 L107 114 L20 116 Z M27 93 L25 112 L102 110 L100 92 Z" fill="#9E2A1D"/>
    <path d="M35 97 L93 96 L93 99 L35 100 Z M41 104 L59 104 L59 107 L41 107 Z M68 103 L87 103 L87 106 L68 106 Z M61 95 L65 95 L65 110 L61 110 Z" fill="#FFF5E4" opacity="0.9"/>
    <path d="M51 36 C48 23 54 12 64 12 C74 12 80 23 77 36 L90 36 L94 86 L34 87 L38 37 Z M55 36 L73 36 C75 25 70 16 64 16 C58 16 53 25 55 36 Z M41 40 L38 83 L90 82 L87 39 Z" fill="#2E241C"/>
    <circle cx="64" cy="25" r="3.8" fill="#2E241C"/>
    <path d="M48 49 L80 48 L81 73 L47 74 Z M51 52 L50 70 L78 69 L77 51 Z" fill="#3B2E24" opacity="0.85"/>
    <path d="M55 58 L73 58 L73 61 L55 61 Z M62 53 L65 53 L65 69 L62 69 Z" fill="#3B2E24" opacity="0.82"/>
    <path d="M16 117 C39 114 85 114 112 117" stroke="#A83A2A" stroke-width="1.6" fill="none" stroke-linecap="round" opacity="0.55"/>
  </g>
  <g filter="url(#b_save_seal)" transform="translate(103, 15) rotate(6)">
    <rect x="0" y="0" width="12" height="12" rx="1.2" fill="#C93B2B" opacity="0.9"/>
    <path d="M3 3.5 L9 3.5 M6 3.5 L6 9.5 M3.5 6.5 L8.5 6.5" stroke="#FFF6E6" stroke-width="1.0" fill="none"/>
  </g>
</svg>`
};
