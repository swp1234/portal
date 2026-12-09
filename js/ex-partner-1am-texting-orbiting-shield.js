/* Ex-Partner 1 AM Texting & Social-Stalking Impulse Shield
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "Ex-Partner 1 AM Texting & Social-Stalking Impulse Shield | DopaBrain",
    "metaDesc": "Hovering over your ex’s Instagram Story or drafting a 1 AM \"just checking in\" text? Interrupt breakup withdrawal cravings in 5 minutes and protect your morning dignity locally.",
    "kicker": "BREAKUP RECOVERY • 1 AM EX-TEXTING & ORBITING SHIELD",
    "heroTitle": "Ex-Partner 1 AM Texting & Social-Stalking Impulse Shield",
    "heroLead": "Hovering over your ex’s Instagram Story or drafting a 1 AM \"just checking in\" text? Interrupt breakup withdrawal cravings in 5 minutes and protect your morning dignity locally.",
    "chip1": "5 Relapse Triggers",
    "chip2": "Morning-Self Check",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • CHECK YOUR LATE-NIGHT RELAPSE TRIGGERS BEFORE TAPPING SEND (1 = CALM, 5 = URGENT)",
    "step1Title": "What is pulling you to text or check their profile right now?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: Type the unsent message here instead of sending it (stays 100% local, never sent):",
    "ctaBtn": "Activate My 5-Min No-Contact Shield",
    "resultBadge": "STEP 2 • YOUR DIGNITY & NO-CONTACT PROTECTION PROTOCOL",
    "noteTitle": "Safely Parked Unsent Thought (Never Sent)",
    "meterLabel": "No-Contact Shield Strength",
    "scriptTitle": "7 AM Reality Check (What You Will Thank Yourself For Tomorrow)",
    "stepsTitle": "3 Neuroscience-Backed Moves to Survive the Next 10 Minutes",
    "stickyTitle": "Heal the attachment withdrawal behind post-breakup urges",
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
    "title": "전 애인 새벽 1시 연락·인스타 염탐 충동 5분 차단 방패 | DopaBrain",
    "metaDesc": "이별 금단 파도가 치는 새벽에 카톡 전송·프로필 염탐을 막고 내일 오전 10시까지 자존감을 지킵니다.",
    "kicker": "이별 회복 · 전 애인 새벽 카톡·인스타 염탐 충동 5분 차단 방패",
    "heroTitle": "전 애인 새벽 1시 연락·인스타 염탐 충동 5분 차단 방패",
    "heroLead": "이별 금단 파도가 치는 새벽에 카톡 전송·프로필 염탐을 막고 내일 오전 10시까지 자존감을 지킵니다.",
    "chip1": "5가지 새벽 충동",
    "chip2": "내일 아침 나 시뮬레이션",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 전송·프로필 클릭 전 새벽 충동 신호 점검 (1 = 잔잔, 5 = 폭발 직전)",
    "step1Title": "지금 전 애인에게 연락하거나 SNS를 보고 싶게 만드는 가장 큰 자극은?",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
    "inputLabel": "선택: 보내지 않을 말을 여기에 대신 적어 마음을 비우세요 (100% 로컬, 절대 전송 안 됨):",
    "ctaBtn": "5분 노컨택트 방패 가동하기",
    "resultBadge": "2단계 • 내일 아침의 나를 지키는 노컨택트 보호 프로토콜",
    "noteTitle": "안전하게 비워 둔 미전송 메모",
    "meterLabel": "노컨택트 방어력 지수",
    "scriptTitle": "내일 아침 7시의 내가 오늘의 나에게 고마워할 1문장",
    "stepsTitle": "지금 10분 파도를 넘겨 후회를 막는 3단계 뇌과학 루틴",
    "stickyTitle": "이별 후 새벽 연락 충동 뒤에 숨은 애착 패턴을 살펴볼까요?",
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
    "title": "凌晨1点联系前任与偷看动态冲动拦截盾 | DopaBrain",
    "heroTitle": "凌晨1点联系前任与偷看动态冲动拦截盾",
    "heroLead": "忍住发消息和刷前任主页的戒断冲动，5分钟本地平复情绪守住体面。",
    "metaDesc": "忍住发消息和刷前任主页的戒断冲动，5分钟本地平复情绪守住体面。"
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
    "title": "深夜1時の元恋人への連絡・SNS監視ストッパー | DopaBrain",
    "heroTitle": "深夜1時の元恋人への連絡・SNS監視ストッパー",
    "heroLead": "別れ直後の連絡衝動とSNSチェックを5分で鎮め、翌朝の自分の誇りを守ります。",
    "metaDesc": "別れ直後の連絡衝動とSNSチェックを5分で鎮め、翌朝の自分の誇りを守ります。"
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
    "title": "Escudo 1 AM: Evita Escribir o Espiar a tu Ex | DopaBrain",
    "heroTitle": "Escudo 1 AM: Evita Escribir o Espiar a tu Ex",
    "heroLead": "Frena el impulso nocturno de romper el contacto cero en 5 minutos de forma 100 % privada.",
    "metaDesc": "Frena el impulso nocturno de romper el contacto cero en 5 minutos de forma 100 % privada."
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
    "title": "Escudo 1h da Manhã: Não Mandar Mensagem ao Ex | DopaBrain",
    "heroTitle": "Escudo 1h da Manhã: Não Mandar Mensagem ao Ex",
    "heroLead": "Interrompa o impulso noturno de stalkear ou chamar o ex em 5 minutos sem sair do navegador.",
    "metaDesc": "Interrompa o impulso noturno de stalkear ou chamar o ex em 5 minutos sem sair do navegador."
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
    "title": "1-Uhr-Nachts-Ex-Texting & Stalking-Schutzschild | DopaBrain",
    "heroTitle": "1-Uhr-Nachts-Ex-Texting & Stalking-Schutzschild",
    "heroLead": "Stoppe nächtliche Rückfall-Impulse beim Kontaktabbruch lokal in 5 Minuten ohne Reue am Morgen.",
    "metaDesc": "Stoppe nächtliche Rückfall-Impulse beim Kontaktabbruch lokal in 5 Minuten ohne Reue am Morgen."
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
    "title": "Bouclier 1h du Matin : Ne Pas Écrire ni Stalker son Ex | DopaBrain",
    "heroTitle": "Bouclier 1h du Matin : Ne Pas Écrire ni Stalker son Ex",
    "heroLead": "Coupez l’envie nocturne de briser le silence radio en 5 minutes, 100 % en local.",
    "metaDesc": "Coupez l’envie nocturne de briser le silence radio en 5 minutes, 100 % en local."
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
    "title": "Щит в час ночи: не писать бывшим и не проверять соцсети | DopaBrain",
    "heroTitle": "Щит в час ночи: не писать бывшим и не проверять соцсети",
    "heroLead": "Остановите ночной порыв сорвать тишину за 5 минут и сохраните спокойствие к утру.",
    "metaDesc": "Остановите ночной порыв сорвать тишину за 5 минут и сохраните спокойствие к утру."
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
    "title": "रात 1 बजे एक्स को मैसेज/स्टॉक करने से रोकने का शील्ड | DopaBrain",
    "heroTitle": "रात 1 बजे एक्स को मैसेज/स्टॉक करने से रोकने का शील्ड",
    "heroLead": "ब्रेकअप के बाद रात की तलब को 5 मिनट में शांत करें और सुबह का सुकून बचाएं।",
    "metaDesc": "ब्रेकअप के बाद रात की तलब को 5 मिनट में शांत करें और सुबह का सुकून बचाएं।"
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
    "title": "Perisai Jam 1 Pagi: Tahan Chat & Stalking Mantan | DopaBrain",
    "heroTitle": "Perisai Jam 1 Pagi: Tahan Chat & Stalking Mantan",
    "heroLead": "Redam dorongan larut malam melanggar no-contact dalam 5 menit secara 100% privat.",
    "metaDesc": "Redam dorongan larut malam melanggar no-contact dalam 5 menit secara 100% privat."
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
    "title": "Gece 1 Eski Sevgiliye Yazma ve Stalk Kalkanı | DopaBrain",
    "heroTitle": "Gece 1 Eski Sevgiliye Yazma ve Stalk Kalkanı",
    "heroLead": "Gece yarısı iletişimsizliği bozma dürtüsünü 5 dakikada yerel olarak durdurun.",
    "metaDesc": "Gece yarısı iletişimsizliği bozma dürtüsünü 5 dakikada yerel olarak durdurun."
  }
};
  var AXES = [
    {
      "id": "euphoric_recall",
      "en": "Euphoric Recall — Remembering only the highlight reel while forgetting why it ended",
      "ko": "미화된 기억(유포릭 리콜) — 힘들었던 이유는 잊고 좋았던 장면만 영화처럼 떠오름",
      "zh": "滤镜式美化回忆 — 脑中只回放甜蜜高光，忘了当初为何痛苦分开",
      "ja": "美化された記憶 — 辛かった理由を忘れ、良かった場面だけ映画のように浮かぶ",
      "es": "Recuerdo eufórico — Recordar solo los mejores momentos olvidando por qué terminó",
      "pt": "Lembrança eufórica — Recordar só os melhores momentos e esquecer por que terminou",
      "de": "Euphoric Recall — Nur die Highlights erinnern und vergessen, warum es endete",
      "fr": "Mémoire idéalisée — Ne revoir que les beaux moments en oubliant pourquoi c’est fini"
    },
    {
      "id": "story_check_itch",
      "en": "Profile / Story Checking Itch — Thinking \"just one quick peek won’t hurt\"",
      "ko": "염탐 합리화 — \"딱 한 번만 프로필·스토리 보고 바로 닫으면 괜찮겠지\"라는 유혹",
      "zh": "偷看动态侥幸心理 — 想着“只瞄一眼头像/动态就退出不会有事”",
      "ja": "SNS監視の言い訳 — 「一瞬ストーリーを見るだけなら平気」と誘惑される",
      "es": "Urgencia de mirar historias/perfil — Pensar \"un vistazo rápido no hace daño\"",
      "pt": "Vontade de espiar stories/perfil — Pensar \"só uma olhadinha rápida não faz mal\"",
      "de": "Profil-Check-Jucken — Denken „ein kurzer Blick schadet schon nicht“",
      "fr": "Envie de stalker — Se dire « juste un coup d’œil à sa story ne fera rien »"
    },
    {
      "id": "night_loneliness",
      "en": "Late-Night Cortisol & Loneliness — Quiet midnight hours magnifying emotional withdrawal",
      "ko": "심야 외로움 증폭 — 조용한 새벽 시간대에 이별 금단 증상이 3배 강해짐",
      "zh": "深夜孤独感放大 — 凌晨寂静让失恋戒断痛感瞬间放大三倍",
      "ja": "深夜の孤独増幅 — 静かな真夜中に離脱感と寂しさが何倍にも膨らむ",
      "es": "Cortisol y soledad nocturna — La quietud de la medianoche amplificando la abstinencia emocional",
      "pt": "Cortisol e solidão noturna — O silêncio da madrugada ampliando a abstinência emocional",
      "de": "Nacht-Einsamkeit — Stille nach Mitternacht verstärkt den Trennungsschmerz",
      "fr": "Solitude nocturne — Le calme de 1h du matin amplifie le manque par trois"
    },
    {
      "id": "closure_fantasy",
      "en": "Closure Fantasy — Believing one more conversation will suddenly erase the pain",
      "ko": "마무리 환상 — 딱 한 번만 더 대화하면 억울함과 아픔이 깔끔히 사라질 것 같음",
      "zh": "体面告别幻想 — 总觉得再深聊一次就能彻底释怀不再难过",
      "ja": "綺麗な区切り幻想 — あと1回話せばスッキリ終われる気がしてしまう",
      "es": "Fantasía de cierre — Creer que una charla más borrará el dolor de golpe",
      "pt": "Fantasia de encerramento — Acreditar que mais uma conversa vai apagar a dor de repente",
      "de": "Abschluss-Fantasie — Glauben, ein letztes Gespräch lösche sofort den Schmerz",
      "fr": "Fantasme de clôture — Croire qu’un dernier message effacera soudain la douleur"
    },
    {
      "id": "music_alcohol_cue",
      "en": "Emotional Trigger Cue — Sad songs, old photos, or a drink lowering your guard",
      "ko": "감정 트리거 — 슬픈 노래·옛 사진·음주가 경계심을 순식간에 무너뜨림",
      "zh": "情绪诱因叠加 — 伤感音乐、旧照片或微醺瞬间击穿理性防线",
      "ja": "感情トリガー — 切ない曲・昔の写真・お酒が冷静な境界を一瞬で崩す",
      "es": "Detonante emocional — Canciones tristes, fotos antiguas o una copa bajando tus defensas",
      "pt": "Gatilho emocional — Músicas tristes, fotos antigas ou bebida baixando sua guarda",
      "de": "Trigger-Reize — Traurige Musik, alte Fotos oder Alkohol senken die Hemmschwelle",
      "fr": "Déclencheurs — Chansons tristes, vieilles photos ou alcool qui baissent votre garde"
    }
  ];
  var TIERS = {
    "low": {
      "enT": "Acute Withdrawal Spike — Do NOT Send Tonight; Park Until 10 AM Tomorrow",
      "enD": "Neuroscientist Helen Fisher’s fMRI studies show romantic rejection activates the exact same dopamine withdrawal regions as physical craving. Delaying until 10 AM tomorrow lets prefrontal clarity return.",
      "enS": "\"I am not contacting them at 1 AM to soothe withdrawal pain. If I still truly want to say this at 10 AM in daylight after breakfast, I will re-evaluate then.\"",
      "enL": [
        "Move your phone across the room or turn on Airplane Mode right now.",
        "Write down 3 concrete reasons the relationship hurt or didn’t work—counter euphoric recall.",
        "Drink warm water or splash cool water on your face to reset your vagus nerve in 60 seconds."
      ],
      "koT": "급성 이별 금단 파도 — 오늘 밤 절대 보내지 말고 내일 오전 10시로 유예하세요",
      "koD": "헬렌 피셔 박사의 뇌 fMRI 연구에 따르면 이별 직후의 갈망은 실제 중독 금단과 동일한 뇌 보상 회로를 자극합니다. 지금 당장 참는 게 아니라 \"내일 오전 10시에 다시 판단하기\"로 미루기만 해도 후회의 95%가 사라집니다.",
      "koS": "\"새벽의 금단 통증을 달래려고 연락하지 않는다. 내일 아침 10시 밝은 낮에 밥 먹고도 정말 보내야겠다면 그때 다시 판단하겠다.\"",
      "koL": [
        "지금 당장 비행기 모드를 켜거나 스마트폰을 침대 밖으로 치우세요.",
        "미화된 기억을 깨기 위해 관계가 힘들었던 현실적 이유 3가지를 메모장에 적으세요.",
        "찬물 세수나 따뜻한 물 한 잔으로 60초 만에 교감신경 흥분을 낮추세요."
      ],
      "zhT": "急性戒断波峰 — 今晚绝不发送，把决定延后到明早 10 点阳光下",
      "zhD": "海伦·费舍尔 fMRI 脑科学研究表明，失恋渴求激活与成瘾戒断相同的多巴胺回路。只要推迟到明早 10 点再决定，95% 的深夜后悔都会自动消失。",
      "zhS": "“我不在凌晨 1 点为了止痛而联系对方。如果明早 10 点吃过早饭、晒着太阳我依然想发，到时再重新判断。”",
      "zhL": [
        "现在立刻开启飞行模式，或把手机放到床尾手臂够不到的地方。",
        "写下 3 条当初关系真实让你痛苦或行不通的事实，打破回忆滤镜。",
        "用冷水洗脸或喝温水，60 秒平复交感神经躁动。"
      ],
      "jaT": "急性の離脱波 — 今夜は絶対に送らず、翌朝10時の明るい時間帯へ延期してください",
      "jaD": "ヘレン・フィッシャー博士のfMRI研究では、失恋直後の渇望は依存離脱と同じ脳領域を刺激します。翌朝10時まで待つだけで後悔の95%は消えます。",
      "jaS": "「深夜1時の寂しさを紛らわすために連絡しない。明朝10時に朝食を食べてからでも本気で送りたいなら、その時判断する。」",
      "jaL": [
        "今すぐ機内モードにするか、スマホをベッドから離れた場所へ置きましょう。",
        "美化記憶を覚ますため、関係が苦しかった現実的理由を3つ書き出します。",
        "冷たい水で顔を洗うか温かい飲み物で60秒自律神経を落ち着かせましょう。"
      ],
      "esT": "Pico agudo de abstinencia — NO escribas esta noche; espera hasta las 10 AM",
      "esD": "Estudios de fMRI de Helen Fisher muestran que el rechazo activa las mismas áreas dopaminérgicas de abstinencia física. Posponer hasta las 10 AM devuelve claridad prefrontal.",
      "esS": "\"No voy a escribirle a la 1 AM para calmar la abstinencia. Si mañana a las 10 AM, con luz del día y tras desayunar, aún quiero decirlo, lo reevaluaré entonces.\"",
      "esL": [
        "Deja el teléfono al otro lado de la habitación o activa el Modo Avión ahora mismo.",
        "Anota 3 razones concretas por las que la relación dolió o no funcionó para frenar el recuerdo eufórico.",
        "Toma agua tibia o salpica agua fresca en tu rostro para reiniciar el nervio vago en 60 segundos."
      ],
      "ptT": "Pico agudo de abstinência — NÃO mande nada hoje; adie até as 10h de amanhã",
      "ptD": "Estudos de fMRI da neurocientista Helen Fisher mostram que a rejeição ativa as mesmas áreas de abstinência física. Adiar até as 10h devolve a clareza pré-frontal.",
      "ptS": "\"Não vou mandar mensagem à 1h da manhã para aliviar abstinência. Se amanhã às 10h, à luz do dia e após o café, eu ainda quiser dizer isso, reavalio lá.\"",
      "ptL": [
        "Coloque o celular do outro lado do quarto ou ative o Modo Avião agora mesmo.",
        "Escreva 3 razões concretas pelas quais a relação doeu ou não deu certo.",
        "Beba água morna ou lave o rosto com água fria para acalmar o nervo vago em 60 segundos."
      ],
      "deT": "Akute Entzugswelle — Heute Nacht NICHT schreiben; auf 10 Uhr morgen vertagen",
      "deD": "Helen Fishers fMRI-Studien zeigen: Liebeskummer aktiviert dieselben Dopamin-Entzugsregionen wie Suchtverlangen. Bis 10 Uhr warten verhindert 95 % aller Reue-Nachrichten.",
      "deS": "„Ich schreibe um 1 Uhr nachts nicht gegen Entzugsschmerz. Wenn ich es morgen um 10 Uhr bei Tageslicht wirklich noch will, entscheide ich dann.“",
      "deL": [
        "Aktiviere sofort den Flugmodus oder lege das Handy ans andere Ende des Raums.",
        "Notiere 3 reale Gründe, warum die Beziehung wehtat – gegen Euphoric Recall.",
        "Kaltes Wasser ins Gesicht oder warmes Wasser trinken beruhigt den Vagusnerv in 60s."
      ],
      "frT": "Pic de manque aigu — N’envoyez RIEN cette nuit ; reportez à 10h demain",
      "frD": "Les études IRMf d’Helen Fisher montrent que le manque amoureux active les mêmes circuits que le sevrage. Reporter à 10h évite 95 % des regrets.",
      "frS": "« Je n’écris pas à 1h du matin pour calmer un manque. Si je veux encore envoyer ce message demain à 10h au grand jour, j’aviserai alors. »",
      "frL": [
        "Passez en mode avion ou posez le téléphone loin du lit dès maintenant.",
        "Écrivez 3 raisons concrètes pour lesquelles la relation faisait mal.",
        "Passez de l’eau fraîche sur le visage pour calmer le système nerveux en 60s."
      ]
    },
    "mid": {
      "enT": "Manageable Pull — Mute Remaining Digital Triggers & Protect Sleep",
      "enD": "Every profile check restarts the withdrawal clock by 48 hours. Removing visual triggers speeds healing dramatically.",
      "enS": "\"Every night I don’t check their page is 24 hours closer to genuine peace.\"",
      "enL": [
        "Archive old chat threads and hide photo memories for 30 days.",
        "Text a trusted friend instead whenever the urge spikes.",
        "Play calming rain/white noise and let tonight pass."
      ],
      "koT": "관리 가능한 그리움 — 남은 디지털 트리거를 뮤트하고 수면부터 지키세요",
      "koD": "프로필을 한 번 볼 때마다 뇌의 회복 시계가 48시간 뒤로 되감깁니다. 시각적 트리거를 숨기면 회복 속도가 눈에 띄게 빨라집니다.",
      "koS": "\"오늘 밤 염탐하지 않고 잠든 하루가 진짜 평온으로 가는 가장 빠른 지름길이다.\"",
      "koL": [
        "예전 대화창과 사진첩 알림을 30일간 보이지 않게 보관함으로 옮기세요.",
        "연락 충동이 올라올 땐 전 애인 대신 편한 친구에게 아무 말이나 보내세요.",
        "편안한 빗소리·백색소음을 틀고 오늘 밤을 조용히 넘기세요."
      ],
      "zhT": "可控思念期 — 清理剩余数字诱因，优先保护今晚睡眠",
      "zhD": "每偷看一次对方主页都会把情绪戒断时钟倒拨 48 小时，减少视觉触发能成倍加速痊愈。",
      "zhS": "“每一个忍住不偷看的夜晚，都在让我离真正的平静更近 24 小时。”",
      "zhL": [
        "把旧聊天记录归档，暂时隐藏相册回忆提醒 30 天。",
        "想倾诉时发消息给靠谱好友，而不是发给前任。",
        "打开舒缓雨声或白噪音，温和度过今晚。"
      ],
      "jaT": "管理できる揺らぎ — 視覚トリガーをミュートし睡眠を守りましょう",
      "jaD": "プロフィールを1度見るたびに回復の時計が48時間戻ります。視覚的刺激を減らすほど回復は早まります。",
      "jaS": "「見ずに眠れた一晩ごとに、本当の平穏へ24時間近づいている。」",
      "jaL": [
        "過去のトーク履歴をアーカイブし、写真メモリ通知を30日オフにします。",
        "連絡したくなったら元恋人ではなく信頼できる友人にメッセージしましょう。",
        "雨音やホワイトノイズを流して静かに今夜を越えましょう。"
      ],
      "esT": "Atracción manejable — Silencia detonantes digitales y protege tu descanso",
      "esD": "Cada visita al perfil reinicia el reloj de abstinencia 48 horas. Quitar detonantes visuales acelera mucho la sanación.",
      "esS": "\"Cada noche que no reviso su perfil estoy 24 horas más cerca de una paz real.\"",
      "esL": [
        "Archiva chats antiguos y oculta recuerdos de fotos durante 30 días.",
        "Escribe a una amistad de confianza cada vez que suba el impulso.",
        "Pon sonido de lluvia o ruido blanco y deja pasar esta noche."
      ],
      "ptT": "Impulso gerenciável — Silencie gatilhos digitais restantes e proteja seu sono",
      "ptD": "Cada olhada no perfil reinicia o relógio da abstinência em 48 horas. Remover gatilhos visuais acelera muito a cura.",
      "ptS": "\"Cada noite sem checar o perfil é 24 horas mais perto da paz genuína.\"",
      "ptL": [
        "Arquive conversas antigas e oculte lembranças de fotos por 30 dias.",
        "Chame uma amizade de confiança sempre que a vontade bater.",
        "Coloque som de chuva ou ruído branco e deixe a noite passar."
      ],
      "deT": "Steuerbares Ziehen — Digitale Trigger stummschalten & Schlaf schützen",
      "deD": "Jeder Profil-Check setzt die Heilungsuhr um 48 Stunden zurück. Weniger visuelle Reize beschleunigen die Erholung massiv.",
      "deS": "„Jede Nacht ohne Profil-Check bringt mich 24 Stunden näher an echten Frieden.“",
      "deL": [
        "Archiviere alte Chats und blende Foto-Erinnerungen für 30 Tage aus.",
        "Schreibe stattdessen einem guten Freund, wenn die Welle kommt.",
        "Starte beruhigenden Regen oder White Noise zum Einschlafen."
      ],
      "frT": "Élan gérable — Coupez les derniers déclencheurs et protégez votre sommeil",
      "frD": "Chaque visite sur son profil recule la guérison de 48 heures. Supprimer les indices visuels accélère le calme.",
      "frS": "« Chaque nuit sans consulter son profil me rapproche de 24h de ma paix. »",
      "frL": [
        "Archivez les anciens fils et masquez les souvenirs photo pendant 30 jours.",
        "Écrivez plutôt à un ami de confiance si la vague monte.",
        "Lancez un bruit blanc ou de pluie pour laisser passer la nuit."
      ]
    },
    "high": {
      "enT": "Strong Healing Boundary — Reclaiming Your Peace & Self-Respect",
      "enD": "Your nervous system is detaching cleanly. Keep investing that energy back into your 2027 life.",
      "enS": "\"Closure comes from choosing myself every morning, not from one more text.\"",
      "enL": [
        "Celebrate your unbroken no-contact days.",
        "Redirect evening energy into one hobby or workout.",
        "Be gentle when anniversary waves pass through."
      ],
      "koT": "단단해진 회복 경계 — 나만의 평온과 자존감을 되찾고 있습니다",
      "koD": "신경계가 건강하게 분리되고 있습니다. 아낀 에너지를 온전히 나의 2027년에 투자하세요.",
      "koS": "\"진짜 마무리는 상대의 답장이 아니라 매일 아침 나를 선택하는 태도에서 온다.\"",
      "koL": [
        "노컨택트를 지켜낸 날짜 자체를 스스로 칭찬해 주세요.",
        "남는 저녁 에너지를 운동·취미·독서 중 1곳에 쏟으세요.",
        "가끔 파도처럼 그리움이 스쳐도 자연스러운 과정으로 흘려보내세요."
      ],
      "zhT": "稳固断联边界 — 正在赢回平静与自我尊重",
      "zhD": "你的神经系统正健康抽离，把省下的心力全部投资回自己的生活吧。",
      "zhS": "“真正的释怀来自每天早晨选择自己，而不是再发一条消息。”",
      "zhL": [
        "肯定自己已经坚持下来的每一天断联。",
        "把晚间精力投入运动、阅读或真正喜欢的爱好。",
        "偶尔涌起回忆波浪时温柔接纳，让它自然流走。"
      ],
      "jaT": "強い回復境界 — 自分の平穏と自尊心を取り戻せています",
      "jaD": "神経系が健全に切り離されつつあります。空いたエネルギーを自分のこれからへ注ぎましょう。",
      "jaS": "「本当の区切りはもう1通の返信ではなく、毎朝自分を選ぶ姿勢から生まれる。」",
      "jaL": [
        "ノーコンタクトを守り抜いた日数を素直に褒めてください。",
        "夜のエネルギーを運動や趣味に1つ投資しましょう。",
        "たまに波が来ても自然な回復過程として穏やかに見送りましょう。"
      ],
      "esT": "Límite firme de sanación — Recuperando tu paz y autorrespeto",
      "esD": "Tu sistema nervioso se está desenganchando con limpieza. Sigue invirtiendo esa energía en tu vida de 2027.",
      "esS": "\"El cierre nace de elegirme cada mañana, no de enviar otro mensaje.\"",
      "esL": [
        "Celebra tus días seguidos de contacto cero.",
        "Redirige la energía nocturna a un pasatiempo o entrenamiento.",
        "Sé amable contigo cuando pasen olas por fechas especiales."
      ],
      "ptT": "Limite firme de cura — Recuperando sua paz e autorrespeito",
      "ptD": "Seu sistema nervoso está se desvinculando com clareza. Continue investindo essa energia na sua vida de 2027.",
      "ptS": "\"O encerramento vem de me escolher toda manhã, não de mais uma mensagem.\"",
      "ptL": [
        "Comemore seus dias seguidos de contato zero.",
        "Direcione a energia da noite para um hobby ou treino.",
        "Tenha gentileza consigo quando baterem saudades em datas marcantes."
      ],
      "deT": "Starke Heilungsgrenze — Du holst dir Ruhe & Selbstrespekt zurück",
      "deD": "Dein Nervensystem löst sich sauber. Investiere die gewonnene Energie voll in dein eigenes Jahr.",
      "deS": "„Abschluss entsteht dadurch, mich jeden Morgen selbst zu wählen – nicht durch noch eine Nachricht.“",
      "deL": [
        "Feiere deine bisherigen No-Contact-Tage bewusst.",
        "Stecke freie Abendenergie in Sport oder ein echtes Hobby.",
        "Bleibe freundlich zu dir, wenn Erinnerungen kurz vorbeiziehen."
      ],
      "frT": "Frontière de guérison solide — Vous reprenez votre paix",
      "frD": "Votre système nerveux se détache sainement. Réinvestissez cette énergie dans votre vie.",
      "frS": "« La vraie clôture vient du fait de me choisir chaque matin, pas d’un message de plus. »",
      "frL": [
        "Célébrez chaque jour de silence radio tenu.",
        "Investissez vos soirées dans un sport ou un projet qui vous nourrit.",
        "Accueillez les vagues passagères avec douceur."
      ]
    }
  };
  var STORAGE_KEY = "dopabrain_ex_1am_shield_v1";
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
      window.gtag('event', "ex_1am_shield_complete", { tool_slug: "ex-partner-1am-texting-orbiting-shield", result_band: band, locale: state.lang });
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
      var shareUrl = "https://dopabrain.com/portal/tools/ex-partner-1am-texting-orbiting-shield.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute(); var lk = locKey();
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "ex-partner-1am-texting-orbiting-shield", filename: "dopabrain-ex-partner-1am-texting-orbiting-shield-card.png",
        badge: "BREAKUP RECOVERY • 1 AM EX-TEXTING & ORBITING SHIELD", headline: res.tier[lk + 'T'] || res.tier.enT,
        subtitle: t('meterLabel') + ': ' + res.pct + '%',
        metrics: [{ label: 'Index', value: res.pct + '%' }, { label: 'Mode', value: res.band.toUpperCase() }],
        quote: res.tier[lk + 'S'] || res.tier.enS, accent: "#a855f7", accent2: "#ec4899"
      });
      showToast(t('savedCard'));
    });
    window.i18n = { getLanguage: function () { return state.lang; }, setLanguage: function (l) { if (SUPPORTED.indexOf(l) !== -1) { state.lang = l; applyI18n(); } }, t: t };
    applyI18n();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();