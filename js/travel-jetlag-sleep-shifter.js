/* Jet Lag & Time-Zone Circadian Shift Planner
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "Jet Lag & Time-Zone Circadian Shift Planner | DopaBrain",
    "metaDesc": "Dreading 3 days of groggy afternoons and 4 AM hotel wakeups after an international flight? Audit 5 jet-lag multipliers locally and map your arrival-day light and meal cues.",
    "kicker": "TIME-ZONE TRAVEL • LIGHT & MELATONIN TIMING",
    "heroTitle": "Jet Lag & Time-Zone Circadian Shift Planner",
    "heroLead": "Dreading 3 days of groggy afternoons and 4 AM hotel wakeups after an international flight? Audit 5 jet-lag multipliers locally and map your arrival-day light and meal cues.",
    "chip1": "5 Jet-Lag Factors",
    "chip2": "Light-Cue Plan",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • CHECK YOUR TRIP’S JET-LAG INTENSITY (1 = MILD, 5 = INTENSE)",
    "step1Title": "Which travel factors will challenge your body clock most?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: Destination local breakfast & outdoor sunlight anchor time on Day 1 (100% local):",
    "ctaBtn": "Build My Jet-Lag Shift Plan",
    "resultBadge": "STEP 2 • YOUR TIME-ZONE CIRCADIAN RESET PROTOCOL",
    "noteTitle": "Day-1 Local Light & Meal Anchor",
    "meterLabel": "Circadian Adaptation Readiness",
    "scriptTitle": "Arrival-Day Energy Pacing Cue",
    "stepsTitle": "3 Proven Moves to Cut Jet Lag in Half",
    "stickyTitle": "Sleeping in an unfamiliar noisy hotel room tonight?",
    "stickySub": "Open the free White Noise Mixer for steady travel sleep",
    "stickyBtn": "Hotel Sleep →",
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
    "title": "시차 적응·해외 비행 빛 노출 & 수면 시프트 플래너 | DopaBrain",
    "metaDesc": "장거리 비행 후 사흘 내내 오후 졸음과 새벽 4시 기상에 시달리나요? 5가지 시차 악화 요인을 점검하고 도착 첫날의 빛·식사·수면 타이밍을 설계하세요.",
    "kicker": "해외여행 시차 적응 · 빛·수면 시프트 플래너",
    "heroTitle": "시차 적응·해외 비행 빛 노출 & 수면 시프트 플래너",
    "heroLead": "장거리 비행 후 사흘 내내 오후 졸음과 새벽 4시 기상에 시달리나요? 5가지 시차 악화 요인을 점검하고 도착 첫날의 빛·식사·수면 타이밍을 설계하세요.",
    "chip1": "5가지 시차 요인",
    "chip2": "도착일 빛 플랜",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 이번 여행의 시차 강도 점검 (1 = 가벼움, 5 = 매우 큼)",
    "step1Title": "이번 이동에서 생체시계를 가장 크게 흔들 요인은 무엇인가요?",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
    "inputLabel": "선택: 도착 첫날 현지 아침 식사 및 야외 햇빛 산책 목표 시각 (100% 로컬):",
    "ctaBtn": "내 시차 적응 빛·수면 플랜 보기",
    "resultBadge": "2단계 • 현지 시차 빠른 적응 프로토콜",
    "noteTitle": "도착 1일 차 현지 햇빛·식사 앵커",
    "meterLabel": "시차 적응 준비도 지수",
    "scriptTitle": "도착 첫날 컨디션 조절 문장",
    "stepsTitle": "시차 적응 기간을 절반으로 줄이는 3단계",
    "stickyTitle": "낯선 호텔 객실 소음 때문에 잠들기 어려우신가요?",
    "stickySub": "무료 화이트노이즈 믹서로 낯선 공간에서도 편안한 숙면",
    "stickyBtn": "여행 숙면 →",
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
    "title": "长途跨时区飞行倒时差光照与睡眠校准器 | DopaBrain",
    "heroTitle": "长途跨时区飞行倒时差光照与睡眠校准器",
    "heroLead": "飞完跨洋航班总是半夜醒、白天晕？本地排查向东飞时差、红眼缺觉、酒店下午大睡等5大元凶，拿一张落地第1天阳光与餐饮精准倒时差指南。",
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
    "metaDesc": "怕死落地后连续三天下午犯困、凌晨4点在酒店清醒瞪眼？本地评估5大跨时区时差放大因素，定制到达第一天的户外阳光、进食与小睡配速表。",
    "kicker": "跨时区旅行 • 阳光、褪黑素与时差生物钟调整",
    "chip1": "5大时差推手",
    "chip2": "第1天阳光方案",
    "step1Badge": "第 1 步 • 评估本次行程的时差冲击强度（1 = 轻微，5 = 剧烈跨洲）",
    "step1Title": "这次旅途中最容易彻底打乱你体内生物钟的会是什么？",
    "step1Sub": "全部评估与当地行程锚点100%保留本地浏览器。",
    "inputLabel": "选填：落地第一天目的地当地时间早餐 & 户外晒太阳的锚定时刻（100%本地）：",
    "ctaBtn": "生成我的倒时差日光校准表",
    "resultBadge": "第 2 步 • 你的跨时区快速适应校准协议",
    "noteTitle": "落地第1天当地阳光与三餐锚点",
    "meterLabel": "生物钟跨区适应就绪度",
    "scriptTitle": "到达首日的体力保存与精力配速口诀",
    "stepsTitle": "让倒时差适应天数直接减半的3条黄金招式",
    "stickyTitle": "今晚住在陌生嘈杂的酒店房间，担心隔音不好睡不踏实吗？",
    "stickySub": "打开免费白噪音与自然风声掩蔽陌生杂音",
    "stickyBtn": "酒店助眠 →"
  },
  "ja": {
    "title": "海外旅行・時差ボケ（ジェットラグ）光露出＆睡眠シフト設計 | DopaBrain",
    "heroTitle": "時差ボケ対策＆到着日サーカディアンシフト設計",
    "heroLead": "東向きフライトや現地16時のドカ寝で時差ボケが長引いていませんか？5つの時差増幅要因をローカル診断し、初日から現地の朝に体を合わせる手順を作成します。",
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
    "metaDesc": "長距離フライト後に3日間も午後の強い眠気と朝4時のホテル覚醒に苦しみませんか？5つの時差悪化要因を点検し、到着初日の日光・食事・仮眠計画を最適化します。",
    "kicker": "タイムゾーン移動 • 光＆食事の体内時計シフト",
    "chip1": "5つの時差要因",
    "chip2": "到着日の光プラン",
    "step1Badge": "STEP 1 • 今回の旅の時差インパクトを評価（1 = 軽微、5 = 激しい）",
    "step1Title": "今回のフライトで最も体内時計を大きく揺さぶりそうな要因は何ですか？",
    "step1Sub": "回答や到着地スケジュールはブラウザ内のみに保存され外部送信されません。",
    "inputLabel": "任意：到着1日目に現地の朝ごはん＆外の日光を浴びる目標時刻（100% ローカル）：",
    "ctaBtn": "時差ボケ最短リセット計画を作る",
    "resultBadge": "STEP 2 • 現地時間へ素早く合わせるサーカディアン調整手順",
    "noteTitle": "到着初日の現地光＆食事アンカー",
    "meterLabel": "時差適応準備スコア",
    "scriptTitle": "到着初日を乗り切るエネルギー配分の合言葉",
    "stepsTitle": "時差ボケの日数を半分に縮める3つの実証テクニック",
    "stickyTitle": "今夜、慣れない騒がしいホテルの部屋で眠りづらくはありませんか？",
    "stickySub": "無料のホワイトノイズ・ミキサーで安定の旅睡眠",
    "stickyBtn": "ホテル安眠 →"
  },
  "es": {
    "title": "Planificador Circadiano de Jet Lag y Cambio de Huso Horario | DopaBrain",
    "metaDesc": "¿Temes pasar 3 días aturdido y despertar a las 4 AM tras un vuelo internacional? Evalúa 5 multiplicadores de jet lag en local y organiza luz solar y comidas del Día 1.",
    "kicker": "VIAJES DE HUSO HORARIO • LUZ Y MELATONINA",
    "heroTitle": "Planificador Circadiano de Jet Lag y Cambio Horario",
    "heroLead": "¿Quieres evitar 3 días de niebla mental y despertarte a las 4 AM en el hotel? Audita 5 multiplicadores de jet lag en tu navegador y ajusta luz y comidas desde el aterrizaje.",
    "chip1": "5 Factores de Jet Lag",
    "chip2": "Plan de Luz Solar",
    "chip3": "100% Privado (Local)",
    "step1Badge": "PASO 1 • MIDE LA INTENSIDAD DEL JET LAG (1 = SUAVE, 5 = INTENSO)",
    "step1Title": "¿Qué factores del viaje exigirán más a tu reloj biológico?",
    "step1Sub": "Todas tus respuestas permanecen 100% privadas en tu navegador local; ningún dato personal sale del dispositivo.",
    "inputLabel": "Opcional: Hora local de desayuno y sol al aire libre en destino el Día 1 (100% local):",
    "ctaBtn": "Crear Mi Plan Contra el Jet Lag",
    "resultBadge": "PASO 2 • TU PROTOCOLO DE ADAPTACIÓN DE HUSO HORARIO",
    "noteTitle": "Ancla de Luz y Comida Local Día 1",
    "meterLabel": "Preparación de Adaptación Circadiana",
    "scriptTitle": "Regla de Ritmo de Energía al Aterrizar",
    "stepsTitle": "3 Pasos Comprobados para Reducir el Jet Lag a la Mitad",
    "stickyTitle": "¿Duermes esta noche en una habitación de hotel ruidosa?",
    "stickySub": "Abre gratis el Mezclador de Ruido Blanco para viajes",
    "stickyBtn": "Sueño en Hotel →",
    "skip": "Ir a la herramienta",
    "back": "← Laboratorio de Bienestar Mental",
    "langLabel": "Idioma:",
    "resetBtn": "Reiniciar",
    "storyBtn": "Guardar Tarjeta Resumen 1080×1920 (PNG)",
    "copyBtn": "Copiar Guion",
    "shareBtn": "Compartir Herramienta",
    "faqTitle": "Preguntas Frecuentes",
    "refTitle": "Marcos Psicológicos y Referencias",
    "discTitle": "Aviso Editorial de Autorreflexión:",
    "discText": "Este espacio interactivo es una herramienta educativa de autorreflexión y no sustituye diagnóstico clínico ni tratamiento médico.",
    "privacy": "Política de Privacidad",
    "terms": "Términos",
    "copied": "¡Guion del plan copiado!",
    "shared": "¡Enlace de la herramienta copiado!",
    "savedCard": "¡Tarjeta PNG 1080×1920 guardada!",
    "cardIdxLabel": "Índice",
    "cardModeLabel": "Modo"
  },
  "pt": {
    "title": "Planejador Circadiano de Jet Lag e Mudança de Fuso Horário | DopaBrain",
    "metaDesc": "Receio de passar 3 dias grogue e acordar às 4h no hotel após voo internacional? Avalie 5 multiplicadores de jet lag localmente e organize luz solar e refeições do Dia 1.",
    "kicker": "VIAGENS DE FUSO HORÁRIO • LUZ E MELATONINA",
    "heroTitle": "Planejador Circadiano de Jet Lag e Mudança de Fuso",
    "heroLead": "Quer evitar 3 dias de névoa mental e acordar às 4h da manhã após pousar? Audite 5 multiplicadores de jet lag no navegador e alinhe luz natural e refeições locais.",
    "chip1": "5 Fatores de Jet Lag",
    "chip2": "Plano de Luz Solar",
    "chip3": "100% Privado (Local)",
    "step1Badge": "PASSO 1 • MEÇA A INTENSIDADE DO JET LAG (1 = LEVE, 5 = INTENSO)",
    "step1Title": "Quais fatores da viagem vão exigir mais do seu relógio biológico?",
    "step1Sub": "Todas as suas respostas ficam 100% privadas no navegador local; nenhum dado pessoal sai do dispositivo.",
    "inputLabel": "Opcional: Horário local do café e sol ao ar livre no destino no Dia 1 (100% local):",
    "ctaBtn": "Montar Meu Plano Anti-Jet Lag",
    "resultBadge": "PASSO 2 • SEU PROTOCOLO DE ADAPTAÇÃO DE FUSO",
    "noteTitle": "Âncora de Luz e Refeição Local Dia 1",
    "meterLabel": "Prontidão Circadiana de Adaptação",
    "scriptTitle": "Regra de Ritmo de Energia na Chegada",
    "stepsTitle": "3 Passos Comprovados para Cortar o Jet Lag pela Metade",
    "stickyTitle": "Vai dormir hoje em um quarto de hotel barulhento ou estranho?",
    "stickySub": "Abra grátis o Mixer de Ruído Branco para viagens",
    "stickyBtn": "Sono em Hotel →",
    "skip": "Ir para a ferramenta",
    "back": "← Laboratório de Bem-Estar Mental",
    "langLabel": "Idioma:",
    "resetBtn": "Reiniciar",
    "storyBtn": "Salvar Cartão Resumo 1080×1920 (PNG)",
    "copyBtn": "Copiar Roteiro",
    "shareBtn": "Compartilhar Ferramenta",
    "faqTitle": "Perguntas Frequentes",
    "refTitle": "Modelos Psicológicos e Referências",
    "discTitle": "Nota Editorial de Autorreflexão:",
    "discText": "Este espaço interativo é uma ferramenta educativa de autorreflexão e não substitui diagnóstico clínico ou tratamento médico.",
    "privacy": "Política de Privacidade",
    "terms": "Termos",
    "copied": "Roteiro do plano copiado!",
    "shared": "Link da ferramenta copiado!",
    "savedCard": "Cartão PNG 1080×1920 salvo!",
    "cardIdxLabel": "Índice",
    "cardModeLabel": "Modo"
  },
  "de": {
    "title": "Jetlag & Zeitzonenwechsel: Licht- & Schlaf-Planer | DopaBrain",
    "heroTitle": "Jetlag- & Zeitzonen-Uhr-Planer für Tag 1",
    "heroLead": "Ostflug, wenig Kabinenschlaf oder der 3-Stunden-Hotel-Crash um 16 Uhr? Prüfe 5 typische Jetlag-Treiber lokal für einen schnellen, frischen Ankommens-Rhythmus.",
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
    "metaDesc": "3 Tage Nachmittagstief und um 4 Uhr morgens wach im Hotelbett? Prüfe 5 Jetlag-Verstärker lokal und plane Licht, Mahlzeiten & Kurz-Nap für Ankunftstag 1.",
    "kicker": "ZEITZONEN-REISE • LICHT- & MELATONIN-TIMING",
    "chip1": "5 Jetlag-Faktoren",
    "chip2": "Tag-1-Lichtplan",
    "step1Badge": "SCHRITT 1 • JETLAG-INTENSITÄT DER REISE PRÜFEN (1 = MILD, 5 = STARK)",
    "step1Title": "Welche Faktoren fordern deine innere Uhr auf dieser Reise besonders heraus?",
    "step1Sub": "Alle Eingaben bleiben zu 100 % privat und lokal in deinem Browser.",
    "inputLabel": "Optional: Ortszeit am Ziel für mein Tag-1-Frühstück & Sonnenlicht-Fenster (100 % lokal):",
    "ctaBtn": "Meinen Jetlag-Anpassungsplan bauen",
    "resultBadge": "SCHRITT 2 • DEIN ZEITZONEN-RESET-PROTOKOLL",
    "noteTitle": "Mein Tag-1-Licht- & Mahlzeiten-Anker",
    "meterLabel": "Anpassungs-Bereitschaft",
    "scriptTitle": "Energie-Leitsatz für den Ankunftstag",
    "stepsTitle": "3 erprobte Schritte, die Jetlag glatt halbieren",
    "stickyTitle": "Heute Nacht in einem ungewohnten, hellhörigen Hotelzimmer schlafen?",
    "stickySub": "Kostenlosen White-Noise-Mixer für ruhigen Reiseschlaf öffnen",
    "stickyBtn": "Hotel-Schlaf →"
  },
  "fr": {
    "title": "Décalage Horaire (Jetlag) : Plan Lumière & Sommeil | DopaBrain",
    "heroTitle": "Planificateur Anti-Jetlag & Recalage Horaire",
    "heroLead": "Vol vers l’est ou sieste fatale de 3h à 16h à l’arrivée ? Identifiez 5 multiplicateurs de jetlag en local pour synchroniser votre horloge dès le premier matin sur place.",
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
    "metaDesc": "Trois jours de brouillard l’après-midi et réveil à 4h à l’hôtel après un long-courrier ? Auditez 5 facteurs aggravants en local et calez lumière et repas dès le Jour 1.",
    "kicker": "VOYAGE LONG-COURRIER • TIMING LUMIÈRE & REPAS",
    "chip1": "5 facteurs jetlag",
    "chip2": "Plan lumière Jour 1",
    "step1Badge": "ÉTAPE 1 • ÉVALUER L’INTENSITÉ DU DÉCALAGE (1 = LÉGER, 5 = FORT)",
    "step1Title": "Quels paramètres du voyage bousculent le plus votre horloge interne ?",
    "step1Sub": "Vos horaires restent 100 % locaux dans votre navigateur, rien n’est transmis.",
    "inputLabel": "Optionnel : Heure locale cible pour mon petit-déjeuner et soleil du Jour 1 (100 % local) :",
    "ctaBtn": "Créer mon plan anti-jetlag",
    "resultBadge": "ÉTAPE 2 • VOTRE PROTOCOLE DE RECALAGE HORAIRE",
    "noteTitle": "Mon repère lumière & repas Jour 1",
    "meterLabel": "Préparation au recalage horaire",
    "scriptTitle": "Règle d’allure pour le jour d’arrivée",
    "stepsTitle": "3 gestes prouvés pour diviser la durée du jetlag par deux",
    "stickyTitle": "Vous dormez ce soir dans une chambre d’hôtel bruyante ou inhabituelle ?",
    "stickySub": "Ouvrir notre Mixeur Bruit Blanc gratuit pour voyager serein",
    "stickyBtn": "Sommeil hôtel →"
  },
  "ru": {
    "title": "План адаптации к джетлагу и часовым поясам | DopaBrain",
    "heroTitle": "План адаптации к джетлагу и часовым поясам",
    "heroLead": "Настройте дневной свет, питание и лимит сна 25 минут для быстрого выхода из джетлага.",
    "back": "← Wellness Lab"
  },
  "hi": {
    "title": "जेट लैग व टाइम-ज़ोन स्लीप शिफ्टर | DopaBrain",
    "heroTitle": "जेट लैग व टाइम-ज़ोन स्लीप शिफ्टर",
    "heroLead": "यात्रा के पहले दिन धूप, भोजन और 25-मिनट नैप नियम से जेट लैग आधा करें।",
    "back": "← Wellness Lab"
  },
  "id": {
    "title": "Perencana Reset Jet Lag & Zona Waktu | DopaBrain",
    "heroTitle": "Perencana Reset Jet Lag & Zona Waktu",
    "heroLead": "Atur paparan sinar matahari, jam makan, dan batas tidur siang agar cepat pulih dari jet lag.",
    "back": "← Wellness Lab"
  },
  "tr": {
    "title": "Jet Lag ve Saat Dilimi Uyku Planlayıcı | DopaBrain",
    "heroTitle": "Jet Lag ve Saat Dilimi Uyku Planlayıcı",
    "heroLead": "Varış günü gün ışığı, öğün ve 25 dk şekerleme kuralıyla jet lag’i yarıya indirin.",
    "back": "← Wellness Lab"
  }
};

  var AXES = [
  {
    "id": "eastward_jump",
    "en": "Eastward 5+ Hour Jump — Flying east forces an earlier bedtime (harder than flying west)",
    "ko": "동쪽 5시간+ 이동 — 취침을 앞당겨야 하는 동쪽 비행(서쪽보다 시차 적응이 어려움)",
    "zh": "向东跨越5+个时区飞行——往东飞必须硬提前睡觉，通常比往西飞更折磨人",
    "ja": "東向き5時間以上の移動——就寝を早める必要がある東向きフライトは西向きより順応が難しい",
    "de": "Ostflug mit 5+ Std. Zeitunterschied zwingt zu früherem Schlaf (härter als Westflug)",
    "fr": "Vol vers l’est (+5h) qui oblige à s’endormir plus tôt, plus exigeant que vers l’ouest",
    "es": "Salto de 5+ Horas al Este — Volar hacia el este obliga a dormir antes (cuesta más que al oeste)",
    "pt": "Salto de 5+ Horas para o Leste — Voar para leste exige dormir antes (mais duro que ir a oeste)"
  },
  {
    "id": "redeye_deficit",
    "en": "Red-Eye Sleep Deprivation — Arriving with <3 hours of upright cabin sleep",
    "ko": "야간 비행 수면 부족 — 기내에서 3시간 미만 자고 바로 현지 아침에 도착",
    "zh": "红眼航班缺觉硬扛——在直立窄座椅只打盹不到3小时，直接迎着目的地早高峰落地",
    "ja": "深夜便の睡眠不足——機内の座席で3時間未満しか眠れず現地の朝へ到着する",
    "de": "Nachtflug-Schlafmangel: mit <3 Std. Sitz-Schlaf direkt in den lokalen Morgen landen",
    "fr": "Vol de nuit avec moins de 3h de sommeil avant d’atterrir au petit matin local",
    "es": "Vuelo Nocturno Sin Dormir — Llegar con menos de 3 horas de descanso sentado",
    "pt": "Voo Noturno Sem Dormir — Pousar com menos de 3 horas de sono na cabine"
  },
  {
    "id": "in_flight_alcohol",
    "en": "Cabin Dehydration & Alcohol — Dry cabin air, alcohol, or mismatched in-flight caffeine",
    "ko": "기내 탈수·음주 — 건조한 기내 환경과 비행 중 음주·무계획 카페인 섭취",
    "zh": "高空机舱干燥脱水与酒精/乱喝咖啡——干空气加酒水打碎本来就珍贵的片刻微睡眠",
    "ja": "機内の乾燥とアルコール・無計画なカフェイン——貴重な浅い眠りをさらに分断する",
    "de": "Trockene Kabinenluft, Alkohol oder falsch getimtes Koffein an Bord",
    "fr": "Déshydratation en cabine, alcool ou caféine décalée durant le vol",
    "es": "Deshidratación y Alcohol en Cabina — Aire seco, copas o cafeína a destiempo en vuelo",
    "pt": "Desidratação e Álcool a Bordo — Ar seco, bebidas ou cafeína fora de hora no voo"
  },
  {
    "id": "hotel_nap_trap",
    "en": "Long Afternoon Crash Nap — Collapsing for a 3-hour hotel nap at 4 PM local time",
    "ko": "오후 3시간 뻗기 — 도착 첫날 오후 4시에 3시간 자버려 현지 밤에 말똥말똥함",
    "zh": "落地当地时间下午4点扑进酒店床狂睡3小时——半夜2点直接在异国清醒到底",
    "ja": "到着初日の16時にホテルで3時間爆睡——現地の真夜中2時に完全に目が冴えてしまう",
    "de": "Um 16 Uhr Ortszeit im Hotel für 3 Std. wegknicken und um 2 Uhr nachts hellwach sein",
    "fr": "S’effondrer pour une sieste de 3h à 16h à l’hôtel et rester éveillé toute la nuit locale",
    "es": "Siesta Larga de Desplome — Dormir 3 horas en el hotel a las 16:00 hora local",
    "pt": "Soneca Longa ao Chegar — Desabar 3 horas no hotel às 16h no horário local"
  },
  {
    "id": "indoor_arrival",
    "en": "Zero Outdoor Daylight — Staying inside dim conference rooms or hotels on Day 1",
    "ko": "실내 체류 — 도착 첫날 햇빛을 못 보고 어두운 호텔·회의실에만 머무름",
    "zh": "抵达首日闷在昏暗会议室或酒店里零户外阳光——错失最重要生物钟重校准信号",
    "ja": "到着初日に日光を浴びず暗いホテルや会議室に籠もりきりになる",
    "de": "Am Tag 1 im halbdunklen Hotel oder Tagungsraum bleiben statt echtes Tageslicht zu tanken",
    "fr": "Rester enfermé sous lumière artificielle le Jour 1 sans capter la lumière extérieure",
    "es": "Cero Luz Exterior — Quedarse dentro de salas oscuras o el hotel todo el Día 1",
    "pt": "Zero Luz Natural — Ficar dentro de hotéis ou salas escuras o Dia 1 inteiro"
  }
];

  var TIERS = {
  "low": {
    "en": {
      "T": "Heavy Time-Zone Shift — Use Outdoor Daylight + Strict 25-Min Nap Cap",
      "D": "Circadian clocks shift ~1 hour per day naturally, but strategic outdoor sunlight and local meal timing can double adaptation speed. Avoiding a 3-hour arrival-day crash nap is the #1 secret to sleeping through Night 1.",
      "S": "\"Today I live on local time immediately: bright outdoor sun in the morning, light movement, and no nap longer than 25 minutes.\"",
      "L": [
        "Switch your watch/phone to destination time the moment you board the plane.",
        "Get 20–30 minutes of bright outdoor daylight on Day 1 (morning light after flying east; late-afternoon light after flying west).",
        "If exhausted on arrival, take ONE 20-to-25-minute power nap before 2 PM—never 2+ hours—and hold out until 9:30 PM local bedtime."
      ]
    },
    "ko": {
      "T": "큰 시차 이동 — 도착 첫날 야외 햇빛 노출과 낮잠 25분 상한을 꼭 지키세요",
      "D": "생체시계는 원래 하루 1시간씩 느리게 이동하지만, 도착 첫날 야외 자연광과 현지 식사 시각을 맞추면 적응 속도가 2배 빨라집니다. 오후에 3시간 자버리지 않는 것이 첫날 밤 숙면의 핵심입니다.",
      "S": "\"오늘부터 즉시 현지 시각으로 살 거야. 아침 야외 햇빛, 가벼운 산책, 낮잠은 최대 25분까지만.\"",
      "L": [
        "비행기 탑승 직후 시계와 폰을 현지 시각으로 미리 바꾸고 기내 식사·휴식도 현지 기준으로 맞추세요.",
        "도착 1일 차에 20~30분 야외 자연광을 쬐세요(동쪽 이동은 오전 햇빛, 서쪽 이동은 늦은 오후 햇빛).",
        "도착 후 너무 졸려도 오후 2시 전 딱 20~25분만 짧게 자고 현지 밤 9시 30분까지 버티세요."
      ]
    },
    "zh": {
      "T": "重度跨区时差冲击——死用户外太阳光 + 严控“最多25分钟小睡上限”",
      "D": "生物钟自然迁移速度约每天1小时，但配合精准户外日光与当地三餐时间能直接翻倍加速。抵达第一天千万克制别一头睡3小时，才是第一晚安稳睡通宵的头号秘诀！",
      "S": "“今天登机落地起我就按当地时间活：上午照自然太阳、轻度活动，午睡绝对不超过25分钟。”",
      "L": [
        "刚一登机坐稳就把手表和手机时区拨到目的地当地时间，提前心理切换",
        "落地第一天务必照20–30分钟户外真实太阳光（向东飞重点照当地上午阳光；向西飞重点照当地傍晚前阳光）",
        "即使刚下飞机困到极点，也只许在当地时间14:00前小憩20–25分钟定好闹钟——绝不睡2小时，硬撑到当地21:30自然上床"
      ]
    },
    "ja": {
      "T": "大きな時差ギャップ——「屋外の太陽光」＋「仮眠は厳密に25分上限」で乗り切る",
      "D": "体内時計は自然に1日約1時間しかずれませんが、戦略的な太陽光と現地時間の食事を組み合わせれば適応速度は2倍近く上がります。到着日に3時間寝ないことが初夜熟睡の最大の鍵です。",
      "S": "「今日から完全に現地時間で暮らす。朝は外の光を浴び、軽く動き、昼寝は絶対25分以内にとどめる。」",
      "L": [
        "飛行機に乗った瞬間から時計とスマホを目的地ローカル時刻に切り替える",
        "到着1日目に20〜30分しっかり外の太陽光を浴びる（東向きは午前の光、西向きは午後の光が有効）",
        "到着直後に眠くても14時前に20〜25分だけタイマー仮眠をとり、現地夜21:30まで起きて過ごす"
      ]
    },
    "de": {
      "T": "Starker Zeitzonensprung — Echtes Sonnenlicht & striktes 25-Min-Nap-Limit nutzen",
      "D": "Innere Uhren wandern natürlich nur ~1 Std./Tag, doch gezieltes Tageslicht und lokale Essenszeiten verdoppeln das Tempo. Kein 3-Std.-Crash-Nap am Tag 1 ist Geheimnis Nr. 1 für Nacht 1.",
      "S": "„Ab sofort lebe ich komplett in Ortszeit: helles Sonnenlicht draußen, leichte Bewegung und höchstens 25 Minuten Nap.“",
      "L": [
        "Beim Einsteigen sofort Uhr und Handy auf Ziel-Ortszeit umstellen",
        "Am Tag 1 draußen 20–30 Min. Tageslicht holen (nach Ostflug morgens; nach Westflug nachmittags)",
        "Bei starker Müdigkeit nur EINEN 20–25-Min.-Nap vor 14 Uhr nehmen und bis 21:30 Uhr Ortszeit durchhalten"
      ]
    },
    "fr": {
      "T": "Fort décalage — Lumière extérieure stratégique & plafond strict de 25 min de sieste",
      "D": "L’horloge interne décale naturellement d’~1h par jour, mais soleil extérieur et repas à l’heure locale doublent la vitesse. Éviter la sieste de 3h à l’arrivée est le secret n°1 pour bien dormir dès la première nuit.",
      "S": "« Dès aujourd’hui je vis à l’heure locale : soleil dehors le matin, marche légère et jamais plus de 25 min de sieste. »",
      "L": [
        "Régler montre et téléphone sur l’heure de destination dès l’embarquement",
        "Prendre 20–30 min de soleil dehors le Jour 1 (lumière du matin vers l’est ; fin d’après-midi vers l’ouest)",
        "Si épuisé à l’arrivée, faire UNE seule sieste de 20–25 min avant 14h puis tenir jusqu’à 21h30 heure locale"
      ]
    },
    "es": {
      "T": "Cambio Fuerte de Huso — Luz Solar Exterior + Tope Estricto de Siesta de 25 Min",
      "D": "El reloj circadiano avanza ~1 hora diaria por sí solo, pero la luz solar estratégica y horarios locales de comida duplican la adaptación. Evitar una siesta larga al llegar es la clave #1 para dormir la Noche 1.",
      "S": "\"Desde hoy vivo en hora local: sol exterior por la mañana, caminata suave y ninguna siesta mayor a 25 minutos.\"",
      "L": [
        "Cambia reloj y celular a la hora de destino apenas subas al avión.",
        "Toma 20–30 minutos de luz solar directa el Día 1 (luz matinal si volaste al este; luz de tarde si volaste al oeste).",
        "Si llegas agotado, haz UNA siesta breve de 20–25 min antes de las 14:00 —nunca de 2+ horas— y aguanta hasta las 21:30 locales."
      ]
    },
    "pt": {
      "T": "Mudança Pesada de Fuso — Luz Solar Externa + Teto Rígido de Soneca de 25 Min",
      "D": "Relógios biológicos mudam ~1h/dia sozinhos, mas luz solar estratégica e horários locais de refeição dobram a velocidade. Evitar soneca de 3 horas na chegada é o segredo #1 da Noite 1.",
      "S": "\"Hoje vivo no horário local já no pouso: sol fora de casa pela manhã, movimento leve e zero soneca acima de 25 minutos.\"",
      "L": [
        "Mude relógio e celular para o horário do destino no instante em que embarcar.",
        "Pegue 20–30 minutos de luz solar externa no Dia 1 (luz da manhã ao voar a leste; fim da tarde ao voar a oeste).",
        "Se exausto, tire UMA soneca rápida de 20–25 min antes das 14h — nunca 2h+ — e segure até 21h30 locais."
      ]
    }
  },
  "mid": {
    "en": {
      "T": "Moderate Shift — Align Local Meals & Hydrate Early",
      "D": "Your trip crosses a manageable gap. Synchronizing breakfast/dinner to local time and stepping outside briefly resets peripheral body clocks within 48 hours.",
      "S": "\"Local sunlight and local meal times pull my body clock into sync smoothly.\"",
      "L": [
        "Drink steady water on the flight and skip in-flight alcohol.",
        "Eat breakfast at local morning time even if it is light (protein + fruit).",
        "Keep hotel blinds closed at night and open them wide immediately upon local wake-up."
      ]
    },
    "ko": {
      "T": "중간 시차 이동 — 현지 식사 시각 정렬과 수분 보충만 챙겨도 가볍습니다",
      "D": "충분히 수월하게 넘길 수 있는 시차입니다. 현지 아침·저녁 식사 시각을 맞추고 짧게 야외를 걸으면 48시간 안에 컨디션이 돌아옵니다.",
      "S": "\"현지 햇빛과 현지 식사 시각이 내 생체시계를 부드럽게 맞춰 준다.\"",
      "L": [
        "비행 중 충분한 물을 마시고 기내 음주는 피하세요.",
        "입맛이 없어도 현지 아침 시각에 가벼운 단백질·과일로 식사 신호를 주세요.",
        "밤에는 암막을 닫고 현지 기상 시각에 커튼을 활짝 열어 빛을 들이세요."
      ]
    },
    "zh": {
      "T": "中度跨时差——靠当地正餐时间 + 充足饮水快速同步",
      "D": "你的时差跨度还在可控区间。顺应当地早餐和晚餐点按时吃饭并出门走走，48小时内周围外周器官时钟就能追上。",
      "S": "“当地自然阳光和当地准点三餐，会把我的身体拉回顺滑同步。”",
      "L": [
        "飞行全程稳步小口补水，婉拒机舱免费酒精饮料",
        "抵达后哪怕不饿也在当地早晨时间吃一顿轻食早餐（蛋白质 + 水果）打下节律锚点",
        "夜晚关严酒店遮光帘睡实，早上闹钟一响立刻拉亮全窗迎太阳"
      ]
    },
    "ja": {
      "T": "中程度の時差移動——現地の食事時刻＋水分補給で48時間以内に同調",
      "D": "乗り切りやすい時差幅です。現地の朝・夕食時間と外の光に合わせれば2日ほどで整います。",
      "S": "「現地の太陽光と現地時刻の食事が、体内時計を滑らかに揃えてくれる。」",
      "L": [
        "フライト中はこまめに水を飲み、機内のアルコールは控える",
        "到着翌朝は軽くても現地時間の朝食（タンパク質＋フルーツ）を必ず口にする",
        "夜はホテルの遮光カーテンをしっかり閉め、現地朝の起床と同時に全開にして光を浴びる"
      ]
    },
    "de": {
      "T": "Moderater Sprung — Lokale Mahlzeiten & viel Wasser glätten in 48 Std.",
      "D": "Dein Zeitabstand ist gut machbar; Frühstück & Abendessen nach Ortszeit takten rasch um.",
      "S": "„Lokales Sonnenlicht und lokale Essenszeiten ziehen meine innere Uhr sanft mit.“",
      "L": [
        "Während des Fluges stetig Wasser trinken und Alkohol weglassen",
        "Auch bei wenig Hunger lokal morgens ein leichtes Frühstück (Eiweiß + Obst) essen",
        "Nachts Hotelvorhänge zuziehen und beim lokalen Aufwachen sofort weit öffnen"
      ]
    },
    "fr": {
      "T": "Décalage modéré — Synchronisez repas locaux & hydratation dès le début",
      "D": "L’écart reste raisonnable ; caler les repas et sortir prendre le jour réaligne vite vos horloges.",
      "S": "« Lumière locale et repas à l’heure du pays remettent vite mon horloge au diapason. »",
      "L": [
        "Bien s’hydrater pendant le vol et éviter l’alcool en cabine",
        "Prendre un petit-déjeuner léger (protéines + fruit) à l’heure locale du matin",
        "Fermer les rideaux la nuit à l’hôtel puis ouvrir grand dès le réveil local"
      ]
    },
    "es": {
      "T": "Cambio Moderado — Alinea Comidas Locales e Hidrátate Temprano",
      "D": "Tu viaje cruza una brecha manejable. Sincronizar desayuno/cena al horario local y salir al aire libre ajusta los relojes periféricos en 48 horas.",
      "S": "\"La luz solar y las comidas en horario local sincronizan mi cuerpo con suavidad.\"",
      "L": [
        "Bebe agua constante en el vuelo y evita el alcohol a bordo.",
        "Desayuna a la hora local de la mañana aunque sea algo ligero (proteína + fruta).",
        "Cierra persianas de noche y ábrelas de par en par apenas despiertes."
      ]
    },
    "pt": {
      "T": "Mudança Moderada — Alinhe Refeições Locais e Hidrate-se Cedo",
      "D": "Sua viagem cruza uma diferença administrável. Sincronizar café/jantar e sair à luz externa ajusta os relógios periféricos em 48 horas.",
      "S": "\"Luz local e refeições na hora certa puxam meu corpo para o fuso sem trancos.\"",
      "L": [
        "Beba água regularmente no voo e pule álcool a bordo.",
        "Tome café da manhã no horário local mesmo que seja leve (proteína + fruta).",
        "Feche cortinas à noite e abra tudo assim que acordar no horário local."
      ]
    }
  },
  "high": {
    "en": {
      "T": "Light Time-Zone Hop — Protect Normal Hydration & Hotel Sleep",
      "D": "A small time shift barely disturbs your master clock. Keep your usual evening wind-down and enjoy the trip at full energy.",
      "S": "\"Hydrate well, walk outside upon landing, and enjoy the new city.\"",
      "L": [
        "Walk 15 minutes outdoors after hotel check-in to shake off cabin stiffness.",
        "Keep caffeine before 2 PM local time.",
        "Bring earplugs or gentle rain audio for unfamiliar hotel rooms."
      ]
    },
    "ko": {
      "T": "가벼운 시차 — 수분과 낯선 잠자리 환경만 챙기면 거뜬합니다",
      "D": "생체시계 부담이 크지 않은 이동입니다. 평소 취침 전 루틴과 수분 보충만 가볍게 유지하면 첫날부터 최상의 컨디션으로 즐길 수 있습니다.",
      "S": "\"물 충분히 마시고 도착 후 가볍게 걸으며 새 도시를 즐기자.\"",
      "L": [
        "호텔 체크인 후 15분 가볍게 걸어 기내 뭉침을 풀어 주세요.",
        "카페인은 현지 오후 2시 이전까지만 즐기세요.",
        "낯선 객실 소음 대비용 귀마개나 빗소리 사운드를 활용하세요."
      ]
    },
    "zh": {
      "T": "轻松小跨区飞行——护好日常喝水与陌生酒店眠质即可",
      "D": "这种温和小跨度几乎摇不动你的核心生物钟。保持平时温和的睡前步调，饱满精力畅享旅程！",
      "S": "“喝足水、落地出门走走呼吸新鲜空气，轻松开启好状态。”",
      "L": [
        "办完酒店入住先去街头轻松散步15分钟抖掉机舱僵硬感",
        "咖啡因饮品尽量留到当地时间下午2点之前饮用",
        "随包带一副耳塞或睡前打开熟悉白噪音盖过陌生酒店过道声"
      ]
    },
    "ja": {
      "T": "軽微なタイムゾーン移動——水分補給とホテルの安眠対策だけで快調",
      "D": "わずかな時差なのでいつもの睡眠リズムを保つだけで十分フルパワーで旅を楽しめます。",
      "S": "「よく水を飲み、到着後すぐ外を少し歩いて、新しい街を万全で楽しむ。」",
      "L": [
        "ホテルチェックイン後に15分ほど外を歩いて機内のこわばりをほぐす",
        "カフェインは現地時刻の14時までにとどめる",
        "慣れないホテル環境用に耳栓か穏やかな雨音を用意する"
      ]
    },
    "de": {
      "T": "Leichter Zeitzonen-Hüpfer — Hydration & ruhiger Hotelschlaf genügen",
      "D": "Der geringe Versatz bringt deine Haupt-Uhr kaum aus dem Takt — genieße deine Reise fit.",
      "S": "„Gut hydrieren, nach der Landung kurz rausgehen und die neue Stadt genießen.“",
      "L": [
        "Nach dem Check-in 15 Min. draußen spazieren gegen die Flugsteife",
        "Koffein auf vor 14 Uhr Ortszeit beschränken",
        "Ohrstöpsel oder sanften Regenklang für ungewohnte Hotelzimmer einpacken"
      ]
    },
    "fr": {
      "T": "Petit saut horaire — Hydratation & confort à l’hôtel suffisent",
      "D": "Ce faible écart bouscule à peine votre rythme ; gardez simplement votre routine apaisante du soir.",
      "S": "« Bien m’hydrater, marcher dehors à l’atterrissage et profiter pleinement du séjour. »",
      "L": [
        "Marcher 15 min dehors après le check-in pour chasser la raideur du vol",
        "Garder la caféine avant 14h heure locale",
        "Prévoir bouchons d’oreilles ou pluie douce pour les bruits d’hôtel"
      ]
    },
    "es": {
      "T": "Salto Ligero de Huso — Cuida Hidratación y Sueño en el Hotel",
      "D": "Un cambio pequeño apenas altera tu reloj maestro. Mantén tu cierre habitual y disfruta el viaje con energía.",
      "S": "\"Buena hidratación, caminata al sol al llegar y a disfrutar la nueva ciudad.\"",
      "L": [
        "Camina 15 minutos al aire libre tras el check-in para sacudir el vuelo.",
        "Deja la cafeína antes de las 14:00 hora local.",
        "Lleva tapones o sonido suave de lluvia para cuartos de hotel desconocidos."
      ]
    },
    "pt": {
      "T": "Salto Leve de Fuso — Proteja Hidratação e Sono no Hotel",
      "D": "Pequena mudança mal perturba seu relógio central. Mantenha seu ritual noturno e aproveite com energia.",
      "S": "\"Hidratar bem, caminhar ao sol após o check-in e curtir a cidade.\"",
      "L": [
        "Caminhe 15 minutos ao ar livre após deixar as malas para soltar o corpo.",
        "Pare a cafeína antes das 14h no horário local.",
        "Leve tampões ou som calmo de chuva para quartos de hotel barulhentos."
      ]
    }
  }
};

  var STORAGE_KEY = "dopabrain_jetlag_shifter_v1";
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
      window.gtag('event', "jetlag_shifter_complete", {
        tool_slug: "travel-jetlag-sleep-shifter",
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
      var shareUrl = "https://dopabrain.com/portal/tools/travel-jetlag-sleep-shifter.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
      }
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute();
      var tObj = pickTier(res.tier);
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "travel-jetlag-sleep-shifter",
        filename: "dopabrain-travel-jetlag-sleep-shifter-card.png",
        badge: t('kicker'),
        headline: tObj.T,
        subtitle: t('meterLabel') + ': ' + res.pct + '%',
        metrics: [
          { label: t('cardIdxLabel') || 'Index', value: res.pct + '%' },
          { label: t('cardModeLabel') || 'Mode', value: res.band.toUpperCase() }
        ],
        quote: tObj.S,
        accent: "#06b6d4",
        accent2: "#3b82f6"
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
