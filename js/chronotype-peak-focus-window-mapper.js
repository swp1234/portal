/* Daily Cognitive Peak & Ultradian Focus Mapper
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "chip3": "100% Private (Local)",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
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
    "title": "Daily Cognitive Peak & Ultradian Focus Mapper | DopaBrain",
    "metaDesc": "Audit peak-energy leaks and align your toughest work with a clean 90-minute ultradian focus block locally.",
    "kicker": "CHRONOBIOLOGY & ENERGY • ULTRADIAN PEAK MAPPER",
    "heroTitle": "Daily Cognitive Peak & Ultradian Focus Mapper",
    "heroLead": "Burning your sharpest hours on inbox replies and forcing deep work in an afternoon fog? Map your 90-minute biological peak window locally.",
    "chip1": "5 Rhythm Mismatches",
    "chip2": "90-Min Peak Block",
    "step1Badge": "STEP 1 • AUDIT RHYTHM & TIMING LEAKS (1 = ALIGNED, 5 = MISMATCHED)",
    "step1Title": "How well does your daily schedule match your natural energy wave?",
    "inputLabel": "Optional: 1 daily 90-min peak window I will protect from meetings (100% local):",
    "ctaBtn": "Map My Peak Focus Window",
    "resultBadge": "STEP 2 • YOUR ULTRADIAN SCHEDULE & ENERGY ALIGNMENT",
    "noteTitle": "My Protected Peak Focus Window",
    "meterLabel": "Circadian Schedule Alignment",
    "scriptTitle": "Peak-for-Hard-Work, Trough-for-Admin Rule",
    "stepsTitle": "3 Moves to Align Deep Work With Natural Alertness",
    "stickyTitle": "Need distraction-blocking soundscapes during your 90-min block?",
    "stickySub": "Open the free White Noise & Brown Noise studio",
    "stickyBtn": "White Noise →"
  },
  "ko": {
    "chip3": "100% 로컬 비공개",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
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
    "title": "하루 두뇌 골든타임·울트라디안 집중 창 매퍼 | DopaBrain",
    "metaDesc": "가장 맑은 오전·피크 시간을 메일 답장으로 소모하고 피곤할 때 어려운 일을 붙잡고 있나요? 생체 리듬에 맞춘 90분 골든타임 스케줄을 설계하세요.",
    "kicker": "시간생물학 집중 · 울트라디안 피크 매퍼",
    "heroTitle": "하루 두뇌 골든타임·울트라디안 집중 창 매퍼",
    "heroLead": "머리가 가장 잘 돌아가는 시간을 잡무로 쓰고, 식곤증 시간에 어려운 기획을 붙잡고 계신가요? 5가지 리듬 불일치를 점검해 90분 피크 창을 지킵니다.",
    "chip1": "5가지 리듬 불일치",
    "chip2": "90분 골든타임",
    "step1Badge": "1단계 • 에너지 리듬 배치 점검 (1 = 잘 맞음, 5 = 크게 어긋남)",
    "step1Title": "지금 내 하루 일정은 두뇌 각성 파동과 얼마나 잘 맞물려 있나요?",
    "inputLabel": "선택: 회의·알림 없이 지킬 하루 90분 골든타임 1칸 (100% 로컬):",
    "ctaBtn": "내 두뇌 골든타임 매핑하기",
    "resultBadge": "2단계 • 울트라디안 리듬 & 골든타임 설계도",
    "noteTitle": "지킬 90분 피크 블록",
    "meterLabel": "생체 리듬-일정 정렬 지수",
    "scriptTitle": "피크엔 고난도 사고, 저점엔 단순 행정 배치 원칙",
    "stepsTitle": "억지 의지력 대신 리듬을 타는 3단계 시간 배치",
    "stickyTitle": "90분 골든타임 동안 주변 소음을 깔끔히 가려줄 사운드가 필요할까요?",
    "stickySub": "무료 백색소음·브라운 노이즈 스튜디오 열기",
    "stickyBtn": "백색소음 →"
  },
  "zh": {
    "chip3": "100% 本地隐私",
    "step1Sub": "您的所有选择与笔记均 100% 保存在本地浏览器中，绝不上传任何服务器。",
    "skip": "跳至工具正文",
    "back": "← 225 心理健康实验室",
    "langLabel": "语言：",
    "resetBtn": "重置",
    "storyBtn": "保存 1080×1920 总结卡片 (PNG)",
    "copyBtn": "复制话术",
    "shareBtn": "分享工具",
    "faqTitle": "常见问题解答",
    "refTitle": "心理学理论框架与参考文献",
    "discTitle": "编辑与自我反思声明：",
    "discText": "本互动工具属于教育科普类自我反思工作区，不构成临床诊断或医疗治疗。",
    "privacy": "隐私政策",
    "terms": "使用条款",
    "copied": "已复制实用话术！",
    "shared": "已复制工具链接！",
    "savedCard": "已保存 1080×1920 PNG 总结卡片！",
    "title": "每日认知高峰与 90 分钟超日节律专注映射 | DopaBrain",
    "metaDesc": "排查把黄金清醒期浪费在回消息上的错位习惯，在本地匹配最清晰的 90 分钟深度工作窗口。",
    "kicker": "时间生物学专注 • 90 分钟巅峰映射",
    "heroTitle": "每日认知高峰与 90 分钟超日节律专注映射",
    "heroLead": "在头脑最清醒的时段处理杂务，却在下午脑雾时硬啃难题？自查 5 项节律错位，保护黄金 90 分钟。",
    "chip1": "5 项节律错位",
    "chip2": "90 分钟巅峰块",
    "step1Badge": "第 1 步 • 检查日程与精力节律匹配度（1 = 契合，5 = 错位）",
    "step1Title": "你当前的日程安排在多大程度上顺应了自然清醒波峰？",
    "inputLabel": "可选：每天保护不被会议打扰的 1 个 90 分钟巅峰窗口（100% 本地）：",
    "ctaBtn": "映射我的巅峰专注时段",
    "resultBadge": "第 2 步 • 你的超日节律时间表",
    "noteTitle": "我锁定的 90 分钟巅峰窗",
    "meterLabel": "节律与日程契合度",
    "scriptTitle": "波峰做难题、波谷做行政原则",
    "stepsTitle": "顺应大脑自然节律的 3 步排程调整",
    "stickyTitle": "想在 90 分钟专注时段屏蔽环境杂音吗？",
    "stickySub": "打开免费白噪音与粉红噪音播放器",
    "stickyBtn": "白噪音 →"
  },
  "ja": {
    "chip3": "100% ローカル非公開",
    "step1Sub": "入力した回答やメモはブラウザ内のみで処理され、外部サーバーには一切送信されません。",
    "skip": "ツール本文へスキップ",
    "back": "← 225ウェルネスラボ",
    "langLabel": "言語：",
    "resetBtn": "リセット",
    "storyBtn": "1080×1920 要約カードを保存 (PNG)",
    "copyBtn": "フレーズをコピー",
    "shareBtn": "ツールを共有",
    "faqTitle": "よくある質問",
    "refTitle": "心理学フレームワーク・参考文献",
    "discTitle": "編集および自己振り返り注記：",
    "discText": "本ツールは教育目的のセルフチェックであり、臨床診断や医療行為ではありません。",
    "privacy": "プライバシーポリシー",
    "terms": "利用規約",
    "copied": "フレーズをコピーしました！",
    "shared": "ツールリンクをコピーしました！",
    "savedCard": "1080×1920 PNGカードを保存しました！",
    "title": "認知ピーク＆90分ウルトラディアン集中マッパー | DopaBrain",
    "metaDesc": "一番冴える時間帯を返信作業で潰していないか点検し、90分ウルトラディアンリズムに合わせた集中ブロックを設計します。",
    "kicker": "時間生物学 • 認知ピークマッパー",
    "heroTitle": "認知ピーク＆90分ウルトラディアン集中マッパー",
    "heroLead": "最も頭が冴える時間を雑務に使い、午後の眠気の中で重い仕事を抱えていませんか？5つのズレを診断し90分ピークを守ります。",
    "chip1": "5つのリズムズレ",
    "chip2": "90分ピーク枠",
    "step1Badge": "STEP 1 • エネルギー配分を点検（1 = 調和、5 = ミスマッチ）",
    "step1Title": "今の予定表はあなたの自然な集中リズムにどれだけ合っていますか？",
    "inputLabel": "任意：会議を入れず守る毎日の90分ピーク枠（100%ローカル）：",
    "ctaBtn": "ピーク集中ウィンドウを設計",
    "resultBadge": "STEP 2 • 90分ウルトラディアン最適化プラン",
    "noteTitle": "死守する90分ピーク枠",
    "meterLabel": "生体リズム一致指数",
    "scriptTitle": "ピークに難題・谷間に事務作業の原則",
    "stepsTitle": "無理なく成果を出す3つの時間配置アクション",
    "stickyTitle": "90分ブロック中の雑音を消す集中サウンドを使いますか？",
    "stickySub": "無料のホワイトノイズプレイヤーを開く",
    "stickyBtn": "ホワイトノイズ →"
  },
  "es": {
    "chip3": "100% Privado (Local)",
    "step1Sub": "Todas tus respuestas permanecen 100% privadas en tu navegador — no se envía ningún dato personal.",
    "skip": "Ir a la herramienta",
    "back": "← Los 225 Laboratorios",
    "langLabel": "Idioma:",
    "resetBtn": "Reiniciar",
    "storyBtn": "Guardar tarjeta resumen 1080×1920 (PNG)",
    "copyBtn": "Copiar guion",
    "shareBtn": "Compartir herramienta",
    "faqTitle": "Preguntas frecuentes",
    "refTitle": "Marcos psicológicos y referencias",
    "discTitle": "Aviso editorial de autorreflexión:",
    "discText": "Este espacio interactivo es una herramienta educativa de autorreflexión, no un diagnóstico clínico.",
    "privacy": "Privacidad",
    "terms": "Términos",
    "copied": "¡Guion copiado!",
    "shared": "¡Enlace copiado!",
    "savedCard": "¡Tarjeta PNG 1080×1920 guardada!",
    "title": "Mapa de Pico Cognitivo y Ventana Ultradiana de 90 Min | DopaBrain",
    "metaDesc": "Evalúa desajustes horarios y alinea tus tareas más complejas con tu ventana biológica de 90 minutos en el navegador.",
    "kicker": "CRONOBIOLOGÍA • MAPA DE PICO COGNITIVO",
    "heroTitle": "Mapa de Pico Cognitivo y Ventana Ultradiana de 90 Min",
    "heroLead": "¿Gastas tus horas más lúcidas respondiendo mensajes y fuerzas análisis complejos en pleno bajón vespertino? Alinea tu bloque de 90 min.",
    "chip1": "5 desajustes diarios",
    "chip2": "Bloque pico 90 min",
    "step1Badge": "PASO 1 • MIDE TU AJUSTE CIRCADIANO (1 = ALINEADO, 5 = DESFASADO)",
    "step1Title": "¿Qué tan bien coincide tu agenda con tu ola natural de energía?",
    "inputLabel": "Opcional: 1 bloque pico de 90 min que protegeré de reuniones (100% local):",
    "ctaBtn": "Trazar mi ventana de foco pico",
    "resultBadge": "PASO 2 • TU MAPA ULTRADIANO DE RENDIMIENTO CALMO",
    "noteTitle": "Mi bloque pico de 90 min protegido",
    "meterLabel": "Alineación circadiana actual",
    "scriptTitle": "Regla pico-para-crear y valle-para-administrar",
    "stepsTitle": "3 pasos para trabajar con tu biología y no contra ella",
    "stickyTitle": "¿Necesitas sonido estable para blindar tu bloque de 90 min?",
    "stickySub": "Abre gratis el estudio de Ruido Blanco",
    "stickyBtn": "Ruido Blanco →"
  },
  "pt": {
    "chip3": "100% Privado (Local)",
    "step1Sub": "Suas respostas ficam 100% privadas no navegador local — nenhum dado pessoal é enviado.",
    "skip": "Ir para a ferramenta",
    "back": "← Todos os 225 Laboratórios",
    "langLabel": "Idioma:",
    "resetBtn": "Redefinir",
    "storyBtn": "Salvar cartão resumo 1080×1920 (PNG)",
    "copyBtn": "Copiar roteiro",
    "shareBtn": "Compartilhar ferramenta",
    "faqTitle": "Perguntas frequentes",
    "refTitle": "Marcos psicológicos e referências",
    "discTitle": "Aviso editorial de autorreflexão:",
    "discText": "Este espaço interativo é uma ferramenta educativa de autorreflexão, não diagnóstico clínico.",
    "privacy": "Privacidade",
    "terms": "Termos",
    "copied": "Roteiro copiado!",
    "shared": "Link copiado!",
    "savedCard": "Cartão PNG 1080×1920 salvo!",
    "title": "Mapa de Pico Cognitivo e Janela Ultradiana de 90 Min | DopaBrain",
    "metaDesc": "Audite desvios de horário localmente e alinhe trabalho profundo à sua melhor janela biológica de 90 minutos.",
    "kicker": "CRONOBIOLOGIA • MAPA DE PICO COGNITIVO",
    "heroTitle": "Mapa de Pico Cognitivo e Janela Ultradiana de 90 Min",
    "heroLead": "Queimando suas horas mais lúcidas com e-mails e forçando tarefas densas no cansaço da tarde? Mapeie sua janela pico de 90 min.",
    "chip1": "5 desvios de ritmo",
    "chip2": "Bloco pico de 90 min",
    "step1Badge": "PASSO 1 • AUDITE SEU RITMO DIÁRIO (1 = ALINHADO, 5 = DESALINHADO)",
    "step1Title": "O quanto sua agenda respeita sua curva natural de clareza?",
    "inputLabel": "Opcional: 1 janela pico de 90 min que vou blindar de reuniões (100% local):",
    "ctaBtn": "Mapear minha janela de pico",
    "resultBadge": "PASSO 2 • SEU MAPA ULTRADIANO DE FOCO",
    "noteTitle": "Minha janela pico protegida",
    "meterLabel": "Alinhamento circadiano atual",
    "scriptTitle": "Regra do pico para criar e vale para tarefas operacionais",
    "stepsTitle": "3 passos para usar sua energia biológica a favor",
    "stickyTitle": "Quer áudio constante para blindar seus 90 minutos?",
    "stickySub": "Abra grátis o estúdio de Ruído Branco",
    "stickyBtn": "Ruído Branco →"
  },
  "de": {
    "chip3": "100 % Lokal & Privat",
    "step1Sub": "Alle Antworten bleiben zu 100 % lokal in deinem Browser – es werden keine persönlichen Daten gesendet.",
    "skip": "Zum Tool springen",
    "back": "← Alle 225 Wellness-Labs",
    "langLabel": "Sprache:",
    "resetBtn": "Zurücksetzen",
    "storyBtn": "1080×1920 Karte speichern (PNG)",
    "copyBtn": "Skript kopieren",
    "shareBtn": "Tool teilen",
    "faqTitle": "Häufige Fragen (FAQ)",
    "refTitle": "Psychologische Grundlagen & Quellen",
    "discTitle": "Hinweis zur Selbstreflexion:",
    "discText": "Dieses interaktive Tool dient der bildungsorientierten Selbstreflexion und ersetzt keine medizinische Diagnose.",
    "privacy": "Datenschutz",
    "terms": "Nutzungsbedingungen",
    "copied": "Skript kopiert!",
    "shared": "Tool-Link kopiert!",
    "savedCard": "1080×1920 PNG-Karte gespeichert!",
    "title": "Kognitives Tageshoch & Ultradianer 90-Min-Fokus-Planer | DopaBrain",
    "metaDesc": "Prüfe Rhythmus-Lecks lokal und lege anspruchsvolle Aufgaben genau in dein stärkstes 90-Minuten-Wachfenster.",
    "kicker": "CHRONOBIOLOGIE • ULTRADIANER PEAK-PLANER",
    "heroTitle": "Kognitives Tageshoch & Ultradianer 90-Min-Fokus-Planer",
    "heroLead": "Verbrauchst du deine klarsten Stunden für Postfächer und quälst dich im Nachmittagstief durch tiefe Arbeit? Finde dein 90-Minuten-Hoch.",
    "chip1": "5 Rhythmus-Lecks",
    "chip2": "90-Min-Peak-Block",
    "step1Badge": "SCHRITT 1 • RHYTHMUS-MATCH PRÜFEN (1 = STIMMIG, 5 = FEHLGELEGT)",
    "step1Title": "Wie gut passt dein Tagesplan zu deiner natürlichen Energiewelle?",
    "inputLabel": "Optional: 1 tägliches 90-Min-Peak-Fenster ohne Meetings (100 % lokal):",
    "ctaBtn": "Mein Fokus-Fenster berechnen",
    "resultBadge": "SCHRITT 2 • DEIN ULTRADIANER TAGESPLAN",
    "noteTitle": "Mein geschütztes 90-Min-Fenster",
    "meterLabel": "Biorhythmus-Passung",
    "scriptTitle": "Regel: Hoch für Denkarbeit, Tief für Routine",
    "stepsTitle": "3 Schritte für mehr Klarheit im Einklang mit deiner inneren Uhr",
    "stickyTitle": "Brauchst du ruhigen Klangschutz für deinen 90-Min-Block?",
    "stickySub": "Kostenloses White-Noise-Studio öffnen",
    "stickyBtn": "White Noise →"
  },
  "fr": {
    "chip3": "100 % Local & Privé",
    "step1Sub": "Toutes vos réponses restent 100 % privées dans votre navigateur local — aucune donnée n’est envoyée.",
    "skip": "Aller à l’outil",
    "back": "← Les 225 Labos Bien-Être",
    "langLabel": "Langue :",
    "resetBtn": "Réinitialiser",
    "storyBtn": "Enregistrer la carte 1080×1920 (PNG)",
    "copyBtn": "Copier le script",
    "shareBtn": "Partager l’outil",
    "faqTitle": "Questions fréquentes",
    "refTitle": "Cadres psychologiques et références",
    "discTitle": "Note éditoriale d’auto-réflexion :",
    "discText": "Cet espace interactif est un outil éducatif d’auto-réflexion, et non un diagnostic clinique.",
    "privacy": "Confidentialité",
    "terms": "Conditions",
    "copied": "Script copié !",
    "shared": "Lien de l’outil copié !",
    "savedCard": "Carte PNG 1080×1920 enregistrée !",
    "title": "Cartographie du Pic Cognitif & Fenêtre Ultradienne 90 Min | DopaBrain",
    "metaDesc": "Auditez vos décalages horaires localement et alignez vos tâches exigeantes sur votre meilleur créneau biologique de 90 minutes.",
    "kicker": "CHRONOBIOLOGIE • PIC ULTRADIEN 90 MIN",
    "heroTitle": "Cartographie du Pic Cognitif & Fenêtre Ultradienne 90 Min",
    "heroLead": "Vous dépensez vos meilleures heures sur des messages et forcez l’analyse l’après-midi ? Cartographiez votre créneau de 90 minutes.",
    "chip1": "5 décalages clés",
    "chip2": "Bloc pic 90 min",
    "step1Badge": "ÉTAPE 1 • MESUREZ VOTRE ALIGNEMENT (1 = ALIGNÉ, 5 = DÉCALÉ)",
    "step1Title": "Votre emploi du temps respecte-t-il votre vague naturelle d’énergie ?",
    "inputLabel": "Optionnel : 1 créneau pic de 90 min que je protège des réunions (100 % local) :",
    "ctaBtn": "Tracer ma fenêtre de pic cognitif",
    "resultBadge": "ÉTAPE 2 • VOTRE AGENDA ULTRADIEN",
    "noteTitle": "Mon créneau pic de 90 min protégé",
    "meterLabel": "Alignement biologique actuel",
    "scriptTitle": "Règle : pic pour créer, creux pour l’administratif",
    "stepsTitle": "3 leviers pour travailler avec votre rythme biologique",
    "stickyTitle": "Besoin d’un bruit de fond apaisant pour vos 90 minutes ?",
    "stickySub": "Ouvrir gratuitement le studio Bruit Blanc",
    "stickyBtn": "Bruit Blanc →"
  },
  "ru": {
    "chip3": "100% локально",
    "step1Sub": "Все ответы остаются на 100% в вашем браузере и никуда не отправляются.",
    "skip": "Перейти к инструменту",
    "back": "← Все 225 практик",
    "langLabel": "Язык:",
    "resetBtn": "Сбросить",
    "storyBtn": "Сохранить карточку 1080×1920 (PNG)",
    "copyBtn": "Копировать фразу",
    "shareBtn": "Поделиться",
    "faqTitle": "Частые вопросы",
    "refTitle": "Научные источники и модели",
    "discTitle": "Примечание:",
    "discText": "Интерактивный инструмент для образовательной саморефлексии — не медицинский диагноз.",
    "privacy": "Конфиденциальность",
    "terms": "Условия",
    "copied": "Фраза скопирована!",
    "shared": "Ссылка скопирована!",
    "savedCard": "PNG-карточка 1080×1920 сохранена!",
    "title": "Карта когнитивного пика и 90-минутных циклов фокуса | DopaBrain",
    "heroTitle": "Карта когнитивного пика и 90-минутных циклов фокуса",
    "heroLead": "Синхронизируйте сложные задачи с вашим лучшим 90-минутным окном ясности ума.",
    "metaDesc": "Синхронизируйте сложные задачи с вашим лучшим 90-минутным окном ясности ума."
  },
  "hi": {
    "chip3": "100% लोकल प्राइवेट",
    "step1Sub": "आपके सभी उत्तर 100% आपके लोकल ब्राउज़र में रहते हैं—कोई भी निजी डेटा बाहर नहीं जाता।",
    "skip": "टूल पर जाएँ",
    "back": "← सभी 225 वेलनेस लैब",
    "langLabel": "भाषा:",
    "resetBtn": "रीसेट",
    "storyBtn": "1080×1920 कार्ड सहेजें (PNG)",
    "copyBtn": "स्क्रिप्ट कॉपी करें",
    "shareBtn": "टूल शेयर करें",
    "faqTitle": "अक्सर पूछे जाने वाले प्रश्न",
    "refTitle": "मनोवैज्ञानिक संदर्भ",
    "discTitle": "संपादकीय सूचना:",
    "discText": "यह शैक्षिक आत्म-चिंतन उपकरण है—चिकित्सकीय निदान नहीं।",
    "privacy": "गोपनीयता",
    "terms": "शर्तें",
    "copied": "स्क्रिप्ट कॉपी हो गई!",
    "shared": "टूल लिंक कॉपी हो गया!",
    "savedCard": "1080×1920 PNG कार्ड सहेजा गया!",
    "title": "दैनिक संज्ञानात्मक पीक और अल्ट्राडियन फोकस मैपर | DopaBrain",
    "heroTitle": "दैनिक संज्ञानात्मक पीक और अल्ट्राडियन फोकस मैपर",
    "heroLead": "अपनी जैविक ऊर्जा लय पहचानें और दिन के सबसे स्पष्ट 90-मिनट डीप-वर्क विंडो को लॉक करें।",
    "metaDesc": "अपनी जैविक ऊर्जा लय पहचानें और दिन के सबसे स्पष्ट 90-मिनट डीप-वर्क विंडो को लॉक करें।"
  },
  "id": {
    "chip3": "100% Privat Lokal",
    "step1Sub": "Semua jawaban tetap 100% privat di browser lokal Anda—tidak ada data pribadi yang dikirim.",
    "skip": "Lompat ke alat",
    "back": "← Semua 225 Wellness Lab",
    "langLabel": "Bahasa:",
    "resetBtn": "Atur Ulang",
    "storyBtn": "Simpan Kartu 1080×1920 (PNG)",
    "copyBtn": "Salin Teks",
    "shareBtn": "Bagikan Alat",
    "faqTitle": "Pertanyaan Umum",
    "refTitle": "Kerangka Psikologi & Referensi",
    "discTitle": "Catatan Editorial:",
    "discText": "Alat refleksi diri edukatif—bukan diagnosis medis.",
    "privacy": "Privasi",
    "terms": "Ketentuan",
    "copied": "Teks disalin!",
    "shared": "Tautan alat disalin!",
    "savedCard": "Kartu PNG 1080×1920 tersimpan!",
    "title": "Pemeta Puncak Kognitif & Fokus Ultradian 90 Menit | DopaBrain",
    "heroTitle": "Pemeta Puncak Kognitif & Fokus Ultradian 90 Menit",
    "heroLead": "Selaraskan pekerjaan berat dengan puncak energi harian dan lindungi blok fokus 90 menit Anda.",
    "metaDesc": "Selaraskan pekerjaan berat dengan puncak energi harian dan lindungi blok fokus 90 menit Anda."
  },
  "tr": {
    "chip3": "%100 Yerel Gizli",
    "step1Sub": "Tüm yanıtlarınız %100 yerel tarayıcınızda kalır; hiçbir kişisel veri sunucuya gönderilmez.",
    "skip": "Araca geç",
    "back": "← Tüm 225 Wellness Lab",
    "langLabel": "Dil:",
    "resetBtn": "Sıfırla",
    "storyBtn": "1080×1920 Özet Kartı Kaydet (PNG)",
    "copyBtn": "Metni Kopyala",
    "shareBtn": "Aracı Paylaş",
    "faqTitle": "Sık Sorulan Sorular",
    "refTitle": "Psikolojik Çerçeveler ve Kaynaklar",
    "discTitle": "Editoryal Uyarı:",
    "discText": "Bu araç eğitici öz-yansıtma amaçlıdır; tıbbi tanı yerine geçmez.",
    "privacy": "Gizlilik",
    "terms": "Koşullar",
    "copied": "Metin kopyalandı!",
    "shared": "Araç bağlantısı kopyalandı!",
    "savedCard": "1080×1920 PNG kart kaydedildi!",
    "title": "Günlük Bilişsel Zirve ve 90 Dakikalık Odak Haritası | DopaBrain",
    "heroTitle": "Günlük Bilişsel Zirve ve 90 Dakikalık Odak Haritası",
    "heroLead": "Biyolojik enerji zirvenizi bulun ve en verimli 90 dakikalık derin odak bloğunuzu koruyun.",
    "metaDesc": "Biyolojik enerji zirvenizi bulun ve en verimli 90 dakikalık derin odak bloğunuzu koruyun."
  }
};

  var AXES = [
  {
    "id": "peak_wasted",
    "en": "Peak Hour Misuse — Spending your sharpest morning/peak hour on emails and chat replies",
    "ko": "골든타임 낭비 — 하루 중 머리가 가장 맑은 시간을 메일·메신저 답장에 써버림",
    "zh": "浪费清醒高峰 — 把每天头脑最敏锐的那一小时拿去回复消息和杂事",
    "ja": "ピーク時間の浪費 — 一番冴える時間帯をメール返信や雑務に使ってしまう",
    "de": "Peak-Verlust — Die wachste Tagesstunde geht für Mails und Chats drauf",
    "fr": "Gaspillage du pic — Passer son heure la plus lucide sur les e-mails",
    "es": "Pico desperdiciado — Gastar tu hora más lúcida en correos y mensajes",
    "pt": "Pico desperdiçado — Gastar sua hora mais lúcida em e-mails e chats"
  },
  {
    "id": "trough_force",
    "en": "Trough Grinding — Forcing heavy writing or strategy during your natural afternoon slump",
    "ko": "저점 무리 작업 — 졸리고 무거운 오후 저점 시간에 고난도 기획·공부를 밀어붙임",
    "zh": "低谷硬撑 — 在下午昏沉期强行攻克高难度写作或决策",
    "ja": "谷間での無理作業 — 午後の眠い時間帯に重い企画や分析を押し込む",
    "de": "Tief-Erzwingung — Im Nachmittagstief schwere Denkarbeit erzwingen",
    "fr": "Forçage en creux — Pousser un travail complexe pendant le coup de barre",
    "es": "Esfuerzo en el valle — Forzar tareas pesadas justo en tu bajón de la tarde",
    "pt": "Esforço na queda — Forçar análise pesada justamente na queda da tarde"
  },
  {
    "id": "skip_breaks",
    "en": "Zero 90-Min Reset — Running 3+ hours straight without a 10-min non-screen break",
    "ko": "90분 휴식 실종 — 10분 오프라인 휴식 없이 3시간 이상 연속으로 화면을 봄",
    "zh": "缺少 90 分钟重置 — 连续盯屏 3 小时以上不进行 10 分钟离屏休息",
    "ja": "90分休憩なし — 10分のオフライン休憩なしで3時間以上連続稼働する",
    "de": "Keine 90-Min-Pause — Über 3 Stunden am Stück ohne 10 Min Bildschirmpause",
    "fr": "Sans pause 90 min — Travailler 3h de suite sans 10 min hors écran",
    "es": "Sin pausa de 90 min — Seguir 3+ horas seguidas sin 10 min sin pantalla",
    "pt": "Sem pausa de 90 min — Seguir 3+ horas direto sem 10 min longe da tela"
  },
  {
    "id": "wake_drift",
    "en": "Inconsistent Anchor — Wake time shifts by 90+ minutes between workdays and weekends",
    "ko": "기상 시각 흔들림 — 평일과 주말 기상 시각 차이가 90분 이상 벌어짐",
    "zh": "起床锚点漂移 — 工作日和周末起床时间相差 90 分钟以上",
    "ja": "起床時刻のブレ — 平日と休日の起床時刻が90分以上ずれている",
    "de": "Wachzeit-Sprung — Werktag und Wochenende weichen um über 90 Min ab",
    "fr": "Réveil irrégulier — Écart de plus de 90 min entre semaine et week-end",
    "es": "Despertar irregular — Tu hora de despertar varía más de 90 min el finde",
    "pt": "Acordar irregular — Horário de acordar varia 90+ min nos fins de semana"
  },
  {
    "id": "late_stim",
    "en": "Late Caffeine / Light — Using caffeine or bright tasks late to mask genuine fatigue",
    "ko": "늦은 각성 보충 — 진짜 피로를 가리기 위해 늦은 오후 카페인·야간 작업에 의존함",
    "zh": "晚间靠刺激硬撑 — 用晚间咖啡或强光任务掩盖真实倦怠",
    "ja": "遅い時間の刺激依存 — 本来の疲れを午後のカフェインや夜更かし作業で誤魔化す",
    "de": "Späte Stimulation — Spätes Koffein oder helles Licht überdeckt echte Müdigkeit",
    "fr": "Stimulation tardive — Caféine ou écrans tardifs masquent la vraie fatigue",
    "es": "Estímulo tardío — Cafeína o pantallas tarde tapan el cansancio real",
    "pt": "Estímulo tardio — Cafeína ou tela tarde mascaram o cansaço real"
  }
];

  var TIERS = {
  "low": {
    "enT": "Misaligned Ultradian Clock — Swap Peak & Admin Blocks Tomorrow",
    "enD": "You are fighting your biology by putting deep work in low-energy hours and shallow tasks in peak hours. One swap doubles output calmly.",
    "enS": "\"My sharpest 90 minutes belong strictly to one hard priority before I open email or chat.\"",
    "enL": [
      "Move email/Slack triage out of your first 90 peak minutes.",
      "Schedule 15-min sunlight + short walk right after lunch to soften the trough.",
      "Lock one consistent wake time (+/- 30 min) for the next 5 days."
    ],
    "koT": "생체 시계 역배치 상태 — 내일부터 피크 블록과 행정 블록을 맞바꾸세요",
    "koD": "맑은 시간에 잡무를 하고 흐린 시간에 어려운 일을 하며 에너지를 두 배로 쓰고 계십니다. 두 블록의 위치만 바꿔도 하루가 훨씬 가벼워집니다.",
    "koS": "\"내 하루 중 가장 맑은 90분은 메일·카톡을 열기 전 단 1개의 핵심 작업에만 쓴다.\"",
    "koL": [
      "오전(또는 피크) 첫 90분에는 메신저·메일함 확인을 뒤로 미루세요.",
      "점심 직후 15분 햇빛 산책으로 오후 저점 타격을 완화하세요.",
      "향후 5일간 기상 시각 오차를 ±30분 안으로 고정하세요."
    ],
    "zhT": "节律倒挂 — 明天把“巅峰块”和“杂事块”位置互换",
    "zhD": "你在最清醒时回消息、在犯困时啃硬骨头，等于逆水行舟。只要把这两块时间对调，效率就会倍增。",
    "zhS": "“我把每天最清醒的 90 分钟严格留给 1 件核心难题，之后再看消息。”",
    "zhL": [
      "把邮件和即时通讯处理移出每天最清醒的前 90 分钟。",
      "午饭后安排 15 分钟户外日光散步缓冲下午低谷。",
      "连续 5 天将起床时间误差控制在 30 分钟以内。"
    ],
    "jaT": "リズム逆転状態 — 明日からピーク枠と事務枠を入れ替えよう",
    "jaD": "冴える時間に返信をし、眠い時間に重い仕事をして消耗しています。2つのブロックを入れ替えるだけで驚くほど楽になります。",
    "jaS": "「1日で最も冴える90分間は、メールを開く前に1つの最重要課題だけに使う。」",
    "jaL": [
      "ピーク時間帯の最初の90分からメール・チャット対応を外す。",
      "昼食後に15分の外光散歩を入れて午後の谷間を和らげる。",
      "次の5日間は起床時刻のズレを±30分以内に揃える。"
    ],
    "esT": "Reloj ultradiano desfasado — Intercambia mañana tu pico y tus correos",
    "esD": "Trabajas contra tu biología al poner tareas densas en horas bajas. Un solo cambio de horario duplica la claridad sin esfuerzo.",
    "esS": "\"Mis 90 minutos más lúcidos pertenecen a una sola prioridad difícil antes de abrir el correo.\"",
    "esL": [
      "Saca el correo y el chat de tus primeros 90 minutos pico.",
      "Camina 15 min al sol tras comer para suavizar el valle vespertino.",
      "Fija la misma hora de despertar (+/- 30 min) los próximos 5 días."
    ],
    "ptT": "Relógio ultradiano invertido — Troque amanhã seu pico pelos e-mails",
    "ptD": "Você luta contra a biologia ao pôr tarefa pesada na queda da tarde. Só inverter os blocos já dobra sua clareza sem esforço.",
    "ptS": "\"Meus 90 minutos mais lúcidos pertencem a uma única prioridade antes de abrir e-mails.\"",
    "ptL": [
      "Tire e-mails e mensagens da sua primeira janela pico de 90 min.",
      "Faça 15 min de luz solar após o almoço para amenizar a queda.",
      "Padronize o horário de acordar (+/- 30 min) pelos próximos 5 dias."
    ],
    "deT": "Verschobene innere Uhr — Tausche morgen Peak- und Routine-Block",
    "deD": "Du arbeitest gegen deine Biologie, wenn Tiefe ins Tief rutscht. Ein einziger Blocktausch halbiert den Kraftaufwand.",
    "deS": "„Meine wachsten 90 Minuten gehören einer einzigen schweren Aufgabe vor jedem Postfach-Check.“",
    "deL": [
      "Schiebe Mails & Chats aus deinen ersten 90 Peak-Minuten heraus.",
      "Geh nach dem Mittagessen 15 Min ans Tageslicht.",
      "Halte deine Aufstehzeit 5 Tage lang innerhalb von ±30 Minuten."
    ],
    "frT": "Horloge ultradienne inversée — Permutez dès demain pic et routine",
    "frD": "Vous forcez à contre-courant en plaçant les tâches lourdes dans le creux. Inverser deux créneaux double la clarté sans effort.",
    "frS": "« Mes 90 minutes les plus lucides vont à une seule priorité difficile avant d’ouvrir les messages. »",
    "frL": [
      "Retirez e-mails et messagerie de vos 90 premières minutes de pic.",
      "Marchez 15 min à la lumière après le déjeuner.",
      "Stabilisez votre réveil à ±30 min pendant 5 jours."
    ]
  },
  "mid": {
    "enT": "Partially Aligned — Protect Your 20-Minute Ultradian Recovery Gaps",
    "enD": "You have solid instincts for timing, but skipping recovery troughs dulls your afternoon. Protect short offline breaks every 90 minutes.",
    "enS": "\"90 minutes deep focus, 15 minutes off-screen recovery—every wave stays crisp.\"",
    "enL": [
      "Set a soft chime at 90 minutes to stand, stretch, and look out a window.",
      "Batch admin calls into your mid-afternoon dip.",
      "Hold caffeine strictly before 2 PM to deepen night sleep."
    ],
    "koT": "부분 정렬 상태 — 90분 집중 뒤 15분 오프라인 회복 틈을 지키세요",
    "koD": "골든타임 감각은 좋지만 중간 회복을 건너뛰어 오후 집중력이 빨리 닳습니다. 90분마다 15분 눈·몸 휴식을 끼워 넣으세요.",
    "koS": "\"90분 깊은 집중, 15분 화면 없는 회복 — 매 파동이 맑게 유지된다.\"",
    "koL": [
      "90분마다 일어나 창밖을 보고 기지개를 켜는 부드러운 알람을 맞추세요.",
      "단순 통화·행정 처리는 오후 저점 시간으로 모아 배치하세요.",
      "밤 숙면을 위해 카페인 컷오프를 오후 2시 이전으로 유지하세요."
    ],
    "zhT": "部分对齐 — 守护每 90 分钟后的 15 分钟离屏恢复间隙",
    "zhD": "你的节律意识不错，但跳过休息谷底让下午过早疲惫。每 90 分钟留 15 分钟让大脑复位。",
    "zhS": "“90 分钟深度专注 + 15 分钟离屏恢复，让每个波段都保持敏锐。”",
    "zhL": [
      "每 90 分钟设一个温和提示起身远眺伸展。",
      "把行政沟通集中到午后精力低谷时段。",
      "下午 2 点后停止摄入咖啡因以保护夜间深睡。"
    ],
    "jaT": "部分調和 — 90分ごとの15分オフライン回復ギャップを守ろう",
    "jaD": "リズム感覚は良好ですが、休憩を飛ばすことで午後にガス欠が起きがちです。90分ごとの小休止を挟みましょう。",
    "jaS": "「90分の深い集中と15分のオフライン回復で、すべての波をクリアに保つ。」",
    "jaL": [
      "90分ごとに立ち上がって窓の外を見るタイマーを入れる。",
      "事務連絡は午後のエネルギー低谷にまとめる。",
      "カフェインは14時前で切り上げて夜の睡眠を守る。"
    ],
    "esT": "Alineación parcial — Protege pausas de 15 min cada 90 minutos",
    "esD": "Aprovechas bien tus picos, pero saltar descansos apaga tu tarde. Inserta pausas breves sin pantalla entre bloques.",
    "esS": "\"90 minutos de foco hondo y 15 minutos fuera de pantalla mantienen cada ola nítida.\"",
    "esL": [
      "Pon un aviso suave cada 90 min para estirar y mirar lejos.",
      "Agrupa llamadas rutinarias en tu valle de media tarde.",
      "Corta la cafeína antes de las 14:00 para proteger el sueño."
    ],
    "ptT": "Alinhamento parcial — Proteja pausas de 15 min a cada 90 min",
    "ptD": "Você entende seus picos, mas pular recuperações desgasta a tarde. Insira pausas curtas sem tela entre blocos.",
    "ptS": "\"90 minutos de foco fundo e 15 minutos longe da tela mantêm cada ciclo afiado.\"",
    "ptL": [
      "Programe um alerta suave a cada 90 min para levantar e olhar pela janela.",
      "Deixe ligações e burocracias para a queda da tarde.",
      "Corte a cafeína antes das 14h para proteger o sono profundo."
    ],
    "deT": "Teilweise im Takt — Schütze 15-Min-Erholungslücken nach 90 Minuten",
    "deD": "Dein Timing-Gespür passt, nur fehlende Pausen dämpfen den Nachmittag. Plane kurze Offline-Erholung zwischen Wellen ein.",
    "deS": "„90 Minuten tiefer Fokus, 15 Minuten bildschirmfreie Pause – jede Welle bleibt klar.“",
    "deL": [
      "Stelle einen sanften 90-Minuten-Timer zum Aufstehen und Strecken.",
      "Lege Routine-Calls ins Nachmittagstief.",
      "Beende Koffein vor 14 Uhr für tieferen Schlaf."
    ],
    "frT": "Alignement partiel — Protégez vos pauses de 15 min toutes les 90 min",
    "frD": "Vous sentez bien vos pics, mais sauter les récupérations fatigue l’après-midi. Intercalez de vraies coupures hors écran.",
    "frS": "« 90 minutes de focus profond, 15 minutes de récupération hors écran. »",
    "frL": [
      "Mettez un rappel doux toutes les 90 min pour vous lever et regarder au loin.",
      "Regroupez les appels administratifs dans le creux d’après-midi.",
      "Coupez la caféine avant 14h pour un sommeil plus profond."
    ]
  },
  "high": {
    "enT": "In Sync With Your Biological Peak — High Ultradian Rhythm Flow",
    "enD": "You match demanding work to peak clarity and recover cleanly between waves. Keep guarding your wake anchor and midday breaks.",
    "enS": "\"Timing beats grinding—when I honor my peak and rest waves, focus feels effortless.\"",
    "enL": [
      "Continue blocking your top 90-minute creative window on your calendar.",
      "Take a guilt-free 15-min midday reset before round two.",
      "Protect consistent sleep/wake anchors across weekends."
    ],
    "koT": "생체 피크 완벽 정렬 — 효율적인 울트라디안 몰입 흐름입니다",
    "koD": "높은 사고가 필요한 일은 피크에, 휴식은 저점에 잘 배치하고 계십니다. 기상 앵커와 오전 집중 블록을 꾸준히 지키세요.",
    "koS": "\"억지 야근보다 타이밍이 강하다. 내 리듬을 존중할 때 몰입은 자연스럽게 따라온다.\"",
    "koL": [
      "캘린더의 하루 90분 피크 집중 블록을 계속 고정하세요.",
      "오후 2차 집중 전 15분 죄책감 없는 휴식을 챙기세요.",
      "주말에도 기상 시각 리듬을 안정적으로 유지하세요."
    ],
    "zhT": "节律高度同步 — 流畅的超日节律掌控",
    "zhD": "你懂得在巅峰时刻专注攻坚、在波谷顺势恢复。继续保持规律作息与黄金块保护。",
    "zhS": "“顺时而作胜过硬拼，尊重生理波峰让专注自然发生。”",
    "zhL": [
      "继续在日历上锁定每天 90 分钟巅峰创造窗口。",
      "第二轮专注前安排 15 分钟零内疚放松。",
      "周末继续保持稳定的起床时间锚点。"
    ],
    "jaT": "生体ピークと好調なシンクロ — 質の高い集中サイクル",
    "jaD": "難題をピークに、休憩を谷間に美しく配置できています。起床リズムと朝の90分ブロックを継続しましょう。",
    "jaS": "「無理な根性よりタイミング。自分の波を味方につけると集中は楽に続く。」",
    "jaL": [
      "カレンダーの90分ピークブロックを引き続き死守する。",
      "午後の第2波の前に15分の罪悪感ゼロの休憩を入れる。",
      "週末も起床アンカーのズレを小さく保つ。"
    ],
    "esT": "En sintonía biológica — Flujo sólido de picos ultradianos",
    "esD": "Alineas lo complejo con tu mayor claridad y descansas entre ciclos. Sigue blindando tu despertar estable y tu bloque de 90 min.",
    "esS": "\"El momento correcto vence al desgaste: cuando respeto mi ritmo, el foco fluye.\"",
    "esL": [
      "Mantén bloqueada en tu calendario tu ventana pico de 90 min.",
      "Toma un respiro de 15 min al mediodía sin culpa.",
      "Cuida tu horario estable de despertar incluso los fines de semana."
    ],
    "ptT": "Em sintonia biológica — Excelente fluxo de picos ultradianos",
    "ptD": "Você encaixa tarefas densas no auge e descansa entre ciclos. Continue protegendo seu despertar regular e o bloco de 90 min.",
    "ptS": "\"Ritmo vence esforço bruto: quando respeito minhas ondas, o foco flui leve.\"",
    "ptL": [
      "Continue bloqueando na agenda sua janela criativa de 90 min.",
      "Faça uma pausa de 15 min após o almoço sem culpa.",
      "Mantenha o horário regular de acordar também nos fins de semana."
    ],
    "deT": "Im Einklang mit deinem Tageshoch — Starker Ultradian-Flow",
    "deD": "Du legst Anspruchsvolles in den Peak und erholst dich sauber dazwischen. Schütze weiter deine Aufstehzeit und Mittagspause.",
    "deS": "„Gutes Timing schlägt Dauer-Stress – im Einklang mit meiner Welle fließt Fokus leicht.“",
    "deL": [
      "Blocke dein tägliches 90-Minuten-Kreativfenster weiterhin fest im Kalender.",
      "Gönne dir mittags 15 Minuten echte Bildschirmpause.",
      "Halte deinen Schlaf-Wach-Anker auch am Wochenende stabil."
    ],
    "frT": "En phase avec votre pic biologique — Flow ultradien maîtrisé",
    "frD": "Vous placez le travail exigeant au sommet de votre clarté et récupérez bien. Continuez à protéger votre réveil et votre bloc de 90 min.",
    "frS": "« Le bon timing bat l’acharnement : en respectant ma vague, le focus devient fluide. »",
    "frL": [
      "Conservez votre créneau créatif de 90 min bloqué à l’agenda.",
      "Prenez 15 minutes de vraie pause à la mi-journée sans culpabilité.",
      "Gardez un réveil régulier même le week-end."
    ]
  }
};

  var STORAGE_KEY = "dopabrain_chronotype_peak_v1";
  var state = { lang: 'en', vals: {}, note: '' };
  AXES.forEach(function (a) { state.vals[a.id] = 3; });

  function detectLang() {
    var p = new URLSearchParams(window.location.search).get('lang');
    if (p && SUPPORTED.indexOf(p.toLowerCase()) !== -1) return p.toLowerCase();
    var nav = (navigator.language || 'en').slice(0, 2).toLowerCase();
    return SUPPORTED.indexOf(nav) !== -1 ? nav : 'en';
  }

  function locKey() { return ['ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr'].indexOf(state.lang) !== -1 ? state.lang : 'en'; }
  function t(key) {
    return (UI[state.lang] && UI[state.lang][key]) || UI.en[key] || '';
  }

  function sendSafeEvent(band) {
    if (typeof window.gtag === 'function') {
      window.gtag('event', "chronotype_peak_mapper_complete", {
        tool_slug: "chronotype-peak-focus-window-mapper",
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
      var lk = locKey(); lbl.textContent = ax[lk] || ax.en;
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
    var lk = locKey();

    document.getElementById('verdictTitle').textContent = res.tier[lk + 'T'] || res.tier.enT;
    document.getElementById('verdictDesc').textContent = res.tier[lk + 'D'] || res.tier.enD;
    document.getElementById('pctOut').textContent = res.pct + '%';
    document.getElementById('pctBar').style.width = res.pct + '%';
    document.getElementById('scriptOut').textContent = res.tier[lk + 'S'] || res.tier.enS;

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
    (res.tier[lk + 'L'] || res.tier.enL).forEach(function (item) {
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
      var shareUrl = "https://dopabrain.com/portal/tools/chronotype-peak-focus-window-mapper.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
      }
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute();
      var lk = locKey();
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "chronotype-peak-focus-window-mapper",
        filename: "dopabrain-chronotype-peak-focus-window-mapper-card.png",
        badge: "CHRONOBIOLOGY & ENERGY • ULTRADIAN PEAK MAPPER",
        headline: res.tier[lk + 'T'] || res.tier.enT,
        subtitle: t('meterLabel') + ': ' + res.pct + '%',
        metrics: [
          { label: 'Index', value: res.pct + '%' },
          { label: 'Mode', value: res.band.toUpperCase() }
        ],
        quote: res.tier[lk + 'S'] || res.tier.enS,
        accent: "#38bdf8",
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
