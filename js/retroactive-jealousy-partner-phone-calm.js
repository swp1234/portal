/* Jealousy, Retroactive Comparison & "Online Status" Spiral Breaker
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "Jealousy, Retroactive Comparison & \"Online Status\" Spiral Breaker | DopaBrain",
    "metaDesc": "Obsessing over a partner’s past, social likes, or \"Last Seen\" timestamp? Calm anxious jealousy loops locally before sending an accusatory text you regret.",
    "kicker": "RELATIONSHIP CALM • JEALOUSY & COMPARISON SPIRAL BREAKER",
    "heroTitle": "Jealousy, Retroactive Comparison & \"Online Status\" Spiral Breaker",
    "heroLead": "Obsessing over a partner’s past, social likes, or \"Last Seen\" timestamp? Calm anxious jealousy loops locally before sending an accusatory text you regret.",
    "chip1": "5 Jealousy Loops",
    "chip2": "Calm Ask Script",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • CHECK YOUR JEALOUSY & CHECKING SIGNALS RIGHT NOW (1 = SECURE, 5 = SPIRALING)",
    "step1Title": "What is triggering relationship insecurity or comparison right now?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: One concrete fact showing my partner cares right now (counters imagination, 100% local):",
    "ctaBtn": "Calm My Jealousy Spiral Now",
    "resultBadge": "STEP 2 • YOUR SECURE CONNECTION & CALM-ASK PROTOCOL",
    "noteTitle": "My Grounded Reality Fact",
    "meterLabel": "Relationship Groundedness Index",
    "scriptTitle": "Vulnerable, Non-Accusatory Script (Builds Closeness Instead of Conflict)",
    "stepsTitle": "3 CBT Moves to Stop Jealousy Compulsions Before They Hurt Trust",
    "stickyTitle": "Explore whether anxious attachment is fueling relationship worry",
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
    "title": "질투·과거 연애 비교(소급 질투)·접속중 불안 진정 랩 | DopaBrain",
    "metaDesc": "연인의 과거·좋아요·마지막 접속 시간에 흔들리는 질투 루프를 멈추고 공격 없는 안심 요청 문장을 만듭니다.",
    "kicker": "연애 안정 · 질투·과거 비교(Retroactive Jealousy)·접속중 불안 진정 랩",
    "heroTitle": "질투·과거 연애 비교(소급 질투)·접속중 불안 진정 랩",
    "heroLead": "연인의 과거·좋아요·마지막 접속 시간에 흔들리는 질투 루프를 멈추고 공격 없는 안심 요청 문장을 만듭니다.",
    "chip1": "5가지 질투 루프",
    "chip2": "공격 없는 안심 요청",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 지금 올라오는 질투·확인 충동 점검 (1 = 편안함, 5 = 과몰입)",
    "step1Title": "지금 연인에 대한 불안·질투·비교 생각을 가장 강하게 자극하는 것은?",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
    "inputLabel": "선택: 상상이 아닌, 상대가 나를 아낀다는 현실 증거 1가지 (100% 로컬):",
    "ctaBtn": "질투·불안 루프 진정 플랜 보기",
    "resultBadge": "2단계 • 공격 대신 신뢰를 지키는 안정 대화 프로토콜",
    "noteTitle": "상상을 깨는 현실 증거",
    "meterLabel": "관계 안정감 지수",
    "scriptTitle": "따지지 않고 따뜻하게 안심을 요청하는 1문장",
    "stepsTitle": "신뢰를 해치기 전 질투 강박을 멈추는 3단계 CBT 루틴",
    "stickyTitle": "연애 속 불안과 질투가 불안형 애착에서 오는지 확인해 볼까요?",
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
    "title": "嫉妒、过去比较与“在线状态”焦虑平复器 | DopaBrain",
    "heroTitle": "嫉妒、过去比较与“在线状态”焦虑平复器",
    "heroLead": "总忍不住查伴侣点赞或上线时间？用CBT打破嫉妒循环并生成温和沟通话术。",
    "metaDesc": "总忍不住查伴侣点赞或上线时间？用CBT打破嫉妒循环并生成温和沟通话术。"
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
    "title": "嫉妬・過去比較・最終ログイン確認ループ鎮静ラボ | DopaBrain",
    "heroTitle": "嫉妬・過去比較・最終ログイン確認ループ鎮静ラボ",
    "heroLead": "パートナーの過去やSNSいいねへの不安をCBTで整理し、責めずに安心を伝える言葉を作ります。",
    "metaDesc": "パートナーの過去やSNSいいねへの不安をCBTで整理し、責めずに安心を伝える言葉を作ります。"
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
    "title": "Freno de Celos Retroactivos y Obsesión por \"En Línea\" | DopaBrain",
    "heroTitle": "Freno de Celos Retroactivos y Obsesión por \"En Línea\"",
    "heroLead": "Calma los bucles de celos y comparación con el pasado antes de enviar un mensaje impulsivo.",
    "metaDesc": "Calma los bucles de celos y comparación con el pasado antes de enviar un mensaje impulsivo."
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
    "title": "Freio de Ciúme Retroativo e Ansiedade de \"Online\" | DopaBrain",
    "heroTitle": "Freio de Ciúme Retroativo e Ansiedade de \"Online\"",
    "heroLead": "Acalme espirais de ciúme e comparação com o passado com scripts seguros de diálogo local.",
    "metaDesc": "Acalme espirais de ciúme e comparação com o passado com scripts seguros de diálogo local."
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
    "title": "Eifersucht, Retroaktiver Vergleich & „Zuletzt online“-Stopper | DopaBrain",
    "heroTitle": "Eifersucht, Retroaktiver Vergleich & „Zuletzt online“-Stopper",
    "heroLead": "Beruhige Eifersuchtsschleifen und Social-Media-Checks lokal mit ruhigen Ich-Botschaften.",
    "metaDesc": "Beruhige Eifersuchtsschleifen und Social-Media-Checks lokal mit ruhigen Ich-Botschaften."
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
    "title": "Coupe-Circuit Jalousie Rétroactive & Statut « En Ligne » | DopaBrain",
    "heroTitle": "Coupe-Circuit Jalousie Rétroactive & Statut « En Ligne »",
    "heroLead": "Apaisez les boucles de jalousie et de comparaison au passé avant un message impulsif.",
    "metaDesc": "Apaisez les boucles de jalousie et de comparaison au passé avant un message impulsif."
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
    "title": "Стоп-кран для ревности к прошлому и проверки «в сети» | DopaBrain",
    "heroTitle": "Стоп-кран для ревности к прошлому и проверки «в сети»",
    "heroLead": "Остановите навязчивую ревность и сравнение, выбрав спокойную фразу без упрёков.",
    "metaDesc": "Остановите навязчивую ревность и сравнение, выбрав спокойную фразу без упрёков."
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
    "title": "ईर्ष्या, अतीत की तुलना और \"ऑनलाइन स्टेटस\" स्पाइरल ब्रेकर | DopaBrain",
    "heroTitle": "ईर्ष्या, अतीत की तुलना और \"ऑनलाइन स्टेटस\" स्पाइरल ब्रेकर",
    "heroLead": "पार्टनर के अतीत या लास्ट सीन की चिंता शांत करें और शांत संवाद स्क्रिप्ट पाएं।",
    "metaDesc": "पार्टनर के अतीत या लास्ट सीन की चिंता शांत करें और शांत संवाद स्क्रिप्ट पाएं।"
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
    "title": "Pemutus Cemburu Masa Lalu & Cemas Status \"Online\" | DopaBrain",
    "heroTitle": "Pemutus Cemburu Masa Lalu & Cemas Status \"Online\"",
    "heroLead": "Tenangkan spiral cemburu dan dorongan cek media sosial pasangan dengan skrip komunikasi aman.",
    "metaDesc": "Tenangkan spiral cemburu dan dorongan cek media sosial pasangan dengan skrip komunikasi aman."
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
    "title": "Geçmiş Kıskançlığı ve \"Son Görülme\" Kaygısı Kırıcı | DopaBrain",
    "heroTitle": "Geçmiş Kıskançlığı ve \"Son Görülme\" Kaygısı Kırıcı",
    "heroLead": "Kıskançlık ve sosyal medya kontrol döngüsünü durdurun, suçlamasız güvenli ifade oluşturun.",
    "metaDesc": "Kıskançlık ve sosyal medya kontrol döngüsünü durdurun, suçlamasız güvenli ifade oluşturun."
  }
};
  var AXES = [
    {
      "id": "digital_detective",
      "en": "Digital Detective Urge — Scanning likes, followers, or \"Active 5m ago\" timestamps for threats",
      "ko": "디지털 탐정 충동 — 팔로워·좋아요·마지막 접속 시간을 샅샅이 뒤지며 단서를 찾음",
      "zh": "数字侦探查岗 — 反复查看伴侣在线状态、粉丝列表或过往评论",
      "ja": "デジタル探偵チェック — オンライン表示や過去のいいね・フォロワーを掘り起こす",
      "es": "Impulso de detective digital — Revisar \"me gusta\", seguidores o \"Activo hace 5 min\" buscando amenazas",
      "pt": "Impulso de detetive digital — Vasculhar curtidas, seguidores ou \"Online há 5 min\" procurando ameaças",
      "de": "Digital-Detektiv — Online-Status, Follower oder alte Likes durchforsten",
      "fr": "Détective numérique — Scruter le statut en ligne, abonnés ou anciens likes"
    },
    {
      "id": "past_movie_loop",
      "en": "Retroactive Past Loop — Replaying mental movies about their past relationships or exes",
      "ko": "과거 연애 비교(소급 질투) — 연인의 과거 연애나 전 애인을 머릿속으로 반복 재생함",
      "zh": "脑内循环前任画面 — 反复脑补伴侣过去感情细节导致越想越痛",
      "ja": "過去映像の脳内再生 — 相手の過去の恋愛を想像して苦しくなる",
      "es": "Bucle sobre el pasado — Reproducir películas mentales sobre sus exparejas o su historial",
      "pt": "Loop sobre o passado — Reproduzir filmes mentais sobre ex-parceiros ou relacionamentos anteriores",
      "de": "Vergangenheits-Kopfkino — Endlose Bilder über frühere Beziehungen",
      "fr": "Film mental du passé — Imaginer en boucle les anciennes relations du partenaire"
    },
    {
      "id": "reassurance_interrogation",
      "en": "Interrogation Trap — Asking sharp, testing questions that make your partner defensive",
      "ko": "심문형 확인 — 불안해서 날 선 질문이나 떠보기를 해 오히려 갈등을 만듦",
      "zh": "反复盘问求证 — 不断追问细节求安心，却只能缓解 10 分钟",
      "ja": "確認詰問ループ — 何度も確認しても10分後にはまた不安になる",
      "es": "Trampa del interrogatorio — Hacer preguntas punzantes o de prueba que ponen a la defensiva",
      "pt": "Armadilha do interrogatório — Fazer perguntas afiadas ou testes que deixam o parceiro na defensiva",
      "de": "Rückversicherungs-Verhör — Immer wieder fragen für nur 10 Minuten Ruhe",
      "fr": "Interrogatoire de réassurance — Poser sans cesse des questions qui ne calment que 10 min"
    },
    {
      "id": "self_comparison",
      "en": "Not-Enough Comparison — Comparing your looks, status, or charm to strangers online",
      "ko": "자존감 비교 — SNS 속 타인이나 과거 인연과 나를 비교하며 위축됨",
      "zh": "贬低式自我比较 — 在脑中拿自己与想象中的“完美前任”对比",
      "ja": "自己否定の比較 — 頭の中の理想化された元恋人と自分を比べてしまう",
      "es": "Comparación de insuficiencia — Comparar tu físico, estatus o encanto con desconocidos en redes",
      "pt": "Comparação de insuficiência — Comparar sua aparência, status ou charme com estranhos online",
      "de": "Abwertender Vergleich — Dich mit einem idealisierten Ex vergleichen",
      "fr": "Comparaison dévalorisante — Vous comparer à un ex idéalisé dans votre tête"
    },
    {
      "id": "mind_reading_worst",
      "en": "Catastrophic Mind-Reading — Turning a 2-hour delayed reply into \"they are losing interest\"",
      "ko": "최악의 독심술 — 답장이 2시간 늦어지면 \"마음이 식었다\"고 즉각 단정함",
      "zh": "灾难化读心术 — 对方回复慢一点就瞬间脑补出轨或变心剧本",
      "ja": "最悪の深読み — 返信が少し遅いだけで心変わりを決めつけてしまう",
      "es": "Lectura mental catastrófica — Convertir una respuesta tardía de 2 horas en \"está perdiendo interés\"",
      "pt": "Leitura mental catastrófica — Transformar uma demora de 2 horas em \"está perdendo o interesse\"",
      "de": "Katastrophen-Gedankenlesen — Späte Antwort sofort als Untreue deuten",
      "fr": "Lecture de pensée catastrophique — Voir une réponse lente comme une trahison"
    }
  ];
  var TIERS = {
    "low": {
      "enT": "High Jealousy Spiral — Stop Checking Clues & Name the Vulnerable Need Directly",
      "enD": "Checking likes or interrogating about the past gives 2 minutes of relief followed by 2 hours of stronger doubt. Naming your need warmly (\"I’m feeling a bit tender today\") invites real reassurance.",
      "enS": "\"Hey, my brain is running a little anxious story today—nothing you did wrong. Could we have a quick 5-minute hug or call later to reconnect?\"",
      "enL": [
        "Stop digital detective scrolling immediately—checking fuels obsession, never peace.",
        "Separate fact (\"delayed reply 2 hours\") from story (\"losing interest\").",
        "Wait 20 minutes before sending any charged text; choose a warm \"I-statement\" instead."
      ],
      "koT": "강한 질투·확인 루프 — 단서 추적을 멈추고 공격 대신 속마음을 부드럽게 말하세요",
      "koD": "SNS 염탐과 과거 캐묻기는 2분 안심 뒤 2시간의 더 큰 의심을 부릅니다. 떠보기 대신 \"오늘 내가 조금 예민하고 안심받고 싶어\"라고 솔직히 말하면 오히려 관계가 깊어집니다.",
      "koS": "\"네가 잘못한 건 전혀 아닌데 오늘 내 머릿속이 조금 불안한 상상을 하네. 이따 잠깐 통화하거나 안아 주면 금방 풀릴 것 같아.\"",
      "koL": [
        "좋아요·접속시간 확인을 지금 당장 멈추세요(확인은 평화가 아니라 강박을 키웁니다).",
        "사실(\"답장 2시간 지연\")과 상상(\"마음이 식음\")을 종이에 분리해 적어 보세요.",
        "감정이 격한 카톡은 20분 보류하고, 비난 없는 \"나 전달법\" 1문장으로 바꿔 보내세요."
      ],
      "zhT": "高警觉嫉妒螺旋 — 立刻停止搜索查岗，先做 90 秒躯体落地",
      "zhD": "罗伯特·莱希博士的 CBT 嫉妒研究指出：查手机和翻旧账会暂时减压却在长期不断喂大焦虑怪兽。今天放过屏幕，把注意力带回当下真实关系。",
      "zhS": "“我选择相信此刻坐在我身边的真实伴侣，而不是大脑虚构出来的最坏剧本。我不通过查手机寻找安全感。”",
      "zhL": [
        "立刻退出所有社交页面，绝不翻看旧照、点赞或最后上线时间。",
        "把“脑补猜测”与“真实事实”在纸上各写 1 行彻底分开。",
        "需要拥抱或陪伴时，用温和不指责的语气直接表达需要。"
      ],
      "jaT": "過覚醒の嫉妬ループ — 今すぐ検索・監視を止め、90秒グラウンディングしてください",
      "jaD": "リーヒー博士のCBT研究では、確認・監視行動は一時的安心と引き換えに不安ループを強めます。検索を止めることが最速の回復です。",
      "jaS": "「頭の中の最悪の脚本ではなく、今そばにいる現実の相手を見る。監視ではなく穏やかな対話で安心を育てる。」",
      "jaL": [
        "今すぐプロフィールや過去の投稿を閉じ、深掘りを中止します。",
        "「頭の中の想像」と「目の前の事実」を1行ずつ書き分けてください。",
        "寂しい時は責めるのではなく「少しハグしてほしい」と素直に伝えましょう。"
      ],
      "esT": "Espiral alta de celos — Deja de buscar pistas y nombra tu necesidad con calidez",
      "esD": "Revisar \"me gusta\" o interrogar sobre el pasado da 2 minutos de alivio y 2 horas de mayor duda. Expresar tu vulnerabilidad (\"hoy estoy algo sensible\") invita tranquilidad real.",
      "esS": "\"Oye, hoy mi cabeza está armando una historia ansiosa sin que hayas hecho nada malo. ¿Podemos darnos un abrazo o hablar 5 minutos más tarde?\"",
      "esL": [
        "Detén el escrutinio digital de inmediato: espiar alimenta la obsesión, nunca la calma.",
        "Separa el hecho (\"tardó 2 horas en responder\") de la historia (\"ya no le intereso\").",
        "Espera 20 minutos antes de mandar un mensaje tenso; elige un mensaje cálido en primera persona."
      ],
      "ptT": "Espiral alta de ciúme — Pare de procurar pistas e nomeie sua necessidade com afeto",
      "ptD": "Checar curtidas ou interrogar sobre o passado dá 2 minutos de alívio seguidos por 2 horas de dúvida maior. Nomear sua necessidade com afeto convida segurança real.",
      "ptS": "\"Ei, minha mente criou uma história ansiosa hoje — nada que você tenha feito. A gente pode se abraçar ou conversar 5 minutinhos mais tarde?\"",
      "ptL": [
        "Pare o rastreamento digital imediatamente — investigar alimenta obsessão, nunca paz.",
        "Separe fato (\"demorou 2 horas\") de história (\"está perdendo o interesse\").",
        "Espere 20 minutos antes de enviar qualquer mensagem carregada; prefira falar do que você sente."
      ],
      "deT": "Akute Eifersuchtsspirale — Sofort aufhören zu suchen & 90s erden",
      "deD": "Robert Leahys KVT-Forschung zeigt: Kontrollieren beruhigt nur Minuten und füttert die Angst langfristig. Stoppe den Check-Loop jetzt.",
      "deS": "„Ich reagiere auf meinen realen Partner im Heute, nicht auf einen fiktiven Film in meinem Kopf.“",
      "deL": [
        "Schließe sofort alle Profile, Follower-Listen und Online-Status-Anzeigen.",
        "Trenne auf Papier 1 Fakt im Heute von 1 Angst-Story im Kopf.",
        "Wenn du Nähe brauchst, bitte warm und ohne Vorwurf um eine Umarmung."
      ],
      "frT": "Spirale de jalousie aiguë — Stoppez les vérifications et ancrez-vous 90s",
      "frD": "Les recherches TCC de Robert Leahy montrent que vérifier apaise 10 minutes mais renforce l’anxiété. Couper la recherche brise la boucle.",
      "frS": "« Je choisis la réalité présente avec mon partenaire, pas les scénarios inventés par mon anxiété. »",
      "frL": [
        "Fermez immédiatement les profils, statuts en ligne et anciens posts.",
        "Séparez par écrit 1 fait présent d’1 scénario imaginé.",
        "Demandez calmement de la tendresse sans interrogatoire ni reproche."
      ]
    },
    "mid": {
      "enT": "Mild Insecurity Wave — Anchor One Present Fact & Drop Comparison",
      "enD": "Jealousy is often just a smoke alarm signaling \"I value this connection and feel tired today.\"",
      "enS": "\"The past is closed; the person choosing to be with me today is right here.\"",
      "enL": [
        "Mute comparison-triggering social profiles.",
        "Spend 10 minutes on something that builds your own confidence.",
        "Share one warm appreciation with your partner tonight."
      ],
      "koT": "가벼운 불안 파도 — 현재의 현실 증거 1개에 닻을 내리고 비교를 놓으세요",
      "koD": "질투는 대개 \"이 관계가 소중하고 오늘 내가 좀 지쳤다\"는 신호일 뿐입니다.",
      "koS": "\"과거는 끝난 페이지이고, 오늘 나를 선택해 곁에 있는 현실만 진짜다.\"",
      "koL": [
        "비교를 부르는 SNS 계정을 과감히 숨기세요.",
        "내 자존감과 즐거움을 채우는 나만의 활동에 10분 투자하세요.",
        "오늘 밤 연인에게 고마웠던 점 1가지를 먼저 따뜻하게 전해 보세요."
      ],
      "zhT": "轻中度不安波动 — 用“温和脆弱表达”替代试探盘问",
      "zhD": "偶发不安全感很正常，温和说出感受比冷战或旁敲侧击更能拉近亲密距离。",
      "zhS": "“我今天有点莫名不安，不是怀疑你，只是想抱抱你、听听你的声音。”",
      "zhL": [
        "关掉伴侣社交软件的在线状态提示。",
        "觉察脑内对比出现时轻轻贴上“这是旧习惯”标签。",
        "花 15 分钟做一件完全属于自己的快乐小事。"
      ],
      "jaT": "中程度の揺らぎ — 詮索の代わりに「穏やかな本音」を伝えましょう",
      "jaD": "時々の不安は自然です。責めずに気持ちを分かち合う方が信頼が深まります。",
      "jaS": "「少し不安な気持ちが出てるだけなんだ。責めたいんじゃなくて、ちょっとそばにいてほしいな。」",
      "jaL": [
        "オンライン表示や通知をオフにして刺激を減らしましょう。",
        "過去比較が浮かんだら「思考の癖だ」と静かに名付けて流します。",
        "15分間自分だけの好きな時間に集中して視点を戻しましょう。"
      ],
      "esT": "Ola leve de inseguridad — Ancla un hecho presente y suelta la comparación",
      "esD": "Los celos suelen ser solo una alarma que dice \"valoro este vínculo y hoy estoy cansado\".",
      "esS": "\"El pasado está cerrado; la persona que hoy elige estar conmigo está aquí ahora.\"",
      "esL": [
        "Silencia perfiles en redes que disparen comparación.",
        "Dedica 10 minutos a algo que refuerce tu propia confianza.",
        "Comparte hoy un gesto sincero de aprecio con tu pareja."
      ],
      "ptT": "Onda leve de insegurança — Ancore um fato do presente e solte a comparação",
      "ptD": "O ciúme muitas vezes é apenas um alarme sinalizando \"valorizo essa relação e hoje estou cansado\".",
      "ptS": "\"O passado está encerrado; a pessoa que escolhe estar comigo hoje está aqui agora.\"",
      "ptL": [
        "Silencie perfis que disparam comparação nas redes.",
        "Dedique 10 minutos a algo que fortaleça sua própria confiança.",
        "Compartilhe hoje um elogio ou carinho genuíno com seu parceiro."
      ],
      "deT": "Moderate Unruhe — Warm & offen sprechen statt verhören",
      "deD": "Gelegentliche Unsicherheit ist menschlich. Eine sanfte Bitte stärkt Vertrauen viel mehr als Testfragen.",
      "deS": "„Ich merke gerade etwas Unsicherheit in mir – kein Vorwurf an dich, ich bräuchte nur kurz eine Umarmung.“",
      "deL": [
        "Schalte Aktivitätsstatus-Anzeigen aus.",
        "Benenne Vergleichsgedanken ruhig als „nur ein Gedanke“.",
        "Widme 15 Minuten deinem eigenen Hobby oder Fokus."
      ],
      "frT": "Inquiétude modérée — Exprimez votre besoin avec douceur plutôt que d’interroger",
      "frD": "Un doute passager est humain. Demander de la chaleur simplement rapproche plus que les questions-pièges.",
      "frS": "« Je ressens un petit pic d’insécurité aujourd’hui, rien contre toi, j’aurais juste besoin d’un câlin. »",
      "frL": [
        "Désactivez les indicateurs de présence en ligne.",
        "Étiquetez les pensées comparatives comme un simple bruit mental.",
        "Consacrez 15 minutes à une activité qui vous recentre."
      ]
    },
    "high": {
      "enT": "Secure Relationship Composure — Trust Without Surveillance",
      "enD": "You handle normal relationship uncertainty without letting anxious checking erode connection.",
      "enS": "\"Real security grows from self-trust and open warmth, not control.\"",
      "enL": [
        "Keep open, blame-free check-ins as a normal habit.",
        "Protect individual friendships and hobbies.",
        "Notice that calm communication strengthens attraction."
      ],
      "koT": "안정적인 관계 신뢰 — 감시 없이 편안한 친밀감",
      "koD": "불필요한 확인 강박 없이 건강한 신뢰와 자기 확신을 잘 지키고 있습니다.",
      "koS": "\"진짜 안정감은 통제가 아니라 자기 신뢰와 솔직한 온기에서 자란다.\"",
      "koL": [
        "비난 없는 솔직한 대화를 일상 습관으로 유지하세요.",
        "연애 밖의 친구·취미 세계도 균형 있게 지키세요.",
        "차분한 소통이 매력을 오래 지켜 준다는 걸 기억하세요."
      ],
      "zhT": "安全从容的信任感 — 立足当下，内心笃定",
      "zhD": "你清楚过去不属于当下威胁，能够以稳定自信的姿态经营亲密关系。",
      "zhS": "“今天彼此的选择与善意，远比任何过去的故事更重要。”",
      "zhL": [
        "珍惜当下真实相处的温暖瞬间。",
        "继续保持彼此独立又互相尊重的边界。",
        "欣赏自己能够稳住情绪的成熟度。"
      ],
      "jaT": "安定した信頼感 — 今の関係にしっかり根を下ろせています",
      "jaD": "過去に振り回されず、今の誠実な関わりを信頼できています。",
      "jaS": "「過去の物語より、今お互いを選び合っている現実が一番大切。」",
      "jaL": [
        "今の温かな時間を素直に楽しんでください。",
        "互いの自由と信頼を大切にする姿勢を続けましょう。",
        "落ち着いて感情を扱えている自分を誇ってください。"
      ],
      "esT": "Serenidad relacional segura — Confianza sin vigilancia",
      "esD": "Manejas la incertidumbre cotidiana sin dejar que el control ansioso desgaste el vínculo.",
      "esS": "\"La seguridad real crece desde la autoconfianza y el diálogo abierto, no desde el control.\"",
      "esL": [
        "Mantén conversaciones abiertas sin reproches como hábito sano.",
        "Cuida tus amistades y pasatiempos propios.",
        "Observa cómo la calma comunicativa fortalece la atracción."
      ],
      "ptT": "Segurança relacional calma — Confiança sem vigilância",
      "ptD": "Você lida com a incerteza normal sem deixar a checagem ansiosa corroer a conexão.",
      "ptS": "\"Segurança real nasce da autoconfiança e do calor aberto, não do controle.\"",
      "ptL": [
        "Mantenha conversas abertas e sem culpa como hábito natural.",
        "Proteja suas amizades e hobbies individuais.",
        "Perceba como a comunicação calma fortalece a atração."
      ],
      "deT": "Sicheres Vertrauen — Im Hier und Jetzt verankert",
      "deD": "Du trennst Vergangenheit sauber von der Gegenwart und stärkst ruhige Nähe.",
      "deS": "„Was zählt, ist wie wir heute miteinander umgehen.“",
      "deL": [
        "Genieße bewusste, handyfreie Qualitätszeit zusammen.",
        "Halte gesunde Eigenständigkeit und Offenheit aufrecht.",
        "Schätze deine ruhige emotionale Reife."
      ],
      "frT": "Confiance sereine — Ancré dans le présent",
      "frD": "Vous distinguez clairement le passé du présent et cultivez une relation apaisée.",
      "frS": "« Ce qui compte, c’est la bienveillance que nous choisissons aujourd’hui. »",
      "frL": [
        "Savourez des moments présents sans écrans.",
        "Maintenez cet équilibre sain entre autonomie et proximité.",
        "Félicitez-vous pour votre maturité émotionnelle."
      ]
    }
  };
  var STORAGE_KEY = "dopabrain_jealousy_calm_v1";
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
      window.gtag('event', "jealousy_calm_complete", { tool_slug: "retroactive-jealousy-partner-phone-calm", result_band: band, locale: state.lang });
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
      var shareUrl = "https://dopabrain.com/portal/tools/retroactive-jealousy-partner-phone-calm.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute(); var lk = locKey();
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "retroactive-jealousy-partner-phone-calm", filename: "dopabrain-retroactive-jealousy-partner-phone-calm-card.png",
        badge: "RELATIONSHIP CALM • JEALOUSY & COMPARISON SPIRAL BREAKER", headline: res.tier[lk + 'T'] || res.tier.enT,
        subtitle: t('meterLabel') + ': ' + res.pct + '%',
        metrics: [{ label: 'Index', value: res.pct + '%' }, { label: 'Mode', value: res.band.toUpperCase() }],
        quote: res.tier[lk + 'S'] || res.tier.enS, accent: "#f43f5e", accent2: "#6366f1"
      });
      showToast(t('savedCard'));
    });
    window.i18n = { getLanguage: function () { return state.lang; }, setLanguage: function (l) { if (SUPPORTED.indexOf(l) !== -1) { state.lang = l; applyI18n(); } }, t: t };
    applyI18n();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();