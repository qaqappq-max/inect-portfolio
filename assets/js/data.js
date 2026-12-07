/* Portfolio data — categories + assembled project list */
(() => {
  const f = (ko, en, ja, zh) => ({ ko, en, ja, zh });
  const img = (p) => `assets/img/p/${p}`;

  const categories = [
    {
      id: "games",
      code: "GAMES",
      color: "#ff4d6d",
      cover: img("slup/cover.webp"),
      wheel: img("slup/cover.webp"),
      title: f("게임", "Games", "ゲーム", "游戏"),
      ghost: f("Play / Build", "Play / Build", "Play / Build", "Play / Build"),
      lead: f(
        "Unity 기반 PC 게임을 기획부터 Steam 출시 준비까지 직접 만듭니다. 온라인 멀티플레이, 물리 기반 캐릭터, 리듬 판정, 절차적 콘텐츠까지 — 상용 출시 수준의 기술을 다룹니다.",
        "We build Unity PC games from concept to Steam launch readiness — online multiplayer, physics-driven characters, rhythm timing, and procedural content, all at commercial-release standard.",
        "Unityで企画からSteamリリース準備まで一貫してゲームを制作します。オンラインマルチ、物理ベースのキャラクター、リズム判定、手続き的コンテンツまで、商用リリース水準の技術を扱います。",
        "基于 Unity，从策划到 Steam 上线准备全程自主开发 PC 游戏：在线多人、物理角色、节奏判定、程序化内容，均达商业发行标准。"),
      skills: ["Unity 6", "Mirror", "Steamworks", "URP", "Blender"],
      layout: ["feature", "", "", "", "", "feature"],
    },
    {
      id: "software",
      code: "SOFTWARE",
      color: "#4da3ff",
      cover: img("lite-player/cover.webp"),
      wheel: img("led-media-server/cover.webp"),
      art: img("live-player/cover.webp"),
      title: f("프로그램", "Software", "プログラム", "软件"),
      ghost: f("Tools that run", "Tools that run", "Tools that run", "Tools that run"),
      lead: f(
        "현장에서 멈추면 안 되는 프로그램을 만듭니다. LED 송출·영상 플레이어·장비 제어·바코드 입고 관리처럼, 실제 업무 흐름에 맞춘 Windows 데스크톱 소프트웨어와 그 운영 안정성까지 책임집니다.",
        "Software that can't afford to stop. LED playout, media players, device control and barcode intake — Windows desktop tools shaped around real workflows, engineered for stability in the field.",
        "止まってはいけない現場のためのソフトを作ります。LED送出、映像プレーヤー、機器制御、バーコード入庫管理など、実務フローに合わせたWindowsデスクトップソフトとその運用安定性まで責任を持ちます。",
        "打造现场不能停机的软件：LED 播出、视频播放器、设备控制、条码入库管理——贴合真实业务流程的 Windows 桌面软件，并对运行稳定性负责。"),
      skills: ["Electron", "C# / .NET 8", "WPF", "React", "Python"],
      layout: ["feature", "", "", "", ""],
    },
    {
      id: "kiosk",
      code: "KIOSK & EXHIBITION",
      color: "#ffb547",
      cover: img("defense-kiosk/cover.webp"),
      wheel: img("led-studio/cover.webp"),
      art: img("led-studio/1.webp"),
      title: f("키오스크 콘텐츠", "Kiosk & Exhibition", "キオスク・展示", "自助终端与展览"),
      ghost: f("Touch / Exhibit", "Touch / Exhibit", "Touch / Exhibit", "Touch / Exhibit"),
      lead: f(
        "전시 부스와 매장의 터치 키오스크를 만듭니다. 대기 영상, 제품 탐색, 3D 장비 체험, 다국어 전환부터 하루 종일 무인으로 버티는 잠금·자가 복구 설계까지 — 전시 현장의 변수를 먼저 생각합니다.",
        "Touch kiosks for exhibition booths and stores — attract loops, product exploration, 3D device experiences and language switching, plus the lockdown and self-recovery engineering that keeps them running unattended all day.",
        "展示ブースや店舗のタッチキオスクを制作します。待機映像、製品探索、3D機器体験、多言語切替から、終日無人で稼働するロック・自己復旧設計まで、展示現場の変数を先回りして考えます。",
        "为展台与门店打造触摸自助终端：待机视频、产品浏览、3D 设备体验、多语言切换，以及能整日无人值守运行的锁定与自愈设计——提前考虑展会现场的各种变数。"),
      skills: ["Touch UI", "Offline / Lockdown", "Unity 3D", "Multi-language", "Electron"],
      layout: ["feature", "", "", "", ""],
    },
    {
      id: "web",
      code: "WEB & APP",
      color: "#3ddc97",
      cover: img("smb-sites/cover.webp"),
      wheel: img("staff-pwa/cover.webp"),
      title: f("웹 · 앱", "Web & App", "Web・アプリ", "网站与应用"),
      ghost: f("Ship / Scale", "Ship / Scale", "Ship / Scale", "Ship / Scale"),
      lead: f(
        "기업 홈페이지와 관리자 CMS, 결제가 붙은 웹 서비스, 설치형 PWA와 모바일 앱까지. 반응형 디자인부터 인증·권한·개인정보 보호·결제 검증 같은 백엔드 기본기를 함께 설계합니다.",
        "Corporate sites with admin CMS, web services with payments, installable PWAs and mobile apps. We design the responsive front end together with the backend fundamentals — auth, roles, privacy and payment verification.",
        "企業サイトと管理CMS、決済付きWebサービス、インストール型PWA、モバイルアプリまで。レスポンシブデザインと、認証・権限・個人情報保護・決済検証といったバックエンドの基本を一緒に設計します。",
        "企业官网与后台 CMS、带支付的 Web 服务、可安装 PWA 及移动应用。在响应式设计之外，同步设计认证、权限、隐私保护与支付校验等后端基础。"),
      skills: ["Next.js", "React", "Supabase / PostgreSQL", "Payments", "Expo"],
      layout: ["feature", "", "", "", "", "feature"],
    },
    {
      id: "ai",
      code: "AUTOMATION & AI",
      color: "#b388ff",
      cover: img("doc-studio/cover.webp"),
      wheel: img("auto-recap/cover.webp"),
      title: f("자동화 · AI", "Automation & AI", "自動化・AI", "自动化与 AI"),
      ghost: f("Less clicks", "Less clicks", "Less clicks", "Less clicks"),
      lead: f(
        "반복 업무를 버튼 하나로, 사람이 하던 제작 공정을 파이프라인으로 바꿉니다. 로컬 AI(음성 인식·LLM·TTS)와 영상 렌더링, 엑셀·파일·데이터 자동화를 유료 API 의존 없이 구축합니다.",
        "We turn repetitive work into one button and manual production into pipelines — local AI (speech recognition, LLMs, TTS), video rendering and Excel/file/data automation, without depending on paid APIs.",
        "繰り返し作業をボタン1つに、人手の制作工程をパイプラインに変えます。ローカルAI（音声認識・LLM・TTS）、映像レンダリング、Excel・ファイル・データ自動化を有料API依存なしで構築します。",
        "把重复工作变成一键操作，把人工制作流程变成流水线：本地 AI（语音识别、LLM、TTS）、视频渲染以及 Excel/文件/数据自动化，不依赖付费 API。"),
      skills: ["Python", "Local LLM", "Whisper", "FFmpeg", "Blender"],
      layout: ["feature", "", "", "", ""],
    },
  ];

  const order = {
    games: ["wrong-thieves", "slup", "pearl-shift", "not-our-ship", "madeup", "seven-days", "rpg-ui-kit"],
    software: ["live-player", "lite-player", "led-controller", "led-media-server", "serial-scanner"],
    kiosk: ["festa-kiosk", "defense-kiosk", "medical-kiosk", "ranking-board", "led-studio"],
    web: ["led-corp-site", "inect-saas", "smb-sites", "staff-pwa", "danda"],
    ai: ["doc-studio", "auto-recap", "content-auto", "office-auto", "menu-design"],
  };

  const all = [...window.PROJECTS_GAMES, ...window.PROJECTS_REST];
  const byId = Object.fromEntries(all.map((p) => [p.id, p]));
  const projects = Object.values(order).flat().map((id) => {
    if (!byId[id]) console.warn("missing project", id);
    return byId[id];
  }).filter(Boolean);
  for (const p of projects) {
    p.client = "private"; // every project is shown as client-confidential
    if (p.cat === "games") { delete p.summary; delete p.body; delete p.features; }
  }

  window.PORTFOLIO = {
    company: {
      email: "cs@inect.co.kr",
      representative: "김이수",
      biz: "104-21-02440",
      address: "서울시 강북구 삼양로77길 95",
    },
    categories,
    projects,
  };
})();
