(() => {
  'use strict';

  const canvas = document.getElementById('game-canvas');
  const ctx = canvas.getContext('2d');
  const previewCanvas = document.getElementById('skin-preview-canvas');
  const previewCtx = previewCanvas.getContext('2d');

  // HUD elements
  const heartsDisplayEl = document.getElementById('hearts-display');
  const currentScoreEl = document.getElementById('current-score');
  const highScoreEl = document.getElementById('high-score');
  const goldDisplayEl = document.getElementById('gold-display');
  const speedDisplayEl = document.getElementById('speed-display');
  const activeSkinNameEl = document.getElementById('active-skin-name');

  const buffShieldEl = document.getElementById('buff-shield');
  const buffShieldCountEl = document.getElementById('buff-shield-count');
  const buffGunEl = document.getElementById('buff-gun');
  const buffGunTimeEl = document.getElementById('buff-gun-time');
  const buffSlowEl = document.getElementById('buff-slow');
  const buffSlowTimeEl = document.getElementById('buff-slow-time');
  const buffMagnetEl = document.getElementById('buff-magnet');
  const buffMagnetTimeEl = document.getElementById('buff-magnet-time');
  const buffAtfieldEl = document.getElementById('buff-atfield');
  const buffAtfieldTimeEl = document.getElementById('buff-atfield-time');
  const buffDoubleJumpEl = document.getElementById('buff-doublejump');
  const buffDoubleJumpTimeEl = document.getElementById('buff-doublejump-time');

  // Screens & modals
  const startScreenEl = document.getElementById('start-screen');
  const gameoverScreenEl = document.getElementById('gameover-screen');
  const upgradeModalEl = document.getElementById('upgrade-modal');
  const gachaModalEl = document.getElementById('gacha-modal');
  const wardrobeModalEl = document.getElementById('wardrobe-modal');
  const resetModalEl = document.getElementById('reset-modal');

  const startHighScoreEl = document.getElementById('start-high-score');
  const startGoldEl = document.getElementById('start-gold');
  const finalScoreEl = document.getElementById('final-score');
  const finalHighScoreEl = document.getElementById('final-high-score');
  const finalGoldEarnedEl = document.getElementById('final-gold-earned');
  const newRecordBadgeEl = document.getElementById('new-record-badge');

  const upgradeGoldEl = document.getElementById('upgrade-gold');
  const upgradeListEl = document.getElementById('upgrade-list');

  // Gacha UI elements
  const gachaGoldEl = document.getElementById('gacha-gold');
  const gachaTabBtns = Array.from(document.querySelectorAll('.gacha-tab-btn'));
  const gachaBannerTitleEl = document.getElementById('gacha-banner-title');
  const gachaBannerOwnedEl = document.getElementById('gacha-banner-owned');
  const gachaBannerDescEl = document.getElementById('gacha-banner-desc');
  const gachaResultEl = document.getElementById('gacha-result');
  const rouletteWrapperEl = document.getElementById('roulette-wrapper');
  const rouletteTrackEl = document.getElementById('roulette-track');
  const skipSpinBtn = document.getElementById('skip-spin-btn');

  // Wardrobe UI elements
  const wardrobeGridEl = document.getElementById('wardrobe-grid');
  const wardrobeTabBtns = Array.from(document.querySelectorAll('.tab-btn'));
  const previewRarityEl = document.getElementById('preview-rarity');
  const previewNameEl = document.getElementById('preview-name');
  const previewDescEl = document.getElementById('preview-desc');
  const previewTestBtn = document.getElementById('preview-test-btn');
  const equipSkinBtn = document.getElementById('equip-skin-btn');

  // Buttons
  const startBtn = document.getElementById('start-btn');
  const restartBtn = document.getElementById('restart-btn');
  const soundToggleBtn = document.getElementById('sound-toggle');

  const openUpgradeBtns = [
    document.getElementById('open-upgrade-btn'),
    document.getElementById('start-upgrade-btn'),
    document.getElementById('gameover-upgrade-btn'),
  ];
  const openWardrobeBtns = [
    document.getElementById('open-wardrobe-btn'),
    document.getElementById('start-wardrobe-btn'),
    document.getElementById('gameover-wardrobe-btn'),
    document.getElementById('gacha-to-wardrobe-btn'),
  ];
  const openGachaBtns = [
    document.getElementById('open-gacha-btn'),
    document.getElementById('start-gacha-btn'),
    document.getElementById('gameover-gacha-btn'),
    document.getElementById('wardrobe-to-gacha-btn'),
  ];

  const closeUpgradeBtn = document.getElementById('close-upgrade-btn');
  const closeGachaBtn = document.getElementById('close-gacha-btn');
  const closeWardrobeBtn = document.getElementById('close-wardrobe-btn');
  const pullOneBtn = document.getElementById('pull-one-btn');
  const pullFiveBtn = document.getElementById('pull-five-btn');
  const openResetBtn = document.getElementById('open-reset-btn');
  const confirmResetBtn = document.getElementById('confirm-reset-btn');
  const cancelResetBtn = document.getElementById('cancel-reset-btn');

  // Constants
  const WIDTH = canvas.width;
  const HEIGHT = canvas.height;
  const GROUND_Y = 330;

  const BASE_SPEED = 320;
  const MAX_SPEED = 760;
  const GRAVITY = 2100;
  const JUMP_VELOCITY = -730;
  const PLAYER_FORWARD_SPEED = 225;  // Controlled forward advance
  const PLAYER_BACKWARD_SPEED = 360; // Snappy backward retreat
  const PLAYER_MIN_X = 24;
  const PLAYER_MAX_X = WIDTH - 140;

  const STORAGE_KEY = 'neon_runner_eva_save_v3';
  const LEGACY_V2_KEY = 'neon_runner_eva_save_v2';
  const LEGACY_HIGH_SCORE_KEY = 'neon_runner_high_score';

  const GACHA_COST_SINGLE = 50;
  const GACHA_COST_FIVE = 225;
  const DUPLICATE_REFUND = { R: 20, SR: 35, SSR: 65 };

  // Character Skins (Non-SSR procedural + 12 Real Anime Rigged SSRs from assets/ssr/)
  const CHARACTER_SKINS = [
    {
      id: 'default',
      category: 'character',
      name: 'Neon Runner',
      group: 'Mặc định',
      rarity: 'BASE',
      desc: 'Chiến binh mạng mặc định tốc độ cao.',
      primary: '#38bdf8',
      secondary: '#6366f1',
      accent: '#e0f2fe',
      auraColor: '#38bdf8',
      shape: 'runner',
    },
    // Standard Pilots & Units (R / SR)
    {
      id: 'shinji',
      category: 'character',
      name: 'Shinji Ikari',
      group: 'Phi công',
      rarity: 'R',
      desc: 'Phi công EVA-01 trong bộ Plugsuit xanh trắng.',
      primary: '#2563eb',
      secondary: '#f1f5f9',
      accent: '#1e3a8a',
      hair: '#3b2416',
      eyeColor: '#2563eb',
      auraColor: '#60a5fa',
      shape: 'pilot_shinji',
    },
    {
      id: 'rei',
      category: 'character',
      name: 'Rei Ayanami',
      group: 'Phi công',
      rarity: 'SR',
      desc: 'Phi công EVA-00 tóc xanh nhạt, mắt đỏ.',
      primary: '#f8fafc',
      secondary: '#38bdf8',
      accent: '#ef4444',
      hair: '#93c5fd',
      eyeColor: '#ef4444',
      auraColor: '#7dd3fc',
      shape: 'pilot_rei',
    },
    {
      id: 'asuka',
      category: 'character',
      name: 'Asuka Langley',
      group: 'Phi công',
      rarity: 'SR',
      desc: 'Phi công EVA-02 tóc cam dài cùng kẹp tóc A10 đỏ.',
      primary: '#dc2626',
      secondary: '#f97316',
      accent: '#4ade80',
      hair: '#ea580c',
      eyeColor: '#38bdf8',
      auraColor: '#fb923c',
      shape: 'pilot_asuka',
    },
    {
      id: 'kaworu',
      category: 'character',
      name: 'Kaworu Nagisa',
      group: 'Phi công',
      rarity: 'SR',
      desc: 'Thiên sứ thứ 17 trong hình hài phi công tóc bạc.',
      primary: '#1e293b',
      secondary: '#a855f7',
      accent: '#f43f5e',
      hair: '#cbd5e1',
      eyeColor: '#ef4444',
      auraColor: '#c084fc',
      shape: 'pilot_kaworu',
    },
    {
      id: 'eva00',
      category: 'character',
      name: 'EVA-00 Proto',
      group: 'EVA',
      rarity: 'SR',
      desc: 'Nguyên mẫu EVA-00 giáp vàng-trắng với mắt quang học xanh.',
      primary: '#eab308',
      secondary: '#f8fafc',
      accent: '#38bdf8',
      auraColor: '#fde047',
      shape: 'eva00',
    },
    {
      id: 'eva02',
      category: 'character',
      name: 'EVA-02',
      group: 'EVA',
      rarity: 'SR',
      desc: 'EVA-02 giáp đỏ rực chiến đấu với cụm 4 mắt xanh lá.',
      primary: '#dc2626',
      secondary: '#f97316',
      accent: '#4ade80',
      auraColor: '#fb7185',
      shape: 'eva02',
    },
    {
      id: 'sachiel',
      category: 'character',
      name: 'Sachiel (3rd Angel)',
      group: 'Angel',
      rarity: 'SR',
      desc: 'Thiên sứ thứ 3 với mặt nạ xương trắng và lõi S² đỏ.',
      primary: '#1e293b',
      secondary: '#f8fafc',
      accent: '#ef4444',
      auraColor: '#fb7185',
      shape: 'angel_sachiel',
    },
    // === 12 REAL ANIME RIGGING-SHEET SSR CHARACTERS ===
    {
      id: 'rei_ssr',
      category: 'character',
      name: 'Rei Ayanami (SSR)',
      group: 'Phi công SSR',
      rarity: 'SSR',
      desc: 'Model anime gốc tách khớp tay/chân của Rei Ayanami trong Plugsuit trắng.',
      primary: '#f8fafc',
      secondary: '#93c5fd',
      accent: '#ef4444',
      auraColor: '#7dd3fc',
      shape: 'ssr_rig',
      rigDir: 'assets/ssr/rei_ssr',
    },
    {
      id: 'rei_awaken_ssr',
      category: 'character',
      name: 'Rei Awakened (SSR)',
      group: 'Phi công SSR',
      rarity: 'SSR',
      desc: 'Rei thức tỉnh với vòng hào quang thiên sứ và mạch năng lượng Lilith.',
      primary: '#ffffff',
      secondary: '#fda4af',
      accent: '#f43f5e',
      auraColor: '#e0f2fe',
      shape: 'ssr_rig',
      rigDir: 'assets/ssr/rei_awaken_ssr',
    },
    {
      id: 'asuka_ssr',
      category: 'character',
      name: 'Asuka Langley (SSR)',
      group: 'Phi công SSR',
      rarity: 'SSR',
      desc: 'Model anime gốc tách khớp của Asuka trong Plugsuit đỏ EVA-02.',
      primary: '#dc2626',
      secondary: '#fb923c',
      accent: '#4ade80',
      auraColor: '#fb923c',
      shape: 'ssr_rig',
      rigDir: 'assets/ssr/asuka_ssr',
    },
    {
      id: 'asuka_beast_ssr',
      category: 'character',
      name: 'Asuka Angel Mode (SSR)',
      group: 'Phi công SSR',
      rarity: 'SSR',
      desc: 'Asuka giải phóng năng lượng Thiên sứ với mắt xanh phát sáng & tia sét.',
      primary: '#b91c1c',
      secondary: '#38bdf8',
      accent: '#fde047',
      auraColor: '#38bdf8',
      shape: 'ssr_rig',
      rigDir: 'assets/ssr/asuka_beast_ssr',
    },
    {
      id: 'shinji_ssr',
      category: 'character',
      name: 'Shinji Ikari (SSR)',
      group: 'Phi công SSR',
      rarity: 'SSR',
      desc: 'Model anime gốc tách khớp của Shinji Ikari trong Plugsuit xanh dương.',
      primary: '#2563eb',
      secondary: '#e0f2fe',
      accent: '#4ade80',
      auraColor: '#60a5fa',
      shape: 'ssr_rig',
      rigDir: 'assets/ssr/shinji_ssr',
    },
    {
      id: 'kaworu_ssr',
      category: 'character',
      name: 'Kaworu Nagisa (SSR)',
      group: 'Phi công SSR',
      rarity: 'SSR',
      desc: 'Model anime gốc tách khớp của Kaworu Nagisa trong Plugsuit tím đậm.',
      primary: '#312e81',
      secondary: '#c084fc',
      accent: '#f43f5e',
      auraColor: '#c084fc',
      shape: 'ssr_rig',
      rigDir: 'assets/ssr/kaworu_ssr',
    },
    {
      id: 'gendo_ssr',
      category: 'character',
      name: 'Gendo Ikari (SSR)',
      group: 'Chỉ huy NERV SSR',
      rarity: 'SSR',
      desc: 'Tổng chỉ huy NERV Gendo Ikari với kính cam, găng tay trắng & áo khoác đen.',
      primary: '#1e293b',
      secondary: '#f59e0b',
      accent: '#f8fafc',
      auraColor: '#fbbf24',
      shape: 'ssr_rig',
      rigDir: 'assets/ssr/gendo_ssr',
    },
    {
      id: 'eva01_ssr',
      category: 'character',
      name: 'EVA-01 Test Type (SSR)',
      group: 'EVA SSR',
      rarity: 'SSR',
      desc: 'Model anime gốc EVA-01 tím-xanh neon tách khớp chạy mượt mà.',
      primary: '#7e22ce',
      secondary: '#4ade80',
      accent: '#fde047',
      auraColor: '#4ade80',
      shape: 'ssr_rig',
      rigDir: 'assets/ssr/eva01_ssr',
    },
    {
      id: 'eva02_ssr',
      category: 'character',
      name: 'EVA-02 Production (SSR)',
      group: 'EVA SSR',
      rarity: 'SSR',
      desc: 'Model anime gốc EVA-02 giáp đỏ cam tách khớp chuẩn tốc độ cao.',
      primary: '#dc2626',
      secondary: '#fb923c',
      accent: '#4ade80',
      auraColor: '#fb7185',
      shape: 'ssr_rig',
      rigDir: 'assets/ssr/eva02_ssr',
    },
    {
      id: 'eva01_berserk_ssr',
      category: 'character',
      name: 'EVA-01 Berserk (SSR)',
      group: 'EVA SSR',
      rarity: 'SSR',
      desc: 'EVA-01 trạng thái cuồng nộ mắt đỏ rực với bộ giáp tím đen-đỏ.',
      primary: '#581c87',
      secondary: '#ef4444',
      accent: '#4ade80',
      auraColor: '#f43f5e',
      shape: 'ssr_rig',
      rigDir: 'assets/ssr/eva01_berserk_ssr',
    },
    {
      id: 'sachiel_ssr',
      category: 'character',
      name: 'Sachiel Angel (SSR)',
      group: 'Angel SSR',
      rarity: 'SSR',
      desc: 'Model anime gốc Thiên sứ thứ 3 Sachiel với mặt nạ xương và lõi đỏ.',
      primary: '#0f172a',
      secondary: '#f8fafc',
      accent: '#ef4444',
      auraColor: '#fb7185',
      shape: 'ssr_rig',
      rigDir: 'assets/ssr/sachiel_ssr',
    },
    {
      id: 'ramiel_ssr',
      category: 'character',
      name: 'Ramiel Angel (SSR)',
      group: 'Angel SSR',
      rarity: 'SSR',
      desc: 'Model anime gốc khối bát diện pha lê Ramiel bay lơ lửng cùng lõi phát sáng.',
      primary: '#1d4ed8',
      secondary: '#60a5fa',
      accent: '#e0f2fe',
      auraColor: '#38bdf8',
      shape: 'ssr_ramiel',
      rigDir: 'assets/ssr/ramiel_ssr',
      isFlying: true,
    },
  ];

  // Preload extracted SSR anime rigging PNGs
  const ssrRigCache = {};
  for (const skin of CHARACTER_SKINS) {
    if (!skin.rigDir) continue;
    const parts = skin.isFlying
      ? ['full', 'upper', 'core', 'lower']
      : ['full', 'head', 'torso_upper', 'torso_lower', 'arm_upper', 'arm_lower', 'thigh', 'shin'];
    ssrRigCache[skin.id] = {};
    for (const p of parts) {
      const img = new Image();
      img.src = `${skin.rigDir}/${p}.png`;
      ssrRigCache[skin.id][p] = img;
    }
  }

  // Blade / Melee Weapon Skins (Tiered anime models & effects)
  const BLADE_SKINS = [
    {
      id: 'blade_default',
      category: 'blade',
      name: 'Neon Blade',
      group: 'Dao mặc định',
      rarity: 'BASE',
      desc: 'Lưỡi dao năng lượng tiêu chuẩn dùng khi nhấn F.',
      primary: '#38bdf8',
      secondary: '#e0f2fe',
      slashColor: '#38bdf8',
      style: 'knife',
    },
    {
      id: 'blade_prog_knife',
      category: 'blade',
      name: 'Progressive Knife',
      group: 'Dao NERV',
      rarity: 'R',
      desc: 'Dao rung cao tần anime gắn vai EVA với tia lửa rung xanh lá.',
      primary: '#94a3b8',
      secondary: '#4ade80',
      slashColor: '#4ade80',
      style: 'prog_knife',
    },
    {
      id: 'blade_magorox',
      category: 'blade',
      name: 'Magorox Katana',
      group: 'Kiếm EVA',
      rarity: 'SR',
      desc: 'Trường kiếm Progressive cong dài của EVA-01 với 2 lớp vệt chém tím-xanh.',
      primary: '#a855f7',
      secondary: '#4ade80',
      slashColor: '#c084fc',
      style: 'katana',
    },
    {
      id: 'blade_longinus',
      category: 'blade',
      name: 'Spear of Longinus',
      group: 'Thánh thương SSR',
      rarity: 'SSR',
      desc: 'Ngọn giáo xoắn kép đỏ thẫm chuẩn anime xuyên AT-Field với sóng chém huyết quang.',
      primary: '#dc2626',
      secondary: '#fda4af',
      slashColor: '#ef4444',
      style: 'longinus',
    },
    {
      id: 'blade_cassius',
      category: 'blade',
      name: 'Spear of Cassius',
      group: 'Thánh thương SSR',
      rarity: 'SSR',
      desc: 'Ngọn giáo hy vọng xoắn ánh kim-xanh tỏa vòng quang phổ mỗi cú vung F.',
      primary: '#eab308',
      secondary: '#38bdf8',
      slashColor: '#fde047',
      style: 'cassius',
    },
  ];

  // Gun Skins (Tiered anime models & effects)
  const GUN_SKINS = [
    {
      id: 'gun_default',
      category: 'gun',
      name: 'Pulse Pistol',
      group: 'Súng mặc định',
      rarity: 'BASE',
      desc: 'Súng xung tiêu chuẩn, chỉ bắn mỗi lần nhấn F khi có vật phẩm Súng.',
      primary: '#fb923c',
      secondary: '#fef08a',
      bulletColor: '#38bdf8',
      style: 'pistol',
    },
    {
      id: 'gun_pallet',
      category: 'gun',
      name: 'NERV Pallet Rifle',
      group: 'Súng EVA',
      rarity: 'R',
      desc: 'Súng trường tấn công chuẩn anime NERV có ống ngắm & vệt đạn cam.',
      primary: '#475569',
      secondary: '#f97316',
      bulletColor: '#fb923c',
      style: 'rifle',
    },
    {
      id: 'gun_gatling',
      category: 'gun',
      name: 'EVA Gatling Cannon',
      group: 'Súng hạng nặng',
      rarity: 'SR',
      desc: 'Pháo xoay 3 nòng phóng chùm đạn đôi rực lửa mỗi lần bóp cò F.',
      primary: '#dc2626',
      secondary: '#facc15',
      bulletColor: '#facc15',
      style: 'gatling',
    },
    {
      id: 'gun_n2',
      category: 'gun',
      name: 'N² Plasma Launcher',
      group: 'Vũ khí NERV',
      rarity: 'SR',
      desc: 'Ống phóng cầu năng lượng N² tạo sóng xung kích tím-đỏ khi bắn.',
      primary: '#7e22ce',
      secondary: '#f43f5e',
      bulletColor: '#e879f9',
      style: 'launcher',
    },
    {
      id: 'gun_positron',
      category: 'gun',
      name: 'Positron Sniper Rifle',
      group: 'Siêu vũ khí SSR',
      rarity: 'SSR',
      desc: 'Súng Positron chiến dịch Yashima phóng tia plasma xuyên thấu kèm vòng năng lượng.',
      primary: '#1d4ed8',
      secondary: '#e0f2fe',
      bulletColor: '#38bdf8',
      style: 'positron',
    },
  ];

  // Iconic Evangelion Backgrounds (including Giant Rei Head final scene!)
  const BACKGROUND_SKINS = [
    {
      id: 'bg_default',
      category: 'background',
      name: 'Tokyo-3 Night',
      group: 'Mặc định',
      rarity: 'BASE',
      desc: 'Thành phố pháo đài Tokyo-3 về đêm dưới bầu trời đầy sao.',
      primary: '#090f24',
      secondary: '#261447',
      style: 'tokyo3_night',
    },
    {
      id: 'bg_sunset_tokyo3',
      category: 'background',
      name: 'Tokyo-3 Hoàng hôn',
      group: 'Phân cảnh EVA',
      rarity: 'R',
      desc: 'Bầu trời cam hoàng hôn tiếng ve kêu cùng cột điện cao thế biểu tượng của Evangelion.',
      primary: '#7c2d12',
      secondary: '#fb923c',
      style: 'tokyo3_sunset',
    },
    {
      id: 'bg_nerv_hq',
      category: 'background',
      name: 'Kim tự tháp NERV',
      group: 'GeoFront',
      rarity: 'SR',
      desc: 'Tổng hành dinh kim tự tháp đen NERV dưới lòng đất GeoFront với cột ánh sáng mặt trời.',
      primary: '#0f172a',
      secondary: '#f97316',
      style: 'nerv_geofront',
    },
    {
      id: 'bg_third_impact',
      category: 'background',
      name: 'Third Impact — Biển Đỏ',
      group: 'End of Evangelion',
      rarity: 'SSR',
      desc: 'Biển LCL đỏ rực, mặt trăng đen khổng lồ và hàng loạt thập giá ánh sáng vươn lên trời.',
      primary: '#450a0a',
      secondary: '#ef4444',
      style: 'third_impact',
    },
    {
      id: 'bg_giant_rei',
      category: 'background',
      name: 'Đầu của Rei (Cuối phim)',
      group: 'End of Evangelion SSR',
      rarity: 'SSR',
      desc: 'Phân cảnh kinh điển cuối phim: đầu khổng lồ của Rei/Lilith nổi trên mặt biển đỏ dưới bầu trời sao.',
      primary: '#1e1b4b',
      secondary: '#dc2626',
      style: 'giant_rei_end',
    },
  ];

  const WEAPON_GACHA_POOL = [...BLADE_SKINS, ...GUN_SKINS].filter((i) => i.rarity !== 'BASE');
  const CHAR_GACHA_POOL = CHARACTER_SKINS.filter((i) => i.rarity !== 'BASE');
  const BG_GACHA_POOL = BACKGROUND_SKINS.filter((i) => i.rarity !== 'BASE');

  const GACHA_BANNERS = {
    character: {
      title: 'Banner Nhân vật Evangelion',
      desc: 'Triệu hồi Phi công SSR siêu nét có chớp mắt, EVA-01, EVA-01 Berserk, Ramiel, Zeruel...',
      pool: CHAR_GACHA_POOL,
      allList: CHARACTER_SKINS,
    },
    weapon: {
      title: 'Banner Vũ khí (Dao & Súng EVA)',
      desc: 'Triệu hồi Spear of Longinus, Spear of Cassius, Positron Sniper Rifle, Magorox Katana, EVA Gatling...',
      pool: WEAPON_GACHA_POOL,
      allList: [...BLADE_SKINS, ...GUN_SKINS],
    },
    background: {
      title: 'Banner Background Evangelion',
      desc: 'Triệu hồi các phân cảnh kinh điển: Tokyo-3 Hoàng hôn, Kim tự tháp NERV, Third Impact & Cảnh đầu của Rei cuối phim!',
      pool: BG_GACHA_POOL,
      allList: BACKGROUND_SKINS,
    },
  };

  // Upgrades strictly for pickup items
  const UPGRADE_CONFIG = [
    {
      key: 'shield',
      title: '🛡️ Vật phẩm Khiên',
      desc: 'Tăng số lớp khiên chặn đòn nhận được mỗi khi nhặt Khiên.',
      maxLevel: 3,
      costs: [40, 85, 145],
      formatValue: (lvl) => `${1 + lvl} lớp chặn đòn`,
    },
    {
      key: 'gun',
      title: '🔫 Vật phẩm Súng (nhấn F)',
      desc: 'Tăng thời gian giữ súng và tốc độ bắn khi nhấn phím F.',
      maxLevel: 5,
      costs: [35, 65, 100, 145, 200],
      formatValue: (lvl) => `${(7.5 + lvl * 1.5).toFixed(1)}s • hồi ${Math.max(0.14, 0.28 - lvl * 0.03).toFixed(2)}s`,
    },
    {
      key: 'slow',
      title: '⏳ Vật phẩm Làm chậm (1.0x)',
      desc: 'Đưa tốc độ chạy về mức 1.0x trong suốt thời gian hiệu lực.',
      maxLevel: 5,
      costs: [35, 60, 95, 135, 185],
      formatValue: (lvl) => `Khóa tốc độ 1.0x trong ${(6.0 + lvl * 1.5).toFixed(1)}s`,
    },
    {
      key: 'heart',
      title: '❤️ Vật phẩm Máu',
      desc: 'Tăng lượng tim hồi khi nhặt Máu & mở rộng giới hạn tim (+0.5 tim/cấp).',
      maxLevel: 6,
      costs: [30, 55, 85, 120, 165, 220],
      formatValue: (lvl) => `Tối đa ${(1 + lvl * 0.5).toFixed(1)} tim • hồi +${(1 + lvl * 0.5).toFixed(1)}`,
    },
    {
      key: 'magnet',
      title: '🧲 Vật phẩm Nam châm x2',
      desc: 'Kéo dài thời gian hút vật phẩm & nhân đôi vàng nhận được.',
      maxLevel: 4,
      costs: [40, 75, 120, 175],
      formatValue: (lvl) => `${(7.0 + lvl * 1.8).toFixed(1)}s • tầm ${170 + lvl * 45}px`,
    },
    {
      key: 'special',
      title: '⚡ AT-Field & 🪽 Nhảy kép',
      desc: 'Kéo dài thời gian bất tử AT-Field và thời gian bay Nhảy kép.',
      maxLevel: 4,
      costs: [45, 85, 135, 195],
      formatValue: (lvl) => `AT ${(4.5 + lvl * 1.0).toFixed(1)}s • Nhảy kép ${(9 + lvl * 2).toFixed(0)}s`,
    },
  ];

  // Persistent save data
  function loadSaveData() {
    let legacyHigh = 0;
    let legacyGold = 0;
    let legacyChars = [];
    let legacyBlades = [];
    let legacyGuns = [];
    let legacyEqChar = 'default';
    let legacyEqBlade = 'blade_default';
    let legacyEqGun = 'gun_default';
    let legacyUpgrades = null;

    try {
      const rawH = window.localStorage.getItem(LEGACY_HIGH_SCORE_KEY);
      const parsedH = Number.parseInt(rawH, 10);
      if (Number.isFinite(parsedH) && parsedH > 0) legacyHigh = parsedH;

      const rawV2 = window.localStorage.getItem(LEGACY_V2_KEY);
      if (rawV2) {
        const v2 = JSON.parse(rawV2);
        legacyHigh = Math.max(legacyHigh, Number(v2.highScore) || 0);
        legacyGold = Math.max(0, Math.floor(Number(v2.gold) || 0));
        if (Array.isArray(v2.ownedCharacters)) legacyChars = v2.ownedCharacters;
        if (Array.isArray(v2.ownedBlades)) legacyBlades = v2.ownedBlades;
        if (Array.isArray(v2.ownedGuns)) legacyGuns = v2.ownedGuns;
        if (v2.equippedCharacter) legacyEqChar = v2.equippedCharacter;
        if (v2.equippedBlade) legacyEqBlade = v2.equippedBlade;
        if (v2.equippedGun) legacyEqGun = v2.equippedGun;
        if (v2.upgrades) legacyUpgrades = v2.upgrades;
      }
    } catch {
      // Ignore storage errors
    }

    const defaults = {
      highScore: legacyHigh,
      gold: legacyGold,
      upgrades: legacyUpgrades || { shield: 0, gun: 0, slow: 0, heart: 0, magnet: 0, special: 0 },
      ownedCharacters: Array.from(new Set(['default', ...legacyChars])),
      ownedBlades: Array.from(new Set(['blade_default', ...legacyBlades])),
      ownedGuns: Array.from(new Set(['gun_default', ...legacyGuns])),
      ownedBackgrounds: ['bg_default'],
      equippedCharacter: legacyChars.includes(legacyEqChar) ? legacyEqChar : 'default',
      equippedBlade: legacyBlades.includes(legacyEqBlade) ? legacyEqBlade : 'blade_default',
      equippedGun: legacyGuns.includes(legacyEqGun) ? legacyEqGun : 'gun_default',
      equippedBackground: 'bg_default',
    };

    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaults;
      const p = JSON.parse(raw);
      const ownedCharacters = Array.from(new Set(['default', ...(p.ownedCharacters || [])]));
      const ownedBlades = Array.from(new Set(['blade_default', ...(p.ownedBlades || [])]));
      const ownedGuns = Array.from(new Set(['gun_default', ...(p.ownedGuns || [])]));
      const ownedBackgrounds = Array.from(new Set(['bg_default', ...(p.ownedBackgrounds || [])]));
      return {
        highScore: Math.max(legacyHigh, Number(p.highScore) || 0),
        gold: Math.max(0, Math.floor(Number(p.gold) || 0)),
        upgrades: {
          shield: Math.min(3, Math.max(0, Number(p.upgrades?.shield) || 0)),
          gun: Math.min(5, Math.max(0, Number(p.upgrades?.gun) || 0)),
          slow: Math.min(5, Math.max(0, Number(p.upgrades?.slow) || 0)),
          heart: Math.min(6, Math.max(0, Number(p.upgrades?.heart) || 0)),
          magnet: Math.min(4, Math.max(0, Number(p.upgrades?.magnet) || 0)),
          special: Math.min(4, Math.max(0, Number(p.upgrades?.special) || 0)),
        },
        ownedCharacters,
        ownedBlades,
        ownedGuns,
        ownedBackgrounds,
        equippedCharacter: ownedCharacters.includes(p.equippedCharacter) ? p.equippedCharacter : 'default',
        equippedBlade: ownedBlades.includes(p.equippedBlade) ? p.equippedBlade : 'blade_default',
        equippedGun: ownedGuns.includes(p.equippedGun) ? p.equippedGun : 'gun_default',
        equippedBackground: ownedBackgrounds.includes(p.equippedBackground) ? p.equippedBackground : 'bg_default',
      };
    } catch {
      return defaults;
    }
  }

  function persistSaveData() {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(saveData));
      window.localStorage.setItem(LEGACY_HIGH_SCORE_KEY, String(saveData.highScore));
    } catch {
      // Ignore storage errors
    }
  }

  const saveData = loadSaveData();

  function getCharacterSkin(id = saveData.equippedCharacter) {
    return CHARACTER_SKINS.find((s) => s.id === id) || CHARACTER_SKINS[0];
  }
  function getBladeSkin(id = saveData.equippedBlade) {
    return BLADE_SKINS.find((s) => s.id === id) || BLADE_SKINS[0];
  }
  function getGunSkin(id = saveData.equippedGun) {
    return GUN_SKINS.find((s) => s.id === id) || GUN_SKINS[0];
  }
  function getBackgroundSkin(id = saveData.equippedBackground) {
    return BACKGROUND_SKINS.find((s) => s.id === id) || BACKGROUND_SKINS[0];
  }

  function getMaxHalfHearts() { return 2 + saveData.upgrades.heart; }
  function getGunDuration() { return 7.5 + saveData.upgrades.gun * 1.5; }
  function getGunFireCooldown() { return Math.max(0.14, 0.28 - saveData.upgrades.gun * 0.03); }
  function getSlowDuration() { return 6.0 + saveData.upgrades.slow * 1.5; }
  function getMagnetDuration() { return 7.0 + saveData.upgrades.magnet * 1.8; }
  function getMagnetRadius() { return 170 + saveData.upgrades.magnet * 45; }
  function getAtFieldDuration() { return 4.5 + saveData.upgrades.special * 1.0; }
  function getDoubleJumpDuration() { return 9.0 + saveData.upgrades.special * 2.0; }

  // Audio synthesizer
  let soundEnabled = true;
  let audioCtx = null;

  function ensureAudio() {
    if (!soundEnabled) return null;
    try {
      if (!audioCtx) {
        const AudioContextClass = window.AudioContext || window.webkitAudioContext;
        if (!AudioContextClass) return null;
        audioCtx = new AudioContextClass();
      }
      if (audioCtx.state === 'suspended') audioCtx.resume().catch(() => {});
      return audioCtx;
    } catch {
      return null;
    }
  }

  function playTone(freqStart, freqEnd, duration, type = 'triangle', volume = 0.07) {
    const ac = ensureAudio();
    if (!ac) return;
    try {
      const now = ac.currentTime;
      const osc = ac.createOscillator();
      const gain = ac.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freqStart, now);
      osc.frequency.exponentialRampToValueAtTime(Math.max(40, freqEnd), now + duration);
      gain.gain.setValueAtTime(volume, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
      osc.connect(gain);
      gain.connect(ac.destination);
      osc.start(now);
      osc.stop(now + duration);
    } catch {
      // Ignore audio errors
    }
  }

  // Parallax elements
  const stars = Array.from({ length: 48 }, (_, i) => ({
    x: (i * 97) % WIDTH,
    y: 16 + ((i * 53) % 175),
    r: i % 3 === 0 ? 1.8 : 1.1,
    speedFactor: 0.05 + (i % 4) * 0.02,
    phase: i * 0.7,
  }));

  const buildings = Array.from({ length: 14 }, (_, i) => ({
    x: i * 74,
    w: 44 + (i % 4) * 14,
    h: 55 + ((i * 37) % 95),
  }));

  const keys = { left: false, right: false };

  const state = {
    mode: 'start', // 'start' | 'playing' | 'paused' | 'gameover'
    modeBeforeModal: 'start',
    score: 0,
    distance: 0,
    speed: BASE_SPEED,
    kills: 0,
    runGold: 0,
    lastMilestone: 0,
    groundOffset: 0,
    obstacleTimer: 1.0,
    monsterTimer: 2.2,
    itemTimer: 3.4,
    platformTimer: 2.6,
    pitTimer: 4.8,
    elapsed: 0,
    shakeTime: 0,
    gameoverTimestamp: 0,
    obstacles: [],
    monsters: [],
    enemyBullets: [],
    playerBullets: [],
    items: [],
    platforms: [],
    pits: [],
    particles: [],
    floatingTexts: [],
  };

  const player = {
    x: 180,
    y: GROUND_Y - 52,
    w: 36,
    h: 52,
    vy: 0,
    vx: 0,
    onGround: true,
    airJumpsLeft: 0,
    jumpBuffer: 0,
    runCycle: 0,
    halfHearts: getMaxHalfHearts(),
    maxHalfHearts: getMaxHalfHearts(),
    invulnTime: 0,
    shieldCharges: 0,
    gunTime: 0,
    gunCooldown: 0,
    gunShowTime: 0,
    muzzleFlashTime: 0,
    slowTime: 0,
    magnetTime: 0,
    atFieldTime: 0,
    doubleJumpTime: 0,
    slashCooldown: 0,
    slashActiveTime: 0,
    slashHitIds: new Set(),
    afterimages: [],
    afterimageTimer: 0,
  };

  const gachaState = {
    banner: 'character', // 'character' | 'weapon' | 'background'
    isSpinning: false,
    spinStart: 0,
    spinDuration: 2900,
    spinTargetX: 0,
    lastTickIndex: -1,
    pendingResults: null,
    winnerCardEl: null,
  };

  const wardrobe = {
    tab: 'character', // 'character' | 'blade' | 'gun' | 'background'
    selectedId: saveData.equippedCharacter,
    previewActionTime: 0,
    previewActionType: 'slash',
  };

  let nextEntityId = 1;

  // Render SVG Hearts in HUD
  function renderHeartsHud() {
    const totalHearts = Math.ceil(player.maxHalfHearts / 2);
    let html = '';
    for (let i = 0; i < totalHearts; i += 1) {
      const heartStart = i * 2;
      const filled = Math.max(0, Math.min(2, player.halfHearts - heartStart));
      if (filled === 2) {
        html += `<svg class="heart-icon" viewBox="0 0 24 24" aria-hidden="true"><path fill="#fb7185" d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>`;
      } else if (filled === 1) {
        html += `<svg class="heart-icon" viewBox="0 0 24 24" aria-hidden="true"><defs><linearGradient id="halfHeart${i}" x1="0" x2="1" y1="0" y2="0"><stop offset="50%" stop-color="#fb7185"/><stop offset="50%" stop-color="#334155"/></linearGradient></defs><path fill="url(#halfHeart${i})" stroke="#fb7185" stroke-width="1.2" d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>`;
      } else {
        html += `<svg class="heart-icon" viewBox="0 0 24 24" aria-hidden="true"><path fill="#1e293b" stroke="#475569" stroke-width="1.4" d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>`;
      }
    }
    heartsDisplayEl.innerHTML = html;
  }

  function updateHud() {
    currentScoreEl.textContent = String(state.score);
    highScoreEl.textContent = String(saveData.highScore);
    goldDisplayEl.textContent = String(saveData.gold + (state.mode === 'playing' ? state.runGold : 0));
    startHighScoreEl.textContent = String(saveData.highScore);
    startGoldEl.textContent = String(saveData.gold);
    upgradeGoldEl.textContent = String(saveData.gold);
    gachaGoldEl.textContent = String(saveData.gold);

    const effectiveMult = player.slowTime > 0 ? 1.0 : state.speed / BASE_SPEED;
    speedDisplayEl.textContent = `${effectiveMult.toFixed(1)}x`;
    activeSkinNameEl.textContent = `${getCharacterSkin().name} • ${getBackgroundSkin().name}`;

    buffShieldEl.classList.toggle('hidden', player.shieldCharges <= 0);
    if (player.shieldCharges > 0) buffShieldCountEl.textContent = String(player.shieldCharges);

    buffGunEl.classList.toggle('hidden', player.gunTime <= 0);
    if (player.gunTime > 0) buffGunTimeEl.textContent = `${player.gunTime.toFixed(1)}s`;

    buffSlowEl.classList.toggle('hidden', player.slowTime <= 0);
    if (player.slowTime > 0) buffSlowTimeEl.textContent = `${player.slowTime.toFixed(1)}s`;

    buffMagnetEl.classList.toggle('hidden', player.magnetTime <= 0);
    if (player.magnetTime > 0) buffMagnetTimeEl.textContent = `${player.magnetTime.toFixed(1)}s`;

    buffAtfieldEl.classList.toggle('hidden', player.atFieldTime <= 0);
    if (player.atFieldTime > 0) buffAtfieldTimeEl.textContent = `${player.atFieldTime.toFixed(1)}s`;

    buffDoubleJumpEl.classList.toggle('hidden', player.doubleJumpTime <= 0);
    if (player.doubleJumpTime > 0) buffDoubleJumpTimeEl.textContent = `${player.doubleJumpTime.toFixed(1)}s`;

    renderHeartsHud();
  }

  function addFloatingText(x, y, text, color) {
    state.floatingTexts.push({ x, y, text, color, life: 0.9, maxLife: 0.9 });
  }

  function spawnParticles(x, y, color, count, maxSpeed) {
    for (let i = 0; i < count; i += 1) {
      const angle = Math.random() * Math.PI * 2;
      const spd = 40 + Math.random() * maxSpeed;
      state.particles.push({
        x,
        y,
        vx: Math.cos(angle) * spd,
        vy: Math.sin(angle) * spd - 45,
        life: 0.24 + Math.random() * 0.28,
        maxLife: 0.52,
        size: 2 + Math.random() * 3.5,
        color,
      });
    }
  }

  function spawnDust() {
    const skin = getCharacterSkin();
    const color =
      skin.rarity === 'SSR'
        ? skin.auraColor
        : skin.rarity === 'SR'
        ? skin.secondary
        : 'rgba(148, 163, 184, 0.72)';
    state.particles.push({
      x: player.x + 6 + Math.random() * 10,
      y: player.y + player.h - 2,
      vx: -state.speed * 0.32 - Math.random() * 40,
      vy: -20 - Math.random() * 45,
      life: 0.22 + Math.random() * 0.14,
      maxLife: 0.36,
      size: skin.rarity === 'SSR' ? 3.2 : 2.3,
      color,
    });
  }

  function resetGame() {
    state.score = 0;
    state.distance = 0;
    state.speed = BASE_SPEED;
    state.kills = 0;
    state.runGold = 0;
    state.lastMilestone = 0;
    state.obstacleTimer = 1.05;
    state.monsterTimer = 2.2;
    state.itemTimer = 3.4;
    state.platformTimer = 2.2;
    state.pitTimer = 3.0;
    state.shakeTime = 0;
    state.obstacles = [];
    state.monsters = [];
    state.enemyBullets = [];
    state.playerBullets = [];
    state.items = [];
    state.platforms = [];
    state.pits = [];
    state.particles = [];
    state.floatingTexts = [];

    player.x = 180;
    player.y = GROUND_Y - player.h;
    player.vy = 0;
    player.vx = 0;
    player.onGround = true;
    player.airJumpsLeft = 0;
    player.jumpBuffer = 0;
    player.runCycle = 0;
    player.maxHalfHearts = getMaxHalfHearts();
    player.halfHearts = player.maxHalfHearts;
    player.invulnTime = 0;
    player.shieldCharges = 0;
    player.gunTime = 0;
    player.gunCooldown = 0;
    player.gunShowTime = 0;
    player.muzzleFlashTime = 0;
    player.slowTime = 0;
    player.magnetTime = 0;
    player.atFieldTime = 0;
    player.doubleJumpTime = 0;
    player.slashCooldown = 0;
    player.slashActiveTime = 0;
    player.slashHitIds.clear();
    player.afterimages = [];
    player.afterimageTimer = 0;

    updateHud();
  }

  function startGame() {
    ensureAudio();
    closeModals(false);
    resetGame();
    state.mode = 'playing';
    startScreenEl.classList.add('hidden');
    gameoverScreenEl.classList.add('hidden');
    playTone(320, 560, 0.12, 'sine', 0.06);
  }

  function triggerGameOver() {
    state.mode = 'gameover';
    state.shakeTime = 0.32;
    state.gameoverTimestamp = performance.now();

    const distanceBonusGold = Math.max(10, Math.floor(state.score / 5));
    const totalRunGold = state.runGold + distanceBonusGold;
    saveData.gold += totalRunGold;

    const isNewRecord = state.score > saveData.highScore;
    if (isNewRecord) saveData.highScore = state.score;
    persistSaveData();

    spawnParticles(player.x + player.w / 2, player.y + player.h / 2, '#fb7185', 26, 260);
    playTone(210, 65, 0.28, 'sawtooth', 0.08);

    updateHud();
    finalScoreEl.textContent = String(state.score);
    finalHighScoreEl.textContent = String(saveData.highScore);
    finalGoldEarnedEl.textContent = `+${totalRunGold}`;
    newRecordBadgeEl.classList.toggle('hidden', !isNewRecord);
    gameoverScreenEl.classList.remove('hidden');
  }

  function damagePlayer(fromPit = false) {
    if (!fromPit && (player.invulnTime > 0 || player.atFieldTime > 0)) return;
    if (state.mode !== 'playing') return;

    if (fromPit && player.atFieldTime > 0) {
      player.y = GROUND_Y - player.h - 90;
      player.vy = -340;
      addFloatingText(player.x, player.y, '⚡ AT-Field Cứu hộ!', '#fb923c');
      return;
    }

    if (player.shieldCharges > 0) {
      player.shieldCharges -= 1;
      player.invulnTime = 0.9;
      state.shakeTime = 0.16;
      spawnParticles(player.x + player.w / 2, player.y + player.h / 2, '#38bdf8', 18, 210);
      addFloatingText(player.x + 8, player.y - 10, '🛡️ Khiên chặn!', '#7dd3fc');
      playTone(480, 180, 0.18, 'triangle', 0.08);
      if (fromPit) {
        player.y = GROUND_Y - player.h - 90;
        player.vy = -360;
      }
      updateHud();
      return;
    }

    player.halfHearts = Math.max(0, player.halfHearts - 1);
    player.invulnTime = 1.1;
    state.shakeTime = 0.22;
    spawnParticles(player.x + player.w / 2, player.y + player.h / 2, '#fb7185', 14, 190);
    addFloatingText(player.x + 6, Math.max(40, player.y - 10), fromPit ? 'Rơi hố -0.5 ❤️' : '-0.5 ❤️', '#fb7185');
    playTone(190, 95, 0.18, 'sawtooth', 0.07);
    updateHud();

    if (player.halfHearts <= 0) {
      triggerGameOver();
    } else if (fromPit) {
      player.y = GROUND_Y - player.h - 95;
      player.vy = -380;
    }
  }

  // Pressing F: fires Gun ONLY if Gun item is active; otherwise performs Blade slash!
  function triggerActionF() {
    if (state.mode !== 'playing') return;

    if (player.gunTime > 0) {
      if (player.gunCooldown > 0) return;
      const gunSkin = getGunSkin();
      player.gunCooldown = getGunFireCooldown();
      player.gunShowTime = 0.28;
      player.muzzleFlashTime = 0.1;

      const baseY = player.y + player.h * 0.42;
      if (gunSkin.style === 'gatling') {
        state.playerBullets.push(
          { x: player.x + player.w + 4, y: baseY - 6, w: 18, h: 5, vx: 740, color: gunSkin.bulletColor, style: 'gatling', pierce: false },
          { x: player.x + player.w + 4, y: baseY + 5, w: 18, h: 5, vx: 740, color: gunSkin.bulletColor, style: 'gatling', pierce: false }
        );
      } else if (gunSkin.style === 'positron') {
        state.playerBullets.push({
          x: player.x + player.w + 4,
          y: baseY - 6,
          w: 46,
          h: 12,
          vx: 920,
          color: gunSkin.bulletColor,
          style: 'positron',
          pierce: true,
        });
        state.shakeTime = Math.max(state.shakeTime, 0.09);
      } else if (gunSkin.style === 'launcher') {
        state.playerBullets.push({
          x: player.x + player.w + 4,
          y: baseY - 6,
          w: 20,
          h: 14,
          vx: 630,
          color: gunSkin.bulletColor,
          style: 'launcher',
          pierce: false,
        });
      } else {
        state.playerBullets.push({
          x: player.x + player.w + 4,
          y: baseY - 3,
          w: 18,
          h: 6,
          vx: 720,
          color: gunSkin.bulletColor,
          style: gunSkin.style,
          pierce: false,
        });
      }

      spawnParticles(player.x + player.w + 10, baseY, gunSkin.bulletColor, gunSkin.rarity === 'SSR' ? 14 : 6, 130);
      playTone(gunSkin.style === 'positron' ? 880 : 660, 240, 0.1, 'square', 0.06);
      return;
    }

    if (player.slashCooldown > 0) return;
    player.slashCooldown = 0.4;
    player.slashActiveTime = 0.18;
    player.slashHitIds.clear();
    const blade = getBladeSkin();
    if (blade.rarity === 'SSR') {
      spawnParticles(player.x + player.w + 26, player.y + player.h * 0.45, blade.slashColor, 10, 150);
    }
    playTone(blade.rarity === 'SSR' ? 620 : 520, 210, 0.11, 'triangle', 0.07);
  }

  function getSlashBox() {
    const blade = getBladeSkin();
    const extraRange = blade.rarity === 'SSR' ? 22 : blade.rarity === 'SR' ? 10 : 0;
    return {
      x: player.x + player.w - 4,
      y: player.y - 16,
      w: 84 + extraRange,
      h: player.h + 26,
    };
  }

  function killMonster(monster) {
    state.kills += 1;
    const mult = player.magnetTime > 0 ? 2 : 1;
    const goldGain = monster.goldValue * mult;
    state.runGold += goldGain;
    state.score += 20;
    spawnParticles(monster.x + monster.w / 2, monster.y + monster.h / 2, monster.color, 18, 220);
    addFloatingText(monster.x, monster.y - 8, `+${goldGain} 🪙`, '#fbbf24');
    playTone(420, 740, 0.12, 'square', 0.06);
  }

  function isRangeOverPit(x, w, margin = 20) {
    return state.pits.some((pit) => x + w + margin > pit.x && x - margin < pit.x + pit.w);
  }

  // Spawners
  function spawnPlatform() {
    const w = 125 + Math.floor(Math.random() * 65);
    const y = GROUND_Y - (84 + Math.floor(Math.random() * 38));
    const plat = { x: WIDTH + 30, y, w, h: 14 };
    state.platforms.push(plat);

    // 45% chance to place a pickup item right above the elevated platform!
    if (Math.random() < 0.45) {
      const types = ['shield', 'gun', 'slow', 'heart', 'magnet', 'atfield', 'doublejump'];
      const type = types[Math.floor(Math.random() * types.length)];
      state.items.push({
        type,
        x: plat.x + plat.w * 0.5 - 15,
        y: plat.y - 38,
        baseY: plat.y - 38,
        w: 30,
        h: 30,
        phase: Math.random() * Math.PI * 2,
      });
    }

    state.platformTimer = 3.2 + Math.random() * 2.6;
  }

  function spawnPit() {
    const w = 88 + Math.floor(Math.random() * 44);
    const x = WIDTH + 40;
    // Avoid overlapping existing obstacles/monsters near spawn edge
    const tooClose = state.obstacles.some((o) => Math.abs(o.x - x) < 120);
    if (!tooClose) {
      state.pits.push({ x, w });
    }
    state.pitTimer = 3.8 + Math.random() * 2.8;
  }

  function spawnObstacle() {
    const x = WIDTH + 24;
    if (isRangeOverPit(x, 64, 34)) {
      state.obstacleTimer = 0.55;
      return;
    }

    const roll = Math.random();
    let obs;
    if (roll > 0.62) {
      const h = 58 + Math.floor(Math.random() * 14);
      obs = { type: 'tall', x, y: GROUND_Y - h, w: 28, h };
    } else if (roll > 0.34 && state.score >= 40) {
      const h = 36 + Math.floor(Math.random() * 8);
      obs = { type: 'double', x, y: GROUND_Y - h, w: 64, h };
    } else {
      const h = 38 + Math.floor(Math.random() * 10);
      obs = { type: 'low', x, y: GROUND_Y - h, w: 34, h };
    }
    state.obstacles.push(obs);

    const speedRatio = (state.speed - BASE_SPEED) / (MAX_SPEED - BASE_SPEED);
    const minT = 1.1 - speedRatio * 0.32;
    const maxT = 1.9 - speedRatio * 0.55;
    state.obstacleTimer = minT + Math.random() * Math.max(0.25, maxT - minT);
  }

  function spawnMonster() {
    const x = WIDTH + 24;
    const roll = Math.random();
    let monster;

    if (roll < 0.36 || isRangeOverPit(x, 42, 24)) {
      const flyY = GROUND_Y - 84 - Math.random() * 46;
      monster = {
        id: nextEntityId++,
        type: 'flyer',
        x,
        y: flyY,
        baseY: flyY,
        w: 40,
        h: 34,
        speedMult: 0.68,
        shootTimer: 0.85 + Math.random() * 0.6,
        goldValue: 15,
        color: '#ec4899',
        phase: Math.random() * Math.PI * 2,
      };
    } else if (roll < 0.68) {
      monster = {
        id: nextEntityId++,
        type: 'shooter',
        x,
        y: GROUND_Y - 46,
        baseY: GROUND_Y - 46,
        w: 38,
        h: 46,
        speedMult: 0.62,
        shootTimer: 0.9 + Math.random() * 0.7,
        goldValue: 12,
        color: '#a855f7',
        phase: Math.random() * Math.PI * 2,
      };
    } else {
      monster = {
        id: nextEntityId++,
        type: 'charger',
        x,
        y: GROUND_Y - 40,
        baseY: GROUND_Y - 40,
        w: 40,
        h: 40,
        speedMult: 1.12,
        shootTimer: 99,
        goldValue: 10,
        color: '#ef4444',
        phase: Math.random() * Math.PI * 2,
      };
    }

    state.monsters.push(monster);
    const speedRatio = (state.speed - BASE_SPEED) / (MAX_SPEED - BASE_SPEED);
    state.monsterTimer = 2.1 - speedRatio * 0.65 + Math.random() * 1.15;
  }

  function spawnItem() {
    const types = ['shield', 'gun', 'slow', 'heart', 'magnet', 'atfield', 'doublejump'];
    const type = types[Math.floor(Math.random() * types.length)];
    const y = GROUND_Y - (Math.random() > 0.45 ? 92 : 46);
    state.items.push({
      type,
      x: WIDTH + 24,
      y,
      baseY: y,
      w: 30,
      h: 30,
      phase: Math.random() * Math.PI * 2,
    });
    state.itemTimer = 4.6 + Math.random() * 3.0;
  }

  function applyItem(item) {
    if (item.type === 'shield') {
      const maxShield = 1 + saveData.upgrades.shield;
      player.shieldCharges = maxShield;
      addFloatingText(item.x, item.y - 8, `🛡️ Khiên x${maxShield}!`, '#38bdf8');
      playTone(420, 680, 0.16, 'sine', 0.08);
    } else if (item.type === 'gun') {
      player.gunTime = getGunDuration();
      player.gunCooldown = 0;
      addFloatingText(item.x, item.y - 8, '🔫 Súng (nhấn F)!', '#fb923c');
      playTone(360, 720, 0.16, 'square', 0.07);
    } else if (item.type === 'slow') {
      player.slowTime = getSlowDuration();
      addFloatingText(item.x, item.y - 8, '⏳ Tốc độ 1.0x!', '#c084fc');
      playTone(580, 260, 0.22, 'sine', 0.08);
    } else if (item.type === 'heart') {
      const healHalfHearts = 2 + saveData.upgrades.heart;
      if (player.halfHearts < player.maxHalfHearts) {
        player.halfHearts = Math.min(player.maxHalfHearts, player.halfHearts + healHalfHearts);
        addFloatingText(item.x, item.y - 8, `+${(healHalfHearts / 2).toFixed(1)} ❤️`, '#fb7185');
      } else {
        const bonus = player.magnetTime > 0 ? 30 : 15;
        state.runGold += bonus;
        addFloatingText(item.x, item.y - 8, `Đầy máu +${bonus}🪙`, '#fbbf24');
      }
      playTone(500, 820, 0.15, 'triangle', 0.08);
    } else if (item.type === 'magnet') {
      player.magnetTime = getMagnetDuration();
      addFloatingText(item.x, item.y - 8, '🧲 Nam châm x2!', '#fde047');
      playTone(440, 760, 0.16, 'sine', 0.07);
    } else if (item.type === 'atfield') {
      player.atFieldTime = getAtFieldDuration();
      addFloatingText(item.x, item.y - 8, '⚡ AT-Field Bất tử!', '#fb923c');
      playTone(300, 900, 0.22, 'triangle', 0.08);
    } else if (item.type === 'doublejump') {
      player.doubleJumpTime = getDoubleJumpDuration();
      player.airJumpsLeft = 1;
      addFloatingText(item.x, item.y - 8, '🪽 Nhảy kép!', '#4ade80');
      playTone(480, 860, 0.16, 'sine', 0.07);
    }
    spawnParticles(item.x + 15, item.y + 15, '#fef08a', 14, 170);
    updateHud();
  }

  function rectsOverlap(a, b, padA = 4, padB = 3) {
    return (
      a.x + padA < b.x + b.w - padB &&
      a.x + a.w - padA > b.x + padB &&
      a.y + padA < b.y + b.h - padB &&
      a.y + a.h - padA > b.y + padB
    );
  }

  // Update loop
  function update(dt) {
    state.elapsed += dt;
    if (state.shakeTime > 0) state.shakeTime = Math.max(0, state.shakeTime - dt);
    if (wardrobe.previewActionTime > 0) wardrobe.previewActionTime = Math.max(0, wardrobe.previewActionTime - dt);

    for (let i = state.particles.length - 1; i >= 0; i -= 1) {
      const p = state.particles[i];
      p.life -= dt;
      if (p.life <= 0) state.particles.splice(i, 1);
      else {
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.vy += 420 * dt;
      }
    }

    for (let i = state.floatingTexts.length - 1; i >= 0; i -= 1) {
      const ft = state.floatingTexts[i];
      ft.life -= dt;
      ft.y -= 36 * dt;
      if (ft.life <= 0) state.floatingTexts.splice(i, 1);
    }

    if (state.mode === 'paused') return;

    const effectiveSpeed = state.mode === 'playing' && player.slowTime > 0 ? BASE_SPEED : state.speed;
    const timeScale = state.mode === 'playing' ? effectiveSpeed / Math.max(BASE_SPEED, state.speed) : 1;
    const worldDt = dt * timeScale;

    const scrollSpeed = state.mode === 'playing' ? effectiveSpeed : 80;
    state.groundOffset = (state.groundOffset + scrollSpeed * dt) % 48;

    for (const s of stars) {
      s.x -= scrollSpeed * s.speedFactor * dt;
      if (s.x < -4) s.x = WIDTH + 4;
    }

    for (const b of buildings) {
      b.x -= scrollSpeed * 0.18 * dt;
      if (b.x + b.w < 0) b.x = WIDTH + 20 + Math.random() * 40;
    }

    if (state.mode !== 'playing') {
      if (state.mode === 'start') player.runCycle += dt * 7;
      return;
    }

    // Score & progressive speed
    state.distance += state.speed * worldDt;
    state.score = Math.max(state.score, Math.floor(state.distance / 18));
    state.speed = Math.min(MAX_SPEED, BASE_SPEED + state.score * 0.36);

    const milestone = Math.floor(state.score / 100);
    if (milestone > state.lastMilestone && state.score > 0) {
      state.lastMilestone = milestone;
      playTone(520, 780, 0.14, 'triangle', 0.06);
    }

    // Timers
    if (player.invulnTime > 0) player.invulnTime = Math.max(0, player.invulnTime - dt);
    if (player.slashCooldown > 0) player.slashCooldown = Math.max(0, player.slashCooldown - dt);
    if (player.slashActiveTime > 0) player.slashActiveTime = Math.max(0, player.slashActiveTime - dt);
    if (player.gunTime > 0) player.gunTime = Math.max(0, player.gunTime - dt);
    if (player.gunCooldown > 0) player.gunCooldown = Math.max(0, player.gunCooldown - dt);
    if (player.gunShowTime > 0) player.gunShowTime = Math.max(0, player.gunShowTime - dt);
    if (player.muzzleFlashTime > 0) player.muzzleFlashTime = Math.max(0, player.muzzleFlashTime - dt);
    if (player.slowTime > 0) player.slowTime = Math.max(0, player.slowTime - dt);
    if (player.magnetTime > 0) player.magnetTime = Math.max(0, player.magnetTime - dt);
    if (player.atFieldTime > 0) player.atFieldTime = Math.max(0, player.atFieldTime - dt);
    if (player.doubleJumpTime > 0) player.doubleJumpTime = Math.max(0, player.doubleJumpTime - dt);

    // SSR / SR Afterimages
    const activeChar = getCharacterSkin();
    for (let i = player.afterimages.length - 1; i >= 0; i -= 1) {
      const ag = player.afterimages[i];
      ag.x -= state.speed * 0.55 * worldDt;
      ag.life -= dt;
      if (ag.life <= 0) player.afterimages.splice(i, 1);
    }
    if (activeChar.rarity === 'SSR' || activeChar.rarity === 'SR') {
      player.afterimageTimer -= dt;
      const interval = activeChar.rarity === 'SSR' ? 0.042 : 0.095;
      if (player.afterimageTimer <= 0) {
        player.afterimageTimer = interval;
        player.afterimages.push({
          x: player.x,
          y: player.y,
          runCycle: player.runCycle,
          life: activeChar.rarity === 'SSR' ? 0.25 : 0.14,
          maxLife: activeChar.rarity === 'SSR' ? 0.25 : 0.14,
        });
      }
      if (activeChar.rarity === 'SSR' && Math.random() < dt * 18) {
        state.particles.push({
          x: player.x + Math.random() * player.w,
          y: player.y + Math.random() * player.h,
          vx: -state.speed * 0.25 + (Math.random() - 0.5) * 40,
          vy: -30 - Math.random() * 50,
          life: 0.35,
          maxLife: 0.35,
          size: 2.5,
          color: activeChar.auraColor,
        });
      }
    }

    // Controlled forward advance, snappy backward retreat
    if (keys.right && !keys.left) player.vx = PLAYER_FORWARD_SPEED;
    else if (keys.left && !keys.right) player.vx = -PLAYER_BACKWARD_SPEED;
    else player.vx = 0;
    player.x += player.vx * dt;
    if (player.x < PLAYER_MIN_X) player.x = PLAYER_MIN_X;
    if (player.x > PLAYER_MAX_X) player.x = PLAYER_MAX_X;

    // Move platforms & pits first so landing checks are frame-accurate
    for (let i = state.platforms.length - 1; i >= 0; i -= 1) {
      state.platforms[i].x -= state.speed * worldDt;
      if (state.platforms[i].x + state.platforms[i].w < -60) state.platforms.splice(i, 1);
    }
    for (let i = state.pits.length - 1; i >= 0; i -= 1) {
      state.pits[i].x -= state.speed * worldDt;
      if (state.pits[i].x + state.pits[i].w < -60) state.pits.splice(i, 1);
    }

    // Jump & Double Jump
    if (player.jumpBuffer > 0) player.jumpBuffer = Math.max(0, player.jumpBuffer - dt);
    if (player.jumpBuffer > 0) {
      if (player.onGround) {
        player.vy = JUMP_VELOCITY;
        player.onGround = false;
        player.jumpBuffer = 0;
        player.airJumpsLeft = player.doubleJumpTime > 0 ? 1 : 0;
        spawnParticles(player.x + player.w / 2, player.y + player.h, activeChar.auraColor, 8, 120);
        playTone(280, 520, 0.11, 'sine', 0.06);
      } else if (player.doubleJumpTime > 0 && player.airJumpsLeft > 0) {
        player.vy = JUMP_VELOCITY * 0.92;
        player.airJumpsLeft -= 1;
        player.jumpBuffer = 0;
        spawnParticles(player.x + player.w / 2, player.y + player.h, '#4ade80', 12, 160);
        playTone(420, 760, 0.12, 'sine', 0.07);
      }
    }

    const prevBottom = player.y + player.h;
    const wasOnGround = player.onGround;
    player.vy += GRAVITY * dt;
    player.y += player.vy * dt;
    const currBottom = player.y + player.h;
    player.onGround = false;

    // Check landing on elevated platforms (one-way from above)
    const footLeft = player.x + 6;
    const footRight = player.x + player.w - 6;
    if (player.vy >= 0) {
      for (const plat of state.platforms) {
        if (
          footRight > plat.x &&
          footLeft < plat.x + plat.w &&
          prevBottom <= plat.y + 12 &&
          currBottom >= plat.y
        ) {
          player.y = plat.y - player.h;
          player.vy = 0;
          player.onGround = true;
          player.airJumpsLeft = player.doubleJumpTime > 0 ? 1 : 0;
          if (!wasOnGround) spawnParticles(player.x + player.w / 2, plat.y, '#38bdf8', 5, 85);
          break;
        }
      }
    }

    // Check ground landing (only if NOT over a pit!)
    const footCenter = player.x + player.w * 0.5;
    const overPit = state.pits.some((pit) => footCenter > pit.x + 8 && footCenter < pit.x + pit.w - 8);
    if (!player.onGround && !overPit && prevBottom <= GROUND_Y + 14 && currBottom >= GROUND_Y && player.vy >= 0) {
      player.y = GROUND_Y - player.h;
      player.vy = 0;
      player.onGround = true;
      player.airJumpsLeft = player.doubleJumpTime > 0 ? 1 : 0;
      if (!wasOnGround) spawnParticles(player.x + player.w / 2, GROUND_Y, '#94a3b8', 5, 90);
    }

    // Fell into a pit!
    if (player.y > HEIGHT + 24) {
      damagePlayer(true);
      if (state.mode !== 'playing') return;
    }

    if (player.onGround) {
      player.runCycle += dt * (9.5 + (state.speed / BASE_SPEED) * 4.5);
      if (Math.random() < dt * 15) spawnDust();
    }

    // Spawners
    state.platformTimer -= worldDt;
    if (state.platformTimer <= 0) spawnPlatform();

    state.pitTimer -= worldDt;
    if (state.pitTimer <= 0) spawnPit();

    state.obstacleTimer -= worldDt;
    if (state.obstacleTimer <= 0) spawnObstacle();

    state.monsterTimer -= worldDt;
    if (state.monsterTimer <= 0) spawnMonster();

    state.itemTimer -= worldDt;
    if (state.itemTimer <= 0) spawnItem();

    const slashBox = player.slashActiveTime > 0 ? getSlashBox() : null;

    // Obstacles
    for (let i = state.obstacles.length - 1; i >= 0; i -= 1) {
      const obs = state.obstacles[i];
      obs.x -= state.speed * worldDt;
      if (rectsOverlap(player, obs, 5, 4)) {
        if (player.atFieldTime > 0) {
          spawnParticles(obs.x + obs.w / 2, obs.y + obs.h / 2, '#fb923c', 16, 220);
          state.score += 10;
          state.obstacles.splice(i, 1);
          continue;
        }
        damagePlayer();
        if (state.mode !== 'playing') return;
        state.obstacles.splice(i, 1);
        continue;
      }
      if (obs.x + obs.w < -50) state.obstacles.splice(i, 1);
    }

    // Monsters
    for (let i = state.monsters.length - 1; i >= 0; i -= 1) {
      const m = state.monsters[i];
      m.x -= state.speed * m.speedMult * worldDt;
      if (m.type === 'flyer') {
        m.y = m.baseY + Math.sin(state.elapsed * 4.5 + m.phase) * 14;
      }

      if ((m.type === 'shooter' || m.type === 'flyer') && m.x < WIDTH - 20 && m.x > player.x + 60) {
        m.shootTimer -= worldDt;
        if (m.shootTimer <= 0) {
          m.shootTimer = 1.45 + Math.random() * 0.65;
          const bulletSpeed = state.speed * 0.65 + 170;
          const dy = m.type === 'flyer' ? (player.y + player.h / 2 - (m.y + m.h / 2)) * 0.35 : 0;
          state.enemyBullets.push({
            id: nextEntityId++,
            x: m.x - 10,
            y: m.y + m.h * 0.42,
            w: 14,
            h: 8,
            vx: -bulletSpeed,
            vy: Math.max(-120, Math.min(120, dy)),
          });
          playTone(300, 160, 0.08, 'sawtooth', 0.04);
        }
      }

      if (slashBox && !player.slashHitIds.has(m.id) && rectsOverlap(slashBox, m, 0, 0)) {
        player.slashHitIds.add(m.id);
        killMonster(m);
        state.monsters.splice(i, 1);
        continue;
      }

      if (rectsOverlap(player, m, 5, 4)) {
        if (player.atFieldTime > 0) {
          killMonster(m);
          state.monsters.splice(i, 1);
          continue;
        }
        damagePlayer();
        if (state.mode !== 'playing') return;
        spawnParticles(m.x + m.w / 2, m.y + m.h / 2, m.color, 12, 170);
        state.monsters.splice(i, 1);
        continue;
      }

      if (m.x + m.w < -60) state.monsters.splice(i, 1);
    }

    // Enemy bullets (CANNOT be slashed!)
    for (let i = state.enemyBullets.length - 1; i >= 0; i -= 1) {
      const eb = state.enemyBullets[i];
      eb.x += eb.vx * worldDt;
      eb.y += eb.vy * worldDt;

      if (rectsOverlap(player, eb, 5, 2)) {
        if (player.atFieldTime > 0) {
          spawnParticles(eb.x, eb.y, '#fb923c', 8, 120);
          state.enemyBullets.splice(i, 1);
          continue;
        }
        damagePlayer();
        if (state.mode !== 'playing') return;
        state.enemyBullets.splice(i, 1);
        continue;
      }

      if (eb.x < -40 || eb.y < -30 || eb.y > HEIGHT + 30) {
        state.enemyBullets.splice(i, 1);
      }
    }

    // Player bullets (fired ONLY when pressing F while Gun is active)
    for (let i = state.playerBullets.length - 1; i >= 0; i -= 1) {
      const pb = state.playerBullets[i];
      pb.x += pb.vx * dt;
      let hit = false;

      for (let j = state.monsters.length - 1; j >= 0; j -= 1) {
        if (rectsOverlap(pb, state.monsters[j], 0, 0)) {
          killMonster(state.monsters[j]);
          state.monsters.splice(j, 1);
          if (!pb.pierce) {
            hit = true;
            break;
          }
        }
      }

      if (hit || pb.x > WIDTH + 50) state.playerBullets.splice(i, 1);
    }

    // Pickup items
    const magnetRadius = player.magnetTime > 0 ? getMagnetRadius() : 0;
    for (let i = state.items.length - 1; i >= 0; i -= 1) {
      const item = state.items[i];
      item.x -= state.speed * 0.85 * worldDt;
      item.y = item.baseY + Math.sin(state.elapsed * 5 + item.phase) * 6;

      if (magnetRadius > 0) {
        const dx = player.x + player.w / 2 - (item.x + item.w / 2);
        const dy = player.y + player.h / 2 - (item.y + item.h / 2);
        const dist = Math.hypot(dx, dy);
        if (dist < magnetRadius && dist > 1) {
          item.x += (dx / dist) * 420 * dt;
          item.baseY += (dy / dist) * 420 * dt;
          item.y = item.baseY;
        }
      }

      if (rectsOverlap(player, item, 2, 2)) {
        applyItem(item);
        state.items.splice(i, 1);
        continue;
      }

      if (item.x + item.w < -40) state.items.splice(i, 1);
    }

    updateHud();
  }

  // Drawing helpers
  function drawRoundedRect(targetCtx, x, y, w, h, r) {
    targetCtx.beginPath();
    targetCtx.moveTo(x + r, y);
    targetCtx.lineTo(x + w - r, y);
    targetCtx.quadraticCurveTo(x + w, y, x + w, y + r);
    targetCtx.lineTo(x + w, y + h - r);
    targetCtx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    targetCtx.lineTo(x + r, y + h);
    targetCtx.quadraticCurveTo(x, y + h, x, y + h - r);
    targetCtx.lineTo(x, y + r);
    targetCtx.quadraticCurveTo(x, y, x + r, y);
    targetCtx.closePath();
  }

  function drawATFieldHex(targetCtx, cx, cy, radius, color, alpha, rotation) {
    targetCtx.save();
    targetCtx.translate(cx, cy);
    targetCtx.rotate(rotation);
    targetCtx.globalAlpha = alpha;
    targetCtx.strokeStyle = color;
    targetCtx.lineWidth = 2;
    for (let ring = 0; ring < 2; ring += 1) {
      const r = radius * (ring === 0 ? 1 : 0.72);
      targetCtx.beginPath();
      for (let i = 0; i < 8; i += 1) {
        const a = (i * Math.PI) / 4;
        const px = Math.cos(a) * r;
        const py = Math.sin(a) * r;
        if (i === 0) targetCtx.moveTo(px, py);
        else targetCtx.lineTo(px, py);
      }
      targetCtx.closePath();
      targetCtx.stroke();
    }
    targetCtx.restore();
  }

  // Iconic Evangelion Background Renderer (shared by Main Canvas & Wardrobe Preview!)
  function drawEvangelionBackdrop(targetCtx, bgSkin, w, h, groundY, elapsed, isPreview = false) {
    const style = bgSkin.style;

    if (style === 'tokyo3_sunset') {
      // Iconic Evangelion cicada sunset sky + power-line towers
      const sky = targetCtx.createLinearGradient(0, 0, 0, groundY);
      sky.addColorStop(0, '#451a03');
      sky.addColorStop(0.45, '#c2410c');
      sky.addColorStop(0.85, '#fb923c');
      sky.addColorStop(1, '#fde047');
      targetCtx.fillStyle = sky;
      targetCtx.fillRect(0, 0, w, groundY);

      // Setting sun
      targetCtx.fillStyle = 'rgba(254, 240, 138, 0.75)';
      targetCtx.beginPath();
      targetCtx.arc(w * 0.72, groundY * 0.62, w * 0.08, 0, Math.PI * 2);
      targetCtx.fill();

      // Silhouetted power-line towers
      targetCtx.strokeStyle = 'rgba(28, 25, 23, 0.85)';
      targetCtx.lineWidth = isPreview ? 1.5 : 2.2;
      const towerCount = isPreview ? 2 : 4;
      for (let t = 0; t < towerCount; t += 1) {
        const tx = ((t * (w / towerCount) - (elapsed * 22) % (w / towerCount)) + w) % w;
        const th = groundY * 0.42;
        targetCtx.beginPath();
        targetCtx.moveTo(tx - 10, groundY);
        targetCtx.lineTo(tx, groundY - th);
        targetCtx.lineTo(tx + 10, groundY);
        targetCtx.moveTo(tx - 14, groundY - th * 0.75);
        targetCtx.lineTo(tx + 14, groundY - th * 0.75);
        targetCtx.moveTo(tx - 11, groundY - th * 0.5);
        targetCtx.lineTo(tx + 11, groundY - th * 0.5);
        targetCtx.stroke();
      }
    } else if (style === 'nerv_geofront') {
      // NERV GeoFront subterranean cavern + iconic black Pyramid HQ
      const sky = targetCtx.createLinearGradient(0, 0, 0, groundY);
      sky.addColorStop(0, '#090d16');
      sky.addColorStop(0.55, '#1e293b');
      sky.addColorStop(1, '#431407');
      targetCtx.fillStyle = sky;
      targetCtx.fillRect(0, 0, w, groundY);

      // Sunbeam shafts from GeoFront ceiling
      targetCtx.fillStyle = 'rgba(251, 146, 60, 0.1)';
      targetCtx.beginPath();
      targetCtx.moveTo(w * 0.36, 0);
      targetCtx.lineTo(w * 0.56, 0);
      targetCtx.lineTo(w * 0.74, groundY);
      targetCtx.lineTo(w * 0.24, groundY);
      targetCtx.closePath();
      targetCtx.fill();

      // Iconic NERV Black Pyramid
      const px = w * 0.52;
      const pyTop = groundY * 0.34;
      const halfBase = w * 0.2;
      targetCtx.fillStyle = '#0f172a';
      targetCtx.beginPath();
      targetCtx.moveTo(px, pyTop);
      targetCtx.lineTo(px + halfBase, groundY);
      targetCtx.lineTo(px - halfBase, groundY);
      targetCtx.closePath();
      targetCtx.fill();

      // Glowing orange NERV pyramid grid lines
      targetCtx.strokeStyle = 'rgba(249, 115, 22, 0.65)';
      targetCtx.lineWidth = 1.5;
      targetCtx.stroke();
      targetCtx.beginPath();
      targetCtx.moveTo(px, pyTop);
      targetCtx.lineTo(px, groundY);
      targetCtx.moveTo(px - halfBase * 0.5, (pyTop + groundY) * 0.5);
      targetCtx.lineTo(px + halfBase * 0.5, (pyTop + groundY) * 0.5);
      targetCtx.stroke();
    } else if (style === 'third_impact') {
      // Third Impact: Crimson sky, Black Moon, Red LCL sea & glowing crosses
      const sky = targetCtx.createLinearGradient(0, 0, 0, groundY);
      sky.addColorStop(0, '#18051c');
      sky.addColorStop(0.55, '#7f1d1d');
      sky.addColorStop(0.88, '#dc2626');
      sky.addColorStop(1, '#991b1b');
      targetCtx.fillStyle = sky;
      targetCtx.fillRect(0, 0, w, groundY);

      // Black Moon (Egg of Lilith)
      targetCtx.fillStyle = 'rgba(15, 23, 42, 0.78)';
      targetCtx.beginPath();
      targetCtx.arc(w * 0.5, groundY * 0.38, groundY * 0.26, 0, Math.PI * 2);
      targetCtx.fill();
      targetCtx.strokeStyle = 'rgba(252, 165, 165, 0.5)';
      targetCtx.lineWidth = 2;
      targetCtx.stroke();

      // Glowing red/white crosses rising on horizon
      const crossCount = isPreview ? 4 : 8;
      for (let c = 0; c < crossCount; c += 1) {
        const cx = (w / crossCount) * (c + 0.5);
        const cy = groundY * (0.68 + (c % 3) * 0.06);
        const ch = groundY * (0.16 + (c % 2) * 0.08);
        targetCtx.strokeStyle = 'rgba(254, 202, 202, 0.72)';
        targetCtx.lineWidth = isPreview ? 2 : 3;
        targetCtx.beginPath();
        targetCtx.moveTo(cx, cy - ch);
        targetCtx.lineTo(cx, cy + ch * 0.6);
        targetCtx.moveTo(cx - ch * 0.45, cy - ch * 0.45);
        targetCtx.lineTo(cx + ch * 0.45, cy - ch * 0.45);
        targetCtx.stroke();
      }
    } else if (style === 'giant_rei_end') {
      // Iconic End of Evangelion Final Scene: Giant Rei Head on the Red LCL Sea!
      const sky = targetCtx.createLinearGradient(0, 0, 0, groundY);
      sky.addColorStop(0, '#050816');
      sky.addColorStop(0.48, '#17153b');
      sky.addColorStop(0.76, '#4c0519');
      sky.addColorStop(1, '#991b1b');
      targetCtx.fillStyle = sky;
      targetCtx.fillRect(0, 0, w, groundY);

      // Deep starry night sky
      for (let i = 0; i < (isPreview ? 18 : 42); i += 1) {
        const sx = (i * 83) % w;
        const sy = 10 + ((i * 41) % Math.floor(groundY * 0.65));
        const alpha = 0.4 + 0.5 * Math.sin(elapsed * 2 + i);
        targetCtx.fillStyle = `rgba(226, 232, 240, ${alpha.toFixed(2)})`;
        targetCtx.fillRect(sx, sy, 1.8, 1.8);
      }

      // Red LCL Ocean band near horizon
      const seaY = groundY * 0.78;
      const seaGrad = targetCtx.createLinearGradient(0, seaY, 0, groundY);
      seaGrad.addColorStop(0, '#b91c1c');
      seaGrad.addColorStop(1, '#450a0a');
      targetCtx.fillStyle = seaGrad;
      targetCtx.fillRect(0, seaY, w, groundY - seaY);

      // Monumental Giant Pale-White Rei / Lilith Head rising from the Red Sea!
      const headCx = w * 0.66;
      const headR = groundY * 0.34;
      const headCy = seaY - headR * 0.28;

      targetCtx.save();
      // Ethereal pale-blue glow behind the Giant Head
      const glow = targetCtx.createRadialGradient(headCx, headCy, headR * 0.2, headCx, headCy, headR * 1.55);
      glow.addColorStop(0, 'rgba(224, 242, 254, 0.32)');
      glow.addColorStop(1, 'rgba(0, 0, 0, 0)');
      targetCtx.fillStyle = glow;
      targetCtx.beginPath();
      targetCtx.arc(headCx, headCy, headR * 1.55, 0, Math.PI * 2);
      targetCtx.fill();

      // Clip above the red ocean horizon so the head rests half-submerged in the LCL sea
      targetCtx.beginPath();
      targetCtx.rect(0, 0, w, seaY + 4);
      targetCtx.clip();

      // Pale-blue flowing hair silhouette framing the giant face
      targetCtx.fillStyle = '#93c5fd';
      targetCtx.beginPath();
      targetCtx.ellipse(headCx, headCy + headR * 0.05, headR * 1.18, headR * 1.12, 0, 0, Math.PI * 2);
      targetCtx.fill();

      // Monumental serene white face
      const faceGrad = targetCtx.createRadialGradient(
        headCx - headR * 0.15,
        headCy - headR * 0.1,
        headR * 0.1,
        headCx,
        headCy,
        headR
      );
      faceGrad.addColorStop(0, '#f8fafc');
      faceGrad.addColorStop(0.75, '#e2e8f0');
      faceGrad.addColorStop(1, '#94a3b8');
      targetCtx.fillStyle = faceGrad;
      targetCtx.beginPath();
      targetCtx.ellipse(headCx, headCy + headR * 0.08, headR * 0.86, headR * 0.96, 0, 0, Math.PI * 2);
      targetCtx.fill();

      // Hair bangs sweeping over forehead
      targetCtx.fillStyle = '#60a5fa';
      targetCtx.beginPath();
      targetCtx.moveTo(headCx - headR * 0.95, headCy - headR * 0.2);
      targetCtx.quadraticCurveTo(headCx, headCy - headR * 1.05, headCx + headR * 0.95, headCy - headR * 0.18);
      targetCtx.lineTo(headCx + headR * 0.55, headCy - headR * 0.35);
      targetCtx.lineTo(headCx + headR * 0.15, headCy - headR * 0.18);
      targetCtx.lineTo(headCx - headR * 0.22, headCy - headR * 0.42);
      targetCtx.lineTo(headCx - headR * 0.6, headCy - headR * 0.22);
      targetCtx.closePath();
      targetCtx.fill();

      // Iconic crimson serene eyes gazing across the horizon
      const eyeY = headCy + headR * 0.05;
      const eyeOff = headR * 0.32;
      for (const side of [-1, 1]) {
        targetCtx.fillStyle = '#0f172a';
        targetCtx.beginPath();
        targetCtx.ellipse(headCx + side * eyeOff, eyeY, headR * 0.16, headR * 0.085, 0, 0, Math.PI * 2);
        targetCtx.fill();
        targetCtx.fillStyle = '#ef4444';
        targetCtx.beginPath();
        targetCtx.arc(headCx + side * eyeOff, eyeY, headR * 0.075, 0, Math.PI * 2);
        targetCtx.fill();
        targetCtx.fillStyle = '#fecaca';
        targetCtx.beginPath();
        targetCtx.arc(headCx + side * eyeOff - 2, eyeY - 2, headR * 0.025, 0, Math.PI * 2);
        targetCtx.fill();
      }

      // Subtle nose & serene lips
      targetCtx.strokeStyle = 'rgba(100, 116, 139, 0.65)';
      targetCtx.lineWidth = isPreview ? 1 : 1.6;
      targetCtx.beginPath();
      targetCtx.moveTo(headCx, eyeY + headR * 0.16);
      targetCtx.lineTo(headCx - 2, eyeY + headR * 0.28);
      targetCtx.moveTo(headCx - headR * 0.16, eyeY + headR * 0.44);
      targetCtx.quadraticCurveTo(headCx, eyeY + headR * 0.49, headCx + headR * 0.16, eyeY + headR * 0.44);
      targetCtx.stroke();

      targetCtx.restore();

      // Subtle red sea reflection shimmer + floating glowing white crosses
      targetCtx.strokeStyle = 'rgba(254, 202, 202, 0.35)';
      targetCtx.lineWidth = 1.5;
      for (let r = 0; r < 4; r += 1) {
        const ry = seaY + 5 + r * ((groundY - seaY) * 0.22);
        targetCtx.beginPath();
        targetCtx.moveTo(headCx - headR * (0.9 - r * 0.16), ry);
        targetCtx.lineTo(headCx + headR * (0.9 - r * 0.16), ry);
        targetCtx.stroke();
      }
      const crossN = isPreview ? 2 : 5;
      for (let c = 0; c < crossN; c += 1) {
        const cx = w * (0.1 + c * 0.16);
        const cy = groundY * 0.46 + Math.sin(elapsed * 1.5 + c) * 6;
        targetCtx.strokeStyle = 'rgba(254, 226, 226, 0.62)';
        targetCtx.lineWidth = isPreview ? 1.5 : 2.2;
        targetCtx.beginPath();
        targetCtx.moveTo(cx, cy - 12);
        targetCtx.lineTo(cx, cy + 12);
        targetCtx.moveTo(cx - 7, cy - 4);
        targetCtx.lineTo(cx + 7, cy - 4);
        targetCtx.stroke();
      }
    } else {
      // Default Tokyo-3 Night
      const sky = targetCtx.createLinearGradient(0, 0, 0, groundY);
      sky.addColorStop(0, '#090f24');
      sky.addColorStop(0.65, '#131638');
      sky.addColorStop(1, '#261447');
      targetCtx.fillStyle = sky;
      targetCtx.fillRect(0, 0, w, groundY);

      if (!isPreview) {
        for (const s of stars) {
          const alpha = 0.45 + 0.45 * Math.sin(elapsed * 2.4 + s.phase);
          targetCtx.fillStyle = `rgba(226, 232, 240, ${alpha.toFixed(2)})`;
          targetCtx.beginPath();
          targetCtx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
          targetCtx.fill();
        }
        targetCtx.fillStyle = '#0f172a';
        for (const b of buildings) {
          targetCtx.fillRect(b.x, groundY - b.h, b.w, b.h);
          targetCtx.fillStyle = 'rgba(168, 85, 247, 0.16)';
          targetCtx.fillRect(b.x + 6, groundY - b.h + 10, b.w - 12, 3);
          targetCtx.fillStyle = '#0f172a';
        }
      }
    }
  }

  function drawBackgroundAndGround() {
    drawEvangelionBackdrop(ctx, getBackgroundSkin(), WIDTH, HEIGHT, GROUND_Y, state.elapsed, false);

    // Draw Pit abyss first across entire bottom
    const pitGrad = ctx.createLinearGradient(0, GROUND_Y, 0, HEIGHT);
    pitGrad.addColorStop(0, '#03050a');
    pitGrad.addColorStop(1, '#1a0410');
    ctx.fillStyle = pitGrad;
    ctx.fillRect(0, GROUND_Y, WIDTH, HEIGHT - GROUND_Y);

    // Compute solid ground segments between pits
    const sortedPits = [...state.pits].sort((a, b) => a.x - b.x);
    const segments = [];
    let cursor = 0;
    for (const pit of sortedPits) {
      const start = Math.max(0, pit.x);
      const end = Math.min(WIDTH, pit.x + pit.w);
      if (start > cursor) segments.push({ x: cursor, w: start - cursor });
      cursor = Math.max(cursor, end);
    }
    if (cursor < WIDTH) segments.push({ x: cursor, w: WIDTH - cursor });

    const groundGrad = ctx.createLinearGradient(0, GROUND_Y, 0, HEIGHT);
    groundGrad.addColorStop(0, '#13203d');
    groundGrad.addColorStop(1, '#070b14');

    for (const seg of segments) {
      ctx.fillStyle = groundGrad;
      ctx.fillRect(seg.x, GROUND_Y, seg.w, HEIGHT - GROUND_Y);

      ctx.strokeStyle = player.slowTime > 0 ? '#c084fc' : '#38bdf8';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(seg.x, GROUND_Y);
      ctx.lineTo(seg.x + seg.w, GROUND_Y);
      ctx.stroke();

      // Speed dashes clipped to segment
      ctx.save();
      ctx.beginPath();
      ctx.rect(seg.x, GROUND_Y, seg.w, HEIGHT - GROUND_Y);
      ctx.clip();
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.25)';
      ctx.lineWidth = 2;
      for (let x = -state.groundOffset; x < WIDTH + 48; x += 48) {
        ctx.beginPath();
        ctx.moveTo(x, GROUND_Y + 18);
        ctx.lineTo(x + 24, GROUND_Y + 18);
        ctx.stroke();
      }
      ctx.restore();
    }

    // Highlight pit edges with warning markers
    for (const pit of state.pits) {
      ctx.fillStyle = '#fb7185';
      ctx.fillRect(pit.x - 4, GROUND_Y, 4, 16);
      ctx.fillRect(pit.x + pit.w, GROUND_Y, 4, 16);
    }
  }

  function drawPlatforms() {
    for (const plat of state.platforms) {
      ctx.save();
      const grad = ctx.createLinearGradient(plat.x, plat.y, plat.x, plat.y + plat.h);
      grad.addColorStop(0, '#1e3a5f');
      grad.addColorStop(1, '#0f172a');
      ctx.fillStyle = grad;
      drawRoundedRect(ctx, plat.x, plat.y, plat.w, plat.h, 5);
      ctx.fill();

      // Glowing top rail
      ctx.fillStyle = '#38bdf8';
      ctx.fillRect(plat.x + 3, plat.y, plat.w - 6, 3);

      // NERV caution stripes
      ctx.fillStyle = 'rgba(251, 191, 36, 0.55)';
      for (let sx = plat.x + 12; sx < plat.x + plat.w - 14; sx += 24) {
        ctx.fillRect(sx, plat.y + 6, 10, 4);
      }
      ctx.restore();
    }
  }

  // Helper: Draw a real extracted PNG sprite part anchored cleanly
  function drawPartImg(targetCtx, img, dx, dy, dw, dh) {
    if (!img || !img.complete || !img.naturalWidth) return;
    targetCtx.drawImage(img, dx, dy, dw, dh);
  }

  // Real Anime Image-Rigged SSR Renderer (True Uniform Human Proportions + Exact '+' Joint Pivots!)
  function drawImageRigSSR(targetCtx, charSkin, bladeSkin, gunSkin, opts) {
    const {
      runCycle,
      elapsed,
      showBlade = false,
      showGun = false,
      isGhost = false,
      muzzleFlash = false,
      onGround = true,
    } = opts;

    const rig = ssrRigCache[charSkin.id];
    if (!rig) return;

    // 1. Flying Ramiel (floating crystal assembly — no running legs!)
    if (charSkin.isFlying) {
      const hover = Math.sin(elapsed * 4.2) * 5;
      const open = 1.5 + Math.sin(elapsed * 3.2) * 2.2;
      targetCtx.save();
      targetCtx.translate(0, hover - 8);
      if (rig.upper && rig.upper.complete && rig.upper.naturalWidth) {
        drawPartImg(targetCtx, rig.core, -14, -10, 28, 20);
        drawPartImg(targetCtx, rig.upper, -24, -28 - open, 48, 28);
        drawPartImg(targetCtx, rig.lower, -24, open, 48, 29);
      } else {
        drawPartImg(targetCtx, rig.full, -22, -32, 44, 64);
      }
      targetCtx.restore();
      return;
    }

    // 2. Match exact sleek head-to-body ratio of the unseparated side-profile (full.png)
    const isEva = charSkin.id.startsWith('eva');
    const S = isEva ? 0.118 : 0.098;
    const headMult = isEva ? 0.78 : 0.80;
    const sz = (img, fbW, fbH, mulW = 1, mulH = 1) =>
      img && img.complete && img.naturalWidth
        ? { w: img.naturalWidth * S * mulW, h: img.naturalHeight * S * mulH }
        : { w: fbW * mulW, h: fbH * mulH };

    const headSz = sz(rig.head, 13.5, 15.2, headMult, headMult);
    const tuSz = sz(rig.torso_upper, 11.2, 15.6, isEva ? 1.08 : 1, 1);
    const tlSz = sz(rig.torso_lower, 9.5, 11.2, isEva ? 1.06 : 1, 1);
    const auSz = sz(rig.arm_upper, 6.0, 11.4, isEva ? 1.08 : 1, 1);
    const alSz = sz(rig.arm_lower, 4.6, 18.8, isEva ? 1.08 : 1, 1);
    const thSz = sz(rig.thigh, 6.7, 17.5, isEva ? 1.08 : 1, 1);
    const shSz = sz(rig.shin, 9.6, 23.8, isEva ? 1.06 : 1, 1);

    // Exact '+' joint lengths derived from rigging sheet proportions
    const thighBone = thSz.h * 0.76; // hip '+' (0.14) to knee '+' (0.90)
    const shinBone = shSz.h * 0.90;  // knee '+' (0.08) to boot sole (0.98)
    const upperArmBone = auSz.h * 0.74; // shoulder '+' (0.14) to elbow '+' (0.88)

    // Hip pivot placed so boots rest cleanly at y = +26 (GROUND_Y)
    const hipY = 26 - (thighBone + shinBone);

    const pFront = runCycle;
    const pBack = runCycle + Math.PI;

    let frontHip, frontKnee, backHip, backKnee, frontSh, frontElb, backSh, backElb, bobY, torsoLean;
    if (onGround) {
      // Unified EVA-style powerful anime sprint for ALL running SSR characters!
      frontHip = -Math.sin(pFront) * 1.02 + 0.08;
      frontKnee = 0.10 + Math.max(0, Math.cos(pFront - 0.28)) * 1.38;
      backHip = -Math.sin(pBack) * 1.02 + 0.08;
      backKnee = 0.10 + Math.max(0, Math.cos(pBack - 0.28)) * 1.38;

      frontSh = Math.sin(pFront) * 1.05;
      frontElb = -1.16 - Math.max(0, -Math.sin(pFront)) * 0.46;
      backSh = Math.sin(pBack) * 1.05;
      backElb = -1.16 - Math.max(0, -Math.sin(pBack)) * 0.46;

      bobY = -Math.abs(Math.cos(runCycle)) * (isEva ? 4.4 : 3.8) + 1.2;
      torsoLean = isEva ? 0.34 : 0.31;
    } else {
      frontHip = -0.92;
      frontKnee = 1.22;
      backHip = 0.62;
      backKnee = 0.58;
      frontSh = -0.7;
      frontElb = -0.95;
      backSh = 0.7;
      backElb = -0.75;
      bobY = -2;
      torsoLean = 0.24;
    }

    targetCtx.save();
    targetCtx.translate(0, hipY + bobY);

    // Draw articulated leg anchored directly on hip '+' and knee '+' pivots
    const drawLeg = (hipAng, kneeAng, isBack) => {
      targetCtx.save();
      targetCtx.translate(isBack ? -0.8 : 0.8, 0);
      if (isBack && !isGhost) targetCtx.filter = 'brightness(0.74)';
      targetCtx.rotate(hipAng);
      // Thigh '+' pivot at (u = 0.50, v = 0.14)
      drawPartImg(targetCtx, rig.thigh, -thSz.w * 0.50, -thSz.h * 0.14, thSz.w, thSz.h);
      // Move to knee '+' pivot
      targetCtx.translate(0, thighBone);
      targetCtx.rotate(kneeAng);
      // Shin '+' pivot at (u = 0.35, v = 0.08) so boot toe points right cleanly
      drawPartImg(targetCtx, rig.shin, -shSz.w * 0.35, -shSz.h * 0.08, shSz.w, shSz.h);
      targetCtx.restore();
    };

    // Shoulder '+' pivot inside the forward-leaning torso space
    const waistY = -tlSz.h * 0.62;
    const shoulderX = -tuSz.w * 0.10;
    const shoulderY = waistY - tuSz.h * 0.66;

    const drawArm = (shAng, elbAng, isBack, withWeapon) => {
      targetCtx.save();
      targetCtx.translate(shoulderX + (isBack ? -0.6 : 0.6), shoulderY);
      if (isBack && !isGhost) targetCtx.filter = 'brightness(0.74)';
      targetCtx.rotate(shAng);
      // Upper arm '+' pivot at (u = 0.38, v = 0.14)
      drawPartImg(targetCtx, rig.arm_upper, -auSz.w * 0.38, -auSz.h * 0.14, auSz.w, auSz.h);
      // Move to elbow '+' pivot
      targetCtx.translate(auSz.w * 0.14, upperArmBone);
      targetCtx.rotate(elbAng);
      // Forearm '+' pivot at (u = 0.48, v = 0.09)
      drawPartImg(targetCtx, rig.arm_lower, -alSz.w * 0.48, -alSz.h * 0.09, alSz.w, alSz.h);
      if (withWeapon && !isGhost) {
        targetCtx.rotate(-elbAng - shAng - torsoLean);
        if (showGun && gunSkin) drawHeldGun(targetCtx, gunSkin, 2, alSz.h * 0.78, muzzleFlash, elapsed);
        else if (showBlade && bladeSkin) drawHeldBlade(targetCtx, bladeSkin, 2, alSz.h * 0.78, elapsed);
      }
      targetCtx.restore();
    };

    // Z-Order: Back Leg -> Back Arm (in torso space) -> Pelvis + Torso + Head -> Front Leg -> Front Arm
    drawLeg(backHip, backKnee, true);

    targetCtx.save();
    targetCtx.rotate(torsoLean);
    drawArm(backSh, backElb, true, false);
    // Pelvis anchored on hip '+' circle (u = 0.45, v = 0.68)
    drawPartImg(targetCtx, rig.torso_lower, -tlSz.w * 0.45, -tlSz.h * 0.68, tlSz.w, tlSz.h);
    // Upper torso anchored cleanly on top of pelvis waist (zero gap, full neck-to-hip length!)
    drawPartImg(targetCtx, rig.torso_upper, -tuSz.w * 0.48, waistY - tuSz.h * 0.90, tuSz.w, tuSz.h);
    // Head anchored cleanly on collar top, balanced proportion & gaze forward
    targetCtx.save();
    targetCtx.translate(isEva ? tuSz.w * 0.12 : tuSz.w * 0.04, waistY - tuSz.h * (isEva ? 0.86 : 0.89));
    targetCtx.rotate(-torsoLean * (isEva ? 0.55 : 0.48));
    const headAnchorX = isEva ? -headSz.w * 0.36 : -headSz.w * 0.45;
    const headAnchorY = isEva ? -headSz.h * 0.82 : -headSz.h * 0.84;
    drawPartImg(targetCtx, rig.head, headAnchorX, headAnchorY, headSz.w, headSz.h);
    targetCtx.restore();
    targetCtx.restore();

    drawLeg(frontHip, frontKnee, false);

    targetCtx.save();
    targetCtx.rotate(torsoLean);
    drawArm(frontSh, frontElb, false, showBlade || showGun);
    targetCtx.restore();

    targetCtx.restore();
  }

  // Character Model Renderer (Non-SSR procedural + 12 Real Anime Image-Rigged SSRs)
  function drawCharacterModel(targetCtx, charSkin, bladeSkin, gunSkin, opts) {
    const {
      cx,
      cy,
      runCycle,
      elapsed,
      tilt = 0,
      scale = 1,
      showBlade = false,
      showGun = false,
      isGhost = false,
      ghostAlpha = 0.28,
      muzzleFlash = false,
      onGround = true,
    } = opts;

    targetCtx.save();
    targetCtx.translate(cx, cy);
    targetCtx.scale(scale, scale);

    if (isGhost) {
      targetCtx.globalAlpha = ghostAlpha;
    } else if (charSkin.rarity === 'SSR') {
      drawATFieldHex(targetCtx, 0, -2, 34, charSkin.auraColor, 0.34 + 0.14 * Math.sin(elapsed * 6), elapsed * 1.4);
      const aura = targetCtx.createRadialGradient(0, 0, 4, 0, 0, 34);
      aura.addColorStop(0, `${charSkin.auraColor}48`);
      aura.addColorStop(1, 'rgba(0,0,0,0)');
      targetCtx.fillStyle = aura;
      targetCtx.beginPath();
      targetCtx.arc(0, 0, 34, 0, Math.PI * 2);
      targetCtx.fill();
    } else if (charSkin.rarity === 'SR') {
      const aura = targetCtx.createRadialGradient(0, 0, 4, 0, 0, 28);
      aura.addColorStop(0, `${charSkin.auraColor}38`);
      aura.addColorStop(1, 'rgba(0,0,0,0)');
      targetCtx.fillStyle = aura;
      targetCtx.beginPath();
      targetCtx.arc(0, 0, 28, 0, Math.PI * 2);
      targetCtx.fill();
    }

    targetCtx.rotate(tilt);

    // Real Image-Rigged SSR Characters (all 12 uploaded sheets!)
    if (charSkin.shape === 'ssr_rig' || charSkin.shape === 'ssr_ramiel') {
      drawImageRigSSR(targetCtx, charSkin, bladeSkin, gunSkin, {
        runCycle,
        elapsed,
        showBlade,
        showGun,
        isGhost,
        muzzleFlash,
        onGround,
      });
      targetCtx.restore();
      return;
    }

    const legSwing = Math.sin(runCycle) * 8.5;
    const armSwing = Math.cos(runCycle) * 5;
    const isBlinking = (elapsed % 3.2) > 3.06;

    if (charSkin.shape === 'angel_sachiel') {
      targetCtx.strokeStyle = '#0f172a';
      targetCtx.lineWidth = 5.5;
      targetCtx.lineCap = 'round';
      targetCtx.beginPath();
      targetCtx.moveTo(-6, 9);
      targetCtx.lineTo(-6 + legSwing, 25);
      targetCtx.moveTo(6, 9);
      targetCtx.lineTo(6 - legSwing, 25);
      targetCtx.stroke();

      targetCtx.fillStyle = '#0f172a';
      drawRoundedRect(targetCtx, -19, -18, 38, 28, 9);
      targetCtx.fill();
      targetCtx.strokeStyle = '#f8fafc';
      targetCtx.lineWidth = 2;
      targetCtx.beginPath();
      targetCtx.moveTo(-17, -14);
      targetCtx.lineTo(-10, -8);
      targetCtx.moveTo(-17, -7);
      targetCtx.lineTo(-10, -2);
      targetCtx.stroke();

      targetCtx.fillStyle = '#ef4444';
      targetCtx.beginPath();
      targetCtx.arc(2, 2, 6 + Math.sin(elapsed * 8) * 1.2, 0, Math.PI * 2);
      targetCtx.fill();

      targetCtx.fillStyle = '#f8fafc';
      targetCtx.beginPath();
      targetCtx.moveTo(-6, -27);
      targetCtx.lineTo(13, -24);
      targetCtx.lineTo(16, -15);
      targetCtx.lineTo(4, -9);
      targetCtx.lineTo(-8, -14);
      targetCtx.closePath();
      targetCtx.fill();
      targetCtx.fillStyle = '#0f172a';
      targetCtx.beginPath();
      targetCtx.arc(3, -19, 2.3, 0, Math.PI * 2);
      targetCtx.arc(10, -18, 2.1, 0, Math.PI * 2);
      targetCtx.fill();
    } else if (charSkin.shape === 'eva02' || charSkin.shape === 'eva00') {
      targetCtx.strokeStyle = '#1e293b';
      targetCtx.lineWidth = 5;
      targetCtx.lineCap = 'round';
      targetCtx.beginPath();
      targetCtx.moveTo(-4, 9);
      targetCtx.lineTo(-4 + legSwing, 25);
      targetCtx.moveTo(5, 9);
      targetCtx.lineTo(5 - legSwing, 25);
      targetCtx.stroke();

      targetCtx.fillStyle = charSkin.primary;
      targetCtx.fillRect(-7 + legSwing * 0.6, 13, 6, 8);
      targetCtx.fillRect(2 - legSwing * 0.6, 13, 6, 8);

      targetCtx.fillStyle = charSkin.primary;
      drawRoundedRect(targetCtx, -17, -30, 8, 20, 2);
      targetCtx.fill();
      targetCtx.fillStyle = charSkin.secondary;
      targetCtx.fillRect(-16, -26, 6, 4);

      targetCtx.fillStyle = '#0f172a';
      targetCtx.fillRect(-8, 1, 16, 10);
      targetCtx.fillStyle = charSkin.primary;
      targetCtx.beginPath();
      targetCtx.moveTo(-13, -15);
      targetCtx.lineTo(14, -15);
      targetCtx.lineTo(9, 4);
      targetCtx.lineTo(-9, 4);
      targetCtx.closePath();
      targetCtx.fill();

      targetCtx.fillStyle = charSkin.secondary;
      targetCtx.fillRect(-10, -10, 20, 4);
      targetCtx.fillRect(-7, -3, 14, 3);

      targetCtx.fillStyle = charSkin.primary;
      targetCtx.beginPath();
      targetCtx.moveTo(-7, -27);
      targetCtx.lineTo(13, -25);
      targetCtx.lineTo(15, -16);
      targetCtx.lineTo(2, -13);
      targetCtx.lineTo(-7, -17);
      targetCtx.closePath();
      targetCtx.fill();

      if (charSkin.shape === 'eva02') {
        targetCtx.fillStyle = charSkin.accent;
        targetCtx.fillRect(3, -23, 3, 2.5);
        targetCtx.fillRect(8, -23, 3, 2.5);
        targetCtx.fillRect(4, -19, 3, 2.5);
        targetCtx.fillRect(9, -19, 3, 2.5);
      } else {
        targetCtx.fillStyle = charSkin.accent;
        targetCtx.beginPath();
        targetCtx.arc(8, -21, 3.6, 0, Math.PI * 2);
        targetCtx.fill();
      }
    } else if (charSkin.shape.startsWith('pilot_')) {
      targetCtx.strokeStyle = charSkin.primary;
      targetCtx.lineWidth = 4.6;
      targetCtx.lineCap = 'round';
      targetCtx.beginPath();
      targetCtx.moveTo(-4, 10);
      targetCtx.lineTo(-4 + legSwing, 25);
      targetCtx.moveTo(4, 10);
      targetCtx.lineTo(4 - legSwing, 25);
      targetCtx.stroke();

      targetCtx.fillStyle = charSkin.primary;
      drawRoundedRect(targetCtx, -10, -8, 20, 21, 6);
      targetCtx.fill();
      targetCtx.fillStyle = charSkin.secondary;
      targetCtx.fillRect(-7, -5, 14, 5);
      targetCtx.fillStyle = charSkin.accent;
      targetCtx.fillRect(-3, 2, 6, 3);

      const hairWave = Math.sin(elapsed * 12) * 4;
      targetCtx.fillStyle = charSkin.hair;
      if (charSkin.shape.includes('asuka')) {
        targetCtx.beginPath();
        targetCtx.moveTo(-8, -24);
        targetCtx.quadraticCurveTo(-24, -16 + hairWave, -28, 6 + hairWave);
        targetCtx.lineTo(-10, -4);
        targetCtx.closePath();
        targetCtx.fill();
      } else if (charSkin.shape.includes('rei')) {
        targetCtx.beginPath();
        targetCtx.moveTo(-10, -24);
        targetCtx.lineTo(-15, -6 + hairWave * 0.45);
        targetCtx.lineTo(-4, -9);
        targetCtx.closePath();
        targetCtx.fill();
      }

      targetCtx.fillStyle = '#fde6c4';
      targetCtx.beginPath();
      targetCtx.arc(1, -18, 9.6, 0, Math.PI * 2);
      targetCtx.fill();

      targetCtx.fillStyle = charSkin.hair;
      targetCtx.beginPath();
      targetCtx.arc(0, -21, 10.4, Math.PI * 0.9, Math.PI * 2.15);
      targetCtx.fill();
      targetCtx.beginPath();
      targetCtx.moveTo(-4, -27);
      targetCtx.lineTo(11, -24);
      targetCtx.lineTo(6, -17);
      targetCtx.lineTo(2, -21);
      targetCtx.lineTo(-3, -16);
      targetCtx.closePath();
      targetCtx.fill();

      if (charSkin.shape.includes('asuka')) {
        targetCtx.fillStyle = '#ef4444';
        targetCtx.fillRect(-6, -29, 5, 4);
        targetCtx.fillRect(2, -30, 5, 4);
      }

      if (isBlinking) {
        targetCtx.strokeStyle = '#1e293b';
        targetCtx.lineWidth = 1.6;
        targetCtx.beginPath();
        targetCtx.moveTo(3.5, -17);
        targetCtx.lineTo(8.5, -17);
        targetCtx.stroke();
      } else {
        targetCtx.fillStyle = '#ffffff';
        targetCtx.fillRect(3.6, -19.5, 4.8, 4.4);
        targetCtx.fillStyle = charSkin.eyeColor || '#1e293b';
        targetCtx.fillRect(5.2, -19, 3, 3.6);
      }
    } else {
      targetCtx.strokeStyle = '#0ea5e9';
      targetCtx.lineWidth = 5;
      targetCtx.lineCap = 'round';
      targetCtx.beginPath();
      targetCtx.moveTo(-5, 11);
      targetCtx.lineTo(-5 + legSwing, 24);
      targetCtx.moveTo(5, 11);
      targetCtx.lineTo(5 - legSwing, 24);
      targetCtx.stroke();

      const bodyGrad = targetCtx.createLinearGradient(-15, -22, 15, 14);
      bodyGrad.addColorStop(0, charSkin.primary);
      bodyGrad.addColorStop(1, charSkin.secondary);
      targetCtx.fillStyle = bodyGrad;
      drawRoundedRect(targetCtx, -16, -22, 32, 36, 9);
      targetCtx.fill();

      targetCtx.fillStyle = charSkin.accent;
      drawRoundedRect(targetCtx, 1, -15, 13, 8, 3);
      targetCtx.fill();
    }

    // ONLY show weapon when actively slashing or firing!
    if (!isGhost) {
      if (showGun && gunSkin) drawHeldGun(targetCtx, gunSkin, 8, -2 + armSwing * 0.2, muzzleFlash, elapsed);
      else if (showBlade && bladeSkin) drawHeldBlade(targetCtx, bladeSkin, 10, 2 + armSwing * 0.25, elapsed);
    }

    targetCtx.restore();
  }

  function drawHeldBlade(targetCtx, blade, x, y, elapsed) {
    targetCtx.save();
    targetCtx.translate(x, y);
    targetCtx.rotate(-0.35);

    if (blade.style === 'longinus') {
      // SSR Anime Spear of Longinus: crimson double-helix twisting shaft + wide prongs + energy ring
      targetCtx.strokeStyle = '#991b1b';
      targetCtx.lineWidth = 4;
      targetCtx.beginPath();
      targetCtx.moveTo(-16, 8);
      targetCtx.lineTo(14, -10);
      targetCtx.stroke();

      targetCtx.strokeStyle = '#ef4444';
      targetCtx.lineWidth = 2;
      targetCtx.beginPath();
      for (let i = 0; i <= 6; i += 1) {
        const t = i / 6;
        const px = -14 + t * 28;
        const py = 7 - t * 17 + Math.sin(t * Math.PI * 3 + elapsed * 10) * 2.5;
        if (i === 0) targetCtx.moveTo(px, py);
        else targetCtx.lineTo(px, py);
      }
      targetCtx.stroke();

      targetCtx.strokeStyle = '#fda4af';
      targetCtx.lineWidth = 2.4;
      targetCtx.beginPath();
      targetCtx.moveTo(11, -8);
      targetCtx.lineTo(29, -22);
      targetCtx.moveTo(13, -5);
      targetCtx.lineTo(31, -13);
      targetCtx.stroke();
    } else if (blade.style === 'cassius') {
      // SSR Spear of Cassius with golden-cyan helical glow
      targetCtx.strokeStyle = blade.primary;
      targetCtx.lineWidth = 3.5;
      targetCtx.beginPath();
      targetCtx.moveTo(-14, 8);
      targetCtx.lineTo(26, -18);
      targetCtx.stroke();
      targetCtx.fillStyle = blade.secondary;
      targetCtx.beginPath();
      targetCtx.moveTo(28, -20);
      targetCtx.lineTo(15, -17);
      targetCtx.lineTo(20, -8);
      targetCtx.closePath();
      targetCtx.fill();
      targetCtx.strokeStyle = 'rgba(253, 224, 71, 0.7)';
      targetCtx.lineWidth = 1.4;
      targetCtx.beginPath();
      targetCtx.arc(18, -12, 6 + Math.sin(elapsed * 10) * 1.5, 0, Math.PI * 2);
      targetCtx.stroke();
    } else if (blade.style === 'katana') {
      // SR Magorox Katana
      targetCtx.strokeStyle = blade.primary;
      targetCtx.lineWidth = 3.2;
      targetCtx.beginPath();
      targetCtx.moveTo(-6, 5);
      targetCtx.quadraticCurveTo(10, -4, 26, -17);
      targetCtx.stroke();
      targetCtx.strokeStyle = blade.secondary;
      targetCtx.lineWidth = 1.5;
      targetCtx.beginPath();
      targetCtx.moveTo(0, 1);
      targetCtx.quadraticCurveTo(12, -5, 26, -17);
      targetCtx.stroke();
    } else if (blade.style === 'prog_knife') {
      // R Progressive Knife with high-frequency vibrating edge
      targetCtx.fillStyle = blade.primary;
      targetCtx.fillRect(-3, -2.5, 15, 5);
      targetCtx.fillStyle = blade.secondary;
      targetCtx.beginPath();
      targetCtx.moveTo(12, -2.5);
      targetCtx.lineTo(21, 0);
      targetCtx.lineTo(12, 2.5);
      targetCtx.closePath();
      targetCtx.fill();
    } else {
      targetCtx.fillStyle = blade.primary;
      targetCtx.fillRect(-2, -2, 13, 4);
      targetCtx.fillStyle = blade.secondary;
      targetCtx.fillRect(11, -1.5, 6, 3);
    }
    targetCtx.restore();
  }

  function drawHeldGun(targetCtx, gun, x, y, muzzleFlash, elapsed) {
    targetCtx.save();
    targetCtx.translate(x, y);
    if (gun.style === 'positron') {
      // SSR Positron Sniper Rifle with cooling fins & charging plasma rings
      targetCtx.fillStyle = gun.primary;
      drawRoundedRect(targetCtx, -8, -4.5, 36, 9, 2);
      targetCtx.fill();
      targetCtx.fillStyle = gun.secondary;
      targetCtx.fillRect(4, -2, 24, 3);
      targetCtx.strokeStyle = '#38bdf8';
      targetCtx.lineWidth = 1.4;
      targetCtx.beginPath();
      targetCtx.arc(28, 0, 4 + Math.sin(elapsed * 14) * 1.5, 0, Math.PI * 2);
      targetCtx.stroke();
    } else if (gun.style === 'gatling') {
      targetCtx.fillStyle = gun.primary;
      drawRoundedRect(targetCtx, -3, -5.5, 23, 11, 2);
      targetCtx.fill();
      targetCtx.fillStyle = gun.secondary;
      targetCtx.fillRect(18, -4.5, 8, 2);
      targetCtx.fillRect(18, -0.5, 8, 2);
      targetCtx.fillRect(18, 3, 8, 2);
    } else if (gun.style === 'launcher') {
      targetCtx.fillStyle = gun.primary;
      drawRoundedRect(targetCtx, -6, -6, 26, 12, 3);
      targetCtx.fill();
      targetCtx.fillStyle = gun.secondary;
      targetCtx.fillRect(17, -5, 6, 10);
    } else if (gun.style === 'rifle') {
      targetCtx.fillStyle = gun.primary;
      drawRoundedRect(targetCtx, -3, -3.5, 25, 7, 2);
      targetCtx.fill();
      targetCtx.fillStyle = gun.secondary;
      targetCtx.fillRect(5, -6, 8, 2.5);
      targetCtx.fillRect(18, -2, 6, 4);
    } else {
      targetCtx.fillStyle = gun.primary;
      drawRoundedRect(targetCtx, 0, -3, 18, 6.5, 2);
      targetCtx.fill();
      targetCtx.fillStyle = gun.secondary;
      targetCtx.fillRect(15, -2, 4, 3.5);
    }

    if (muzzleFlash) {
      targetCtx.fillStyle = '#fef08a';
      targetCtx.beginPath();
      targetCtx.arc(gun.style === 'positron' ? 32 : 26, 0, gun.rarity === 'SSR' ? 10 : 7, 0, Math.PI * 2);
      targetCtx.fill();
    }
    targetCtx.restore();
  }

  function drawSlashArc(targetCtx, box, bladeSkin, progress) {
    targetCtx.save();
    targetCtx.globalAlpha = Math.max(0.15, 1 - progress * 0.7);
    const grad = targetCtx.createLinearGradient(box.x, box.y, box.x + box.w, box.y + box.h);
    grad.addColorStop(0, 'rgba(255,255,255,0.12)');
    grad.addColorStop(0.55, bladeSkin.slashColor);
    grad.addColorStop(1, '#ffffff');
    targetCtx.fillStyle = grad;
    targetCtx.beginPath();
    targetCtx.ellipse(
      box.x + box.w * 0.48,
      box.y + box.h * 0.5,
      box.w * 0.52,
      box.h * 0.48,
      0,
      -Math.PI * 0.55,
      Math.PI * 0.55
    );
    targetCtx.fill();

    // Tiered extra anime slash arcs for SR & SSR weapons!
    targetCtx.strokeStyle = bladeSkin.rarity === 'SSR' ? bladeSkin.secondary : '#ffffff';
    targetCtx.lineWidth = bladeSkin.rarity === 'SSR' ? 4.5 : 3;
    targetCtx.beginPath();
    targetCtx.arc(box.x + box.w * 0.2, box.y + box.h * 0.5, box.w * 0.78, -0.68, 0.68);
    targetCtx.stroke();

    if (bladeSkin.rarity === 'SR' || bladeSkin.rarity === 'SSR') {
      targetCtx.strokeStyle = bladeSkin.slashColor;
      targetCtx.lineWidth = 2.5;
      targetCtx.beginPath();
      targetCtx.arc(box.x + box.w * 0.12, box.y + box.h * 0.5, box.w * 0.92, -0.58, 0.58);
      targetCtx.stroke();
    }
    targetCtx.restore();
  }

  function drawPlayer() {
    const charSkin = getCharacterSkin();
    const bladeSkin = getBladeSkin();
    const gunSkin = getGunSkin();

    // Shadow only when over solid ground/platform
    if (player.y + player.h <= GROUND_Y + 4) {
      const heightAboveGround = Math.max(0, GROUND_Y - (player.y + player.h));
      const shadowScale = Math.max(0.3, 1 - heightAboveGround / 200);
      ctx.fillStyle = 'rgba(2, 6, 23, 0.5)';
      ctx.beginPath();
      ctx.ellipse(
        player.x + player.w / 2,
        player.onGround ? player.y + player.h + 2 : GROUND_Y + 3,
        player.w * 0.52 * shadowScale,
        4.5 * shadowScale,
        0,
        0,
        Math.PI * 2
      );
      ctx.fill();
    }

    for (const ag of player.afterimages) {
      drawCharacterModel(ctx, charSkin, bladeSkin, gunSkin, {
        cx: ag.x + player.w / 2,
        cy: ag.y + player.h / 2,
        runCycle: ag.runCycle,
        elapsed: state.elapsed,
        isGhost: true,
        ghostAlpha: (ag.life / ag.maxLife) * (charSkin.rarity === 'SSR' ? 0.36 : 0.2),
      });
    }

    ctx.save();
    if (player.invulnTime > 0 && Math.floor(state.elapsed * 20) % 2 === 0) {
      ctx.globalAlpha = 0.45;
    }

    const tilt = player.onGround
      ? 0.03 + (player.vx / PLAYER_BACKWARD_SPEED) * 0.06
      : Math.max(-0.15, Math.min(0.15, player.vy * 0.0002));

    drawCharacterModel(ctx, charSkin, bladeSkin, gunSkin, {
      cx: player.x + player.w / 2,
      cy: player.y + player.h / 2,
      runCycle: player.runCycle,
      elapsed: state.elapsed,
      tilt,
      // Hide handheld weapon sprite in gameplay — show ONLY slash wave / energy shot on F!
      showBlade: false,
      showGun: false,
      muzzleFlash: player.muzzleFlashTime > 0,
      onGround: player.onGround,
    });
    ctx.restore();

    if (player.shieldCharges > 0) {
      ctx.save();
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.9)';
      ctx.fillStyle = 'rgba(56, 189, 248, 0.14)';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(player.x + player.w / 2, player.y + player.h / 2, 33, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }

    if (player.atFieldTime > 0) {
      drawATFieldHex(ctx, player.x + player.w / 2, player.y + player.h / 2, 40, '#fb923c', 0.85, state.elapsed * 3.5);
    }

    if (player.slashActiveTime > 0) {
      const box = getSlashBox();
      const progress = 1 - player.slashActiveTime / 0.18;
      drawSlashArc(ctx, box, bladeSkin, progress);
    }
  }

  function drawObstacles() {
    for (const obs of state.obstacles) {
      if (obs.type === 'double') {
        const halfW = (obs.w - 6) / 2;
        for (let idx = 0; idx < 2; idx += 1) {
          const ox = obs.x + idx * (halfW + 6);
          ctx.fillStyle = '#f97316';
          drawRoundedRect(ctx, ox, obs.y, halfW, obs.h, 5);
          ctx.fill();
          ctx.fillStyle = '#ffedd5';
          ctx.fillRect(ox + 5, obs.y + 7, halfW - 10, 4);
        }
      } else {
        const grad = ctx.createLinearGradient(obs.x, obs.y, obs.x, obs.y + obs.h);
        grad.addColorStop(0, obs.type === 'tall' ? '#ec4899' : '#fb7185');
        grad.addColorStop(1, obs.type === 'tall' ? '#9d174d' : '#be123c');
        ctx.fillStyle = grad;
        drawRoundedRect(ctx, obs.x, obs.y, obs.w, obs.h, 6);
        ctx.fill();
        ctx.fillStyle = 'rgba(255, 255, 255, 0.35)';
        ctx.fillRect(obs.x + 5, obs.y + 8, obs.w - 10, 4);
      }
    }
  }

  function drawMonsters() {
    for (const m of state.monsters) {
      ctx.save();
      if (m.type === 'shooter') {
        ctx.fillStyle = '#7e22ce';
        drawRoundedRect(ctx, m.x, m.y, m.w, m.h, 9);
        ctx.fill();
        ctx.fillStyle = m.shootTimer < 0.35 ? '#fef08a' : '#f43f5e';
        ctx.beginPath();
        ctx.arc(m.x + 11, m.y + 18, 6.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#e9d5ff';
        ctx.fillRect(m.x + 8, m.y - 6, 4, 8);
        ctx.fillRect(m.x + 24, m.y - 6, 4, 8);
      } else if (m.type === 'charger') {
        ctx.fillStyle = '#dc2626';
        drawRoundedRect(ctx, m.x, m.y, m.w, m.h, 8);
        ctx.fill();
        ctx.fillStyle = '#fef08a';
        ctx.beginPath();
        ctx.moveTo(m.x, m.y + 12);
        ctx.lineTo(m.x - 10, m.y + 20);
        ctx.lineTo(m.x, m.y + 28);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(m.x + 8, m.y + 10, 8, 5);
      } else {
        ctx.fillStyle = '#be185d';
        drawRoundedRect(ctx, m.x, m.y, m.w, m.h, 10);
        ctx.fill();
        ctx.fillStyle = '#fde047';
        ctx.beginPath();
        ctx.arc(m.x + 12, m.y + m.h / 2, 5.5, 0, Math.PI * 2);
        ctx.fill();
        const wingY = Math.sin(state.elapsed * 16 + m.phase) * 5;
        ctx.strokeStyle = '#f9a8d4';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(m.x + 14, m.y);
        ctx.lineTo(m.x + 24, m.y - 10 + wingY);
        ctx.stroke();
      }
      ctx.restore();
    }
  }

  function drawBullets() {
    for (const eb of state.enemyBullets) {
      ctx.fillStyle = '#fb7185';
      drawRoundedRect(ctx, eb.x, eb.y, eb.w, eb.h, 4);
      ctx.fill();
      ctx.fillStyle = '#fef08a';
      ctx.fillRect(eb.x + 2, eb.y + 2, 5, 4);
    }

    for (const pb of state.playerBullets) {
      ctx.save();
      ctx.fillStyle = pb.color || '#38bdf8';
      drawRoundedRect(ctx, pb.x, pb.y, pb.w, pb.h, 4);
      ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(pb.x + pb.w * 0.35, pb.y + 2, pb.w * 0.5, Math.max(2, pb.h - 4));
      if (pb.style === 'positron') {
        ctx.strokeStyle = 'rgba(224, 242, 254, 0.85)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.ellipse(pb.x + pb.w * 0.7, pb.y + pb.h * 0.5, 6, 14, 0, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.restore();
    }
  }

  function drawItems() {
    const config = {
      shield: { bg: '#0284c7', border: '#7dd3fc', label: '🛡️' },
      gun: { bg: '#c2410c', border: '#fdba74', label: '🔫' },
      slow: { bg: '#7e22ce', border: '#d8b4fe', label: '⏳' },
      heart: { bg: '#be123c', border: '#fda4af', label: '❤️' },
      magnet: { bg: '#a16207', border: '#fde047', label: '🧲' },
      atfield: { bg: '#c2410c', border: '#fed7aa', label: '⚡' },
      doublejump: { bg: '#15803d', border: '#86efac', label: '🪽' },
    };
    for (const item of state.items) {
      const cfg = config[item.type];
      ctx.save();
      ctx.fillStyle = cfg.bg;
      ctx.strokeStyle = cfg.border;
      ctx.lineWidth = 2;
      drawRoundedRect(ctx, item.x, item.y, item.w, item.h, 8);
      ctx.fill();
      ctx.stroke();
      ctx.font = '15px sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(cfg.label, item.x + item.w / 2, item.y + item.h / 2 + 1);
      ctx.restore();
    }
  }

  function drawParticlesAndTexts() {
    for (const p of state.particles) {
      const alpha = Math.max(0, p.life / p.maxLife);
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.fillStyle = p.color;
      ctx.fillRect(p.x - p.size / 2, p.y - p.size / 2, p.size, p.size);
      ctx.restore();
    }

    for (const ft of state.floatingTexts) {
      const alpha = Math.max(0, ft.life / ft.maxLife);
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.font = 'bold 13px system-ui, sans-serif';
      ctx.fillStyle = ft.color;
      ctx.fillText(ft.text, ft.x, ft.y);
      ctx.restore();
    }
  }

  function render() {
    ctx.save();
    if (state.shakeTime > 0) {
      const mag = state.shakeTime * 20;
      ctx.translate((Math.random() - 0.5) * mag, (Math.random() - 0.5) * mag);
    }

    drawBackgroundAndGround();
    drawPlatforms();
    drawItems();
    drawObstacles();
    drawMonsters();
    drawBullets();
    drawPlayer();
    drawParticlesAndTexts();

    if (player.slowTime > 0 && state.mode === 'playing') {
      ctx.fillStyle = 'rgba(168, 85, 247, 0.11)';
      ctx.fillRect(0, 0, WIDTH, HEIGHT);
    }
    ctx.restore();

    if (!wardrobeModalEl.classList.contains('hidden')) {
      renderWardrobePreview();
    }
  }

  function renderWardrobePreview() {
    const pw = previewCanvas.width;
    const ph = previewCanvas.height;
    const pGroundY = ph - 24;

    const bgSkin =
      wardrobe.tab === 'background' ? getBackgroundSkin(wardrobe.selectedId) : getBackgroundSkin();
    drawEvangelionBackdrop(previewCtx, bgSkin, pw, ph, pGroundY, state.elapsed, true);

    previewCtx.fillStyle = '#0f172a';
    previewCtx.fillRect(0, pGroundY, pw, ph - pGroundY);
    previewCtx.strokeStyle = 'rgba(56, 189, 248, 0.55)';
    previewCtx.lineWidth = 2;
    previewCtx.beginPath();
    previewCtx.moveTo(0, pGroundY);
    previewCtx.lineTo(pw, pGroundY);
    previewCtx.stroke();

    const charSkin =
      wardrobe.tab === 'character' ? getCharacterSkin(wardrobe.selectedId) : getCharacterSkin();
    const bladeSkin =
      wardrobe.tab === 'blade' ? getBladeSkin(wardrobe.selectedId) : getBladeSkin();
    const gunSkin =
      wardrobe.tab === 'gun' ? getGunSkin(wardrobe.selectedId) : getGunSkin();

    // Only show handheld weapon on Dao/Súng tabs; on Character/Background tabs show ONLY slash wave when testing F!
    const showGun = wardrobe.tab === 'gun';
    const showBlade = wardrobe.tab === 'blade';
    const previewCycle = state.elapsed * 8.5;
    const charX = wardrobe.tab === 'background' ? pw * 0.25 : pw * 0.42;
    const isEvaPreview = charSkin.id.startsWith('eva') && charSkin.rarity === 'SSR';
    const charScale = wardrobe.tab === 'background' ? (isEvaPreview ? 0.88 : 1.05) : (isEvaPreview ? 1.15 : 1.38);

    if (charSkin.rarity === 'SSR' || charSkin.rarity === 'SR') {
      const ghosts = charSkin.rarity === 'SSR' ? 2 : 1;
      for (let g = ghosts; g >= 1; g -= 1) {
        drawCharacterModel(previewCtx, charSkin, bladeSkin, gunSkin, {
          cx: charX - g * 15,
          cy: pGroundY - 26 * charScale,
          runCycle: previewCycle - g * 0.6,
          elapsed: state.elapsed,
          scale: charScale,
          isGhost: true,
          ghostAlpha: 0.24 / g,
          onGround: true,
        });
      }
    }

    drawCharacterModel(previewCtx, charSkin, bladeSkin, gunSkin, {
      cx: charX,
      cy: pGroundY - 26 * charScale,
      runCycle: previewCycle,
      elapsed: state.elapsed,
      scale: charScale,
      showBlade,
      showGun,
      muzzleFlash: wardrobe.previewActionTime > 0.14 && showGun,
      onGround: true,
    });

    if (wardrobe.previewActionTime > 0) {
      const progress = 1 - wardrobe.previewActionTime / 0.28;
      if (wardrobe.previewActionType === 'gun') {
        const bx = charX + 26 + progress * 90;
        previewCtx.fillStyle = gunSkin.bulletColor;
        drawRoundedRect(previewCtx, bx, pGroundY - 40, gunSkin.style === 'positron' ? 42 : 20, 9, 3);
        previewCtx.fill();
      } else {
        drawSlashArc(
          previewCtx,
          { x: charX + 18, y: pGroundY - 82, w: 86, h: 86 },
          bladeSkin,
          progress
        );
      }
    }
  }

  // Upgrade UI
  function renderUpgrades() {
    upgradeGoldEl.textContent = String(saveData.gold);
    upgradeListEl.innerHTML = '';

    for (const cfg of UPGRADE_CONFIG) {
      const level = saveData.upgrades[cfg.key];
      const isMax = level >= cfg.maxLevel;
      const cost = isMax ? 0 : cfg.costs[level];
      const canAfford = !isMax && saveData.gold >= cost;

      const row = document.createElement('div');
      row.className = 'upgrade-item';
      row.innerHTML = `
        <div class="upgrade-info">
          <h3>${cfg.title} (${level}/${cfg.maxLevel})</h3>
          <p>${cfg.desc}</p>
          <span class="upgrade-meta">${cfg.formatValue(level)}</span>
        </div>
      `;

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'primary-btn';
      btn.disabled = isMax || !canAfford;
      btn.textContent = isMax ? 'Tối đa' : `${cost} 🪙`;
      btn.addEventListener('click', () => {
        if (isMax || saveData.gold < cost) return;
        saveData.gold -= cost;
        saveData.upgrades[cfg.key] += 1;
        player.maxHalfHearts = getMaxHalfHearts();
        if (state.mode !== 'playing') player.halfHearts = player.maxHalfHearts;
        persistSaveData();
        playTone(460, 760, 0.14, 'triangle', 0.08);
        updateHud();
        renderUpgrades();
      });

      row.appendChild(btn);
      upgradeListEl.appendChild(row);
    }
  }

  // Ownership helpers
  function isItemOwned(item) {
    if (item.category === 'character') return saveData.ownedCharacters.includes(item.id);
    if (item.category === 'blade') return saveData.ownedBlades.includes(item.id);
    if (item.category === 'gun') return saveData.ownedGuns.includes(item.id);
    return saveData.ownedBackgrounds.includes(item.id);
  }

  function unlockItem(item) {
    if (item.category === 'character') {
      saveData.ownedCharacters.push(item.id);
      saveData.equippedCharacter = item.id;
    } else if (item.category === 'blade') {
      saveData.ownedBlades.push(item.id);
      saveData.equippedBlade = item.id;
    } else if (item.category === 'gun') {
      saveData.ownedGuns.push(item.id);
      saveData.equippedGun = item.id;
    } else {
      saveData.ownedBackgrounds.push(item.id);
      saveData.equippedBackground = item.id;
    }
  }

  // Separate Gacha Banner Roll + CS:GO Roulette Strip Animation
  function rollFromBanner(bannerKey) {
    const pool = GACHA_BANNERS[bannerKey].pool;
    const r = Math.random();
    let rarity = 'R';
    if (r < 0.15) rarity = 'SSR';
    else if (r < 0.55) rarity = 'SR';

    let candidates = pool.filter((item) => item.rarity === rarity);
    if (candidates.length === 0) candidates = pool;
    return candidates[Math.floor(Math.random() * candidates.length)];
  }

  function createRouletteCard(item) {
    const card = document.createElement('div');
    card.className = `roulette-card ${item.rarity}`;
    const thumbHtml = item.rigDir
      ? `<img class="roulette-thumb" src="${item.rigDir}/full.png" alt="${item.name}">`
      : `<span class="roulette-swatch" style="background: linear-gradient(135deg, ${item.primary}, ${item.secondary});"></span>`;
    card.innerHTML = `
      ${thumbHtml}
      <span class="roulette-name">${item.name}</span>
      <span class="roulette-rarity">${item.rarity}</span>
    `;
    return card;
  }

  function buildIdleRoulette() {
    if (gachaState.isSpinning) return;
    const pool = GACHA_BANNERS[gachaState.banner].pool;
    rouletteTrackEl.innerHTML = '';
    rouletteTrackEl.style.transform = 'translateX(0px)';
    for (let i = 0; i < 12; i += 1) {
      const item = pool[i % pool.length];
      rouletteTrackEl.appendChild(createRouletteCard(item));
    }
  }

  function finishCsgoSpin() {
    if (!gachaState.isSpinning) return;
    gachaState.isSpinning = false;
    rouletteTrackEl.style.transform = `translateX(${-gachaState.spinTargetX}px)`;
    if (gachaState.winnerCardEl) {
      gachaState.winnerCardEl.classList.add('winner');
    }
    skipSpinBtn.classList.add('hidden');

    const results = gachaState.pendingResults || [];
    gachaState.pendingResults = null;

    const hasSSR = results.some((res) => res.item.rarity === 'SSR');
    playTone(hasSSR ? 520 : 380, hasSSR ? 980 : 640, 0.24, 'triangle', 0.08);

    gachaResultEl.innerHTML = results
      .map((res) => {
        const extra = res.isNew ? 'MỚI!' : `Trùng +${res.refund}🪙`;
        return `<span class="pull-tag ${res.item.rarity}">[${res.item.rarity}] ${res.item.name} (${extra})</span>`;
      })
      .join('');
    gachaResultEl.classList.remove('hidden');

    updateHud();
    renderGacha();
  }

  function updateCsgoSpin(now) {
    if (!gachaState.isSpinning) return;
    const elapsedMs = now - gachaState.spinStart;
    const t = Math.min(1, elapsedMs / gachaState.spinDuration);
    const eased = 1 - Math.pow(1 - t, 4); // Realistic CS:GO quartic ease-out
    const currentX = gachaState.spinTargetX * eased;
    rouletteTrackEl.style.transform = `translateX(${-currentX}px)`;

    const cardStep = 120; // 112px card + 8px gap
    const tickIndex = Math.floor((currentX + rouletteWrapperEl.clientWidth * 0.5) / cardStep);
    if (tickIndex !== gachaState.lastTickIndex) {
      gachaState.lastTickIndex = tickIndex;
      playTone(740, 480, 0.025, 'triangle', 0.03);
    }

    if (t >= 1) {
      finishCsgoSpin();
    }
  }

  function performGacha(count, cost) {
    if (gachaState.isSpinning || saveData.gold < cost) return;
    saveData.gold -= cost;

    const results = [];
    for (let i = 0; i < count; i += 1) {
      const item = rollFromBanner(gachaState.banner);
      if (isItemOwned(item)) {
        const refund = DUPLICATE_REFUND[item.rarity] || 20;
        saveData.gold += refund;
        results.push({ item, isNew: false, refund });
      } else {
        unlockItem(item);
        results.push({ item, isNew: true, refund: 0 });
      }
    }
    persistSaveData();

    // Pick highest rarity item among the pull(s) as the CS:GO roulette landing centerpiece
    const rarityRank = { SSR: 3, SR: 2, R: 1 };
    const featured = [...results].sort((a, b) => (rarityRank[b.item.rarity] || 0) - (rarityRank[a.item.rarity] || 0))[0];

    const pool = GACHA_BANNERS[gachaState.banner].pool;
    const totalCards = 36;
    const winnerIndex = 28;
    rouletteTrackEl.innerHTML = '';
    gachaState.winnerCardEl = null;

    for (let i = 0; i < totalCards; i += 1) {
      const item = i === winnerIndex ? featured.item : pool[Math.floor(Math.random() * pool.length)];
      const card = createRouletteCard(item);
      if (i === winnerIndex) gachaState.winnerCardEl = card;
      rouletteTrackEl.appendChild(card);
    }

    const cardStep = 120; // 112px + 8px gap
    const viewW = rouletteWrapperEl.clientWidth || 680;
    const randomJitter = (Math.random() - 0.5) * 56; // CS:GO edge suspense!
    const winnerCenter = winnerIndex * cardStep + 56;
    gachaState.spinTargetX = Math.max(0, winnerCenter - viewW * 0.5 + randomJitter);
    gachaState.spinStart = performance.now();
    gachaState.lastTickIndex = -1;
    gachaState.pendingResults = results;
    gachaState.isSpinning = true;

    gachaResultEl.classList.add('hidden');
    skipSpinBtn.classList.remove('hidden');
    rouletteTrackEl.style.transform = 'translateX(0px)';

    updateHud();
    renderGacha();
  }

  function renderGacha() {
    gachaGoldEl.textContent = String(saveData.gold);
    gachaTabBtns.forEach((btn) => {
      const active = btn.dataset.banner === gachaState.banner;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-selected', String(active));
      btn.disabled = gachaState.isSpinning;
    });

    const banner = GACHA_BANNERS[gachaState.banner];
    const ownedCount = banner.allList.filter((item) => isItemOwned(item)).length;
    gachaBannerTitleEl.textContent = banner.title;
    gachaBannerDescEl.textContent = banner.desc;
    gachaBannerOwnedEl.textContent = `Sở hữu: ${ownedCount}/${banner.allList.length}`;

    pullOneBtn.disabled = gachaState.isSpinning || saveData.gold < GACHA_COST_SINGLE;
    pullFiveBtn.disabled = gachaState.isSpinning || saveData.gold < GACHA_COST_FIVE;

    if (!gachaState.isSpinning && rouletteTrackEl.children.length === 0) {
      buildIdleRoulette();
    }
  }

  function performFullReset() {
    try {
      window.localStorage.removeItem(STORAGE_KEY);
      window.localStorage.removeItem(LEGACY_V2_KEY);
      window.localStorage.removeItem(LEGACY_HIGH_SCORE_KEY);
      window.localStorage.removeItem('neon_runner_eva_save_v1');
    } catch {
      // Ignore storage errors
    }

    saveData.highScore = 0;
    saveData.gold = 0;
    saveData.upgrades = { shield: 0, gun: 0, slow: 0, heart: 0, magnet: 0, special: 0 };
    saveData.ownedCharacters = ['default'];
    saveData.ownedBlades = ['blade_default'];
    saveData.ownedGuns = ['gun_default'];
    saveData.ownedBackgrounds = ['bg_default'];
    saveData.equippedCharacter = 'default';
    saveData.equippedBlade = 'blade_default';
    saveData.equippedGun = 'gun_default';
    saveData.equippedBackground = 'bg_default';
    persistSaveData();

    gachaState.isSpinning = false;
    gachaResultEl.classList.add('hidden');
    skipSpinBtn.classList.add('hidden');
    wardrobe.tab = 'character';
    wardrobe.selectedId = 'default';

    closeModals(false);
    resetGame();
    state.mode = 'start';
    gameoverScreenEl.classList.add('hidden');
    startScreenEl.classList.remove('hidden');
    playTone(300, 180, 0.16, 'sine', 0.06);
    updateHud();
  }

  // Wardrobe UI
  function getWardrobeList(tab) {
    if (tab === 'character') return CHARACTER_SKINS;
    if (tab === 'blade') return BLADE_SKINS;
    if (tab === 'gun') return GUN_SKINS;
    return BACKGROUND_SKINS;
  }

  function getEquippedIdForTab(tab) {
    if (tab === 'character') return saveData.equippedCharacter;
    if (tab === 'blade') return saveData.equippedBlade;
    if (tab === 'gun') return saveData.equippedGun;
    return saveData.equippedBackground;
  }

  function renderWardrobe() {
    wardrobeTabBtns.forEach((btn) => {
      const active = btn.dataset.tab === wardrobe.tab;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-selected', String(active));
    });

    const list = getWardrobeList(wardrobe.tab);
    if (!list.some((item) => item.id === wardrobe.selectedId)) {
      wardrobe.selectedId = getEquippedIdForTab(wardrobe.tab);
    }

    const selected = list.find((item) => item.id === wardrobe.selectedId) || list[0];
    const owned = isItemOwned(selected);
    const equipped = getEquippedIdForTab(wardrobe.tab) === selected.id;

    previewRarityEl.textContent = selected.rarity;
    previewRarityEl.className = `preview-rarity ${selected.rarity}`;
    previewNameEl.textContent = selected.name;
    previewDescEl.textContent = `${selected.group} — ${selected.desc}`;

    if (equipped) {
      equipSkinBtn.textContent = 'Đang trang bị ✓';
      equipSkinBtn.disabled = true;
    } else if (owned) {
      equipSkinBtn.textContent = 'Trang bị ngay';
      equipSkinBtn.disabled = false;
    } else {
      equipSkinBtn.textContent = 'Chưa sở hữu 🔒';
      equipSkinBtn.disabled = true;
    }

    wardrobeGridEl.innerHTML = '';
    for (const item of list) {
      const itemOwned = isItemOwned(item);
      const itemEquipped = getEquippedIdForTab(wardrobe.tab) === item.id;
      const isSelected = item.id === selected.id;

      const card = document.createElement('button');
      card.type = 'button';
      card.className = `skin-card${itemEquipped ? ' equipped' : ''}${isSelected ? ' selected' : ''}${itemOwned ? '' : ' locked'}`;
      const swatchHtml = item.rigDir
        ? `<img class="skin-thumb" src="${item.rigDir}/full.png" alt="${item.name}">`
        : `<span class="skin-swatch" style="background: linear-gradient(135deg, ${item.primary}, ${item.secondary});"></span>`;
      card.innerHTML = `
        ${swatchHtml}
        <span class="skin-meta">
          <span class="skin-name">${item.name}</span>
          <span class="skin-sub">${item.rarity} • ${item.group}${itemEquipped ? ' ✓' : itemOwned ? '' : ' 🔒'}</span>
        </span>
      `;
      card.addEventListener('click', () => {
        wardrobe.selectedId = item.id;
        wardrobe.previewActionTime = wardrobe.tab === 'background' ? 0 : 0.28;
        wardrobe.previewActionType = wardrobe.tab === 'gun' ? 'gun' : 'slash';
        playTone(460, 620, 0.06, 'sine', 0.04);
        renderWardrobe();
      });
      wardrobeGridEl.appendChild(card);
    }
  }

  // Modal controls
  function openModal(modalEl) {
    if (gachaState.isSpinning) finishCsgoSpin();
    if (state.mode !== 'paused') {
      state.modeBeforeModal = state.mode;
      if (state.mode === 'playing') state.mode = 'paused';
    }
    upgradeModalEl.classList.add('hidden');
    gachaModalEl.classList.add('hidden');
    wardrobeModalEl.classList.add('hidden');
    resetModalEl.classList.add('hidden');
    modalEl.classList.remove('hidden');

    if (modalEl === upgradeModalEl) renderUpgrades();
    if (modalEl === gachaModalEl) {
      buildIdleRoulette();
      renderGacha();
    }
    if (modalEl === wardrobeModalEl) {
      wardrobe.selectedId = getEquippedIdForTab(wardrobe.tab);
      renderWardrobe();
    }
  }

  function closeModals(restoreState = true) {
    if (gachaState.isSpinning) finishCsgoSpin();
    upgradeModalEl.classList.add('hidden');
    gachaModalEl.classList.add('hidden');
    wardrobeModalEl.classList.add('hidden');
    resetModalEl.classList.add('hidden');
    if (restoreState && state.mode === 'paused') state.mode = state.modeBeforeModal;
    updateHud();
  }

  // Input listeners
  window.addEventListener('keydown', (e) => {
    const code = e.code;
    if (
      code === 'Space' ||
      code === 'ArrowLeft' ||
      code === 'ArrowRight' ||
      code === 'ArrowUp' ||
      code === 'ArrowDown'
    ) {
      e.preventDefault();
    }

    if (code === 'Escape') {
      closeModals(true);
      return;
    }

    const modalOpen =
      !upgradeModalEl.classList.contains('hidden') ||
      !gachaModalEl.classList.contains('hidden') ||
      !wardrobeModalEl.classList.contains('hidden') ||
      !resetModalEl.classList.contains('hidden');
    if (modalOpen) return;

    if (code === 'ArrowLeft' || code === 'KeyA') keys.left = true;
    else if (code === 'ArrowRight' || code === 'KeyD') keys.right = true;
    else if (code === 'KeyF') triggerActionF();
    else if (code === 'Space') {
      if (state.mode === 'playing') player.jumpBuffer = 0.12;
      else if (state.mode === 'start') startGame();
      else if (state.mode === 'gameover' && performance.now() - state.gameoverTimestamp > 350) {
        startGame();
      }
    } else if (code === 'Enter') {
      if (
        state.mode === 'start' ||
        (state.mode === 'gameover' && performance.now() - state.gameoverTimestamp > 350)
      ) {
        startGame();
      }
    }
  });

  window.addEventListener('keyup', (e) => {
    if (e.code === 'ArrowLeft' || e.code === 'KeyA') keys.left = false;
    else if (e.code === 'ArrowRight' || e.code === 'KeyD') keys.right = false;
  });

  window.addEventListener('blur', () => {
    keys.left = false;
    keys.right = false;
  });

  startBtn.addEventListener('click', startGame);
  restartBtn.addEventListener('click', startGame);

  openUpgradeBtns.forEach((btn) => btn.addEventListener('click', () => openModal(upgradeModalEl)));
  openWardrobeBtns.forEach((btn) => btn.addEventListener('click', () => openModal(wardrobeModalEl)));
  openGachaBtns.forEach((btn) => btn.addEventListener('click', () => openModal(gachaModalEl)));
  openResetBtn.addEventListener('click', () => openModal(resetModalEl));

  closeUpgradeBtn.addEventListener('click', () => closeModals(true));
  closeGachaBtn.addEventListener('click', () => closeModals(true));
  closeWardrobeBtn.addEventListener('click', () => closeModals(true));
  cancelResetBtn.addEventListener('click', () => closeModals(true));
  confirmResetBtn.addEventListener('click', performFullReset);

  gachaTabBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      if (gachaState.isSpinning) return;
      gachaState.banner = btn.dataset.banner;
      gachaResultEl.classList.add('hidden');
      buildIdleRoulette();
      renderGacha();
    });
  });

  pullOneBtn.addEventListener('click', () => performGacha(1, GACHA_COST_SINGLE));
  pullFiveBtn.addEventListener('click', () => performGacha(5, GACHA_COST_FIVE));
  skipSpinBtn.addEventListener('click', finishCsgoSpin);

  wardrobeTabBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      wardrobe.tab = btn.dataset.tab;
      wardrobe.selectedId = getEquippedIdForTab(wardrobe.tab);
      renderWardrobe();
    });
  });

  previewTestBtn.addEventListener('click', () => {
    wardrobe.previewActionTime = 0.28;
    wardrobe.previewActionType = wardrobe.tab === 'gun' ? 'gun' : 'slash';
    playTone(wardrobe.tab === 'gun' ? 680 : 520, 240, 0.1, 'triangle', 0.06);
  });

  equipSkinBtn.addEventListener('click', () => {
    const list = getWardrobeList(wardrobe.tab);
    const selected = list.find((item) => item.id === wardrobe.selectedId);
    if (!selected || !isItemOwned(selected)) return;
    if (wardrobe.tab === 'character') saveData.equippedCharacter = selected.id;
    else if (wardrobe.tab === 'blade') saveData.equippedBlade = selected.id;
    else if (wardrobe.tab === 'gun') saveData.equippedGun = selected.id;
    else saveData.equippedBackground = selected.id;
    persistSaveData();
    playTone(460, 720, 0.1, 'sine', 0.06);
    updateHud();
    renderWardrobe();
  });

  soundToggleBtn.addEventListener('click', () => {
    soundEnabled = !soundEnabled;
    soundToggleBtn.setAttribute('aria-pressed', String(soundEnabled));
    soundToggleBtn.textContent = soundEnabled ? '🔊' : '🔇';
    if (soundEnabled) playTone(440, 580, 0.08, 'sine', 0.05);
  });

  // Main loop
  let lastTime = performance.now();
  function loop(now) {
    const dt = Math.min(0.05, (now - lastTime) / 1000);
    lastTime = now;
    updateCsgoSpin(now);
    update(dt);
    render();
    window.requestAnimationFrame(loop);
  }

  updateHud();
  window.requestAnimationFrame(loop);
})();
