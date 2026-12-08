window.SHAHE_FIGURE = window.SHAHE_FIGURE || {};
window.SHAHE_FIGURE.body = {
  front: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 700" fill="none">
  <defs>
    <radialGradient id="fb5_shd" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#3B2318" stop-opacity="0.30"/>
      <stop offset="100%" stop-color="#3B2318" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <!-- 脚底接触投影（脚底精准对齐 y=660） -->
  <ellipse cx="157" cy="660" rx="30" ry="7" fill="url(#fb5_shd)"/>
  <ellipse cx="243" cy="660" rx="30" ry="7" fill="url(#fb5_shd)"/>

  <!-- 头部（严格按 v89：圆润偏长粉色多面体、光头、无嘴、无单独脖子线） -->
  <!-- 顶部圆穹 -->
  <polygon points="200,96 178,101 184,114 200,111" fill="#F8A8BA"/>
  <polygon points="200,96 222,101 216,114 200,111" fill="#F295AA"/>
  <polygon points="178,101 162,116 172,126 184,114" fill="#F49CB0"/>
  <polygon points="222,101 238,116 228,126 216,114" fill="#E97E96"/>
  <!-- 额部与眼周 -->
  <polygon points="200,111 184,114 180,134 200,133" fill="#F59FB3"/>
  <polygon points="200,111 216,114 220,134 200,133" fill="#EE89A0"/>
  <polygon points="184,114 172,126 156,142 180,134" fill="#F192A7"/>
  <polygon points="216,114 228,126 244,142 220,134" fill="#E2708B"/>
  <polygon points="162,116 156,142 172,126" fill="#EB829A"/>
  <polygon points="238,116 244,142 228,126" fill="#D55A77"/>
  <!-- 中下脸部（圆润偏长，平滑略收） -->
  <polygon points="200,133 180,134 181,168 200,169" fill="#F397AB"/>
  <polygon points="200,133 220,134 219,168 200,169" fill="#EA7F97"/>
  <polygon points="180,134 156,142 159,170 181,168" fill="#ED879E"/>
  <polygon points="220,134 244,142 241,170 219,168" fill="#DD6682"/>
  <polygon points="200,169 181,168 183,198 200,199" fill="#F08DA3"/>
  <polygon points="200,169 219,168 217,198 200,199" fill="#E67790"/>
  <polygon points="181,168 159,170 164,198 183,198" fill="#E97E96"/>
  <polygon points="219,168 241,170 236,198 217,198" fill="#D65B78"/>
  <!-- 头部下端直接斜接宽厚双肩（无独立脖子线） -->
  <polygon points="200,199 183,198 176,222 200,224" fill="#F190A5"/>
  <polygon points="200,199 217,198 224,222 200,224" fill="#E67790"/>
  <polygon points="183,198 164,198 136,214 176,222" fill="#F49CB0"/>
  <polygon points="217,198 236,198 264,214 224,222" fill="#E06C87"/>
  <polygon points="164,198 136,214 104,226 138,236" fill="#F6A2B5"/>
  <polygon points="236,198 264,214 296,226 262,236" fill="#D95F7B"/>

  <!-- 眼睛（严格按 v89：白色椭圆眼球 + 深蓝实心圆瞳孔 #3A4F8F，无高光，无描边） -->
  <ellipse cx="180" cy="142" rx="13.2" ry="15.0" fill="#FFFFFF"/>
  <circle cx="180.5" cy="142" r="6.5" fill="#3A4F8F"/>
  <ellipse cx="220" cy="142" rx="13.2" ry="15.0" fill="#FFFFFF"/>
  <circle cx="219.5" cy="142" r="6.5" fill="#3A4F8F"/>

  <!-- 敦实宽厚躯干（胸、腰、髋多面体） -->
  <polygon points="200,224 176,222 138,236 136,272 200,276" fill="#F397AB"/>
  <polygon points="200,224 224,222 262,236 264,272 200,276" fill="#E87B94"/>
  <polygon points="176,222 136,214 138,236" fill="#F59FB3"/>
  <polygon points="224,222 264,214 262,236" fill="#E06D88"/>
  <!-- 中躯干与腰 -->
  <polygon points="200,276 136,272 142,342 200,344" fill="#EF8CA2"/>
  <polygon points="200,276 264,272 258,342 200,344" fill="#E2718B"/>
  <!-- 髋部与骨盆 -->
  <polygon points="200,344 142,342 134,396 200,402" fill="#EC869C"/>
  <polygon points="200,344 258,342 266,396 200,402" fill="#DE6984"/>
  <polygon points="200,402 134,396 136,416 196,416" fill="#E4748E"/>
  <polygon points="200,402 266,396 264,416 204,416" fill="#D25573"/>
  <polygon points="200,402 196,416 204,416" fill="#C44463"/>

  <!-- 左臂（粗壮有厚度，微外展） -->
  <polygon points="104,226 138,236 136,272 116,270" fill="#F49AB0"/>
  <polygon points="104,226 116,270 98,272 94,240" fill="#EA8097"/>
  <polygon points="116,270 136,272 126,336 106,335" fill="#F08DA3"/>
  <polygon points="98,272 116,270 106,335 90,334" fill="#E4748E"/>
  <polygon points="106,335 126,336 114,430 96,430" fill="#EE899F"/>
  <polygon points="90,334 106,335 96,430 82,428" fill="#DD6682"/>
  <!-- 左手（敦实圆润多面手） -->
  <polygon points="96,430 114,430 116,456 98,460" fill="#F08EA3"/>
  <polygon points="82,428 96,430 98,460 78,456" fill="#DD6783"/>
  <polygon points="78,456 98,460 116,456 108,476 86,476" fill="#D45875"/>

  <!-- 右臂 -->
  <polygon points="296,226 262,236 264,272 284,270" fill="#E57690"/>
  <polygon points="296,226 284,270 302,272 306,240" fill="#D35775"/>
  <polygon points="284,270 264,272 274,336 294,335" fill="#E06D88"/>
  <polygon points="302,272 284,270 294,335 310,334" fill="#CC4D6C"/>
  <polygon points="294,335 274,336 286,430 304,430" fill="#DC6581"/>
  <polygon points="310,334 294,335 304,430 318,428" fill="#C44463"/>
  <!-- 右手 -->
  <polygon points="304,430 286,430 284,456 302,460" fill="#E06D88"/>
  <polygon points="318,428 304,430 302,460 322,456" fill="#C74867"/>
  <polygon points="322,456 302,460 284,456 292,476 314,476" fill="#BD3D5C"/>

  <!-- 左腿（敦实厚重，脚底 y=660） -->
  <polygon points="136,416 168,416 162,536 136,535" fill="#F292A7"/>
  <polygon points="168,416 196,416 184,536 162,536" fill="#E4748E"/>
  <polygon points="136,535 162,536 160,630 140,630" fill="#EF8BA1"/>
  <polygon points="162,536 184,536 176,630 160,630" fill="#DD6783"/>
  <!-- 左脚 -->
  <polygon points="140,630 160,630 160,653 134,653" fill="#F18FA4"/>
  <polygon points="160,630 176,630 180,653 160,653" fill="#DC6581"/>
  <polygon points="134,653 180,653 177,660 137,660" fill="#C84A69"/>

  <!-- 右腿 -->
  <polygon points="264,416 232,416 238,536 264,535" fill="#E06C87"/>
  <polygon points="232,416 204,416 216,536 238,536" fill="#ED879E"/>
  <polygon points="264,535 238,536 240,630 260,630" fill="#D55976"/>
  <polygon points="238,536 216,536 224,630 240,630" fill="#E87C94"/>
  <!-- 右脚 -->
  <polygon points="260,630 240,630 240,653 266,653" fill="#D65C79"/>
  <polygon points="240,630 224,630 220,653 240,653" fill="#E97E96"/>
  <polygon points="220,653 266,653 263,660 223,660" fill="#BE3E5D"/>
</svg>`,

  side: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 700" fill="none">
  <defs>
    <radialGradient id="sb5_shd" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#3B2318" stop-opacity="0.30"/>
      <stop offset="100%" stop-color="#3B2318" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <ellipse cx="192" cy="660" rx="48" ry="7.5" fill="url(#sb5_shd)"/>

  <!-- 远侧腿微露 -->
  <polygon points="184,410 220,410 214,536 180,536" fill="#CA4C6B"/>
  <polygon points="180,536 214,536 208,630 182,630" fill="#BF4160"/>
  <polygon points="182,630 208,630 208,656 160,656 166,642" fill="#B53756"/>

  <!-- 头部侧面（朝左，圆润偏长多面体，平滑过渡到肩背，无脖子线） -->
  <polygon points="200,96 178,102 186,116 202,113" fill="#F8A8BA"/>
  <polygon points="200,96 222,102 216,116 202,113" fill="#EC859C"/>
  <polygon points="178,102 164,120 178,128 186,116" fill="#F49CB0"/>
  <polygon points="222,102 236,120 226,128 216,116" fill="#DF6B86"/>
  <polygon points="164,120 162,158 182,162 178,128" fill="#F59FB3"/>
  <polygon points="178,128 182,162 208,162 202,113" fill="#EF8CA2"/>
  <polygon points="202,113 208,162 226,128" fill="#E67790"/>
  <polygon points="226,128 208,162 238,160 236,120" fill="#DA607C"/>
  <polygon points="162,158 168,198 186,198 182,162" fill="#F190A5"/>
  <polygon points="182,162 186,198 212,198 208,162" fill="#E97E96"/>
  <polygon points="208,162 212,198 234,198 238,160" fill="#D75C79"/>
  <!-- 平滑过渡到宽厚胸背 -->
  <polygon points="168,198 154,228 182,230 186,198" fill="#F49AB0"/>
  <polygon points="186,198 182,230 218,230 212,198" fill="#EB8299"/>
  <polygon points="212,198 218,230 248,230 234,198" fill="#DA617D"/>

  <!-- 侧面单眼（严格按 v89：白椭圆 + 深蓝实心圆瞳孔 #3A4F8F，无高光无描边） -->
  <ellipse cx="174" cy="142" rx="10.4" ry="14.8" fill="#FFFFFF"/>
  <circle cx="171.2" cy="142" r="5.8" fill="#3A4F8F"/>

  <!-- 敦实躯干侧面 -->
  <polygon points="154,228 182,230 180,342 158,338" fill="#F292A7"/>
  <polygon points="182,230 218,230 220,342 180,342" fill="#E97E96"/>
  <polygon points="218,230 248,230 244,342 220,342" fill="#D85E7A"/>
  <polygon points="158,338 180,342 182,412 156,408" fill="#ED879E"/>
  <polygon points="180,342 220,342 222,412 182,412" fill="#E3738D"/>
  <polygon points="220,342 244,342 248,410 222,412" fill="#D15472"/>

  <!-- 近侧粗壮腿与脚（脚底 y=660） -->
  <polygon points="156,408 198,412 196,536 166,536" fill="#F190A5"/>
  <polygon points="198,412 248,410 230,536 196,536" fill="#E06C87"/>
  <polygon points="166,536 196,536 196,630 172,630" fill="#EF8BA1"/>
  <polygon points="196,536 230,536 222,630 196,630" fill="#D85E7A"/>
  <polygon points="172,630 198,630 196,653 144,653 152,638" fill="#F395AA"/>
  <polygon points="198,630 222,630 224,653 196,653" fill="#DA607C"/>
  <polygon points="144,653 224,653 222,660 146,660" fill="#C44463"/>

  <!-- 近侧粗壮手臂与手 -->
  <polygon points="182,228 202,226 202,336 180,336" fill="#F6A2B5"/>
  <polygon points="202,226 222,232 222,336 202,336" fill="#DF6B86"/>
  <polygon points="180,336 202,336 200,430 180,430" fill="#F397AB"/>
  <polygon points="202,336 222,336 218,430 200,430" fill="#D65B78"/>
  <polygon points="180,430 200,430 200,460 178,456" fill="#F190A5"/>
  <polygon points="200,430 218,430 218,458 200,460" fill="#D35674"/>
  <polygon points="178,456 218,458 210,476 186,476" fill="#C74867"/>
</svg>`,

  back: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 700" fill="none">
  <defs>
    <radialGradient id="bb5_shd" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#3B2318" stop-opacity="0.30"/>
      <stop offset="100%" stop-color="#3B2318" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <ellipse cx="157" cy="660" rx="30" ry="7" fill="url(#bb5_shd)"/>
  <ellipse cx="243" cy="660" rx="30" ry="7" fill="url(#bb5_shd)"/>

  <!-- 后脑勺（圆润偏长多面体，无眼睛，平滑过渡到宽厚肩背） -->
  <polygon points="200,96 178,101 184,114 200,111" fill="#F294A9"/>
  <polygon points="200,96 222,101 216,114 200,111" fill="#E97E96"/>
  <polygon points="178,101 162,116 172,126 184,114" fill="#ED879E"/>
  <polygon points="222,101 238,116 228,126 216,114" fill="#E06C87"/>
  <polygon points="200,111 184,114 180,142 200,142" fill="#EF8CA2"/>
  <polygon points="200,111 216,114 220,142 200,142" fill="#E4748E"/>
  <polygon points="184,114 162,116 156,142 180,142" fill="#E77B94"/>
  <polygon points="216,114 238,116 244,142 220,142" fill="#D65B78"/>
  <polygon points="200,142 180,142 181,170 200,170" fill="#EC869C"/>
  <polygon points="200,142 220,142 219,170 200,170" fill="#E06C87"/>
  <polygon points="180,142 156,142 159,170 181,170" fill="#E3738D"/>
  <polygon points="220,142 244,142 241,170 219,170" fill="#D25573"/>
  <polygon points="200,170 181,170 183,198 200,199" fill="#E87C94"/>
  <polygon points="200,170 219,170 217,198 200,199" fill="#DD6682"/>
  <polygon points="181,170 159,170 164,198 183,198" fill="#E06C87"/>
  <polygon points="219,170 241,170 236,198 217,198" fill="#CF506F"/>
  <!-- 后脑平滑过渡宽肩 -->
  <polygon points="200,199 183,198 176,224 200,226" fill="#EC869C"/>
  <polygon points="200,199 217,198 224,224 200,226" fill="#E06C87"/>
  <polygon points="183,198 164,198 136,214 176,224" fill="#F08DA3"/>
  <polygon points="217,198 236,198 264,214 224,224" fill="#DA607C"/>
  <polygon points="164,198 136,214 104,226 138,236" fill="#F292A7"/>
  <polygon points="236,198 264,214 296,226 262,236" fill="#D35674"/>

  <!-- 背面敦实后背 -->
  <polygon points="200,226 176,224 138,236 136,274 200,280" fill="#EE899F"/>
  <polygon points="200,226 224,224 262,236 264,274 200,280" fill="#E06C87"/>
  <polygon points="200,280 136,274 142,344 200,348" fill="#E97E96"/>
  <polygon points="200,280 264,274 258,344 200,348" fill="#DB637F"/>
  <polygon points="200,348 142,344 134,398 200,404" fill="#E77B94"/>
  <polygon points="200,348 258,344 266,398 200,404" fill="#D85E7A"/>
  <polygon points="200,404 134,398 136,416 196,416" fill="#DC6581"/>
  <polygon points="200,404 266,398 264,416 204,416" fill="#C94B6A"/>
  <polygon points="200,404 196,416 204,416" fill="#BE3E5D"/>

  <!-- 背面左臂 -->
  <polygon points="104,226 138,236 136,272 116,270" fill="#EE8AA0"/>
  <polygon points="104,226 116,270 98,272 94,240" fill="#E3738D"/>
  <polygon points="116,270 136,272 126,336 106,335" fill="#EA8097"/>
  <polygon points="98,272 116,270 106,335 90,334" fill="#DD6682"/>
  <polygon points="106,335 126,336 114,430 96,430" fill="#E67790"/>
  <polygon points="90,334 106,335 96,430 82,428" fill="#D65B78"/>
  <polygon points="96,430 114,430 116,456 98,460" fill="#E77B94"/>
  <polygon points="82,428 96,430 98,460 78,456" fill="#D45875"/>
  <polygon points="78,456 98,460 116,456 108,476 86,476" fill="#C94B6A"/>

  <!-- 背面右臂 -->
  <polygon points="296,226 262,236 264,272 284,270" fill="#E06C87"/>
  <polygon points="296,226 284,270 302,272 306,240" fill="#CE4F6E"/>
  <polygon points="284,270 264,272 274,336 294,335" fill="#DA617D"/>
  <polygon points="302,272 284,270 294,335 310,334" fill="#C74867"/>
  <polygon points="294,335 274,336 286,430 304,430" fill="#D65B78"/>
  <polygon points="310,334 294,335 304,430 318,428" fill="#BF4160"/>
  <polygon points="304,430 286,430 284,456 302,460" fill="#D85E7A"/>
  <polygon points="318,428 304,430 302,460 322,456" fill="#C24261"/>
  <polygon points="322,456 302,460 284,456 292,476 314,476" fill="#B83857"/>

  <!-- 背面左腿与脚跟 -->
  <polygon points="136,416 168,416 162,536 136,535" fill="#ED879E"/>
  <polygon points="168,416 196,416 184,536 162,536" fill="#DD6783"/>
  <polygon points="136,535 162,536 160,630 140,630" fill="#E97E96"/>
  <polygon points="162,536 184,536 176,630 160,630" fill="#D65B78"/>
  <polygon points="140,630 160,630 160,653 137,653" fill="#EB8299"/>
  <polygon points="160,630 176,630 177,653 160,653" fill="#D55976"/>
  <polygon points="137,653 177,653 175,660 139,660" fill="#C44463"/>

  <!-- 背面右腿与脚跟 -->
  <polygon points="264,416 232,416 238,536 264,535" fill="#D85E7A"/>
  <polygon points="232,416 204,416 216,536 238,536" fill="#E77B94"/>
  <polygon points="264,535 238,536 240,630 260,630" fill="#CF5170"/>
  <polygon points="238,536 216,536 224,630 240,630" fill="#E2718B"/>
  <polygon points="260,630 240,630 240,653 263,653" fill="#D15472"/>
  <polygon points="240,630 224,630 223,653 240,653" fill="#E3738D"/>
  <polygon points="223,653 263,653 261,660 225,660" fill="#BA3A59"/>
</svg>`
};
