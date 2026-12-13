/**
 * DopaBrain Daily 60-Second Mind Check-In & Personalized Wellness Router
 * 12-language localization, private local 7-day streak sparkline, dynamic 3-tool routing, 1080x1920 story card.
 */
(function () {
  'use strict';

  var STORAGE_KEY = 'daily_mind_checkin_v1';
  var SUPPORTED = ['en', 'ko', 'zh', 'hi', 'ru', 'ja', 'es', 'pt', 'id', 'tr', 'de', 'fr'];
  var FRICTION_IDS = ['overthinking', 'burnout', 'social_hurt', 'task_freeze', 'sleepless', 'relationship'];

  var ROUTES = {
    overthinking: [
      {
        url: '/portal/tools/overthinking-rumination-breaker.html', icon: '🌀',
        en: ['Overthinking Circuit Breaker', 'Sort worries with the Worry Tree + 90s Cognitive Shuffle.'],
        ko: ['과잉사고·반추 차단기', 'CBT 걱정 나무와 90초 인지 셔플로 사고 루프를 멈추세요.'],
        zh: ['过度思考中断器', '用担忧树分流烦恼，并启动 90 秒认知洗牌。'],
        ja: ['考えすぎループ遮断器', '心配ツリーと90秒認知シャッフルで反芻を止めます。'],
        de: ['Grübel-Stopper (Overthinking)', 'Sortiere Sorgen im Sorgenbaum + 90s Cognitive Shuffle.'],
        fr: ['Stoppeur de Rumination', 'Triez vos soucis et lancez un Cognitive Shuffle de 90s.'],
        es: ['Cortacircuitos de Rumiación', 'Ordena preocupaciones con el Árbol TCC + Barajado 90s.'],
        pt: ['Cortador de Ruminação', 'Organize preocupações na Árvore TCC + Embaralhamento 90s.']
      },
      {
        url: '/portal/tools/vagal-nervous-system-reset.html', icon: '🌊',
        en: ['Vagal 60s Sigh Reset', 'Match your nervous state & slow heart rate in 60 seconds.'],
        ko: ['미주신경 60초 한숨 리셋', '자율신경 상태에 맞는 3분 리셋과 60초 생리적 한숨을 시작하세요.'],
        zh: ['迷走神经 60 秒重置', '匹配当前神经状态，在 60 秒内温和放缓心率。'],
        ja: ['迷走神経 60秒ため息リセット', '今の自律神経に合わせて60秒で心拍を落ち着かせます。'],
        de: ['Vagusnerv 60s Seufzer-Reset', 'Passe deine Übung an & senke den Puls in 60 Sekunden.'],
        fr: ['Reset Vagal Soupir 60s', 'Adaptez votre état nerveux et ralentissez le pouls en 60s.'],
        es: ['Reinicio Vagal Suspiro 60s', 'Adapta tu estado nervioso y calma el pulso en 60 segundos.'],
        pt: ['Reset Vagal Suspiro 60s', 'Ajuste seu estado nervoso e desacelere o pulso em 60s.']
      },
      {
        url: '/portal/tools/cognitive-distortion-reframer.html', icon: '💡',
        en: ['CBT Distortion Reframer', 'Catch automatic loops & build Socratic reframes.'],
        ko: ['CBT 인지 왜곡 리프레이머', '자동적 사고 함정을 60초 만에 재구성하세요.'],
        zh: ['CBT 认知扭曲重构器', '捕捉自动化思维陷阱并生成苏格拉底式转念。'],
        ja: ['CBT 認知の歪みリフレーマー', '自動思考の罠を捉えて客観的な視点を組み立てます。'],
        de: ['KVT Gedanken-Reframer', 'Fange automatische Denkschleifen mit sokratischen Fragen ab.'],
        fr: ['Recadrage Distorsions TCC', 'Repérez vos boucles automatiques et reformulez avec clarté.'],
        es: ['Reencuadre Distorsiones TCC', 'Detecta bucles automáticos y reformula con preguntas socráticas.'],
        pt: ['Reenquadramento TCC', 'Capture loops automáticos e reconstrua com perguntas socráticas.']
      }
    ],
    burnout: [
      {
        url: '/portal/tools/emotional-energy-audit.html', icon: '⚖️',
        en: ['Emotional Energy Leak Audit', 'Spot 6 invisible burnout leaks & pick 1 Stop-Doing boundary.'],
        ko: ['감정 에너지 누수 감사', '6가지 보이지 않는 누수를 찾고 1가지 중단 목록을 정하세요.'],
        zh: ['情绪能量泄漏审计', '找出 6 项隐形损耗源并锁定 1 个停做边界。'],
        ja: ['感情エネルギー漏れ監査', '6つの見えない消耗源を特定し「やめることリスト」を決めます。'],
        de: ['Emotionale Energie-Bilanz', 'Erkenne 6 stille Energielecks & wähle 1 Stop-Doing-Grenze.'],
        fr: ['Audit Fuites d’Énergie', 'Repérez 6 fuites invisibles et fixez 1 limite « à arrêter ».'],
        es: ['Auditoría de Fugas de Energía', 'Detecta 6 fugas invisibles y elige 1 límite de parada.'],
        pt: ['Auditoria de Energia 80/20', 'Veja 6 vazamentos invisíveis e escolha 1 limite de pausa.']
      },
      {
        url: '/portal/tools/decision-fatigue-declutter.html', icon: '🧹',
        en: ['Decision Fatigue Filter', 'Replace daily choice drains with 3 automated Default Rules.'],
        ko: ['결정 피로·정신 정리 필터', '반복 미세 결정을 3가지 기본값 규칙으로 자동화하세요.'],
        zh: ['决策疲劳减负过滤器', '用 3 条自动化默认规则替代每天的微小选择消耗。'],
        ja: ['決断疲れフィルター', '繰り返しの迷いを3つの自動デフォルトルールに置き換えます。'],
        de: ['Entscheidungsmüdigkeits-Filter', 'Ersetze tägliche Kleinstentscheidungen durch 3 feste Regeln.'],
        fr: ['Filtre Fatigue Décisionnelle', 'Remplacez l’usure des choix par 3 règles par défaut.'],
        es: ['Filtro Fatiga de Decisión', 'Sustituye el desgaste diario por 3 reglas por defecto.'],
        pt: ['Filtro Fadiga de Decisão', 'Troque decisões repetidas por 3 regras padrão automáticas.']
      },
      {
        url: '/portal/tools/burnout-stress-differential.html', icon: '🔥',
        en: ['Burnout vs Stress Matrix', 'Separate acute tension from chronic exhaustion.'],
        ko: ['번아웃 vs 스트레스 매트릭스', '일시적 스트레스와 만성 탈진을 구분하세요.'],
        zh: ['倦怠与急性压力对照矩阵', '分清短期高压紧张与长期深层耗竭。'],
        ja: ['バーンアウト vs ストレス判定', '一時的な緊張と慢性的な消耗を切り分けます。'],
        de: ['Burnout vs. Stress Matrix', 'Unterscheide akute Anspannung von chronischer Erschöpfung.'],
        fr: ['Matrice Burnout vs Stress', 'Distinguez la tension aiguë de l’épuisement chronique.'],
        es: ['Matriz Burnout vs Estrés', 'Separa la tensión aguda del agotamiento crónico real.'],
        pt: ['Matriz Burnout vs Estresse', 'Diferencie tensão pontual de esgotamento crônico real.']
      }
    ],
    social_hurt: [
      {
        url: '/portal/tools/social-anxiety-exposure-ladder.html', icon: '🪜',
        en: ['Social Confidence Ladder', 'Auto-sort 6 social scenarios (SUDS 0-100) into gentle steps.'],
        ko: ['사회불안 CBT 노출 사다리', '가장 부담 적은 1단계부터 자신감 사다리를 자동 정렬하세요.'],
        zh: ['社交自信渐进阶梯', '按 SUDS 0–100 自动排出从最轻松开始的暴露步梯。'],
        ja: ['社交不安ステップ階段', '6つの対人場面（SUDS 0–100）を無理のない順に自動整列します。'],
        de: ['Soziale Selbstvertrauens-Leiter', 'Sortiere 6 soziale Szenarien (SUDS 0–100) in sanfte Schritte.'],
        fr: ['Échelle de Confiance Sociale', 'Triez 6 situations (SUDS 0–100) en paliers progressifs doux.'],
        es: ['Escalera Confianza Social', 'Ordena 6 escenas sociales (SUDS 0–100) en pasos suaves.'],
        pt: ['Escada de Confiança Social', 'Ordene 6 situações sociais (SUDS 0–100) em passos leves.']
      },
      {
        url: '/portal/tools/social-battery-recharge-planner.html', icon: '🔋',
        en: ['Social Battery Calculator', 'Measure remaining social energy & get a polite exit script.'],
        ko: ['사회적 배터리 충전 계산기', '남은 사회적 에너지와 혼자만의 회복 시간·귀가 멘트를 확인하세요.'],
        zh: ['社交电量充电计算器', '测算剩余社交电量，并获取礼貌温和的提前退场话术。'],
        ja: ['ソーシャルバッテリー計算機', '残りの対人エネルギーと回復時間・丁寧な早退フレーズを確認。'],
        de: ['Social-Battery-Rechner', 'Berechne deine verbleibende Energie & erhalte höfliche Abschiedssätze.'],
        fr: ['Calculateur Batterie Sociale', 'Mesurez votre réserve sociale et obtenez une phrase de sortie polie.'],
        es: ['Calculadora Batería Social', 'Mide tu energía social y obtén frases amables para retirarte.'],
        pt: ['Bateria Social e Saída', 'Calcule sua bateria social e tenha frases gentis de saída.']
      },
      {
        url: '/portal/tools/emotional-flashback-grounding.html', icon: '🧭',
        en: ['6-Step Flashback Grounding', 'Return gently to present-time safety when old hurt surges.'],
        ko: ['감정 플래시백 6단계 그라운딩', '오래된 압도감이 밀려올 때 현재 시점의 안전함으로 돌아오세요.'],
        zh: ['情绪闪回 6 步着陆', '当旧伤痛骤然翻涌时，温柔回到此时此地的安全感。'],
        ja: ['6ステップ感情フラッシュバック対策', '過去の痛みがあふれたとき、穏やかに今ここの安全へ戻ります。'],
        de: ['6-Schritte-Flashback-Grounding', 'Kehre sanft in die sichere Gegenwart zurück, wenn alter Schmerz hochkommt.'],
        fr: ['Ancrage Flashback en 6 Étapes', 'Revenez doucement au présent sûr quand une ancienne blessure surgit.'],
        es: ['Anclaje Flashback 6 Pasos', 'Regresa con suavidad al presente seguro ante viejas heridas.'],
        pt: ['Aterramento Flashback 6 Passos', 'Volte com calma ao presente seguro quando feridas antigas surgem.']
      }
    ],
    task_freeze: [
      {
        url: '/portal/tools/perfectionism-loop-decoder.html', icon: '✨',
        en: ['Perfectionism 80% Decoder', 'Break endless polishing with an 80% Ship Contract & 5m timer.'],
        ko: ['완벽주의·자기방해 디코더', '80% 완료 계약과 5분 못생긴 초안 타이머로 실행력을 깨우세요.'],
        zh: ['完美主义 80% 破局器', '用 80% 交付契约和 5 分钟粗糙草稿计时器打破反复打磨。'],
        ja: ['完璧主義 80%ルール解読', '80%完了契約と5分ラフ下書きタイマーで手止まりを打破します。'],
        de: ['Perfektionismus 80%-Decoder', 'Beende endloses Feilen mit 80%-Vertrag & 5-Minuten-Timer.'],
        fr: ['Décodeur Perfectionnisme 80%', 'Coupez le peaufinage infini avec un contrat 80% et chrono 5 min.'],
        es: ['Decodificador Perfeccionismo 80%', 'Rompe el pulido eterno con contrato 80% y reloj de 5m.'],
        pt: ['Decodificador Perfeccionismo 80%', 'Quebre ajustes infinitos com contrato 80% e timer de 5m.']
      },
      {
        url: '/portal/tools/adhd-focus-friction-audit.html', icon: '⚡',
        en: ['ADHD Focus Friction Audit', 'Pinpoint task paralysis & start a 10-min body-doubling sprint.'],
        ko: ['ADHD·실행기능 마찰 점검', '과제 시작 마비 병목을 찾고 10분 바디더블링 시동을 거세요.'],
        zh: ['ADHD 专注摩擦自检', '定位启动瘫痪卡点，开启 10 分钟安静陪伴微冲刺。'],
        ja: ['ADHD 集中フリクション診断', '着手麻痺のボトルネックを特定し、10分伴走スプリントを開始。'],
        de: ['ADHS Fokus-Reibungs-Check', 'Erkenne Startblockaden & starte den 10-Min Body-Doubling-Sprint.'],
        fr: ['Audit Friction Focus TDAH', 'Ciblez la paralysie d’amorçage et lancez un sprint de 10 minutes.'],
        es: ['Auditoría Fricción Foco TDAH', 'Detecta parálisis inicial y lanza sprint de 10 min en compañía.'],
        pt: ['Auditoria Fricção Foco TDAH', 'Identifique paralisia inicial e inicie sprint guiado de 10 min.']
      },
      {
        url: '/portal/tools/procrastination-root-decoder.html', icon: '🚀',
        en: ['Procrastination 5-Min Sprint', 'Decode the emotional block & start a 5-min timer.'],
        ko: ['미루기 디코더 & 5분 스프린트', '감정 마찰 원인을 풀고 5분 착수 타이머 시작.'],
        zh: ['拖延根源解码与 5 分钟冲刺', '看清情绪卡点并立即启动 5 分钟起步倒计时。'],
        ja: ['先延ばし解読＆5分スプリント', '感情の引っかかりを解き、5分着手タイマーを回します。'],
        de: ['Prokrastinations-5-Min-Sprint', 'Entschlüssle emotionale Blockaden & starte den 5-Min-Timer.'],
        fr: ['Sprint 5 Min Procrastination', 'Décodez le blocage émotionnel et démarrez le chrono 5 minutes.'],
        es: ['Sprint 5 Min Procrastinación', 'Descifra el bloqueo emocional y empieza un reloj de 5 min.'],
        pt: ['Sprint 5 Min Procrastinação', 'Decodifique o bloqueio emocional e inicie um timer de 5 min.']
      }
    ],
    sleepless: [
      {
        url: '/portal/tools/doomscrolling-circuit-breaker.html', icon: '📵',
        en: ['Doomscrolling Circuit Breaker', 'Calculate waking days reclaimed & stack 4 bedtime friction locks.'],
        ko: ['둠스크롤링·야간 폰 차단기', '연간 회수 일수를 계산하고 4가지 물리 마찰 잠금을 설정하세요.'],
        zh: ['无止境刷屏断路器', '计算每年可夺回的清醒天数，并叠加 4 道睡前物理锁。'],
        ja: ['ドゥームスクロール遮断器', '年間で取り戻せる日数を計算し、就寝前の4つの摩擦ロックを設定。'],
        de: ['Doomscrolling-Schutzschalter', 'Berechne gewonnene Tage & aktiviere 4 Schlafenszeit-Reibungssperren.'],
        fr: ['Coupe-Circuit Doomscrolling', 'Calculez les jours récupérés et posez 4 freins avant le coucher.'],
        es: ['Cortacircuitos Doomscrolling', 'Calcula días recuperados y fija 4 frenos antes de dormir.'],
        pt: ['Cortador de Doomscrolling', 'Calcule dias livres recuperados e crie 4 travas noturnas.']
      },
      {
        url: '/portal/tools/sleep-chronotype-reset.html', icon: '🌙',
        en: ['Sleep Cycle & Circadian Reset', 'Calculate 90-min bedtimes & caffeine cutoff.'],
        ko: ['수면 사이클 리셋 계산기', '90분 최적 취침 시각과 카페인 마감을 계산하세요.'],
        zh: ['睡眠周期与昼夜节律重置', '测算 90 分钟黄金入睡点与咖啡因截止时间。'],
        ja: ['睡眠サイクル＆体内時計リセット', '90分周期の最適な就寝時刻とカフェイン締切を計算します。'],
        de: ['Schlafzyklus- & Chronotyp-Reset', 'Berechne 90-Minuten-Schlafzeiten & Koffein-Stoppzeit.'],
        fr: ['Reset Cycles & Chronotype', 'Calculez vos fenêtres de 90 min et l’heure limite de caféine.'],
        es: ['Ciclos de Sueño y Cronotipo', 'Calcula ventanas de 90 min y hora límite de cafeína.'],
        pt: ['Ciclos de Sono e Cronotipo', 'Calcule janelas de 90 min e limite horário de cafeína.']
      },
      {
        url: '/portal/tools/somatic-tension-body-map.html', icon: '🧘',
        en: ['60s Bedtime PMR Release', 'Drop physical jaw & shoulder tension before sleep.'],
        ko: ['취침 전 60초 PMR 근육이완', '몸에 남은 긴장을 풀고 편안한 수면 준비를 돕습니다.'],
        zh: ['睡前 60 秒身体 PMR 放松', '在入睡前先融化下颌与双肩紧绷。'],
        ja: ['就寝前60秒 PMR 筋弛緩', '寝る前に顎や肩のこわばりをストンと緩めます。'],
        de: ['60s PMR-Körperentspannung', 'Löse vor dem Schlafen gezielt Kiefer- & Schulterspannung.'],
        fr: ['Détente Corporelle PMR 60s', 'Relâchez mâchoire et épaules juste avant de dormir.'],
        es: ['Relajación Muscular PMR 60s', 'Suelta tensión física de mandíbula y hombros antes de dormir.'],
        pt: ['Relaxamento PMR 60s Noite', 'Solte tensão de maxilar e ombros antes de dormir.']
      }
    ],
    relationship: [
      {
        url: '/portal/tools/gaslighting-reality-check.html', icon: '🔎',
        en: ['Gaslighting Reality-Check', 'Spot 8 distortion patterns locally & generate Grey-Rock scripts.'],
        ko: ['가스라이팅 현실 점검 로그', '8가지 현실 왜곡 패턴을 점검하고 차분한 그레이락 문장을 만드세요.'],
        zh: ['煤气灯效应现实核查', '在本地排查 8 种扭曲模式并生成冷静灰岩回应话术。'],
        ja: ['ガスライティング現実確認ログ', '8つの現実歪曲パターンを確認し穏やかなグレーロック返答を作成。'],
        de: ['Gaslighting-Realitätscheck', 'Erkenne 8 Verzerrungsmuster lokal & generiere Grey-Rock-Sätze.'],
        fr: ['Bilan Réalité Gaslighting', 'Repérez 8 schémas de distorsion en local avec réponses Grey-Rock.'],
        es: ['Test Realidad Gaslighting', 'Identifica 8 señales de distorsión en local + respuestas Grey-Rock.'],
        pt: ['Check Realidade Gaslighting', 'Note 8 padrões de distorção localmente + respostas Grey-Rock.']
      },
      {
        url: '/portal/tools/codependency-reset-audit.html', icon: '🧩',
        en: ['Codependency Reset Audit', 'Rate 6 rescuing habits & practice Detach-With-Love boundaries.'],
        ko: ['공동의존·상호독립 리셋 감사', '과잉배려 습관을 점검하고 건강한 거리 두기 문장을 받으세요.'],
        zh: ['共依存习惯重置审计', '评估 6 项过度拯救倾向并练习充满善意的抽离边界。'],
        ja: ['共依存リセットセルフ監査', '6つの抱え込み習慣を点検し健やかな距離感フレーズを取得。'],
        de: ['Co-Abhängigkeits-Reset-Check', 'Bewerte 6 Retter-Gewohnheiten & übe liebevolle Abgrenzung.'],
        fr: ['Audit Reset Codépendance', 'Évaluez 6 réflexes de sauveur et posez des limites bienveillantes.'],
        es: ['Auditoría Reset Codependencia', 'Evalúa 6 hábitos de rescate y practica límites sanos.'],
        pt: ['Auditoria Reset Codependência', 'Avalie 6 hábitos de resgate e treine limites saudáveis.']
      },
      {
        url: '/portal/tools/inner-child-need-decoder.html', icon: '💛',
        en: ['Inner Child Need Decoder', 'Uncover unmet emotional needs & build a reparenting anchor.'],
        ko: ['내면아이 핵심 욕구 디코더', '숨은 핵심 감정 욕구를 해독하고 따뜻한 리페어런팅 문장을 만드세요.'],
        zh: ['内在小孩核心需求解码', '识别未被满足的情感需求并生成自我再养育安抚锚点。'],
        ja: ['インナーチャイルドニーズ解読', '満たされなかった核の欲求を見つけセルフ再養育アンカーを作成。'],
        de: ['Innere-Kind-Bedürfnis-Decoder', 'Entdecke ungestillte emotionale Bedürfnisse & erstelle einen Anker.'],
        fr: ['Décodeur Besoins Enfant Intérieur', 'Révélez vos besoins affectifs et créez une ancre de reparentage.'],
        es: ['Decodificador Niño Interior', 'Descubre necesidades afectivas y crea un ancla de calma.'],
        pt: ['Decodificador Criança Interior', 'Revele necessidades afetivas e crie uma âncora de cuidado.']
      }
    ]
  };

  var T = {
    en: {
      title: 'Daily 60-Second Mind Check-In & Wellness Router | DopaBrain',
      metaDesc: 'Free 12-language 60-second daily mental check-in with local 7-day streak tracking and personalized interactive wellness tool prescriptions.',
      skip: 'Skip to Daily Check-In', back: '← Tools Catalog', langLabel: 'Language:',
      kicker: 'DAILY 60-SECOND MIND PULSE', heroTitle: 'Daily Mind Check-In & Tool Router',
      heroLead: 'Check your energy, somatic tension, and mental clarity in 60 seconds. Track your private local streak and get matched to the exact 3 DopaBrain tools you need right now.',
      chip1: '3-Axis Daily Pulse', chip2: 'Local 7-Day Streak', chip3: '100% Private (Local)',
      step1Badge: 'STEP 1 • 3-AXIS PULSE CHECK', step1Title: 'How does your nervous system feel right now?', step1Sub: 'Slide each bar honestly from 1 (low) to 10 (high). Everything stays strictly on your device.',
      energyLabel: '⚡ Mental & Physical Energy', tensionLabel: '🔥 Somatic Stress & Tension', fogLabel: '🌫️ Brain Fog & Open Loops',
      step2Badge: 'STEP 2 • PRIMARY FRICTION TODAY', logBtn: 'Save Today’s Check-In & Route Tools', resetBtn: 'Reset',
      resultBadge: 'TODAY’S PERSONALIZED TOOLKIT', meterReadiness: 'Readiness Index', meterRecovery: 'Recovery Priority',
      rxTitle: 'Your 3-Step Matched DopaBrain Prescription',
      storyBtn: 'Save 1080×1920 Story Card (PNG)', copyBtn: 'Copy Check-In', shareBtn: 'Share Tool',
      copied: 'Daily check-in copied!', cardSaved: '1080×1920 Story Card downloaded!',
      streakSuffix: '-Day Local Check-In Streak', streakSub: 'Saved privately in this browser (last 7 check-ins shown)',
      vHigh: 'High Readiness & Clear Bandwidth', vMid: 'Moderate Load — Targeted Reset Recommended', vLow: 'Recovery-First Mode — Lighten Load Today',
      metricsTpl: 'Energy {e}/10 • Tension {t}/10 • Mental Fog {f}/10',
      frictions: {
        overthinking: ['💭 Racing Thoughts / Rumination', 'Looping worries or mental replays.'],
        burnout: ['🔥 Exhaustion / Sensory Drain', 'Feeling depleted or overstimulated.'],
        social_hurt: ['🫧 Criticism / Self-Doubt', 'Stung by feedback or feeling like a fraud.'],
        task_freeze: ['🚀 Procrastination / Task Freeze', 'Stuck starting an important task.'],
        sleepless: ['🌙 Sleep Debt / Late Scrolling', 'Tired body, wired mind at night.'],
        relationship: ['🤝 Relationship Tension', 'Triggered by silence, conflict, or boundaries.']
      },
      stickyTitle: 'Need a deeper stress breakdown?', stickySub: 'Run our full 5-category PSS-10 Stress Check in 2 minutes', stickyBtn: 'Stress Check →',
      refTitle: 'Scientific & Clinical References',
      discTitle: 'Editorial Self-Reflection Disclaimer:',
      discText: 'This daily check-in is an educational self-regulation and routing guide, not medical or psychiatric care.',
      privacy: 'Privacy Policy', terms: 'Terms'
    },
    ko: {
      title: '하루 60초 마음 체크인 & 맞춤 웰니스 라우터 | DopaBrain',
      metaDesc: '무료 12개국어 60초 일일 마음 체크인, 로컬 7일 연속 스트릭, 현재 상태에 딱 맞는 3가지 웰니스 도구 자동 처방.',
      skip: '일일 체크인으로 이동', back: '← 도구 카탈로그', langLabel: '언어:',
      kicker: '하루 60초 마음 상태 펄스', heroTitle: '데일리 마인드 체크인 & 도구 라우터',
      heroLead: '에너지·긴장도·브레인포그 3가지 지표로 60초 만에 오늘의 컨디션을 기록하고, 지금 당장 필요한 DopaBrain 인터랙티브 도구 3가지를 처방받으세요.',
      chip1: '3축 컨디션 펄스', chip2: '로컬 7일 연속 기록', chip3: '100% 로컬 비공개',
      step1Badge: '1단계 • 3축 신경계 펄스 점검', step1Title: '지금 내 몸과 마음의 상태는 어떤가요?', step1Sub: '1(낮음)부터 10(높음)까지 솔직하게 맞춰보세요. 기록은 오직 내 기기에만 저장됩니다.',
      energyLabel: '⚡ 신체·정신 에너지', tensionLabel: '🔥 스트레스·신체 긴장', fogLabel: '🌫️ 브레인포그·열린 할 일',
      step2Badge: '2단계 • 오늘 가장 큰 마찰 선택', logBtn: '오늘 체크인 저장 & 맞춤 도구 처방', resetBtn: '초기화',
      resultBadge: '오늘의 맞춤 웰니스 툴킷', meterReadiness: '컨디션 준비도', meterRecovery: '회복 우선순위',
      rxTitle: '지금 상태에 맞춘 3단계 추천 도구',
      storyBtn: '1080×1920 스토리 카드 저장 (PNG)', copyBtn: '체크인 요약 복사', shareBtn: '도구 공유',
      copied: '일일 체크인 요약이 복사되었습니다!', cardSaved: '1080×1920 스토리 카드가 저장되었습니다!',
      streakSuffix: '일 연속 로컬 체크인', streakSub: '브라우저 로컬에 비공개 저장됨 (최근 7회 표시)',
      vHigh: '높은 준비도 & 맑은 집중 상태', vMid: '보통 부하 — 맞춤형 짧은 리셋 권장', vLow: '회복 우선 모드 — 오늘은 부하를 줄이세요',
      metricsTpl: '에너지 {e}/10 • 신체 긴장 {t}/10 • 브레인포그 {f}/10',
      frictions: {
        overthinking: ['💭 생각 폭주 / 반추', '걱정이나 대화가 머릿속에서 반복됨.'],
        burnout: ['🔥 탈진 / 감각 소진', '에너지가 바닥나거나 자극에 지침.'],
        social_hurt: ['🫧 비판 민감 / 자기 의심', '피드백에 위축되거나 자신감이 흔들림.'],
        task_freeze: ['🚀 미루기 / 착수 마비', '중요한 일 앞에서 손이 안 떨어짐.'],
        sleepless: ['🌙 수면 부족 / 야간 스크롤', '몸은 피곤한데 밤에 잠이 안 옴.'],
        relationship: ['🤝 관계 긴장 / 경계 고민', '연락 지연·갈등·거절로 마음이 흔들림.']
      },
      stickyTitle: '더 깊은 스트레스 정밀 분석이 필요하신가요?', stickySub: '2분 만에 5개 영역 PSS-10 스트레스 체크 완료', stickyBtn: '스트레스 체크 →',
      refTitle: '과학적·임상 참고문헌',
      discTitle: '편집 및 자기성찰 안내:',
      discText: '본 일일 체크인은 교육용 자기조절 및 도구 안내 가이드이며 전문 의료·정신과 진료가 아닙니다.',
      privacy: '개인정보처리방침', terms: '이용약관'
    },
    zh: {
      title: '每日 60 秒心理打卡与个性化工具匹配 | DopaBrain',
      metaDesc: '免费12语言每日 60 秒心理状态打卡，在本地追踪 7 天连续记录，并为你匹配此刻最需要的 3 款交互式心理与减压工具。',
      skip: '跳至每日打卡', back: '← 工具目录', langLabel: '语言：',
      kicker: '每日 60 秒心理状态脉搏', heroTitle: '每日 60 秒心理打卡与工具匹配',
      heroLead: '60 秒评估精力、躯体紧绷与脑雾程度。在本地私密记录连续打卡天数，并精准匹配当下最适合你的 3 款 DopaBrain 工具。',
      chip1: '3维状态脉搏', chip2: '本地 7 天打卡记录', chip3: '100% 本地隐私',
      step1Badge: '第 1 步 • 3维神经系统状态检查', step1Title: '此刻你的身心神经系统感觉如何？', step1Sub: '在 1（低）到 10（高）之间坦诚滑动，所有数据仅留在你本机浏览器中。',
      energyLabel: '⚡ 身心精力电量', tensionLabel: '🔥 压力与躯体紧绷', fogLabel: '🌫️ 脑雾与未完成杂念',
      step2Badge: '第 2 步 • 选择今日最大卡点', logBtn: '保存今日打卡并匹配工具', resetBtn: '重置',
      resultBadge: '今日专属心理调节工具包', meterReadiness: '状态就绪度', meterRecovery: '优先恢复度',
      rxTitle: '为你匹配的 3 步 DopaBrain 调节处方',
      storyBtn: '保存 1080×1920 状态卡片 (PNG)', copyBtn: '复制打卡摘要', shareBtn: '分享工具',
      copied: '已复制每日状态打卡！', cardSaved: '已下载 1080×1920 状态卡片！',
      streakSuffix: '天本地连续打卡', streakSub: '仅私密保存在当前浏览器（显示最近 7 次记录）',
      vHigh: '高准备度与清晰精力带宽', vMid: '中等负荷 — 建议做一次定向短重置', vLow: '优先恢复模式 — 今天请主动减负',
      metricsTpl: '精力 {e}/10 • 紧绷 {t}/10 • 脑雾 {f}/10',
      frictions: {
        overthinking: ['💭 念头狂飙 / 反复反刍', '担忧或旧对话在脑中停不下来。'],
        burnout: ['🔥 耗竭 / 感官过载', '感到被掏空或被信息过度刺激。'],
        social_hurt: ['🫧 批评刺痛 / 自我怀疑', '被反馈刺伤或怀疑自己不够好。'],
        task_freeze: ['🚀 拖延 / 启动冻结', '面对重要事情迟迟无法迈出第一步。'],
        sleepless: ['🌙 睡眠负债 / 深夜刷屏', '身体疲惫但夜里大脑却异常清醒。'],
        relationship: ['🤝 关系紧张 / 边界拉扯', '因冷处理、冲突或边界模糊而触发不安。']
      },
      stickyTitle: '需要更深入的压力维度拆解？', stickySub: '2分钟完成 5 大类 PSS-10 综合压力评估', stickyBtn: '压力评估 →',
      refTitle: '科学与临床参考资料',
      discTitle: '编辑与自我反思声明：',
      discText: '本每日打卡为教育性自我调节与工具匹配助手，不提供医学或精神科诊疗服务。',
      privacy: '隐私政策', terms: '使用条款'
    },
    ja: {
      title: '毎日60秒マインドチェックイン＆ツール処方 | DopaBrain',
      metaDesc: '無料12言語の毎日60秒マインドチェックイン。ローカル7日間の連続記録と、今の状態にぴったり合う3つのセルフケアツールを提案します。',
      skip: 'チェックインへ移動', back: '← ツール一覧', langLabel: '言語:',
      kicker: '毎日60秒マインドパルス', heroTitle: '毎日60秒マインドチェックイン＆処方',
      heroLead: 'エネルギー・体の緊張・頭のもやの3軸を60秒でチェック。端末内だけの7日連続記録と、今すぐ必要なDopaBrainツール3選を受け取れます。',
      chip1: '3軸デイリーパルス', chip2: 'ローカル7日連続記録', chip3: '100% ローカル保護',
      step1Badge: 'ステップ 1 • 3軸神経系パルスチェック', step1Title: '今の心と体の神経系はどんな状態ですか？', step1Sub: '1（低い）〜10（高い）で素直に調整してください。記録は端末外へ出ません。',
      energyLabel: '⚡ 心と体のエネルギー', tensionLabel: '🔥 ストレス・身体的緊張', fogLabel: '🌫️ ブレインフォグ・頭の中の雑念',
      step2Badge: 'ステップ 2 • 今日いちばん大きい引っかかり', logBtn: '今日のチェックインを保存＆ツール処方', resetBtn: 'リセット',
      resultBadge: '今日のパーソナライズ・ツールキット', meterReadiness: 'コンディション準備度', meterRecovery: '回復優先度',
      rxTitle: 'あなたに合わせた3ステップ処方ツール',
      storyBtn: '1080×1920 ストーリーカード保存 (PNG)', copyBtn: 'チェックインをコピー', shareBtn: 'ツールを共有',
      copied: 'チェックイン要約をコピーしました！', cardSaved: '1080×1920 カードを保存しました！',
      streakSuffix: '日間のローカル連続記録', streakSub: 'ブラウザ内のみに非公開保存（直近7回を表示）',
      vHigh: '高い準備度＆クリアな集中余力', vMid: '中程度の負荷 — 短時間のリセット推奨', vLow: '回復優先モード — 今日は負荷を軽くしましょう',
      metricsTpl: 'エネルギー {e}/10 • 緊張 {t}/10 • ブレインフォグ {f}/10',
      frictions: {
        overthinking: ['💭 思考暴走 / 反芻ループ', '心配事や会話が頭の中で何度も再生される。'],
        burnout: ['🔥 消耗 / 感覚オーバーロード', '電池切れや刺激過多でぐったりしている。'],
        social_hurt: ['🫧 批判への過敏さ / 自己疑念', '指摘に傷ついたり自信が揺らいだりする。'],
        task_freeze: ['🚀 先延ばし / 着手フリーズ', '大事な用事の前で手が止まってしまう。'],
        sleepless: ['🌙 睡眠負債 / 深夜スマホ', '体は疲れているのに夜になると頭が冴える。'],
        relationship: ['🤝 対人緊張 / 境界線の迷い', '沈黙や衝突、境界線の揺れに反応している。']
      },
      stickyTitle: 'さらに詳しいストレス分析が必要ですか？', stickySub: '2分で終わる5領域PSS-10ストレスチェックへ', stickyBtn: 'ストレス診断 →',
      refTitle: '科学的・臨床リファレンス',
      discTitle: '編集・自己省察に関する免責事項：',
      discText: '本チェックインは自己調整のための教育サポートであり、医療・精神科治療に代わるものではありません。',
      privacy: 'プライバシーポリシー', terms: '利用規約'
    },
    de: {
      title: 'Täglicher 60-Sekunden-Mind-Check-In & Tool-Router | DopaBrain',
      metaDesc: 'Kostenloser 12-sprachiger 60-Sekunden-Check-In mit lokalem 7-Tage-Verlauf und passenden Wellness-Tools für deinen aktuellen Zustand.',
      skip: 'Zum Check-In springen', back: '← Tool-Katalog', langLabel: 'Sprache:',
      kicker: 'TÄGLICHER 60-SEKUNDEN-PULS', heroTitle: 'Täglicher 60-Sekunden-Mind-Check-In',
      heroLead: 'Prüfe Energie, körperliche Anspannung und mentale Klarheit in 60 Sekunden. Verfolge deinen privaten Streak lokal und erhalte genau die 3 DopaBrain-Tools, die jetzt helfen.',
      chip1: '3-Achsen-Tagespuls', chip2: 'Lokaler 7-Tage-Streak', chip3: '100 % lokal & privat',
      step1Badge: 'SCHRITT 1 • 3-ACHSEN-PULSCHECK', step1Title: 'Wie fühlt sich dein Nervensystem gerade an?', step1Sub: 'Schiebe jeden Regler ehrlich von 1 (niedrig) bis 10 (hoch). Alles bleibt streng auf deinem Gerät.',
      energyLabel: '⚡ Mentale & körperliche Energie', tensionLabel: '🔥 Somatischer Stress & Anspannung', fogLabel: '🌫️ Brain Fog & offene Schleifen',
      step2Badge: 'SCHRITT 2 • HAUPTREIBUNG HEUTE', logBtn: 'Check-In speichern & Tools anzeigen', resetBtn: 'Zurücksetzen',
      resultBadge: 'DEIN HEUTIGES TOOLKIT', meterReadiness: 'Bereitschafts-Index', meterRecovery: 'Erholungs-Priorität',
      rxTitle: 'Deine 3 passenden DopaBrain-Tools',
      storyBtn: '1080×1920 Story-Karte speichern (PNG)', copyBtn: 'Check-In kopieren', shareBtn: 'Tool teilen',
      copied: 'Check-In kopiert!', cardSaved: '1080×1920 Story-Karte heruntergeladen!',
      streakSuffix: '-Tage lokaler Check-In-Streak', streakSub: 'Privat in diesem Browser gespeichert (letzte 7 Einträge)',
      vHigh: 'Hohe Bereitschaft & klare Kapazität', vMid: 'Mittlere Last — gezielter Mini-Reset empfohlen', vLow: 'Erholungs-Modus zuerst — Last heute senken',
      metricsTpl: 'Energie {e}/10 • Anspannung {t}/10 • Brain Fog {f}/10',
      frictions: {
        overthinking: ['💭 Gedankenrasen / Grübeln', 'Endlose Sorgen- oder Gesprächswiederholungen.'],
        burnout: ['🔥 Erschöpfung / Reizüberflutung', 'Ausgelaugt oder sensorisch überladen.'],
        social_hurt: ['🫧 Kritik-Sensibilität / Selbstzweifel', 'Getroffen von Feedback oder Impostor-Gefühl.'],
        task_freeze: ['🚀 Prokrastination / Startblockade', 'Blockiert beim Anfangen einer wichtigen Aufgabe.'],
        sleepless: ['🌙 Schlafschuld / Spätes Scrollen', 'Müder Körper, überdrehter Kopf in der Nacht.'],
        relationship: ['🤝 Beziehungsspannung / Grenzen', 'Getriggert durch Funkstille, Konflikt oder Grenzen.']
      },
      stickyTitle: 'Tiefere Stress-Aufschlüsselung gewünscht?', stickySub: 'Starte den vollständigen PSS-10 Stress-Check in 2 Minuten', stickyBtn: 'Stress-Check →',
      refTitle: 'Wissenschaftliche & klinische Referenzen',
      discTitle: 'Hinweis zur Selbstreflexion:',
      discText: 'Dieser tägliche Check-In ist eine pädagogische Selbsthilfe-Orientierung und ersetzt keine medizinische oder psychiatrische Versorgung.',
      privacy: 'Datenschutz', terms: 'Nutzungsbedingungen'
    },
    fr: {
      title: 'Bilan Mental Quotidien en 60s & Routeur d’Outils | DopaBrain',
      metaDesc: 'Check-in mental gratuit en 12 langues (60s) avec suivi local sur 7 jours et sélection personnalisée des 3 outils adaptés à votre état actuel.',
      skip: 'Aller au bilan quotidien', back: '← Catalogue d’outils', langLabel: 'Langue :',
      kicker: 'POULS MENTAL QUOTIDIEN 60S', heroTitle: 'Bilan Mental Quotidien en 60 Secondes',
      heroLead: 'Évaluez votre énergie, votre tension corporelle et votre clarté mentale en 60 secondes. Suivez votre série locale privée et recevez exactement les 3 outils adaptés à cet instant.',
      chip1: 'Pouls sur 3 axes', chip2: 'Série locale 7 jours', chip3: '100 % privé (local)',
      step1Badge: 'ÉTAPE 1 • BILAN RAPIDE SUR 3 AXES', step1Title: 'Comment se sent votre système nerveux en ce moment ?', step1Sub: 'Réglez chaque barre honnêtement de 1 (faible) à 10 (élevé). Tout reste strictement sur cet appareil.',
      energyLabel: '⚡ Énergie mentale & physique', tensionLabel: '🔥 Stress & tension somatique', fogLabel: '🌫️ Brouillard mental & boucles ouvertes',
      step2Badge: 'ÉTAPE 2 • FRICTION PRINCIPALE DU JOUR', logBtn: 'Enregistrer le Bilan & Outils', resetBtn: 'Réinitialiser',
      resultBadge: 'VOTRE BOÎTE À OUTILS DU JOUR', meterReadiness: 'Indice de disponibilité', meterRecovery: 'Priorité récupération',
      rxTitle: 'Votre prescription ciblée en 3 étapes',
      storyBtn: 'Enregistrer carte Story 1080×1920 (PNG)', copyBtn: 'Copier le bilan', shareBtn: 'Partager l’outil',
      copied: 'Bilan quotidien copié !', cardSaved: 'Carte Story 1080×1920 téléchargée !',
      streakSuffix: ' jours de suivi local d’affilée', streakSub: 'Enregistré en privé dans ce navigateur (7 derniers bilans)',
      vHigh: 'Haute disponibilité & esprit clair', vMid: 'Charge modérée — mini-reset ciblé conseillé', vLow: 'Priorité récupération — allégez la charge aujourd’hui',
      metricsTpl: 'Énergie {e}/10 • Tension {t}/10 • Brouillard {f}/10',
      frictions: {
        overthinking: ['💭 Pensées qui s’emballent / Rumination', 'Soucis ou dialogues en boucle dans la tête.'],
        burnout: ['🔥 Épuisement / Surcharge sensorielle', 'Sensation de vide ou de trop-plein de stimuli.'],
        social_hurt: ['🫧 Sensibilité aux critiques / Doute', 'Touché(e) par un retour ou sentiment d’illégitimité.'],
        task_freeze: ['🚀 Procrastination / Gel d’action', 'Bloqué(e) au moment de démarrer une tâche clé.'],
        sleepless: ['🌙 Dette de sommeil / Écran tardif', 'Corps fatigué mais cerveau survolté le soir.'],
        relationship: ['🤝 Tension relationnelle / Limites', 'Réactivé(e) par un silence, un conflit ou une limite.']
      },
      stickyTitle: 'Besoin d’analyser votre stress plus en détail ?', stickySub: 'Faites notre bilan complet PSS-10 en 5 catégories (2 min)', stickyBtn: 'Bilan Stress →',
      refTitle: 'Références scientifiques & cliniques',
      discTitle: 'Avertissement éditorial d’autoréflexion :',
      discText: 'Ce bilan quotidien est un outil pédagogique d’autorégulation et d’orientation, non un soin médical ou psychiatrique.',
      privacy: 'Confidentialité', terms: 'Conditions'
    },
    es: {
      title: 'Check-In Mental Diario de 60 Segundos y Rutas | DopaBrain',
      metaDesc: 'Check-in mental diario gratuito en 12 idiomas en 60 segundos con racha local de 7 días y 3 herramientas personalizadas de bienestar.',
      skip: 'Ir al check-in diario',
      back: '← Catálogo de herramientas',
      langLabel: 'Idioma:',
      kicker: 'PULSO MENTAL DIARIO DE 60 SEGUNDOS',
      heroTitle: 'Check-In Mental Diario de 60 Segundos',
      heroLead: 'Evalúa tu energía, tensión física y claridad mental en 60 segundos. Lleva tu racha local privada y recibe las 3 herramientas exactas de DopaBrain que necesitas hoy.',
      chip1: 'Pulso Diario en 3 Ejes',
      chip2: 'Racha Local 7 Días',
      chip3: '100% Privado (Local)',
      step1Badge: 'PASO 1 • PULSO DIARIO EN 3 EJES',
      step1Title: '¿Cómo se siente tu sistema nervioso ahora mismo?',
      step1Sub: 'Desliza cada barra con honestidad de 1 (bajo) a 10 (alto). Todo queda estrictamente en tu dispositivo.',
      energyLabel: '⚡ Energía Física y Mental',
      tensionLabel: '🔥 Estrés y Tensión Somática',
      fogLabel: '🌫️ Niebla Mental y Frentes Abiertos',
      step2Badge: 'PASO 2 • FRICCIÓN PRINCIPAL HOY',
      logBtn: 'Guardar Check-In y Ver Herramientas',
      resetBtn: 'Reiniciar',
      resultBadge: 'TU KIT PERSONALIZADO DE HOY',
      meterReadiness: 'Índice de Preparación',
      meterRecovery: 'Prioridad de Recuperación',
      rxTitle: 'Tu Receta DopaBrain de 3 Pasos',
      storyBtn: 'Guardar Tarjeta 1080×1920 (PNG)',
      copyBtn: 'Copiar Check-In',
      shareBtn: 'Compartir Herramienta',
      copied: '¡Check-in diario copiado!',
      cardSaved: '¡Tarjeta 1080×1920 descargada!',
      streakSuffix: ' Días de Racha Local',
      streakSub: 'Guardado en privado en este navegador (últimos 7 registros)',
      vHigh: 'Alta Disponibilidad y Claridad Mental',
      vMid: 'Carga Moderada — Reinicio Específico Recomendado',
      vLow: 'Modo Prioridad Recuperación — Aligera la Carga Hoy',
      metricsTpl: 'Energía {e}/10 • Tensión {t}/10 • Niebla Mental {f}/10',
      frictions: {
        overthinking: ['💭 Mente Acelerada / Rumiación', 'Bucles de preocupación o repeticiones mentales.'],
        burnout: ['🔥 Agotamiento / Sobrecarga Sensorial', 'Sentirse drenado o sobreestimulado.'],
        social_hurt: ['🫧 Crítica / Autoduda', 'Afectado por un comentario o sensación de fraude.'],
        task_freeze: ['🚀 Procrastinación / Parálisis', 'Bloqueado al intentar empezar una tarea clave.'],
        sleepless: ['🌙 Déficit de Sueño / Scroll Nocturno', 'Cuerpo cansado y mente hiperactiva de noche.'],
        relationship: ['🤝 Tensión Relacional', 'Activado por silencios, conflictos o límites.']
      },
      stickyTitle: '¿Necesitas un desglose más profundo del estrés?',
      stickySub: 'Haz el Test de Estrés PSS-10 de 5 áreas en 2 minutos',
      stickyBtn: 'Test de Estrés →',
      refTitle: 'Referencias Científicas y Clínicas',
      discTitle: 'Aviso Editorial de Autorreflexión:',
      discText: 'Este check-in diario es una guía educativa de autorregulación, no atención médica ni psiquiátrica.',
      privacy: 'Privacidad',
      terms: 'Términos'
    },
    pt: {
      title: 'Check-In Mental Diário de 60 Segundos e Rotas | DopaBrain',
      metaDesc: 'Check-in mental diário gratuito em 12 idiomas de 60 segundos com sequência local de 7 dias e 3 ferramentas personalizadas de bem-estar.',
      skip: 'Ir para o check-in diário',
      back: '← Catálogo de Ferramentas',
      langLabel: 'Idioma:',
      kicker: 'PULSO MENTAL DIÁRIO DE 60 SEGUNDOS',
      heroTitle: 'Check-In Mental Diário de 60 Segundos',
      heroLead: 'Avalie sua energia, tensão corporal e clareza mental em 60 segundos. Acompanhe sua sequência privada local e receba as 3 ferramentas exatas da DopaBrain para hoje.',
      chip1: 'Pulso Diário em 3 Eixos',
      chip2: 'Sequência Local 7 Dias',
      chip3: '100% Privado (Local)',
      step1Badge: 'PASSO 1 • CHECK DO PULSO EM 3 EIXOS',
      step1Title: 'Como está seu sistema nervoso agora?',
      step1Sub: 'Ajuste cada barra com sinceridade de 1 (baixo) a 10 (alto). Tudo fica salvo apenas no seu aparelho.',
      energyLabel: '⚡ Energia Física e Mental',
      tensionLabel: '🔥 Estresse e Tensão Somática',
      fogLabel: '🌫️ Névoa Mental e Pendências',
      step2Badge: 'PASSO 2 • PRINCIPAL ATRITO HOJE',
      logBtn: 'Salvar Check-In e Ver Ferramentas',
      resetBtn: 'Redefinir',
      resultBadge: 'SEU KIT PERSONALIZADO DE HOJE',
      meterReadiness: 'Índice de Prontidão',
      meterRecovery: 'Prioridade de Recuperação',
      rxTitle: 'Sua Prescrição DopaBrain em 3 Passos',
      storyBtn: 'Salvar Cartão 1080×1920 (PNG)',
      copyBtn: 'Copiar Check-In',
      shareBtn: 'Compartilhar Ferramenta',
      copied: 'Check-in diário copiado!',
      cardSaved: 'Cartão 1080×1920 baixado!',
      streakSuffix: ' Dias de Check-In Local',
      streakSub: 'Salvo com privacidade neste navegador (últimos 7 registros)',
      vHigh: 'Alta Prontidão e Clareza Mental',
      vMid: 'Carga Moderada — Reset Direcionado Recomendado',
      vLow: 'Modo Prioridade Recuperação — Alivie a Carga Hoje',
      metricsTpl: 'Energia {e}/10 • Tensão {t}/10 • Névoa Mental {f}/10',
      frictions: {
        overthinking: ['💭 Mente Acelerada / Ruminação', 'Preocupações em loop ou repetições mentais.'],
        burnout: ['🔥 Exaustão / Sobrecarga Sensorial', 'Sentindo-se esgotado ou hiperestimulado.'],
        social_hurt: ['🫧 Crítica / Autodúvida', 'Abalado por feedbacks ou sensação de fraude.'],
        task_freeze: ['🚀 Procrastinação / Travamento', 'Preso na hora de iniciar uma tarefa importante.'],
        sleepless: ['🌙 Dívida de Sono / Telas à Noite', 'Corpo cansado e mente ligada antes de dormir.'],
        relationship: ['🤝 Tensão em Relacionamentos', 'Ativado por silêncio, conflito ou limites.']
      },
      stickyTitle: 'Precisa analisar seu estresse mais a fundo?',
      stickySub: 'Faça o Teste de Estresse PSS-10 em 5 categorias em 2 min',
      stickyBtn: 'Teste de Estresse →',
      refTitle: 'Referências Científicas e Clínicas',
      discTitle: 'Aviso Editorial de Autorreflexão:',
      discText: 'Este check-in diário é um guia educativo de autorregulação, não atendimento médico ou psiquiátrico.',
      privacy: 'Privacidade',
      terms: 'Termos'
    }
  };

  ['ru', 'hi', 'id', 'tr'].forEach(function (loc) { if (!T[loc]) T[loc] = Object.assign({}, T.en); });
  T.ru.heroTitle = 'Ежедневный 60-секундный чек-ин состояния'; T.ru.logBtn = 'Сохранить чек-ин и подобрать инструменты'; T.ru.back = '← Каталог инструментов';
  T.hi.heroTitle = 'दैनिक 60-सेकंड माइंड चेक-इन व टूल राउटर'; T.hi.logBtn = 'आज का चेक-इन सेव करें'; T.hi.back = '← टूल कैटलॉग';
  T.id.heroTitle = 'Check-In Pikiran Harian 60 Detik'; T.id.logBtn = 'Simpan Check-In & Lihat Alat'; T.id.back = '← Katalog Alat';
  T.tr.heroTitle = 'Günlük 60 Saniyelik Zihin Kontrolü'; T.tr.logBtn = 'Kontrolü Kaydet & Araçları Gör'; T.tr.back = '← Araç Kataloğu';

  var currentLang = 'en';
  var selectedFriction = 'overthinking';
  var hasLoggedOnce = false;

  function detectLang() {
    try {
      var p = new URLSearchParams(window.location.search).get('lang');
      if (p && SUPPORTED.indexOf(p.toLowerCase()) !== -1) return p.toLowerCase();
    } catch (e) {}
    return 'en';
  }
  function dict(lang) { return T[lang] || T.en; }

  function sendSafeEvent(name) {
    if (typeof window.gtag !== 'function') return;
    try {
      window.gtag('event', name, {
        event_category: 'engagement',
        tool_slug: 'daily-mind-checkin',
        content_locale: currentLang
      });
    } catch (e) {}
  }

  function showToast(msg) {
    var old = document.getElementById('wlToast');
    if (old) old.remove();
    var el = document.createElement('div');
    el.id = 'wlToast';
    el.className = 'wl-toast';
    el.textContent = msg;
    document.body.appendChild(el);
    window.setTimeout(function () { if (el && el.parentNode) el.remove(); }, 2600);
  }

  function todayKey() {
    var now = new Date();
    return now.getFullYear() + '-' + String(now.getMonth() + 1).padStart(2, '0') + '-' + String(now.getDate()).padStart(2, '0');
  }

  function loadHistory() {
    try {
      var raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      var arr = JSON.parse(raw);
      return Array.isArray(arr) ? arr.slice(-7) : [];
    } catch (e) { return []; }
  }

  function saveEntry(readiness) {
    var hist = loadHistory();
    var day = todayKey();
    var idx = hist.findIndex(function (x) { return x && x.day === day; });
    var entry = { day: day, readiness: readiness, friction: selectedFriction };
    if (idx >= 0) hist[idx] = entry;
    else hist.push(entry);
    hist = hist.slice(-7);
    try { window.localStorage.setItem(STORAGE_KEY, JSON.stringify(hist)); } catch (e) {}
    return hist;
  }

  function renderFrictions() {
    var d = dict(currentLang);
    var grid = document.getElementById('frictionGrid');
    if (!grid) return;
    grid.innerHTML = '';
    FRICTION_IDS.forEach(function (id) {
      var info = (d.frictions && d.frictions[id]) || T.en.frictions[id];
      var isOn = selectedFriction === id;
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'toggle-card' + (isOn ? ' is-selected' : '');
      btn.setAttribute('data-friction', id);
      btn.setAttribute('aria-pressed', isOn ? 'true' : 'false');
      var t1 = document.createElement('span'); t1.className = 'toggle-card-title'; t1.textContent = info[0];
      var t2 = document.createElement('span'); t2.className = 'toggle-card-desc'; t2.textContent = info[1];
      btn.appendChild(t1); btn.appendChild(t2);
      btn.addEventListener('click', function () {
        selectedFriction = id;
        renderFrictions();
      });
      grid.appendChild(btn);
    });
  }

  function syncSliders() {
    document.getElementById('energyVal').textContent = document.getElementById('energySlider').value + ' / 10';
    document.getElementById('tensionVal').textContent = document.getElementById('tensionSlider').value + ' / 10';
    document.getElementById('fogVal').textContent = document.getElementById('fogSlider').value + ' / 10';
  }

  function renderCheckin(isUserAction) {
    var d = dict(currentLang);
    var energy = parseInt(document.getElementById('energySlider').value, 10) || 6;
    var tension = parseInt(document.getElementById('tensionSlider').value, 10) || 5;
    var fog = parseInt(document.getElementById('fogSlider').value, 10) || 5;

    var readiness = Math.max(10, Math.min(100, Math.round(((energy + (11 - tension) + (11 - fog)) / 30) * 100)));
    var recovery = Math.max(10, 100 - readiness);

    var hist = isUserAction ? saveEntry(readiness) : loadHistory();
    if (hist.length === 0) hist = [{ day: todayKey(), readiness: readiness, friction: selectedFriction }];

    document.getElementById('verdictTitle').textContent = readiness >= 70 ? d.vHigh : (readiness >= 45 ? d.vMid : d.vLow);
    document.getElementById('verdictDesc').textContent = (d.metricsTpl || T.en.metricsTpl)
      .replace('{e}', String(energy))
      .replace('{t}', String(tension))
      .replace('{f}', String(fog));
    document.getElementById('pctReadiness').textContent = readiness + '%';
    document.getElementById('barReadiness').style.width = readiness + '%';
    document.getElementById('pctRecovery').textContent = recovery + '%';
    document.getElementById('barRecovery').style.width = recovery + '%';

    document.getElementById('streakHeadline').textContent = hist.length + (d.streakSuffix || '-Day Local Check-In Streak');
    document.getElementById('streakSub').textContent = d.streakSub;

    var barsEl = document.getElementById('streakBars');
    barsEl.innerHTML = '';
    hist.forEach(function (item) {
      var bar = document.createElement('div');
      bar.className = 'streak-bar';
      bar.style.height = Math.max(10, Math.round((Number(item.readiness) || 50) * 0.56)) + 'px';
      barsEl.appendChild(bar);
    });

    var rxGrid = document.getElementById('rxGrid');
    rxGrid.innerHTML = '';
    var list = ROUTES[selectedFriction] || ROUTES.overthinking;
    list.forEach(function (item) {
      var copy = item[currentLang] || item.en;
      var a = document.createElement('a');
      a.className = 'bridge-card';
      a.setAttribute('href', item.url + '?lang=' + currentLang + '&source=daily_mind_checkin');
      var st = document.createElement('strong');
      st.textContent = item.icon + ' ' + copy[0];
      var sp = document.createElement('span');
      sp.textContent = copy[1];
      a.appendChild(st);
      a.appendChild(sp);
      rxGrid.appendChild(a);
    });
    var labCard = document.createElement('a');
    labCard.className = 'bridge-card';
    labCard.setAttribute('href', '/portal/tools/wellness-lab.html?lang=' + currentLang + '&source=daily_mind_checkin');
    var LAB_COPY = {
      en: ['🧠 Browse All 225 Mental Wellness Labs →', 'Filter all 225 private CBT, somatic, boundary & focus tools by mood.'],
      ko: ['🧠 전체 225개 멘탈 웰니스 랩 둘러보기 →', '불안·번아웃·경계·집중·수면 맞춤 도구 225종을 한눈에 필터링하세요.'],
      ja: ['🧠 全225種類のメンタルウェルネスラボを見る →', '不安・疲労・境界線・集中・睡眠の225ツールを気分別に絞り込めます。'],
      zh: ['🧠 浏览全部 225 款互动心理健康工具 →', '按焦虑、倦怠、边界、专注与睡眠筛选 40 款本地隐私工具。'],
      es: ['🧠 Explorar las 225 Herramientas de Bienestar →', 'Filtra 225 herramientas privadas de TCC, calma, límites y enfoque.'],
      pt: ['🧠 Explorar todas as 225 Ferramentas de Bem-Estar →', 'Filtre 225 ferramentas privadas de TCC, calma, limites e foco.'],
      de: ['🧠 Alle 225 Mental-Wellness-Labs entdecken →', 'Filtere 225 private CBT-, Somatik-, Grenz- & Fokus-Tools nach Stimmung.'],
      fr: ['🧠 Explorer les 225 Outils Bien-Être Mental →', 'Filtrez 225 outils privés TCC, somatiques, limites et focus selon votre état.'],
      id: ['🧠 Jelajahi Semua 225 Lab Kesehatan Mental →', 'Filter 225 alat privat CBT, somatik, batasan & fokus sesuai kondisimu.'],
      tr: ['🧠 Tüm 225 Zihinsel Sağlık Aracını Keşfet →', '225 gizli BDT, bedensel, sınır ve odak aracını ruh haline göre filtrele.'],
      hi: ['🧠 सभी 225 मेंटल वेलनेस लैब देखें →', 'अपनी स्थिति के अनुसार 225 निजी CBT, सोमैटिक व फोकस टूल चुनें।'],
      ru: ['🧠 Открыть все 225 инструментов лаборатории →', 'Отфильтруйте 225 приватных инструментов КПТ, телесной разгрузки и фокуса.']
    };
    var lc = LAB_COPY[currentLang] || LAB_COPY.en;
    var labSt = document.createElement('strong');
    labSt.textContent = lc[0];
    var labSp = document.createElement('span');
    labSp.textContent = lc[1];
    labCard.appendChild(labSt);
    labCard.appendChild(labSp);
    rxGrid.appendChild(labCard);

    var card = document.getElementById('resultCard');
    card.hidden = false;
    if (isUserAction) {
      card.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      if (!hasLoggedOnce) {
        hasLoggedOnce = true;
        sendSafeEvent('daily_checkin_complete');
      }
    }
  }

  function resetAll() {
    document.getElementById('energySlider').value = '6';
    document.getElementById('tensionSlider').value = '5';
    document.getElementById('fogSlider').value = '5';
    selectedFriction = 'overthinking';
    syncSliders();
    renderFrictions();
    document.getElementById('resultCard').hidden = true;
    sendSafeEvent('daily_checkin_reset');
  }

  function applyLanguage(lang) {
    currentLang = SUPPORTED.indexOf(lang) !== -1 ? lang : 'en';
    document.documentElement.lang = currentLang;
    var d = dict(currentLang);
    document.title = d.title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', d.metaDesc);
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var k = el.getAttribute('data-i18n');
      if (d[k] && typeof d[k] === 'string') {
        if (el.tagName === 'META') el.setAttribute('content', d[k]);
        else el.textContent = d[k];
      }
    });
    document.getElementById('langSelect').value = currentLang;
    document.getElementById('backLink')?.setAttribute('href', '/portal/tools/?lang=' + currentLang);
    document.querySelector('.revenue-sticky-cta')?.setAttribute('href', '/stress-check/?lang=' + currentLang + '&source=daily_checkin_sticky');
    renderFrictions();
    if (!document.getElementById('resultCard').hidden) renderCheckin(false);
  }

  function downloadCard() {
    var d = dict(currentLang);
    if (!window.DopaBrainStoryCard) return;
    var ready = parseInt(document.getElementById('pctReadiness')?.textContent || '60', 10) || 60;
    var rec = parseInt(document.getElementById('pctRecovery')?.textContent || '40', 10) || 40;
    var ok = window.DopaBrainStoryCard.downloadStoryCard({
      slug: 'daily-mind-checkin',
      badge: d.kicker,
      emoji: '🧭',
      toolName: d.heroTitle,
      headline: document.getElementById('verdictTitle')?.textContent || '',
      subtitle: document.getElementById('streakHeadline')?.textContent || '',
      accent: '#14b8a6',
      accent2: '#6366f1',
      metrics: [
        { label: d.meterReadiness, pct: ready, color: '#2dd4bf' },
        { label: d.meterRecovery, pct: rec, color: '#818cf8' }
      ],
      takeawayLabel: d.rxTitle,
      takeaway: (document.querySelector('#rxGrid strong') || {}).textContent || '',
      footerUrl: 'dopabrain.com/portal/tools/daily-mind-checkin.html'
    });
    if (ok) showToast(d.cardSaved);
  }

  function copyCheckin() {
    var d = dict(currentLang);
    var txt = [d.heroTitle, document.getElementById('verdictTitle')?.textContent || '', document.getElementById('streakHeadline')?.textContent || '', 'https://dopabrain.com/portal/tools/daily-mind-checkin.html?lang=' + currentLang].join('\n');
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(function () { showToast(d.copied); }).catch(function () {});
    else showToast(d.copied);
  }

  function shareTool() {
    var d = dict(currentLang);
    var url = 'https://dopabrain.com/portal/tools/daily-mind-checkin.html?lang=' + currentLang;
    if (navigator.share) navigator.share({ title: d.heroTitle, text: d.heroLead, url: url }).catch(function () {});
    else if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(url).then(function () { showToast(d.copied); }).catch(function () {});
  }

  window.i18n = {
    getLanguage: function () { return currentLang; },
    setLanguage: function (lang) { applyLanguage(lang); },
    t: function (key) { return (dict(currentLang)[key] || T.en[key] || key); },
    supportedLanguages: SUPPORTED
  };

  document.addEventListener('DOMContentLoaded', function () {
    currentLang = detectLang();
    applyLanguage(currentLang);
    syncSliders();
    sendSafeEvent('daily_checkin_view');

    ['energySlider', 'tensionSlider', 'fogSlider'].forEach(function (id) {
      document.getElementById(id)?.addEventListener('input', syncSliders);
    });
    document.getElementById('langSelect')?.addEventListener('change', function (e) {
      var next = e.target.value;
      try { var u = new URL(window.location.href); u.searchParams.set('lang', next); window.history.replaceState({}, '', u.toString()); } catch (err) {}
      applyLanguage(next);
    });
    document.getElementById('logBtn')?.addEventListener('click', function () { renderCheckin(true); });
    document.getElementById('resetBtn')?.addEventListener('click', resetAll);
    document.getElementById('storyBtn')?.addEventListener('click', downloadCard);
    document.getElementById('copyBtn')?.addEventListener('click', copyCheckin);
    document.getElementById('shareBtn')?.addEventListener('click', shareTool);
  });
})();
