/* First Monday of 2027 Back-to-Work Calm Re-Entry Plan
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "First Monday of 2027 Back-to-Work Calm Re-Entry Plan | DopaBrain",
    "metaDesc": "Dreading the first January workday, 300 unread emails, and post-holiday shock? Use a 2-hour Day-1 triage ramp and Sunday night calm anchor locally.",
    "kicker": "2027 JANUARY RE-ENTRY • FIRST MONDAY BACK-TO-WORK CALM PLAN",
    "heroTitle": "First Monday of 2027 Back-to-Work Calm Re-Entry Plan",
    "heroLead": "Dreading the first January workday, 300 unread emails, and post-holiday shock? Use a 2-hour Day-1 triage ramp and Sunday night calm anchor locally.",
    "chip1": "5 Re-Entry Shocks",
    "chip2": "2-Hour Day-1 Ramp",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • CHECK YOUR JANUARY BACK-TO-WORK DREAD SIGNALS (1 = READY, 5 = DREADING)",
    "step1Title": "What makes returning to full 2027 routine feel heaviest right now?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: My ONE non-negotiable Day-1 task (ignoring the rest until Tuesday) (100% local):",
    "ctaBtn": "Build My Calm January Re-Entry Plan",
    "resultBadge": "STEP 2 • YOUR CALM 2027 DAY-1 RE-ENTRY PROTOCOL",
    "noteTitle": "My Only Day-1 Must-Do",
    "meterLabel": "Re-Entry Composure Index",
    "scriptTitle": "Calm Boundary Message for Day-1 Inbox Overload",
    "stepsTitle": "3 Moves for a Zero-Panic First Workweek of 2027",
    "stickyTitle": "Map a realistic, low-stress first workweek of 2027",
    "stickySub": "Open the free Routine Planner",
    "stickyBtn": "Routine Planner →",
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
    "title": "2027 새해 첫 출근·복귀 증후군 완화 & 2시간 트리아지 플랜 | DopaBrain",
    "metaDesc": "연휴 뒤 300개 미확인 메일과 첫 월요일 부담을 2시간 최신순 트리아지와 일요일 앵커로 진정시킵니다.",
    "kicker": "2027 1월 복귀 · 새해 첫 출근·개학 증후군 완화 & 2시간 트리아지 플랜",
    "heroTitle": "2027 새해 첫 출근·복귀 증후군 완화 & 2시간 트리아지 플랜",
    "heroLead": "연휴 뒤 300개 미확인 메일과 첫 월요일 부담을 2시간 최신순 트리아지와 일요일 앵커로 진정시킵니다.",
    "chip1": "5가지 복귀 충격",
    "chip2": "첫날 2시간 램프",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 2027 첫 출근·복귀 불안 신호 점검 (1 = 여유, 5 = 매우 부담)",
    "step1Title": "연휴 뒤 2027년 일상·업무 복귀를 앞두고 가장 무겁게 느껴지는 부분은?",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
    "inputLabel": "선택: 첫 출근 날 딱 하나만 끝낼 핵심 업무 1가지 (나머지는 화요일로) (100% 로컬):",
    "ctaBtn": "내 1월 첫 출근 안정 플랜 보기",
    "resultBadge": "2단계 • 2027 새해 첫 주 부드러운 복귀 프로토콜",
    "noteTitle": "첫날 핵심 1가지",
    "meterLabel": "복귀 안정 지수",
    "scriptTitle": "첫날 메일·메신저 폭주 속 속도를 지키는 1문장",
    "stepsTitle": "2027년 첫 주를 패닉 없이 여는 3단계 복귀 전략",
    "stickyTitle": "2027년 첫 출근 주간 루틴을 무리 없이 설계해 볼까요?",
    "stickySub": "무료 루틴 플래너 열기",
    "stickyBtn": "루틴 플래너 →",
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
    "title": "2027节后首个周一复工减压与2小时清箱计划 | DopaBrain",
    "heroTitle": "2027节后首个周一复工减压与2小时清箱计划",
    "heroLead": "缓解元旦假期后复工焦虑与未读邮件堆压，本地定制温和第一周重启节奏。",
    "metaDesc": "缓解元旦假期后复工焦虑与未读邮件堆压，本地定制温和第一周重启节奏。"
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
    "title": "2027年仕事始め・休み明けブルー緩和＆2時間整理プラン | DopaBrain",
    "heroTitle": "2027年仕事始め・休み明けブルー緩和＆2時間整理プラン",
    "heroLead": "正月休み明けのメール山積みと初出社の重さを、2時間トリアージで穏やかに整えます。",
    "metaDesc": "正月休み明けのメール山積みと初出社の重さを、2時間トリアージで穏やかに整えます。"
  },
  "es": {
    "title": "Plan de Regreso Sereno al Primer Lunes Laboral de 2027 | DopaBrain",
    "metaDesc": "¿Temes el primer lunes de enero, 300 correos acumulados y el choque posvacacional? Bloquea 2 horas de triaje en el Día 1 y prepara tu domingo sin agobio.",
    "kicker": "REINICIO DE ENERO 2027 • PRIMER LUNES DE VUELTA",
    "heroTitle": "Plan para un Regreso Sereno al Trabajo en Enero 2027",
    "heroLead": "¿Pesa el primer día laboral de enero con bandeja llena y horario desfasado? Prepara un bloque privado de 2 horas para el Día 1 y un domingo sereno.",
    "chip1": "5 Choques de retorno",
    "chip2": "Rampa Día 1 de 2h",
    "chip3": "100% Privado (local)",
    "step1Badge": "PASO 1 • MIDE TU TENSIÓN ANTES DE VOLVER EN ENERO (1 = LISTO, 5 = PESADO)",
    "step1Title": "¿Qué hace más duro volver a la rutina completa de 2027 ahora?",
    "step1Sub": "Tus datos quedan 100% locales en tu navegador.",
    "inputLabel": "Opcional: Mi ÚNICA prioridad real del Día 1 (dejando el resto para el martes):",
    "ctaBtn": "Crear mi plan sereno de regreso",
    "resultBadge": "PASO 2 • TU PROTOCOLO SERENO PARA EL DÍA 1 DE 2027",
    "noteTitle": "Mi único imprescindible del Día 1",
    "meterLabel": "Índice de temple en el regreso",
    "scriptTitle": "Mensaje claro de límite ante avalancha en bandeja el Día 1",
    "stepsTitle": "3 pasos para una primera semana laboral de 2027 sin pánico",
    "stickyTitle": "Ordena una primera semana realista y con poco estrés para 2027",
    "stickySub": "Abre gratis el Planificador de Rutinas",
    "stickyBtn": "Planificador →",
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
    "title": "Plano Calmo de Retorno na Primeira Segunda de 2027 | DopaBrain",
    "metaDesc": "Receoso com a primeira segunda-feira de janeiro, 300 e-mails acumulados e choque pós-férias? Proteja um bloco de triagem de 2h no Dia 1 e acalme o domingo.",
    "kicker": "RETORNO DE JANEIRO 2027 • PRIMEIRA SEGUNDA DE VOLTA",
    "heroTitle": "Plano de Retorno Calmo ao Trabalho em Janeiro 2027",
    "heroLead": "A primeira segunda-feira de janeiro assusta com caixa cheia e sono atrasado? Garanta uma triagem de 2h protegida no Dia 1 e desacelere o domingo.",
    "chip1": "5 Choques de retorno",
    "chip2": "Rampa de 2h no Dia 1",
    "chip3": "100% Privado (local)",
    "step1Badge": "PASSO 1 • MEÇA SEU PESO AO VOLTAR EM JANEIRO (1 = PRONTO, 5 = TENSO)",
    "step1Title": "O que torna a volta à rotina completa de 2027 mais pesada agora?",
    "step1Sub": "Tudo fica 100% no navegador local.",
    "inputLabel": "Opcional: Minha ÚNICA tarefa indispensável no Dia 1 (o resto fica para terça):",
    "ctaBtn": "Gerar meu plano calmo de volta em janeiro",
    "resultBadge": "PASSO 2 • SEU PROTOCOLO DE RETORNO SEM PÂNICO EM 2027",
    "noteTitle": "Minha única prioridade do Dia 1",
    "meterLabel": "Índice de serenidade na volta",
    "scriptTitle": "Aviso calmo de triagem para caixa cheia no Dia 1",
    "stepsTitle": "3 atitudes para uma primeira semana de trabalho tranquila em 2027",
    "stickyTitle": "Organize uma primeira semana leve e realista em 2027",
    "stickySub": "Abra o Planejador de Rotina gratuito",
    "stickyBtn": "Planejador →",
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
    "title": "Ruhiger Arbeitsstart 2027 & Postfach-Triage-Plan | DopaBrain",
    "heroTitle": "Ruhiger Arbeitsstart 2027 & Postfach-Triage-Plan",
    "heroLead": "Starte nach den Feiertagen ohne Panik mit 2-Stunden-Triage und ruhigem Neujahrsmontag.",
    "metaDesc": "Starte nach den Feiertagen ohne Panik mit 2-Stunden-Triage und ruhigem Neujahrsmontag."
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
    "title": "Reprise Sereine du Travail — Premier Lundi 2027 | DopaBrain",
    "heroTitle": "Reprise Sereine du Travail — Premier Lundi 2027",
    "heroLead": "Surmontez le choc de rentrée et les e-mails accumulés avec un triage local de 2 heures.",
    "metaDesc": "Surmontez le choc de rentrée et les e-mails accumulés avec un triage local de 2 heures."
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
    "title": "Спокойный выход на работу — первый понедельник 2027 | DopaBrain",
    "heroTitle": "Спокойный выход на работу — первый понедельник 2027",
    "heroLead": "Смягчите шок после праздников с 2-часовой разборкой почты и плавным ритмом первой недели.",
    "metaDesc": "Смягчите шок после праздников с 2-часовой разборкой почты и плавным ритмом первой недели."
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
    "title": "2027 का पहला वर्किंग मंडे शांत री-एंट्री प्लान | DopaBrain",
    "heroTitle": "2027 का पहला वर्किंग मंडे शांत री-एंट्री प्लान",
    "heroLead": "छुट्टियों के बाद के इनबॉक्स और काम के तनाव को 2-घंटे के ट्राइएज से शांत करें।",
    "metaDesc": "छुट्टियों के बाद के इनबॉक्स और काम के तनाव को 2-घंटे के ट्राइएज से शांत करें।"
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
    "title": "Rencana Kembali Kerja Tenang — Senin Pertama 2027 | DopaBrain",
    "heroTitle": "Rencana Kembali Kerja Tenang — Senin Pertama 2027",
    "heroLead": "Atasi stres masuk kerja pascalibur & inbox menumpuk dengan triase 2 jam secara lokal.",
    "metaDesc": "Atasi stres masuk kerja pascalibur & inbox menumpuk dengan triase 2 jam secara lokal."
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
    "title": "2027 İlk İş Günü Sakin Dönüş ve 2 Saatlik Triyaj Planı | DopaBrain",
    "heroTitle": "2027 İlk İş Günü Sakin Dönüş ve 2 Saatlik Triyaj Planı",
    "heroLead": "Tatil sonrası e-posta yığınını ve ilk hafta stresini 2 saatlik sakin planla yönetin.",
    "metaDesc": "Tatil sonrası e-posta yığınını ve ilk hafta stresini 2 saatlik sakin planla yönetin."
  }
};

  var AXES = [
  {
    "id": "inbox_avalanche",
    "en": "Inbox Avalanche Dread — Imagining hundreds of holiday messages demanding instant replies",
    "ko": "받은편지함 폭주 공포 — 연휴 동안 쌓인 메시지에 즉시 답해야 할 것 같은 압박",
    "zh": "收件箱雪崩恐惧 — 脑补假期堆积的几百条消息全都等着秒回",
    "ja": "受信トレイ雪崩恐怖 — 連休中に溜まった大量の連絡へ即返信せねばと焦る",
    "de": "Postfach-Lawinenangst — Hunderte Feiertagsnachrichten im Kopf, die sofortige Antworten fordern",
    "fr": "Angoisse de l’avalanche d’e-mails — Imaginer des centaines de messages exigeant une réponse immédiate",
    "es": "Temor a la avalancha de correos — Imaginar cientos de mensajes exigiendo respuesta ya",
    "pt": "Avalanche na caixa de entrada — Imaginar centenas de mensagens pedindo resposta na hora"
  },
  {
    "id": "sleep_shift_shock",
    "en": "Holiday Sleep Shift — Staying up 2 hours later during the break and fearing the 7 AM alarm",
    "ko": "연휴 수면 시차 — 늦게 자고 늦게 일어나다 첫날 7시 알람이 두려움",
    "zh": "假期睡眠时差冲击 — 放假晚睡两小时，一想到周一早七点闹钟就发怵",
    "ja": "連休の睡眠時差ショック — 2時間夜更かしが続いた後の朝7時アラームが怖い",
    "de": "Feiertags-Schlafversatz — Zwei Stunden später geschlafen und Angst vor dem 7-Uhr-Wecker",
    "fr": "Choc de décalage de sommeil — Couchers tardifs des vacances et peur du réveil à 7h",
    "es": "Desfase de sueño — Haberse dormido 2 horas más tarde y temer el despertador a las 7 AM",
    "pt": "Fuso do recesso — Dormido 2h mais tarde na folga e temer o alarme das 7h"
  },
  {
    "id": "jan_mega_expectations",
    "en": "Week-1 Hero Syndrome — Expecting yourself to operate at 110% output on Day 1",
    "ko": "첫 주 완벽주의 — 첫 출근 날부터 110% 최대 효율을 내야 한다는 부담",
    "zh": "首周英雄综合征 — 要求自己开工第一天就拿出 110% 满格输出",
    "ja": "初週ヒーロー症候群 — 仕事始め初日から110%の最高効率を出さねばと思う",
    "de": "Woche-1-Heldensyndrom — Erwartung, am allerersten Tag sofort 110 % Leistung zu liefern",
    "fr": "Syndrome du héros semaine 1 — Vouloir tourner à 110 % dès le tout premier jour",
    "es": "Síndrome del héroe — Exigirte rendir al 110% desde el primer día",
    "pt": "Síndrome de herói da 1ª semana — Cobrar 110% de entrega logo no Dia 1"
  },
  {
    "id": "meeting_pack",
    "en": "Wall-to-Wall Kickoffs — Calendar packed with Q1 kickoff meetings leaving zero catch-up time",
    "ko": "킥오프 회의 과밀 — 1분기 회의가 빼곡해 정작 정리할 시간이 없음",
    "zh": "连环启动会轰炸 — 日历被 Q1 启动会塞满，根本没空整理工作",
    "ja": "キックオフ会議詰め込み — Q1会議だらけで肝心の整理時間がゼロ",
    "de": "Dichte Kickoff-Wand — Kalender voller Q1-Meetings ohne eine Minute zum Aufholen",
    "fr": "Tunnel de réunions de rentrée — Agenda saturé de kickoffs T1 sans créneau de tri",
    "es": "Agenda llena de arranques — Reuniones pegadas desde primera hora sin margen para ordenar",
    "pt": "Agenda socada de alinhamentos — Reuniões de abertura sem tempo para organizar pendências"
  },
  {
    "id": "sunday_dread_spike",
    "en": "First-Sunday Scaries — Tight chest on Sunday afternoon before the year officially starts",
    "ko": "새해 첫 일요일 블루 — 출근 전날 오후부터 가슴이 답답하고 잠이 안 옴",
    "zh": "新年首个周日焦虑 — 周日下午起胸口发紧，想到新一年正式开工就失眠",
    "ja": "新年初のサザエさん症候群 — 日曜午後から胸が重く眠れなくなる",
    "de": "Erster Sonntags-Blues — Enge in der Brust am Sonntagnachmittag vor dem Jahresstart",
    "fr": "Blues du premier dimanche — Poitrine serrée dimanche après-midi avant la reprise officielle",
    "es": "Nudo del primer domingo — Presión en el pecho la tarde anterior a empezar el año",
    "pt": "Aperto no 1º domingo — Tensão na tarde de domingo antes de o ano começar de verdade"
  }
];

  var TIERS = {
  "low": {
    "enT": "High Re-Entry Shock — Block a 2-Hour Private Triage Window & Aim for 70% Day-1 Pace",
    "koT": "복귀 충격 높음 — 첫날 오전 2시간 정리 블록을 잠그고 70% 속도로 시동을 거세요",
    "enD": "Trying to clear 2 weeks of messages by noon burns your January battery on Day 1. Protect a 2-hour newest-first triage block and treat Monday as a warm-up ramp.",
    "koD": "첫날 오전 안에 모든 걸 해결하려 하면 1월 에너지를 하루 만에 다 써 버립니다. 최신순 2시간 트리아지 블록을 걸고 월요일은 워밍업 날로 잡으세요.",
    "enS": "\"Happy New Year! I’m triaging holiday messages this morning and will follow up with full details on non-urgent items by Wednesday.\"",
    "koS": "\"새해 복 많이 받으세요! 오늘 오전은 연휴 기간 안건을 우선순위별로 정리 중이며, 시급하지 않은 건은 수요일까지 순차적으로 회신드리겠습니다.\"",
    "enL": [
      "Block 9:00–11:00 AM on your calendar as \"Q1 Triage\" before answering anything.",
      "Read your inbox NEWEST-FIRST (half of older threads already resolved themselves).",
      "Prepare clothes, bag, and a 3-line Monday note on Sunday afternoon, then close work thoughts completely."
    ],
    "koL": [
      "첫날 오전 9~11시를 캘린더에 \"1분기 우선순위 정리\"로 먼저 잠가 두세요.",
      "이메일·메신저는 오래된 글이 아니라 \"최신순\"으로 읽으세요(옛 스레드 절반은 이미 해결됐습니다).",
      "일요일 오후에 월요일 3줄 메모와 준비물만 챙기고 저녁엔 업무 생각을 완전히 닫으세요."
    ],
    "zhT": "复工冲击高 — 先锁定上午 2 小时私密分拣时段，首日按 70% 节奏启动",
    "zhD": "想在首日中午前清空两周积累的消息，会在第一天就把一月电量烧光。锁住 2 小时按“最新优先”分拣，把周一当作温柔预热坡道。",
    "zhS": "“新年好！今天上午我正按优先级梳理假期消息，非紧急事项会在周三前逐一详复。”",
    "zhL": [
      "在回复任何消息前，先把日历上午 9:00–11:00 锁为“Q1 优先级分拣”。",
      "邮件与消息按“最新优先”倒序看（旧对话里一半问题其实已经自行解决）。",
      "周日下午备好衣物和 3 行周一备忘，随后彻底关闭工作思绪。"
    ],
    "jaT": "復帰ショック大 — 初日午前2時間の整理ブロックを死守し70%運転で始動",
    "jaD": "初日午前中に2週間分の連絡を全処理しようとすると1月の体力が初日で尽きます。新着順2時間のトリアージ枠をロックし、月曜は助走日にしましょう。",
    "jaS": "「あけましておめでとうございます！本日午前は休暇中の案件を優先度整理しており、急ぎ以外の件は水曜までに順次お返事します。」",
    "jaL": [
      "返信を始める前に初日9:00〜11:00を「Q1トリアージ」としてカレンダー確保する。",
      "メールやチャットは古い順ではなく「新着順」で読む（古い話題の半分は解決済み）。",
      "日曜午後に月曜の3行メモと持ち物だけ整え、夜は仕事思考を完全に閉じる。"
    ],
    "deT": "Hoher Wiedereinstiegsschock — 2-Stunden-Triage blocken & Tag 1 mit 70 % Tempo fahren",
    "deD": "Zwei Wochen Nachrichten bis mittags abarbeiten zu wollen, brennt deine Januar-Batterie an Tag 1 leer. Schütze 2 Stunden Neueste-zuerst-Triage und behandle Montag als Aufwärmrampe.",
    "deS": "„Frohes neues Jahr! Ich sortiere heute Vormittag die Feiertagsnachrichten und melde mich zu nicht dringenden Punkten bis Mittwoch ausführlich.“",
    "deL": [
      "9:00–11:00 Uhr als „Q1-Triage“ im Kalender blocken, bevor du irgendetwas beantwortest.",
      "Postfach NEUESTE-ZUERST lesen (die Hälfte älterer Threads hat sich längst erledigt).",
      "Sonntagnachmittag Kleidung, Tasche und 3-Zeilen-Notiz richten – dann komplett abschalten."
    ],
    "frT": "Choc de reprise élevé — Bloquez 2h de tri privé et visez 70 % d’allure lundi",
    "frD": "Vouloir vider deux semaines de messages avant midi grille votre batterie de janvier dès le jour 1. Protégez un bloc de tri de 2h en commençant par les plus récents.",
    "frS": "« Bonne année ! Je trie les messages de fin d’année ce matin et je vous répondrai en détail sur les sujets non urgents d’ici mercredi. »",
    "frL": [
      "Bloquez 9h–11h en « Tri T1 » dans votre agenda avant toute réponse.",
      "Lisez votre boîte des PLUS RÉCENTS aux plus anciens (la moitié des vieux fils est déjà réglée).",
      "Préparez tenue, sac et 3 priorités dimanche après-midi, puis fermez le dossier travail."
    ],
    "esT": "Choque alto de regreso — Bloquea 2 horas de triaje privado y apunta al 70% el Día 1",
    "esD": "Intentar vaciar dos semanas de correos antes de comer quema tu batería el primer día. Protege 2 horas leyendo de lo más reciente a lo viejo y trata el lunes como rampa de encendido.",
    "esS": "\"¡Feliz Año! Hoy por la mañana estoy ordenando mensajes pendientes y respondo con detalle los temas no urgentes antes del miércoles.\"",
    "esL": [
      "Bloquea 9:00–11:00 AM en tu agenda como \"Triaje Q1\" antes de contestar nada.",
      "Lee la bandeja DE LO MÁS NUEVO A LO ANTIGUO (la mitad de hilos viejos ya se resolvieron solos).",
      "Deja listos ropa, mochila y 3 líneas de arranque el domingo tarde y desconecta del todo."
    ],
    "ptT": "Choque alto de retorno — Bloqueie 2h de triagem privada e mire 70% de ritmo no Dia 1",
    "ptD": "Tentar zerar duas semanas de mensagens até meio-dia queima sua energia já na estreia. Reserve 2 horas lendo dos mais novos para os antigos e trate a segunda como aquecimento.",
    "ptS": "\"Feliz Ano Novo! Estou fazendo triagem das mensagens acumuladas hoje de manhã e retorno detalhes dos itens não urgentes até quarta.\"",
    "ptL": [
      "Trave 9h–11h na agenda como \"Triagem Q1\" antes de sair respondendo tudo.",
      "Leia a caixa de entrada DO MAIS RECENTE PARA O ANTIGO (metade já se resolveu sozinha).",
      "Deixe roupa, mochila e 3 linhas do Dia 1 prontas na tarde de domingo e feche o assunto trabalho."
    ]
  },
  "mid": {
    "enT": "Normal Transition Jitters — Ease Your Clock 30 Min Earlier & Cap Monday at 3 Priorities",
    "koT": "자연스러운 복귀 긴장 — 취침을 30분만 당기고 월요일 핵심은 3개로 제한하세요",
    "enD": "A gentle Sunday wind-down and a short 3-item Monday list turn first-week nerves into steady rhythm.",
    "koD": "일요일 밤 부드러운 이완과 월요일 핵심 3개 리스트만으로 첫 주 긴장이 차분한 리듬으로 바뀝니다.",
    "enS": "\"Monday is for orientation and clarity—not solving all of Q1 in 8 hours.\"",
    "koS": "\"월요일은 1분기 전체를 끝내는 날이 아니라, 방향을 정렬하고 시동을 거는 날이다.\"",
    "enL": [
      "Start winding down 30 minutes earlier the night before.",
      "Pick 1 small win you can finish before lunch on Day 1.",
      "Keep Monday evening light with a cozy meal and zero overtime."
    ],
    "koL": [
      "전날 밤 취침 준비만 30분 앞당겨 주세요.",
      "첫날 점심 전에 끝낼 수 있는 작은 완료 과제 1개를 먼저 처리하세요.",
      "첫 출근 저녁은 야근 없이 가볍고 편안한 휴식으로 마무리하세요."
    ],
    "zhT": "正常过渡微紧张 — 提前 30 分钟准备入睡，周一上限只留 3 件要事",
    "zhD": "周日晚的温和放松加上精简的周一三项清单，能把首周紧张转化为平稳节律。",
    "zhS": "“周一是校准方向与热身的日子，不是 8 小时内解决整个第一季度的日子。”",
    "zhL": [
      "复工前一晚提前 30 分钟启动睡前放松。",
      "第一天挑 1 件午饭前就能完成的小胜任务先拿下。",
      "周一晚上坚决不加班，吃顿舒服的晚餐轻盈收尾。"
    ],
    "jaT": "自然な復帰前の緊張 — 就寝準備を30分早め月曜の核心を3件に絞る",
    "jaD": "日曜夜の穏やかなクールダウンと月曜3項目の絞り込みで、初週の緊張が安定したリズムへ変わります。",
    "jaS": "「月曜はQ1すべてを終える日ではなく、向きを整えてエンジンを温める日。」",
    "jaL": [
      "前夜の就寝ルーティンを30分だけ前倒しする。",
      "初日の昼前に完了できる小さな達成タスクを1つ選ぶ。",
      "月曜の夜は残業ゼロで温かい食事と軽い休息に充てる。"
    ],
    "deT": "Normale Übergangsnervosität — 30 Min. früher abschalten & Montag auf 3 Punkte deckeln",
    "deD": "Ein sanfter Sonntagabend und eine kurze 3-Punkte-Liste verwandeln Startnervosität in ruhigen Takt.",
    "deS": "„Montag dient der Orientierung – nicht dazu, ganz Q1 in 8 Stunden zu lösen.“",
    "deL": [
      "Am Vorabend 30 Minuten früher mit dem Abschalten beginnen.",
      "Einen kleinen Erfolg wählen, den du an Tag 1 vor dem Mittag abschließt.",
      "Montagabend leicht halten – gemütliches Essen, keine Überstunden."
    ],
    "frT": "Tracas de transition normaux — Couchez-vous 30 min plus tôt et limitez lundi à 3 priorités",
    "frD": "Un dimanche soir apaisé et une liste de 3 priorités transforment le stress de rentrée en rythme fluide.",
    "frS": "« Lundi sert à s’orienter et lancer la machine, pas à boucler tout le T1 en 8 heures. »",
    "frL": [
      "Démarrez votre sas de détente 30 minutes plus tôt la veille.",
      "Choisissez une petite victoire faisable avant le déjeuner du jour 1.",
      "Gardez lundi soir léger, sans heures supplémentaires."
    ],
    "esT": "Nervios normales de transición — Adelanta el sueño 30 min y limita el lunes a 3 metas",
    "esD": "Un cierre suave el domingo y una lista corta de 3 puntos convierten la tensión en ritmo estable.",
    "esS": "\"El lunes es para orientarse con claridad, no para resolver todo el trimestre en 8 horas.\"",
    "esL": [
      "Inicia tu cierre nocturno 30 minutos antes la víspera.",
      "Elige 1 logro corto para completar antes de almorzar.",
      "Mantén la tarde del lunes liviana y sin horas extra."
    ],
    "ptT": "Frio normal de transição — Antecipe 30 min do sono e limite segunda a 3 metas",
    "ptD": "Desacelerar no domingo e fechar uma lista curta de 3 prioridades dá ritmo rápido.",
    "ptS": "\"Segunda serve para orientação e clareza — não para entregar todo o trimestre em 8 horas.\"",
    "ptL": [
      "Comece a desligar as luzes 30 minutos mais cedo na véspera.",
      "Escolha 1 vitória pequena para finalizar antes do almoço no Dia 1.",
      "Deixe segunda à noite leve e sem hora extra."
    ]
  },
  "high": {
    "enT": "Smooth 2027 Launch — Calm Pace & Clear First-Week Boundaries",
    "koT": "부드러운 2027 출발 — 여유 있는 속도와 명확한 첫 주 경계",
    "enD": "You have realistic expectations for Week 1. Keep your focus blocks protected as Q1 ramps up.",
    "koD": "첫 주에 대한 현실적인 기대치와 경계선이 잘 잡혀 있습니다.",
    "enS": "\"Steady ramp beats frantic sprint—this is how I pace all of 2027.\"",
    "koS": "\"조급한 질주보다 꾸준한 가속이 2027년 전체를 이긴다.\"",
    "enL": [
      "Keep 2 focus blocks on your calendar for Week 1.",
      "Celebrate getting back into flow smoothly.",
      "Check in with your energy on Wednesday afternoon."
    ],
    "koL": [
      "첫 주 캘린더에 집중 블록 2개를 미리 확보하세요.",
      "무사히 리듬에 올라탄 자신을 가볍게 격려하세요.",
      "수요일 오후에 체력 게이지를 한 번 점검하세요."
    ],
    "zhT": "丝滑开启 2027 — 从容配速与清晰的首周边界",
    "zhD": "你对首周有务实的预期。随着 Q1 提速，继续护好你的深度专注时段。",
    "zhS": "“稳步提速胜过慌乱冲刺——这就是我 2027 全年的配速方式。”",
    "zhL": [
      "在首周日历上预先保留 2 个深度专注区块。",
      "轻快庆祝自己顺利进入工作心流。",
      "周三下午回头检查一次自己的精力槽。"
    ],
    "jaT": "滑らかな2027スタート — 余裕あるペースと明確な初週の境界線",
    "jaD": "初週への現実的な見通しが整っています。Q1が加速しても集中ブロックを守り続けましょう。",
    "jaS": "「焦る全力疾走より安定した加速が2027年全体を制する。」",
    "jaL": [
      "初週のカレンダーに集中ブロックを2つ確保しておく。",
      "スムーズに流れへ乗れた自分を軽くねぎらう。",
      "水曜午後にエネルギー残量を一度点検する。"
    ],
    "deT": "Sanfter 2027-Start — Ruhiges Tempo & klare Grenzen in Woche 1",
    "deD": "Du hast realistische Erwartungen an Woche 1. Schütze deine Fokusblöcke, wenn Q1 anzieht.",
    "deS": "„Stetiges Hochfahren schlägt hektischen Sprint – so takte ich mein ganzes 2027.“",
    "deL": [
      "Zwei Fokusblöcke für Woche 1 im Kalender sichern.",
      "Den glatten Wiedereinstieg kurz würdigen.",
      "Am Mittwochnachmittag kurz das eigene Energielevel prüfen."
    ],
    "frT": "Lancement 2027 fluide — Allure sereine et limites claires dès la semaine 1",
    "frD": "Vos attentes pour la semaine 1 sont réalistes. Continuez de protéger vos créneaux de concentration.",
    "frS": "« Une montée en puissance régulière bat toujours le sprint paniqué. »",
    "frL": [
      "Protégez 2 blocs de concentration dans votre agenda cette semaine.",
      "Savourez cette reprise en douceur.",
      "Faites un point sur votre niveau d’énergie mercredi après-midi."
    ],
    "esT": "Arranque sereno 2027 — Ritmo realista y límites claros en semana 1",
    "esD": "Tienes expectativas equilibradas para empezar el año. Cuida tus bloques de foco.",
    "esS": "\"Una rampa constante supera a una carrera frenética: así ritmo todo 2027.\"",
    "esL": [
      "Reserva 2 bloques fijos de concentración en la primera semana.",
      "Celebra volver al flujo sin apuros.",
      "Revisa tu nivel de energía el miércoles por la tarde."
    ],
    "ptT": "Largada tranquila em 2027 — Ritmo equilibrado na semana 1",
    "ptD": "Suas expectativas para a retomada estão saudáveis. Proteja seus blocos de foco.",
    "ptS": "\"Subida constante vence arranque desesperado — é assim que doso 2027 inteiro.\"",
    "ptL": [
      "Mantenha 2 blocos de foco na agenda da semana 1.",
      "Comemore retomar o ritmo sem desespero.",
      "Cheque sua energia na quarta à tarde."
    ]
  }
};

  var STORAGE_KEY = "dopabrain_jan_reentry_2027_v1";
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
      window.gtag('event', "jan_reentry_2027_complete", {
        tool_slug: "january-back-to-work-sunday-reset",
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
      var shareUrl = "https://dopabrain.com/portal/tools/january-back-to-work-sunday-reset.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
      }
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute();
      var lk = locKey();
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "january-back-to-work-sunday-reset",
        filename: "dopabrain-january-back-to-work-sunday-reset-card.png",
        badge: "2027 JANUARY RE-ENTRY • FIRST MONDAY BACK-TO-WORK CALM PLAN",
        headline: res.tier[lk + 'T'] || res.tier.enT,
        subtitle: t('meterLabel') + ': ' + res.pct + '%',
        metrics: [
          { label: 'Index', value: res.pct + '%' },
          { label: 'Mode', value: res.band.toUpperCase() }
        ],
        quote: res.tier[lk + 'S'] || res.tier.enS,
        accent: "#0ea5e9",
        accent2: "#14b8a6"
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