/* 2026 Year-End Quiet Burnout & Decompression Reset
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "2026 Year-End Quiet Burnout & Decompression Reset | DopaBrain",
    "metaDesc": "Physically online for Q4 wrap-up yet emotionally checked out? Audit 5 quiet-burnout leaks and build a 7-day December decompression ramp locally.",
    "kicker": "2026 YEAR-END RESET • QUIET BURNOUT & DECOMPRESSION",
    "heroTitle": "2026 Year-End Quiet Burnout & Decompression Reset",
    "heroLead": "Physically online for Q4 wrap-up yet emotionally checked out? Audit 5 quiet-burnout leaks and build a 7-day December decompression ramp locally.",
    "chip1": "5 Quiet-Burnout Leaks",
    "chip2": "7-Day December Ramp",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • CHECK YOUR 2026 YEAR-END QUIET BURNOUT SIGNALS (1 = STEADY, 5 = DRAINED)",
    "step1Title": "Where is cumulative 2026 fatigue hiding right now?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: One non-essential December obligation I can pause or defer to January (100% local):",
    "ctaBtn": "Build My December Decompression Plan",
    "resultBadge": "STEP 2 • YOUR 2026 YEAR-END DECOMPRESSION PROTOCOL",
    "noteTitle": "My December Pause Boundary",
    "meterLabel": "Year-End Recovery Reserve",
    "scriptTitle": "Warm Boundary Script for Year-End Overload",
    "stepsTitle": "3 Moves to Exit 2026 Without Dragging Exhaustion Into 2027",
    "stickyTitle": "Want to check your full 2026 burnout & exhaustion profile?",
    "stickySub": "Take the free 2-Min Burnout Test",
    "stickyBtn": "Burnout Test →",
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
    "savedCard": "1080×1920 PNG Summary Card saved!"
  },
  "ko": {
    "title": "2026 연말 조용한 번아웃 & 디컴프레션 리셋 | DopaBrain",
    "metaDesc": "겉으로는 일하지만 속이 텅 빈 12월 조용한 번아웃을 점검하고 7일 연말 회복 램프를 설계합니다.",
    "kicker": "2026 연말 리셋 · 조용한 번아웃 & 디컴프레션 회복",
    "heroTitle": "2026 연말 조용한 번아웃 & 디컴프레션 리셋",
    "heroLead": "겉으로는 일하지만 속이 텅 빈 12월 조용한 번아웃을 점검하고 7일 연말 회복 램프를 설계합니다.",
    "chip1": "5가지 조용한 탈진",
    "chip2": "7일 연말 회복 램프",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 2026 연말 조용한 번아웃 신호 점검 (1 = 여유, 5 = 매우 소진)",
    "step1Title": "한 해 동안 쌓인 피로가 지금 어디서 가장 크게 새고 있나요?",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
    "inputLabel": "선택: 12월에 꼭 하지 않고 1월로 미루거나 멈출 일 1가지 (100% 로컬):",
    "ctaBtn": "내 12월 회복 램프 만들기",
    "resultBadge": "2단계 • 2026 연말 조용한 번아웃 회복 프로토콜",
    "noteTitle": "12월에 멈출 1가지",
    "meterLabel": "연말 회복 여력 지수",
    "scriptTitle": "연말 업무·약속 과부하를 정중히 조절하는 1문장",
    "stepsTitle": "2026년 피로를 2027년으로 넘기지 않는 3단계 회복법",
    "stickyTitle": "2026년 누적 번아웃·탈진 수준을 전체적으로 점검해 볼까요?",
    "stickySub": "무료 2분 번아웃 테스트 바로가기",
    "stickyBtn": "번아웃 테스트 →",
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
    "savedCard": "1080×1920 요약 카드를 저장했습니다!"
  },
  "zh": {
    "back": "← 200 个心理健康实验室",
    "skip": "跳至工具正文",
    "langLabel": "语言：",
    "chip3": "100% 本地隐私",
    "step1Badge": "第 1 步 • 本地自测（1 = 平静稳定，5 = 冲动/高压）",
    "step1Sub": "您的所有选择与笔记均 100% 保存在本地浏览器中，绝不上传任何服务器。",
    "inputLabel": "可选：写下 1 句你此刻想守住的冷静原则（100% 本地保存，不上传）：",
    "ctaBtn": "生成我的本地冷静方案",
    "resultBadge": "第 2 步 • 您的专属行为心理学重置方案",
    "noteTitle": "我的个人冷静锚点",
    "meterLabel": "当下情绪稳定指数",
    "scriptTitle": "可直接复制的冷静原则 / 边界话术",
    "stepsTitle": "立即生效的 3 步行为重置行动",
    "resetBtn": "重置",
    "storyBtn": "保存 1080×1920 总结卡片 (PNG)",
    "copyBtn": "复制话术",
    "shareBtn": "分享工具",
    "faqTitle": "常见问题解答",
    "refTitle": "心理学理论框架与参考文献",
    "discTitle": "编辑与自我反思声明：",
    "discText": "本互动工具属于教育科普类行为心理学自我反思工作区，不构成金融投资建议、临床诊断或医疗治疗。",
    "privacy": "隐私政策",
    "terms": "使用条款",
    "copied": "已复制冷静话术！",
    "shared": "已复制工具链接！",
    "savedCard": "已保存 1080×1920 PNG 总结卡片！",
    "stickyTitle": "想做一次 2 分钟免费深度心理自测？",
    "stickySub": "免登录 · 100% 浏览器本地隐私",
    "stickyBtn": "免费体验 →",
    "title": "2026年末隐性倦怠与减压重启计划 | DopaBrain",
    "heroTitle": "2026年末隐性倦怠与减压重启计划",
    "heroLead": "识别“人在工位心已掏空”的年末隐性倦怠，本地定制7天十二月减压缓冲方案。",
    "metaDesc": "识别“人在工位心已掏空”的年末隐性倦怠，本地定制7天十二月减压缓冲方案。"
  },
  "ja": {
    "back": "← 全200ウェルネスラボ",
    "skip": "ツール本文へスキップ",
    "langLabel": "言語：",
    "chip3": "100% ローカル非公開",
    "step1Badge": "STEP 1 • 現在の状態をチェック（1 = 落ち着いている、5 = 強い衝動）",
    "step1Sub": "入力した回答やメモはブラウザ内のみで処理され、外部サーバーには一切送信されません。",
    "inputLabel": "任意：今守りたい自分の冷静ルールを1行メモ（100%ローカル保存）：",
    "ctaBtn": "自分専用のリセットプランを作成",
    "resultBadge": "STEP 2 • 行動心理学リセットプロトコル",
    "noteTitle": "自分の冷静メモ",
    "meterLabel": "現在の落ち着き・安定指数",
    "scriptTitle": "すぐ使える冷静フレーズ・境界スクリプト",
    "stepsTitle": "今すぐ実行できる3ステップ行動リセット",
    "resetBtn": "リセット",
    "storyBtn": "1080×1920 要約カードを保存 (PNG)",
    "copyBtn": "フレーズをコピー",
    "shareBtn": "ツールを共有",
    "faqTitle": "よくある質問",
    "refTitle": "心理学フレームワーク・参考文献",
    "discTitle": "編集および自己振り返り注記：",
    "discText": "本ツールは教育目的の行動心理学セルフチェックであり、投資助言・臨床診断・医療行為ではありません。",
    "privacy": "プライバシーポリシー",
    "terms": "利用規約",
    "copied": "フレーズをコピーしました！",
    "shared": "ツールリンクをコピーしました！",
    "savedCard": "1080×1920 PNGカードを保存しました！",
    "stickyTitle": "2分で終わる無料セルフチェックも試しませんか？",
    "stickySub": "登録不要・100%ブラウザローカル",
    "stickyBtn": "無料で開く →",
    "title": "2026年末・静かなバーンアウト回復リセット | DopaBrain",
    "heroTitle": "2026年末・静かなバーンアウト回復リセット",
    "heroLead": "表向きはこなせても心が乾く年末の静かな燃え尽きを点検し、7日間の休息ランプを作ります。",
    "metaDesc": "表向きはこなせても心が乾く年末の静かな燃え尽きを点検し、7日間の休息ランプを作ります。"
  },
  "es": {
    "back": "← Los 200 Laboratorios",
    "skip": "Ir a la herramienta",
    "langLabel": "Idioma:",
    "chip3": "100 % Privado Local",
    "step1Badge": "PASO 1 • EVALÚA TUS SEÑALES ACTUALES (1 = CALMA, 5 = INTENSO)",
    "step1Sub": "Tus respuestas permanecen 100 % privadas en tu navegador local; ningún dato sale de tu dispositivo.",
    "inputLabel": "Opcional: Mi regla personal de calma para hoy (100 % local):",
    "ctaBtn": "Ver mi plan de calma local",
    "resultBadge": "PASO 2 • TU PROTOCOLO CONDUCTUAL DE CALMA",
    "noteTitle": "Mi ancla personal",
    "meterLabel": "Índice de claridad y calma",
    "scriptTitle": "Frase de calma lista para copiar",
    "stepsTitle": "3 pasos prácticos para recuperar el equilibrio",
    "resetBtn": "Reiniciar",
    "storyBtn": "Guardar tarjeta 1080×1920 (PNG)",
    "copyBtn": "Copiar frase",
    "shareBtn": "Compartir herramienta",
    "faqTitle": "Preguntas frecuentes",
    "refTitle": "Marcos psicológicos y referencias",
    "discTitle": "Nota editorial:",
    "discText": "Herramienta educativa de autorreflexión psicológica; no es asesoramiento financiero ni diagnóstico médico.",
    "privacy": "Privacidad",
    "terms": "Términos",
    "copied": "¡Frase copiada!",
    "shared": "¡Enlace copiado!",
    "savedCard": "¡Tarjeta PNG 1080×1920 guardada!",
    "stickyTitle": "¿Quieres hacer tu chequeo gratuito de 2 minutos?",
    "stickySub": "Sin registro · 100 % local",
    "stickyBtn": "Abrir gratis →",
    "title": "Reset de Burnout Silencioso Fin de Año 2026 | DopaBrain",
    "heroTitle": "Reset de Burnout Silencioso Fin de Año 2026",
    "heroLead": "Evalúa 5 fugas de agotamiento silencioso en diciembre y diseña un plan local de 7 días.",
    "metaDesc": "Evalúa 5 fugas de agotamiento silencioso en diciembre y diseña un plan local de 7 días."
  },
  "pt": {
    "back": "← Todos os 200 Laboratórios",
    "skip": "Ir para a ferramenta",
    "langLabel": "Idioma:",
    "chip3": "100 % Privado Local",
    "step1Badge": "PASSO 1 • AVALIE SEUS SINAIS ATUAIS (1 = CALMO, 5 = INTENSO)",
    "step1Sub": "Suas respostas ficam 100 % privadas no navegador local; nenhum dado pessoal é enviado.",
    "inputLabel": "Opcional: Minha regra pessoal de calma para hoje (100 % local):",
    "ctaBtn": "Gerar meu plano de calma",
    "resultBadge": "PASSO 2 • SEU PROTOCOLO COMPORTAMENTAL",
    "noteTitle": "Minha âncora pessoal",
    "meterLabel": "Índice de clareza e calma",
    "scriptTitle": "Frase pronta para copiar",
    "stepsTitle": "3 passos práticos para retomar o equilíbrio",
    "resetBtn": "Redefinir",
    "storyBtn": "Salvar card 1080×1920 (PNG)",
    "copyBtn": "Copiar frase",
    "shareBtn": "Compartilhar",
    "faqTitle": "Perguntas frequentes",
    "refTitle": "Referências psicológicas",
    "discTitle": "Aviso editorial:",
    "discText": "Ferramenta educativa de autorreflexão comportamental; não é aconselhamento financeiro nem diagnóstico médico.",
    "privacy": "Privacidade",
    "terms": "Termos",
    "copied": "Frase copiada!",
    "shared": "Link copiado!",
    "savedCard": "Card PNG 1080×1920 salvo!",
    "stickyTitle": "Quer fazer seu check-up gratuito de 2 minutos?",
    "stickySub": "Sem cadastro · 100 % local",
    "stickyBtn": "Abrir grátis →",
    "title": "Reset de Burnout Silencioso Fim de Ano 2026 | DopaBrain",
    "heroTitle": "Reset de Burnout Silencioso Fim de Ano 2026",
    "heroLead": "Identifique o esgotamento silencioso de dezembro e monte uma rampa local de 7 dias de pausa.",
    "metaDesc": "Identifique o esgotamento silencioso de dezembro e monte uma rampa local de 7 dias de pausa."
  },
  "de": {
    "back": "← Alle 200 Wellness-Labs",
    "skip": "Zum Tool springen",
    "langLabel": "Sprache:",
    "chip3": "100 % Lokal & Privat",
    "step1Badge": "SCHRITT 1 • AKTUELLE IMPULS-SIGNALE PRÜFEN (1 = RUHIG, 5 = STARK)",
    "step1Sub": "Alle Antworten bleiben zu 100 % lokal in deinem Browser – es werden keine persönlichen Daten gesendet.",
    "inputLabel": "Optional: Meine persönliche Regel für heute (100 % lokal im Browser):",
    "ctaBtn": "Meinen persönlichen Reset-Plan erstellen",
    "resultBadge": "SCHRITT 2 • DEIN VERHALTENSPSYCHOLOGISCHER RESET",
    "noteTitle": "Mein persönlicher Anker",
    "meterLabel": "Aktueller Ruhe- & Klarheits-Index",
    "scriptTitle": "Sofort nutzbares Ruhe- & Grenzen-Skript",
    "stepsTitle": "3 evidenzbasierte Schritte für sofortige Entlastung",
    "resetBtn": "Zurücksetzen",
    "storyBtn": "1080×1920 Karte speichern (PNG)",
    "copyBtn": "Skript kopieren",
    "shareBtn": "Tool teilen",
    "faqTitle": "Häufige Fragen (FAQ)",
    "refTitle": "Psychologische Grundlagen & Quellen",
    "discTitle": "Hinweis zur Selbstreflexion:",
    "discText": "Dieses interaktive Tool dient der bildungsorientierten Selbstreflexion und ersetzt weder Finanzberatung noch medizinische Diagnose.",
    "privacy": "Datenschutz",
    "terms": "Nutzungsbedingungen",
    "copied": "Skript kopiert!",
    "shared": "Tool-Link kopiert!",
    "savedCard": "1080×1920 PNG-Karte gespeichert!",
    "stickyTitle": "Möchtest du deinen kostenlosen 2-Minuten-Check starten?",
    "stickySub": "Ohne Anmeldung · 100 % lokal",
    "stickyBtn": "Gratis öffnen →",
    "title": "2026 Jahresend-Quiet-Burnout & Erholungs-Reset | DopaBrain",
    "heroTitle": "2026 Jahresend-Quiet-Burnout & Erholungs-Reset",
    "heroLead": "Erkenne stilles Ausbrennen im Dezember und baue lokal einen 7-Tage-Entlastungsplan.",
    "metaDesc": "Erkenne stilles Ausbrennen im Dezember und baue lokal einen 7-Tage-Entlastungsplan."
  },
  "fr": {
    "back": "← Les 200 Labos Bien-Être",
    "skip": "Aller à l’outil",
    "langLabel": "Langue :",
    "chip3": "100 % Local & Privé",
    "step1Badge": "ÉTAPE 1 • ÉVALUEZ VOS SIGNAUX ACTUELS (1 = CALME, 5 = INTENSE)",
    "step1Sub": "Toutes vos réponses restent 100 % privées dans votre navigateur local — aucune donnée n’est envoyée.",
    "inputLabel": "Optionnel : Ma règle calme personnelle à garder en tête (100 % local) :",
    "ctaBtn": "Générer mon protocole de reset",
    "resultBadge": "ÉTAPE 2 • VOTRE PROTOCOLE COMPORTEMENTAL CALME",
    "noteTitle": "Mon ancre personnelle",
    "meterLabel": "Indice de calme et clarté",
    "scriptTitle": "Phrase calme prête à copier",
    "stepsTitle": "3 actions concrètes pour retrouver le contrôle",
    "resetBtn": "Réinitialiser",
    "storyBtn": "Enregistrer la carte 1080×1920 (PNG)",
    "copyBtn": "Copier le script",
    "shareBtn": "Partager l’outil",
    "faqTitle": "Questions fréquentes",
    "refTitle": "Cadres psychologiques et références",
    "discTitle": "Note éditoriale d’auto-réflexion :",
    "discText": "Cet espace interactif est un outil éducatif de psychologie comportementale, ni conseil financier ni diagnostic médical.",
    "privacy": "Confidentialité",
    "terms": "Conditions",
    "copied": "Script copié !",
    "shared": "Lien de l’outil copié !",
    "savedCard": "Carte PNG 1080×1920 enregistrée !",
    "stickyTitle": "Envie de faire votre bilan gratuit en 2 minutes ?",
    "stickySub": "Sans inscription · 100 % local",
    "stickyBtn": "Ouvrir →",
    "title": "Reset Burn-out Silencieux Fin d’Année 2026 | DopaBrain",
    "heroTitle": "Reset Burn-out Silencieux Fin d’Année 2026",
    "heroLead": "Repérez l’épuisement silencieux de décembre et créez une rampe locale de récupération sur 7 jours.",
    "metaDesc": "Repérez l’épuisement silencieux de décembre et créez une rampe locale de récupération sur 7 jours."
  },
  "ru": {
    "back": "← Все 200 практик",
    "skip": "Перейти к инструменту",
    "langLabel": "Язык:",
    "chip3": "100% локально",
    "step1Badge": "ШАГ 1 • ОЦЕНИТЕ ТЕКУЩИЕ СИГНАЛЫ (1 = СПОКОЙНО, 5 = СИЛЬНО)",
    "step1Sub": "Все ответы остаются на 100% в вашем локальном браузере и никуда не отправляются.",
    "inputLabel": "Необязательно: моё личное правило спокойствия на сегодня (100% локально):",
    "ctaBtn": "Собрать мой план перезагрузки",
    "resultBadge": "ШАГ 2 • ВАШ ПОВЕДЕНЧЕСКИЙ ПРОТОКОЛ",
    "noteTitle": "Мой личный ориентир",
    "meterLabel": "Индекс спокойствия и ясности",
    "scriptTitle": "Готовая фраза для копирования",
    "stepsTitle": "3 практических шага для восстановления баланса",
    "resetBtn": "Сбросить",
    "storyBtn": "Сохранить карточку 1080×1920 (PNG)",
    "copyBtn": "Копировать фразу",
    "shareBtn": "Поделиться",
    "faqTitle": "Частые вопросы",
    "refTitle": "Научные источники и модели",
    "discTitle": "Примечание:",
    "discText": "Интерактивный инструмент для образовательной саморефлексии — не финансовый совет и не медицинский диагноз.",
    "privacy": "Конфиденциальность",
    "terms": "Условия",
    "copied": "Фраза скопирована!",
    "shared": "Ссылка скопирована!",
    "savedCard": "PNG-карточка 1080×1920 сохранена!",
    "stickyTitle": "Хотите пройти бесплатную 2-минутную проверку?",
    "stickySub": "Без регистрации · 100% локально",
    "stickyBtn": "Открыть →",
    "title": "Перезагрузка тихого выгорания в конце 2026 | DopaBrain",
    "heroTitle": "Перезагрузка тихого выгорания в конце 2026",
    "heroLead": "Проверьте 5 признаков скрытой усталости декабря и соберите 7-дневный план восстановления.",
    "metaDesc": "Проверьте 5 признаков скрытой усталости декабря и соберите 7-дневный план восстановления."
  },
  "hi": {
    "back": "← सभी 200 वेलनेस लैब",
    "skip": "टूल पर जाएँ",
    "langLabel": "भाषा:",
    "chip3": "100% लोकल प्राइवेट",
    "step1Badge": "चरण 1 • अपने वर्तमान संकेत जाँचें (1 = शांत, 5 = तीव्र)",
    "step1Sub": "आपके सभी उत्तर 100% आपके लोकल ब्राउज़र में रहते हैं—कोई भी निजी डेटा बाहर नहीं भेजा जाता।",
    "inputLabel": "वैकल्पिक: आज के लिए मेरा एक शांत नियम (100% लोकल):",
    "ctaBtn": "मेरा शांत रीसेट प्लान बनाएं",
    "resultBadge": "चरण 2 • आपका व्यवहार मनोविज्ञान प्रोटोकॉल",
    "noteTitle": "मेरा व्यक्तिगत नियम",
    "meterLabel": "स्थिरता और स्पष्टता सूचकांक",
    "scriptTitle": "तुरंत कॉपी करने योग्य शांत स्क्रिप्ट",
    "stepsTitle": "संतुलन वापस पाने के 3 व्यावहारिक कदम",
    "resetBtn": "रीसेट",
    "storyBtn": "1080×1920 कार्ड सहेजें (PNG)",
    "copyBtn": "स्क्रिप्ट कॉपी करें",
    "shareBtn": "टूल शेयर करें",
    "faqTitle": "अक्सर पूछे जाने वाले प्रश्न",
    "refTitle": "मनोवैज्ञानिक संदर्भ",
    "discTitle": "संपादकीय सूचना:",
    "discText": "यह केवल शैक्षिक आत्म-चिंतन उपकरण है—वित्तीय सलाह या चिकित्सकीय निदान नहीं।",
    "privacy": "गोपनीयता",
    "terms": "शर्तें",
    "copied": "स्क्रिप्ट कॉपी हो गई!",
    "shared": "टूल लिंक कॉपी हो गया!",
    "savedCard": "1080×1920 PNG कार्ड सहेजा गया!",
    "stickyTitle": "मुफ़्त 2-मिनट चेक आज़माना चाहते हैं?",
    "stickySub": "बिना लॉगिन · 100% लोकल",
    "stickyBtn": "मुफ़्त खोलें →",
    "title": "2026 साल के अंत का साइलेंट बर्नआउट रीसेट | DopaBrain",
    "heroTitle": "2026 साल के अंत का साइलेंट बर्नआउट रीसेट",
    "heroLead": "दिसंबर की छिपी मानसिक थकान जांचें और 7-दिन का शांत रिकवरी प्लान लोकल बनाएं।",
    "metaDesc": "दिसंबर की छिपी मानसिक थकान जांचें और 7-दिन का शांत रिकवरी प्लान लोकल बनाएं।"
  },
  "id": {
    "back": "← Semua 200 Wellness Lab",
    "skip": "Lompat ke alat",
    "langLabel": "Bahasa:",
    "chip3": "100% Privat Lokal",
    "step1Badge": "LANGKAH 1 • CEK SINYAL SAAT INI (1 = TENANG, 5 = KUAT)",
    "step1Sub": "Semua jawaban tetap 100% privat di browser lokal Anda—tidak ada data pribadi yang dikirim.",
    "inputLabel": "Opsional: Satu aturan tenang pribadi hari ini (100% lokal):",
    "ctaBtn": "Buat Rencana Tenang Saya",
    "resultBadge": "LANGKAH 2 • PROTOKOL PSIKOLOGI PERILAKU ANDA",
    "noteTitle": "Jangkar Pribadi Saya",
    "meterLabel": "Indeks Ketenangan & Kejernihan",
    "scriptTitle": "Kalimat Batasan Siap Salin",
    "stepsTitle": "3 Langkah Praktis Memulihkan Ketenangan",
    "resetBtn": "Atur Ulang",
    "storyBtn": "Simpan Kartu 1080×1920 (PNG)",
    "copyBtn": "Salin Teks",
    "shareBtn": "Bagikan Alat",
    "faqTitle": "Pertanyaan Umum",
    "refTitle": "Kerangka Psikologi & Referensi",
    "discTitle": "Catatan Editorial:",
    "discText": "Alat refleksi diri psikologi perilaku edukatif—bukan saran finansial atau diagnosis medis.",
    "privacy": "Privasi",
    "terms": "Ketentuan",
    "copied": "Teks disalin!",
    "shared": "Tautan alat disalin!",
    "savedCard": "Kartu PNG 1080×1920 tersimpan!",
    "stickyTitle": "Ingin cek profil lengkap gratis 2 menit?",
    "stickySub": "Tanpa login · 100% lokal",
    "stickyBtn": "Buka Gratis →",
    "title": "Reset Quiet Burnout Akhir Tahun 2026 | DopaBrain",
    "heroTitle": "Reset Quiet Burnout Akhir Tahun 2026",
    "heroLead": "Kenali kelelahan senyap Desember dan susun rencana pemulihan 7 hari secara lokal.",
    "metaDesc": "Kenali kelelahan senyap Desember dan susun rencana pemulihan 7 hari secara lokal."
  },
  "tr": {
    "back": "← Tüm 200 Wellness Lab",
    "skip": "Araca geç",
    "langLabel": "Dil:",
    "chip3": "%100 Yerel Gizli",
    "step1Badge": "ADIM 1 • GÜNCEL SİNYALLERİ KONTROL ET (1 = SAKİN, 5 = YOĞUN)",
    "step1Sub": "Tüm yanıtlarınız %100 yerel tarayıcınızda kalır; hiçbir kişisel veri sunucuya gönderilmez.",
    "inputLabel": "İsteğe bağlı: Bugün koruyacağım sakinlik kuralı (%100 yerel):",
    "ctaBtn": "Sakinleşme Planımı Oluştur",
    "resultBadge": "ADIM 2 • DAVRANIŞSAL SAKİNLEŞME PROTOKOLÜNÜZ",
    "noteTitle": "Kişisel Çapam",
    "meterLabel": "Sakinlik ve Netlik İndeksi",
    "scriptTitle": "Kopyalanabilir Sakinlik Mesajı",
    "stepsTitle": "Dengeyi Geri Kazanmak İçin 3 Adım",
    "resetBtn": "Sıfırla",
    "storyBtn": "1080×1920 Özet Kartı Kaydet (PNG)",
    "copyBtn": "Metni Kopyala",
    "shareBtn": "Aracı Paylaş",
    "faqTitle": "Sık Sorulan Sorular",
    "refTitle": "Psikolojik Çerçeveler ve Kaynaklar",
    "discTitle": "Editoryal Uyarı:",
    "discText": "Bu araç eğitici bir davranış psikolojisi öz-yansıtma aracıdır; yatırım tavsiyesi veya tıbbi tanı değildir.",
    "privacy": "Gizlilik",
    "terms": "Koşullar",
    "copied": "Metin kopyalandı!",
    "shared": "Araç bağlantısı kopyalandı!",
    "savedCard": "1080×1920 PNG kart kaydedildi!",
    "stickyTitle": "Ücretsiz 2 dakikalık kontrolü denemek ister misiniz?",
    "stickySub": "Üyelik yok · %100 yerel",
    "stickyBtn": "Ücretsiz Aç →",
    "title": "2026 Yıl Sonu Sessiz Tükenmişlik Sıfırlama | DopaBrain",
    "heroTitle": "2026 Yıl Sonu Sessiz Tükenmişlik Sıfırlama",
    "heroLead": "Aralık ayındaki gizli yorgunluğu ölçün ve yerel 7 günlük dinlenme planı oluşturun.",
    "metaDesc": "Aralık ayındaki gizli yorgunluğu ölçün ve yerel 7 günlük dinlenme planı oluşturun."
  }
};
  var AXES = [
    {
      "id": "emotional_numbness",
      "en": "Quiet Detachment — Going through meetings and messages on autopilot without caring",
      "ko": "조용한 정서적 이탈 — 겉으로는 출근·응답하지만 속으로는 텅 빈 오토파일럿 상태",
      "zh": "情绪麻木空心感 — 表面照常打卡运转，内心却毫无波澜",
      "ja": "感情の麻痺感 — 普通にこなしているのに心が空っぽに感じる",
      "es": "Desapego silencioso — Pasar reuniones y mensajes en piloto automático sin sentir implicación",
      "pt": "Desconexão silenciosa — Passar por reuniões e mensagens no automático sem se importar",
      "de": "Emotionale Taubheit — Äußerlich funktional, innerlich völlig leer",
      "fr": "Engourdissement émotionnel — Fonctionnel en surface mais vidé à l’intérieur"
    },
    {
      "id": "always_on_q4",
      "en": "Always-On December Sprint — Feeling pressure to close every loop before Dec 31",
      "ko": "12월 강박 스프린트 — 12월 31일 전에 모든 일을 끝내야 한다는 숨 막히는 압박",
      "zh": "年末收尾连轴转 — 即使下班脑子里仍在跑 Q4 待办与汇报",
      "ja": "年末タスク常時稼働 — 退勤後も締め業務が頭から離れない",
      "es": "Esprint siempre encendido de diciembre — Sentir presión por cerrar cada cabo antes del 31 dic",
      "pt": "Sprint sem fim de dezembro — Sentir pressão para fechar toda pendência antes de 31 dez",
      "de": "Q4-Dauerbetrieb — Auch nach Feierabend laufen Jahresend-To-dos weiter",
      "fr": "Mode continu fin d’année — Tâches de bouclage en boucle même le soir"
    },
    {
      "id": "rest_guilt",
      "en": "Rest Guilt — Feeling lazy or anxious whenever you sit down without a screen or checklist",
      "ko": "휴식 죄책감 — 아무것도 안 하고 쉬면 뒤처지는 것 같아 편히 쉬지 못함",
      "zh": "休息内疚感 — 一坐下来发呆就觉得自己在浪费时间",
      "ja": "休む罪悪感 — 何もしないで休むと怠けている気がして落ち着かない",
      "es": "Culpa al descansar — Sentirte perezoso o ansioso al sentarte sin pantalla ni lista de tareas",
      "pt": "Culpa por descansar — Sentir-se preguiçoso ou ansioso ao sentar sem tela nem lista",
      "de": "Schuldgefühle beim Ausruhen — Nichtstun fühlt sich wie Zeitverschwendung an",
      "fr": "Culpabilité du repos — Impression de perdre son temps dès que vous soufflez"
    },
    {
      "id": "cognitive_fog",
      "en": "Decision Sluggishness — Even tiny choices (dinner, replies) feel disproportionately heavy",
      "ko": "결정 피로와 뇌 피로 — 저녁 메뉴나 짧은 답장 같은 사소한 선택도 버거움",
      "zh": "年末脑雾卡顿 — 读一封普通邮件也要反复看三遍才能看懂",
      "ja": "年末ブレインフォグ — 短いメールを読むのにも頭が重く時間がかかる",
      "es": "Lentitud decisional — Hasta elegir la cena o contestar un mensaje pesa demasiado",
      "pt": "Lentidão decisória — Até escolhas pequenas (jantar, respostas) parecem pesadas demais",
      "de": "Jahresend-Nebel — Selbst einfache E-Mails kosten doppelte Konzentration",
      "fr": "Brouillard cognitif — Même un simple e-mail demande un effort démesuré"
    },
    {
      "id": "deferred_recovery",
      "en": "Missing Transition Buffer — Planning to jump straight from Dec 31 exhaustion into Jan 1 goals",
      "ko": "전환 버퍼 부재 — 12월 탈진 상태에서 회복 없이 바로 1월 새해 목표를 밀어붙이려 함",
      "zh": "透支式延后恢复 — 一直哄自己“忙完这周/跨完年再好好睡”",
      "ja": "回復の先送り — 「今年さえ乗り切れば休める」と限界を先延ばししている",
      "es": "Falta de transición — Planear saltar directo del agotamiento del 31 dic a metas del 1 ene",
      "pt": "Sem pausa de transição — Planejar pular direto da exaustão de 31 dez para metas de 1 jan",
      "de": "Aufgeschobene Erholung — Ständig sagen „nach dem Jahreswechsel ruhe ich mich aus“",
      "fr": "Repos sans cesse reporté — Se promettre de récupérer seulement après les fêtes"
    }
  ];
  var TIERS = {
    "low": {
      "enT": "Deep Quiet Burnout — Declare a 7-Day Year-End Decompression Buffer First",
      "enD": "Trying to design ambitious 2027 goals on an empty nervous system backfires. Shrink December to 3 must-do closures and schedule true zero-output rest first.",
      "enS": "\"To finish Q4 cleanly without dropping quality, I am deferring non-urgent items until January 6 and focusing strictly on our top two year-end deliverables.\"",
      "enL": [
        "Move every non-critical task onto a \"Review Jan 8\" parking list today.",
        "Protect 48 consecutive hours in late December with work chat notifications fully off.",
        "Delay 2027 goal planning until after 3 nights of steady sleep."
      ],
      "koT": "깊은 조용한 번아웃 — 새해 목표보다 7일 연말 디컴프레션 버퍼가 먼저입니다",
      "koD": "배터리가 바닥난 신경계로 2027년 계획을 세우면 작심삼일과 자책만 커집니다. 12월은 필수 마감 3개만 남기고 무자극 휴식부터 확보하세요.",
      "koS": "\"연말 핵심 마무리의 완성도를 지키기 위해, 시급하지 않은 안건은 1월 첫째 주로 순연하고 최우선 과제 2건에 집중하겠습니다.\"",
      "koL": [
        "비핵심 업무와 개인 할 일을 오늘 바로 \"1월 8일 재검토\" 보류함으로 옮기세요.",
        "12월 말 최소 48시간은 업무 메신저 알림을 완전히 끄고 회복하세요.",
        "2027년 신년 계획은 충분히 3일 이상 숙면한 뒤에 세우세요."
      ],
      "zhT": "重度年末静默倦怠 — 立刻启动 7 天低耗能减压坡道",
      "zhD": "隐性倦怠最危险的地方在于你看起来仍在正常运转，直到跨年后彻底垮掉。现在砍掉 30% 非必要年末负担，才能轻装走进 2027。",
      "zhS": "“十二月我只守住最核心的 2 件事，其余全部安心推迟到明年一月中旬。”",
      "zhL": [
        "今天立刻取消或推迟 2 项非必须的十二月社交或低价值任务。",
        "连续 7 天每晚固定提前 30 分钟关掉工作与信息流。",
        "每天安排 20 分钟毫无产出目的的散步、发呆或泡澡。"
      ],
      "jaT": "強い年末サイレント・バーンアウト — 今すぐ7日間の低負荷リカバリーを開始",
      "jaD": "静かなバーンアウトは普段通り動けてしまうため気づきにくく、年明けに一気に崩れます。今すぐ非必須タスクを3割手放しましょう。",
      "jaS": "「12月は本当に大事な2つだけを守り、残りは安心して1月中旬へ送る。」",
      "jaL": [
        "今日すぐ不要な年末予定や低優先タスクを2つキャンセル・延期します。",
        "7日間連続で就寝30分前に仕事・SNSを完全終了しましょう。",
        "毎日20分、成果を求めない散歩やぼーっとする時間を確保します。"
      ],
      "esT": "Desgaste silencioso profundo — Declara primero 7 días de descompresión de fin de año",
      "esD": "Diseñar metas ambiciosas para 2027 con el sistema nervioso vacío sale mal. Reduce diciembre a 3 cierres imprescindibles y programa primero descanso real sin productividad.",
      "esS": "\"Para cerrar bien el Q4 sin bajar calidad, pospongo lo no urgente al 6 de enero y me centro estrictamente en nuestros dos entregables clave de fin de año.\"",
      "esL": [
        "Pasa hoy cada tarea no crítica a una lista de espera llamada \"Revisar 8 de enero\".",
        "Protege 48 horas seguidas a fines de diciembre con notificaciones laborales apagadas.",
        "Aplaza planear metas de 2027 hasta después de 3 noches seguidas de buen sueño."
      ],
      "ptT": "Burnout silencioso profundo — Declare primeiro 7 dias de descompressão de fim de ano",
      "ptD": "Planejar metas ambiciosas para 2027 com o sistema nervoso vazio sai pela culatra. Encolha dezembro a 3 fechamentos essenciais e garanta descanso real primeiro.",
      "ptS": "\"Para fechar bem o Q4 sem perder qualidade, estou adiando itens não urgentes para 6 de janeiro e focando apenas nas duas entregas principais de fim de ano.\"",
      "ptL": [
        "Mova hoje toda tarefa não crítica para uma lista \"Revisar em 8 de janeiro\".",
        "Proteja 48 horas seguidas no fim de dezembro com notificações de trabalho desligadas.",
        "Adie o planejamento de 2027 para depois de 3 noites seguidas de sono firme."
      ],
      "deT": "Starker stiller Jahresend-Burnout — Sofort 7-Tage-Entlastungsrampe starten",
      "deD": "Stiller Burnout fällt kaum auf, weil du weiter funktionierst – bis im Januar gar nichts mehr geht. Streiche jetzt 30 % unnötiger Dezember-Pflichten.",
      "deS": "„Im Dezember schütze ich nur meine 2 wichtigsten Dinge; alles andere darf ruhig bis Mitte Januar warten.“",
      "deL": [
        "Sage oder verschiebe heute 2 unwichtige Dezember-Verpflichtungen.",
        "Schalte 7 Abende in Folge 30 Minuten früher komplett offline.",
        "Plane täglich 20 Minuten absichtslose Ruhe ohne Produktivitätsdruck ein."
      ],
      "frT": "Burn-out silencieux intense — Lancez une rampe de décompression de 7 jours",
      "frD": "Le burn-out silencieux se cache derrière une façade efficace avant l’effondrement de janvier. Allégez dès maintenant 30 % de votre charge de décembre.",
      "frS": "« En décembre, je protège uniquement mes 2 priorités ; tout le reste peut attendre mi-janvier sans culpabilité. »",
      "frL": [
        "Annulez ou reportez aujourd’hui 2 obligations non essentielles de décembre.",
        "Coupez travail et écrans 30 minutes plus tôt pendant 7 soirs.",
        "Offrez-vous 20 minutes par jour de vrai calme sans objectif productif."
      ]
    },
    "mid": {
      "enT": "Moderate Q4 Strain — Trim 20% of December Noise & Add Daily Exhale Anchors",
      "enD": "You are still functioning well, but silent fatigue is accumulating. Cutting one optional obligation per week protects your January momentum.",
      "enS": "\"December is a bit packed on my end—can we catch up properly in mid-January when we both have breathing room?\"",
      "enL": [
        "Write a 3-item \"Done Enough for 2026\" list and celebrate what you survived.",
        "Swap 15 minutes of evening news/scroll for warm light and zero-input rest.",
        "Block a 2-hour buffer day before returning to full 2027 cadence."
      ],
      "koT": "중간 수준 연말 피로 — 12월 일정 20%를 덜어내고 매일 15분 이완을 고정하세요",
      "koD": "아직 일상 기능은 유지되지만 조용한 탈진이 쌓이고 있습니다. 매주 선택 일정 1개씩만 비워도 1월 컨디션이 확연히 달라집니다.",
      "koS": "\"12월 일정이 다소 빠듯해서, 서로 여유가 생기는 1월 중순에 편하게 다시 뵈어도 괜찮을까요?\"",
      "koL": [
        "\"2026년 이만하면 충분했다\" 완료 목록 3줄을 적고 한 해를 닫으세요.",
        "저녁 뉴스·숏폼 15분을 따뜻한 조명 아래 무자극 휴식으로 바꾸세요.",
        "2027년 첫 주 전에 최소 반나절의 전환 버퍼 시간을 미리 비워 두세요."
      ],
      "zhT": "中度年末能量漏水 — 守住底线睡眠并清理 1 项消耗源",
      "zhD": "还能稳住局面，但十二月琐事正在悄悄透支开年精力。",
      "zhS": "“我选择带着余电跨入 2027，而不是把电量榨干到 0%。”",
      "zhL": [
        "把十二月待办清单直接划掉三分之一。",
        "周末至少留出半天彻底远离手机通知。",
        "睡前喝温水、做 3 分钟肩颈拉伸卸下疲劳。"
      ],
      "jaT": "中程度の年末消耗 — 睡眠と1つの境界を守って余力を残しましょう",
      "jaD": "大きく崩れてはいませんが、細かな年末用事がじわじわ体力を削っています。",
      "jaS": "「バッテリー0%ではなく、余裕を残した状態で2027年を迎える。」",
      "jaL": [
        "12月のやる事リストから3分の1を思い切って削ります。",
        "週末の半日は通知オフの静かな時間を確保しましょう。",
        "寝る前3分の肩回しと温かい飲み物で1日を閉じます。"
      ],
      "esT": "Tensión moderada de fin de año — Recorta 20% del ruido de diciembre y respira",
      "esD": "Sigues funcionando bien, pero se acumula fatiga silenciosa. Quitar un compromiso opcional por semana protege tu impulso de enero.",
      "esS": "\"Mi diciembre viene algo cargado; ¿te parece si retomamos con calma a mediados de enero cuando tengamos aire?\"",
      "esL": [
        "Escribe una lista de 3 logros \"Suficiente por 2026\" y celebra lo que superaste.",
        "Cambia 15 minutos nocturnos de noticias por luz cálida y descanso sin estímulos.",
        "Bloquea un día colchón de 2 horas antes de volver al ritmo pleno de 2027."
      ],
      "ptT": "Tensão moderada de Q4 — Corte 20% do ruído de dezembro e adicione pausas diárias",
      "ptD": "Você segue rendendo bem, mas a fadiga silenciosa está acumulando. Cortar um compromisso opcional por semana protege seu fôlego em janeiro.",
      "ptS": "\"Meu dezembro está bem cheio por aqui — podemos retomar com calma em meados de janeiro quando ambos tivermos mais espaço?\"",
      "ptL": [
        "Escreva uma lista de 3 itens \"Já foi suficiente em 2026\" e celebre o que você superou.",
        "Troque 15 minutos de notícias/scroll à noite por luz quente e descanso sem telas.",
        "Bloqueie um bloco tampão de 2 horas antes de retomar o ritmo cheio de 2027."
      ],
      "deT": "Moderate Jahresend-Erschöpfung — Puffer schützen & 1 Energieräuber streichen",
      "deD": "Du hältst den Kurs, aber Dezember-Kleinkram zehrt still an deinen Reserven.",
      "deS": "„Ich starte mit Restenergie ins Jahr 2027 – nicht bei 0 %.“",
      "deL": [
        "Streiche ein Drittel deiner Dezember-To-do-Liste.",
        "Halte mindestens einen halben Wochenendtag komplett ohne Push-Alarme frei.",
        "Löse abends mit 3 Minuten Dehnen die Tagesanspannung."
      ],
      "frT": "Fatigue modérée de fin d’année — Protégez votre réserve d’énergie",
      "frD": "Vous tenez bon, mais les micro-obligations de décembre grignotent votre réserve.",
      "frS": "« Je choisis d’entrer en 2027 avec de l’énergie en réserve, pas à 0 %. »",
      "frL": [
        "Rayez un tiers de votre liste de décembre.",
        "Gardez une demi-journée de week-end sans aucune notification.",
        "Relâchez les tensions avec 3 minutes d’étirements le soir."
      ]
    },
    "high": {
      "enT": "Balanced Year-End Reserve — Close 2026 Gently & Enter 2027 Clear-Headed",
      "enD": "Your energy boundaries are holding steady. Use a gentle closure review to lock in what worked in 2026.",
      "enS": "\"Rest is part of finishing the year well, not a reward I have to earn.\"",
      "enL": [
        "List 3 things that gave you energy in 2026.",
        "Pick 1 habit to leave behind in December.",
        "Keep your first week of January intentionally 20% lighter."
      ],
      "koT": "안정적 연말 컨디션 — 2026년을 차분히 닫고 맑은 머리로 2027년을 맞으세요",
      "koD": "연말 에너지 경계가 잘 지켜지고 있습니다. 가벼운 회고로 2026년에 잘 맞았던 루틴만 2027년으로 가져가세요.",
      "koS": "\"휴식은 연말을 잘 마무리하는 필수 과정이지, 다 끝내야 받는 보상이 아니다.\"",
      "koL": [
        "2026년에 내 에너지를 채워 준 3가지를 기록하세요.",
        "12월에 내려놓고 갈 습관 1가지를 고르세요.",
        "1월 첫 주는 의도적으로 일정을 20% 가볍게 시작하세요."
      ],
      "zhT": "从容稳健的年末节奏 — 轻盈蓄力迎接 2027",
      "zhD": "你很好地平衡了收尾与休养，正以充沛清透的状态迎接新年。",
      "zhS": "“温柔收尾，就是给 2027 最好的开场白。”",
      "zhL": [
        "记录 3 件今年让你感到骄傲的小事。",
        "继续守护规律作息与轻松社交边界。",
        "安然享受年末慢下来的温度。"
      ],
      "jaT": "健やかな年末ペース — 軽やかに2027年へ進めています",
      "jaD": "締めくくりと休息のバランスが良く、心地よく新年を迎えられそうです。",
      "jaS": "「穏やかな締めくくりこそ、2027年への最高のスタート。」",
      "jaL": [
        "今年自分を褒めたい小さな出来事を3つ書き留めましょう。",
        "心地よい睡眠と社交の境界をそのまま保ってください。",
        "年末ならではの静かな余白をゆっくり楽しみましょう。"
      ],
      "esT": "Reserva equilibrada de fin de año — Cierra 2026 con calma y entra lúcido a 2027",
      "esD": "Tus límites energéticos se mantienen firmes. Usa una revisión amable de cierre para consolidar lo que funcionó en 2026.",
      "esS": "\"Descansar es parte de cerrar bien el año, no un premio que deba ganarme.\"",
      "esL": [
        "Anota 3 cosas que te dieron energía en 2026.",
        "Elige 1 hábito para dejar atrás en diciembre.",
        "Haz la primera semana de enero un 20% más ligera a propósito."
      ],
      "ptT": "Reserva equilibrada de fim de ano — Feche 2026 com calma e entre lúcido em 2027",
      "ptD": "Seus limites de energia estão firmes. Faça uma revisão leve de encerramento para fixar o que funcionou em 2026.",
      "ptS": "\"Descansar faz parte de fechar bem o ano, não é um prêmio que eu precise merecer.\"",
      "ptL": [
        "Liste 3 coisas que te deram energia em 2026.",
        "Escolha 1 hábito para deixar para trás em dezembro.",
        "Mantenha a primeira semana de janeiro 20% mais leve de propósito."
      ],
      "deT": "Geerdeter Jahresausklang — Erholt bereit für 2027",
      "deD": "Du balancierst Abschluss und Erholung hervorragend und gehst klar ins neue Jahr.",
      "deS": "„Ein ruhiger Abschluss ist der beste Start in 2027.“",
      "deL": [
        "Notiere 3 kleine Dinge aus 2026, auf die du stolz bist.",
        "Behalte deine gesunden Schlaf- und Freizeitgrenzen bei.",
        "Genieße bewusste, entschleunigte Jahresendtage."
      ],
      "frT": "Fin d’année apaisée — Prêt pour 2027 en douceur",
      "frD": "Vous équilibrez parfaitement clôture et récupération pour aborder la nouvelle année.",
      "frS": "« Terminer l’année sereinement est le plus bel élan pour 2027. »",
      "frL": [
        "Notez 3 petites victoires de 2026 qui vous rendent fier.",
        "Maintenez ce beau rythme de repos et de limites claires.",
        "Savourez le calme de cette transition."
      ]
    }
  };
  var STORAGE_KEY = "dopabrain_quiet_burnout_2026_v1";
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
      window.gtag('event', "quiet_burnout_2026_complete", {
        tool_slug: "year-end-quiet-burnout-decompression",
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
      var shareUrl = "https://dopabrain.com/portal/tools/year-end-quiet-burnout-decompression.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
      }
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute();
      var lk = locKey();
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "year-end-quiet-burnout-decompression",
        filename: "dopabrain-year-end-quiet-burnout-decompression-card.png",
        badge: "2026 YEAR-END RESET • QUIET BURNOUT & DECOMPRESSION",
        headline: res.tier[lk + 'T'] || res.tier.enT,
        subtitle: t('meterLabel') + ': ' + res.pct + '%',
        metrics: [
          { label: 'Index', value: res.pct + '%' },
          { label: 'Mode', value: res.band.toUpperCase() }
        ],
        quote: res.tier[lk + 'S'] || res.tier.enS,
        accent: "#6366f1",
        accent2: "#0ea5e9"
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