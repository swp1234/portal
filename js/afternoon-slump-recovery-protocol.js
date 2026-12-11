/* 3 PM Energy Crash & 10-Min NSDR Recovery Planner
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "3 PM Energy Crash & 10-Min NSDR Recovery Planner | DopaBrain",
    "metaDesc": "Hitting a brick wall every afternoon between 2 and 4 PM? Audit 5 circadian and metabolic crash drivers locally and build a caffeine-free 10-minute NSDR or daylight recovery protocol.",
    "kicker": "ENERGY SCIENCE • 3 PM CRASH & NSDR RECOVERY PLANNER",
    "heroTitle": "3 PM Energy Crash & 10-Min NSDR Recovery Planner",
    "heroLead": "Hitting a brick wall every afternoon between 2 and 4 PM? Audit 5 circadian and metabolic crash drivers locally and build a caffeine-free 10-minute NSDR or daylight recovery protocol.",
    "chip1": "5 Crash Drivers",
    "chip2": "10-Min NSDR Plan",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • CHECK YOUR 2–4 PM ENERGY CRASH PATTERNS (1 = STEADY, 5 = CRASHING)",
    "step1Title": "What makes your afternoon focus drop off a cliff?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: My 10-minute caffeine-free 2:30 PM recharge move (100% local):",
    "ctaBtn": "Build My 3 PM Recovery Protocol",
    "resultBadge": "STEP 2 • YOUR CAFFEINE-FREE 3 PM RECHARGE PROTOCOL",
    "noteTitle": "My Scheduled 2:30 PM Recharge",
    "meterLabel": "Afternoon Energy Stability",
    "scriptTitle": "Post-Lunch Energy Reset Cue",
    "stepsTitle": "3 Fast Ways to Beat the Post-Lunch Dip Without Ruining Tonight’s Sleep",
    "stickyTitle": "Want gentle brown noise for a 10-minute eyes-closed NSDR rest?",
    "stickySub": "Open the free White Noise Mixer for 10-min rest",
    "stickyBtn": "10m Rest Sound →",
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
    "title": "오후 3시 에너지 급락 & 10분 NSDR 회복 플래너 | DopaBrain",
    "metaDesc": "매일 오후 2~4시만 되면 눈꺼풀이 천근만근 무거워지나요? 일주기 리듬과 식후 에너지 급락 5대 원인을 점검하고 카페인 없이 10분 만에 활력을 되찾는 NSDR·산책 회복 루틴을 설계하세요.",
    "kicker": "에너지 회복 · 오후 3시 급격한 졸음·NSDR 10분 리커버리",
    "heroTitle": "오후 3시 에너지 급락 & 10분 NSDR 회복 플래너",
    "heroLead": "매일 오후 2~4시만 되면 눈꺼풀이 천근만근 무거워지나요? 일주기 리듬과 식후 에너지 급락 5대 원인을 점검하고 카페인 없이 10분 만에 활력을 되찾는 NSDR·산책 회복 루틴을 설계하세요.",
    "chip1": "5대 오후 급락 원인",
    "chip2": "10분 NSDR 회복",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 오후 2~4시 에너지 급락 패턴 점검 (1 = 안정, 5 = 극심한 졸음)",
    "step1Title": "오후 시간대 집중력을 가장 크게 떨어뜨리는 습관은?",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
    "inputLabel": "선택: 오후 2시 30분에 실천할 카페인 없는 10분 회복 행동 (100% 로컬):",
    "ctaBtn": "내 오후 3시 에너지 회복 플랜 보기",
    "resultBadge": "2단계 • 카페인 없는 오후 3시 활력 회복 프로토콜",
    "noteTitle": "오후 2시 30분 회복 앵커",
    "meterLabel": "오후 에너지 안정도",
    "scriptTitle": "식후 활력 리셋 문구",
    "stepsTitle": "밤잠을 망치지 않고 오후 졸음을 이기는 3단계",
    "stickyTitle": "10분간 눈을 감고 쉬는 NSDR 휴식에 잔잔한 브라운 노이즈를 켜 볼까요?",
    "stickySub": "무료 브라운 노이즈·빗소리 믹서 열기",
    "stickyBtn": "10분 휴식음 →",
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
    "title": "下午3点精力骤降与10分钟NSDR恢复规划 | DopaBrain",
    "heroTitle": "下午3点精力骤降与10分钟NSDR恢复规划",
    "heroLead": "一到下午两三点眼皮就像灌铅？在本地排查5大昼夜节律与餐后血糖骤降诱因，靠不扰夜间睡眠的10分钟NSDR或户外轻走找回清醒。",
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
    "metaDesc": "每天下午2到4点准时困得像撞墙？本地排查5大生理与餐后犯困诱因，制定无晚间咖啡因的10分钟NSDR静休与阳光步行恢复方案。",
    "kicker": "精力科学 • 下午3点断崖与10分钟NSDR恢复",
    "chip1": "5大午后崩溃源",
    "chip2": "10分钟NSDR方案",
    "step1Badge": "第 1 步 • 评估下午2–4点能量骤降模式（1 = 平稳，5 = 极困）",
    "step1Title": "是什么让你的下午专注力像跳崖一样突然掉线？",
    "step1Sub": "回答与计划100%保留在本地浏览器，绝不外泄个人作息信息。",
    "inputLabel": "选填：我在下午2:30不喝咖啡也能执行的10分钟回血动作（100%本地）：",
    "ctaBtn": "生成我的下午3点恢复协议",
    "resultBadge": "第 2 步 • 你的无咖啡因下午3点充电方案",
    "noteTitle": "我预定的下午2:30回血行动",
    "meterLabel": "午后精力稳定度",
    "scriptTitle": "午饭后精力重置锚点句",
    "stepsTitle": "不毁掉今晚睡眠就能战胜午后犯困的3个快招",
    "stickyTitle": "需要柔和棕色白噪音配合10分钟闭眼NSDR小憩吗？",
    "stickySub": "打开免费白噪音自然混音器休息10分钟",
    "stickyBtn": "10分钟休息音 →"
  },
  "ja": {
    "title": "午後3時のエネルギー急落＆10分NSDR回復プラン | DopaBrain",
    "heroTitle": "午後3時の眠気＆10分NSDRリカバリー設計",
    "heroLead": "毎日午後2〜4時にまぶたが重くなりますか？5つの午後の電池切れ要因をローカルで整理し、カフェインに頼らない10分NSDR・採光回復を組めます。",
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
    "metaDesc": "毎日14〜16時に急激な眠気へ襲われますか？体内時計と食後の5大眠気要因を点検し、夜の睡眠を壊さない10分NSDR・日光散歩プランを作ります。",
    "kicker": "エネルギー科学 • 午後3時の壁＆NSDR10分回復",
    "chip1": "5つの低下要因",
    "chip2": "10分NSDR計画",
    "step1Badge": "STEP 1 • 午後14〜16時の眠気パターンを評価（1 = 安定、5 = 急落）",
    "step1Title": "午後の集中力を一気に落としている習慣は何ですか？",
    "step1Sub": "回答とメモはブラウザ内のみに保存され、外部には一切送信されません。",
    "inputLabel": "任意：14:30にカフェインなしで実践する10分の回復アクション（100% ローカル）：",
    "ctaBtn": "午後3時リカバリー手順を作成",
    "resultBadge": "STEP 2 • ノンカフェイン午後3時回復プロトコル",
    "noteTitle": "14:30に予約した私のリフレッシュ",
    "meterLabel": "午後のエネルギー安定度",
    "scriptTitle": "昼食後のリズムリセット合図",
    "stepsTitle": "夜の睡眠を崩さず午後の眠気を抜く3つの方法",
    "stickyTitle": "10分間目を閉じるNSDR休息に穏やかなブラウンノイズを使いますか？",
    "stickySub": "無料のホワイトノイズ・自然音ミキサーを開く",
    "stickyBtn": "10分休息音 →"
  },
  "es": {
    "skip": "Ir a la herramienta",
    "back": "← Wellness Lab",
    "langLabel": "Idioma:",
    "resetBtn": "Reiniciar",
    "storyBtn": "Guardar tarjeta resumen 1080×1920 (PNG)",
    "copyBtn": "Copiar frase",
    "shareBtn": "Compartir herramienta",
    "faqTitle": "Preguntas frecuentes",
    "refTitle": "Marcos psicológicos y referencias",
    "discTitle": "Aviso editorial de autorreflexión:",
    "discText": "Este espacio interactivo es una herramienta educativa de autorreflexión, no diagnóstico clínico ni tratamiento médico.",
    "privacy": "Privacidad",
    "terms": "Términos",
    "copied": "¡Frase copiada!",
    "shared": "¡Enlace copiado!",
    "savedCard": "¡Tarjeta PNG 1080×1920 guardada!",
    "cardIdxLabel": "Índice",
    "cardModeLabel": "Modo",
    "title": "Planificador de Bajón de las 3 PM y Recuperación NSDR 10 Min | DopaBrain",
    "heroTitle": "Planificador de Bajón de las 3 PM y Recuperación NSDR 10 Min",
    "heroLead": "¿Chocas contra un muro cada tarde entre las 2 y las 4 PM? Audita 5 detonantes circadianos y metabólicos en local y arma un reseteo de 10 min sin cafeína.",
    "metaDesc": "¿Te quedas sin energía cada tarde entre las 2 y 4 PM? Evalúa 5 causas circadianas en local y crea un protocolo NSDR o de luz solar de 10 minutos sin cafeína.",
    "kicker": "CIENCIA DE LA ENERGÍA • RECUPERACIÓN 3 PM Y NSDR 10 MIN",
    "chip1": "5 Causas del Bajón",
    "chip2": "Plan NSDR 10 Min",
    "chip3": "100 % Privado (Local)",
    "step1Badge": "PASO 1 • MIDE TU BAJÓN DE ENERGÍA DE 2–4 PM (1 = ESTABLE, 5 = DESPLOME)",
    "step1Title": "¿Qué hace que tu enfoque vespertino caiga en picado?",
    "step1Sub": "Tus respuestas permanecen 100 % privadas en tu navegador; ningún dato sale de aquí.",
    "inputLabel": "Opcional: Mi pausa de recarga de 10 min sin cafeína a las 2:30 PM (100 % local):",
    "ctaBtn": "Crear mi Protocolo de Recuperación de las 3 PM",
    "resultBadge": "PASO 2 • TU PROTOCOLO DE RECARGA SIN CAFEÍNA A LAS 3 PM",
    "noteTitle": "Mi Recarga Programada a las 2:30 PM",
    "meterLabel": "Estabilidad de Energía Vespertina",
    "scriptTitle": "Señal de Reinicio Tras el Almuerzo",
    "stepsTitle": "3 Formas Rápidas de Superar el Bajón Sin Arruinar Tu Sueño Nocturno",
    "stickyTitle": "¿Quieres ruido marrón suave para 10 minutos de descanso NSDR con ojos cerrados?",
    "stickySub": "Abre gratis el Mezclador de Ruido Blanco para descansar 10 min",
    "stickyBtn": "Audio 10m →"
  },
  "pt": {
    "skip": "Ir para a ferramenta",
    "back": "← Wellness Lab",
    "langLabel": "Idioma:",
    "resetBtn": "Redefinir",
    "storyBtn": "Salvar card resumo 1080×1920 (PNG)",
    "copyBtn": "Copiar frase",
    "shareBtn": "Compartilhar",
    "faqTitle": "Perguntas frequentes",
    "refTitle": "Referências psicológicas",
    "discTitle": "Aviso editorial de autorreflexão:",
    "discText": "Este espaço interativo é uma ferramenta educativa de autorreflexão, não diagnóstico clínico ou tratamento médico.",
    "privacy": "Privacidade",
    "terms": "Termos",
    "copied": "Frase copiada!",
    "shared": "Link copiado!",
    "savedCard": "Card PNG 1080×1920 salvo!",
    "cardIdxLabel": "Índice",
    "cardModeLabel": "Modo",
    "title": "Planejador de Queda das 15h e Recuperação NSDR 10 Min | DopaBrain",
    "heroTitle": "Planejador de Queda das 15h e Recuperação NSDR de 10 Min",
    "heroLead": "Sente o foco despencar toda tarde entre 14h e 16h? Audite 5 gatilhos circadianos e metabólicos localmente e crie uma recarga de 10 min sem cafeína.",
    "metaDesc": "Bate um muro toda tarde entre 14h e 16h? Audite 5 causas circadianas localmente e monte um protocolo NSDR ou de luz natural de 10 minutos sem cafeína.",
    "kicker": "CIÊNCIA DA ENERGIA • QUEDA DAS 15H E RECUPERAÇÃO NSDR",
    "chip1": "5 Causas da Queda",
    "chip2": "Plano NSDR 10 Min",
    "chip3": "100 % Privado (Local)",
    "step1Badge": "PASSO 1 • AVALIE SEU PADRÃO DE QUEDA 14H–16H (1 = FIRME, 5 = EXAUSTO)",
    "step1Title": "O que faz sua concentração despencar no meio da tarde?",
    "step1Sub": "Suas respostas ficam 100 % privadas no navegador; nada pessoal é enviado.",
    "inputLabel": "Opcional: Minha pausa de recarga de 10 min sem cafeína às 14h30 (100 % local):",
    "ctaBtn": "Montar Protocolo de Recuperação das 15h",
    "resultBadge": "PASSO 2 • SEU PROTOCOLO DE RECARGA DAS 15H SEM CAFEÍNA",
    "noteTitle": "Minha Recarga Agendada para 14h30",
    "meterLabel": "Estabilidade de Energia à Tarde",
    "scriptTitle": "Sinal de Reset Pós-Almoço",
    "stepsTitle": "3 Formas Rápidas de Vencer o Sono da Tarde Sem Estragar a Noite",
    "stickyTitle": "Quer ruído marrom leve para 10 minutos de NSDR de olhos fechados?",
    "stickySub": "Abra grátis o Mixer de Ruído Branco para descanso de 10 min",
    "stickyBtn": "Som 10m →"
  },
  "de": {
    "title": "15-Uhr-Energietief & 10-Minuten-NSDR-Erholungsplan | DopaBrain",
    "heroTitle": "15-Uhr-Tief & 10-Min-NSDR-Erholungsplan",
    "heroLead": "Fällst du jeden Nachmittag zwischen 14 und 16 Uhr ins Loch? Analysiere 5 Crash-Faktoren lokal für ein koffeinfreies 10-Min-NSDR- oder Tageslicht-Protokoll.",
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
    "metaDesc": "Jeden Nachmittag zwischen 14 und 16 Uhr gegen eine Müdigkeitswand prallen? Prüfe 5 zirkadiane Crash-Treiber lokal für 10 Min. NSDR statt spätem Kaffee.",
    "kicker": "ENERGIE-WISSENSCHAFT • 15-UHR-TIEF & NSDR",
    "chip1": "5 Crash-Treiber",
    "chip2": "10-Min-NSDR-Plan",
    "step1Badge": "SCHRITT 1 • 14–16-UHR-MÜDIGKEIT PRÜFEN (1 = STABIL, 5 = CRASH)",
    "step1Title": "Was lässt deine Nachmittagskonzentration so steil abfallen?",
    "step1Sub": "Alle Antworten bleiben zu 100 % privat und lokal in deinem Browser.",
    "inputLabel": "Optional: Mein koffeinfreier 10-Min-Recharge-Schritt um 14:30 Uhr (100 % lokal):",
    "ctaBtn": "Mein 15-Uhr-Erholungsprotokoll bauen",
    "resultBadge": "SCHRITT 2 • DEIN KOFFEINFREIER NACHMITTAGS-RESET",
    "noteTitle": "Mein geplanter 14:30-Uhr-Reset",
    "meterLabel": "Nachmittags-Energiestabilität",
    "scriptTitle": "Kurzer Anker-Satz nach dem Mittagessen",
    "stepsTitle": "3 schnelle Wege durch das Nachmittagstief ohne Schlafschaden",
    "stickyTitle": "Sanftes Brown Noise für 10 Minuten geschlossene Augen (NSDR)?",
    "stickySub": "Öffne den kostenlosen White-Noise-Mixer für 10 Min. Ruhe",
    "stickyBtn": "10m Ruheklang →"
  },
  "fr": {
    "title": "Protocole Coup de Barre 15h & Pause NSDR 10 Min | DopaBrain",
    "heroTitle": "Protocole Coup de Barre 15h & Pause NSDR 10 Min",
    "heroLead": "Coup de pompe chaque après-midi entre 14h et 16h ? Évaluez 5 déclencheurs circadiens et glycémiques en local pour retrouver de la clarté en 10 min sans café tardif.",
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
    "metaDesc": "Face à un mur de fatigue chaque après-midi entre 14h et 16h ? Auditez 5 facteurs en local et lancez un protocole NSDR ou marche au soleil sans caféine.",
    "kicker": "SCIENCE ÉNERGIE • REPRISE 15H & NSDR 10 MIN",
    "chip1": "5 déclencheurs",
    "chip2": "Pause NSDR 10 min",
    "step1Badge": "ÉTAPE 1 • ÉVALUER LA CHUTE DE 14H–16H (1 = STABLE, 5 = EFFONDREMENT)",
    "step1Title": "Qu’est-ce qui fait plonger votre concentration l’après-midi ?",
    "step1Sub": "Vos réponses restent 100 % locales dans votre navigateur, rien n’est transmis.",
    "inputLabel": "Optionnel : Mon geste recharge de 10 min sans caféine à 14h30 (100 % local) :",
    "ctaBtn": "Créer mon protocole de 15h",
    "resultBadge": "ÉTAPE 2 • VOTRE RECHARGE SANS CAFÉINE DE 15H",
    "noteTitle": "Ma recharge calée à 14h30",
    "meterLabel": "Stabilité d’énergie l’après-midi",
    "scriptTitle": "Phrase d’ancrage post-déjeuner",
    "stepsTitle": "3 gestes rapides pour passer le creux sans gâcher la nuit",
    "stickyTitle": "Un fond doux de bruit brun pour 10 min de NSDR les yeux fermés ?",
    "stickySub": "Ouvrir notre Mixeur Bruit Blanc gratuit pour 10 min",
    "stickyBtn": "Son pause 10m →"
  },
  "ru": {
    "title": "Восстановление после дневного спада в 15:00 и NSDR | DopaBrain",
    "heroTitle": "Восстановление после дневного спада в 15:00 и NSDR",
    "heroLead": "Преодолейте послеобеденную сонливость без позднего кофе за 10 минут отдыха.",
    "back": "← Wellness Lab"
  },
  "hi": {
    "title": "दोपहर 3 बजे की थकान और 10-मिनट NSDR रिकवरी | DopaBrain",
    "heroTitle": "दोपहर 3 बजे की थकान और 10-मिनट NSDR रिकवरी",
    "heroLead": "बिना कॉफी के हल्की सैर और 10-मिनट NSDR विश्राम से दोपहर की सुस्ती दूर करें।",
    "back": "← Wellness Lab"
  },
  "id": {
    "title": "Protokol Pemulihan Lelah Jam 3 Sore & NSDR 10 Menit | DopaBrain",
    "heroTitle": "Protokol Pemulihan Lelah Jam 3 Sore & NSDR 10 Menit",
    "heroLead": "Atasi kantuk setelah makan siang tanpa kopi sore dengan jalan ringan dan NSDR.",
    "back": "← Wellness Lab"
  },
  "tr": {
    "title": "Saat 15 Enerji Düşüşü ve 10 Dk NSDR Toparlanma | DopaBrain",
    "heroTitle": "Saat 15 Enerji Düşüşü ve 10 Dk NSDR Toparlanma",
    "heroLead": "Geç kahve içmeden yürüyüş, gün ışığı ve 10 dk NSDR ile öğleden sonra odağını koruyun.",
    "back": "← Wellness Lab"
  }
};

  var AXES = [
  {
    "id": "carb_heavy_lunch",
    "en": "Refined-Carb Lunch Spike — Pasta, white rice, or sweet drinks with low protein/fiber",
    "ko": "정제 탄수화물 점심 — 단백질·식이섬유 없이 면·빵·달달한 음료 위주 식사",
    "zh": "精制碳水午餐飙升 — 缺蛋白与膳食纤维，全是白面、白米或甜饮",
    "ja": "精製糖質ランチ急騰 — タンパク質・食物繊維なしで麺・白米・甘い飲料中心",
    "de": "Kurzkettiger Carbs-Lunch — Pasta, weißer Reis oder Süßes ohne Eiweiß/Ballaststoffe",
    "fr": "Déjeuner trop glucidique — Pâtes, riz blanc ou boissons sucrées pauvres en protéines/fibres",
    "es": "Pico por carbohidratos refinados — Almuerzo de pasta, arroz blanco o dulces sin proteína ni fibra",
    "pt": "Pico glicêmico no almoço — Massa, arroz branco ou doce sem proteína e fibras"
  },
  {
    "id": "zero_lunch_walk",
    "en": "Desk-Locked Afternoon — Zero 5-minute standing or walking after eating",
    "ko": "식후 바로 착석 — 점심 먹고 5분도 안 걷고 바로 의자에 앉음",
    "zh": "吃完立刻黏回椅子 — 饭后连 5 分钟站立或散步都没走",
    "ja": "食後すぐデスク張り付き — 昼食後に5分も歩かず椅子へ座り込む",
    "de": "Sofort wieder am Schreibtisch — Nach dem Essen keine 5 Minuten Stehen oder Gehen",
    "fr": "Retour immédiat au siège — Zéro 5 minutes de marche ou station debout après le repas",
    "es": "Tarde pegado a la silla — Cero caminata o estar de pie 5 minutos después de comer",
    "pt": "Tarde travada na cadeira — Zero caminhada de 5 minutos após o almoço"
  },
  {
    "id": "heavy_task_at_trough",
    "en": "Wrong Task at 3 PM — Scheduling heavy analytical writing during the natural circadian trough",
    "ko": "오후 3시 고난도 배치 — 생체 리듬 최저점에 가장 무거운 업무를 배치",
    "zh": "在生理低谷硬啃重活 — 偏偏把高难度深度写作排进下午 3 点",
    "ja": "最低谷に重労働配置 — 生体リズムの谷間に最難関の執筆・分析を入れてしまう",
    "de": "Schwere Aufgabe um 15 Uhr — Anspruchsvollstes Schreiben mitten ins biologische Tief legen",
    "fr": "Tâche lourde à 15h — Programmer la rédaction analytique en plein creux circadien",
    "es": "Tarea equivocada a las 3 PM — Programar análisis denso justo en el valle circadiano natural",
    "pt": "Tarefa errada às 15h — Agendar escrita ou análise pesada bem no vale circadiano"
  },
  {
    "id": "scroll_break_trap",
    "en": "Fake Phone Break — Scrolling feeds at lunch instead of letting eyes & mind actually rest",
    "ko": "가짜 스마트폰 휴식 — 쉬는 시간에도 눈과 뇌를 계속 화면에 혹사함",
    "zh": "假性手机“休息” — 午休全在刷信息流，眼睛大脑一刻没停",
    "ja": "偽のスマホ休憩 — 昼休み中タイムラインを見て目と脳を休ませていない",
    "de": "Falsche Handy-Pause — In der Pause durch Feeds scrollen statt Augen & Kopf zu erholen",
    "fr": "Fausse pause écran — Scroller les fils à midi au lieu de reposer yeux et cerveau",
    "es": "Pausa falsa con el móvil — Mirar redes al comer en vez de dejar descansar mente y ojos",
    "pt": "Pausa falsa no celular — Rolar feeds no almoço sem descansar visão nem cérebro"
  },
  {
    "id": "sleep_debt_carryover",
    "en": "Sub-7h Sleep Carryover — Arriving at 2 PM already running on accumulated sleep debt",
    "ko": "수면 부채 누적 — 7시간 미만 수면이 쌓여 오후에 한꺼번에 쏟아짐",
    "zh": "不足 7 小时睡眠欠债 — 带着累计缺觉撑到下午两三点彻底反扑",
    "ja": "7時間未満の睡眠負債 — 積み上がった寝不足が14時台に一気に押し寄せる",
    "de": "Unter-7h-Schlafschuld — Mit aufgestautem Defizit ins 14-Uhr-Fenster starten",
    "fr": "Dette sous 7h de sommeil — Arriver à 14h déjà vidé(e) par le manque de sommeil",
    "es": "Arrastre de menos de 7 h de sueño — Llegar a las 2 PM ya con deuda acumulada",
    "pt": "Dívida de sono (<7h) — Chegar às 14h já rodando no prejuízo acumulado"
  }
];

  var TIERS = {
  "low": {
    "en": {
      "T": "Steep 3 PM Trough — Pair a 10-Min Post-Lunch Walk + 10-Min Eyes-Closed NSDR",
      "D": "Human circadian biology naturally includes a mild alertness dip ~7–8 hours after waking—amplified sharply by high-glycemic lunches. A 10-minute post-meal walk flattens glucose swings, and 10 minutes of Non-Sleep Deep Rest (NSDR) restores alertness without late caffeine.",
      "S": "\"Ten minutes of sunlight after lunch + ten minutes of eyes-closed quiet beats a 3 PM double espresso.\"",
      "L": [
        "Eat protein/greens first at lunch and take a brisk 8–10 minute walk right afterward.",
        "If drowsiness hits around 2:30 PM, close your eyes for 10 minutes of slow exhales (no phone, max 20 min).",
        "Move light admin, replies, or collaborative calls into the 2:30–4:00 PM trough and keep deep work in the morning."
      ]
    },
    "ko": {
      "T": "오후 급락 큼 — 식후 10분 걷기 + 10분 눈 감기 NSDR 휴식으로 리듬을 되살리세요",
      "D": "인간의 일주기 리듬은 기상 후 7~8시간 뒤에 자연스러운 졸음 골짜기가 오며, 고혈당 점심이 이를 증폭시킵니다. 식후 10분 걷기로 혈당을 완만하게 만들고, 10분 눈 감고 쉬는 NSDR 휴식을 쓰면 커피 없이도 오후가 맑아집니다.",
      "S": "\"식후 10분 햇빛 걷기와 10분 눈 감은 정적이 오후 3시 에스프레소 두 잔보다 낫다.\"",
      "L": [
        "점심에 단백질·채소를 먼저 먹고 식후 8~10분간 가볍게 걸어 혈당 급락을 막으세요.",
        "오후 2시 30분에 졸음이 오면 폰을 덮고 10분간 눈을 감고 길게 숨을 내쉬세요(최대 20분).",
        "오후 2시 반~4시엔 가벼운 소통·정리 업무를 배치하고 고난도 작업은 오전에 두세요."
      ]
    },
    "zh": {
      "T": "午后断崖明显 — 立刻搭配“餐后10分钟快走 + 10分钟闭眼NSDR”",
      "D": "人体生物钟在醒后 7～8 小时天然有一道轻微清醒低谷，高升糖午餐更会成倍放大。饭后轻走 10 分钟可稳住血糖波峰，10 分钟非睡眠深度休息(NSDR)则无需晚间咖啡即可刷新清醒度。",
      "S": "“饭后 10 分钟阳光快走 + 10 分钟闭眼静休，远胜下午三点的双份浓缩咖啡。”",
      "L": [
        "午餐优先吃蛋白质和绿叶菜，饭后紧接着户外轻走 8～10 分钟。",
        "下午 2:30 困意来袭时盖上手机闭眼慢呼气 10 分钟（严格不超过 20 分钟）。",
        "把轻回复、沟通碰头会放进 2:30–4:00 窗口，把高难度创作留给早晨。"
      ]
    },
    "ja": {
      "T": "15時の谷が深い状態 — 「食後10分散歩 ＋ 10分閉眼NSDR」を組み合わせよう",
      "D": "起床後7〜8時間頃に自然な眠気の谷が訪れ、糖質中心のランチで急拡大します。食後10分散歩で血糖スパイクを緩め、10分のNSDR（非睡眠深休息）で夜の睡眠を守りつつ回復しましょう。",
      "S": "「食後10分の日光散歩と10分の閉眼静寂は、15時のエスプレッソ2杯に勝る。」",
      "L": [
        "昼食はタンパク質と野菜を先に食べ、直後に8〜10分ほど軽快に歩く。",
        "14:30に眠気が出たらスマホを伏せ、目を閉じて長い吐息を10分行う（最大20分まで）。",
        "14:30〜16:00は連絡や軽い会議を置き、深い思考業務は午前に配置する。"
      ]
    },
    "de": {
      "T": "Steiles 15-Uhr-Tief — 10 Min. Gehen nach dem Essen + 10 Min. NSDR koppeln",
      "D": "7–8 Stunden nach dem Aufwachen entsteht ein biologisches Tief, verstärkt durch schnelle Kohlenhydrate. 10 Min. Gehen glätten den Blutzucker; 10 Min. NSDR erfrischen ohne spätes Koffein.",
      "S": "„Zehn Minuten Sonnenlicht nach dem Essen plus zehn Minuten Augenruhe schlagen jeden 15-Uhr-Espresso.“",
      "L": [
        "Iss mittags Protein/Grünzeug zuerst und gehe danach direkt 8–10 Minuten zügig spazieren.",
        "Schließe um 14:30 Uhr 10 Minuten lang die Augen mit ruhigen Ausatemzügen (Handy aus, max. 20 Min.).",
        "Lege leichte Mails oder Calls auf 14:30–16:00 Uhr und tiefe Arbeit auf den Vormittag."
      ]
    },
    "fr": {
      "T": "Creux marqué à 15h — Associez 10 min de marche post-repas + 10 min NSDR",
      "D": "Notre rythme circadien crée un creux naturel 7 à 8 h après le réveil, amplifié par un repas très glucidique. 10 min de marche lissent la glycémie et 10 min de NSDR rechargent sans caféine.",
      "S": "« Dix minutes de lumière extérieure après le repas + dix minutes les yeux fermés battent deux cafés à 15h. »",
      "L": [
        "Mangez d’abord protéines et légumes à midi puis marchez 8 à 10 min aussitôt.",
        "Si le coup de barre arrive vers 14h30, fermez les yeux 10 min avec expirations lentes (max 20 min).",
        "Placez tâches légères ou appels de 14h30 à 16h et gardez le travail profond le matin."
      ]
    },
    "es": {
      "T": "Bajón profundo a las 3 PM — Une 10 min de caminata + 10 min de NSDR ojos cerrados",
      "D": "La biología circadiana produce un descenso natural de alerta 7–8 horas tras despertar, amplificado por almuerzos altos en carbohidratos. Caminar 10 minutos aplana la glucosa y 10 minutos de descanso profundo sin sueño (NSDR) restauran la mente sin cafeína tardía.",
      "S": "«Diez minutos de luz solar tras comer más diez minutos en silencio con ojos cerrados rinden más que un café doble a las 3 PM.»",
      "L": [
        "Prioriza proteína y verdura al almorzar y camina a paso ágil 8–10 minutos justo después.",
        "Si llega el sueño sobre las 2:30 PM, cierra los ojos 10 minutos exhalando lento (sin móvil, máximo 20 min).",
        "Mueve tareas ligeras, respuestas o llamadas al tramo 2:30–4:00 PM y deja el trabajo profundo para la mañana."
      ]
    },
    "pt": {
      "T": "Queda forte às 15h — Combine 10 min de caminhada pós-almoço + 10 min de NSDR",
      "D": "O ritmo circadiano traz uma queda natural de alerta 7–8 horas após acordar, ampliada por carboidratos simples. Caminhar 10 min estabiliza a glicose e 10 min de NSDR recuperam o foco sem cafeína tardia.",
      "S": "«Dez minutos de luz natural após o almoço mais dez minutos de olhos fechados valem mais que um café duplo às 15h.»",
      "L": [
        "Coma proteína e folhas primeiro no almoço e caminhe em passo leve por 8–10 minutos logo depois.",
        "Se o sono bater perto das 14h30, feche os olhos por 10 minutos expirando devagar (sem celular, máximo 20 min).",
        "Deixe respostas leves e reuniões para a faixa das 14h30–16h e guarde foco pesado para a manhã."
      ]
    }
  },
  "mid": {
    "en": {
      "T": "Mild Afternoon Dip — Add Protein Balance & a 5-Minute Outdoor Reset",
      "D": "Your baseline energy holds well; brief afternoon daylight and water keep your late-afternoon focus crisp.",
      "S": "\"Step outside for 5 minutes of sky light and water at 2:30 PM.\"",
      "L": [
        "Add protein or nuts to lunch to steady afternoon glucose.",
        "Step outside or near a bright window for 5 minutes at 2:30 PM.",
        "Stand up for 15 minutes during afternoon check-ins."
      ]
    },
    "ko": {
      "T": "가벼운 식곤증 — 점심 단백질 보강 + 5분 야외 바람 쐬기면 충분합니다",
      "D": "기초 체력은 탄탄합니다. 짧은 오후 햇빛과 시원한 물 한 컵만 더해도 퇴근 전까지 집중이 깔끔히 이어집니다.",
      "S": "\"오후 2시 30분, 5분 바깥 하늘 보기와 물 한 컵.\"",
      "L": [
        "점심에 단백질이나 견과류를 곁들여 오후 혈당을 안정화하세요.",
        "오후 2시 30분에 5분간 바깥이나 밝은 창가에서 눈을 쉬게 하세요.",
        "오후 회의나 정리 업무 중 15분은 서서 진행해 보세요."
      ]
    },
    "zh": {
      "T": "轻度午后小困 — 午餐加一点蛋白质 + 5 分钟户外自然光",
      "D": "你的基础精力维持得不错；下午补充短时日光和喝水就能一路清爽到下班。",
      "S": "“下午 2:30 去窗边或门外看 5 分钟天光、喝一大口水。”",
      "L": [
        "午餐添份优质蛋白或几颗坚果稳住午后血糖。",
        "下午 2:30 到室外或敞亮窗前停顿 5 分钟放松视觉。",
        "下午碰头交流时试着站立 15 分钟提神。"
      ]
    },
    "ja": {
      "T": "軽度の午後の眠気 — 昼のタンパク質補給 ＋ 5分の屋外リセットで十分",
      "D": "基礎体力は安定しています。午後の短い自然光と水分補給で終業まで明晰さを保てます。",
      "S": "「14時30分に5分だけ外光と水を一杯取り入れよう。」",
      "L": [
        "昼食にタンパク質やナッツを少し足して午後の血糖値を安定させる。",
        "14:30に5分間だけ外か明るい窓際で目を休める。",
        "午後の確認会議や作業の15分間は立って行ってみる。"
      ]
    },
    "de": {
      "T": "Mildes Nachmittagstief — Etwas Eiweiß & 5-Minuten-Tageslicht-Pause",
      "D": "Deine Grundenergie hält gut; kurzes Tageslicht und Wasser am Nachmittag halten den Fokus scharf.",
      "S": "„Um 14:30 Uhr 5 Minuten ans Tageslicht treten und ein Glas Wasser trinken.“",
      "L": [
        "Ergänze beim Mittagessen etwas Eiweiß oder Nüsse für ruhigen Blutzucker.",
        "Tritt um 14:30 Uhr 5 Minuten vor die Tür oder ans helle Fenster.",
        "Stehe bei Nachmittags-Check-ins für 15 Minuten kurz auf."
      ]
    },
    "fr": {
      "T": "Léger creux de 15h — Ajoutez un peu de protéines + 5 min dehors",
      "D": "Votre énergie de base tient bien ; un peu de lumière du jour et d’eau l’après-midi maintiendront la netteté.",
      "S": "« Sortir 5 minutes à la lumière du jour avec un verre d’eau à 14h30. »",
      "L": [
        "Ajoutez protéines ou noix le midi pour lisser la glycémie.",
        "Prenez 5 minutes dehors ou près d’une fenêtre lumineuse à 14h30.",
        "Tenez-vous debout 15 minutes lors d’un point d’après-midi."
      ]
    },
    "es": {
      "T": "Descenso vespertino leve — Suma proteína y 5 minutos de aire libre",
      "D": "Tu energía base se sostiene bien; un poco de luz natural y agua por la tarde mantienen la mente nítida.",
      "S": "«Salgo 5 minutos a ver luz natural y tomo agua a las 2:30 PM.»",
      "L": [
        "Añade proteína o frutos secos al almuerzo para estabilizar la tarde.",
        "Asómate afuera o junto a una ventana iluminada 5 minutos a las 2:30 PM.",
        "Trabaja de pie 15 minutos durante revisiones de la tarde."
      ]
    },
    "pt": {
      "T": "Queda leve à tarde — Adicione proteína e 5 minutos ao ar livre",
      "D": "Sua energia base aguenta bem; um pouco de luz natural e água à tarde mantêm o foco nítido.",
      "S": "«Saio 5 minutos para ver a luz do dia e tomo água às 14h30.»",
      "L": [
        "Inclua proteína ou castanhas no almoço para estabilizar a energia.",
        "Vá para fora ou perto de uma janela clara por 5 minutos às 14h30.",
        "Fique em pé por 15 minutos durante reuniões ou revisões da tarde."
      ]
    }
  },
  "high": {
    "en": {
      "T": "Steady All-Day Energy — Smooth Circadian Alignment",
      "D": "Your sleep, nutrition, and task timing support steady afternoon vitality without relying on late stimulants.",
      "S": "\"Work with my biological rhythm instead of fighting it.\"",
      "L": [
        "Keep protecting 7.5+ hours of consistent sleep.",
        "Continue pairing deep thinking with your peak morning energy.",
        "Enjoy caffeine-free afternoon hydration."
      ]
    },
    "ko": {
      "T": "하루 종일 안정적인 에너지 — 훌륭한 생체 리듬 균형입니다",
      "D": "수면·식사·업무 배치가 생체 리듬과 아주 잘 맞물려 있습니다. 지금의 리듬을 유지하세요.",
      "S": "\"생체 리듬과 싸우지 않고 리듬에 올라타 일한다.\"",
      "L": [
        "7시간 30분 이상의 일정한 수면 리듬을 계속 지켜 나가세요.",
        "핵심 사고 업무는 가장 맑은 오전 시간대에 계속 배치하세요.",
        "오후에는 카페인 없는 수분 보충을 유지하세요."
      ]
    },
    "zh": {
      "T": "全天稳健精力流 — 昼夜节律协调一致",
      "D": "你的睡眠、饮食与精力错峰排程协调得很稳，完全无需靠傍晚刺激物硬撑。",
      "S": "“顺着生理节律的浪潮工作，而非跟身体对抗。”",
      "L": [
        "继续守护每晚 7.5 小时以上规律睡眠。",
        "持续把需要深度思考的事放在早上高峰状态。",
        "下午只补不含咖啡因的温水或花草茶。"
      ]
    },
    "ja": {
      "T": "一日中安定したエネルギー — 理想的な体内リズム調和",
      "D": "睡眠・食事・業務配分が生体リズムとよく噛み合い、遅いカフェインなしでも持続しています。",
      "S": "「生体リズムと戦わず、その波に乗ってスマートに働く。」",
      "L": [
        "引き続き7時間半前後の規則正しい睡眠を守り続ける。",
        "深い思考タスクを午前中のピーク時間帯に置き続ける。",
        "午後はノンカフェインの水分補給で軽やかに過ごす。"
      ]
    },
    "de": {
      "T": "Konstante Tagesenergie — Sauberer zirkadianer Einklang",
      "D": "Schlaf, Mahlzeiten und Aufgabenplanung stützen stabile Nachmittagskraft ganz ohne späte Stimulanzien.",
      "S": "„Ich arbeite mit meinem biologischen Rhythmus statt gegen ihn.“",
      "L": [
        "Schütze weiterhin rund 7,5+ Stunden verlässlichen Schlaf.",
        "Lege anspruchsvolles Denken weiter in deine wachen Vormittagsstunden.",
        "Bleibe nachmittags entspannt bei koffeinfreien Getränken."
      ]
    },
    "fr": {
      "T": "Énergie constante — Bel alignement circadien sur la journée",
      "D": "Sommeil, nutrition et découpage des tâches soutiennent votre tonus l’après-midi sans café tardif.",
      "S": "« Travailler dans le sens de mon rythme biologique plutôt que contre lui. »",
      "L": [
        "Préservez vos nuits régulières d’environ 7h30+.",
        "Gardez la réflexion exigeante sur votre pic matinal.",
        "Hydratez-vous l’après-midi sans caféine."
      ]
    },
    "es": {
      "T": "Energía estable todo el día — Buena sintonía circadiana",
      "D": "Tu descanso, alimentación y horarios respaldan la vitalidad vespertina sin recurrir a estimulantes tarde.",
      "S": "«Trabajo a favor de mi ritmo biológico en lugar de luchar contra él.»",
      "L": [
        "Sigue protegiendo 7,5+ horas regulares de sueño.",
        "Continúa uniendo el análisis profundo con tu pico matinal.",
        "Mantén hidratación libre de cafeína por la tarde."
      ]
    },
    "pt": {
      "T": "Energia estável o dia todo — Ótimo alinhamento circadiano",
      "D": "Seu sono, alimentação e horários sustentam vitalidade à tarde sem depender de estimulantes tardios.",
      "S": "«Trabalho junto com meu ritmo biológico em vez de brigar contra ele.»",
      "L": [
        "Continue protegendo 7,5+ horas consistentes de sono.",
        "Siga combinando tarefas complexas com seu pico da manhã.",
        "Hidrate-se sem cafeína no período da tarde."
      ]
    }
  }
};

  var STORAGE_KEY = "dopabrain_afternoon_slump_recovery_v1";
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
      window.gtag('event', "afternoon_slump_recovery_complete", {
        tool_slug: "afternoon-slump-recovery-protocol",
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
      var shareUrl = "https://dopabrain.com/portal/tools/afternoon-slump-recovery-protocol.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
      }
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute();
      var tObj = pickTier(res.tier);
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "afternoon-slump-recovery-protocol",
        filename: "dopabrain-afternoon-slump-recovery-protocol-card.png",
        badge: t('kicker'),
        headline: tObj.T,
        subtitle: t('meterLabel') + ': ' + res.pct + '%',
        metrics: [
          { label: t('cardIdxLabel') || 'Index', value: res.pct + '%' },
          { label: t('cardModeLabel') || 'Mode', value: res.band.toUpperCase() }
        ],
        quote: tObj.S,
        accent: "#14b8a6",
        accent2: "#f59e0b"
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
