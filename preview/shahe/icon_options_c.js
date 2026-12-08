window.ICONOPT = window.ICONOPT || {};
window.ICONOPT.C = {
  body: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128">
  <defs>
    <filter id="c_body_shadow" x="-14%" y="-14%" width="128%" height="128%">
      <feDropShadow dx="2.5" dy="4.5" stdDeviation="3.0" flood-color="#3E2A1A" flood-opacity="0.34"/>
    </filter>
    <filter id="c_body_carve" x="-8%" y="-8%" width="116%" height="116%">
      <feTurbulence type="fractalNoise" baseFrequency="0.09 0.36" numOctaves="3" seed="14" result="wood"/>
      <feDiffuseLighting in="wood" surfaceScale="2.4" diffuseConstant="1.18" lighting-color="#FFF5E2" result="lit">
        <feDistantLight azimuth="225" elevation="56"/>
      </feDiffuseLighting>
      <feComposite in="lit" in2="SourceAlpha" operator="in" result="litClip"/>
      <feBlend in="SourceGraphic" in2="litClip" mode="multiply"/>
    </filter>
    <filter id="c_body_glaze" x="-15%" y="-15%" width="130%" height="130%">
      <feGaussianBlur in="SourceAlpha" stdDeviation="1.0" result="b"/>
      <feSpecularLighting in="b" surfaceScale="3.2" specularConstant="1.0" specularExponent="22" lighting-color="#FFFDF8" result="spec">
        <feDistantLight azimuth="225" elevation="60"/>
      </feSpecularLighting>
      <feComposite in="spec" in2="SourceAlpha" operator="in" result="sClip"/>
      <feComposite in="SourceGraphic" in2="sClip" operator="arithmetic" k1="0" k2="1" k3="0.85" k4="0"/>
    </filter>
  </defs>
  <g filter="url(#c_body_shadow)">
    <g filter="url(#c_body_carve)">
      <path d="M51 12 L64 9 L77 12 L83 25 L80 41 L74 47 L95 55 L108 79 L112 103 L96 107 L88 80 L85 116 L43 116 L40 80 L32 107 L16 103 L20 79 L33 55 L54 47 L48 41 L45 25 Z" fill="#A94258"/>
      <path d="M51 12 L64 9 L64 46 L54 46 L48 40 L45 25 Z" fill="#F08A9D"/>
      <path d="M64 9 L77 12 L82 25 L79 40 L74 46 L64 46 Z" fill="#D45F77"/>
      <path d="M47 25 L64 22 L64 36 L49 38 Z" fill="#F599AA"/>
      <path d="M64 22 L81 25 L79 38 L64 36 Z" fill="#C9526B"/>
      <path d="M54 47 L64 47 L64 67 L44 68 L34 56 Z" fill="#EE8397"/>
      <path d="M64 47 L74 47 L94 56 L84 68 L64 67 Z" fill="#CD5770"/>
      <path d="M44 68 L64 67 L64 88 L43 88 Z" fill="#E6758B"/>
      <path d="M64 67 L84 68 L85 88 L64 88 Z" fill="#BE4B64"/>
      <path d="M43 88 L64 88 L64 114 L44 114 Z" fill="#DC687E"/>
      <path d="M64 88 L85 88 L84 114 L64 114 Z" fill="#B14058"/>
      <path d="M34 56 L44 68 L40 79 L31 105 L18 101 L22 78 Z" fill="#E97B90"/>
      <path d="M22 78 L33 77 L30 104 L18 101 Z" fill="#D56278"/>
      <path d="M94 56 L106 78 L110 101 L97 105 L88 79 L84 68 Z" fill="#BE4B64"/>
      <path d="M96 77 L106 78 L110 101 L97 105 Z" fill="#A63A52"/>
      <path d="M51 12 L64 9 L77 12 L75 15 L64 12 L53 15 Z M34 56 L54 47 L55 50 L37 58 Z M22 78 L34 56 L36 58 L25 79 Z" fill="#FAD0D7" opacity="0.72"/>
      <path d="M63 11 L65 11 L65 45 L63 45 Z M63 48 L65 48 L65 114 L63 114 Z M44 67 L84 67 L84 69 L44 69 Z M43 87 L85 87 L85 89 L43 89 Z" fill="#7D2A3D" opacity="0.45"/>
      <path d="M49 58 L57 56 M48 76 L58 74 M69 75 L79 77 M49 98 L58 96 M70 97 L79 99" stroke="#FAD0D7" stroke-width="1.0" opacity="0.42" stroke-linecap="round"/>
    </g>
    <g filter="url(#c_body_glaze)">
      <ellipse cx="56" cy="29" rx="5.8" ry="6.8" fill="#5D2432"/>
      <ellipse cx="72" cy="29" rx="5.7" ry="6.7" fill="#5D2432"/>
      <ellipse cx="56" cy="28.6" rx="4.9" ry="5.9" fill="#FFF8EB"/>
      <ellipse cx="72" cy="28.6" rx="4.8" ry="5.8" fill="#FFF8EB"/>
      <circle cx="56.5" cy="29.2" r="2.8" fill="#355B82"/>
      <circle cx="72.5" cy="29.2" r="2.7" fill="#355B82"/>
      <circle cx="56.5" cy="29.2" r="1.3" fill="#1E2C3A"/>
      <circle cx="72.5" cy="29.2" r="1.3" fill="#1E2C3A"/>
    </g>
    <circle cx="54.8" cy="27.2" r="1.1" fill="#FFFFFF"/>
    <circle cx="70.8" cy="27.2" r="1.1" fill="#FFFFFF"/>
  </g>
</svg>`,

  hair: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128">
  <defs>
    <filter id="c_hair_shadow" x="-14%" y="-14%" width="128%" height="128%">
      <feDropShadow dx="2.5" dy="4.5" stdDeviation="3.0" flood-color="#352516" flood-opacity="0.36"/>
    </filter>
    <filter id="c_hair_ebony" x="-8%" y="-8%" width="116%" height="116%">
      <feTurbulence type="fractalNoise" baseFrequency="0.14 0.32" numOctaves="3" seed="26" result="grain"/>
      <feDiffuseLighting in="grain" surfaceScale="2.6" diffuseConstant="1.18" lighting-color="#FFF2DC" result="lit">
        <feDistantLight azimuth="220" elevation="54"/>
      </feDiffuseLighting>
      <feComposite in="lit" in2="SourceAlpha" operator="in" result="litClip"/>
      <feBlend in="SourceGraphic" in2="litClip" mode="multiply" result="wood"/>
      <feGaussianBlur in="SourceAlpha" stdDeviation="1.4" result="bevel"/>
      <feSpecularLighting in="bevel" surfaceScale="3.2" specularConstant="0.72" specularExponent="20" lighting-color="#FFE9C7" result="spec">
        <feDistantLight azimuth="225" elevation="52"/>
      </feSpecularLighting>
      <feComposite in="spec" in2="SourceAlpha" operator="in" result="sClip"/>
      <feComposite in="wood" in2="sClip" operator="arithmetic" k1="0" k2="1" k3="0.6" k4="0"/>
    </filter>
    <filter id="c_hair_boxwood" x="-8%" y="-8%" width="116%" height="116%">
      <feTurbulence type="fractalNoise" baseFrequency="0.38 0.12" numOctaves="3" seed="33" result="grain"/>
      <feDiffuseLighting in="grain" surfaceScale="2.2" diffuseConstant="1.18" lighting-color="#FFF5E2" result="lit">
        <feDistantLight azimuth="225" elevation="56"/>
      </feDiffuseLighting>
      <feComposite in="lit" in2="SourceAlpha" operator="in" result="litClip"/>
      <feBlend in="SourceGraphic" in2="litClip" mode="multiply"/>
    </filter>
  </defs>
  <g filter="url(#c_hair_shadow)">
    <g filter="url(#c_hair_ebony)">
      <path d="M22 109 C11 92 13 61 23 39 C34 17 57 10 78 15 C98 20 107 38 102 59 C99 72 90 80 80 86 L76 77 C83 68 85 56 79 47 C72 38 59 40 52 50 C45 61 48 79 43 94 C39 107 30 115 22 109 Z" fill="#3B2E26"/>
      <path d="M25 103 C17 87 19 60 28 41 C37 22 57 16 75 20 C91 24 98 39 95 57 C92 67 86 74 79 79 C84 68 84 54 77 45 C70 36 56 38 50 49 C44 60 46 78 41 92 C37 103 30 108 25 103 Z" fill="#2A201A"/>
      <path d="M29 94 C24 75 27 50 38 35 C49 21 66 18 81 24 L78 29 C65 24 51 27 42 39 C32 52 30 74 34 93 Z" fill="#5B483B"/>
      <path d="M38 83 C36 66 40 48 51 38 C60 30 73 29 84 36 L81 40 C72 35 62 36 54 43 C45 51 42 66 43 82 Z" fill="#4D3C31"/>
      <path d="M21 75 C21 56 26 39 36 27 C46 16 61 13 76 17 L74 20 C61 17 48 20 39 30 C30 41 25 57 25 75 Z" fill="#78604F" opacity="0.68"/>
      <path d="M17 112 C22 103 26 93 28 84 L32 86 C29 97 25 107 20 114 Z M32 114 C38 105 42 95 45 84 L49 86 C46 98 41 108 35 116 Z" fill="#2A201A"/>
    </g>
    <g filter="url(#c_hair_boxwood)">
      <path d="M74 61 L113 79 C116 81 116 86 113 91 L101 113 L95 110 L103 94 L100 92 L91 109 L86 106 L94 90 L91 88 L82 105 L77 102 L85 86 L82 84 L73 101 L68 98 L76 82 L73 80 L64 96 L59 93 L70 66 C71 63 72 62 74 61 Z" fill="#B5803D"/>
      <path d="M74 61 L112 79 C114 81 114 85 111 89 L70 70 Z" fill="#E3B66D"/>
      <path d="M71 69 L109 87 L106 92 L68 74 Z" fill="#C97A5A"/>
      <path d="M73 74 L64 94 L61 92 L70 72 Z M81 78 L72 98 L69 96 L78 76 Z M89 82 L80 102 L77 100 L86 80 Z M97 86 L88 106 L85 104 L94 84 Z M105 90 L96 110 L93 108 L102 88 Z" fill="#D9A85B"/>
      <path d="M75 63 L111 80" stroke="#FFF2D6" stroke-width="1.6" stroke-linecap="round" opacity="0.72"/>
      <circle cx="80" cy="70" r="1.5" fill="#7D4A28"/>
      <circle cx="92" cy="76" r="1.5" fill="#7D4A28"/>
      <circle cx="104" cy="81" r="1.5" fill="#7D4A28"/>
    </g>
  </g>
</svg>`,

  top: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128">
  <defs>
    <filter id="c_top_shadow" x="-14%" y="-14%" width="128%" height="128%">
      <feDropShadow dx="2.5" dy="4.2" stdDeviation="2.8" flood-color="#352617" flood-opacity="0.34"/>
    </filter>
    <filter id="c_top_cloth" x="-8%" y="-8%" width="116%" height="116%">
      <feTurbulence type="fractalNoise" baseFrequency="0.45 0.45" numOctaves="3" seed="44" result="weave"/>
      <feDiffuseLighting in="weave" surfaceScale="2.3" diffuseConstant="1.18" lighting-color="#FFF6E5" result="lit">
        <feDistantLight azimuth="225" elevation="56"/>
      </feDiffuseLighting>
      <feComposite in="lit" in2="SourceAlpha" operator="in" result="litClip"/>
      <feBlend in="SourceGraphic" in2="litClip" mode="multiply"/>
    </filter>
  </defs>
  <g filter="url(#c_top_shadow)">
    <g filter="url(#c_top_cloth)">
      <path d="M47 18 C56 10 73 10 82 18 L90 30 L108 40 L118 90 L97 95 L92 67 L92 115 L36 115 L36 67 L31 95 L10 90 L20 40 L38 30 Z" fill="#F2E4C8"/>
      <path d="M49 21 C57 14 71 14 79 21 L86 32 L104 42 L113 87 L98 91 L90 59 L89 111 L39 111 L38 59 L30 91 L15 87 L24 42 L42 32 Z" fill="#4B7556"/>
      <path d="M64 32 L87 37 L89 111 L64 111 Z M90 43 L104 44 L113 87 L98 91 Z" fill="#3B6146"/>
      <path d="M49 27 C56 21 72 21 79 27 L74 42 C67 46 61 46 54 42 Z" fill="#2B4935"/>
      <path d="M44 75 L84 75 L87 99 L41 99 Z" fill="#3E6649"/>
      <path d="M39 102 L89 102 L89 111 L39 111 Z M15 81 L31 85 L30 91 L15 87 Z M97 85 L113 81 L113 87 L98 91 Z" fill="#32543D"/>
    </g>
    <g stroke="#6D9676" stroke-width="1.6" stroke-linecap="round" opacity="0.72">
      <path d="M44 42 L56 48 M43 49 L57 55 M43 56 L58 62 M43 63 L58 69 M46 81 L58 85 M45 88 L58 92"/>
      <path d="M25 50 L36 55 M23 58 L35 63 M20 66 L33 71 M18 74 L31 79"/>
    </g>
    <g stroke="#294532" stroke-width="1.6" stroke-linecap="round" opacity="0.65">
      <path d="M70 48 L84 42 M70 55 L85 49 M69 62 L85 56 M69 69 L85 63 M69 85 L82 81 M69 92 L83 88"/>
      <path d="M93 55 L105 50 M95 63 L107 58 M96 71 L109 66 M98 79 L111 74"/>
    </g>
    <path d="M47 18 C56 10 73 10 82 18 L90 30 L108 40 L118 90 L97 95 L92 67 L92 115 L36 115 L36 67 L31 95 L10 90 L20 40 L38 30 Z" fill="none" stroke="#C99B56" stroke-width="4.2" stroke-dasharray="2.4 3.0" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M47 18 C56 10 73 10 82 18 L90 30 L108 40 L118 90 L97 95 L92 67 L92 115 L36 115 L36 67 L31 95 L10 90 L20 40 L38 30 Z" fill="none" stroke="#8C622B" stroke-width="1.3" stroke-dasharray="1.8 3.6" stroke-linecap="round"/>
    <path d="M44 75 L84 75 L87 99 L41 99 Z" fill="none" stroke="#E0B86A" stroke-width="1.8" stroke-dasharray="4 3" stroke-linecap="round"/>
    <path d="M51 28 C57 22 71 22 77 28 L73 41 C67 45 61 45 55 41 Z" fill="none" stroke="#E0B86A" stroke-width="2.0" stroke-dasharray="3.5 2.5" stroke-linecap="round"/>
    <path d="M57 41 C56 50 55 58 55 66 M71 41 C72 50 73 58 73 66" fill="none" stroke="#E7C278" stroke-width="3.2" stroke-dasharray="2.5 1.8" stroke-linecap="round"/>
    <path d="M43 103 L43 110 M49 103 L49 110 M55 103 L55 110 M61 103 L61 110 M67 103 L67 110 M73 103 L73 110 M79 103 L79 110 M85 103 L85 110" stroke="#7BA484" stroke-width="1.6" stroke-linecap="round"/>
    <circle cx="55" cy="67" r="2.2" fill="#D5A14B"/>
    <circle cx="73" cy="67" r="2.2" fill="#D5A14B"/>
  </g>
</svg>`,

  pants: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128">
  <defs>
    <filter id="c_pants_shadow" x="-14%" y="-14%" width="128%" height="128%">
      <feDropShadow dx="2.5" dy="4.2" stdDeviation="2.8" flood-color="#352617" flood-opacity="0.34"/>
    </filter>
    <filter id="c_pants_denim" x="-8%" y="-8%" width="116%" height="116%">
      <feTurbulence type="fractalNoise" baseFrequency="0.52 0.32" numOctaves="3" seed="58" result="twill"/>
      <feDiffuseLighting in="twill" surfaceScale="2.4" diffuseConstant="1.18" lighting-color="#FFF6E6" result="lit">
        <feDistantLight azimuth="225" elevation="56"/>
      </feDiffuseLighting>
      <feComposite in="lit" in2="SourceAlpha" operator="in" result="litClip"/>
      <feBlend in="SourceGraphic" in2="litClip" mode="multiply"/>
    </filter>
  </defs>
  <g filter="url(#c_pants_shadow)">
    <g filter="url(#c_pants_denim)">
      <path d="M33 13 L95 13 L99 47 L104 114 L72 115 L64 56 L55 115 L24 114 L29 47 Z" fill="#F2E4C8"/>
      <path d="M36 16 L92 16 L96 47 L100 111 L75 112 L64 53 L53 112 L28 111 L32 47 Z" fill="#446F96"/>
      <path d="M64 16 L92 16 L96 47 L100 101 L74 102 L64 53 Z" fill="#34587A"/>
      <path d="M35 45 L45 45 L42 101 L29 101 Z" fill="#5A86AD" opacity="0.55"/>
      <path d="M28 100 L54 101 L53 112 L27 111 Z M74 101 L100 100 L101 111 L75 112 Z" fill="#EFE0C2"/>
      <path d="M28 100 L54 101 L54 104 L28 103 Z M74 101 L100 100 L100 103 L74 104 Z" fill="#C97A5A" opacity="0.55"/>
    </g>
    <g stroke="#6F9BC2" stroke-width="1.3" stroke-linecap="round" opacity="0.52">
      <path d="M37 54 L52 50 M36 64 L53 60 M35 74 L52 70 M34 84 L51 80 M33 94 L50 90"/>
    </g>
    <g stroke="#223D57" stroke-width="1.3" stroke-linecap="round" opacity="0.52">
      <path d="M74 52 L90 56 M75 62 L91 66 M76 72 L92 76 M77 82 L93 86 M78 92 L94 96"/>
    </g>
    <path d="M33 13 L95 13 L99 47 L104 114 L72 115 L64 56 L55 115 L24 114 L29 47 Z" fill="none" stroke="#C99B56" stroke-width="3.8" stroke-dasharray="2.4 2.8" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M36 26 L92 26 M64 26 L64 53 M65 30 C72 33 73 41 66 48 M36 33 C44 35 48 41 47 49 M92 33 C84 35 80 41 81 49 M28 100 L54 101 M74 101 L100 100" fill="none" stroke="#E4B15B" stroke-width="2.1" stroke-dasharray="4.2 2.6" stroke-linecap="round"/>
    <path d="M47 16 L47 26 M81 16 L81 26" stroke="#28445E" stroke-width="4.2" stroke-linecap="round"/>
    <path d="M47 17 L47 25 M81 17 L81 25" stroke="#E4B15B" stroke-width="1.5" stroke-dasharray="2.5 2" stroke-linecap="round"/>
    <circle cx="64" cy="21" r="4.0" fill="#B57B32"/>
    <circle cx="63.4" cy="20.4" r="2.6" fill="#E9BE6E"/>
    <circle cx="62.7" cy="19.6" r="1.0" fill="#FFF7E2"/>
    <circle cx="44" cy="34" r="2.3" fill="#B57B32"/>
    <circle cx="43.5" cy="33.5" r="1.1" fill="#F5D38A"/>
    <circle cx="84" cy="34" r="2.3" fill="#B57B32"/>
    <circle cx="83.5" cy="33.5" r="1.1" fill="#F5D38A"/>
  </g>
</svg>`,

  color: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128">
  <defs>
    <filter id="c_color_shadow" x="-14%" y="-14%" width="128%" height="128%">
      <feDropShadow dx="2.5" dy="4.5" stdDeviation="3.0" flood-color="#352516" flood-opacity="0.36"/>
    </filter>
    <filter id="c_color_enamel" x="-8%" y="-8%" width="116%" height="116%">
      <feTurbulence type="fractalNoise" baseFrequency="0.18" numOctaves="3" seed="68" result="kiln"/>
      <feDiffuseLighting in="kiln" surfaceScale="1.6" diffuseConstant="1.16" lighting-color="#FFF8EA" result="lit">
        <feDistantLight azimuth="225" elevation="58"/>
      </feDiffuseLighting>
      <feComposite in="lit" in2="SourceAlpha" operator="in" result="litClip"/>
      <feBlend in="SourceGraphic" in2="litClip" mode="multiply" result="tex"/>
      <feGaussianBlur in="SourceAlpha" stdDeviation="1.3" result="b"/>
      <feSpecularLighting in="b" surfaceScale="3.0" specularConstant="0.95" specularExponent="24" lighting-color="#FFFDF6" result="spec">
        <feDistantLight azimuth="225" elevation="58"/>
      </feSpecularLighting>
      <feComposite in="spec" in2="SourceAlpha" operator="in" result="sClip"/>
      <feComposite in="tex" in2="sClip" operator="arithmetic" k1="0" k2="1" k3="0.65" k4="0"/>
    </filter>
    <filter id="c_color_wire" x="-10%" y="-10%" width="120%" height="120%">
      <feGaussianBlur in="SourceAlpha" stdDeviation="0.9" result="b"/>
      <feSpecularLighting in="b" surfaceScale="3.6" specularConstant="1.15" specularExponent="18" lighting-color="#FFF5D4" result="spec">
        <feDistantLight azimuth="220" elevation="54"/>
      </feSpecularLighting>
      <feComposite in="spec" in2="SourceAlpha" operator="in" result="sClip"/>
      <feComposite in="SourceGraphic" in2="sClip" operator="arithmetic" k1="0" k2="1" k3="0.75" k4="0"/>
    </filter>
    <mask id="c_color_hole">
      <rect width="128" height="128" fill="#FFF"/>
      <circle cx="84" cy="84" r="9.5" fill="#000"/>
    </mask>
  </defs>
  <g filter="url(#c_color_shadow)">
    <g mask="url(#c_color_hole)">
      <path d="M55 21 C86 19 111 39 110 68 C109 96 89 112 63 109 C48 107 43 99 35 98 C20 97 11 83 12 65 C13 40 31 23 55 21 Z" fill="#9E6F2B"/>
      <g filter="url(#c_color_enamel)">
        <path d="M55 25 C83 23 106 41 105 68 C104 93 86 107 63 104 C50 102 45 95 36 94 C24 93 16 81 17 65 C18 43 34 27 55 25 Z" fill="#F2E2C2"/>
        <path d="M55 25 C83 23 106 41 105 68 C97 65 90 61 82 59 C67 56 54 64 46 75 C39 84 36 91 36 94 C24 93 16 81 17 65 C18 43 34 27 55 25 Z" fill="#E6CFA3" opacity="0.65"/>
        <circle cx="36" cy="56" r="10.2" fill="#D14431"/>
        <circle cx="58" cy="40" r="9.8" fill="#528460"/>
        <circle cx="83" cy="48" r="9.6" fill="#39668F"/>
        <circle cx="45" cy="79" r="9.2" fill="#DF9A36"/>
      </g>
    </g>
    <g filter="url(#c_color_wire)">
      <path d="M55 21 C86 19 111 39 110 68 C109 96 89 112 63 109 C48 107 43 99 35 98 C20 97 11 83 12 65 C13 40 31 23 55 21 Z M56 26 C34 28 18 43 17 65 C16 80 23 92 35 93 C46 94 51 102 63 104 C85 106 104 92 105 68 C106 42 84 24 56 26 Z" fill="#D9A84E"/>
      <circle cx="36" cy="56" r="10.4" fill="none" stroke="#D9A84E" stroke-width="2.6"/>
      <circle cx="58" cy="40" r="10.0" fill="none" stroke="#D9A84E" stroke-width="2.6"/>
      <circle cx="83" cy="48" r="9.8" fill="none" stroke="#D9A84E" stroke-width="2.6"/>
      <circle cx="45" cy="79" r="9.4" fill="none" stroke="#D9A84E" stroke-width="2.6"/>
      <circle cx="84" cy="84" r="10.2" fill="none" stroke="#D9A84E" stroke-width="3.2"/>
      <path d="M28 71 C35 68 44 69 51 64 C59 58 67 56 75 59 M62 88 C67 94 75 99 84 98" fill="none" stroke="#CFA048" stroke-width="1.6" stroke-linecap="round"/>
      <path d="M112 13 L120 20 L71 77 L62 69 Z" fill="#C97A5A"/>
      <path d="M112 13 L120 20 L71 77 L62 69 Z" fill="none" stroke="#E0B158" stroke-width="2.6" stroke-linejoin="round"/>
      <path d="M77 52 L85 59 L71 77 L62 69 Z" fill="#D9A84E"/>
      <path d="M62 69 L71 77 C64 86 55 93 43 97 C47 86 54 77 62 69 Z" fill="#CF402E" stroke="#D9A84E" stroke-width="2.2" stroke-linejoin="round"/>
    </g>
    <circle cx="33" cy="52.5" r="2.1" fill="#FFF7E8" opacity="0.72"/>
    <circle cx="55" cy="36.8" r="2.0" fill="#FFF7E8" opacity="0.72"/>
    <circle cx="80" cy="44.8" r="2.0" fill="#FFF7E8" opacity="0.72"/>
    <circle cx="42" cy="75.8" r="1.9" fill="#FFF7E8" opacity="0.72"/>
  </g>
</svg>`,

  save: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128">
  <defs>
    <filter id="c_save_shadow" x="-14%" y="-14%" width="128%" height="128%">
      <feDropShadow dx="2.5" dy="4.5" stdDeviation="3.0" flood-color="#352415" flood-opacity="0.36"/>
    </filter>
    <filter id="c_save_stone" x="-8%" y="-8%" width="116%" height="116%">
      <feTurbulence type="fractalNoise" baseFrequency="0.16 0.22" numOctaves="3" seed="82" result="vein"/>
      <feDiffuseLighting in="vein" surfaceScale="2.2" diffuseConstant="1.18" lighting-color="#FFF5E2" result="lit">
        <feDistantLight azimuth="225" elevation="56"/>
      </feDiffuseLighting>
      <feComposite in="lit" in2="SourceAlpha" operator="in" result="litClip"/>
      <feBlend in="SourceGraphic" in2="litClip" mode="multiply" result="stone"/>
      <feGaussianBlur in="SourceAlpha" stdDeviation="1.2" result="b"/>
      <feSpecularLighting in="b" surfaceScale="2.8" specularConstant="0.88" specularExponent="22" lighting-color="#FFFDF5" result="spec">
        <feDistantLight azimuth="225" elevation="58"/>
      </feSpecularLighting>
      <feComposite in="spec" in2="SourceAlpha" operator="in" result="sClip"/>
      <feComposite in="stone" in2="sClip" operator="arithmetic" k1="0" k2="1" k3="0.58" k4="0"/>
    </filter>
    <filter id="c_save_wax" x="-8%" y="-8%" width="116%" height="116%">
      <feTurbulence type="fractalNoise" baseFrequency="0.28" numOctaves="3" seed="88" result="paste"/>
      <feDiffuseLighting in="paste" surfaceScale="2.0" diffuseConstant="1.15" lighting-color="#FFF2DF" result="lit">
        <feDistantLight azimuth="225" elevation="56"/>
      </feDiffuseLighting>
      <feComposite in="lit" in2="SourceAlpha" operator="in" result="litClip"/>
      <feBlend in="SourceGraphic" in2="litClip" mode="multiply"/>
    </filter>
  </defs>
  <g filter="url(#c_save_shadow)">
    <g filter="url(#c_save_wax)">
      <path d="M21 89 L107 87 L110 113 L18 115 Z" fill="#9E2A1D"/>
      <path d="M23 91 L105 89 L107 109 L21 111 Z" fill="#D1402D"/>
      <path d="M28 94 L100 92 L102 106 L26 108 Z" fill="#BC3322"/>
      <path d="M35 97 L94 96 L94 99 L35 100 Z M41 103 L59 103 L59 106 L41 106 Z M68 102 L88 102 L88 105 L68 105 Z M61 94 L65 94 L65 108 L61 108 Z" fill="#FCE9CE"/>
      <path d="M23 91 L105 89" stroke="#F0836E" stroke-width="1.6" stroke-linecap="round" opacity="0.72"/>
    </g>
    <g filter="url(#c_save_stone)">
      <path d="M51 37 C48 23 54 12 64 12 C74 12 80 23 77 37 Z" fill="#C97E58"/>
      <path d="M51 37 C49 24 55 14 64 14 L64 37 Z" fill="#DFA273"/>
      <circle cx="64" cy="24" r="4.6" fill="#6F3D27"/>
      <circle cx="63.4" cy="24.4" r="3.2" fill="#F4E7CF"/>
      <path d="M38 36 L90 36 L94 86 L34 87 Z" fill="#B58547"/>
      <path d="M38 36 L64 36 L64 86 L34 87 Z" fill="#DFB674"/>
      <path d="M64 36 L90 36 L94 86 L64 86 Z" fill="#C48F4E"/>
      <path d="M38 36 L90 36 L88 41 L40 41 Z" fill="#F1D49E"/>
      <path d="M46 48 L82 48 L83 74 L45 75 Z" fill="#A6743A"/>
      <path d="M49 51 L79 51 L80 71 L48 72 Z" fill="#D5A661"/>
      <path d="M55 58 L73 58 L73 61 L55 61 Z M62 53 L66 53 L66 69 L62 69 Z" fill="#7D4F24"/>
      <path d="M35 83 L93 82 L94 86 L34 87 Z" fill="#9E3B2B" opacity="0.75"/>
      <path d="M39 38 L36 84" stroke="#FFF1D4" stroke-width="1.8" stroke-linecap="round" opacity="0.7"/>
      <path d="M55 18 C57 15 60 14 63 14" stroke="#FFF1D4" stroke-width="1.8" fill="none" stroke-linecap="round" opacity="0.72"/>
    </g>
  </g>
</svg>`
};
