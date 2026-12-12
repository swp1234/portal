/* Popcorn Brain & Short-Form 2027 Dopamine Reset
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "Popcorn Brain & Short-Form 2027 Dopamine Reset | DopaBrain",
    "metaDesc": "Struggling to read 3 pages or watch a movie without grabbing your phone? Measure short-form attention fragmentation and build a 7-day 2027 analog focus reset locally.",
    "kicker": "2026–2027 DIGITAL WELLBEING • POPCORN BRAIN DOPAMINE RESET",
    "heroTitle": "Popcorn Brain & Short-Form 2027 Dopamine Reset",
    "heroLead": "Struggling to read 3 pages or watch a movie without grabbing your phone? Measure short-form attention fragmentation and build a 7-day 2027 analog focus reset locally.",
    "chip1": "5 Fragmentation Loops",
    "chip2": "7-Day Analog Reset",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • RATE YOUR SHORT-FORM ATTENTION FRAGMENTATION (1 = CALM, 5 = POPPING)",
    "step1Title": "How strongly do rapid feeds pull your attention right now?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: One analog low-stimulus habit I will swap in for 20 min daily in 2027 (100% local):",
    "ctaBtn": "Build My 2027 Popcorn-Brain Reset",
    "resultBadge": "STEP 2 • YOUR 2027 ANALOG ATTENTION RECOVERY PROTOCOL",
    "noteTitle": "My Daily Analog Swap",
    "meterLabel": "Sustained Focus Baseline",
    "scriptTitle": "2027 Friction Rule (Beat Algorithms With Environment, Not Willpower)",
    "stepsTitle": "3 Moves to Rebuild Deep Reading & Calm Attention in 2027",
    "stickyTitle": "Curious what drives your brain’s reward & attention loops?",
    "stickySub": "Take the free Dopamine Type Test",
    "stickyBtn": "Dopamine Type →",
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
    "title": "팝콘 브레인 & 2027 숏폼 도파민 리셋 | DopaBrain",
    "metaDesc": "숏폼 자극으로 흩어진 주의력을 점검하고 타임락·아날로그 7일 집중 회복 프로토콜을 만듭니다.",
    "kicker": "2026–2027 디지털 웰빙 · 팝콘 브레인 & 숏폼 도파민 리셋",
    "heroTitle": "팝콘 브레인 & 2027 숏폼 도파민 리셋",
    "heroLead": "숏폼 자극으로 흩어진 주의력을 점검하고 타임락·아날로그 7일 집중 회복 프로토콜을 만듭니다.",
    "chip1": "5가지 주의력 분산",
    "chip2": "7일 아날로그 회복",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 숏폼·알고리즘 주의력 분산(팝콘 브레인) 점검 (1 = 차분함, 5 = 매우 산만)",
    "step1Title": "릴스·숏츠·알림 같은 고속 자극이 지금 뇌를 얼마나 흔들고 있나요?",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
    "inputLabel": "선택: 2027년 매일 20분 숏폼 대신 넣을 아날로그 무자극 활동 1가지 (100% 로컬):",
    "ctaBtn": "내 2027 팝콘 브레인 리셋 플랜 보기",
    "resultBadge": "2단계 • 2027 아날로그 집중력 회복 프로토콜",
    "noteTitle": "매일 20분 아날로그 대체 루틴",
    "meterLabel": "깊은 집중 지속력 지수",
    "scriptTitle": "의지력이 아닌 환경 마찰로 알고리즘을 이기는 1문장 규칙",
    "stepsTitle": "2027년 흩어진 주의력을 되찾는 3단계 아날로그 프로토콜",
    "stickyTitle": "내 뇌의 보상 회로와 도파민 성향을 더 자세히 알아볼까요?",
    "stickySub": "무료 도파민 유형 테스트 바로가기",
    "stickyBtn": "도파민 유형 →",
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
    "title": "爆米花大脑与2027短视频多巴胺重启 | DopaBrain",
    "heroTitle": "爆米花大脑与2027短视频多巴胺重启",
    "heroLead": "评估短视频导致的注意力碎片化，本地生成7天模拟专注恢复方案。",
    "metaDesc": "评估短视频导致的注意力碎片化，本地生成7天模拟专注恢复方案。"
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
    "title": "ポップコーン脳＆2027ショート動画ドーパミンリセット | DopaBrain",
    "heroTitle": "ポップコーン脳＆2027ショート動画ドーパミンリセット",
    "heroLead": "ショート動画による注意散漫を点検し、7日間のアナログ集中回復プランを作成します。",
    "metaDesc": "ショート動画による注意散漫を点検し、7日間のアナログ集中回復プランを作成します。"
  },
  "es": {
    "title": "Reset de 7 Días para Cerebro Palomita (Popcorn Brain) | DopaBrain",
    "metaDesc": "¿Tu mente brinca cada 8 segundos tras tantos reels y clips breves? Evalúa 5 señales de Popcorn Brain localmente y completa un reset analógico gradual de 7 días.",
    "kicker": "NEUROCALMA • RECUPERAR ATENCIÓN SOSTENIDA EN 7 DÍAS",
    "heroTitle": "Reset de 7 Días para Cerebro Palomita",
    "heroLead": "¿Lecturas largas o charlas pausadas ahora se sienten insoportablemente lentas? Diagnostica 5 síntomas de hiperestimulación rápida y sigue un reset analógico de 7 días.",
    "chip1": "Plan de 7 días",
    "chip2": "Calma cognitiva",
    "chip3": "100% Privado (local)",
    "step1Badge": "PASO 1 • MIDE TU FRAGMENTACIÓN ATENCIONAL (1 = RARA, 5 = CONSTANTE)",
    "step1Title": "¿Qué señales de \"cerebro acelerado por clips breves\" notas hoy?",
    "step1Sub": "Todas tus respuestas quedan 100% privadas en tu navegador.",
    "inputLabel": "Opcional: 1 actividad lenta que deseas volver a disfrutar esta semana (libro, cine largo, paseo — 100% local):",
    "ctaBtn": "Generar mi reset analógico de 7 días",
    "resultBadge": "PASO 2 • TU PROTOCOLO DE DESACELERACIÓN DE 7 DÍAS",
    "noteTitle": "Ritual lento que quiero recuperar",
    "meterLabel": "Resistencia atencional actual",
    "scriptTitle": "Compromiso diario simple para bajar velocidad sin sufrimiento",
    "stepsTitle": "3 pasos graduales para reeducar la paciencia mental",
    "stickyTitle": "¿Necesitas barreras físicas en el móvil para sostener el reset?",
    "stickySub": "Instala fricción en 3 capas contra el scroll infinito",
    "stickyBtn": "Fricción móvil →",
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
    "savedCard": "¡Tarjeta PNG 1080×1920 guardada!"
  },
  "pt": {
    "title": "Reset de 7 Dias para Cérebro Pipoca (Popcorn Brain) | DopaBrain",
    "metaDesc": "Sua cabeça pula a cada 8 segundos depois de tantos vídeos curtos? Mapeie 5 sinais de Popcorn Brain no navegador e faça um desaceleramento analógico de 7 dias.",
    "kicker": "RECUPERAÇÃO ATENCIONAL • RESET DE 7 DIAS",
    "heroTitle": "Reset de 7 Dias contra o Cérebro Pipoca",
    "heroLead": "Textos longos ou filmes sem corte parecem lentos demais? Audite 5 sinais de fragmentação mental localmente e recupere o prazer pelo ritmo calmo em 7 dias.",
    "chip1": "Plano de 7 dias",
    "chip2": "Foco sustentado",
    "chip3": "100% Privado (local)",
    "step1Badge": "PASSO 1 • MEÇA SUA FRAGMENTAÇÃO ATENCIONAL (1 = LEVE, 5 = INTENSA)",
    "step1Title": "Quais sinais de mente acelerada por vídeos curtos você sente hoje?",
    "step1Sub": "Seus dados ficam 100% locais no navegador — nada sai daqui.",
    "inputLabel": "Opcional: 1 atividade lenta que quer voltar a curtir esta semana (livro, filme inteiro — 100% local):",
    "ctaBtn": "Montar meu reset analógico de 7 dias",
    "resultBadge": "PASSO 2 • SEU PROTOCOLO GRADUAL DE 7 DIAS",
    "noteTitle": "Atividade calma para resgatar",
    "meterLabel": "Fôlego atencional atual",
    "scriptTitle": "Combinado prático diário para desacelerar sem sofrimento",
    "stepsTitle": "3 passos graduais que devolvem paciência ao cérebro",
    "stickyTitle": "Precisa travar o polegar com barreiras físicas no aparelho?",
    "stickySub": "Monte um escudo de 3 camadas contra rolagem infinita",
    "stickyBtn": "Atrito no celular →",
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
    "savedCard": "Card PNG 1080×1920 salvo!"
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
    "title": "Popcorn-Brain & Kurzvideo-Dopamin-Reset 2027 | DopaBrain",
    "heroTitle": "Popcorn-Brain & Kurzvideo-Dopamin-Reset 2027",
    "heroLead": "Prüfe deine Kurzvideo-Zerstreuung und erstelle lokal einen 7-Tage-Analog-Fokusplan.",
    "metaDesc": "Prüfe deine Kurzvideo-Zerstreuung und erstelle lokal einen 7-Tage-Analog-Fokusplan."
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
    "title": "Cerveau Pop-Corn & Reset Dopamine 2027 | DopaBrain",
    "heroTitle": "Cerveau Pop-Corn & Reset Dopamine 2027",
    "heroLead": "Mesurez la fragmentation liée aux vidéos courtes et créez un protocole analogique de 7 jours.",
    "metaDesc": "Mesurez la fragmentation liée aux vidéos courtes et créez un protocole analogique de 7 jours."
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
    "title": "«Попкорн-мозг» и дофаминовый ресет 2027 | DopaBrain",
    "heroTitle": "«Попкорн-мозг» и дофаминовый ресет 2027",
    "heroLead": "Оцените клиповую фрагментацию внимания и соберите 7-дневный аналоговый план фокуса.",
    "metaDesc": "Оцените клиповую фрагментацию внимания и соберите 7-дневный аналоговый план фокуса."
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
    "title": "पॉपकॉर्न ब्रेन और 2027 डोपामिन रीसेट | DopaBrain",
    "heroTitle": "पॉपकॉर्न ब्रेन और 2027 डोपामिन रीसेट",
    "heroLead": "शॉर्ट-वीडियो ध्यान भटकाव जांचें और 7-दिन का शांत एनालॉग फोकस प्लान बनाएं।",
    "metaDesc": "शॉर्ट-वीडियो ध्यान भटकाव जांचें और 7-दिन का शांत एनालॉग फोकस प्लान बनाएं।"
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
    "title": "Popcorn Brain & Reset Dopamin Video Pendek 2027 | DopaBrain",
    "heroTitle": "Popcorn Brain & Reset Dopamin Video Pendek 2027",
    "heroLead": "Ukur distraksi video pendek dan susun protokol fokus analog 7 hari secara lokal.",
    "metaDesc": "Ukur distraksi video pendek dan susun protokol fokus analog 7 hari secara lokal."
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
    "title": "Patlamış Mısır Beyni ve 2027 Dopamin Sıfırlama | DopaBrain",
    "heroTitle": "Patlamış Mısır Beyni ve 2027 Dopamin Sıfırlama",
    "heroLead": "Kısa video kaynaklı dikkat dağınıklığını ölçün ve 7 günlük analog odak planı oluşturun.",
    "metaDesc": "Kısa video kaynaklı dikkat dağınıklığını ölçün ve 7 günlük analog odak planı oluşturun."
  }
};

  var AXES = [
  {
    "id": "shortform_reflex",
    "en": "Micro-Boredom Reflex — Reaching for Reels/Shorts/TikTok within 5 seconds of waiting",
    "ko": "5초 지루함 반사 — 엘리베이터·신호등·로딩 5초만 비어도 무의식적으로 숏폼을 켬",
    "zh": "10 秒无聊即摸手机 — 等电梯或加载 3 秒就反射性刷短视频",
    "ja": "10秒の退屈でスマホ反射 — エレベーターや待ち時間で即ショート動画を開く",
    "de": "10-Sekunden-Reflex — Schon bei kurzer Wartezeit automatisch Kurzvideos öffnen",
    "fr": "Réflexe des 10 secondes — Sortir le téléphone dès la moindre attente",
    "es": "Impaciencia con velocidad normal — Acelerar audios a 2x y saltar intros largas",
    "pt": "Impaciência com ritmo normal — Ver tudo em 2x e pular cenas tranquilas"
  },
  {
    "id": "dual_screening",
    "en": "Second-Screen Compulsion — Unable to watch a show or eat a meal without scrolling simultaneously",
    "ko": "투스크린 습관 — 영상 시청이나 식사 중에도 손에서 스마트폰을 놓지 못함",
    "zh": "双屏分心成瘾 — 看剧、吃饭或开会时必须同时刷另一块屏幕",
    "ja": "ながら二重画面 — 動画や食事中も必ず別画面のスマホを触ってしまう",
    "de": "Dual-Screening — Beim Film oder Essen zwingend nebenbei am Handy sein",
    "fr": "Double écran constant — Impossible de manger ou regarder un film sans scroller",
    "es": "Salto entre pestañas — Abrir 3 apps a la vez mientras cargas una página 3 segundos",
    "pt": "Troca frenética de abas — Abrir outro app se uma tela demorar 3 segundos"
  },
  {
    "id": "reading_drop",
    "en": "Long-Form Impatience — Skimming articles or abandoning books after 2 paragraphs",
    "ko": "긴 글 인내심 저하 — 책이나 긴 글을 두 문단만 읽어도 답답해서 훑고 넘김",
    "zh": "长文阅读耐力下降 — 看超过 3 段长文或纸质书就坐立不安",
    "ja": "長文読解の耐性低下 — 3段落以上の文章や本を落ち着いて読めない",
    "de": "Lesedauer geschrumpft — Nach 3 Absätzen oder Buchseiten sofort unruhig",
    "fr": "Endurance de lecture en baisse — Impatient après 3 paragraphes ou pages",
    "es": "Microaburrimiento en pausas — Incapacidad de esperar fila o café sin pantalla",
    "pt": "Tédio imediato em filas — Não conseguir esperar café ou elevador sem tela"
  },
  {
    "id": "phantom_buzz",
    "en": "Notification Vigilance — Checking apps repeatedly even when no alert sounded",
    "ko": "알림 과각성 — 진동이 울리지 않았는데도 습관적으로 잠금을 풀어 확인함",
    "zh": "幻听震动与高频切换 — 几分钟内反复在 4 个 App 之间来回点",
    "ja": "アプリ反復巡回 — 数分おきにSNS・チャット・動画を無意識に往復する",
    "de": "App-Pingpong — Alle paar Minuten reflexhaft zwischen 4 Apps wechseln",
    "fr": "Ping-pong d’apps — Alterner machinalement entre 4 applis toutes les 2 minutes",
    "es": "Fatiga lectora — Abandonar libros o artículos al llegar al segundo párrafo",
    "pt": "Fadiga de leitura — Largar textos no segundo parágrafo por inquietação"
  },
  {
    "id": "morning_spike",
    "en": "First-10-Min Feed Spike — Scrolling high-arousal feeds before getting out of bed",
    "ko": "기상 직후 도파민 스파이크 — 눈 뜨자마자 침대에서 10분 이상 알고리즘 피드를 소비함",
    "zh": "睁眼 60 秒即高多巴胺 — 醒来第一件事就是在被窝刷高刺激信息流",
    "ja": "起床60秒の高刺激 — 目覚めてすぐ布団の中でSNSや動画を浴びている",
    "de": "Morgen-Dopamin-Spitze — Erste Minute nach dem Aufwachen direkt im Feed",
    "fr": "Pic matinal — Premières 60 secondes au réveil directement dans les flux",
    "es": "Mente ruidosa al cerrar ojos — Sensación de carrusel mental rápido al dormir",
    "pt": "Carrossel mental à noite — Pensamentos em cortes rápidos ao fechar os olhos"
  }
];

  var TIERS = {
  "low": {
    "enT": "High Popcorn-Brain Load — Install Physical Distance & 7-Day Short-Form Fast",
    "koT": "팝콘 브레인 고부하 — 물리적 거리두기(타임락)와 7일 숏폼 단식을 시작하세요",
    "enD": "Constant 15-second novelty spikes train your brain to experience normal life as painfully slow. Adding physical friction restores natural focus within 7–10 days.",
    "koD": "15초 단위 고속 자극에 길들여진 뇌는 평범한 독서와 휴식을 고통스럽게 느낍니다. 물리적 마찰을 넣으면 7~10일 만에 깊은 몰입이 살아납니다.",
    "enS": "\"My phone charges outside the bedroom at 10 PM, stays in grayscale until noon, and lives in another room during my first 25-minute deep block.\"",
    "koS": "\"밤 10시 이후 스마트폰은 침실 밖에서 충전하고, 오전에는 흑백 모드를 유지하며, 첫 25분 집중 블록 동안 다른 방(또는 타임락 박스)에 둔다.\"",
    "enL": [
      "Switch your phone to Grayscale mode during weekday mornings.",
      "Delay your first feed check until 30 minutes after waking up.",
      "Practice 10 minutes of single-task analog reading or walking with zero audio."
    ],
    "koL": [
      "평일 오전 동안 스마트폰 화면을 흑백 모드로 전환하세요.",
      "기상 후 최소 30분 동안은 SNS·숏폼 앱을 열지 마세요.",
      "하루 10분 오디오 없이 종이책 읽기나 산책으로 뇌의 속도를 낮추세요."
    ],
    "zhT": "重度“爆米花大脑” — 启动 7 天低刺激晨间与 10 分钟单任务锚点",
    "zhD": "注意力研究（Gloria Mark）显示频繁上下文切换让大脑习惯高频微刺激、排斥深度平静。不需要彻底断网——只需每天前 30 分钟零短视频 + 10 分钟纯单任务，一周即可明显修复。",
    "zhS": "“我允许大脑重新爱上安静、缓慢和专注。今天早起前 30 分钟绝不碰短视频。”",
    "zhL": [
      "连续 7 天醒来前 30 分钟不刷任何短视频或热搜，先喝水晒日光。",
      "每天安排 1 个 10 分钟“单屏幕”时段（只看纸质书或只吃饭不看手机）。",
      "给高频切换的 App 启用屏幕时间灰阶与每日限额。"
    ],
    "jaT": "強いポップコーン脳 — 朝の30分ノーショート＆1日10分の単一タスクから修復",
    "jaD": "頻繁な画面切替に慣れると静かな集中に耐えにくくなります。朝の30分だけ高刺激を避け、1日10分のシングルタスクを7日続けると集中力が戻ります。",
    "jaS": "「静かでゆっくりした集中の心地よさを脳に思い出させる。今朝30分はショート動画を開かない。」",
    "jaL": [
      "7日間、起床後30分はSNS・ショート動画を見ずに水と朝日だけで始めます。",
      "毎日10分だけ「スマホを別室に置いて1つのことだけする」時間を作りましょう。",
      "刺激の強いアプリをホーム画面から外し白黒モードを活用します。"
    ],
    "deT": "Ausgeprägtes Popcorn-Brain — 30 Min ruhiger Morgen & 10 Min Fokus-Anker starten",
    "deD": "Aufmerksamkeitsforschung (Gloria Mark) zeigt: Ständiges Umschalten entwöhnt das Gehirn von ruhiger Tiefe. 30 Minuten ohne Kurzvideos morgens plus 10 Minuten Monotasking wirken in 7 Tagen.",
    "deS": "„Ich trainiere mein Gehirn zurück in ruhige Tiefe – die ersten 30 Minuten am Morgen bleiben feed-frei.“",
    "deL": [
      "7 Tage lang morgens 30 Minuten ohne Kurzvideos oder News-Feeds starten.",
      "Täglich 10 Minuten echtes Monotasking (Essen oder Papierbuch ohne Handy).",
      "Schalte Graustufen und App-Limits für schnelle Endlos-Feeds ein."
    ],
    "frT": "Cerveau pop-corn marqué — Lancez 30 min calmes le matin + 10 min mono-tâche",
    "frD": "Les travaux de Gloria Mark montrent que le zapping constant déshabitue le cerveau du calme profond. 30 min sans vidéos courtes le matin + 10 min mono-tâche réparent la focalisation en 7 jours.",
    "frS": "« Je réapprends à mon cerveau le plaisir du calme : mes 30 premières minutes du matin restent sans flux infinis. »",
    "frL": [
      "7 jours de suite, zéro vidéo courte ni réseau social durant les 30 premières minutes.",
      "Offrez-vous 10 minutes de vrai mono-tâche par jour (repas ou livre papier sans téléphone).",
      "Activez niveaux de gris et limites quotidiennes sur les flux rapides."
    ],
    "esT": "Popcorn Brain acentuado — Inicia mañana analógica de 30 min + regla de una sola pantalla",
    "esD": "El término \"Popcorn Brain\" describe la adaptación del circuito atencional a cambios visuales cada pocos segundos. Con 7 días de fricción suave y pausas lentas, el cerebro recupera comodidad en ritmos normales.",
    "esS": "\"Días 1-3: cero video corto antes de almorzar y 10 min mirando por la ventana o leyendo papel en 1x.\"",
    "esL": [
      "Días 1–2: retrasa la primera revisión del móvil 30 minutos tras despertar (agua, luz solar y desayuno sin pantalla).",
      "Días 3–5: una sola pantalla a la vez (si miras serie o lees, móvil en otro mueble en modo silencio).",
      "Días 6–7: 15 minutos seguidos de lectura en papel o audio a velocidad 1x para reentrenar paciencia."
    ],
    "ptT": "Cérebro pipoca intenso — Manhã analógica de 30 min e regra de uma tela só",
    "ptD": "O \"Popcorn Brain\" acontece quando o cérebro se acostuma a cortes rápidos a cada 5 segundos. Com 7 dias reduzindo microestímulos, o conforto com leitura e conversas lentas volta naturalmente.",
    "ptS": "\"Dias 1-3: zero vídeo curto antes do almoço e 10 min de leitura calma ou olhar pela janela em 1x.\"",
    "ptL": [
      "Dias 1–2: segure os primeiros 30 minutos da manhã longe de feeds (água, luz natural e café sem tela).",
      "Dias 3–5: regra de uma tela por vez — vendo filme ou lendo, celular fica em outro cômodo.",
      "Dias 6–7: faça 15 minutos contínuos de livro em papel ou áudio em velocidade normal 1x."
    ]
  },
  "mid": {
    "enT": "Moderate Feed Drift — Add 2 Daily Phone-Free Islands",
    "koT": "중간 수준 자극 분산 — 하루 2번 \"스마트폰 없는 섬\" 시간을 고정하세요",
    "enD": "Your focus rebounds quickly once you protect two predictable offline blocks each day.",
    "koD": "하루 중 예측 가능한 오프라인 블록 2개만 지켜도 집중력이 빠르게 회복됩니다.",
    "enS": "\"Meals and the first 30 minutes of my morning belong to my own thoughts, not a recommendation algorithm.\"",
    "koS": "\"식사 시간과 아침 첫 30분은 추천 알고리즘이 아니라 내 생각의 시간이다.\"",
    "enL": [
      "Move short-form apps off your home screen into a nested folder.",
      "Eat one meal per day with zero screens.",
      "Read 5 pages of a physical book before opening evening entertainment."
    ],
    "koL": [
      "숏폼·SNS 아이콘을 첫 화면에서 빼서 폴더 깊숙이 옮기세요.",
      "하루 한 끼는 화면 없이 오롯이 식사에만 집중하세요.",
      "저녁 영상을 켜기 전 종이책 5쪽을 먼저 읽으세요."
    ],
    "zhT": "轻度碎片化疲劳 — 每天留出 1 段无双屏沉浸时间",
    "zhD": "你依然保留着深度专注能力，减少双屏分心就能迅速找回清晰感。",
    "zhS": "“一次只专注一件事，比同时开五个窗口轻松两倍。”",
    "zhL": [
      "看电影或吃饭时把手机放到另一张桌子上。",
      "等电梯排队时试着静静呼吸 30 秒不掏手机。",
      "每晚睡前读 5 页纸质书重建长文本耐力。"
    ],
    "jaT": "中程度の断片化疲れ — 1日1回「ながら見ゼロ」の時間を作りましょう",
    "jaD": "集中力は十分残っています。二重画面を減らすだけで頭がすっと軽くなります。",
    "jaS": "「1回に1つのことに向き合う方が、ながら見よりずっと心地よい。」",
    "jaL": [
      "食事中や映画視聴中はスマホを別のテーブルへ置きます。",
      "ちょっとした待ち時間30秒はスマホを出さず深呼吸してみましょう。",
      "寝る前に紙の本を5ページ読む習慣で読書体力を戻します。"
    ],
    "deT": "Moderate Zersplitterung — Täglich 1 bildschirmfreie Insel ohne Dual-Screening",
    "deD": "Deine Fokus-Fähigkeit ist intakt; weniger Nebenbei-Scrollen bringt rasch Ruhe zurück.",
    "deS": "„Eine Sache zur Zeit fühlt sich doppelt so leicht an wie fünf Tabs zugleich.“",
    "deL": [
      "Lege das Handy beim Essen oder Film außer Reichweite.",
      "Halte 30 Sekunden Wartezeit bewusst ohne Griff zum Handy aus.",
      "Lies abends 5 Seiten in einem echten Buch."
    ],
    "frT": "Fragmentation modérée — Créez 1 bulle quotidienne sans double écran",
    "frD": "Votre capacité de concentration est là : réduire le double écran clarifie vite l’esprit.",
    "frS": "« Faire une seule chose à la fois repose deux fois plus que cinq onglets ouverts. »",
    "frL": [
      "Posez le téléphone hors de portée pendant les repas ou un film.",
      "Accueillez 30 secondes d’attente sans sortir l’écran.",
      "Lisez 5 pages papier le soir pour muscler l’attention longue."
    ],
    "esT": "Dispersión moderada — Elimina velocidad 2x y protege esperas sin pantalla",
    "esD": "Mantienes atención cuando la tarea te interesa, pero los ratos intermedios aún alimentan el ritmo acelerado.",
    "esS": "\"Hoy vuelvo a escuchar a velocidad 1x y dejo el teléfono en el bolsillo durante filas y cafés.\"",
    "esL": [
      "Deja de acelerar podcasts o tutoriales por encima de 1.2x durante una semana.",
      "Practica 2 minutos diarios mirando un árbol o horizonte sin audio ni estímulo.",
      "Cambia la última media hora nocturna por audio tranquilo o libro físico."
    ],
    "ptT": "Dispersão moderada — Volte para velocidade 1x e abrace microesperas sem celular",
    "ptD": "Você foca bem no que engaja, mas pequenas pausas do dia ainda aceleram demais sua cabeça.",
    "ptS": "\"Esta semana ouço áudios em 1x e fico em filas ou esperas sem sacar o celular.\"",
    "ptL": [
      "Corte velocidade 2x em vídeos e áudios por 7 dias para desacelerar a fala interna.",
      "Fique 2 minutos por dia olhando pela janela sem música nem tela.",
      "Troque os últimos 30 minutos da noite por leitura leve em papel."
    ]
  },
  "high": {
    "enT": "Calm Analog Agency — Strong Control Over Digital Inputs",
    "koT": "높은 아날로그 주도권 — 디지털 자극을 스스로 통제하고 있습니다",
    "enD": "You consume technology intentionally rather than reflexively. Guard your morning and bedroom boundaries.",
    "koD": "알고리즘에 끌려가지 않고 의도적으로 미디어를 활용하고 있습니다. 아침·침실 경계만 유지하세요.",
    "enS": "\"Slow attention is my unfair advantage in 2027.\"",
    "koS": "\"느리고 깊은 주의력이 2027년 나의 가장 큰 경쟁력이다.\"",
    "enL": [
      "Keep 1 weekly analog half-day (bookstore, walk, journaling).",
      "Audit notifications once a month.",
      "Enjoy one long-form book or film uninterrupted each week."
    ],
    "koL": [
      "일주일에 반나절은 아날로그(서점·산책·필사) 시간으로 지키세요.",
      "한 달에 한 번 불필요한 앱 알림을 일괄 정리하세요.",
      "매주 긴 호흡의 책이나 영화를 끊김 없이 완주해 보세요."
    ],
    "zhT": "沉静清透的深度专注力 — 2027 年最稀缺的竞争优势",
    "zhD": "在人人碎片化的时代，你保持着难得的单任务定力与多巴胺平衡。",
    "zhS": "“深度专注是 2027 年最安静也最强大的超能力。”",
    "zhL": [
      "继续守护无屏幕晨间与专注块。",
      "定期享受长篇阅读与户外放空。",
      "保持对高频推送的严格克制。"
    ],
    "jaT": "澄んだ深い集中力 — 2027年で最も希少な強みを保てています",
    "jaD": "SNSの騒音に流されず、落ち着いた単一集中を保てている理想的な状態です。",
    "jaS": "「静かな深い集中力こそ、2027年の最大の強み。」",
    "jaL": [
      "朝のオフライン習慣と集中ブロックをそのまま守ってください。",
      "長編読書や自然散歩の余白を定期的に味わいましょう。",
      "不要なプッシュ通知は引き続きオフのまま維持します。"
    ],
    "deT": "Klare tiefe Konzentration — Deine seltenste Stärke für 2027",
    "deD": "Du hältst ruhige Tiefe und eine gesunde Dopamin-Balance mitten im digitalen Lärm.",
    "deS": "„Tiefe Aufmerksamkeit ist meine ruhigste Superkraft für 2027.“",
    "deL": [
      "Schütze weiter deinen ruhigen Start in den Tag.",
      "Pflege langes Lesen und analoge Pausen.",
      "Bleibe konsequent bei stummen Push-Benachrichtigungen."
    ],
    "frT": "Attention profonde préservée — Votre atout rare pour 2027",
    "frD": "Vous gardez un vrai calme mental et un équilibre dopaminergique sain.",
    "frS": "« La concentration profonde est mon super-pouvoir discret pour 2027. »",
    "frL": [
      "Continuez à protéger vos matins calmes.",
      "Cultivez la lecture longue et les pauses sans écran.",
      "Gardez les notifications non essentielles coupées."
    ],
    "esT": "Atención sostenida saludable — Cuida tus anclas analógicas diarias",
    "esD": "Tu ritmo mental tolera bien pausas, lecturas y tareas largas sin requerir estímulos cada segundo.",
    "esS": "\"Ritmo 1x, lectura sin prisa y teléfono fuera de la mesa.\"",
    "esL": [
      "Mantén al menos un día de fin de semana con bajo uso de clips breves.",
      "Reserva las mañanas limpias para leer o crear antes de consumir noticias.",
      "Observa rápido si vuelve el hábito del doble estímulo."
    ],
    "ptT": "Boa resistência atencional — Preserve suas rotinas lentas",
    "ptD": "Seu cérebro sustenta bem pausas, leituras e profundidade sem pedir estímulo contínuo.",
    "ptS": "\"Ritmo 1x, leitura calma e celular guardado durante conversas.\"",
    "ptL": [
      "Mantenha um bloco analógico fixo todo fim de semana.",
      "Proteja a primeira hora da manhã para criar ou ler antes de ver novidades.",
      "Note cedo caso volte o hábito de usar duas telas juntas."
    ]
  }
};

  var STORAGE_KEY = "dopabrain_popcorn_brain_2027_v1";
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
      window.gtag('event', "popcorn_brain_2027_complete", {
        tool_slug: "popcorn-brain-2027-dopamine-reset",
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
      var shareUrl = "https://dopabrain.com/portal/tools/popcorn-brain-2027-dopamine-reset.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
      }
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute();
      var lk = locKey();
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "popcorn-brain-2027-dopamine-reset",
        filename: "dopabrain-popcorn-brain-2027-dopamine-reset-card.png",
        badge: "2026–2027 DIGITAL WELLBEING • POPCORN BRAIN DOPAMINE RESET",
        headline: res.tier[lk + 'T'] || res.tier.enT,
        subtitle: t('meterLabel') + ': ' + res.pct + '%',
        metrics: [
          { label: 'Index', value: res.pct + '%' },
          { label: 'Mode', value: res.band.toUpperCase() }
        ],
        quote: res.tier[lk + 'S'] || res.tier.enS,
        accent: "#8b5cf6",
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