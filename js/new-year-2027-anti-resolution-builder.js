/* 2027 Anti-Resolution & Identity Habit Architect
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "2027 Anti-Resolution & Identity Habit Architect | DopaBrain",
    "metaDesc": "Tired of January resolutions dying by week three? Replace willpower goals with 1 identity anchor, an If-Then cue, and a \"Bad-Day\" Minimum Viable Habit locally.",
    "kicker": "2027 NEW YEAR TREND • ANTI-RESOLUTION HABIT ARCHITECT",
    "heroTitle": "2027 Anti-Resolution & Identity Habit Architect",
    "heroLead": "Tired of January resolutions dying by week three? Replace willpower goals with 1 identity anchor, an If-Then cue, and a \"Bad-Day\" Minimum Viable Habit locally.",
    "chip1": "5 Resolution Traps",
    "chip2": "Bad-Day MVH Rule",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • AUDIT YOUR 2027 HABIT FRAGILITY POINTS (1 = SOLID, 5 = HIGH RISK)",
    "step1Title": "Why have past New Year resolutions faded by February?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: My 2-minute \"Bad-Day\" Minimum Viable Habit for 2027 (100% local):",
    "ctaBtn": "Build My 2027 Anti-Resolution Blueprint",
    "resultBadge": "STEP 2 • YOUR 2027 IDENTITY & MINIMUM VIABLE HABIT SYSTEM",
    "noteTitle": "My 2027 Bad-Day Minimum Habit",
    "meterLabel": "2027 Habit Durability Index",
    "scriptTitle": "Your 2027 Implementation Intention (If-Then Formula)",
    "stepsTitle": "3 Behavioral Science Rules to Make 2027 Stick Past February",
    "stickyTitle": "Meet the 2027+ Future Self your habits are building toward",
    "stickySub": "Take the free 3-Min Future Self Test",
    "stickyBtn": "Future Self →",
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
    "title": "2027 안티-결심 & 최소 실행 습관(MVH) 설계기 | DopaBrain",
    "metaDesc": "작심삼일 대신 정체성 문장·If-Then 트리거·지친 날 2분 최소 습관으로 2027 루틴을 설계합니다.",
    "kicker": "2027 신년 트렌드 · 안티-결심 & 최소 실행 습관(MVH) 설계기",
    "heroTitle": "2027 안티-결심 & 최소 실행 습관(MVH) 설계기",
    "heroLead": "작심삼일 대신 정체성 문장·If-Then 트리거·지친 날 2분 최소 습관으로 2027 루틴을 설계합니다.",
    "chip1": "5가지 작심삼일 함정",
    "chip2": "컨디션 저하일 최소습관",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 2027 새해 계획이 무너지는 지점 점검 (1 = 탄탄함, 5 = 붕괴 위험)",
    "step1Title": "과거 새해 결심이 2월 전에 흐지부지됐던 가장 큰 이유는?",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
    "inputLabel": "선택: 지친 날에도 지킬 2027년 2분 최소 실행 습관 1가지 (100% 로컬):",
    "ctaBtn": "내 2027 안티-결심 설계도 보기",
    "resultBadge": "2단계 • 2027 정체성 기반 최소 실행 습관(MVH) 시스템",
    "noteTitle": "내 2027 최소 실행 습관",
    "meterLabel": "2027 습관 지속력 지수",
    "scriptTitle": "뇌과학 기반 2027 실행 의도(If-Then) 공식",
    "stepsTitle": "2027년 루틴을 2월 이후까지 유지하는 3가지 행동과학 원칙",
    "stickyTitle": "2027년 새 습관이 만들어 갈 미래의 나 유형을 확인해 볼까요?",
    "stickySub": "무료 3분 미래의 나 테스트 바로가기",
    "stickyBtn": "미래의 나 →",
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
    "title": "2027反新年决心与最小可行习惯架构师 | DopaBrain",
    "heroTitle": "2027反新年决心与最小可行习惯架构师",
    "heroLead": "告别三分钟热度，用身份锚点、If-Then触发器和“低电量2分钟习惯”稳步开启2027。",
    "metaDesc": "告别三分钟热度，用身份锚点、If-Then触发器和“低电量2分钟习惯”稳步开启2027。"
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
    "title": "2027アンチ新年の抱負＆最小習慣アーキテクト | DopaBrain",
    "heroTitle": "2027アンチ新年の抱負＆最小習慣アーキテクト",
    "heroLead": "三日坊主を防ぎ、アイデンティティ・If-Then計画・疲れた日の2分最小習慣を設計します。",
    "metaDesc": "三日坊主を防ぎ、アイデンティティ・If-Then計画・疲れた日の2分最小習慣を設計します。"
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
    "title": "Arquitecto de Anti-Propósitos y Hábitos 2027 | DopaBrain",
    "heroTitle": "Arquitecto de Anti-Propósitos y Hábitos 2027",
    "heroLead": "Sustituye metas frágiles por identidad, reglas Si-Entonces y un hábito mínimo de 2 minutos.",
    "metaDesc": "Sustituye metas frágiles por identidad, reglas Si-Entonces y un hábito mínimo de 2 minutos."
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
    "title": "Arquiteto de Anti-Resoluções e Hábitos 2027 | DopaBrain",
    "heroTitle": "Arquiteto de Anti-Resoluções e Hábitos 2027",
    "heroLead": "Troque promessas frágeis por identidade, gatilho Se-Então e hábito mínimo de 2 minutos.",
    "metaDesc": "Troque promessas frágeis por identidade, gatilho Se-Então e hábito mínimo de 2 minutos."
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
    "title": "2027 Anti-Vorsatz & Minimal-Gewohnheits-Architekt | DopaBrain",
    "heroTitle": "2027 Anti-Vorsatz & Minimal-Gewohnheits-Architekt",
    "heroLead": "Ersetze Neujahrsvorsätze durch Identität, Wenn-Dann-Pläne und 2-Minuten-Schlechttag-Habits.",
    "metaDesc": "Ersetze Neujahrsvorsätze durch Identität, Wenn-Dann-Pläne und 2-Minuten-Schlechttag-Habits."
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
    "title": "Architecte Anti-Résolutions & Habitudes 2027 | DopaBrain",
    "heroTitle": "Architecte Anti-Résolutions & Habitudes 2027",
    "heroLead": "Remplacez la volonté fragile par l’identité, le plan Si-Alors et une micro-habitude de 2 min.",
    "metaDesc": "Remplacez la volonté fragile par l’identité, le plan Si-Alors et une micro-habitude de 2 min."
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
    "title": "Архитектор анти-обещаний и микропривычек 2027 | DopaBrain",
    "heroTitle": "Архитектор анти-обещаний и микропривычек 2027",
    "heroLead": "Замените хрупкие цели на идентичность, триггер «Если–То» и 2-минутную привычку для сложных дней.",
    "metaDesc": "Замените хрупкие цели на идентичность, триггер «Если–То» и 2-минутную привычку для сложных дней."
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
    "title": "2027 एंटी-रेज़ोल्यूशन व मिनी-हैबिट आर्किटेक्ट | DopaBrain",
    "heroTitle": "2027 एंटी-रेज़ोल्यूशन व मिनी-हैबिट आर्किटेक्ट",
    "heroLead": "कमज़ोर संकल्पों की जगह पहचान, If-Then ट्रिगर और 2-मिनट की न्यूनतम आदत लोकल बनाएं।",
    "metaDesc": "कमज़ोर संकल्पों की जगह पहचान, If-Then ट्रिगर और 2-मिनट की न्यूनतम आदत लोकल बनाएं।"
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
    "title": "Arsitek Anti-Resolusi & Kebiasaan Mini 2027 | DopaBrain",
    "heroTitle": "Arsitek Anti-Resolusi & Kebiasaan Mini 2027",
    "heroLead": "Ganti resolusi rapuh dengan identitas, pemicu Jika-Maka, dan kebiasaan minimal 2 menit.",
    "metaDesc": "Ganti resolusi rapuh dengan identitas, pemicu Jika-Maka, dan kebiasaan minimal 2 menit."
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
    "title": "2027 Anti-Karar ve Mini Alışkanlık Mimarı | DopaBrain",
    "heroTitle": "2027 Anti-Karar ve Mini Alışkanlık Mimarı",
    "heroLead": "Kırılgan yılbaşı kararlarını kimlik, Eğer-O Zaman planı ve 2 dakikalık mini alışkanlıkla değiştirin.",
    "metaDesc": "Kırılgan yılbaşı kararlarını kimlik, Eğer-O Zaman planı ve 2 dakikalık mini alışkanlıkla değiştirin."
  }
};
  var AXES = [
    {
      "id": "too_many_goals",
      "en": "Resolution Overload — Trying to overhaul sleep, gym, diet, money & reading all on Jan 1",
      "ko": "목표 과적 — 1월 1일부터 운동·독서·저축·수면을 한꺼번에 5개씩 바꾸려 함",
      "zh": "一次立太多 Flag — 同时列了 5～10 个宏大新年目标",
      "ja": "目標の盛りすぎ — 新年の抱負を5〜10個同時に立ててしまっている",
      "es": "Sobrecarga de propósitos — Intentar cambiar sueño, gimnasio, dieta, dinero y lectura el 1 de enero",
      "pt": "Excesso de resoluções — Tentar mudar sono, academia, dieta, dinheiro e leitura tudo em 1º de jan",
      "de": "Zu viele Ziele gleichzeitig — 5–10 große Neujahrsvorsätze auf einmal",
      "fr": "Trop d’objectifs à la fois — Empiler 5 à 10 grandes résolutions en janvier"
    },
    {
      "id": "best_day_only",
      "en": "Best-Day-Only Design — Routine requires 60 minutes of peak energy and collapses on busy days",
      "ko": "최상 컨디션 전용 설계 — 여유로운 날에만 가능한 1시간 루틴이라 바쁜 날 바로 무너짐",
      "zh": "只按精力满分日设计 — 计划前提是“每天都精力充沛且毫不加班”",
      "ja": "絶好調の日前提 — 疲れも残業もない理想の1日基準で計画している",
      "es": "Diseño solo para días ideales — Rutina que exige 60 min de energía pico y colapsa en días ocupados",
      "pt": "Plano só para o melhor dia — Rotina que exige 60 minutos de pico e desaba em dias corridos",
      "de": "Nur für Bestform-Tage geplant — Keine Version für müde oder stressige Tage",
      "fr": "Pensé pour les jours parfaits — Zéro version pour les jours fatigués"
    },
    {
      "id": "all_or_nothing",
      "en": "All-or-Nothing Streak Guilt — Missing 1 day feels like failure and triggers quitting the whole month",
      "ko": "전부 아니면 전무 사고 — 하루 빠지면 실패했다고 느껴 한 달 전체를 포기함",
      "zh": "全或无完美主义 — 只要漏做一天就觉得前功尽弃干脆放弃",
      "ja": "完璧主義（0か100か） — 1日抜けただけで全部ダメだと投げ出しやすい",
      "es": "Culpa de racha todo o nada — Faltar 1 día se siente como fracaso y hace abandonar todo el mes",
      "pt": "Culpa de tudo ou nada — Falhar 1 dia parece derrota e faz largar o mês inteiro",
      "de": "Alles-oder-Nichts — Ein verpasster Tag fühlt sich wie komplettes Scheitern an",
      "fr": "Tout ou rien — Un seul jour manqué donne envie de tout abandonner"
    },
    {
      "id": "no_anchor_cue",
      "en": "Vague Timing — Saying \"I will exercise more\" without tying it to an existing daily cue",
      "ko": "모호한 시간 트리거 — \"더 자주 하기\"만 적고 기존 일상 행동(커피·퇴근)에 묶지 않음",
      "zh": "缺少触发锚点 — 只说“多运动/多读书”，没绑定具体时间地点",
      "ja": "トリガー不在 — 「運動する」だけで具体的な時間やきっかけが決まっていない",
      "es": "Horario vago — Decir \"haré más ejercicio\" sin atarlo a una señal diaria que ya existe",
      "pt": "Horário vago — Dizer \"vou me exercitar mais\" sem prender a um gatilho diário que já existe",
      "de": "Kein fester Auslöser — Vages Ziel ohne konkreten „Nach X mache ich Y“-Anker",
      "fr": "Aucun déclencheur précis — Objectif flou sans ancre « Après X, je fais Y »"
    },
    {
      "id": "outcome_only",
      "en": "Outcome Obsession — Focusing on a distant metric instead of a daily identity vote",
      "ko": "결과 수치 집착 — 오늘의 작은 정체성 행동보다 멀리 있는 최종 숫자만 바라봄",
      "zh": "只盯远期数字 — 眼里只有减重/存款结果，忘了每天享受的小身份感",
      "ja": "結果数字のみ — 数値目標ばかり追って日々の小さなアイデンティティがない",
      "es": "Obsesión por el resultado — Mirar una meta lejana en vez de votar cada día por tu identidad",
      "pt": "Obsessão pelo resultado — Focar só numa métrica distante em vez do voto diário de identidade",
      "de": "Nur Ergebniszahlen — Fokus auf Endziel statt täglicher Identität",
      "fr": "Uniquement le résultat — Obsédé par le chiffre final sans identité quotidienne"
    }
  ];
  var TIERS = {
    "low": {
      "enT": "High Willpower Fragility — Cut to 1 Single Habit & Shrink It to 2 Minutes",
      "enD": "Willpower drops sharply in week two of January. Shrink your 2027 goal to a \"Bad-Day\" floor so tiny you can do it while exhausted.",
      "enS": "\"In 2027, I am the kind of person who never misses twice. Right after [existing morning cue], I will do my 2-minute floor version—and count it as a full win.\"",
      "enL": [
        "Pause 4 of your 5 New Year goals until April; keep only ONE Q1 anchor habit.",
        "Define both a Good-Day version (20 min) and a Bad-Day floor (2 min).",
        "Track quantitative micro-wins (e.g., 2 pages) instead of harsh pass/fail checkboxes."
      ],
      "koT": "의지력 소모 위험 높음 — 목표를 딱 1개로 줄이고 2분 최소 버전으로 축소하세요",
      "koD": "1월 둘째 주부터 의지력은 급격히 떨어집니다. 야근하고 피곤한 날에도 할 수 있는 2분 바닥 버전(MVH) 하나만 남기세요.",
      "koS": "\"2027년의 나는 이틀 연속 쉬지 않는 사람이다. [아침 커피/퇴근 직후]에 2분 최소 버전을 실행하고, 그것만으로도 오늘의 성공으로 인정한다.\"",
      "koL": [
        "새해 목표 5개 중 4개는 4월로 보류하고 1분기 핵심 습관 딱 1개만 남기세요.",
        "컨디션 좋은 날 버전(20분)과 지친 날 바닥 버전(2분)을 둘 다 적어 두세요.",
        "성공/실패 O·X 대신 2페이지·5분 같은 정량 마이크로 기록으로 연속성을 지키세요."
      ],
      "zhT": "易碎型旧决心 — 立刻精简为 1 个身份标签 + “累瘫日 2 分钟最低习惯（MVH）”",
      "zhD": "BJ Fogg 微习惯研究证实：决定 2027 成败的不是元旦那天的激情，而是你加班累瘫那天依然能轻松完成的 2 分钟底线动作。",
      "zhS": "“2027 年我不靠完美打卡，我只守住一个 2 分钟最低可行习惯——就算今天累垮也能轻松赢下一局。”",
      "zhL": [
        "把 10 个目标砍到只剩 1 个核心身份方向（如“每天动一动的人”）。",
        "写下“累瘫日 2 分钟保底版”（如换上运动鞋走 2 分钟 / 读 1 页书）。",
        "直接挂靠在已有习惯之后：“早晨倒完咖啡后，立刻做这 2 分钟”。"
      ],
      "jaT": "折れやすい旧来の抱負 — 1つの軸＋「疲れた日の2分最小習慣」へ作り替えましょう",
      "jaD": "BJフォッグ博士の習慣研究通り、継続を決めるのは元日の気合ではなく疲れた日でもできる「2分の最低ライン」です。",
      "jaS": "「2027年は完璧主義を捨て、どんなに疲れた日でも達成できる2分最小習慣を1つだけ守る。」",
      "jaL": [
        "目標を1つだけのアイデンティティ軸に絞り込みます。",
        "最悪に疲れた日用の「2分版（本を1ページ・靴を履いて2分歩く）」を決めます。",
        "既存の習慣に直結させましょう（例：朝のコーヒーを淹れたらすぐ2分）。"
      ],
      "esT": "Alta fragilidad de voluntad — Quédate con 1 solo hábito y redúcelo a 2 minutos",
      "esD": "La fuerza de voluntad cae fuerte en la segunda semana de enero. Reduce tu meta de 2027 a un piso mínimo de \"Día Malo\" tan pequeño que puedas hacerlo cansado.",
      "esS": "\"En 2027 soy alguien que nunca falla dos veces seguidas. Justo después de [señal matutina actual], haré mi versión de 2 minutos y contará como triunfo completo.\"",
      "esL": [
        "Pausa 4 de tus 5 metas de Año Nuevo hasta abril; conserva SOLO UN hábito ancla para el Q1.",
        "Define versión de Día Bueno (20 min) y piso de Día Malo (2 min).",
        "Registra micro-victorias concretas (ej. 2 páginas) en lugar de casillas rígidas de éxito o fallo."
      ],
      "ptT": "Alta fragilidade de vontade — Fique com 1 único hábito e encolha para 2 minutos",
      "ptD": "A força de vontade cai forte na segunda semana de janeiro. Encolha sua meta de 2027 para um piso de \"Dia Ruim\" tão pequeno que você consiga fazer exausto.",
      "ptS": "\"Em 2027 sou alguém que nunca falha duas vezes seguidas. Logo após [gatilho diário existente], faço minha versão de 2 minutos — e conto como vitória cheia.\"",
      "ptL": [
        "Pause 4 das suas 5 metas até abril; mantenha APENAS UM hábito âncora no Q1.",
        "Defina tanto a versão de Dia Bom (20 min) quanto o piso de Dia Ruim (2 min).",
        "Acompanhe micro-vitórias quantitativas (ex.: 2 páginas) em vez de tudo ou nada."
      ],
      "deT": "Fragile Neujahrsvorsätze — Auf 1 Identitäts-Anker + 2-Minuten-Minimum reduzieren",
      "deD": "BJ Foggs Tiny-Habits-Forschung zeigt: Nicht Neujahrs-Euphorie entscheidet über 2027, sondern die winzige 2-Minuten-Version für müde Tage.",
      "deS": "„2027 verlasse ich mich nicht auf Perfektion, sondern auf eine 2-Minuten-Gewohnheit, die selbst an miesen Tagen klappt.“",
      "deL": [
        "Streiche alle Nebenziele und wähle genau 1 Identitäts-Fokus für Q1.",
        "Definiere deine 2-Minuten-Schlechtwetter-Version (z. B. 1 Seite lesen).",
        "Verknüpfe sie mit einem festen Anker: „Nach dem Morgenkaffee mache ich 2 Minuten…“"
      ],
      "frT": "Résolutions fragiles — Passez à 1 identité + 1 micro-habitude de 2 minutes",
      "frD": "Les recherches Tiny Habits de BJ Fogg prouvent que 2027 se joue sur la version de 2 minutes faisable même les jours épuisés.",
      "frS": "« En 2027, je remplace les résolutions rigides par une micro-habitude de 2 minutes imbattable même les mauvais jours. »",
      "frL": [
        "Réduisez votre liste à 1 seul axe d’identité pour le trimestre.",
        "Définissez votre version « jour épuisé » de 2 minutes (1 page, 2 min de marche).",
        "Ancrez-la après un geste existant : « Après mon café du matin, je fais 2 min… »"
      ]
    },
    "mid": {
      "enT": "Solid Intent — Lock Your If-Then Cue & Pre-Plan Your Bad-Day Floor",
      "enD": "You have clear direction; tying your habit to an existing daily anchor removes decision friction when January gets busy.",
      "enS": "\"After I [brush teeth / brew coffee / close my laptop], I will immediately spend 5 minutes on [one Q1 priority].\"",
      "enL": [
        "Prepare the environment the night before (shoes by door, book on pillow).",
        "Apply the \"Never Miss Twice\" recovery rule after any hectic day.",
        "Review and adjust scope every Sunday in 3 minutes."
      ],
      "koT": "좋은 출발 — If-Then 트리거를 고정하고 컨디션 저하일 플랜만 붙이세요",
      "koD": "방향은 잘 잡혀 있습니다. 기존 일상 신호에 습관을 묶어 두면 바쁜 평일에도 고민 없이 자동 실행됩니다.",
      "koS": "\"[아침 커피를 내린 직후 / 노트북을 덮은 직후] 바로 5분간 [1분기 핵심 루틴]을 시작한다.\"",
      "koL": [
        "전날 밤 환경 마찰을 없애 두세요(운동화 현관 배치, 책 베개 옆).",
        "바쁜 날 하루 쉬었다면 자책 대신 \"이틀 연속은 안 쉰다\" 규칙만 적용하세요.",
        "매주 일요일 3분만 투자해 난이도를 현실적으로 조율하세요."
      ],
      "zhT": "框架不错 — 再补 1 个“最差天气 2 分钟底线”就稳了",
      "zhD": "你的方向很清晰，只需提前设计好忙碌日不中断的极简底线。",
      "zhS": "“好状态时多做一点，累的时候守住 2 分钟就算赢。”",
      "zhL": [
        "给当前习惯配一个具体的时间/地点锚点。",
        "提前约定“绝不连续断档两天”的温和重启法则。",
        "把工具放到触手可及的位置降低启动阻力。"
      ],
      "jaT": "良い設計 — 「忙しい日の2分底線」を足せば2027年は磐石です",
      "jaD": "方向は明確です。忙しい日でも途切れない極小ラインだけ添えておきましょう。",
      "jaS": "「元気な日はたっぷり、疲れた日は2分やれば大成功。」",
      "jaL": [
        "今の習慣に具体的な実行タイミングのアンカーを1つ付けます。",
        "「2日連続では休まない」穏やかなルールを決めておきましょう。",
        "道具を視界に入る場所へ置いて開始の摩擦を減らします。"
      ],
      "esT": "Buena intención — Fija tu señal Si-Entonces y planea antes tu piso de Día Malo",
      "esD": "Tienes rumbo claro; atar el hábito a una rutina fija quita fricción cuando enero se complica.",
      "esS": "\"Después de [cepillarme los dientes / hacer café / cerrar la laptop], dedicaré de inmediato 5 minutos a [una prioridad de Q1].\"",
      "esL": [
        "Deja preparado el entorno la noche anterior (zapatillas en la puerta, libro sobre la almohada).",
        "Aplica la regla de \"Nunca fallar dos veces\" tras cualquier día caótico.",
        "Revisa y ajusta el alcance cada domingo en 3 minutos."
      ],
      "ptT": "Boa intenção — Trave seu gatilho Se-Então e defina o piso de Dia Ruim antes",
      "ptD": "Você tem direção clara; ligar o hábito a uma âncora diária elimina atrito quando janeiro aperta.",
      "ptS": "\"Depois que eu [escovar os dentes / passar café / fechar o notebook], vou dedicar 5 minutos na hora a [1 prioridade do Q1].\"",
      "ptL": [
        "Prepare o ambiente na noite anterior (tênis perto da porta, livro no travesseiro).",
        "Aplique a regra \"Nunca falhar duas vezes\" após qualquer dia agitado.",
        "Revise e ajuste o escopo todo domingo em 3 minutos."
      ],
      "deT": "Gute Basis — Ergänze noch deine 2-Minuten-Notfallversion",
      "deD": "Deine Richtung stimmt; eine winzige Version für volle Tage macht sie kugelsicher.",
      "deS": "„An guten Tagen mehr, an vollen Tagen reichen 2 Minuten für den Sieg.“",
      "deL": [
        "Verbinde die Gewohnheit mit einem festen Tages-Anker.",
        "Halte die „Nie zweimal hintereinander auslassen“-Regel fest.",
        "Lege alles sichtbar bereit, um Startreibung zu senken."
      ],
      "frT": "Bonne base — Ajoutez juste votre plancher de 2 minutes pour les jours chargés",
      "frD": "La direction est bonne ; une version minimale pour les journées chargées la rendra durable.",
      "frS": "« Plus les bons jours, et 2 minutes les jours chargés suffisent pour gagner. »",
      "frL": [
        "Associez l’habitude à un moment précis déjà ancré.",
        "Adoptez la règle bienveillante « ne jamais manquer deux jours de suite ».",
        "Préparez votre matériel en évidence pour réduire la friction."
      ]
    },
    "high": {
      "enT": "Durable 2027 Habit Architecture — Identity-Driven & Sustainable",
      "enD": "Your system relies on cues and realistic floors rather than fleeting New Year hype.",
      "enS": "\"Small repeatable votes every week beat heroic January sprints.\"",
      "enL": [
        "Include one deliberate rest ritual in your weekly habit list.",
        "Celebrate your first 14 non-zero days.",
        "Expand scope only after 30 calm, repeatable days."
      ],
      "koT": "탄탄한 2027 습관 시스템 — 정체성 중심의 지속 가능한 설계",
      "koD": "반짝 의욕이 아니라 환경 트리거와 최소 기준에 기반한 지속 가능한 설계입니다.",
      "koS": "\"1월의 거창한 질주보다 매주 반복되는 작은 투표가 2027년을 바꾼다.\"",
      "koL": [
        "주간 루틴 목록에 의도적인 \"무자극 휴식 루틴\"도 1개 포함하세요.",
        "첫 14일 연속 비제로(Non-Zero) 기록을 스스로 축하하세요.",
        "30일간 무리 없이 정착된 뒤에만 강도를 높이세요."
      ],
      "zhT": "高韧性反决心架构 — 真正能陪你走完 2027 的习惯系统",
      "zhD": "轻盈、具体、兼容疲惫日——这正是长跑型习惯系统的黄金设计。",
      "zhS": "“微小且持续的每一天，终会在 2027 年底复利成惊人的改变。”",
      "zhL": [
        "立刻在今天完成第一次 2 分钟启动。",
        "每月底只需回看一次节奏，无需焦虑比较。",
        "享受慢慢变成理想自己的过程。"
      ],
      "jaT": "折れない習慣設計 — 2027年を軽やかに走り抜けるシステム完成",
      "jaD": "軽くて具体的で疲れの日にも対応した理想的な設計です。",
      "jaS": "「小さく続く毎日が、2027年末に大きな複利を生む。」",
      "jaL": [
        "今日すぐ最初の2分アクションを完了させましょう。",
        "月末に1度だけ軽く振り返り、無理なく微調整します。",
        "理想の自分に少しずつ近づく過程を楽しんでください。"
      ],
      "esT": "Arquitectura duradera de hábitos 2027 — Impulsada por identidad y sostenible",
      "esD": "Tu sistema descansa en señales y pisos realistas, no en entusiasmo pasajero de Año Nuevo.",
      "esS": "\"Votos pequeños repetibles cada semana vencen a esprints heroicos de enero.\"",
      "esL": [
        "Incluye un ritual deliberado de descanso en tu lista semanal.",
        "Celebra tus primeros 14 días distintos de cero.",
        "Amplía el alcance solo tras 30 días tranquilos y repetibles."
      ],
      "ptT": "Arquitetura duradoura de hábitos 2027 — Guiada por identidade e sustentável",
      "ptD": "Seu sistema se apoia em gatilhos e pisos realistas em vez de empolgação passageira de Ano Novo.",
      "ptS": "\"Pequenos votos repetíveis toda semana vencem sprints heroicos de janeiro.\"",
      "ptL": [
        "Inclua um ritual intencional de descanso na lista semanal.",
        "Comemore seus primeiros 14 dias não nulos.",
        "Expanda o escopo só depois de 30 dias calmos e repetíveis."
      ],
      "deT": "Widerstandsfähiges Anti-Vorsatz-System — Bereit für ganz 2027",
      "deD": "Klein, klar verankert und alltagstauglich – genau so halten Gewohnheiten dauerhaft.",
      "deS": "„Kleine, beständige Schritte tragen mich entspannt durch 2027.“",
      "deL": [
        "Starte noch heute deine ersten 2 Minuten.",
        "Überprüfe einmal pro Monat ruhig dein Tempo.",
        "Genieße die Leichtigkeit echter Kontinuität."
      ],
      "frT": "Système anti-résolutions robuste — Prêt pour toute l’année 2027",
      "frD": "Simple, ancré et réaliste même les jours chargés : la formule qui dure.",
      "frS": "« De petits gestes réguliers construisent une année 2027 solide. »",
      "frL": [
        "Faites vos 2 premières minutes dès aujourd’hui.",
        "Faites un point mensuel calme sans jugement.",
        "Savourez le plaisir d’une constance sans pression."
      ]
    }
  };
  var STORAGE_KEY = "dopabrain_anti_resolution_2027_v1";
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
      window.gtag('event', "anti_resolution_2027_complete", {
        tool_slug: "new-year-2027-anti-resolution-builder",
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
      var shareUrl = "https://dopabrain.com/portal/tools/new-year-2027-anti-resolution-builder.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
      }
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute();
      var lk = locKey();
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "new-year-2027-anti-resolution-builder",
        filename: "dopabrain-new-year-2027-anti-resolution-builder-card.png",
        badge: "2027 NEW YEAR TREND • ANTI-RESOLUTION HABIT ARCHITECT",
        headline: res.tier[lk + 'T'] || res.tier.enT,
        subtitle: t('meterLabel') + ': ' + res.pct + '%',
        metrics: [
          { label: 'Index', value: res.pct + '%' },
          { label: 'Mode', value: res.band.toUpperCase() }
        ],
        quote: res.tier[lk + 'S'] || res.tier.enS,
        accent: "#6366f1",
        accent2: "#38bdf8"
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