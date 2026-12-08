window.SHAHE_FIGURE = window.SHAHE_FIGURE || {};
window.SHAHE_FIGURE.body = {
  front: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 700" fill="none">
  <defs>
    <radialGradient id="fb_shd" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#3B2318" stop-opacity="0.28"/>
      <stop offset="100%" stop-color="#3B2318" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <!-- 脚底柔和接触投影 -->
  <ellipse cx="163" cy="660" rx="28" ry="6.5" fill="url(#fb_shd)"/>
  <ellipse cx="237" cy="660" rx="28" ry="6.5" fill="url(#fb_shd)"/>

  <!-- 头部（圆润偏长多面体，直接平滑过渡到肩部，无单独脖子线、无嘴） -->
  <!-- 顶部圆穹棱面 -->
  <polygon points="200,70 180,75 186,88 200,85" fill="#F6A4B5"/>
  <polygon points="200,70 220,75 214,88 200,85" fill="#F192A6"/>
  <polygon points="180,75 166,90 176,99 186,88" fill="#F399AC"/>
  <polygon points="220,75 234,90 224,99 214,88" fill="#E87B93"/>
  <!-- 额面与眼周棱面 -->
  <polygon points="200,85 186,88 182,106 200,104" fill="#F49CB0"/>
  <polygon points="200,85 214,88 218,106 200,104" fill="#EC869D"/>
  <polygon points="186,88 176,99 162,114 182,106" fill="#F08FA4"/>
  <polygon points="214,88 224,99 238,114 218,106" fill="#E16F89"/>
  <polygon points="166,90 162,114 176,99" fill="#E97E96"/>
  <polygon points="234,90 238,114 224,99" fill="#D45B78"/>
  <!-- 面部中下段（偏长平滑收窄，无下巴凸起） -->
  <polygon points="200,104 182,106 183,136 200,137" fill="#F294A8"/>
  <polygon points="200,104 218,106 217,136 200,137" fill="#E87C94"/>
  <polygon points="182,106 162,114 164,138 183,136" fill="#EC849B"/>
  <polygon points="218,106 238,114 236,138 217,136" fill="#DC6480"/>
  <polygon points="200,137 183,136 185,165 200,166" fill="#EE8AA0"/>
  <polygon points="200,137 217,136 215,165 200,166" fill="#E4738D"/>
  <polygon points="183,136 164,138 167,166 185,165" fill="#E77B94"/>
  <polygon points="217,136 236,138 233,166 215,165" fill="#D55976"/>
  <!-- 头部下端直接斜接宽肩（无独立颈线） -->
  <polygon points="200,166 185,165 178,192 200,194" fill="#EF8CA2"/>
  <polygon points="200,166 215,165 222,192 200,194" fill="#E4758F"/>
  <polygon points="185,165 167,166 144,186 178,192" fill="#F398AC"/>
  <polygon points="215,165 233,166 256,186 222,192" fill="#DE6984"/>
  <polygon points="167,166 144,186 114,198 148,204" fill="#F59FB2"/>
  <polygon points="233,166 256,186 286,198 252,204" fill="#D85E7A"/>

  <!-- 眼睛（严格照 v89：白色椭圆眼球 + 深蓝实心圆瞳孔 #3A4F8F，无高光，无描边） -->
  <ellipse cx="183" cy="117" rx="11.2" ry="13.2" fill="#FFFFFF"/>
  <circle cx="183.5" cy="116.5" r="5.6" fill="#3A4F8F"/>
  <ellipse cx="217" cy="117" rx="11.2" ry="13.2" fill="#FFFFFF"/>
  <circle cx="216.5" cy="116.5" r="5.6" fill="#3A4F8F"/>

  <!-- 敦实躯干（胸、腰、髋多面体） -->
  <!-- 上胸 -->
  <polygon points="200,194 178,192 148,204 144,238 200,242" fill="#F294A8"/>
  <polygon points="200,194 222,192 252,204 256,238 200,242" fill="#E67992"/>
  <polygon points="178,192 144,186 148,204" fill="#F49CB0"/>
  <polygon points="222,192 256,186 252,204" fill="#DF6B86"/>
  <!-- 中躯干与腰部 -->
  <polygon points="200,242 144,238 150,290 200,292" fill="#EE899F"/>
  <polygon points="200,242 256,238 250,290 200,292" fill="#E16F89"/>
  <polygon points="200,292 150,290 152,334 200,336" fill="#EA8198"/>
  <polygon points="200,292 250,290 248,334 200,336" fill="#DC6682"/>
  <!-- 髋部与骨盆 -->
  <polygon points="200,336 152,334 140,384 200,390" fill="#EC869C"/>
  <polygon points="200,336 248,334 260,384 200,390" fill="#DE6A85"/>
  <polygon points="200,390 140,384 144,404 196,406" fill="#E2718B"/>
  <polygon points="200,390 260,384 256,404 204,406" fill="#D05371"/>
  <polygon points="200,390 196,406 204,406" fill="#C44463"/>

  <!-- 左臂（宽厚立体多面体，微外展） -->
  <polygon points="114,198 148,204 144,238 128,236" fill="#F293A7"/>
  <polygon points="114,198 128,236 112,238 106,210" fill="#E97E96"/>
  <polygon points="128,236 144,238 134,316 116,315" fill="#EE899F"/>
  <polygon points="112,238 128,236 116,315 102,314" fill="#E3738D"/>
  <polygon points="116,315 134,316 115,412 101,412" fill="#EC859C"/>
  <polygon points="102,314 116,315 101,412 90,410" fill="#DC6581"/>
  <!-- 左手（圆润敦实多面手） -->
  <polygon points="101,412 115,412 114,438 100,440" fill="#EE8A9F"/>
  <polygon points="90,410 101,412 100,440 86,436" fill="#DC6682"/>
  <polygon points="86,436 100,440 114,438 108,454 92,455" fill="#D55A77"/>

  <!-- 右臂 -->
  <polygon points="286,198 252,204 256,238 272,236" fill="#E4748E"/>
  <polygon points="286,198 272,236 288,238 294,210" fill="#D25674"/>
  <polygon points="272,236 256,238 266,316 284,315" fill="#DF6B86"/>
  <polygon points="288,238 272,236 284,315 298,314" fill="#CB4C6B"/>
  <polygon points="284,315 266,316 285,412 299,412" fill="#DB6480"/>
  <polygon points="298,314 284,315 299,412 310,410" fill="#C44463"/>
  <!-- 右手 -->
  <polygon points="299,412 285,412 286,438 300,440" fill="#DF6C87"/>
  <polygon points="310,410 299,412 300,440 314,436" fill="#C74867"/>
  <polygon points="314,436 300,440 286,438 292,454 308,455" fill="#BE3E5D"/>

  <!-- 左腿（敦实厚重，棱面清晰） -->
  <polygon points="144,404 174,406 168,516 144,515" fill="#F190A5"/>
  <polygon points="174,406 196,406 188,516 168,516" fill="#E3738D"/>
  <polygon points="144,515 168,516 166,628 148,628" fill="#EE8AA0"/>
  <polygon points="168,516 188,516 182,628 166,628" fill="#DC6682"/>
  <!-- 左脚（脚底在 y=660） -->
  <polygon points="148,628 166,628 166,654 143,654" fill="#F08DA2"/>
  <polygon points="166,628 182,628 184,654 166,654" fill="#DC6581"/>
  <polygon points="143,654 184,654 182,660 145,660" fill="#C84A69"/>

  <!-- 右腿 -->
  <polygon points="256,404 226,406 232,516 256,515" fill="#DF6B86"/>
  <polygon points="226,406 204,406 212,516 232,516" fill="#EC859C"/>
  <polygon points="256,515 232,516 234,628 252,628" fill="#D55976"/>
  <polygon points="232,516 212,516 218,628 234,628" fill="#E77B94"/>
  <!-- 右脚（脚底在 y=660） -->
  <polygon points="252,628 234,628 234,654 257,654" fill="#D65C79"/>
  <polygon points="234,628 218,628 216,654 234,654" fill="#E87D95"/>
  <polygon points="216,654 257,654 255,660 218,660" fill="#BE3E5D"/>
</svg>`,

  side: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 700" fill="none">
  <defs>
    <radialGradient id="sb_shd" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#3B2318" stop-opacity="0.28"/>
      <stop offset="100%" stop-color="#3B2318" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <!-- 脚底投影 -->
  <ellipse cx="195" cy="660" rx="44" ry="7" fill="url(#sb_shd)"/>

  <!-- 远侧腿微露（增强立体厚度） -->
  <polygon points="184,400 216,400 210,516 180,516" fill="#C94B6A"/>
  <polygon points="180,516 210,516 206,628 182,628" fill="#BF4160"/>
  <polygon points="182,628 206,628 206,656 164,656 170,642" fill="#B53756"/>

  <!-- 头部侧面（朝左，圆润偏长多面体，平滑过渡到肩背，无脖子线） -->
  <polygon points="200,70 180,76 188,89 202,86" fill="#F6A4B5"/>
  <polygon points="200,70 220,76 214,89 202,86" fill="#EB849B"/>
  <polygon points="180,76 168,94 180,102 188,89" fill="#F398AC"/>
  <polygon points="220,76 232,94 222,102 214,89" fill="#DE6984"/>
  <!-- 侧脸与后脑中段 -->
  <polygon points="168,94 166,128 184,132 180,102" fill="#F49AB0"/>
  <polygon points="180,102 184,132 206,132 202,86" fill="#EE8A9F"/>
  <polygon points="202,86 206,132 222,102" fill="#E57690"/>
  <polygon points="222,102 206,132 232,130 232,94" fill="#D95F7B"/>
  <!-- 下头平滑收窄接胸背 -->
  <polygon points="166,128 172,166 188,166 184,132" fill="#F08EA3"/>
  <polygon points="184,132 188,166 210,166 206,132" fill="#E87C94"/>
  <polygon points="206,132 210,166 230,166 232,130" fill="#D65B78"/>
  <!-- 过渡至胸背肩部 -->
  <polygon points="172,166 160,196 184,198 188,166" fill="#F397AB"/>
  <polygon points="188,166 184,198 214,198 210,166" fill="#EA8097"/>
  <polygon points="210,166 214,198 242,198 230,166" fill="#D9607C"/>

  <!-- 侧面可见的一只眼睛（左前侧，白色椭圆 + 深蓝实心圆瞳孔 #3A4F8F，无高光无描边） -->
  <ellipse cx="177" cy="117" rx="9.2" ry="13.0" fill="#FFFFFF"/>
  <circle cx="174.5" cy="116.5" r="5.1" fill="#3A4F8F"/>

  <!-- 躯干侧面（敦实有厚度，前胸到后背） -->
  <polygon points="160,196 184,198 182,292 162,288" fill="#F190A5"/>
  <polygon points="184,198 214,198 216,292 182,292" fill="#E87C94"/>
  <polygon points="214,198 242,198 238,292 216,292" fill="#D75D7A"/>
  <polygon points="162,288 182,292 184,386 164,382" fill="#EC869C"/>
  <polygon points="182,292 216,292 218,386 184,386" fill="#E2718B"/>
  <polygon points="216,292 238,292 242,384 218,386" fill="#D15472"/>

  <!-- 近侧腿（敦实立体，脚尖朝左，脚底在 y=660） -->
  <polygon points="164,382 198,386 196,516 172,516" fill="#F08DA2"/>
  <polygon points="198,386 242,384 226,516 196,516" fill="#DF6B86"/>
  <polygon points="172,516 196,516 196,628 176,628" fill="#EE899F"/>
  <polygon points="196,516 226,516 220,628 196,628" fill="#D85E7A"/>
  <!-- 侧面脚部（前伸至 x=152，底面 y=660） -->
  <polygon points="176,628 198,628 196,654 152,654 158,640" fill="#F292A6"/>
  <polygon points="198,628 220,628 222,654 196,654" fill="#D95F7B"/>
  <polygon points="152,654 222,654 220,660 154,660" fill="#C44463"/>

  <!-- 近侧手臂（垂直悬于体侧，清晰立体棱面） -->
  <polygon points="186,200 202,198 202,316 184,316" fill="#F59FB2"/>
  <polygon points="202,198 218,204 218,316 202,316" fill="#DE6984"/>
  <polygon points="184,316 202,316 198,412 183,412" fill="#F294A8"/>
  <polygon points="202,316 218,316 214,412 198,412" fill="#D55976"/>
  <!-- 近侧手 -->
  <polygon points="183,412 198,412 198,442 182,438" fill="#F08EA3"/>
  <polygon points="198,412 214,412 212,440 198,442" fill="#D25573"/>
  <polygon points="182,438 212,440 206,455 188,455" fill="#C74867"/>
</svg>`,

  back: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 700" fill="none">
  <defs>
    <radialGradient id="bb_shd" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#3B2318" stop-opacity="0.28"/>
      <stop offset="100%" stop-color="#3B2318" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <!-- 脚底投影 -->
  <ellipse cx="163" cy="660" rx="28" ry="6.5" fill="url(#bb_shd)"/>
  <ellipse cx="237" cy="660" rx="28" ry="6.5" fill="url(#bb_shd)"/>

  <!-- 后脑勺（圆润偏长多面体，无眼睛，直接过渡到后背肩胛） -->
  <polygon points="200,70 180,75 186,88 200,85" fill="#F192A6"/>
  <polygon points="200,70 220,75 214,88 200,85" fill="#E87C94"/>
  <polygon points="180,75 166,90 176,99 186,88" fill="#EC869D"/>
  <polygon points="220,75 234,90 224,99 214,88" fill="#DF6B86"/>
  <polygon points="200,85 186,88 182,114 200,114" fill="#EE8AA0"/>
  <polygon points="200,85 214,88 218,114 200,114" fill="#E3738D"/>
  <polygon points="186,88 166,90 162,114 182,114" fill="#E67A92"/>
  <polygon points="214,88 234,90 238,114 218,114" fill="#D55976"/>
  <polygon points="200,114 182,114 184,142 200,142" fill="#EA8198"/>
  <polygon points="200,114 218,114 216,142 200,142" fill="#DF6B86"/>
  <polygon points="182,114 162,114 165,142 184,142" fill="#E2718B"/>
  <polygon points="218,114 238,114 235,142 216,142" fill="#D15472"/>
  <polygon points="200,142 184,142 186,166 200,166" fill="#E77B94"/>
  <polygon points="200,142 216,142 214,166 200,166" fill="#DC6480"/>
  <polygon points="184,142 165,142 167,166 186,166" fill="#DF6A85"/>
  <polygon points="216,142 235,142 233,166 214,166" fill="#CE4F6E"/>
  <!-- 后脑下端平滑斜接双肩 -->
  <polygon points="200,166 186,166 178,194 200,196" fill="#EA8198"/>
  <polygon points="200,166 214,166 222,194 200,196" fill="#DF6B86"/>
  <polygon points="186,166 167,166 144,186 178,194" fill="#EE8AA0"/>
  <polygon points="214,166 233,166 256,186 222,194" fill="#D95F7B"/>
  <polygon points="167,166 144,186 114,198 148,204" fill="#F190A5"/>
  <polygon points="233,166 256,186 286,198 252,204" fill="#D25573"/>

  <!-- 后背多面体（肩胛脊背明暗） -->
  <polygon points="200,196 178,194 148,204 144,242 200,248" fill="#ED879D"/>
  <polygon points="200,196 222,194 252,204 256,242 200,248" fill="#DF6B86"/>
  <polygon points="200,248 144,242 150,296 200,300" fill="#E87D95"/>
  <polygon points="200,248 256,242 250,296 200,300" fill="#DA627E"/>
  <polygon points="200,300 150,296 152,336 200,338" fill="#E4748E"/>
  <polygon points="200,300 250,296 248,336 200,338" fill="#D55976"/>
  <polygon points="200,338 152,336 140,386 200,392" fill="#E77B94"/>
  <polygon points="200,338 248,336 260,386 200,392" fill="#D85E7A"/>
  <polygon points="200,392 140,386 144,404 196,406" fill="#DB6480"/>
  <polygon points="200,392 260,386 256,404 204,406" fill="#C94B6A"/>
  <polygon points="200,392 196,406 204,406" fill="#BE3E5D"/>

  <!-- 背面左臂 -->
  <polygon points="114,198 148,204 144,238 128,236" fill="#ED889E"/>
  <polygon points="114,198 128,236 112,238 106,210" fill="#E2718B"/>
  <polygon points="128,236 144,238 134,316 116,315" fill="#E97E96"/>
  <polygon points="112,238 128,236 116,315 102,314" fill="#DC6581"/>
  <polygon points="116,315 134,316 115,412 101,412" fill="#E57690"/>
  <polygon points="102,314 116,315 101,412 90,410" fill="#D65B78"/>
  <polygon points="101,412 115,412 114,438 100,440" fill="#E67992"/>
  <polygon points="90,410 101,412 100,440 86,436" fill="#D45875"/>
  <polygon points="86,436 100,440 114,438 108,454 92,455" fill="#C94B6A"/>

  <!-- 背面右臂 -->
  <polygon points="286,198 252,204 256,238 272,236" fill="#DF6A85"/>
  <polygon points="286,198 272,236 288,238 294,210" fill="#CD4E6D"/>
  <polygon points="272,236 256,238 266,316 284,315" fill="#D9607C"/>
  <polygon points="288,238 272,236 284,315 298,314" fill="#C64665"/>
  <polygon points="284,315 266,316 285,412 299,412" fill="#D55976"/>
  <polygon points="298,314 284,315 299,412 310,410" fill="#BF4160"/>
  <polygon points="299,412 285,412 286,438 300,440" fill="#D85E7A"/>
  <polygon points="310,410 299,412 300,440 314,436" fill="#C24261"/>
  <polygon points="314,436 300,440 286,438 292,454 308,455" fill="#B83857"/>

  <!-- 背面左腿与脚跟 -->
  <polygon points="144,404 174,406 168,516 144,515" fill="#EC869C"/>
  <polygon points="174,406 196,406 188,516 168,516" fill="#DC6682"/>
  <polygon points="144,515 168,516 166,628 148,628" fill="#E87D95"/>
  <polygon points="168,516 188,516 182,628 166,628" fill="#D65B78"/>
  <polygon points="148,628 166,628 166,654 146,654" fill="#EA8198"/>
  <polygon points="166,628 182,628 182,654 166,654" fill="#D55976"/>
  <polygon points="146,654 182,654 180,660 148,660" fill="#C44463"/>

  <!-- 背面右腿与脚跟 -->
  <polygon points="256,404 226,406 232,516 256,515" fill="#D85E7A"/>
  <polygon points="226,406 204,406 212,516 232,516" fill="#E67992"/>
  <polygon points="256,515 232,516 234,628 252,628" fill="#CF5170"/>
  <polygon points="232,516 212,516 218,628 234,628" fill="#E16F89"/>
  <polygon points="252,628 234,628 234,654 254,654" fill="#D15472"/>
  <polygon points="234,628 218,628 218,654 234,654" fill="#E2718B"/>
  <polygon points="218,654 254,654 252,660 220,660" fill="#BA3A59"/>
</svg>`
};
