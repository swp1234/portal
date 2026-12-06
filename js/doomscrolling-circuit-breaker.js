/* Doomscrolling & Nighttime Screen Circuit Breaker
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];

  var UI = {
    en: {
      title: 'Doomscrolling & Nighttime Screen Circuit Breaker | DopaBrain',
      metaDesc: 'Free 12-language Doomscrolling Circuit Breaker. Calculate how many full days per year mindless scrolling costs you, stack 4 physical friction locks, and set an analog bedtime swap locally.',
      skip: 'Skip to Doomscrolling Breaker', back: '← Mental Wellness Lab', langLabel: 'Language:',
      kicker: 'DIGITAL MINIMALISM & FRICTION DESIGN', heroTitle: 'Doomscrolling & Nighttime Screen Circuit Breaker',
      heroLead: 'Stop fighting infinite-scroll algorithms with depleted late-night willpower. Measure how many full days per year mindless feeds cost you, stack physical friction locks, and lock in one zero-effort analog swap tonight.',
      chip1: 'Annual Days Calculator', chip2: '4 Friction Locks', chip3: '100% Private (Local)',
      step1Badge: 'STEP 1 • MEASURE MINDLESS SCROLL TIME & PICK FRICTION LOCKS',
      step1Title: 'How many minutes a day disappear into mindless scrolling?',
      step1Sub: 'Include bed-scrolling, short-form video loops, and reflexively checking news/social feeds.',
      minsLabel: 'Daily mindless scroll time:',
      swapLabel: "Optional: Tonight's 10-minute analog swap (stays 100% local):",
      buildBtn: 'Calculate Reclaimed Time & Build Protocol', resetBtn: 'Reset',
      resultBadge: 'STEP 2 • YOUR RECLAIMED LIFE & FRICTION PROTOCOL',
      statHours: 'Hours / Year', statDays: '16-Hr Waking Days / Yr', statHalf: 'Saved by Cutting 50%',
      swapBoxTitle: "Tonight's 10-Minute Analog Swap",
      stepsTitle: 'Your Active Physical Friction Protocol',
      storyBtn: 'Save 1080×1920 Reclaim Card (PNG)', copyBtn: 'Copy Friction Plan', shareBtn: 'Share Tool',
      bridgeDopamineTitle: 'Dopamine Detox Protocol', bridgeDopamineDesc: 'Design a 24-hour low-stimulation reset schedule with offline swaps.',
      bridgeSleepTitle: 'Sleep Chronotype Reset', bridgeSleepDesc: 'Calculate your exact digital sunset and optimal 90-minute bedtime window.',
      bridgeOverTitle: 'Overthinking Loop Breaker', bridgeOverDesc: 'Swap 1 AM anxious scrolling for a 90-second Cognitive Shuffle.',
      faqTitle: 'Frequently Asked Questions', refTitle: 'Digital Wellbeing & Behavioral References',
      discTitle: 'Editorial Self-Reflection Disclaimer:',
      discText: 'This screen-time calculator and habit friction planner is an educational digital wellbeing aid, not clinical addiction treatment.',
      privacy: 'Privacy Policy', terms: 'Terms',
      stickyTitle: 'Late-night scrolling hurting your sleep?',
      stickySub: 'Calculate your exact digital sunset & 90-min sleep cycle window',
      stickyBtn: 'Sleep Reset →',
      copied: 'Doomscrolling friction protocol copied!', shared: 'Tool link copied!', savedCard: '1080×1920 Reclaim Time Card saved!',
      cardBadge: 'DIGITAL MINIMALISM · FRICTION LOCKS', cardCurLabel: 'Current', cardRecLabel: 'Reclaimed',
      cardQuoteFallback: 'Charge phone across the room. Protect sleep & attention automatically.'
    },
    ko: {
      title: '둠스크롤링·야간 폰 중독 차단기 & 연간 시간 회수 계산기 | DopaBrain',
      metaDesc: '무의식적 쇼츠·피드 스크롤이 1년에 며칠을 빼앗아 가는지 계산하고, 의지력 대신 물리적 마찰 잠금 4가지와 오늘 밤 아날로그 대체 습관을 설계하세요.',
      skip: '둠스크롤링 차단기로 이동', back: '← 멘탈 웰니스 랩', langLabel: '언어:',
      kicker: '디지털 미니멀리즘 & 마찰 설계 랩', heroTitle: '둠스크롤링·야간 스크롤 차단기',
      heroLead: '밤 11시 방전된 의지력으로 무한 스크롤 알고리즘과 싸우지 마세요. 무의식 스크롤이 1년에 빼앗는 시간을 숫자로 확인하고, 자동으로 멈추게 만드는 물리적 마찰 4가지와 오늘 밤 아날로그 대체 습관을 세팅하세요.',
      chip1: '연간 회수 일수 계산', chip2: '4가지 물리 마찰 잠금', chip3: '100% 로컬 비공개',
      step1Badge: '1단계 • 하루 무의식 스크롤 시간 & 마찰 잠금 선택',
      step1Title: '하루 몇 분 정도가 무의식적 스크롤로 사라지나요?',
      step1Sub: '침대 속 쇼츠·릴스, 습관적 뉴스·커뮤니티 새로고침을 모두 포함해 보세요.',
      minsLabel: '하루 무의식 스크롤 시간:',
      swapLabel: '선택: 오늘 밤 폰 대신 할 10분 아날로그 대체 활동 (100% 로컬):',
      buildBtn: '회수 가능 시간 계산 & 차단 프로토콜 생성', resetBtn: '초기화',
      resultBadge: '2단계 • 나의 연간 시간 회수 & 마찰 차단 플랜',
      statHours: '연간 소비 시간', statDays: '16시간 깨어있는 날 환산', statHalf: '절반만 줄여도 되찾는 시간',
      swapBoxTitle: '오늘 밤 나의 10분 아날로그 대체 약속',
      stepsTitle: '지금 바로 적용할 물리적 마찰 차단 프로토콜',
      storyBtn: '1080×1920 시간 회수 카드 저장 (PNG)', copyBtn: '차단 플랜 복사', shareBtn: '도구 공유',
      bridgeDopamineTitle: '도파민 디톡스 프로토콜', bridgeDopamineDesc: '24시간 저자극 리셋과 오프라인 대체 메뉴를 맞춤 설계합니다.',
      bridgeSleepTitle: '수면 크로노타입 리셋', bridgeSleepDesc: '내 생체시계에 맞는 디지털 일몰 시간과 90분 수면 주기를 계산합니다.',
      bridgeOverTitle: '과잉사고·반추 차단기', bridgeOverDesc: '새벽 1시 불안한 폰 확인 대신 90초 인지 셔플로 잠들 준비를 돕습니다.',
      faqTitle: '자주 묻는 질문', refTitle: '디지털 웰빙 및 행동과학 참고문헌',
      discTitle: '편집 및 자기성찰 안내:',
      discText: '본 도구는 교육용 디지털 웰빙 습관 설계 도구이며 임상 중독 치료를 대체하지 않습니다.',
      privacy: '개인정보처리방침', terms: '이용약관',
      stickyTitle: '야간 스크롤 때문에 수면 리듬이 무너졌나요?',
      stickySub: '나만의 디지털 일몰 시간과 90분 수면 사이클을 계산해 보세요',
      stickyBtn: '수면 리셋 →',
      copied: '둠스크롤링 차단 플랜을 복사했습니다!', shared: '도구 링크를 복사했습니다!', savedCard: '1080×1920 시간 회수 카드를 저장했습니다!',
      cardBadge: '디지털 미니멀리즘 · 마찰 설계', cardCurLabel: '현재', cardRecLabel: '회수',
      cardQuoteFallback: '충전기를 침대에서 3m 떨어뜨려 수면과 집중력을 자동으로 지키세요.'
    },
    zh: {
      title: '刷屏停不下来与夜间手机断路器 | DopaBrain',
      metaDesc: '免费12语言无意识刷屏断路器。算出刷屏每年吞噬多少清醒天数，叠加4道物理摩擦锁，并在本地设定今晚10分钟离线替代活动。',
      skip: '跳至刷屏断路器', back: '← 心理健康实验室', langLabel: '语言：',
      kicker: '数字极简与物理摩擦设计', heroTitle: '无意识刷屏断路器',
      heroLead: '别再用深夜耗尽的自制力和无限下滑算法硬拼。在本地算出刷屏每年偷走你多少整天时间，叠加4道物理摩擦锁，设定今晚轻松可行的离线替代习惯。',
      chip1: '年度天数计算器', chip2: '4道物理摩擦锁', chip3: '100% 本地私密',
      step1Badge: '第 1 步 • 测算每日无意识刷屏时长并挑选摩擦锁',
      step1Title: '每天有多少分钟不知不觉滑进了信息流？',
      step1Sub: '请计入睡前刷短视频、无意识刷新闻及社交动态的时间。',
      minsLabel: '每日无意识刷屏时长：',
      swapLabel: '可选：今晚代替玩手机的10分钟线下替代活动（100% 本地）：',
      buildBtn: '计算可夺回时间并生成方案', resetBtn: '重置',
      resultBadge: '第 2 步 • 你的时间夺回与物理摩擦方案',
      statHours: '年消耗小时', statDays: '折合16小时清醒天数', statHalf: '减半可省小时',
      swapBoxTitle: '今晚的10分钟离线替代约定',
      stepsTitle: '当前启用的物理摩擦阻断方案',
      storyBtn: '保存 1080×1920 卡片 (PNG)', copyBtn: '复制阻断方案', shareBtn: '分享工具',
      bridgeDopamineTitle: '多巴胺戒断方案', bridgeDopamineDesc: '规划24小时低刺激重置与线下替代清单。',
      bridgeSleepTitle: '睡眠节律重置计算器', bridgeSleepDesc: '算出你的精准数字日落与90分钟入睡窗口。',
      bridgeOverTitle: '过度思考反刍中断器', bridgeOverDesc: '把凌晨1点焦虑刷手机换成90秒认知洗牌。',
      faqTitle: '常见问题解答', refTitle: '数字健康与行为科学参考',
      discTitle: '编辑与自我反思声明：',
      discText: '本屏幕时间测算与习惯摩擦规划器为数字健康教育辅助工具，不替代临床成瘾治疗。',
      privacy: '隐私政策', terms: '使用条款',
      stickyTitle: '深夜刷手机正在破坏你的睡眠吗？',
      stickySub: '测算你的精准数字日落时间与90分钟睡眠周期窗口',
      stickyBtn: '睡眠重置 →',
      copied: '已复制防刷屏摩擦方案！', shared: '已复制工具链接！', savedCard: '已保存 1080×1920 夺回时间卡片！',
      cardBadge: '数字极简 · 物理摩擦锁', cardCurLabel: '当前', cardRecLabel: '夺回',
      cardQuoteFallback: '把手机放回房间另一端充电，自动守护睡眠与专注力。'
    },
    ja: {
      title: 'ドゥームスクロール・夜間スマホ遮断ツール | DopaBrain',
      metaDesc: '無意識のショート動画やSNSスクロールが年間何日分の覚醒時間を奪っているか計算し、4つの物理的摩擦ロックと今夜のアナログ代替案をローカル設定。',
      skip: '夜間スクロール遮断へ', back: '← ウェルネスラボ', langLabel: '言語：',
      kicker: 'デジタル・ミニマリズム＆摩擦設計', heroTitle: '夜間スマホ・スクロール遮断',
      heroLead: '夜の残量ゼロの意志力で無限スクロールのアルゴリズムと戦うのは終わりに。1年に奪われる日数を可視化し、4つの物理的摩擦ロックと今夜の10分アナログ習慣をセットします。',
      chip1: '年間喪失日数計算', chip2: '4つの物理ロック', chip3: '100% ローカル非公開',
      step1Badge: 'ステップ 1 • 1日の無意識スクロール時間と摩擦ロックを選択',
      step1Title: '1日何分くらい無意識のスクロールに消えていますか？',
      step1Sub: 'ベッドでのショート動画、SNSやニュースの反射的な巡回も含めてみてください。',
      minsLabel: '1日の無意識スクロール時間：',
      swapLabel: '任意：今夜の10分アナログ代替アクション（100%ローカル）：',
      buildBtn: '取り戻せる時間と対策を計算', resetBtn: 'リセット',
      resultBadge: 'ステップ 2 • あなたの時間回復＆摩擦プロトコル',
      statHours: '年間消費時間', statDays: '16時間覚醒日換算', statHalf: '半減で戻る時間',
      swapBoxTitle: '今夜の10分アナログ切り替え約束',
      stepsTitle: '実行する物理的摩擦プロトコル',
      storyBtn: '1080×1920 カード保存 (PNG)', copyBtn: 'プランをコピー', shareBtn: 'ツールを共有',
      bridgeDopamineTitle: 'ドーパミン・デトックス計画', bridgeDopamineDesc: '24時間の低刺激リセットとオフライン代替を設計します。',
      bridgeSleepTitle: '睡眠クロノタイプ・リセット', bridgeSleepDesc: '最適なデジタル日没時刻と90分睡眠サイクルを計算。',
      bridgeOverTitle: '考えすぎループ・ブレーカー', bridgeOverDesc: '深夜1時の不安スマホを90秒の認知シャッフルに置き換えます。',
      faqTitle: 'よくある質問', refTitle: 'デジタルウェルビーイング参考文献',
      discTitle: '編集および自己理解に関するご案内：',
      discText: '本ツールはデジタル習慣改善のための教育用プランナーであり、臨床的依存症治療ではありません。',
      privacy: 'プライバシーポリシー', terms: '利用規約',
      stickyTitle: '夜のスクロールで睡眠リズムが崩れていますか？',
      stickySub: 'あなた専用のデジタル日没時刻と90分睡眠ウィンドウを計算',
      stickyBtn: '睡眠リセット →',
      copied: '摩擦ブロック計画をコピーしました！', shared: 'ツールリンクをコピーしました！', savedCard: '1080×1920 時間回復カードを保存しました！',
      cardBadge: 'デジタル・ミニマリズム · 摩擦ロック', cardCurLabel: '現状', cardRecLabel: '回復',
      cardQuoteFallback: 'スマホはベッドから離して充電。睡眠と集中を自動で守る。'
    },
    de: {
      title: 'Doomscrolling- & Nacht-Handy-Schutzschalter | DopaBrain',
      metaDesc: 'Kostenloser 12-Sprachen-Doomscrolling-Rechner. Berechne, wie viele volle Wachtage pro Jahr im Feed verloren gehen und baue 4 physische Reibungssperren ein.',
      skip: 'Zum Doomscrolling-Brecher', back: '← Wellness-Lab', langLabel: 'Sprache:',
      kicker: 'DIGITALER MINIMALISMUS & REIBUNGSDESIGN', heroTitle: 'Doomscrolling-Schutzschalter',
      heroLead: 'Kämpfe abends nicht mit leerer Willenskraft gegen Endlos-Feeds. Miss, wie viele ganze Tage pro Jahr dir das Scrollen kostet, und aktiviere 4 physische Reibungssperren plus einen analogen Tausch.',
      chip1: 'Jahrestage-Rechner', chip2: '4 Reibungssperren', chip3: '100% Privat (Lokal)',
      step1Badge: 'SCHRITT 1 • SCROLLZEIT MESSEN & SPERREN WÄHLEN',
      step1Title: 'Wie viele Minuten täglich verschwinden in gedankenlosem Scrollen?',
      step1Sub: 'Zähle Bett-Scrollen, Kurzvideo-Schleifen und reflexhaftes News-/Feed-Checken mit.',
      minsLabel: 'Tägliche Scrollzeit:',
      swapLabel: 'Optional: Mein 10-Minuten-Analog-Tausch heute Abend (100% lokal):',
      buildBtn: 'Zurückgewonnene Zeit berechnen', resetBtn: 'Zurücksetzen',
      resultBadge: 'SCHRITT 2 • DEIN ZEITGEWINN- & REIBUNGSPROTOKOLL',
      statHours: 'Stunden / Jahr', statDays: '16h-Wachtage / Jahr', statHalf: 'Ersparnis bei -50%',
      swapBoxTitle: 'Mein 10-Minuten-Analog-Tausch heute Abend',
      stepsTitle: 'Dein aktives physisches Reibungsprotokoll',
      storyBtn: '1080×1920 Karte speichern (PNG)', copyBtn: 'Plan kopieren', shareBtn: 'Tool teilen',
      bridgeDopamineTitle: 'Dopamin-Detox-Protokoll', bridgeDopamineDesc: 'Plane einen 24-Stunden-Low-Stim-Reset mit Offline-Alternativen.',
      bridgeSleepTitle: 'Schlaf-Chronotyp-Reset', bridgeSleepDesc: 'Berechne deinen digitalen Sonnenuntergang und dein 90-Min-Schlaffenster.',
      bridgeOverTitle: 'Grübel-Stopp-Brecher', bridgeOverDesc: 'Ersetze 1-Uhr-Scrollen durch 90s Cognitive Shuffle.',
      faqTitle: 'Häufig gestellte Fragen', refTitle: 'Digital-Wellbeing- & Verhaltensquellen',
      discTitle: 'Redaktioneller Selbstreflexions-Hinweis:',
      discText: 'Dieser Bildschirmzeit-Rechner ist eine pädagogische Planungshilfe für digitales Wohlbefinden, keine klinische Suchttherapie.',
      privacy: 'Datenschutz', terms: 'Nutzungsbedingungen',
      stickyTitle: 'Schadet spätes Scrollen deinem Schlaf?',
      stickySub: 'Berechne deinen digitalen Sonnenuntergang & dein 90-Min-Schlaffenster',
      stickyBtn: 'Schlaf-Reset →',
      copied: 'Reibungsprotokoll kopiert!', shared: 'Tool-Link kopiert!', savedCard: '1080×1920 Zeitgewinn-Karte gespeichert!',
      cardBadge: 'DIGITALER MINIMALISMUS · SPERREN', cardCurLabel: 'Aktuell', cardRecLabel: 'Gewonnen',
      cardQuoteFallback: 'Handy am anderen Raumende laden. Schlaf und Fokus automatisch schützen.'
    },
    fr: {
      title: 'Coupe-Circuit Doomscrolling & Écran Nocturne | DopaBrain',
      metaDesc: 'Calculateur gratuit en 12 langues. Mesurez combien de journées entières par an absorbe le défilement passif et empilez 4 verrous de friction physique en local.',
      skip: 'Aller au coupe-circuit', back: '← Laboratoire', langLabel: 'Langue :',
      kicker: 'MINIMALISME NUMÉRIQUE & FRICTION PHYSIQUE', heroTitle: 'Coupe-Circuit Doomscrolling',
      heroLead: 'Cessez de lutter tard le soir avec une volonté épuisée contre les fils infinis. Calculez combien de jours par an disparaissent dans les écrans et empilez 4 frictions physiques efficaces.',
      chip1: 'Calculateur Jours / An', chip2: '4 Verrous de Friction', chip3: '100% Privé (Local)',
      step1Badge: 'ÉTAPE 1 • MESURER LE DÉFILEMENT & CHOISIR VOS VERROUS',
      step1Title: 'Combien de minutes par jour disparaissent dans le défilement passif ?',
      step1Sub: 'Incluez vidéos courtes au lit et consultations réflexes des réseaux ou actualités.',
      minsLabel: 'Temps quotidien de défilement passif :',
      swapLabel: 'Facultatif : mon alternative analogique de 10 min ce soir (100% local) :',
      buildBtn: 'Calculer le temps récupérable', resetBtn: 'Réinitialiser',
      resultBadge: 'ÉTAPE 2 • VOTRE PLAN DE TEMPS RÉCUPÉRÉ',
      statHours: 'Heures / An', statDays: 'Jours d’éveil (16h) / An', statHalf: 'Gagnées à -50 %',
      swapBoxTitle: 'Mon alternative analogique de 10 min ce soir',
      stepsTitle: 'Votre Protocole Actif de Friction Physique',
      storyBtn: 'Enregistrer carte 1080×1920 (PNG)', copyBtn: 'Copier le plan', shareBtn: 'Partager',
      bridgeDopamineTitle: 'Protocole Détox Dopamine', bridgeDopamineDesc: 'Concevez un reset de 24 h à faible stimulation avec substituts hors ligne.',
      bridgeSleepTitle: 'Reset Chronotype Sommeil', bridgeSleepDesc: 'Calculez votre coucher numérique et votre fenêtre de cycle de 90 min.',
      bridgeOverTitle: 'Coupe-Circuit Ruminations', bridgeOverDesc: 'Remplacez le défilement anxieux à 1 h par 90s de brassage cognitif.',
      faqTitle: 'Questions Fréquentes', refTitle: 'Bien-être Numérique & Références',
      discTitle: 'Avertissement d’Auto-Réflexion :',
      discText: 'Ce calculateur est un outil éducatif de bien-être numérique et ne remplace pas un suivi clinique des addictions.',
      privacy: 'Confidentialité', terms: 'Conditions',
      stickyTitle: 'Les écrans tardifs nuisent-ils à votre sommeil ?',
      stickySub: 'Calculez votre heure exacte de déconnexion et vos cycles de 90 min',
      stickyBtn: 'Reset Sommeil →',
      copied: 'Protocole de friction copié !', shared: 'Lien copié !', savedCard: 'Carte temps récupéré 1080×1920 enregistrée !',
      cardBadge: 'MINIMALISME NUMÉRIQUE · FRICTIONS', cardCurLabel: 'Actuel', cardRecLabel: 'Récupéré',
      cardQuoteFallback: 'Chargez le téléphone à l’autre bout de la pièce pour protéger sommeil et attention.'
    },
    es: { title: 'Cortacircuitos de Doomscrolling y Pantalla Nocturna | DopaBrain', heroTitle: 'Cortacircuitos de Doomscrolling', buildBtn: 'Calcular tiempo recuperable', resetBtn: 'Reiniciar', storyBtn: 'Guardar tarjeta 1080×1920 (PNG)', copyBtn: 'Copiar', shareBtn: 'Compartir', back: '← Laboratorio', stickyBtn: 'Reset Sueño →' },
    pt: { title: 'Quebrador de Doomscrolling e Tela Noturna | DopaBrain', heroTitle: 'Quebrador de Doomscrolling', buildBtn: 'Calcular tempo recuperado', resetBtn: 'Redefinir', storyBtn: 'Salvar cartão 1080×1920 (PNG)', copyBtn: 'Copiar', shareBtn: 'Compartilhar', back: '← Laboratório', stickyBtn: 'Reset Sono →' },
    ru: { title: 'Стоп-кран думскроллинга и ночного экрана | DopaBrain', heroTitle: 'Стоп-кран думскроллинга', buildBtn: 'Рассчитать время и план', resetBtn: 'Сбросить', storyBtn: 'Сохранить карточку (PNG)', copyBtn: 'Копировать', shareBtn: 'Поделиться', back: '← Лаборатория', stickyBtn: 'Сброс сна →' },
    hi: { title: 'डूमस्क्रॉलिंग और नाइट स्क्रीन सर्किट ब्रेकर | DopaBrain', heroTitle: 'डूमस्क्रॉलिंग सर्किट ब्रेकर', buildBtn: 'बचा हुआ समय और प्लान बनाएँ', resetBtn: 'रीसेट', storyBtn: '1080×1920 कार्ड सेव करें (PNG)', copyBtn: 'कॉपी करें', shareBtn: 'शेयर करें', back: '← वेलनेस लैब', stickyBtn: 'स्लीप रीसेट →' },
    id: { title: 'Pemutus Siklus Doomscrolling & Layar Malam | DopaBrain', heroTitle: 'Pemutus Siklus Doomscrolling', buildBtn: 'Hitung Waktu & Buat Protokol', resetBtn: 'Reset', storyBtn: 'Simpan Kartu 1080×1920 (PNG)', copyBtn: 'Salin', shareBtn: 'Bagikan', back: '← Lab Kesehatan', stickyBtn: 'Reset Tidur →' },
    tr: { title: 'Doomscrolling ve Gece Ekran Devre Kesici | DopaBrain', heroTitle: 'Doomscrolling Devre Kesici', buildBtn: 'Kazanılacak Zamanı Hesapla', resetBtn: 'Sıfırla', storyBtn: '1080×1920 Kartı Kaydet (PNG)', copyBtn: 'Kopyala', shareBtn: 'Paylaş', back: '← Laboratuvar', stickyBtn: 'Uyku Sıfırlama →' }
  };

  var LOCKS = [
    {
      id: 'charger', emoji: '🔌',
      name: { en: 'Across-the-Room Charger Exile', ko: '침대 밖 충전기 격리', zh: '床外充电物理隔离', ja: 'ベッドから離れた充電ポジション', de: 'Ladegerät ans andere Raumende verbannen', fr: 'Exiler le chargeur à l’autre bout de la pièce' },
      sub: { en: 'Plug phone 3 meters from bed + use a $10 alarm clock', ko: '침대에서 3m 떨어진 곳에 충전하고 별도 알람시계 사용', zh: '把充电线插在离床3米远处，改用独立闹钟', ja: 'ベッドから3m離れた場所で充電し、別売りの目覚まし時計を使う', de: 'Handy 3 Meter vom Bett laden + einfachen Wecker nutzen', fr: 'Brancher le téléphone à 3 mètres du lit + utiliser un réveil simple' }
    },
    {
      id: 'grayscale', emoji: '🌫️',
      name: { en: 'Auto Grayscale at 9:30 PM', ko: '밤 9시 30분 자동 흑백 모드', zh: '晚上9:30自动开启黑白灰阶模式', ja: '21:30に自動でグレースケール化', de: 'Ab 21:30 Uhr automatisch Graustufen', fr: 'Niveaux de gris automatiques à 21 h 30' },
      sub: { en: 'Removes candy-colored notification dopamine immediately', ko: '화려한 색상 자극을 없애 피드 몰입도를 즉시 절반으로 낮춤', zh: '立刻消除糖果色红点与画面带来的多巴胺诱惑', ja: '鮮やかな色のドーパミン刺激を消し、画面への没入を即半減', de: 'Entfernt sofort den bunten Benachrichtigungs-Dopamin-Reiz', fr: 'Supprime aussitôt l’attrait dopaminergique des couleurs vives' }
    },
    {
      id: 'logout', emoji: '🔒',
      name: { en: 'Delete 1 Infinite-Feed App (Web Only)', ko: '무한 피드 앱 1개 삭제 (웹만 사용)', zh: '卸载1个最费时的无限流App（仅留网页版）', ja: '無限フィードアプリを1つ削除（ブラウザのみ）', de: '1 Endlos-Feed-App löschen (nur Web nutzen)', fr: 'Supprimer 1 app à fil infini (version web seule)' },
      sub: { en: 'Keep account, add 15 seconds of login friction', ko: '계정은 유지하되 15초 로그인 마찰만 추가해 자동 터치 차단', zh: '保留账号，只靠15秒登录门槛打断下意识点开惯性', ja: 'アカウントは残しつつ、15秒のログイン手間を加えて自動起動を止める', de: 'Konto behalten, aber 15 Sekunden Login-Reibung einbauen', fr: 'Gardez le compte tout en ajoutant 15 secondes de friction de connexion' }
    },
    {
      id: 'delay10', emoji: '⏱️',
      name: { en: '10-Minute "Drink Water First" Rule', ko: '폰 켜기 전 10분 물 마시기 룰', zh: '开机前先执行10分钟“先喝水”规则', ja: 'スマホを開く前の「まず水と10分」ルール', de: '10-Minuten-„Erst Wasser trinken“-Regel', fr: 'Règle des 10 minutes « Boire de l’eau d’abord »' },
      sub: { en: 'Never touch feeds during the first 10 waking minutes', ko: '기상 직후·귀가 직후 10분은 물과 스트레칭 먼저 실행', zh: '醒来或下班回家的前10分钟先喝水伸展，绝不碰信息流', ja: '起床後・帰宅後の最初の10分間は水とストレッチを優先', de: 'In den ersten 10 Wachminuten niemals Feeds öffnen', fr: 'Ne touchez jamais aux fils d’actualité durant les 10 premières minutes' }
    }
  ];

  var UNITS = {
    hrs: { en: ' hrs', ko: '시간', zh: ' 小时', ja: '時間', de: ' Std.', fr: ' h' },
    days: { en: ' days', ko: '일', zh: ' 天', ja: '日', de: ' Tage', fr: ' j' },
    minDay: { en: ' min / day', ko: '분 / 일', zh: ' 分钟/天', ja: '分 / 日', de: ' Min. / Tag', fr: ' min / jour' },
    minShort: { en: 'm/d', ko: '분/일', zh: '分/天', ja: '分/日', de: 'm/T', fr: 'm/j' },
    hrYrShort: { en: 'h/yr', ko: '시간/년', zh: '时/年', ja: '時間/年', de: 'h/J', fr: 'h/an' }
  };

  var STORAGE_KEY = 'dopabrain_doomscroll_breaker_v1';
  var state = { lang: 'en', mins: 90, locks: ['charger', 'grayscale'], swap: '' };

  function detectLang() {
    var p = new URLSearchParams(window.location.search).get('lang');
    if (p && SUPPORTED.indexOf(p.toLowerCase()) !== -1) return p.toLowerCase();
    var nav = (navigator.language || 'en').slice(0, 2).toLowerCase();
    return SUPPORTED.indexOf(nav) !== -1 ? nav : 'en';
  }

  function t(key) {
    return (UI[state.lang] && UI[state.lang][key]) || UI.en[key] || '';
  }

  function pickLang(obj) {
    if (!obj) return '';
    return obj[state.lang] || obj.en || '';
  }

  function sendSafeEvent(mins) {
    if (typeof window.gtag === 'function') {
      window.gtag('event', 'doomscroll_breaker_complete', {
        tool_slug: 'doomscrolling-circuit-breaker',
        scroll_band: mins >= 120 ? 'heavy' : mins >= 60 ? 'moderate' : 'light',
        locks_count: state.locks.length,
        locale: state.lang
      });
    }
  }

  function buildLocks() {
    var grid = document.getElementById('lockGrid');
    if (!grid) return;
    grid.textContent = '';
    LOCKS.forEach(function (lk) {
      var btn = document.createElement('button');
      btn.type = 'button';
      var active = state.locks.indexOf(lk.id) !== -1;
      btn.className = 'toggle-card' + (active ? ' is-selected' : '');
      btn.setAttribute('data-lock', lk.id);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');

      var em = document.createElement('span');
      em.className = 'card-emoji';
      em.textContent = lk.emoji;
      var st = document.createElement('strong');
      st.textContent = pickLang(lk.name);
      var sub = document.createElement('span');
      sub.className = 'card-sub';
      sub.textContent = pickLang(lk.sub);

      btn.appendChild(em);
      btn.appendChild(st);
      btn.appendChild(sub);
      btn.addEventListener('click', function () {
        var idx = state.locks.indexOf(lk.id);
        if (idx === -1) state.locks.push(lk.id);
        else state.locks.splice(idx, 1);
        btn.classList.toggle('is-selected', idx === -1);
        btn.setAttribute('aria-pressed', idx === -1 ? 'true' : 'false');
        saveLocal();
      });
      grid.appendChild(btn);
    });
  }

  function formatVerdict(hoursYr, wakingDays, savedHalf) {
    var savedDays = Math.round(wakingDays / 2);
    var map = {
      en: {
        title: 'Cutting 50% Reclaims ' + savedHalf + ' Hours (' + savedDays + ' Waking Days) / Year',
        desc: 'At ' + state.mins + ' min/day, infinite feeds absorb ' + hoursYr + ' hours/year (' + wakingDays + ' full 16-hour waking days). Stacking physical friction locks breaks the automatic reflex without needing heroic willpower.',
        cardHead: 'Reclaiming ' + savedHalf + ' Hours This Year',
        cardSub: state.locks.length + ' Physical Friction Locks Active'
      },
      ko: {
        title: '절반만 줄여도 1년에 ' + savedHalf + '시간(' + savedDays + '일)을 되찾습니다',
        desc: '하루 ' + state.mins + '분의 무의식 스크롤은 1년 동안 깨어있는 시간 기준 ' + wakingDays + '일 전체와 같습니다. 오늘 선택한 물리적 마찰 잠금만 켜 두면 의지력 소모 없이 자동으로 사용량이 절반 이하로 줄어듭니다.',
        cardHead: '올해 ' + savedHalf + '시간 되찾기 플랜',
        cardSub: '물리 마찰 잠금 ' + state.locks.length + '개 활성화'
      },
      zh: {
        title: '仅减半即可每年夺回 ' + savedHalf + ' 小时（' + savedDays + ' 个清醒整天）',
        desc: '每天刷屏 ' + state.mins + ' 分钟，一年就会消耗 ' + hoursYr + ' 小时（相当于 ' + wakingDays + ' 个 16 小时清醒整天）。叠加物理摩擦锁能不用意志力就打断自动刷屏反射。',
        cardHead: '今年夺回 ' + savedHalf + ' 小时',
        cardSub: '已启用 ' + state.locks.length + ' 道物理摩擦锁'
      },
      ja: {
        title: '半分減らすだけで年間 ' + savedHalf + ' 時間（覚醒 ' + savedDays + ' 日分）が戻ります',
        desc: '1日 ' + state.mins + ' 分のスクロールは年間 ' + hoursYr + ' 時間（16時間覚醒ベースで ' + wakingDays + ' 日分）に相当します。物理ロックを重ねれば根性に頼らず反射を止められます。',
        cardHead: '今年 ' + savedHalf + ' 時間を取り戻す',
        cardSub: state.locks.length + ' 個の物理ロックが有効'
      },
      de: {
        title: '50 % weniger spart ' + savedHalf + ' Stunden (' + savedDays + ' Wachtage) / Jahr',
        desc: 'Bei ' + state.mins + ' Min./Tag schlucken Feeds ' + hoursYr + ' Stunden/Jahr (' + wakingDays + ' volle 16-Stunden-Wachtage). Physische Reibungssperren stoppen den Reflex ohne eiserne Willenskraft.',
        cardHead: savedHalf + ' Stunden pro Jahr zurückholen',
        cardSub: state.locks.length + ' physische Sperren aktiv'
      },
      fr: {
        title: 'Réduire de 50 % libère ' + savedHalf + ' heures (' + savedDays + ' jours d’éveil) / an',
        desc: 'À ' + state.mins + ' min/jour, les fils absorbent ' + hoursYr + ' h/an (' + wakingDays + ' journées d’éveil de 16 h). Empiler des frictions physiques coupe le réflexe sans épuiser la volonté.',
        cardHead: 'Récupérer ' + savedHalf + ' heures cette année',
        cardSub: state.locks.length + ' verrous de friction actifs'
      }
    };
    return map[state.lang] || map.en;
  }

  function renderResult(emit) {
    var inp = document.getElementById('swapInput');
    state.swap = inp ? inp.value.trim() : '';
    var hoursYr = Math.round((state.mins * 365) / 60);
    var wakingDays = Math.round(hoursYr / 16);
    var savedHalf = Math.round(hoursYr / 2);
    var v = formatVerdict(hoursYr, wakingDays, savedHalf);

    document.getElementById('verdictTitle').textContent = v.title;
    document.getElementById('verdictDesc').textContent = v.desc;

    document.getElementById('hoursYearOut').textContent = hoursYr + pickLang(UNITS.hrs);
    document.getElementById('daysYearOut').textContent = wakingDays + pickLang(UNITS.days);
    document.getElementById('savedHalfOut').textContent = savedHalf + pickLang(UNITS.hrs);

    var swapBox = document.getElementById('swapBox');
    var swapOut = document.getElementById('swapOut');
    if (state.swap) {
      swapOut.textContent = state.swap;
      swapBox.hidden = false;
    } else {
      swapOut.textContent = '';
      swapBox.hidden = true;
    }

    var ul = document.getElementById('lockPlanList');
    ul.textContent = '';
    var chosen = LOCKS.filter(function (lk) { return state.locks.indexOf(lk.id) !== -1; });
    if (chosen.length === 0) chosen = [LOCKS[0], LOCKS[1]];
    chosen.forEach(function (lk) {
      var li = document.createElement('li');
      li.textContent = pickLang(lk.name) + ' — ' + pickLang(lk.sub);
      ul.appendChild(li);
    });

    document.getElementById('resultCard').hidden = false;
    saveLocal();
    if (emit) sendSafeEvent(state.mins);
  }

  function saveLocal() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify({ mins: state.mins, locks: state.locks, swap: state.swap })); } catch (_) {}
  }

  function loadLocal() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      var p = JSON.parse(raw);
      if (typeof p.mins === 'number') state.mins = p.mins;
      if (Array.isArray(p.locks)) state.locks = p.locks;
      if (typeof p.swap === 'string') state.swap = p.swap;
    } catch (_) {}
  }

  function updateMinsDisplay() {
    var el = document.getElementById('minsVal');
    if (el) el.textContent = state.mins + pickLang(UNITS.minDay);
  }

  function applyI18n() {
    document.documentElement.lang = state.lang;
    document.title = t('title');
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      var val = t(key);
      if (!val) return;
      if (el.tagName === 'META') el.setAttribute('content', val);
      else el.textContent = val;
    });
    var back = document.getElementById('backLink');
    if (back) back.href = state.lang === 'en' ? '/portal/tools/wellness-lab.html' : '/portal/tools/wellness-lab.html?lang=' + state.lang;
    updateMinsDisplay();
    buildLocks();
    if (!document.getElementById('resultCard').hidden) renderResult(false);
  }

  function showToast(msg) {
    var toast = document.getElementById('statusToast');
    if (toast) toast.textContent = msg;
  }

  function init() {
    state.lang = detectLang();
    loadLocal();
    var select = document.getElementById('langSelect');
    if (select) {
      select.value = state.lang;
      select.addEventListener('change', function () {
        state.lang = select.value;
        var u = new URL(window.location.href);
        u.searchParams.set('lang', state.lang);
        window.history.replaceState({}, '', u.toString());
        applyI18n();
      });
    }
    var range = document.getElementById('minsRange');
    if (range) {
      range.value = String(state.mins);
      range.addEventListener('input', function () {
        state.mins = Number(range.value);
        updateMinsDisplay();
        saveLocal();
      });
    }
    var swapInput = document.getElementById('swapInput');
    if (swapInput && state.swap) swapInput.value = state.swap;

    document.getElementById('buildBtn').addEventListener('click', function () { renderResult(true); });
    document.getElementById('resetBtn').addEventListener('click', function () {
      state.mins = 90;
      state.locks = ['charger', 'grayscale'];
      state.swap = '';
      if (range) range.value = '90';
      if (swapInput) swapInput.value = '';
      try { localStorage.removeItem(STORAGE_KEY); } catch (_) {}
      document.getElementById('resultCard').hidden = true;
      updateMinsDisplay();
      buildLocks();
    });
    document.getElementById('copyBtn').addEventListener('click', function () {
      var txt = document.getElementById('verdictTitle').textContent + '\n' + Array.from(document.querySelectorAll('#lockPlanList li')).map(function (li) { return '- ' + li.textContent; }).join('\n');
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(txt).then(function () { showToast(t('copied')); }).catch(function () {});
      }
    });
    document.getElementById('shareBtn').addEventListener('click', function () {
      var shareUrl = 'https://dopabrain.com/portal/tools/doomscrolling-circuit-breaker.html' + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
      }
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var hoursYr = Math.round((state.mins * 365) / 60);
      var wakingDays = Math.round(hoursYr / 16);
      var savedHalf = Math.round(hoursYr / 2);
      var v = formatVerdict(hoursYr, wakingDays, savedHalf);
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: 'doomscrolling-circuit-breaker',
        filename: 'dopabrain-reclaim-time-card.png',
        badge: t('cardBadge'),
        headline: v.cardHead,
        subtitle: v.cardSub,
        metrics: [
          { label: t('cardCurLabel'), value: state.mins + pickLang(UNITS.minShort) },
          { label: t('cardRecLabel'), value: savedHalf + pickLang(UNITS.hrYrShort) }
        ],
        quote: state.swap || t('cardQuoteFallback'),
        accent: '#8b5cf6',
        accent2: '#ec4899'
      });
      showToast(t('savedCard'));
    });

    window.i18n = {
      getLanguage: function () { return state.lang; },
      setLanguage: function (l) { if (SUPPORTED.indexOf(l) !== -1) { state.lang = l; applyI18n(); } },
      t: t
    };

    applyI18n();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
