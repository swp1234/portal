/* Dry January & 2027 Habit-Break 10-Min Urge Surfer
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "Dry January & 2027 Habit-Break 10-Min Urge Surfer | DopaBrain",
    "metaDesc": "Doing Dry January, Sugar-Free January, or a No-Scroll reset in 2027? Spot 5 evening craving triggers and ride out the 10-minute wave with a proven urge-surfing script locally.",
    "kicker": "2027 JANUARY RESET • DRY JANUARY & 10-MIN URGE SURFER",
    "heroTitle": "Dry January & 2027 Habit-Break 10-Min Urge Surfer",
    "heroLead": "Doing Dry January, Sugar-Free January, or a No-Scroll reset in 2027? Spot 5 evening craving triggers and ride out the 10-minute wave with a proven urge-surfing script locally.",
    "chip1": "5 Craving Triggers",
    "chip2": "10-Min Wave Protocol",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • CHECK YOUR EVENING CRAVING TRIGGERS RIGHT NOW (1 = CALM, 5 = STRONG PULL)",
    "step1Title": "What is driving the urge to break your January reset right now?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: My 10-minute replacement cue (sparkling water, herbal tea, 5-min walk) tonight (100% local):",
    "ctaBtn": "Start My 10-Min Urge-Surf Plan",
    "resultBadge": "STEP 2 • YOUR 10-MINUTE URGE-SURFING PROTOCOL",
    "noteTitle": "My Tonight Replacement Cue",
    "meterLabel": "Wave Composure & Control Index",
    "scriptTitle": "Mindful Urge-Surfing Script (Ride the Peak Without Fighting It)",
    "stepsTitle": "3 Evidence-Based Moves to Outlast an Evening Craving Wave",
    "stickyTitle": "Notice cravings spiking on high-stress evenings?",
    "stickySub": "Check your 5-axis Stress Load (Free 2 Min)",
    "stickyBtn": "Stress Check →",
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
    "title": "드라이 재뉴어리 & 2027 습관 교정 10분 충동 서핑 | DopaBrain",
    "metaDesc": "1월 금주·금당·야식·스마트폰 절제 중 올라오는 저녁 충동을 10분 충동 서핑으로 안전하게 넘깁니다.",
    "kicker": "2027 1월 리셋 · 드라이 재뉴어리 & 습관 교정 10분 충동 서핑(Urge Surfing)",
    "heroTitle": "드라이 재뉴어리 & 2027 습관 교정 10분 충동 서핑",
    "heroLead": "1월 금주·금당·야식·스마트폰 절제 중 올라오는 저녁 충동을 10분 충동 서핑으로 안전하게 넘깁니다.",
    "chip1": "5가지 저녁 충동 트리거",
    "chip2": "10분 파도타기 프로토콜",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 지금 올라오는 저녁 습관 충동 트리거 점검 (1 = 잔잔함, 5 = 매우 강함)",
    "step1Title": "지금 1월 절제·습관 리셋을 깨고 싶게 만드는 가장 큰 자극은 무엇인가요?",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
    "inputLabel": "선택: 오늘 밤 충동이 올 때 10분간 대체할 행동(탄산수·허브티·산책 등) (100% 로컬):",
    "ctaBtn": "내 10분 충동 서핑 플랜 보기",
    "resultBadge": "2단계 • 10분 충동 서핑(Urge Surfing) 실행 프로토콜",
    "noteTitle": "오늘 밤 10분 대체 행동",
    "meterLabel": "충동 파도 조절력 지수",
    "scriptTitle": "충동과 싸우지 않고 10분 파도를 넘기는 마인드풀 문장",
    "stepsTitle": "저녁 습관 충동 파도를 넘기는 3단계 심리 전략",
    "stickyTitle": "스트레스가 높은 저녁에 유독 습관적 충동이 커지시나요?",
    "stickySub": "무료 2분 스트레스 지수 점검하기",
    "stickyBtn": "스트레스 체크 →",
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
    "title": "一月戒断与2027习惯重塑10分钟冲动冲浪器 | DopaBrain",
    "heroTitle": "一月戒断与2027习惯重塑10分钟冲动冲浪器",
    "heroLead": "识别晚间饮酒、甜食或刷手机诱因，用10分钟正念冲动冲浪法平稳度过波峰。",
    "metaDesc": "识别晚间饮酒、甜食或刷手机诱因，用10分钟正念冲动冲浪法平稳度过波峰。"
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
    "title": "ドライジャニュアリー＆2027習慣リセット10分衝動サーフィン | DopaBrain",
    "heroTitle": "ドライジャニュアリー＆2027習慣リセット10分衝動サーフィン",
    "heroLead": "1月の禁酒・間食・スマホ断ちで起きる夜の衝動を10分間のアージサーフィンで乗り切ります。",
    "metaDesc": "1月の禁酒・間食・スマホ断ちで起きる夜の衝動を10分間のアージサーフィンで乗り切ります。"
  },
  "es": {
    "title": "Surfeador de Impulsos en 10 Minutos para Retos de Enero 2027 | DopaBrain",
    "metaDesc": "¿Haciendo Enero Sin Alcohol, Sin Azúcar o Sin Pantallas en 2027? Detecta 5 detonantes nocturnos y supera la ola de 10 minutos con un guion de urge-surfing en local.",
    "kicker": "REINICIO DE ENERO 2027 • SURFEADOR DE IMPULSOS EN 10 MIN",
    "heroTitle": "Guía de Surfeo de Impulsos para Retos de Enero 2027",
    "heroLead": "¿Cumpliendo Enero Sin Alcohol, Sin Azúcar o Sin Scroll? Identifica 5 detonantes de la tarde y atraviesa la ola de deseo de 10 minutos con una respuesta serena.",
    "chip1": "5 Detonantes de deseo",
    "chip2": "Protocolo ola 10 min",
    "chip3": "100% Privado (local)",
    "step1Badge": "PASO 1 • MIDE QUÉ IMPULSA EL ANTOJO ESTA TARDE (1 = CALMO, 5 = MUY FUERTE)",
    "step1Title": "¿Qué está empujándote a romper tu meta de enero ahora mismo?",
    "step1Sub": "Tus datos quedan 100% en tu navegador local.",
    "inputLabel": "Opcional: Mi reemplazo sensorial de 10 minutos esta noche (agua con gas, té, paseo corto):",
    "ctaBtn": "Iniciar mi plan de surfeo de 10 min",
    "resultBadge": "PASO 2 • TU PROTOCOLO DE SURFEO DE IMPULSOS EN 10 MINUTOS",
    "noteTitle": "Mi señal de reemplazo para esta noche",
    "meterLabel": "Índice de temple y control ante la ola",
    "scriptTitle": "Guion consciente de Urge-Surfing (sin luchar contra la ola)",
    "stepsTitle": "3 movimientos con respaldo clínico para atravesar una ola nocturna",
    "stickyTitle": "¿Notas que los impulsos suben justo en tardes de mucho estrés?",
    "stickySub": "Revisa tu carga de estrés en 5 ejes (Gratis, 2 min)",
    "stickyBtn": "Test de estrés →",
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
    "title": "Surfador de Impulsos em 10 Min para Janeiro Seco 2027 | DopaBrain",
    "metaDesc": "Fazendo Janeiro Sem Álcool, Sem Açúcar ou Detox de Telas em 2027? Identifique 5 gatilhos noturnos e atravesse a onda de 10 minutos localmente.",
    "kicker": "RESET DE JANEIRO 2027 • ONDA DE IMPULSOS EM 10 MIN",
    "heroTitle": "Guia de Surf de Impulsos para Metas de Janeiro 2027",
    "heroLead": "No desafio Janeiro Sem Álcool, Sem Açúcar ou Sem Feed? Mapeie 5 gatilhos da noite e surfe a onda de desejo de 10 minutos sem quebrar sua meta.",
    "chip1": "5 Gatilhos de fissura",
    "chip2": "Onda de 10 minutos",
    "chip3": "100% Privado (local)",
    "step1Badge": "PASSO 1 • MEÇA SEUS GATILHOS NOTURNOS AGORA (1 = CALMO, 5 = PUXÃO FORTE)",
    "step1Title": "O que está puxando a vontade de furar seu propósito hoje?",
    "step1Sub": "Suas respostas ficam 100% locais no navegador.",
    "inputLabel": "Opcional: Meu substituto imediato de 10 min hoje (água com gás, chá, volta de 5 min):",
    "ctaBtn": "Iniciar meu plano de surf de 10 min",
    "resultBadge": "PASSO 2 • SEU PROTOCOLO DE SURF DE IMPULSOS",
    "noteTitle": "Meu substituto de hoje à noite",
    "meterLabel": "Índice de calma sobre a onda",
    "scriptTitle": "Fala de Urge-Surfing (surfar sem travar guerra interna)",
    "stepsTitle": "3 atitudes com base clínica para atravessar a fissura da noite",
    "stickyTitle": "Percebe a fissura subindo em noites de muito estresse?",
    "stickySub": "Cheque sua carga em 5 eixos (Grátis, 2 min)",
    "stickyBtn": "Check-up →",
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
    "title": "Dry January & 10-Min-Urge-Surfing-Begleiter 2027 | DopaBrain",
    "heroTitle": "Dry January & 10-Min-Urge-Surfing-Begleiter 2027",
    "heroLead": "Überstehe abendliche Gewohnheits-Impulse (Alkohol, Zucker, Handy) lokal mit der 10-Minuten-Welle.",
    "metaDesc": "Überstehe abendliche Gewohnheits-Impulse (Alkohol, Zucker, Handy) lokal mit der 10-Minuten-Welle."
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
    "title": "Dry January & Compagnon Urge-Surfing 10 Min (2027) | DopaBrain",
    "heroTitle": "Dry January & Compagnon Urge-Surfing 10 Min (2027)",
    "heroLead": "Traversez les envies du soir (alcool, sucre, écrans) en local grâce à la vague de 10 minutes.",
    "metaDesc": "Traversez les envies du soir (alcool, sucre, écrans) en local grâce à la vague de 10 minutes."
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
    "title": "«Сухой январь» и 10-минутный сёрфинг тяги 2027 | DopaBrain",
    "heroTitle": "«Сухой январь» и 10-минутный сёрфинг тяги 2027",
    "heroLead": "Переживите вечернюю волну тяги к алкоголю, сладкому или ленте с 10-минутной техникой.",
    "metaDesc": "Переживите вечернюю волну тяги к алкоголю, сладкому или ленте с 10-минутной техникой."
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
    "title": "ड्राई जनवरी और 2027 10-मिनट अर्ज सर्फर | DopaBrain",
    "heroTitle": "ड्राई जनवरी और 2027 10-मिनट अर्ज सर्फर",
    "heroLead": "शाम की आदतों की तलब को 10-मिनट अर्ज सर्फिंग स्क्रिप्ट से शांतिपूर्वक पार करें।",
    "metaDesc": "शाम की आदतों की तलब को 10-मिनट अर्ज सर्फिंग स्क्रिप्ट से शांतिपूर्वक पार करें।"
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
    "title": "Pendamping Dry January & Urge Surfing 10 Menit 2027 | DopaBrain",
    "heroTitle": "Pendamping Dry January & Urge Surfing 10 Menit 2027",
    "heroLead": "Lewati gelombang keinginan malam (gula, scroll, alkohol) dengan teknik urge surfing 10 menit.",
    "metaDesc": "Lewati gelombang keinginan malam (gula, scroll, alkohol) dengan teknik urge surfing 10 menit."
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
    "title": "Dry January ve 2027 10 Dakikalık Dürtü Sörfü | DopaBrain",
    "heroTitle": "Dry January ve 2027 10 Dakikalık Dürtü Sörfü",
    "heroLead": "Akşam alışkanlık dürtülerini 10 dakikalık farkındalık dalgasıyla sakin biçimde aşın.",
    "metaDesc": "Akşam alışkanlık dürtülerini 10 dakikalık farkındalık dalgasıyla sakin biçimde aşın."
  }
};

  var AXES = [
  {
    "id": "five_pm_transition",
    "en": "5 PM Decompression Reflex — Reaching for a drink, snack, or scroll to mark \"work is over\"",
    "ko": "퇴근 전환 반사 — \"하루 끝났다\"는 신호로 술·야식·숏폼을 자동적으로 찾음",
    "zh": "下午五点下班切换反射 — 习惯用酒、夜宵或刷屏标记“今天结束了”",
    "ja": "夕方5時の退勤反射 — 「一日終わり」の合図としてお酒・間食・SNSに手が伸びる",
    "de": "17-Uhr-Feierabend-Reflex — Automatischer Griff zu Drink, Snack oder Feed als Abschluss-Signal",
    "fr": "Réflexe de décompression à 17h — Verre, grignotage ou scroll pour marquer la fin de journée",
    "es": "Reflejo de las 17:00 — Buscar copa, dulce o pantalla para marcar \"se acabó el trabajo\"",
    "pt": "Reflexo das 17h — Buscar bebida, doce ou tela para marcar o fim do expediente"
  },
  {
    "id": "halt_load",
    "en": "HALT Overload — Hungry, Angry, Lonely, or Tired amplifying an ordinary habit cue",
    "ko": "HALT 누적 — 배고픔·화남·외로움·피로가 겹쳐 충동이 평소보다 2배 강해짐",
    "zh": "HALT 负荷叠加 — 饥饿、烦躁、孤独或疲惫把普通习惯触发放大两倍",
    "ja": "HALT負荷の蓄積 — 空腹・怒り・孤独・疲労が重なり衝動が通常の2倍になる",
    "de": "HALT-Überlastung — Hunger, Ärger, Einsamkeit oder Müdigkeit verstärken jeden Reiz",
    "fr": "Surcharge HALT — Faim, colère, solitude ou fatigue qui doublent l’intensité de l’envie",
    "es": "Sobrecarga HALT — Hambre, enfado, soledad o cansancio amplificando un hábito común",
    "pt": "Sobrecarga HALT — Fome, raiva, solidão ou cansaço ampliando um gatilho comum"
  },
  {
    "id": "social_mirroring",
    "en": "Social Mirroring — Feeling awkward holding an empty hand when others drink or snack",
    "ko": "모임 동조 압박 — 주변 사람들이 마시거나 먹을 때 빈손이 어색함",
    "zh": "社交镜像压力 — 别人在喝或在吃时，空手坐着觉得尴尬",
    "ja": "周囲への同調プレッシャー — 周りが飲んだり食べたりする中、手持ち無沙汰で気まずい",
    "de": "Soziales Spiegeln — Unbehagen mit leeren Händen, wenn andere trinken oder snacken",
    "fr": "Effet miroir social — Malaise d’avoir les mains vides quand les autres boivent ou grignotent",
    "es": "Espejo social — Sentirte raro con las manos vacías cuando otros beben o pican algo",
    "pt": "Espelho social — Estranhar ficar de mão vazia quando o grupo bebe ou petisca"
  },
  {
    "id": "emotional_numbing",
    "en": "Stress Numbing Pull — Wanting instant off-switch relief from an annoying day",
    "ko": "감정 마비 욕구 — 짜증 나고 고단한 하루를 즉각 덮어 줄 자극을 원함",
    "zh": "情绪麻痹拉力 — 烦躁劳累后渴望立刻按下“一键关机”的即时刺激",
    "ja": "感情マヒへの欲求 — つらい一日を即座に忘れさせる強い刺激を欲しがる",
    "de": "Stress-Betäubungszug — Wunsch nach einem sofortigen Aus-Schalter nach einem nervigen Tag",
    "fr": "Envie d’anesthésie émotionnelle — Chercher un bouton off immédiat après une journée pénible",
    "es": "Anestesia rápida — Querer apagar de golpe el fastidio de un día pesado",
    "pt": "Anestesia de estresse — Buscar alívio instantâneo após um dia irritante"
  },
  {
    "id": "forever_pressure",
    "en": "\"30 Days Feels Too Long\" — Thinking about the whole month instead of just tonight",
    "ko": "한 달 전체 압박 — 오늘 밤 하루가 아니라 남은 30일 전체를 떠올리며 지침",
    "zh": "“30 天太漫长”压迫感 — 总想着整个月而非只过好今晚",
    "ja": "「30日は長すぎる」圧迫感 — 今夜一日ではなく残り1か月全体を想像して疲れる",
    "de": "„30 Tage sind zu lang“-Druck — An den ganzen Monat statt nur an heute Abend denken",
    "fr": "Pression du « 30 jours, c’est trop long » — Penser à tout le mois au lieu de ce soir seulement",
    "es": "Agobio de \"30 días\" — Pensar en todo el mes entero en lugar de cuidar solo hoy",
    "pt": "Peso de \"30 dias inteiros\" — Pensar no mês todo em vez de atravessar só hoje"
  }
];

  var TIERS = {
  "low": {
    "enT": "Peak Craving Wave — Delay 10 Minutes, Change Sensory Input & Surf the Crest",
    "koT": "충동 파도 정점 — 딱 10분만 유예하고 감각을 바꿔 파도가 꺾이길 기다리세요",
    "enD": "Psychologist Alan Marlatt’s urge-surfing research shows acute cravings crest and naturally subside in 10–15 minutes when you observe them without acting.",
    "koD": "앨런 말랫의 충동 서핑 연구에 따르면, 충동은 싸워 없애려 하지 않고 10~15분만 관찰하며 대체 감각을 주면 파도처럼 자연스레 꺾입니다.",
    "enS": "\"This urge is a 10-minute wave, not an emergency order. I am pouring my cold sparkling drink, setting a 10-minute timer, and noticing where the tension sits until it fades.\"",
    "koS": "\"이 충동은 명령이 아니라 10분짜리 파도다. 지금 시원한 대체 음료를 마시며 10분 타이머를 켜고, 파도가 자연스레 내려가는 걸 지켜보겠다.\"",
    "enL": [
      "Check HALT right now: eat a real protein/warm snack or drink a full glass of water first.",
      "Set a 10-minute \"decide later\" timer—you are only delaying, not fighting forever.",
      "Change rooms or wash your face with cool water to break the autopilot loop."
    ],
    "koL": [
      "지금 HALT(배고픔·피로)를 먼저 점검하고 물 한 잔이나 가벼운 식사로 허기를 채우세요.",
      "\"평생 참기\" 대신 \"딱 10분 뒤에 다시 결정하기\" 타이머를 켜세요.",
      "방을 옮기거나 찬물로 세수해 자동 습관 고리를 물리적으로 끊으세요."
    ],
    "zhT": "冲动浪峰顶点 — 先延迟 10 分钟、切换感官，静待浪头自然回落",
    "zhD": "心理学家 Alan Marlatt 的“冲动冲浪”研究表明：不硬抗、仅观察并更换感官刺激，急性冲动通常在 10–15 分钟内自行见顶回落。",
    "zhS": "“我不必和这股冲动硬碰硬。它只是一道 10 分钟的神经浪潮——现在喝一杯冰气泡水，10 分钟后再决定。”",
    "zhL": [
      "先检查 HALT（饿/累），喝一大杯水或吃点正经食物压下生理缺口。",
      "别想“坚持一辈子”，只开启一个“10 分钟后再决定”的倒计时。",
      "立刻换个房间或用冷水洗把脸，从物理上打断自动驾驶回路。"
    ],
    "jaT": "衝動の波のピーク — まず10分だけ先延ばしし、感覚を切り替えて波をやり過ごす",
    "jaD": "アラン・マーラットの「アージ・サーフィン」研究では、衝動と戦わず10〜15分観察し別刺激を与えると、波のように自然に引くことが示されています。",
    "jaS": "「衝動と戦わなくていい。ただの10分間の波だ——今すぐ冷たい炭酸水を飲み、10分後に決め直そう。」",
    "jaL": [
      "まずHALT（空腹・疲労）を確認し、水や軽い食事で身体の不足を満たす。",
      "「一生我慢」ではなく「10分後に再判断」タイマーをセットする。",
      "部屋を移動するか冷水で顔を洗い、自動習慣ループを物理的に断ち切る。"
    ],
    "deT": "Verlangens-Spitze — 10 Minuten verzögern, Sinneseindruck wechseln & Welle absurfend abwarten",
    "deD": "Alan Marlatts Urge-Surfing-Forschung zeigt: Akute Impulse erreichen ihren Gipfel und flauen in 10–15 Minuten von selbst ab, wenn man sie ohne Handeln beobachtet.",
    "deS": "„Ich muss nicht gegen diesen Impuls kämpfen. Es ist nur eine 10-Minuten-Welle – ich trinke jetzt kaltes Sprudelwasser und entscheide in 10 Minuten neu.“",
    "deL": [
      "Zuerst HALT (Hunger/Müdigkeit) prüfen und ein großes Glas Wasser oder echten Snack nehmen.",
      "Statt „für immer“ nur einen 10-Minuten-Aufschub-Timer starten.",
      "Kurz den Raum wechseln oder kaltes Wasser ins Gesicht spritzen, um den Autopilot zu stoppen."
    ],
    "frT": "Pic de la vague d’envie — Différez 10 minutes, changez de sensation et laissez la crête retomber",
    "frD": "Les recherches d’Alan Marlatt montrent qu’une envie aiguë culmine puis retombe naturellement en 10 à 15 minutes si on l’observe sans céder.",
    "frS": "« Je n’ai pas à combattre cette envie. C’est une vague de 10 minutes : je bois une boisson fraîche et je réévalue ensuite. »",
    "frL": [
      "Vérifiez d’abord HALT (faim/fatigue) avec un grand verre d’eau ou une collation réelle.",
      "Lancez un simple minuteur de 10 minutes au lieu de penser à « pour toujours ».",
      "Changez de pièce ou passez de l’eau fraîche sur le visage pour casser le pilote automatique."
    ],
    "esT": "Pico de impulso — Pospón 10 minutos, cambia estímulo físico y surfea la cresta",
    "esD": "Los estudios de Urge-Surfing de Alan Marlatt muestran que los deseos intensos alcanzan su pico y bajan solos en 10–15 minutos cuando se observan sin ceder.",
    "esS": "\"Este impulso es una ola de 10 minutos, no una orden de emergencia. Me sirvo mi bebida fría, pongo el reloj en 10 minutos y observo cómo baja la tensión.\"",
    "esL": [
      "Revisa HALT ahora: come un bocado proteico o tibio y bebe un vaso lleno de agua.",
      "Pon un temporizador de \"decido en 10 minutos\": solo postergas, no luchas para siempre.",
      "Cambia de habitación o refréscate la cara con agua fría para cortar el piloto automático."
    ],
    "ptT": "Pico da onda — Adie 10 minutos, mude o estímulo sensorial e surfe a descida",
    "ptD": "A pesquisa de Urge-Surfing de Alan Marlatt mostra que impulsos agudos sobem e caem naturalmente em 10–15 minutos quando observados sem agir.",
    "ptS": "\"Essa vontade é uma onda de 10 minutos, não uma ordem. Pego minha bebida gelada, ligo o timer de 10 minutos e observo a tensão ceder.\"",
    "ptL": [
      "Cheque HALT agora: coma algo com proteína ou beba um copo cheio de água primeiro.",
      "Ative um timer de 10 minutos (\"decido depois\"): você só está adiando, não travando uma guerra eterna.",
      "Mude de cômodo ou lave o rosto com água fria para quebrar o piloto automático."
    ]
  },
  "mid": {
    "enT": "Manageable Pull — Keep Your Replacement Ritual Ready at 5 PM",
    "koT": "관리 가능한 충동 — 오후 5~6시 전환 의식만 미리 준비해 두세요",
    "enD": "Most January slips happen in the 30-minute transition window between work and dinner. Having a tactile swap waiting eliminates willpower strain.",
    "koD": "1월 이탈의 대부분은 퇴근 직후 30분 전환 구간에서 일어납니다. 손에 쥘 대체 의식만 미리 두면 의지력 없이도 넘어갑니다.",
    "enS": "\"I’m not depriving myself tonight—I’m trading a 10-minute buzz for waking up clear-headed tomorrow morning.\"",
    "koS": "\"오늘 밤 뭔가를 빼앗기는 게 아니라, 내일 아침 맑은 컨디션을 선택하는 것이다.\"",
    "enL": [
      "Keep your favorite zero-proof drink or herbal tea chilled and visible.",
      "Play the tape forward 12 hours: picture how 7 AM will feel tomorrow.",
      "Focus strictly on tonight (\"Just today\") instead of counting down 30 days."
    ],
    "koL": [
      "좋아하는 무알코올 음료·탄산수·허브티를 가장 눈에 띄는 곳에 준비해 두세요.",
      "12시간 뒤 내일 아침 7시의 상쾌한 기분을 10초만 먼저 상상해 보세요.",
      "30일 전체를 세지 말고 \"딱 오늘 밤 하루만\"에 집중하세요."
    ],
    "zhT": "可控拉力 — 在下午五点提前备好你的替代切换仪式",
    "zhD": "一月大多数破戒都发生在下班到晚饭间的 30 分钟过渡窗。手里提前备好可触碰的替代品，就无需硬拼意志力。",
    "zhS": "“今晚我不是在剥夺自己，而是用 10 分钟的刺激，换明天清晨清醒通透的自己。”",
    "zhL": [
      "把你最喜欢的无酒精饮品、气泡水或花茶冰镇放在一眼可见之处。",
      "把画面快进 12 小时：想象明天早上 7 点神清气爽的感觉。",
      "只专注“就今晚这一晚”，不要去倒数剩下的 30 天。"
    ],
    "jaT": "コントロール可能な引き — 夕方5時の代替リチュアルを先に準備しておく",
    "jaD": "1月の挫折の大半は退勤直後の30分間に起きます。手に持てる代替ルーティンを先に用意すれば意志力を使わずに越えられます。",
    "jaS": "「今夜我慢しているのではなく、10分の刺激と引き換えに明朝の澄んだコンディションを選んでいる。」",
    "jaL": [
      "お気に入りのノンアル飲料や炭酸水・ハーブティーを一番目立つ場所に冷やしておく。",
      "12時間後の明朝7時の爽快な目覚めを10秒だけ先に想像する。",
      "30日全体を数えず「今夜だけ」に集中する。"
    ],
    "deT": "Gut steuerbarer Zug — Halte dein 17-Uhr-Ersatzritual griffbereit",
    "deD": "Die meisten Januar-Ausrutscher passieren im 30-Minuten-Übergang nach Feierabend. Ein vorbereiteter haptischer Ersatz spart Willenskraft.",
    "deS": "„Ich verzichte heute nicht – ich tausche einen 10-Minuten-Kick gegen einen klaren Kopf morgen früh.“",
    "deL": [
      "Lieblings-Zero-Proof-Drink, Sprudel oder Kräutertee sichtbar kaltstellen.",
      "Den Film 12 Stunden vorspulen: Wie fühlt sich morgen früh 7 Uhr an?",
      "Nur auf heute Abend fokussieren statt 30 Tage herunterzuzählen."
    ],
    "frT": "Tension gérable — Préparez votre rituel de remplacement dès 17h",
    "frD": "La majorité des écarts de janvier surviennent dans les 30 minutes entre le travail et le dîner. Un substitut prêt d’avance évite d’épuiser la volonté.",
    "frS": "« Je ne me prive pas ce soir : j’échange 10 minutes de soulagement contre un réveil clair demain matin. »",
    "frL": [
      "Gardez une boisson sans alcool ou infusion fraîche bien en vue.",
      "Avancez mentalement de 12 heures pour ressentir votre forme demain à 7h.",
      "Concentrez-vous uniquement sur « juste ce soir » plutôt que sur 30 jours."
    ],
    "esT": "Tirón manejable — Ten lista tu bebida o ritual sustituto a las 17:00",
    "esD": "Casi todos los deslices ocurren en la transición de 30 minutos entre trabajo y cena. Tener un reemplazo tangible ahorra fuerza de voluntad.",
    "esS": "\"No me privo esta noche: cambio 10 minutos de impulso por despertar ligero mañana.\"",
    "esL": [
      "Ten fría y a la vista tu bebida sin alcohol o infusión preferida.",
      "Proyecta 12 horas adelante: visualiza cómo se sentirán tus 7:00 AM.",
      "Piensa estrictamente en \"solo hoy\" sin contar los 30 días."
    ],
    "ptT": "Puxão controlável — Deixe seu ritual substituto pronto já às 17h",
    "ptD": "Quase todo deslize acontece nos 30 minutos entre o trabalho e o jantar. Ter troca pronta poupa força de vontade.",
    "ptS": "\"Não estou me punindo hoje — estou trocando 10 minutos de fissura por acordar leve amanhã.\"",
    "ptL": [
      "Deixe sua bebida zero-álcool ou chá favorito já gelado e visível.",
      "Avance o filme 12 horas: imagine sua disposição às 7h de amanhã.",
      "Foque apenas em \"só hoje\", sem carregar o peso do mês inteiro."
    ]
  },
  "high": {
    "enT": "Steady Reset Momentum — New Reward Loop Taking Hold",
    "koT": "안정적인 리셋 흐름 — 새로운 보상 회로가 자리 잡고 있습니다",
    "enD": "Your brain is learning that calmer evenings bring better sleep and morning energy.",
    "koD": "뇌가 자극 대신 깊은 수면과 맑은 아침을 새로운 보상으로 학습하고 있습니다.",
    "enS": "\"Every calm morning is proof that my new 2027 rhythm works.\"",
    "koS": "\"맑게 깨어나는 매일이 2027년 새 리듬이 작동한다는 증거다.\"",
    "enL": [
      "Note one sleep or energy upgrade you felt this week.",
      "Reinvest money saved from the reset into one joyful experience.",
      "If experiencing physical withdrawal symptoms, always consult a medical professional."
    ],
    "koL": [
      "이번 주 느낀 수면·컨디션 변화 1가지를 메모해 두세요.",
      "절약한 비용으로 나를 위한 건강한 경험 1가지를 선물하세요.",
      "심한 금단 증상이 있다면 반드시 의료 전문가와 상담하세요."
    ],
    "zhT": "稳健重置势头 — 新的平静奖励回路正在扎根",
    "zhD": "大脑正在学会把安稳夜晚、深度睡眠和清晨活力识别为更有价值的新奖励。",
    "zhS": "“每一个清醒的清晨，都是 2027 新节律正在奏效的铁证。”",
    "zhL": [
      "记录本周感受到的 1 个睡眠或精力升级细节。",
      "把省下来的花费投入到 1 次真正愉悦健康的体验里。",
      "如出现明显躯体戒断反应，请务必咨询专业医生。"
    ],
    "jaT": "安定したリセット軌道 — 新しい報酬ループが定着しつつあります",
    "jaD": "脳が刺激の代わりに深い睡眠と爽やかな朝を新しい報酬として学習しています。",
    "jaS": "「すっきり目覚める毎朝が、2027年の新しいリズムが機能している証拠だ。」",
    "jaL": [
      "今週感じた睡眠や体調のプラス変化を1つメモする。",
      "節約できた分を自分のための心地よい体験に投資する。",
      "強い離脱症状がある場合は必ず医療機関へ相談する。"
    ],
    "deT": "Stabiler Reset-Schwung — Neue Belohnungsschleife greift",
    "deD": "Dein Gehirn lernt gerade, dass ruhigere Abende besseren Schlaf und mehr Morgenenergie liefern.",
    "deS": "„Jeder klare Morgen beweist, dass mein neuer 2027-Rhythmus funktioniert.“",
    "deL": [
      "Ein konkretes Schlaf- oder Energie-Upgrade dieser Woche notieren.",
      "Gespartes Geld in ein echtes Wohlfühl-Erlebnis investieren.",
      "Bei körperlichen Entzugssymptomen immer ärztliche Hilfe hinzuziehen."
    ],
    "frT": "Élan de reset stable — Une nouvelle boucle de récompense s’installe",
    "frD": "Votre cerveau apprend que des soirées calmes offrent un sommeil profond et une énergie matinale supérieure.",
    "frS": "« Chaque matin clair prouve que mon nouveau rythme 2027 fonctionne. »",
    "frL": [
      "Notez une amélioration concrète de sommeil ou d’énergie cette semaine.",
      "Réinvestissez l’argent économisé dans une expérience saine et joyeuse.",
      "En cas de symptômes physiques de sevrage, consultez toujours un médecin."
    ],
    "esT": "Inercia firme de cambio — Nuevo circuito de recompensa tomando fuerza",
    "esD": "Tu cerebro comprueba que noches más calmas traen mejor sueño y energía matinal.",
    "esS": "\"Cada mañana despejada confirma que mi nuevo ritmo de 2027 funciona.\"",
    "esL": [
      "Anota una mejora concreta de sueño o ánimo de esta semana.",
      "Destina parte de lo ahorrado a una experiencia agradable.",
      "Si notas síntomas físicos de abstinencia, consulta siempre a un profesional médico."
    ],
    "ptT": "Embalo firme no hábito — Novo ciclo de recompensa se firmando",
    "ptD": "Seu cérebro já associa noites mais calmas a sono fundo e manhãs com energia.",
    "ptS": "\"Cada manhã clara prova que meu ritmo de 2027 funciona.\"",
    "ptL": [
      "Anote um ganho claro de sono ou humor sentido nesta semana.",
      "Reinvista parte do valor economizado em uma experiência gostosa.",
      "Se houver sintomas físicos de abstinência, procure sempre orientação médica."
    ]
  }
};

  var STORAGE_KEY = "dopabrain_dry_jan_urge_2027_v1";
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
      window.gtag('event', "dry_jan_urge_2027_complete", {
        tool_slug: "dry-january-urge-surf-companion",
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
      var shareUrl = "https://dopabrain.com/portal/tools/dry-january-urge-surf-companion.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
      }
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute();
      var lk = locKey();
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "dry-january-urge-surf-companion",
        filename: "dopabrain-dry-january-urge-surf-companion-card.png",
        badge: "2027 JANUARY RESET • DRY JANUARY & 10-MIN URGE SURFER",
        headline: res.tier[lk + 'T'] || res.tier.enT,
        subtitle: t('meterLabel') + ': ' + res.pct + '%',
        metrics: [
          { label: 'Index', value: res.pct + '%' },
          { label: 'Mode', value: res.band.toUpperCase() }
        ],
        quote: res.tier[lk + 'S'] || res.tier.enS,
        accent: "#14b8a6",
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