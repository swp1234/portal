/* 2027 Future-Self Quarterly Compass & Energy Map
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "2027 Future-Self Quarterly Compass & Energy Map | DopaBrain",
    "metaDesc": "Overwhelmed by blank 12-month planners? Bridge temporal discounting by choosing 1 calm Q1–Q4 2027 theme, 3 Stop-Doing boundaries, and one weekly anchor locally.",
    "kicker": "2027 NEW YEAR PLANNING • FUTURE-SELF QUARTERLY COMPASS",
    "heroTitle": "2027 Future-Self Quarterly Compass & Energy Map",
    "heroLead": "Overwhelmed by blank 12-month planners? Bridge temporal discounting by choosing 1 calm Q1–Q4 2027 theme, 3 Stop-Doing boundaries, and one weekly anchor locally.",
    "chip1": "5 Planning Traps",
    "chip2": "Q1–Q4 Calm Themes",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • CHECK YOUR 2027 PLANNING CLARITY & ENERGY SIGNALS (1 = CLEAR, 5 = FOGGY)",
    "step1Title": "What makes planning 2027 feel overwhelming or unfocused right now?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: My ONE word or theme for Q1 2027 (e.g., \"Steady\", \"Craft\", \"Rest\", \"Space\") (100% local):",
    "ctaBtn": "Generate My 2027 Quarterly Compass",
    "resultBadge": "STEP 2 • YOUR 2027 FUTURE-SELF COMPASS PROTOCOL",
    "noteTitle": "My 2027 North-Star Theme",
    "meterLabel": "2027 Direction & Energy Clarity",
    "scriptTitle": "Letter From Your Calm December 2027 Future Self",
    "stepsTitle": "3 Moves to Design a High-Meaning, Low-Burnout 2027",
    "stickyTitle": "Explore your long-term Future Self Archetype & Story Card",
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
    "title": "2027 미래의 나 분기별 나침반 & 에너지 맵 | DopaBrain",
    "metaDesc": "12개월 과잉 계획 대신 1분기 테마 1개·안 할 일 3가지·미래의 나 편지로 2027년을 설계합니다.",
    "kicker": "2027 신년 설계 · 미래의 나 분기별 나침반 & 에너지 맵",
    "heroTitle": "2027 미래의 나 분기별 나침반 & 에너지 맵",
    "heroLead": "12개월 과잉 계획 대신 1분기 테마 1개·안 할 일 3가지·미래의 나 편지로 2027년을 설계합니다.",
    "chip1": "5가지 연간 계획 함정",
    "chip2": "1~4분기 에너지 테마",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 2027년 방향성과 에너지 설계 점검 (1 = 선명함, 5 = 막막함)",
    "step1Title": "다가오는 2027년을 그려볼 때 가장 막막하거나 부담되는 부분은?",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
    "inputLabel": "선택: 2027년 1분기를 대표할 나의 한 단어 테마 (예: 회복·밀도·여백·단단함) (100% 로컬):",
    "ctaBtn": "내 2027 분기별 나침반 만들기",
    "resultBadge": "2단계 • 2027 미래의 나 분기별 나침반 프로토콜",
    "noteTitle": "내 2027년 핵심 테마",
    "meterLabel": "2027 방향·에너지 선명도",
    "scriptTitle": "2027년 12월의 평온한 내가 지금의 나에게 보내는 1문장",
    "stepsTitle": "번아웃 없이 의미 있는 2027년을 설계하는 3단계 방법",
    "stickyTitle": "나의 10년 뒤 미래의 나 유형과 스토리 카드를 받아 볼까요?",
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
    "title": "2027未来自我季度指南针与能量地图 | DopaBrain",
    "heroTitle": "2027未来自我季度指南针与能量地图",
    "heroLead": "告别空泛年度计划，本地设定Q1主题词、3项停止清单与未来自我书信。",
    "metaDesc": "告别空泛年度计划，本地设定Q1主题词、3项停止清单与未来自我书信。"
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
    "title": "2027未来の自分・四半期コンパス＆エネルギーマップ | DopaBrain",
    "heroTitle": "2027未来の自分・四半期コンパス＆エネルギーマップ",
    "heroLead": "1年詰め込み計画をやめ、Q1テーマ1つと「やらないこと3つ」で2027年を軽やかに設計します。",
    "metaDesc": "1年詰め込み計画をやめ、Q1テーマ1つと「やらないこと3つ」で2027年を軽やかに設計します。"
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
    "title": "Brújula Trimestral del Yo Futuro 2027 | DopaBrain",
    "heroTitle": "Brújula Trimestral del Yo Futuro 2027",
    "heroLead": "Reemplaza planes anuales agotadores por un tema de Q1 y 3 límites de “Dejar de Hacer” para 2027.",
    "metaDesc": "Reemplaza planes anuales agotadores por un tema de Q1 y 3 límites de “Dejar de Hacer” para 2027."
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
    "title": "Bússola Trimestral do Eu Futuro 2027 | DopaBrain",
    "heroTitle": "Bússola Trimestral do Eu Futuro 2027",
    "heroLead": "Troque planos anuais pesados por 1 tema de Q1 e 3 limites “Parar de Fazer” para 2027.",
    "metaDesc": "Troque planos anuais pesados por 1 tema de Q1 e 3 limites “Parar de Fazer” para 2027."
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
    "title": "2027 Zukunfts-Ich Quartalskompass & Energieplan | DopaBrain",
    "heroTitle": "2027 Zukunfts-Ich Quartalskompass & Energieplan",
    "heroLead": "Plane 2027 ohne Burnout: 1 Q1-Fokusthema, 3 Stop-Doing-Grenzen und ein ruhiger Wochenanker.",
    "metaDesc": "Plane 2027 ohne Burnout: 1 Q1-Fokusthema, 3 Stop-Doing-Grenzen und ein ruhiger Wochenanker."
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
    "title": "Boussole Trimestrielle du Moi Futur 2027 | DopaBrain",
    "heroTitle": "Boussole Trimestrielle du Moi Futur 2027",
    "heroLead": "Remplacez les plans annuels rigides par 1 thème T1 et 3 limites « À arrêter » pour 2027.",
    "metaDesc": "Remplacez les plans annuels rigides par 1 thème T1 et 3 limites « À arrêter » pour 2027."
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
    "title": "Квартальный компас «Будущего Я» на 2027 год | DopaBrain",
    "heroTitle": "Квартальный компас «Будущего Я» на 2027 год",
    "heroLead": "Замените перегруженный годовой план одной темой Q1 и списком из 3 дел «перестать делать».",
    "metaDesc": "Замените перегруженный годовой план одной темой Q1 и списком из 3 дел «перестать делать»."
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
    "title": "2027 फ्यूचर-सेल्फ क्वार्टरली कंपास और एनर्जी मैप | DopaBrain",
    "heroTitle": "2027 फ्यूचर-सेल्फ क्वार्टरली कंपास और एनर्जी मैप",
    "heroLead": "बिना बर्नआउट 2027 की योजना बनाएं: 1 Q1 थीम और 3 स्टॉप-डूइंग सीमाएं लोकल तय करें।",
    "metaDesc": "बिना बर्नआउट 2027 की योजना बनाएं: 1 Q1 थीम और 3 स्टॉप-डूइंग सीमाएं लोकल तय करें।"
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
    "title": "Kompas Kuartalan Diri Masa Depan 2027 | DopaBrain",
    "heroTitle": "Kompas Kuartalan Diri Masa Depan 2027",
    "heroLead": "Ganti rencana tahunan yang melelahkan dengan 1 tema Q1 & 3 daftar Stop-Doing untuk 2027.",
    "metaDesc": "Ganti rencana tahunan yang melelahkan dengan 1 tema Q1 & 3 daftar Stop-Doing untuk 2027."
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
    "title": "2027 Gelecek Ben Çeyrek Pusulası ve Enerji Haritası | DopaBrain",
    "heroTitle": "2027 Gelecek Ben Çeyrek Pusulası ve Enerji Haritası",
    "heroLead": "Yorucu yıllık planlar yerine 1. çeyrek teması ve 3 \"Yapmayı Bırak\" sınırı belirleyin.",
    "metaDesc": "Yorucu yıllık planlar yerine 1. çeyrek teması ve 3 \"Yapmayı Bırak\" sınırı belirleyin."
  }
};
  var AXES = [
    {
      "id": "twelve_month_overload",
      "en": "12-Month Over-Scheduling — Trying to predict and lock all 12 months at once",
      "ko": "12개월 과잉 설계 — 1년 전체를 한꺼번에 완벽히 계획하려다 지쳐 버림",
      "zh": "12 个月过度排期 — 试图一次性预测并锁死全年所有计划",
      "ja": "12か月過剰計画 — 1年すべてを一度に完璧に設計しようとして燃え尽きる",
      "es": "Sobrecarga de 12 meses — Intentar predecir y fijar los 12 meses completos de una sola vez",
      "pt": "Sobrecarga de 12 meses — Tentar prever e travar todos os 12 meses de uma só vez",
      "de": "12-Monats-Überplanung — Versuch, ein ganzes Jahr im Voraus starr durchzutakten",
      "fr": "Surcharge sur 12 mois — Vouloir prédire et verrouiller toute l’année d’un seul coup"
    },
    {
      "id": "no_stop_doing",
      "en": "Missing Stop-Doing List — Adding new 2027 commitments without dropping old drains",
      "ko": "안 할 일 목록 부재 — 기존 소모 일정을 비우지 않고 새 목표만 계속 덧붙임",
      "zh": "缺少“停止清单” — 只不断叠加 2027 新目标，却没砍掉旧消耗",
      "ja": "やめることリスト不在 — 古い消耗を手放さず新しい目標だけを増やし続ける",
      "es": "Sin lista de \"Dejar de hacer\" — Sumar metas 2027 sin soltar viejos drenajes de energía",
      "pt": "Falta lista de \"Parar de fazer\" — Somar metas de 2027 sem cortar drenos antigos",
      "de": "Fehlende Stop-Doing-Liste — Neue 2027-Ziele stapeln ohne alte Energieräuber zu streichen",
      "fr": "Absence de liste Stop-Doing — Ajouter des objectifs 2027 sans supprimer les vieux drains"
    },
    {
      "id": "comparison_goals",
      "en": "Borrowed Goals — Chasing milestones that look impressive online rather than feeling good",
      "ko": "빌려 온 목표 — 내 진짜 욕구가 아니라 남들 보기에 그럴듯한 목표를 적음",
      "zh": "借来的目标 — 追逐在社交网络上看起来体面的里程碑，而非内心真实渴望",
      "ja": "借り物の目標 — 自分の本音ではなくSNSで見栄えのする目標ばかり並べる",
      "es": "Metas prestadas — Perseguir logros que lucen bien en redes en vez de sentirse bien",
      "pt": "Metas emprestadas — Correr atrás de marcos bonitos online em vez do que faz bem de verdade",
      "de": "Geliehene Ziele — Meilensteine jagen, die online gut aussehen statt sich gut anzufühlen",
      "fr": "Objectifs empruntés — Viser ce qui impressionne en ligne plutôt que ce qui vous fait du bien"
    },
    {
      "id": "future_stranger",
      "en": "Temporal Disconnection — Feeling distant from your December 2027 self and procrastinating",
      "ko": "미래의 나 단절감 — 2027년 말의 내가 남처럼 느껴져 오늘의 선택이 흔들림",
      "zh": "未来自我断联感 — 觉得 2027 年底的自己像陌生人，因而拖延当下的选择",
      "ja": "未来の自分との断絶 — 2027年末の自分が他人のように思え今日の選択がぶれる",
      "es": "Desconexión temporal — Sentir lejano a tu yo de diciembre de 2027 y postergar hoy",
      "pt": "Desconexão temporal — Sentir distante o seu eu de dezembro de 2027 e procrastinar",
      "de": "Zeitliche Distanz — Sich vom Dezember-2027-Ich fremd fühlen und deshalb aufschieben",
      "fr": "Déconnexion du soi futur — Sentir votre moi de décembre 2027 distant et procrastiner"
    },
    {
      "id": "energy_ignored",
      "en": "Energy-Blind Calendar — Planning ambitious projects without seasonal rest cycles",
      "ko": "에너지 무시 일정 — 계절별 체력과 휴식 주기를 빼고 목표만 채워 넣음",
      "zh": "无视精力的日程 — 堆满宏大项目却完全不给季节性休息留白",
      "ja": "エネルギー無視の予定 — 季節ごとの体力や休息サイクルを省いて目標だけ詰める",
      "es": "Calendario ciego a la energía — Planear proyectos exigentes sin ciclos estacionales de descanso",
      "pt": "Calendário cego para energia — Planejar grandes projetos sem ciclos sazonais de descanso",
      "de": "Energieblinder Kalender — Große Projekte planen ohne saisonale Erholungsphasen",
      "fr": "Calendrier sourd à l’énergie — Planifier gros sans intégrer de cycles de repos saisonniers"
    }
  ];
  var TIERS = {
    "low": {
      "enT": "Plan Fog — Zoom Into Q1 Only & Write a 3-Item \"Stop-Doing in 2027\" List",
      "enD": "Twelve-month blueprints break by March. Designing only the next 90 days around one clear energy theme—and deleting 3 drains—creates instant relief and momentum.",
      "enS": "\"Thank you for choosing calm focus over frantic busyness in Q1 2027. Dropping those three drains gave us our best energy all year.\"",
      "enL": [
        "Plan ONLY Q1 (Jan–Mar 2027) in detail; keep Q2–Q4 as single-word seasons.",
        "Write 3 specific things you will STOP doing in 2027 before adding any new goal.",
        "Pick one 15-minute Sunday ritual to check in with your Future Self."
      ],
      "koT": "계획 막막함 — 1년 전체를 내려놓고 1분기 테마 1개와 \"안 할 일 3가지\"만 정하세요",
      "koD": "12개월 풀 플랜은 3월 전에 무너집니다. 앞으로 90일(1분기) 테마 딱 1개와 2027년에 그만둘 소모 3가지만 정하면 마음이 즉각 가벼워집니다.",
      "koS": "\"2027년 1분기에 조급한 바쁨 대신 차분한 집중을 선택해 줘서 고마워. 그 3가지 소모를 내려놓은 덕분에 한 해가 훨씬 단단해졌어.\"",
      "koL": [
        "1~3월(1분기)만 구체적으로 잡고 2~4분기는 한 단어 계절 테마로만 비워 두세요.",
        "새 목표를 쓰기 전에 2027년에 \"그만둘 일(Stop-Doing)\" 3가지를 먼저 적으세요.",
        "매주 일요일 15분 미래의 나와 체크인하는 작은 의식을 고정하세요."
      ],
      "zhT": "计划迷雾 — 只聚焦第一季度，先写 3 条“2027 停止清单”",
      "zhD": "12 个月的宏大蓝图大多撑不过三月。只围绕一个清晰的精力主题设计未来 90 天，并删掉 3 个消耗源，立刻重获轻松与动力。",
      "zhS": "“谢谢你在 2027 第一季度选择沉着聚焦而非焦虑瞎忙。砍掉那三件消耗品，给了我们全年最好的精力。”",
      "zhL": [
        "只详细规划 Q1（2027 年 1–3 月）；Q2–Q4 仅留一个季节关键词。",
        "添加任何新目标前，先写下 2027 年明确不再做的 3 件事。",
        "每周日固定 15 分钟，与“未来的自己”做一次轻盈对话。"
      ],
      "jaT": "計画の霧 — 第1四半期だけに絞り「2027年にやめること3つ」を先に書く",
      "jaD": "12か月計画は3月前に崩れます。次の90日間（Q1）のテーマ1つと手放す消耗3つだけ決めると、一気に視界が開けます。",
      "jaS": "「2027年Q1に焦った忙しさより落ち着いた集中を選んでくれてありがとう。3つの消耗を手放して正解だった。」",
      "jaL": [
        "Q1（1〜3月）だけ具体化し、Q2〜Q4は季節のひと言テーマにとどめる。",
        "新目標を書く前に2027年に「やめること」を3つ先に書き出す。",
        "毎週日曜15分、未来の自分とチェックインする小さな習慣を固定する。"
      ],
      "esT": "Niebla de planes — Enfócate solo en Q1 y escribe 3 cosas que \"Dejarás de hacer en 2027\"",
      "esD": "Los planos rígidos de 12 meses se rompen en marzo. Diseñar solo los próximos 90 días con un lema de energía claro —y borrar 3 cargas— da alivio e impulso inmediato.",
      "esS": "\"Gracias por elegir enfoque sereno sobre prisa frenética en el Q1 2027. Soltar esas tres cargas nos dio nuestra mejor energía del año.\"",
      "esL": [
        "Planifica en detalle SOLO Q1 (ene–mar 2027); deja Q2–Q4 como una palabra por estación.",
        "Escribe 3 cosas concretas que DEJARÁS de hacer en 2027 antes de añadir ninguna meta nueva.",
        "Elige un ritual dominical de 15 minutos para conversar con tu Yo Futuro."
      ],
      "ptT": "Névoa de planos — Foque só no Q1 e escreva 3 coisas para \"Parar de fazer em 2027\"",
      "ptD": "Planos fechados de 12 meses quebram em março. Desenhar só os próximos 90 dias com um tema claro de energia — e apagar 3 drenos — gera alívio e tração imediatos.",
      "ptS": "\"Obrigado por escolher foco calmo em vez de correria frenética no Q1 2027. Largar aqueles três drenos nos deu a melhor energia do ano.\"",
      "ptL": [
        "Planeje em detalhe APENAS o Q1 (jan–mar 2027); deixe Q2–Q4 apenas como palavras-guia.",
        "Escreva 3 coisas específicas que você vai PARAR de fazer em 2027 antes de somar metas novas.",
        "Escolha um ritual dominical de 15 minutos para se alinhar ao seu Eu Futuro."
      ],
      "deT": "Planungsnebel — Nur Q1 fokussieren & eine 3-Punkte-Stop-Doing-Liste schreiben",
      "deD": "12-Monats-Pläne zerbrechen meist vor März. Nur die nächsten 90 Tage rund um ein Energiethema zu gestalten – und 3 Energieräuber zu streichen – schafft sofort Klarheit.",
      "deS": "„Danke, dass du in Q1 2027 ruhigen Fokus statt hektischer Geschäftigkeit gewählt hast. Das Streichen dieser drei Belastungen gab uns die beste Energie.“",
      "deL": [
        "Nur Q1 (Jan–März 2027) detailliert planen; Q2–Q4 als Ein-Wort-Saisons belassen.",
        "Vor jedem neuen Ziel 3 Dinge notieren, die du 2027 bewusst beendest.",
        "Ein 15-Minuten-Sonntagsritual zum Check-in mit deinem Zukunfts-Ich einplanen."
      ],
      "frT": "Brouillard de planification — Zoomez sur T1 seul et écrivez 3 « Stop-Doing 2027 »",
      "frD": "Les plans sur 12 mois cassent avant mars. Dessiner uniquement les 90 prochains jours autour d’un thème clair — en coupant 3 drains — libère immédiatement votre élan.",
      "frS": "« Merci d’avoir choisi un focus calme au T1 2027 plutôt que la frénésie. Couper ces trois drains a sauvé notre énergie. »",
      "frL": [
        "Planifiez uniquement T1 (janv.–mars 2027) en détail ; laissez T2–T4 en un mot par saison.",
        "Listez 3 choses précises à ARRÊTER en 2027 avant d’ajouter un objectif.",
        "Fixez un rituel de 15 minutes le dimanche pour échanger avec votre moi futur."
      ]
    },
    "mid": {
      "enT": "Emerging Clarity — Pair Your Q1 Theme With One Measurable Energy Boundary",
      "enD": "You have solid instincts for 2027; protecting your weekly rest rhythm ensures your big rocks actually move.",
      "enS": "\"In 2027 I measure success by steady energy and honest alignment, not an overflowing calendar.\"",
      "enL": [
        "Choose 1 anchor project, 1 health floor, and 1 joy ritual for Q1.",
        "Schedule a 20-minute review on March 31 to design Q2 calmly.",
        "Save your 1080×1920 compass card as a phone lock-screen reminder."
      ],
      "koT": "방향성 형성 중 — 1분기 테마에 에너지 보호 경계선 1개를 결합하세요",
      "koD": "2027년 방향 감각이 좋습니다. 주간 회복 리듬을 먼저 고정하면 중요한 목표가 자연스럽게 전진합니다.",
      "koS": "\"2027년의 성공 기준은 빽빽한 일정표가 아니라, 꾸준한 에너지와 나다운 정렬이다.\"",
      "koL": [
        "1분기 핵심 프로젝트 1개, 건강 최소 기준 1개, 즐거움 의식 1개만 고르세요.",
        "3월 31일 20분 분기 회고 일정을 캘린더에 미리 넣어 두세요.",
        "아래 1080×1920 나침반 카드를 저장해 1월 배경화면으로 활용해 보세요."
      ],
      "zhT": "清晰度浮现 — 把 Q1 主题与 1 条可衡量的精力边界绑定",
      "zhD": "你对 2027 的直觉很准；先守住每周的恢复节律，关键大事才会稳步推进。",
      "zhS": "“2027 年我用稳定精力和内心一致来衡量成功，而不是塞满的日历。”",
      "zhL": [
        "第一季度只选 1 个核心项目、1 条健康底线、1 个愉悦仪式。",
        "现在就在日历 3 月 31 日预约 20 分钟，从容规划 Q2。",
        "保存下方 1080×1920 指南针卡片设为手机一月锁屏提醒。"
      ],
      "jaT": "輪郭が明確に — Q1テーマに「エネルギー保護の境界線1つ」を組み合わせる",
      "jaD": "2027年の方向感覚は良好です。週次の回復リズムを先に守れば、重要な目標は自然と進みます。",
      "jaS": "「2027年の成功基準は過密な予定表ではなく、安定したエネルギーと自分らしい整い。」",
      "jaL": [
        "Q1は主軸プロジェクト1つ・健康の最低ライン1つ・喜び習慣1つだけ選ぶ。",
        "3月31日に20分のQ2設計レビューを今からカレンダー登録する。",
        "1080×1920コンパスカードを保存し1月のロック画面にする。"
      ],
      "esT": "Claridad emergente — Une tu tema de Q1 con un límite medible de energía",
      "esD": "Tienes buen instinto para 2027; proteger tu ritmo de descanso semanal asegura que lo importante avance.",
      "esS": "\"En 2027 mido mi éxito por energía constante y coherencia honesta, no por una agenda desbordada.\"",
      "esL": [
        "Elige 1 proyecto ancla, 1 piso mínimo de salud y 1 ritual de disfrute para Q1.",
        "Agenda 20 minutos el 31 de marzo para diseñar Q2 con serenidad.",
        "Guarda tu tarjeta brújula 1080×1920 como recordatorio en la pantalla de bloqueo."
      ],
      "ptT": "Clareza emergente — Una seu tema de Q1 a um limite mensurável de energia",
      "ptD": "Você tem bons instintos para 2027; proteger seu descanso semanal garante que os projetos grandes realmente andem.",
      "ptS": "\"Em 2027 meço sucesso por energia constante e coerência honesta, não por agenda lotada.\"",
      "ptL": [
        "Escolha 1 projeto âncora, 1 base mínima de saúde e 1 ritual de alegria para o Q1.",
        "Agende 20 minutos em 31 de março para desenhar o Q2 com calma.",
        "Salve seu cartão bússola 1080×1920 como lembrete na tela de bloqueio."
      ],
      "deT": "Wachsende Klarheit — Q1-Thema mit einer klaren Energiegrenze koppeln",
      "deD": "Dein Gespür für 2027 stimmt; dein wöchentlicher Erholungsrhythmus sorgt dafür, dass die großen Themen wirklich vorankommen.",
      "deS": "„2027 messe ich Erfolg an stabiler Energie und echter Stimmigkeit, nicht an einem übervollen Kalender.“",
      "deL": [
        "Für Q1 genau 1 Ankerprojekt, 1 Gesundheits-Minimum und 1 Freuderitual wählen.",
        "Am 31. März 20 Minuten für die ruhige Q2-Planung eintragen.",
        "Die 1080×1920-Kompasskarte als Sperrbildschirm für Januar speichern."
      ],
      "frT": "Clarté émergente — Associez votre thème T1 à une limite d’énergie mesurable",
      "frD": "Vos intuitions pour 2027 sont justes ; protéger votre repos hebdomadaire permet aux grands projets d’avancer réellement.",
      "frS": "« En 2027, je mesure ma réussite à mon énergie stable et mon alignement, pas à un agenda saturé. »",
      "frL": [
        "Choisissez pour T1 : 1 projet phare, 1 socle santé et 1 rituel plaisir.",
        "Bloquez 20 minutes le 31 mars pour préparer T2 sereinement.",
        "Enregistrez la carte boussole 1080×1920 en fond d’écran de janvier."
      ]
    },
    "high": {
      "enT": "Clear 2027 North Star — Intentional, Paced & Sustainable",
      "enD": "Your 2027 vision respects both your ambition and your nervous system.",
      "enS": "\"My December 2027 self is built one calm, honest Tuesday at a time.\"",
      "enL": [
        "Keep your quarterly Stop-Doing list visible.",
        "Revisit your Future Self letter at the start of every season.",
        "Share your Q1 theme word with one trusted friend."
      ],
      "koT": "선명한 2027 북극성 — 속도와 여백이 조화로운 설계",
      "koD": "성장의 방향과 신경계의 여백을 모두 존중하는 건강한 2027년 설계입니다.",
      "koS": "\"2027년 12월의 나는 평범한 화요일의 차분한 선택들이 모여 완성된다.\"",
      "koL": [
        "분기별 안 할 일 목록을 눈에 보이는 곳에 두세요.",
        "매 계절 첫 주마다 미래의 나 편지를 다시 읽어 보세요.",
        "믿을 수 있는 친구 한 명과 2027년 1분기 테마 단어를 나눠 보세요."
      ],
      "zhT": "清晰的 2027 北极星 — 有意、有节奏、可持续",
      "zhD": "你的 2027 愿景既尊重了雄心，也温柔照顾了神经系统。",
      "zhS": "“2027 年 12 月的自己，由每一个平静踏实的普通周二累积而成。”",
      "zhL": [
        "把每季度的“停止清单”放在随时看得见的地方。",
        "每个新季度第一周重读一次写给未来自己的信。",
        "把 Q1 主题词分享给一位信任的朋友。"
      ],
      "jaT": "澄んだ2027の北極星 — 意図的で持続可能なペース設計",
      "jaD": "成長意欲と神経系の余白をどちらも大切にした健全な2027年設計です。",
      "jaS": "「2027年12月の自分は、穏やかで誠実な普通の火曜日の積み重ねでつくられる。」",
      "jaL": [
        "四半期ごとの「やめることリスト」を目に入る場所へ置く。",
        "季節の変わり目ごとに未来の自分への手紙を読み返す。",
        "信頼できる友人1人にQ1のテーマワードをシェアする。"
      ],
      "esT": "Estrella polar clara para 2027 — Intencional, con buen ritmo y sostenible",
      "esD": "Tu visión de 2027 respeta tanto tu ambición como tu sistema nervioso.",
      "esS": "\"Mi yo de diciembre de 2027 se construye un martes sereno y honesto a la vez.\"",
      "esL": [
        "Mantén visible tu lista trimestral de \"Dejar de hacer\".",
        "Relee la carta a tu Yo Futuro al inicio de cada estación.",
        "Comparte la palabra lema de tu Q1 con una amistad de confianza."
      ],
      "ptT": "Norte claro para 2027 — Intencional, cadenciado e sustentável",
      "ptD": "Sua visão de 2027 respeita tanto sua ambição quanto seu sistema nervoso.",
      "ptS": "\"Meu eu de dezembro de 2027 é construído uma terça-feira calma e honesta por vez.\"",
      "ptL": [
        "Mantenha visível sua lista trimestral do que parar de fazer.",
        "Releia sua carta ao Eu Futuro no início de cada estação.",
        "Compartilhe a palavra-tema do Q1 com uma amizade de confiança."
      ],
      "deT": "Klarer 2027-Nordstern — Bewusst, getaktet & nachhaltig",
      "deD": "Deine 2027-Vision respektiert sowohl deine Ambitionen als auch dein Nervensystem.",
      "deS": "„Mein Dezember-2027-Ich entsteht an ganz normalen, ruhigen Dienstagen.“",
      "deL": [
        "Die quartalsweise Stop-Doing-Liste sichtbar aufhängen.",
        "Den Zukunfts-Brief zu Beginn jeder Jahreszeit erneut lesen.",
        "Dein Q1-Thema mit einer vertrauten Person teilen."
      ],
      "frT": "Étoile polaire 2027 limpide — Intentionnelle, rythmée et durable",
      "frD": "Votre vision 2027 respecte à la fois vos ambitions et votre système nerveux.",
      "frS": "« Mon moi de décembre 2027 se construit un mardi calme et sincère à la fois. »",
      "frL": [
        "Gardez votre liste Stop-Doing trimestrielle bien visible.",
        "Relisez votre lettre au soi futur au début de chaque saison.",
        "Partagez votre mot-thème de T1 avec un proche de confiance."
      ]
    }
  };
  var STORAGE_KEY = "dopabrain_future_compass_2027_v1";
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
      window.gtag('event', "future_compass_2027_complete", {
        tool_slug: "future-self-2027-quarterly-compass",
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
      var shareUrl = "https://dopabrain.com/portal/tools/future-self-2027-quarterly-compass.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
      }
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute();
      var lk = locKey();
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "future-self-2027-quarterly-compass",
        filename: "dopabrain-future-self-2027-quarterly-compass-card.png",
        badge: "2027 NEW YEAR PLANNING • FUTURE-SELF QUARTERLY COMPASS",
        headline: res.tier[lk + 'T'] || res.tier.enT,
        subtitle: t('meterLabel') + ': ' + res.pct + '%',
        metrics: [
          { label: 'Index', value: res.pct + '%' },
          { label: 'Mode', value: res.band.toUpperCase() }
        ],
        quote: res.tier[lk + 'S'] || res.tier.enS,
        accent: "#6366f1",
        accent2: "#a855f7"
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