/* Love-Bombing vs. Genuine Interest Behavioral Pattern Scanner
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "Love-Bombing vs. Genuine Interest Behavioral Pattern Scanner | DopaBrain",
    "metaDesc": "Soulmate declarations on Date 2, constant texting, and subtle guilt when you slow down? Separate genuine warm enthusiasm from rushed love-bombing red flags locally.",
    "kicker": "RELATIONSHIP SAFETY & PACING • LOVE-BOMBING REALITY SCANNER",
    "heroTitle": "Love-Bombing vs. Genuine Interest Behavioral Pattern Scanner",
    "heroLead": "Soulmate declarations on Date 2, constant texting, and subtle guilt when you slow down? Separate genuine warm enthusiasm from rushed love-bombing red flags locally.",
    "chip1": "5 Pacing Checks",
    "chip2": "Boundary Test Script",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • CHECK EARLY-STAGE PACING & BOUNDARY REACTIONS (1 = RESPECTFUL, 5 = RUSHED/CONTROLLING)",
    "step1Title": "How do they react when you ask for normal, healthy pacing and personal space?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: One personal pace boundary I will hold for the first 90 days (100% local):",
    "ctaBtn": "Scan Pacing Pattern & Get Boundary Test",
    "resultBadge": "STEP 2 • YOUR EARLY-PACING & SAFETY ASSESSMENT",
    "noteTitle": "My 90-Day Pace Anchor",
    "meterLabel": "Healthy Pacing & Respect",
    "scriptTitle": "The Litmus-Test Boundary Script (Observe Their Reaction, Not Promises)",
    "stepsTitle": "3 Ways to Test Authenticity Without Drama",
    "stickyTitle": "Learn how secure pacing differs from intense rollercoaster chemistry",
    "stickySub": "Take the free Attachment Style Test",
    "stickyBtn": "Attachment Style →",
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
    "discText": "This interactive workspace is an educational behavioral-psychology self-reflection tool, not financial advice, clinical diagnosis, or medical treatment.",
    "privacy": "Privacy Policy",
    "terms": "Terms",
    "copied": "Plan script copied!",
    "shared": "Tool link copied!",
    "savedCard": "1080×1920 PNG Summary Card saved!"
  },
  "ko": {
    "title": "러브바밍(과잉 애정 공세) vs 진짜 호감 판독기 | DopaBrain",
    "metaDesc": "초반 과속 애정 공세와 건강한 호감을 경계 존중 반응으로 구분하고 리트머스 테스트 멘트를 제공합니다.",
    "kicker": "연애 경계·안전 심리 · 러브바밍(과잉 애정 공세) vs 진짜 호감 판독기",
    "heroTitle": "러브바밍(과잉 애정 공세) vs 진짜 호감 판독기",
    "heroLead": "초반 과속 애정 공세와 건강한 호감을 경계 존중 반응으로 구분하고 리트머스 테스트 멘트를 제공합니다.",
    "chip1": "5가지 속도 점검",
    "chip2": "경계 테스트 멘트",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 초반 애정 속도와 경계 존중 반응 점검 (1 = 존중·안정, 5 = 과속·통제)",
    "step1Title": "내가 평범한 개인 시간이나 건강한 속도를 요청했을 때 상대는 어떻게 반응하나요?",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
    "inputLabel": "선택: 연애 초반 90일간 꼭 지킬 나만의 속도 경계 1가지 (100% 로컬):",
    "ctaBtn": "러브바밍 패턴 판독 & 경계 멘트 보기",
    "resultBadge": "2단계 • 초반 관계 속도 및 경계 반응 분석",
    "noteTitle": "나의 90일 속도 원칙",
    "meterLabel": "건강한 속도·존중 지수",
    "scriptTitle": "진짜 호감인지 러브바밍인지 바로 드러나는 경계 테스트 1문장",
    "stepsTitle": "감정싸움 없이 진정성을 확인하는 3가지 방법",
    "stickyTitle": "강렬한 롤러코스터 설렘과 건강한 안정 애착의 차이를 확인해 볼까요?",
    "stickySub": "무료 애착유형 테스트 바로가기",
    "stickyBtn": "애착유형 테스트 →",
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
    "discText": "본 인터랙티브 도구는 교육용 행동심리 자기성찰 도구이며 투자 자문, 임상 진단 또는 의학적 치료가 아닙니다.",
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
    "title": "爱情轰炸（Love-Bombing）与真诚好感现实扫描器 | DopaBrain",
    "heroTitle": "爱情轰炸（Love-Bombing）与真诚好感现实扫描器",
    "heroLead": "认识两天就说你是灵魂伴侣？本地识别情感过速红旗与边界反应，获取温和试探话术。",
    "metaDesc": "认识两天就说你是灵魂伴侣？本地识别情感过速红旗与边界反应，获取温和试探话术。"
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
    "title": "ラブボミング（過剰な愛情攻勢）vs 本物の好意チェッカー | DopaBrain",
    "heroTitle": "ラブボミング（過剰な愛情攻勢）vs 本物の好意チェッカー",
    "heroLead": "急すぎる距離詰めと誠実な好意を、境界線への反応から冷静に見分けます。",
    "metaDesc": "急すぎる距離詰めと誠実な好意を、境界線への反応から冷静に見分けます。"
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
    "title": "Escáner de Love-Bombing vs. Interés Genuino | DopaBrain",
    "heroTitle": "Escáner de Love-Bombing vs. Interés Genuino",
    "heroLead": "Distingue el entusiasmo sano de las prisas manipuladoras probando un límite amable localmente.",
    "metaDesc": "Distingue el entusiasmo sano de las prisas manipuladoras probando un límite amable localmente."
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
    "title": "Scanner de Love-Bombing vs. Interesse Genuíno | DopaBrain",
    "heroTitle": "Scanner de Love-Bombing vs. Interesse Genuíno",
    "heroLead": "Separe afeto autêntico de pressa excessiva observando o respeito aos seus limites localmente.",
    "metaDesc": "Separe afeto autêntico de pressa excessiva observando o respeito aos seus limites localmente."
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
    "title": "Love-Bombing vs. Echtes Interesse Realitäts-Scanner | DopaBrain",
    "heroTitle": "Love-Bombing vs. Echtes Interesse Realitäts-Scanner",
    "heroLead": "Unterscheide echte Wärme von überstürztem Love-Bombing anhand eines ruhigen Grenzen-Tests.",
    "metaDesc": "Unterscheide echte Wärme von überstürztem Love-Bombing anhand eines ruhigen Grenzen-Tests."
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
    "title": "Scanner Love-Bombing vs Intérêt Authentique | DopaBrain",
    "heroTitle": "Scanner Love-Bombing vs Intérêt Authentique",
    "heroLead": "Distinguez enthousiasme sincère et précipitation contrôlante grâce à un test de limite simple.",
    "metaDesc": "Distinguez enthousiasme sincère et précipitation contrôlante grâce à un test de limite simple."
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
    "title": "Сканер лавбомбинга vs искреннего интереса | DopaBrain",
    "heroTitle": "Сканер лавбомбинга vs искреннего интереса",
    "heroLead": "Отличите здоровое тепло от форсирования границ с помощью спокойного локального теста.",
    "metaDesc": "Отличите здоровое тепло от форсирования границ с помощью спокойного локального теста."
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
    "title": "लव-बॉम्बिंग बनाम सच्ची दिलचस्पी रियलिटी स्कैनर | DopaBrain",
    "heroTitle": "लव-बॉम्बिंग बनाम सच्ची दिलचस्पी रियलिटी स्कैनर",
    "heroLead": "शुरुआती तेज़ आकर्षण और स्वस्थ सम्मान के बीच फर्क पहचानें और बाउंड्री स्क्रिप्ट पाएं।",
    "metaDesc": "शुरुआती तेज़ आकर्षण और स्वस्थ सम्मान के बीच फर्क पहचानें और बाउंड्री स्क्रिप्ट पाएं।"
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
    "title": "Pemindai Love-Bombing vs Ketertarikan Tulus | DopaBrain",
    "heroTitle": "Pemindai Love-Bombing vs Ketertarikan Tulus",
    "heroLead": "Bedakan antusiasme sehat dari love-bombing lewat reaksi terhadap batasan sopan secara lokal.",
    "metaDesc": "Bedakan antusiasme sehat dari love-bombing lewat reaksi terhadap batasan sopan secara lokal."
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
    "title": "Love-Bombing vs Gerçek İlgi Gerçeklik Tarayıcısı | DopaBrain",
    "heroTitle": "Love-Bombing vs Gerçek İlgi Gerçeklik Tarayıcısı",
    "heroLead": "Erken aşama aşırı ilgi ile sağlıklı saygıyı nazik bir sınır testiyle yerel olarak ayırın.",
    "metaDesc": "Erken aşama aşırı ilgi ile sağlıklı saygıyı nazik bir sınır testiyle yerel olarak ayırın."
  }
};
  var AXES = [
    {
      "id": "premature_soulmate",
      "en": "Premature \"Soulmate\" Rush — Intense future-faking or exclusivity pressure within days",
      "ko": "초고속 운명론 — 만난 지 며칠 만에 영원·결혼·운명 같은 과도한 미래 약속을 쏟아냄",
      "zh": "超速灵魂伴侣宣言 — 刚认识几天就疯狂许诺永远、结婚或排他",
      "ja": "超速ソウルメイト宣言 — 出会って数日で運命・結婚・独占を急ぐ",
      "es": "Prisa prematura de \"alma gemela\" — Promesas intensas de futuro o exclusividad en pocos días",
      "pt": "Pressa de \"alma gêmea\" — Promessas intensas de futuro ou exclusividade em poucos dias",
      "de": "Sofort-Seelenverwandter — Nach wenigen Tagen Zukunftsversprechen & Druck",
      "fr": "Âme sœur express — Promesses de futur et exclusivité en quelques jours"
    },
    {
      "id": "boundary_guilt",
      "en": "Guilt When You Say \"Slow Down\" — Sulking, withdrawing, or acting hurt when you take normal space",
      "ko": "속도 조절 시 죄책감 유발 — \"오늘 쉬고 싶어\"라고 하면 서운해하거나 차갑게 돌변함",
      "zh": "放慢节奏就引发愧疚 — 一说“今天想独处”对方就委屈、冷战或施压",
      "ja": "ペース調整への罪悪感 — 「今日は休みたい」と言うと不機嫌や冷淡に変わる",
      "es": "Culpa al decir \"despacio\" — Enfadarse, retraerse o mostrarse herido si tomas espacio normal",
      "pt": "Culpa ao pedir \"calma\" — Fazer bico, se afastar ou bancar vítima quando você pede espaço normal",
      "de": "Schuld bei „Langsamer“ — Schmollen oder Kälte, sobald du Raum brauchst",
      "fr": "Culpabilisation des limites — Bouderie ou froideur dès que vous demandez de l’espace"
    },
    {
      "id": "text_monopoly",
      "en": "Attention Monopoly — Expecting instant 24/7 replies and subtly crowding out friends/hobbies",
      "ko": "시간·관심 독점 — 24시간 즉답을 은근히 기대하며 친구·취미 시간을 줄이게 만듦",
      "zh": "注意力垄断 — 隐约要求 24 小时秒回，悄悄挤压你的朋友与爱好时间",
      "ja": "時間と関心の独占 — 即レスを期待し友人や趣味の時間をじわじわ奪う",
      "es": "Monopolio de atención — Esperar respuestas 24/7 al instante y apartarte sutilmente de amigos",
      "pt": "Monopólio de atenção — Esperar respostas instantâneas 24/7 e afastar aos poucos amigos e hobbies",
      "de": "Aufmerksamkeits-Monopol — 24/7-Sofortantworten erwarten & Freunde verdrängen",
      "fr": "Monopole d’attention — Attente de réponses 24h/24 qui grignote amis et loisirs"
    },
    {
      "id": "flattery_vs_curiosity",
      "en": "Grand Flattery Over Real Curiosity — Idolizing an idealized version of you instead of learning the real you",
      "ko": "과장된 찬사 vs 진짜 호기심 — 실제 내 생각보다 \"완벽한 이상형\" 프레임에 나를 끼워 맞춤",
      "zh": "浮夸捧杀多于真实了解 — 把你供在“完美神坛”却不关心真实的你",
      "ja": "過剰な賞賛 vs 本物の関心 — 理想像を持ち上げるが素の自分に関心が薄い",
      "es": "Halago grandioso sobre curiosidad real — Idealizar una versión irreal en vez de conocerte de verdad",
      "pt": "Elogio grandioso acima de interesse real — Idealizar um personagem em vez de conhecer você de verdade",
      "de": "Übertriebenes Schmeicheln statt echtem Interesse an dir als echtem Menschen",
      "fr": "Flatterie excessive plutôt que vraie curiosité pour qui vous êtes vraiment"
    },
    {
      "id": "gut_unease",
      "en": "Nervous-System Overwhelm — Feeling swept off balance or subtly pressured rather than safely warm",
      "ko": "직감적 숨막힘 — 편안한 설렘보다 뭔가 급하고 압도되는 불편한 긴장감이 스침",
      "zh": "直觉隐隐喘不过气 — 相比踏实温暖，更多是被裹挟、被催促的紧绷感",
      "ja": "直感的な息苦しさ — 安心感より急かされる圧迫感や違和感がよぎる",
      "es": "Abrumamiento nervioso — Sentirte arrastrado o sutilmente presionado en lugar de cálido y seguro",
      "pt": "Sobrecarga no sistema nervoso — Sentir-se arrastado ou pressionado em vez de tranquilo e seguro",
      "de": "Bauchgefühl-Unruhe — Eher überrollt und gedrängt statt ruhig und sicher",
      "fr": "Malaise intuitif — Sensation d’être bousculé plutôt que sereinement en sécurité"
    }
  ];
  var TIERS = {
    "low": {
      "enT": "Strong Love-Bombing Signals — Slow Down Immediately & Test One Small \"No\"",
      "enD": "Genuine interest celebrates your boundaries; manipulation punishes them. Saying one small, polite \"no\" to a plan or text pace is the fastest reality check in relationship psychology.",
      "enS": "\"I’m really enjoying getting to know you, and I prefer taking things at a steady pace while keeping my usual weekly routine. Let’s catch up this weekend instead of tonight!\"",
      "enL": [
        "Deliver one small polite \"no\" and watch their behavior over the next 48 hours.",
        "Never cancel close friends, sleep, or work focus for someone you met weeks ago.",
        "Trust patterns over 90 days—not poetic promises made in Week 1."
      ],
      "koT": "뚜렷한 러브바밍(과속) 신호 — 지금 속도를 늦추고 작은 \"거절\" 반응을 보세요",
      "koD": "진짜 호감은 내 경계를 존중하고 기뻐하지만, 통제형 러브바밍은 작은 경계에 불쾌함이나 죄책감으로 반응합니다. 정중한 작은 \"거절\" 1번에 상대가 어떻게 반응하는지가 가장 정확한 리트머스 시험지입니다.",
      "koS": "\"알아가는 시간이 즐거워요! 다만 저는 평소 제 루틴과 친구 시간도 지키면서 천천히 깊어지는 속도가 편해요. 오늘은 쉬고 주말에 반갑게 봐요!\"",
      "koL": [
        "정중하게 작은 \"오늘은 쉴게요\"를 말한 뒤 48시간 동안 상대의 태도를 관찰하세요.",
        "만난 지 몇 주 된 사람 때문에 오래된 친구·수면·일상을 포기하지 마세요.",
        "첫 주의 화려한 말이 아니라 90일간의 일관된 존중을 기준으로 판단하세요."
      ],
      "zhT": "明显爱情轰炸信号 — 立刻放慢速度，用一个温和的“小拒绝”测出反应",
      "zhD": "真诚的喜欢会尊重你的边界，而控制型爱情轰炸会惩罚你的边界。对一个小约定礼貌说“今天想休息”，观察对方 48 小时的反应就是最准的试金石。",
      "zhS": "“我很开心认识你！不过我习惯一边保留平时的朋友和独处节奏，一边慢慢加深了解。今晚我先休息，周末再开开心心见吧！”",
      "zhL": [
        "给出 1 次温和礼貌的小拒绝，冷静观察对方接下来 48 小时的态度。",
        "绝不为刚认识几周的人取消老友聚会、睡眠或核心工作。",
        "只相信 90 天的稳定尊重，不轻信第一周的华丽誓言。"
      ],
      "jaT": "強いラブボミング兆候 — 今すぐペースを落とし小さな「NO」の反応を見てください",
      "jaD": "本物の好意は境界線を喜び尊重しますが、支配的ラブボミングは小さな境界に不機嫌や罪悪感で返します。穏やかな小さな断り1回が最速の判定法です。",
      "jaS": "「仲良くなれて嬉しいです！ただ普段の自分のリズムや友人の時間も大切にしながらゆっくり進みたいので、今夜は休んで週末に会いましょうね。」",
      "jaL": [
        "丁寧に1回だけ小さな予定を断り、48時間の相手の態度を観察しましょう。",
        "知り合って数週間の相手のために大切な友人・睡眠・仕事を削らないでください。",
        "第1週の甘い言葉ではなく、90日間の一貫した尊重で判断しましょう。"
      ],
      "esT": "Señales fuertes de love-bombing — Frena de inmediato y prueba un pequeño \"no\"",
      "esD": "El interés genuino celebra tus límites; la manipulación los castiga. Decir un \"no\" pequeño y amable a un plan o ritmo es la prueba más rápida en psicología relacional.",
      "esS": "\"Me está encantando conocerte y prefiero ir a un ritmo tranquilo manteniendo mi rutina semanal. ¿Nos vemos este fin de semana en lugar de esta noche?\"",
      "esL": [
        "Di un pequeño \"no\" amable y observa su reacción durante las próximas 48 horas.",
        "Nunca canceles amistades cercanas, sueño ni enfoque laboral por alguien que conociste hace semanas.",
        "Confía en patrones sostenidos durante 90 días, no en promesas poéticas de la semana 1."
      ],
      "ptT": "Sinais fortes de love-bombing — Desacelere agora e teste um pequeno \"não\"",
      "ptD": "Interesse genuíno celebra seus limites; manipulação pune. Dizer um pequeno \"não\" educado a um plano ou ritmo é o teste mais rápido da psicologia relacional.",
      "ptS": "\"Estou adorando conhecer você e prefiro ir num ritmo calmo mantendo minha rotina semanal. Vamos marcar no fim de semana em vez de hoje à noite!\"",
      "ptL": [
        "Diga um pequeno \"não\" educado e observe o comportamento nos próximos 2 dias.",
        "Nunca cancele amigos próximos, sono ou trabalho por alguém que conheceu há semanas.",
        "Confie em padrões ao longo de 90 dias — não em promessas poéticas da semana 1."
      ],
      "deT": "Deutliche Love-Bombing-Signale — Tempo sofort drosseln & ein kleines „Nein“ testen",
      "deD": "Echtes Interesse respektiert deine Grenzen; Manipulation bestraft sie. Ein kleines, freundliches „Heute brauche ich Zeit für mich“ ist der schnellste Realitätscheck.",
      "deS": "„Ich lerne dich wirklich gern kennen, mag aber ein ruhiges Tempo neben meiner normalen Routine. Lass uns heute pausieren und am Wochenende entspannt sehen!“",
      "deL": [
        "Gib ein freundliches kleines „Nein“ und beobachte die Reaktion über 48 Stunden.",
        "Sage niemals enge Freunde, Schlaf oder Fokus für jemanden ab, den du erst kurz kennst.",
        "Vertraue 90 Tagen stabilem Respekt – nicht Versprechen aus Woche 1."
      ],
      "frT": "Signaux nets de love-bombing — Ralentissez et testez un petit « non » poli",
      "frD": "L’intérêt sincère respecte vos limites ; le contrôle les punit. Un petit « non » courtois révèle la réalité en 48 heures sans drame.",
      "frS": "« J’aime beaucoup apprendre à te connaître, et je préfère avancer tranquillement en gardant mon rythme habituel. Repos ce soir et on se voit ce week-end ! »",
      "frL": [
        "Posez un petit refus poli et observez la réaction sur 48 heures.",
        "Ne sacrifiez ni vos amis, ni votre sommeil pour une rencontre récente.",
        "Jugez sur 90 jours de respect constant, pas sur les promesses de la semaine 1."
      ]
    },
    "mid": {
      "enT": "Fast Early Intensity — Gently Anchor Your Own Rhythm & Observe",
      "enD": "Sometimes high enthusiasm is simply excited, anxious affection. Setting a gentle pace shows whether they can self-regulate calmly.",
      "enS": "\"I love our energy—let’s savor getting to know each other step by step without rushing.\"",
      "enL": [
        "Keep 2–3 nights a week reserved for your own routine.",
        "Notice whether they ask genuine questions about your real life.",
        "Check in with how rested and grounded you feel after seeing them."
      ],
      "koT": "초반 강도가 빠른 편 — 내 리듬을 부드럽게 고정하고 지켜보세요",
      "koD": "단순히 설레서 과속하는 순수한 호감일 수도 있습니다. 부드럽게 속도를 맞췄을 때 편안히 따라온다면 건강한 신호입니다.",
      "koS": "\"우리 대화가 참 좋네요! 서두르지 말고 한 걸음씩 천천히 알아가 봐요.\"",
      "koL": [
        "일주일에 2~3일은 온전히 나만의 루틴과 휴식으로 유지하세요.",
        "상대가 과장된 칭찬 외에 나의 평범한 일상에도 진심으로 귀 기울이는지 보세요.",
        "만나고 돌아온 날 마음이 편안하고 충만한지 점검하세요."
      ],
      "zhT": "前期热度较快 — 温和稳住自己的节奏并继续观察",
      "zhD": "有时只是单纯热情冲动，温柔表明节奏后若对方能欣然配合，便是健康信号。",
      "zhS": "“很喜欢我们聊天的氛围，不着急，我们一步一步慢慢了解吧。”",
      "zhL": [
        "每周保留 2～3 个完全属于自己的日常夜晚。",
        "留意对方除了夸赞之外，是否真正好奇你的普通生活。",
        "每次见面回来后问自己：我是更踏实放松，还是更疲惫紧绷？"
      ],
      "jaT": "初期ペースがやや速め — 穏やかに自分のリズムを保って観察しましょう",
      "jaD": "純粋な高揚感のこともあります。優しくペースを整えた時に安心して合わせてくれるかが鍵です。",
      "jaS": "「すごく楽しいね。焦らず一歩ずつゆっくりお互いを知っていこう。」",
      "jaL": [
        "週2〜3日は自分のルーティンや休養のためにしっかり確保します。",
        "過剰な褒め言葉だけでなく普段のあなたの話にも耳を傾けるか見ましょう。",
        "会った後に心が穏やかで満ちているかチェックしてください。"
      ],
      "esT": "Intensidad inicial rápida — Ancla tu propio ritmo con suavidad y observa",
      "esD": "A veces mucho entusiasmo es solo afecto ansioso e ilusionado. Marcar ritmo sereno muestra si sabe autorregularse.",
      "esS": "\"Me encanta nuestra energía; disfrutemos conocernos paso a paso sin prisas.\"",
      "esL": [
        "Reserva 2 o 3 noches por semana para tu rutina habitual.",
        "Observa si hace preguntas genuinas sobre tu vida real.",
        "Revisa qué tan descansado y centrado te sientes después de verse."
      ],
      "ptT": "Intensidade inicial acelerada — Ancore seu ritmo com leveza e observe",
      "ptD": "Às vezes entusiasmo alto é apenas empolgação ansiosa. Definir um passo calmo revela se a pessoa sabe se autorregular.",
      "ptS": "\"Adoro nossa energia — vamos curtir nos conhecer passo a passo, sem pressa.\"",
      "ptL": [
        "Reserve 2 a 3 noites da semana para sua própria rotina.",
        "Note se a pessoa faz perguntas genuínas sobre sua vida real.",
        "Observe o quão descansado e centrado você se sente após os encontros."
      ],
      "deT": "Hohes Anfangstempo — Eigenen Rhythmus sanft halten & beobachten",
      "deD": "Manchmal steckt echte Begeisterung dahinter. Ein sanftes Tempo zeigt rasch, ob ruhige Selbstregulation möglich ist.",
      "deS": "„Ich mag unsere Energie – lass es uns ganz entspannt Schritt für Schritt genießen.“",
      "deL": [
        "Reserviere 2–3 Abende pro Woche fest für deine eigene Routine.",
        "Achte darauf, ob echtes Interesse an deinem normalen Alltag da ist.",
        "Prüfe nach Treffen, ob du dich erholt und geerdet fühlst."
      ],
      "frT": "Intensité rapide au début — Gardez doucement votre rythme et observez",
      "frD": "Parfois c’est un simple enthousiasme. Poser un tempo calme montre vite si l’autre sait le respecter.",
      "frS": "« J’aime beaucoup notre énergie, prenons le temps de nous découvrir étape par étape. »",
      "frL": [
        "Gardez 2 à 3 soirées par semaine pour votre propre équilibre.",
        "Observez si l’autre pose de vraies questions sur votre quotidien.",
        "Vérifiez si vous rentrez apaisé après vos rendez-vous."
      ]
    },
    "high": {
      "enT": "Warm, Respectful Pacing — Authentic Green-Flag Energy",
      "enD": "Enthusiasm is paired with genuine respect for your boundaries, friends, and pace. That is what healthy attraction looks like.",
      "enS": "\"Real care feels steady, respectful, and unhurried.\"",
      "enL": [
        "Enjoy building trust organically over time.",
        "Continue communicating your needs openly.",
        "Appreciate the calm feeling of mutual respect."
      ],
      "koT": "따뜻하고 존중 있는 속도 — 건강한 그린 플래그 호감",
      "koD": "적극적인 호감과 함께 나의 시간·경계·주변 사람에 대한 존중이 균형을 이루고 있습니다.",
      "koS": "\"진짜 배려는 요란하게 몰아붙이지 않고, 차분하고 안전하게 다가온다.\"",
      "koL": [
        "시간을 두고 자연스럽게 신뢰를 쌓아 가세요.",
        "앞으로도 편안하게 서로의 속도와 필요를 나누세요.",
        "불안 없이 따뜻한 상호 존중의 감각을 즐기세요."
      ],
      "zhT": "温暖且尊重边界的节奏 — 健康的绿旗信号",
      "zhD": "热情与对朋友、时间、边界的尊重并行，这正是成熟健康的吸引力。",
      "zhS": "“真诚的关心总是稳重、体贴且不催促。”",
      "zhL": [
        "按自然节奏慢慢累积真实信任。",
        "继续坦诚舒适地沟通彼此需求。",
        "享受这份没有焦虑的互相尊重。"
      ],
      "jaT": "温かく尊重あるペース — 健全なグリーンフラッグの好意",
      "jaD": "積極的な好意と境界線・友人・時間への尊重がバランスよく両立しています。",
      "jaS": "「本物の思いやりは急かさず、穏やかで安心感がある。」",
      "jaL": [
        "時間をかけて自然な信頼を育てていきましょう。",
        "これからも率直にお互いのペースを話し合ってください。",
        "不安のない温かな尊重を心地よく味わいましょう。"
      ],
      "esT": "Ritmo cálido y respetuoso — Energía auténtica de bandera verde",
      "esD": "El entusiasmo va acompañado de respeto genuino por tus límites, amistades y tiempos. Así se ve la atracción sana.",
      "esS": "\"El cariño real se siente estable, respetuoso y sin prisas.\"",
      "esL": [
        "Disfruta construir confianza de forma orgánica con el tiempo.",
        "Sigue expresando tus necesidades abiertamente.",
        "Valora la calma del respeto mutuo."
      ],
      "ptT": "Ritmo caloroso e respeitoso — Energia autêntica de sinal verde",
      "ptD": "O entusiasmo vem junto de respeito genuíno pelos seus limites, amigos e tempo. É assim que a atração saudável parece.",
      "ptS": "\"Cuidado real é firme, respeitoso e sem correria.\"",
      "ptL": [
        "Aproveite construir confiança naturalmente ao longo do tempo.",
        "Continue comunicando suas necessidades com clareza.",
        "Aprecie a calma do respeito mútuo."
      ],
      "deT": "Warmes, respektvolles Tempo — Echte Green-Flag-Energie",
      "deD": "Begeisterung geht Hand in Hand mit echtem Respekt für deine Grenzen und deinen Raum.",
      "deS": "„Echte Zuneigung fühlt sich ruhig, respektvoll und unaufgeregt an.“",
      "deL": [
        "Genieße das natürliche Wachsen von Vertrauen.",
        "Kommuniziere deine Bedürfnisse weiterhin offen.",
        "Schätze das ruhige Gefühl gegenseitigen Respekts."
      ],
      "frT": "Rythme chaleureux et respectueux — Vrai drapeau vert",
      "frD": "L’enthousiasme s’accompagne d’un réel respect pour vos limites et votre temps.",
      "frS": "« L’attention sincère est douce, respectueuse et sans pression. »",
      "frL": [
        "Laissez la confiance grandir naturellement.",
        "Continuez à exprimer vos besoins simplement.",
        "Savourez cette sérénité partagée."
      ]
    }
  };
  var STORAGE_KEY = "dopabrain_love_bomb_scan_v1";
  var state = { lang: 'en', vals: {}, note: '' };
  AXES.forEach(function (a) { state.vals[a.id] = 3; });

  function detectLang() {
    var p = new URLSearchParams(window.location.search).get('lang');
    if (p && SUPPORTED.indexOf(p.toLowerCase()) !== -1) return p.toLowerCase();
    var nav = (navigator.language || 'en').slice(0, 2).toLowerCase();
    return SUPPORTED.indexOf(nav) !== -1 ? nav : 'en';
  }
  function locKey() { return ['ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr'].indexOf(state.lang) !== -1 ? state.lang : 'en'; }
  function t(key) { return (UI[state.lang] && UI[state.lang][key]) || UI.en[key] || ''; }
  function sendSafeEvent(band) {
    if (typeof window.gtag === 'function') {
      window.gtag('event', "love_bomb_scan_complete", { tool_slug: "love-bombing-red-flag-reality-scanner", result_band: band, locale: state.lang });
    }
  }
  function buildAxes() {
    var wrap = document.getElementById('axisList');
    if (!wrap) return;
    wrap.textContent = '';
    AXES.forEach(function (ax) {
      var row = document.createElement('div'); row.className = 'axis-row';
      var head = document.createElement('div'); head.className = 'axis-head';
      var lbl = document.createElement('label'); lbl.setAttribute('for', 'ax-' + ax.id);
      var lk = locKey(); lbl.textContent = ax[lk] || ax.en;
      var val = document.createElement('span'); val.className = 'axis-val'; val.textContent = state.vals[ax.id] + ' / 5';
      head.appendChild(lbl); head.appendChild(val);
      var inp = document.createElement('input');
      inp.type = 'range'; inp.min = '1'; inp.max = '5'; inp.value = String(state.vals[ax.id]);
      inp.id = 'ax-' + ax.id; inp.className = 'axis-range';
      inp.addEventListener('input', function () { state.vals[ax.id] = Number(inp.value); val.textContent = inp.value + ' / 5'; saveLocal(); });
      row.appendChild(head); row.appendChild(inp); wrap.appendChild(row);
    });
  }
  function compute() {
    var sum = 0; AXES.forEach(function (a) { sum += Number(state.vals[a.id]) || 3; });
    var pct = Math.round(((25 - sum) / 20) * 100);
    var band = pct < 38 ? 'low' : pct < 70 ? 'mid' : 'high';
    return { pct: pct, band: band, tier: TIERS[band] };
  }
  function renderResult(emit) {
    var inp = document.getElementById('noteInput');
    state.note = inp ? inp.value.trim() : '';
    var res = compute(); var lk = locKey();
    document.getElementById('verdictTitle').textContent = res.tier[lk + 'T'] || res.tier.enT;
    document.getElementById('verdictDesc').textContent = res.tier[lk + 'D'] || res.tier.enD;
    document.getElementById('pctOut').textContent = res.pct + '%';
    document.getElementById('pctBar').style.width = res.pct + '%';
    document.getElementById('scriptOut').textContent = res.tier[lk + 'S'] || res.tier.enS;
    var nb = document.getElementById('noteBox'), no = document.getElementById('noteOut');
    if (state.note) { no.textContent = state.note; nb.hidden = false; } else { no.textContent = ''; nb.hidden = true; }
    var ul = document.getElementById('actionList'); ul.textContent = '';
    (res.tier[lk + 'L'] || res.tier.enL).forEach(function (item) { var li = document.createElement('li'); li.textContent = item; ul.appendChild(li); });
    document.getElementById('resultCard').hidden = false;
    saveLocal();
    if (emit) sendSafeEvent(res.band);
  }
  function saveLocal() { try { localStorage.setItem(STORAGE_KEY, JSON.stringify({ vals: state.vals, note: state.note })); } catch (_) {} }
  function loadLocal() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY); if (!raw) return;
      var p = JSON.parse(raw);
      if (p.vals && typeof p.vals === 'object') state.vals = Object.assign(state.vals, p.vals);
      if (typeof p.note === 'string') state.note = p.note;
    } catch (_) {}
  }
  function applyI18n() {
    document.documentElement.lang = state.lang; document.title = t('title');
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var val = t(el.getAttribute('data-i18n')); if (!val) return;
      if (el.tagName === 'META') el.setAttribute('content', val); else el.textContent = val;
    });
    var back = document.getElementById('backLink');
    if (back) back.href = state.lang === 'en' ? '/portal/tools/wellness-lab.html' : '/portal/tools/wellness-lab.html?lang=' + state.lang;
    buildAxes();
    if (!document.getElementById('resultCard').hidden) renderResult(false);
  }
  function showToast(msg) { var toast = document.getElementById('statusToast'); if (toast) toast.textContent = msg; }
  function init() {
    state.lang = detectLang(); loadLocal();
    var select = document.getElementById('langSelect');
    if (select) {
      select.value = state.lang;
      select.addEventListener('change', function () {
        state.lang = select.value;
        var u = new URL(window.location.href); u.searchParams.set('lang', state.lang);
        window.history.replaceState({}, '', u.toString()); applyI18n();
      });
    }
    var ni = document.getElementById('noteInput'); if (ni && state.note) ni.value = state.note;
    document.getElementById('runBtn').addEventListener('click', function () { renderResult(true); });
    document.getElementById('resetBtn').addEventListener('click', function () {
      AXES.forEach(function (a) { state.vals[a.id] = 3; }); state.note = ''; if (ni) ni.value = '';
      try { localStorage.removeItem(STORAGE_KEY); } catch (_) {}
      document.getElementById('resultCard').hidden = true; buildAxes();
    });
    document.getElementById('copyBtn').addEventListener('click', function () {
      var txt = document.getElementById('scriptOut').textContent;
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(function () { showToast(t('copied')); }).catch(function () {});
    });
    document.getElementById('shareBtn').addEventListener('click', function () {
      var shareUrl = "https://dopabrain.com/portal/tools/love-bombing-red-flag-reality-scanner.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute(); var lk = locKey();
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "love-bombing-red-flag-reality-scanner", filename: "dopabrain-love-bombing-red-flag-reality-scanner-card.png",
        badge: "RELATIONSHIP SAFETY & PACING • LOVE-BOMBING REALITY SCANNER", headline: res.tier[lk + 'T'] || res.tier.enT,
        subtitle: t('meterLabel') + ': ' + res.pct + '%',
        metrics: [{ label: 'Index', value: res.pct + '%' }, { label: 'Mode', value: res.band.toUpperCase() }],
        quote: res.tier[lk + 'S'] || res.tier.enS, accent: "#ef4444", accent2: "#f59e0b"
      });
      showToast(t('savedCard'));
    });
    window.i18n = { getLanguage: function () { return state.lang; }, setLanguage: function (l) { if (SUPPORTED.indexOf(l) !== -1) { state.lang = l; applyI18n(); } }, t: t };
    applyI18n();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();