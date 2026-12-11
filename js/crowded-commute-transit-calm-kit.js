/* Crowded Subway, Bus & Commute Sensory Calm Kit
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "Crowded Subway, Bus & Commute Sensory Calm Kit | DopaBrain",
    "metaDesc": "Packed train cars, screeching brakes, and sudden stops making your pulse race before work even starts? Audit 5 transit stress triggers locally and build a 3-sense commuter shield.",
    "kicker": "SENSORY & TRANSIT CALM • CROWDED SUBWAY, BUS & COMMUTE RESET",
    "heroTitle": "Crowded Subway, Bus & Commute Sensory Calm Kit",
    "heroLead": "Packed train cars, screeching brakes, and sudden stops making your pulse race before work even starts? Audit 5 transit stress triggers locally and build a 3-sense commuter shield.",
    "chip1": "5 Transit Triggers",
    "chip2": "3-Sense Shield",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • CHECK YOUR TRANSIT STRESS SIGNALS (1 = CALM, 5 = OVERWHELMED)",
    "step1Title": "What spikes your nervous system most on crowded commutes?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: My go-to calm audio/playlist + preferred train car/seat spot (100% local):",
    "ctaBtn": "Build My Commuter Sensory Calm Kit",
    "resultBadge": "STEP 2 • YOUR 3-SENSE COMMUTER GROUNDING PROTOCOL",
    "noteTitle": "My Go-To Commute Anchor",
    "meterLabel": "Transit Steadiness",
    "scriptTitle": "Mid-Stop Tunnel Delay Grounding Cue (Zero Spiral)",
    "stepsTitle": "3 Commuter Tricks That Cut Transit Stress Before 9 AM",
    "stickyTitle": "Mask screeching rails and crowd chatter with steady brown or rain audio.",
    "stickySub": "Open Free White Noise & Rain Player",
    "stickyBtn": "Play Masking Audio →",
    "skip": "Skip to Tool",
    "back": "← Mental Wellness Lab",
    "langLabel": "Language:",
    "resetBtn": "Reset",
    "storyBtn": "Save 1080×1920 Summary Card (PNG)",
    "copyBtn": "Copy Script",
    "shareBtn": "Share Tool",
    "faqTitle": "Frequently Asked Questions",
    "refTitle": "Psychological Frameworks & References",
    "discTitle": "Editorial Self-Reflection Disclaimer:",
    "discText": "This interactive workspace is an educational self-reflection tool, not clinical diagnosis or medical treatment.",
    "privacy": "Privacy Policy",
    "terms": "Terms",
    "copied": "Plan script copied!",
    "shared": "Tool link copied!",
    "savedCard": "1080×1920 PNG Summary Card saved!",
    "cardIdxLabel": "Index",
    "cardModeLabel": "Mode"
  },
  "ko": {
    "title": "만원 지하철·버스 과자극 & 출퇴근 이동 불안 완화 키트 | DopaBrain",
    "metaDesc": "숨 막히는 만원 지하철과 소음, 갑작스러운 정차 때문에 출근 전부터 진이 빠지나요? 5가지 대중교통 과자극 요인을 점검하고 3감각 출퇴근 방패 루틴을 준비하세요.",
    "kicker": "대중교통 불안 케어 · 출퇴근 지옥철·만원버스 과자극 완화 키트",
    "heroTitle": "만원 지하철·버스 과자극 & 출퇴근 이동 불안 완화 키트",
    "heroLead": "숨 막히는 만원 지하철과 소음, 갑작스러운 정차 때문에 출근 전부터 진이 빠지나요? 5가지 대중교통 과자극 요인을 점검하고 3감각 출퇴근 방패 루틴을 준비하세요.",
    "chip1": "5가지 이동 자극",
    "chip2": "3감각 방패 루틴",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 대중교통 이동 중 불안·과자극 신호 점검 (1 = 편안, 5 = 압도됨)",
    "step1Title": "지하철·버스 이동 중 신경을 가장 예민하게 만드는 요소는?",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
    "inputLabel": "선택: 출퇴근 시 마음을 가라앉혀 주는 나만의 사운드·추천 칸 위치 (100% 로컬):",
    "ctaBtn": "내 출퇴근 과자극 방패 키트 보기",
    "resultBadge": "2단계 • 만원 출퇴근을 차분히 넘기는 3감각 프로토콜",
    "noteTitle": "나만의 출퇴근 안심 세팅",
    "meterLabel": "이동 안정 지수",
    "scriptTitle": "터널 내 갑작스러운 정차 시 불안을 멈추는 1줄 앵커",
    "stepsTitle": "출근 전 에너지 소모를 절반으로 줄이는 3가지 이동 팁",
    "stickyTitle": "열차 소음과 인파 소리를 잔잔한 브라운 노이즈·빗소리로 부드럽게 차단해 보세요.",
    "stickySub": "무료 백색소음·빗소리 플레이어 열기",
    "stickyBtn": "차단 사운드 재생 →",
    "skip": "도구 본문으로 이동",
    "back": "← 멘탈 웰니스 랩",
    "langLabel": "언어:",
    "resetBtn": "초기화",
    "storyBtn": "1080×1920 요약 카드 저장 (PNG)",
    "copyBtn": "문장 복사",
    "shareBtn": "도구 공유",
    "faqTitle": "자주 묻는 질문",
    "refTitle": "심리학적 프레임워크 및 참고문헌",
    "discTitle": "편집 및 자기성찰 안내:",
    "discText": "본 인터랙티브 도구는 교육용 자기성찰 도구이며 임상 진단이나 의학적 치료가 아닙니다.",
    "privacy": "개인정보처리방침",
    "terms": "이용약관",
    "copied": "맞춤 문장을 복사했습니다!",
    "shared": "도구 링크를 복사했습니다!",
    "savedCard": "1080×1920 요약 카드를 저장했습니다!",
    "cardIdxLabel": "지수",
    "cardModeLabel": "단계"
  },
  "zh": {
    "title": "早高峰地铁公交拥挤通勤感官稳心包 | DopaBrain",
    "heroTitle": "挤地铁公交与早高峰通勤感官稳心包",
    "heroLead": "早高峰人贴人、穿太热加上列车进隧道骤停就发晕心慌？在本地审计5大通勤过载点，备好“凉水降温 + 掩蔽声 + 车尾车厢”防护组合。",
    "back": "← 心理健康实验室",
    "chip3": "100% 本地隐私",
    "skip": "跳至工具正文",
    "langLabel": "语言：",
    "resetBtn": "重置",
    "storyBtn": "保存 1080×1920 总结卡片 (PNG)",
    "copyBtn": "复制脚本",
    "shareBtn": "分享工具",
    "faqTitle": "常见问题解答",
    "refTitle": "心理学框架与参考文献",
    "discTitle": "编辑与自我反思声明：",
    "discText": "本交互工作区为教育性自我反思工具，不构成临床诊断或医疗治疗。",
    "privacy": "隐私政策",
    "terms": "使用条款",
    "copied": "已复制定制方案脚本！",
    "shared": "已复制工具链接！",
    "savedCard": "已保存 1080×1920 PNG 卡片！",
    "cardIdxLabel": "指数",
    "cardModeLabel": "模式",
    "metaDesc": "挤进车厢、刺耳刹车声、隧道突然临时停车让你还没到公司就心跳飙升？在本地排查5大通勤感官触发点，搭起三感防护盾。",
    "kicker": "感官与通勤稳心 • 挤地铁公交减压防护包",
    "chip1": "5大通勤压力源",
    "chip2": "三感稳心盾",
    "step1Badge": "第 1 步 • 检视拥挤通勤中引爆紧张的信号（1 = 平静，5 = 喘不过气）",
    "step1Title": "在人多拥挤的地铁或公交上，什么最快让你的神经绷紧？",
    "step1Sub": "全部评估与个人稳心音频备注仅保存在本地浏览器，绝无泄露。",
    "inputLabel": "选填：我通勤必用的助稳音频/播客 + 优先选的安静车厢位置（100%本地）：",
    "ctaBtn": "生成我的通勤感官减压方案",
    "resultBadge": "第 2 步 • 你的三感协同通勤着地协议",
    "noteTitle": "我的通勤专属锚点",
    "meterLabel": "通勤神经稳度",
    "scriptTitle": "隧道临时停车稳心口诀（瞬间止住胡思乱想）",
    "stepsTitle": "9点前直接把通勤压迫感砍半的3个实用小动作",
    "stickyTitle": "用平稳的褐噪音或雨声盖住刺耳铁轨声和人群嘈杂。",
    "stickySub": "打开免费白噪音与雨声播放器",
    "stickyBtn": "播放掩蔽音 →"
  },
  "ja": {
    "title": "満員電車・バス通勤の感覚ストレス鎮静キット | DopaBrain",
    "heroTitle": "満員電車・バス通勤 感覚リカバリーキット",
    "heroLead": "通勤ラッシュの圧迫感・厚着の熱こもり・駅間停車で息苦しくなる？5つの通勤過負荷をローカル点検し、端車両・体温調整・マスキング音の3重ガードを準備。",
    "back": "← メンタルウェルネス・ラボ",
    "chip3": "100% ローカル非公開",
    "skip": "ツール本文へ",
    "langLabel": "言語:",
    "resetBtn": "リセット",
    "storyBtn": "1080×1920 要約カード保存 (PNG)",
    "copyBtn": "文面をコピー",
    "shareBtn": "ツールを共有",
    "faqTitle": "よくある質問",
    "refTitle": "心理学フレームワーク・参考文献",
    "discTitle": "編集および自己省察に関する注記:",
    "discText": "本ツールは教育目的の自己省察ワークスペースであり、臨床診断や医療行為ではありません。",
    "privacy": "プライバシーポリシー",
    "terms": "利用規約",
    "copied": "カスタム文面をコピーしました！",
    "shared": "ツールリンクをコピーしました！",
    "savedCard": "1080×1920 PNG カードを保存しました！",
    "cardIdxLabel": "指数",
    "cardModeLabel": "モード",
    "metaDesc": "すし詰めの車内・耳障りなブレーキ音・トンネルでの急停車で出勤前から動悸がしませんか？5つの通勤トリガーをローカル整理し五感シールドを構築。",
    "kicker": "感覚・通勤カーム • 満員電車＆バスストレス対策",
    "chip1": "5つの通勤負荷",
    "chip2": "3感覚シールド",
    "step1Badge": "STEP 1 • 通勤中の神経ストレス反応を確認（1 = 落ち着き、5 = 限界近い）",
    "step1Title": "混雑した電車やバスの中で、一番神経が高ぶるのはどれですか？",
    "step1Sub": "回答や車内設定メモはお使いのブラウザ内のみで処理されます。",
    "inputLabel": "任意：お気に入りの鎮静音声・ポッドキャスト＆定番の乗車位置（100%ローカル）：",
    "ctaBtn": "通勤ストレス防衛キットを作る",
    "resultBadge": "STEP 2 • 3感覚で守る満員通勤グラウンディング",
    "noteTitle": "定番の通勤落ち着きアンカー",
    "meterLabel": "通勤時の神経安定度",
    "scriptTitle": "トンネル内・駅間停車時の即席落ち着きフレーズ",
    "stepsTitle": "朝9時前に通勤ストレスを大幅カットする3つの工夫",
    "stickyTitle": "電車のきしみ音や周囲のざわめきを安定した雨音やブラウンノイズで和らげませんか？",
    "stickySub": "無料のホワイトノイズ・雨音プレーヤーを開く",
    "stickyBtn": "鎮静音を再生 →"
  },
  "es": {
    "title": "Kit Sensorial de Calma para Metro, Bus y Trayectos Llenos | DopaBrain",
    "metaDesc": "¿Vagones llenos, chirridos de frenos y paradas en túnel disparan tu pulso antes de trabajar? Audita 5 detonantes del trayecto y arma tu escudo de 3 sentidos.",
    "kicker": "CALMA SENSORIAL EN TRÁNSITO • METRO Y BUS LLENOS",
    "heroTitle": "Kit Sensorial para Trayectos en Metro y Bus Llenos",
    "heroLead": "¿Vagones abarrotados, frenazos agudos y paradas entre estaciones aceleran tu corazón? Audita 5 estresores de viaje localmente y arma tu escudo sensorial.",
    "chip1": "5 Detonantes de viaje",
    "chip2": "Escudo en 3 sentidos",
    "chip3": "100% Privado (local)",
    "step1Badge": "PASO 1 • MIDE TU ESTRÉS SENSORIAL AL VIAJAR (1 = CALMO, 5 = SATURADO)",
    "step1Title": "¿Qué activa más rápido tu sistema nervioso en trayectos con gente?",
    "step1Sub": "Tus datos permanecen 100% locales en tu navegador.",
    "inputLabel": "Opcional: Mi audio/lista tranquila y mi vagón o rincón preferido (100% local):",
    "ctaBtn": "Crear mi kit sensorial de viaje",
    "resultBadge": "PASO 2 • TU PROTOCOLO DE 3 SENTIDOS PARA VIAJAR EN CALMA",
    "noteTitle": "Mi ancla habitual de trayecto",
    "meterLabel": "Estabilidad durante el viaje",
    "scriptTitle": "Guion mental ante paradas inesperadas en túnel (cero pánico)",
    "stepsTitle": "3 trucos sencillos para bajar el estrés antes de llegar a destino",
    "stickyTitle": "Enmascara chirridos metálicos y murmullos con ruido marrón o lluvia.",
    "stickySub": "Abre gratis el reproductor de Ruido Blanco y Lluvia",
    "stickyBtn": "Reproducir audio →",
    "skip": "Ir a la herramienta",
    "back": "← Los 220 Laboratorios",
    "langLabel": "Idioma:",
    "resetBtn": "Reiniciar",
    "storyBtn": "Guardar tarjeta resumen 1080×1920 (PNG)",
    "copyBtn": "Copiar guion",
    "shareBtn": "Compartir herramienta",
    "faqTitle": "Preguntas frecuentes",
    "refTitle": "Marcos psicológicos y referencias",
    "discTitle": "Aviso editorial de autorreflexión:",
    "discText": "Este espacio interactivo es una herramienta educativa de autorreflexión, no diagnóstico clínico ni tratamiento médico.",
    "privacy": "Privacidad",
    "terms": "Términos",
    "copied": "¡Guion copiado!",
    "shared": "¡Enlace copiado!",
    "savedCard": "¡Tarjeta PNG 1080×1920 guardada!",
    "cardIdxLabel": "Índice",
    "cardModeLabel": "Modo"
  },
  "pt": {
    "title": "Kit Sensorial de Calma para Metrô, Ônibus e Trajeto Lotado | DopaBrain",
    "metaDesc": "Vagões lotados, freio agudo e paradas no túnel disparando o coração antes mesmo do trabalho? Audite 5 gatilhos e monte seu escudo de 3 sentidos.",
    "kicker": "CALMA SENSORIAL NO TRÂNSITO • METRÔ E ÔNIBUS LOTADOS",
    "heroTitle": "Kit Sensorial de Calma para Metrô e Ônibus Lotados",
    "heroLead": "Trem lotado, barulho metálico e parada no túnel acelerando seu pulso cedo? Mapeie 5 gatilhos do trajeto localmente e leve seu escudo de 3 sentidos.",
    "chip1": "5 Gatilhos do trajeto",
    "chip2": "Escudo de 3 sentidos",
    "chip3": "100% Privado (local)",
    "step1Badge": "PASSO 1 • CHEQUE SEUS SINAIS DE ESTRESSE NO TRAJETO (1 = CALMO, 5 = SATURADO)",
    "step1Title": "O que dispara mais rápido seu sistema nervoso em transporte cheio?",
    "step1Sub": "Tudo fica 100% privado no seu navegador local.",
    "inputLabel": "Opcional: Meu áudio calmo favorito e posição preferida no vagão (100% local):",
    "ctaBtn": "Gerar meu kit sensorial de trajeto",
    "resultBadge": "PASSO 2 • SEU PROTOCOLO DE 3 SENTIDOS NO TRANSPORTE",
    "noteTitle": "Minha âncora habitual no trajeto",
    "meterLabel": "Estabilidade no transporte",
    "scriptTitle": "Comando mental para parada no túnel (sem espiral)",
    "stepsTitle": "3 truques de trajeto que cortam o desgaste antes das 9h",
    "stickyTitle": "Abafe guinchos do trilho e conversa alta com chuva ou ruído marrom.",
    "stickySub": "Abra grátis o player de Ruído Branco e Chuva",
    "stickyBtn": "Tocar áudio →",
    "skip": "Ir para a ferramenta",
    "back": "← Todos os 220 Laboratórios",
    "langLabel": "Idioma:",
    "resetBtn": "Redefinir",
    "storyBtn": "Salvar card resumo 1080×1920 (PNG)",
    "copyBtn": "Copiar roteiro",
    "shareBtn": "Compartilhar",
    "faqTitle": "Perguntas frequentes",
    "refTitle": "Marcos psicológicos e referências",
    "discTitle": "Aviso editorial de autorreflexão:",
    "discText": "Este espaço interativo é uma ferramenta educativa de autorreflexão, não diagnóstico clínico ou tratamento médico.",
    "privacy": "Privacidade",
    "terms": "Termos",
    "copied": "Roteiro copiado!",
    "shared": "Link copiado!",
    "savedCard": "Card PNG 1080×1920 salvo!",
    "cardIdxLabel": "Índice",
    "cardModeLabel": "Modo"
  },
  "de": {
    "title": "Volle U-Bahn & Bus: Sensorik-Ruhekit fürs Pendeln | DopaBrain",
    "heroTitle": "Sensory-Ruhekit für volle Bahnen & Pendelstrecken",
    "heroLead": "Enge, Hitze im Wintermantel und plötzlicher Tunnel-Halt? Prüfe 5 Auslöser lokal und bau dir ein ruhiges 3-Sinne-Schild für entspanntere Fahrten.",
    "back": "← Mental-Wellness-Labor",
    "chip3": "100 % Privat (Lokal)",
    "skip": "Zum Tool springen",
    "langLabel": "Sprache:",
    "resetBtn": "Zurücksetzen",
    "storyBtn": "1080×1920 Infokarte speichern (PNG)",
    "copyBtn": "Text kopieren",
    "shareBtn": "Tool teilen",
    "faqTitle": "Häufig gestellte Fragen",
    "refTitle": "Psychologische Modelle & Referenzen",
    "discTitle": "Hinweis zur Selbstreflexion:",
    "discText": "Dieser interaktive Bereich dient der edukativen Selbstreflexion und ersetzt keine klinische Diagnose oder Behandlung.",
    "privacy": "Datenschutz",
    "terms": "Nutzungsbedingungen",
    "copied": "Plan-Text kopiert!",
    "shared": "Tool-Link kopiert!",
    "savedCard": "1080×1920 PNG-Karte gespeichert!",
    "cardIdxLabel": "Index",
    "cardModeLabel": "Modus",
    "metaDesc": "Gequetschte Wagen, kreischende Bremsen und Tunnel-Stopps treiben vor Jobbeginn den Puls hoch? Analysiere 5 Pendel-Trigger lokal mit 3-Sinne-Schutzschild.",
    "kicker": "SENSORIK & PENDELN • RUHEKIT FÜR U-BAHN & BUS",
    "chip1": "5 Pendel-Trigger",
    "chip2": "3-Sinne-Schild",
    "step1Badge": "SCHRITT 1 • PENDEL-STRESS PRÜFEN (1 = RUHIG, 5 = ÜBERLASTET)",
    "step1Title": "Was treibt dein Nervensystem beim vollen Pendeln am stärksten hoch?",
    "step1Sub": "Alle Angaben bleiben zu 100 % privat und lokal in deinem Browser.",
    "inputLabel": "Optional: Mein beruhigender Podcast/Sound + liebster Wagen-Platz (100 % lokal):",
    "ctaBtn": "Mein Pendel-Ruhekit bauen",
    "resultBadge": "SCHRITT 2 • DEIN 3-SINNE-PENDLER-PROTOKOLL",
    "noteTitle": "Mein fester Pendel-Anker",
    "meterLabel": "Pendel-Gelassenheit",
    "scriptTitle": "Beruhigungs-Anker bei plötzlichem Tunnel-Stopp",
    "stepsTitle": "3 Pendler-Kniffe für weniger Stress noch vor 9 Uhr",
    "stickyTitle": "Dämpfe Schienenquietschen und Gemurmel mit sanftem Regen- oder Braunrauschen.",
    "stickySub": "Kostenlosen Rausch- & Regen-Player öffnen",
    "stickyBtn": "Sound starten →"
  },
  "fr": {
    "title": "Métro Bondé & Trajets : Kit Sensoriel Anti-Stress | DopaBrain",
    "heroTitle": "Kit Sensoriel Apaisant pour Transports Bondés",
    "heroLead": "Foule serrée, manteau trop chaud et arrêt brutal entre deux stations ? Auditez 5 déclencheurs en local et voyagez avec un vrai bouclier calme.",
    "back": "← Labo Bien-Être Mental",
    "chip3": "100 % Privé (Local)",
    "skip": "Aller à l’outil",
    "langLabel": "Langue :",
    "resetBtn": "Réinitialiser",
    "storyBtn": "Enregistrer carte Résumé 1080×1920 (PNG)",
    "copyBtn": "Copier le script",
    "shareBtn": "Partager l’outil",
    "faqTitle": "Questions fréquentes",
    "refTitle": "Cadres psychologiques & références",
    "discTitle": "Avertissement éditorial d’autoréflexion :",
    "discText": "Cet espace interactif est un outil pédagogique d’autoréflexion, non un diagnostic clinique ni un traitement médical.",
    "privacy": "Confidentialité",
    "terms": "Conditions",
    "copied": "Script copié !",
    "shared": "Lien de l’outil copié !",
    "savedCard": "Carte PNG 1080×1920 enregistrée !",
    "cardIdxLabel": "Indice",
    "cardModeLabel": "Mode",
    "metaDesc": "Rames pleines, freins stridents et arrêts en tunnel font grimper votre pouls avant même d’arriver ? Auditez 5 déclencheurs en local avec votre bouclier 3 sens.",
    "kicker": "CALME SENSORIEL • KIT MÉTRO, BUS & TRAJETS BONDÉS",
    "chip1": "5 déclencheurs trajet",
    "chip2": "Bouclier 3 sens",
    "step1Badge": "ÉTAPE 1 • MESURER LE STRESS EN TRANSPORT (1 = CALME, 5 = SATURÉ)",
    "step1Title": "Qu’est-ce qui tend le plus vite votre système nerveux dans la foule ?",
    "step1Sub": "Vos réponses restent 100 % locales dans votre navigateur.",
    "inputLabel": "Optionnel : Mon audio/podcast apaisant + ma voiture/place favorite (100 % local) :",
    "ctaBtn": "Créer mon kit trajet serein",
    "resultBadge": "ÉTAPE 2 • VOTRE PROTOCOLE D’ANCRAGE 3 SENS EN TRAJET",
    "noteTitle": "Mon repère trajet favori",
    "meterLabel": "Stabilité en transport",
    "scriptTitle": "Phrase d’ancrage lors d’un arrêt soudain en tunnel",
    "stepsTitle": "3 réflexes malins pour couper le stress avant 9 heures",
    "stickyTitle": "Masquez grincements de rails et brouhaha avec une pluie douce ou bruit brun.",
    "stickySub": "Ouvrir le lecteur gratuit Bruit Blanc & Pluie",
    "stickyBtn": "Lancer l’audio →"
  },
  "ru": {
    "title": "Набор сенсорного спокойствия в переполненном метро и автобусе | DopaBrain",
    "heroTitle": "Набор сенсорного спокойствия в переполненном метро и автобусе",
    "heroLead": "Снизьте стресс часа пик с помощью крайних вагонов, охлаждения и звукового щита.",
    "back": "← Wellness Lab"
  },
  "hi": {
    "title": "भीड़-भाड़ मेट्रो, बस और कम्यूट सेंसरी शांत किट | DopaBrain",
    "heroTitle": "भीड़-भाड़ मेट्रो, बस और कम्यूट सेंसरी शांत किट",
    "heroLead": "एंड-कार चुनाव, ठंडे पानी और शांत ऑडियो शील्ड से यात्रा का तनाव कम करें।",
    "back": "← Wellness Lab"
  },
  "id": {
    "title": "Kit Tenang Sensorik Kereta & Bus Komuter Padat | DopaBrain",
    "heroTitle": "Kit Tenang Sensorik Kereta & Bus Komuter Padat",
    "heroLead": "Kurangi sesak jam sibuk dengan gerbong ujung, air dingin, dan pelindung audio tenang.",
    "back": "← Wellness Lab"
  },
  "tr": {
    "title": "Kalabalık Metro, Otobüs ve Ulaşım Sakinlik Kiti | DopaBrain",
    "heroTitle": "Kalabalık Metro, Otobüs ve Ulaşım Sakinlik Kiti",
    "heroLead": "Uç vagon seçimi, serinleme ve ses kalkanıyla yoğun saat ulaşım stresini azaltın.",
    "back": "← Wellness Lab"
  }
};

  var AXES = [
  {
    "id": "packed_shoulder_press",
    "en": "Zero Personal Space — Feeling boxed in shoulder-to-shoulder during rush hour",
    "ko": "개인 공간 상실 — 출근길 인파에 끼여 몸을 움직이기 어려울 때 답답함이 급상승함",
    "zh": "零个人空间压迫——早晚高峰肩挨肩被夹在车门人群中间动弹不得",
    "ja": "パーソナルスペースゼロ — ラッシュ時に肩がぶつかり身動きが取れない圧迫感",
    "de": "Null Freiraum — Schulter an Schulter im Berufsverkehr eingeklemmt",
    "fr": "Zéro espace vital — Coincé(e) épaule contre épaule aux heures de pointe",
    "es": "Cero espacio personal — Sentirte apretado hombro con hombro en hora punta",
    "pt": "Zero espaço pessoal — Sentir-se prensado ombro a ombro no horário de pico"
  },
  {
    "id": "unexpected_tunnel_stop",
    "en": "Sudden Between-Station Stops — Heart spiking whenever a train pauses inside a dark tunnel",
    "ko": "역 사이 갑작스러운 정차 — 터널 안에서 열차가 멈추면 심박이 급격히 빨라짐",
    "zh": "站间隧道突然临时停车——列车在漆黑隧道里一顿停心率瞬间飙升",
    "ja": "トンネル内の急停車 — 暗い駅間で電車が止まった瞬間に心臓が跳ねる",
    "de": "Tunnel-Stopp — Herzrasen, sobald der Zug im dunklen Tunnel hält",
    "fr": "Arrêt en tunnel — Cœur qui s’emballe dès que la rame s’immobilise dans le noir",
    "es": "Paradas súbitas entre estaciones — Pulso acelerado si el tren se detiene en túnel oscuro",
    "pt": "Paradas entre estações — Coração disparando quando o trem para no túnel escuro"
  },
  {
    "id": "harsh_noise_heat",
    "en": "Harsh Screech & Stuffy Heat — Loud rails, bright LEDs, and warm coat overheating triggering dizziness",
    "ko": "소음·후텁지근한 열기 — 철로 굉음과 두꺼운 외투 속 답답한 열기가 어지러움을 유발함",
    "zh": "闷热穿衣与刺耳噪声——厚外套闷出汗、刺眼LED加上刺耳噪声引发头晕",
    "ja": "騒音と熱こもり — レール音・強い照明・冬コートの蒸れでめまいが起きる",
    "de": "Lärm & Hitze — Kreischende Gleise, grelle LEDs & Hitzestau im Mantel",
    "fr": "Bruit strident & chaleur — Crissement des rails, néons vifs et surchauffe sous le manteau",
    "es": "Ruido estridente y calor agobiante — Chirridos, luces fuertes y abrigo generando mareo",
    "pt": "Barulho agudo e calor — Freios altos, luz forte e casaco fechado dando tontura"
  },
  {
    "id": "doomscrolling_motion",
    "en": "Standing Feed-Scrolling — Reading stressful news while swaying, doubling motion & cognitive nausea",
    "ko": "서서 스트레스 뉴스 스크롤 — 흔들리는 차 안에서 자극적인 뉴스를 보며 멀미·긴장을 키움",
    "zh": "晃动车厢里竖着刷焦虑新闻——视觉晕动和情绪刺激双重夹击引发恶心",
    "ja": "揺れ車内でのニュース見 — 激しい文字スクロールで酔いと焦りが倍増する",
    "de": "Scrollen im Stehen — Schaukeln + Stress-News verdoppeln Schwindel",
    "fr": "Défilement debout — Lire des infos stressantes en tanguant double malaise et vertige",
    "es": "Leer noticias en pie en movimiento — Mirar feeds estresantes con vaivén del vehículo",
    "pt": "Ler notícias em pé no balanço — Rolar notícias tensas somando enjoo ao movimento"
  },
  {
    "id": "rushed_departure",
    "en": "Sprint-to-Platform Adrenaline — Running onto the train already breathless with high heart rate",
    "ko": "플랫폼 전력질주 — 지각할까 봐 뛰어 타느라 이미 심박이 130인 상태로 탑승함",
    "zh": "一路百米冲刺上车——本来就喘着粗气、心率120冲进拥挤车厢",
    "ja": "駆け込み乗車の余韻 — 心拍数が上がったまま息を切らして満員車内に入る",
    "de": "Sprint-Adrenalin — Völlig außer Atem mit hohem Puls in den Zug hetzen",
    "fr": "Sprint jusqu’au quai — Entrer essoufflé et cœur battant dans la rame déjà pleine",
    "es": "Adrenalina por correr al andén — Subir ya jadeando y con pulsaciones altas",
    "pt": "Corrida até a plataforma — Embarcar ofegante com batimento já lá em cima"
  }
];

  var TIERS = {
  "low": {
    "en": {
      "T": "High Transit Overload — Unzip Coat Early, Pick End-Car Doorway & Pair Audio + Cool Water + 4-6 Exhales",
      "D": "Overheating + elevated sprint heart rate + harsh acoustic spikes mimic panic sensations inside crowded transit. Pre-cooling your neck/wrists, riding less-crowded end cars, and masking sound with steady audio lowers autonomic arousal fast.",
      "S": "\"Routine signal spacing pause—the train is ventilated, doors open at the next station in 2 minutes, and I am cooling my exhale (4 in / 6 out).\"",
      "L": [
        "Board the first or last car (consistently 25–40% less crowded than transfer-stair middle cars) and stand with your back to a wall/divider.",
        "Unzip your coat BEFORE stepping onto the warm train and carry a small cool water bottle or mint for instant trigeminal cooling.",
        "Swap stressful news feeds for calming brown noise, rain, or a familiar comfort podcast/audiobook."
      ]
    },
    "ko": {
      "T": "이동 과자극 높음 — 탑승 전 외투 지퍼 열기·끝칸 출입문 자리·차단 오디오+찬물+4-6 호흡을 세팅하세요",
      "D": "만원 전철 속 답답함은 열기(체온 상승)+급하게 뛰어 탄 심박+소음 자극이 겹쳐 공황처럼 느껴지는 경우가 많습니다. 탑승 전 외투를 살짝 열고 한산한 끝칸·차단 사운드·찬물 한 모금을 쓰면 자율신경이 빠르게 진정됩니다.",
      "S": "\"앞 열차 간격 조절용 일상 정차일 뿐이다. 환기는 계속 되고 있고 2분 뒤 다음 역에서 문이 열린다. 지금 4초 들이쉬고 6초 천천히 내쉰다.\"",
      "L": [
        "환승 통로와 먼 맨 앞칸·맨 끝칸을 이용하면 혼잡도가 25~40% 낮아지고 벽 쪽에 안정감 있게 기댈 수 있습니다.",
        "따뜻한 열차에 타기 직전 외투 지퍼를 미리 열고, 시원한 물이나 민트 캔디로 체온·호흡을 즉각 식혀 주세요.",
        "흔들리는 차 안 뉴스 스크롤 대신 브라운 노이즈·빗소리나 편안한 오디오북으로 청각을 보호하세요."
      ]
    },
    "zh": {
      "T": "高通勤感官过载 — 进站先拉松外套、选头尾车厢靠板立定，叠用「音频+凉水+4-6呼气」",
      "D": "闷热出汗 + 赶车高心率 + 尖锐噪声叠加，会欺骗身体发出类似惊恐发作的警报。提前凉一凉颈腕、选人少25–40%的首尾两节车厢，并用稳定声景掩蔽，交感神经会降得飞快。",
      "S": "“只是常规的信号间隔待避——车厢一直保持新风通风，最多2分钟就进下一站，我只需要慢慢长呼气（吸4秒 / 呼6秒）。”",
      "L": [
        "专选整列地铁最前面或最后面两节车厢（通常比换乘扶梯口中间车厢人少 25–40%），背靠隔板或车门侧壁站稳。",
        "进站上车【之前】就先拉开厚外套拉链透气，包里常备一小瓶冰凉饮用水或薄荷糖带来即刻三叉神经降温。",
        "把手机上的刺激新闻流换成舒缓褐噪音、雨声或熟悉轻松的电台/有声书。"
      ]
    },
    "ja": {
      "T": "通勤過負荷レベル高 — 乗車前に上着を緩め、先頭・最後尾＋涼水＋音遮断＋4-6呼吸",
      "D": "暑さ＋駆け込み心拍数＋鋭い騒音が重なるとパニックにそっくりな身体反応が起きます。首や手首を冷やし、比較的空いた端車両を選び、一定の音で耳を守ることで自律神経は素早く落ち着きます。",
      "S": "「これは通常の信号待ち——換気はずっと動いていてあと2分で次の駅に着く。ゆっくり4秒吸って6秒吐けば大丈夫。」",
      "L": [
        "階段付近の中央車両を避け、先頭または最後尾車両（通常25〜40%空いています）で壁や仕切りに背中をつけて立つ。",
        "暖かい車内に乗る「前」にコートの前を開けて熱を逃がし、冷たい水やミントで涼感を確保する。",
        "ストレスを煽るニュースSNSをやめ、安定したブラウンノイズ・雨音・心地よい朗読に切り替える。"
      ]
    },
    "de": {
      "T": "Hohe Pendel-Reizlast — Jacke früh öffnen, Endwagen wählen & Sound + Kühles + 4-6-Atmen nutzen",
      "D": "Hitzestau + Sprint-Puls + Lärm imitieren Panikgefühle. Vorgekühlter Nacken, leerere Endwagen (25–40 % weniger voll) und gleichmäßiges Audio senken die Erregung rasant.",
      "S": "„Normale Signal-Wartepause – der Wagen ist belüftet, in 2 Minuten öffnet die nächste Tür, ich atme ruhig 4 ein / 6 aus.“",
      "L": [
        "Ersten oder letzten Wagen wählen (25–40 % ruhiger als die Umstiegs-Mitte) und mit dem Rücken an einer Trennwand stehen.",
        "Mantel VOR dem Einsteigen öffnen; kühles Wasser oder Minze für sofortige Frische bereithalten.",
        "Aufgeregte News-Feeds gegen ruhiges Braunrauschen, Regen oder einen gewohnten Podcast tauschen."
      ]
    },
    "fr": {
      "T": "Forte surcharge trajet — Ouvrez le manteau avant, filez en bout de rame + audio + eau fraîche + 4-6",
      "D": "Chaleur + sprint + vacarme miment la panique. Refroidir nuque/poignets, monter aux bouts de rame (25–40 % plus calmes) et masquer le bruit fait vite redescendre l’alerte.",
      "S": "« Pause normale de régulation — la rame est ventilée, la prochaine station est dans 2 minutes, j’allonge mon souffle (4 in / 6 out). »",
      "L": [
        "Choisissez la 1re ou dernière voiture (25 à 40 % moins dense) et adossez-vous à une paroi fixe.",
        "Dézippez votre manteau AVANT de monter et gardez une petite bouteille d’eau fraîche ou une menthe.",
        "Remplacez les fils anxiogènes par du bruit brun, de la pluie ou un podcast familier et doux."
      ]
    },
    "es": {
      "T": "Sobrecarga alta — Abre abrigo antes, elige vagón extremo y une audio + agua fría + 4-6",
      "D": "Calor + pulso alto por correr + picos acústicos imitan pánico físico en transporte lleno. Enfriar cuello/muñecas, elegir primer o último vagón y enmascarar ruido baja rápido la activación.",
      "S": "\"Pausa normal de señalización: el vagón está ventilado, abren puertas en 2 minutos y alargo mi exhalación (4 entra / 6 sale).\"",
      "L": [
        "Sube al primer o último vagón (25–40% menos lleno que los centrales) y apoya la espalda en un panel lateral.",
        "Abre el abrigo ANTES de entrar al tren cálido y lleva agua fresca o menta para alivio trigeminal inmediato.",
        "Cambia noticias estresantes por ruido marrón, lluvia o un audiolibro familiar."
      ]
    },
    "pt": {
      "T": "Sobrecarga alta — Abra o casaco antes, escolha ponta do trem e use áudio + água + 4-6",
      "D": "Calor excessivo + pulso alto de corrida + ruído agudo imitam crise no transporte cheio. Refrescar o corpo antes, pegar ponta do vagão e usar som contínuo baixa rápido a adrenalina.",
      "S": "\"Pausa normal de sinalização — o vagão é ventilado, as portas abrem na próxima estação em 2 minutos e estou alongando a saída do ar (4 entra / 6 sai).\"",
      "L": [
        "Embarque no primeiro ou último carro (25–40% menos cheio que o meio) e apoie as costas perto da divisória.",
        "Tire ou abra o casaco ANTES de entrar no vagão quente e leve água fresca ou bala de menta.",
        "Troque feeds de notícias tensas por ruído marrom, som de chuva ou podcast leve."
      ]
    }
  },
  "mid": {
    "en": {
      "T": "Manageable Commute Friction — Leave 5 Min Earlier & Upgrade Acoustic Shield",
      "D": "Walking onto the platform calmly instead of sprinting cuts baseline commute heart rate dramatically.",
      "S": "\"Calm platform arrival, cool air, steady soundtrack.\"",
      "L": [
        "Aim for one train earlier to avoid sprint adrenaline.",
        "Keep eyes on a stable horizon point or closed gently.",
        "Use your commute as a protected music/podcast zone."
      ]
    },
    "ko": {
      "T": "조절 가능한 이동 피로 — 5분 여유 출발과 이어폰 사운드 방패만 챙기세요",
      "D": "뛰어 타지 않고 5분 여유 있게 탑승하는 것만으로도 이동 중 긴장이 절반으로 줄어듭니다.",
      "S": "\"뛰지 않고 차분히 탑승해 나만의 사운드 방패 속으로 들어간다.\"",
      "L": [
        "한 대 일찍 타는 5분 여유로 전력질주 심박을 없애세요.",
        "멀미가 올라올 땐 화면을 끄고 먼 고정점을 보거나 눈을 감으세요.",
        "출퇴근 시간을 좋아하는 음악·오디오북 전용 존으로 바꿔 보세요."
      ]
    },
    "zh": {
      "T": "可控通勤摩擦 — 早5分钟不跑着赶车，并升级降噪耳塞",
      "D": "从容走到站台而不是百米冲刺上车，一招就能让整趟通勤心率低一大截。",
      "S": "“不狂奔进站、吹着凉风、只听稳心歌单。”",
      "L": [
        "固定瞄准早一班列车出门，彻底戒掉冲刺肾上腺素。",
        "站立时目光平视车窗外平稳远处或轻轻闭眼养神。",
        "把每天通勤变成专属自己的受保护音乐或播客放松时段。"
      ]
    },
    "ja": {
      "T": "軽い通勤負荷 — 5分早く家を出て走らず乗り、耳のガードを強化",
      "D": "駆け込まず歩いてホームに着くだけで、乗車中の心拍数は驚くほど下がります。",
      "S": "「走らず乗車、涼しい空気、心地よいサウンドトラック。」",
      "L": [
        "1本前の電車を目標にしてダッシュの興奮を防ぐ。",
        "遠くの安定した一点を見るか、軽く目を閉じて揺れを受け流す。",
        "通勤時間を好きな音楽・音声を楽しむ自分の専用ゾーンにする。"
      ]
    },
    "de": {
      "T": "Überschaubare Reibung — 5 Min früher losgehen & Hörschutz nutzen",
      "D": "Gemütlich zum Bahnsteig zu schlendern statt zu sprinten halbiert den Basis-Puls.",
      "S": "„Ruhig ankommen, frische Luft, verlässlicher Soundtrack.“",
      "L": [
        "Einen Zug früher anpeilen für entspanntes Einsteigen.",
        "Blick auf einen ruhigen Horizontpunkt oder Augen sanft schließen.",
        "Fahrt als geschützte Hörbuch-/Musik-Insel nutzen."
      ]
    },
    "fr": {
      "T": "Frottement gérable — Partez 5 min plus tôt et soignez l’isolation sonore",
      "D": "Arriver à quai sans courir réduit nettement le rythme cardiaque de tout le trajet.",
      "S": "« Quai sans sprint, air frais, bande-son paisible. »",
      "L": [
        "Visez un train plus tôt pour éviter le pic d’adrénaline.",
        "Posez le regard au loin ou fermez doucement les yeux.",
        "Faites du trajet votre bulle protégée de musique ou de lecture."
      ]
    },
    "es": {
      "T": "Fricción manejable — Sal 5 minutos antes y refuerza protección sonora",
      "D": "Llegar caminando con calma al andén reduce drásticamente el pulso base del viaje.",
      "S": "\"Llegada serena al andén, aire fresco y banda sonora estable.\"",
      "L": [
        "Apunta a tomar una unidad antes para evitar correr al cierre.",
        "Fija la vista en un punto estable o cierra suavemente los ojos.",
        "Convierte el trayecto en zona protegida de música o pódcast."
      ]
    },
    "pt": {
      "T": "Atrito controlável — Saia 5 minutos antes e capriche no isolamento de áudio",
      "D": "Chegar andando sem correr na plataforma derruba muito a frequência cardíaca do trajeto.",
      "S": "\"Chegada calma na plataforma, ar fresco e trilha sonora constante.\"",
      "L": [
        "Mire pegar uma condução antes para evitar corrida até as portas.",
        "Mantenha o olhar num ponto fixo ou descanse os olhos suavemente.",
        "Use o trajeto como bolha protegida de música ou audiolivro."
      ]
    }
  },
  "high": {
    "en": {
      "T": "Smooth Commuter Flow — Protected Mental Buffer",
      "D": "You arrive at work and home with your nervous system intact.",
      "S": "\"Transit is my quiet bridge between worlds.\"",
      "L": [
        "Keep using calm audio or reading.",
        "Enjoy a 2-minute stretch upon arriving.",
        "Share end-car tips with stressed colleagues."
      ]
    },
    "ko": {
      "T": "편안한 출퇴근 리듬 — 이동 시간을 나만의 완충 지대로 활용 중입니다",
      "D": "출퇴근 이동 중에도 신경계 에너지를 잘 보존하고 있습니다.",
      "S": "\"이동 시간은 집과 일터를 부드럽게 이어 주는 나만의 고요한 다리다.\"",
      "L": [
        "편안한 오디오·독서 루틴을 계속 유지하세요.",
        "도착 후 2분 가벼운 어깨 스트레칭으로 전환해 주세요.",
        "여유로운 출퇴근 팁을 주변에도 나눠 보세요."
      ]
    },
    "zh": {
      "T": "丝滑通勤心流 — 护得住精力的缓冲桥段",
      "D": "你上下班到达时神经系统一直保持着平静完整的余量。",
      "S": "“通勤路上，是我留给自己在两个世界间换挡的安静走廊。”",
      "L": [
        "继续保持安静听书、听轻音乐或放空的好习惯。",
        "到了公司先做2分钟轻柔伸展再开电脑。",
        "顺手把头尾车厢秘诀教给紧绷的同事。"
      ]
    },
    "ja": {
      "T": "快適な通勤フロー — 守られた心のバッファ時間",
      "D": "職場にも自宅にも、神経をすり減らさず穏やかな状態で到着できています。",
      "S": "「通勤時間は、オンとオフを繋ぐ静かな架け橋。」",
      "L": [
        "穏やかなオーディオや読書の習慣をそのまま楽しむ。",
        "職場到着後に2分だけ肩を回してリラックスする。",
        "ストレスを抱えた同僚に「端の車両」のコツを分けてあげる。"
      ]
    },
    "de": {
      "T": "Entspannter Pendel-Flow — Gut geschützter Puffer",
      "D": "Du kommst mit ruhigen Nerven bei Arbeit und Zuhause an.",
      "S": "„Die Fahrt ist meine stille Brücke zwischen zwei Welten.“",
      "L": [
        "Ruhiges Audio oder Lesen beibehalten.",
        "Nach Ankunft 2 Min locker dehnen.",
        "Endwagen-Tipps gern an gestresste Kollegen weitergeben."
      ]
    },
    "fr": {
      "T": "Trajet fluide — Un sas mental bien protégé",
      "D": "Vous arrivez au bureau et chez vous avec votre calme intact.",
      "S": "« Le trajet est mon pont calme entre deux mondes. »",
      "L": [
        "Continuez vos écoutes calmes ou lectures.",
        "Étirez-vous 2 min en arrivant.",
        "Partagez l’astuce des bouts de rame aux collègues stressés."
      ]
    },
    "es": {
      "T": "Flujo fluido en tránsito — Colchón mental protegido",
      "D": "Llegas al trabajo y vuelves a casa con tu sistema nervioso intacto.",
      "S": "\"El trayecto es mi puente tranquilo entre mundos.\"",
      "L": [
        "Conserva tu hábito de audio tranquilo o lectura.",
        "Estira 2 minutos al bajar del transporte.",
        "Comparte el truco de vagones extremos con colegas."
      ]
    },
    "pt": {
      "T": "Fluxo suave no trajeto — Colchão mental protegido",
      "D": "Você chega ao trabalho e volta para casa com o sistema nervoso inteiro.",
      "S": "\"O trajeto é minha ponte tranquila entre compromissos.\"",
      "L": [
        "Mantenha áudio calmo ou leitura agradável.",
        "Alongue por 2 minutos ao chegar.",
        "Compartilhe a dica dos vagões das pontas com colegas."
      ]
    }
  }
};

  var STORAGE_KEY = "dopabrain_commute_calm_v1";
  var state = { lang: 'en', vals: {}, note: '' };
  AXES.forEach(function (a) { state.vals[a.id] = 3; });

  function detectLang() {
    var p = new URLSearchParams(window.location.search).get('lang');
    if (p && SUPPORTED.indexOf(p.toLowerCase()) !== -1) return p.toLowerCase();
    var nav = (navigator.language || 'en').slice(0, 2).toLowerCase();
    return SUPPORTED.indexOf(nav) !== -1 ? nav : 'en';
  }

  function t(key) {
    return (UI[state.lang] && UI[state.lang][key]) || UI.en[key] || '';
  }

  function loc(o) {
    if (!o) return '';
    return o[state.lang] || o.en || '';
  }

  function pickTier(tierObj) {
    return tierObj[state.lang] || tierObj.en;
  }

  function sendSafeEvent(band) {
    if (typeof window.gtag === 'function') {
      window.gtag('event', "commute_transit_calm_complete", {
        tool_slug: "crowded-commute-transit-calm-kit",
        result_band: band,
        locale: state.lang
      });
    }
  }

  function buildAxes() {
    var wrap = document.getElementById('axisList');
    if (!wrap) return;
    wrap.textContent = '';
    AXES.forEach(function (ax) {
      var row = document.createElement('div');
      row.className = 'axis-row';
      var head = document.createElement('div');
      head.className = 'axis-head';
      var lbl = document.createElement('label');
      lbl.setAttribute('for', 'ax-' + ax.id);
      lbl.textContent = loc(ax);
      var val = document.createElement('span');
      val.className = 'axis-val';
      val.textContent = state.vals[ax.id] + ' / 5';
      head.appendChild(lbl);
      head.appendChild(val);

      var inp = document.createElement('input');
      inp.type = 'range';
      inp.min = '1';
      inp.max = '5';
      inp.value = String(state.vals[ax.id]);
      inp.id = 'ax-' + ax.id;
      inp.className = 'axis-range';
      inp.addEventListener('input', function () {
        state.vals[ax.id] = Number(inp.value);
        val.textContent = inp.value + ' / 5';
        saveLocal();
      });
      row.appendChild(head);
      row.appendChild(inp);
      wrap.appendChild(row);
    });
  }

  function compute() {
    var sum = 0;
    AXES.forEach(function (a) { sum += Number(state.vals[a.id]) || 3; });
    var pct = Math.round(((25 - sum) / 20) * 100);
    var band = pct < 38 ? 'low' : pct < 70 ? 'mid' : 'high';
    return { pct: pct, band: band, tier: TIERS[band] };
  }

  function renderResult(emit) {
    var inp = document.getElementById('noteInput');
    state.note = inp ? inp.value.trim() : '';
    var res = compute();
    var tObj = pickTier(res.tier);

    document.getElementById('verdictTitle').textContent = tObj.T;
    document.getElementById('verdictDesc').textContent = tObj.D;
    document.getElementById('pctOut').textContent = res.pct + '%';
    document.getElementById('pctBar').style.width = res.pct + '%';
    document.getElementById('scriptOut').textContent = tObj.S;

    var nb = document.getElementById('noteBox');
    var no = document.getElementById('noteOut');
    if (state.note) {
      no.textContent = state.note;
      nb.hidden = false;
    } else {
      no.textContent = '';
      nb.hidden = true;
    }

    var ul = document.getElementById('actionList');
    ul.textContent = '';
    tObj.L.forEach(function (item) {
      var li = document.createElement('li');
      li.textContent = item;
      ul.appendChild(li);
    });

    document.getElementById('resultCard').hidden = false;
    saveLocal();
    if (emit) sendSafeEvent(res.band);
  }

  function saveLocal() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify({ vals: state.vals, note: state.note })); } catch (_) {}
  }

  function loadLocal() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      var p = JSON.parse(raw);
      if (p.vals && typeof p.vals === 'object') state.vals = Object.assign(state.vals, p.vals);
      if (typeof p.note === 'string') state.note = p.note;
    } catch (_) {}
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
    buildAxes();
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
    var ni = document.getElementById('noteInput');
    if (ni && state.note) ni.value = state.note;

    document.getElementById('runBtn').addEventListener('click', function () { renderResult(true); });
    document.getElementById('resetBtn').addEventListener('click', function () {
      AXES.forEach(function (a) { state.vals[a.id] = 3; });
      state.note = '';
      if (ni) ni.value = '';
      try { localStorage.removeItem(STORAGE_KEY); } catch (_) {}
      document.getElementById('resultCard').hidden = true;
      buildAxes();
    });
    document.getElementById('copyBtn').addEventListener('click', function () {
      var txt = document.getElementById('scriptOut').textContent;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(txt).then(function () { showToast(t('copied')); }).catch(function () {});
      }
    });
    document.getElementById('shareBtn').addEventListener('click', function () {
      var shareUrl = "https://dopabrain.com/portal/tools/crowded-commute-transit-calm-kit.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
      }
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute();
      var tObj = pickTier(res.tier);
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "crowded-commute-transit-calm-kit",
        filename: "dopabrain-crowded-commute-transit-calm-kit-card.png",
        badge: t('kicker'),
        headline: tObj.T,
        subtitle: t('meterLabel') + ': ' + res.pct + '%',
        metrics: [
          { label: t('cardIdxLabel') || 'Index', value: res.pct + '%' },
          { label: t('cardModeLabel') || 'Mode', value: res.band.toUpperCase() }
        ],
        quote: tObj.S,
        accent: "#ef4444",
        accent2: "#6366f1"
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
