/* Caregiver Exhaustion & Respite Support Planner
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "Caregiver Exhaustion & Respite Support Planner | DopaBrain",
    "metaDesc": "Caring for a parent, child, or partner while running on fumes and feeling guilty whenever you rest? Check 5 caregiver burnout loads locally and draft one concrete respite ask.",
    "kicker": "CAREGIVER FATIGUE • SUSTAINABLE RESPITE",
    "heroTitle": "Caregiver Exhaustion & Respite Support Planner",
    "heroLead": "Caring for a parent, child, or partner while running on fumes and feeling guilty whenever you rest? Check 5 caregiver burnout loads locally and draft one concrete respite ask.",
    "chip1": "5 Caregiver Loads",
    "chip2": "Concrete Ask Script",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • CHECK YOUR CURRENT CAREGIVING LOAD (1 = SUPPORTED, 5 = SOLO OVERLOAD)",
    "step1Title": "Which invisible caregiving demands are weighing heaviest right now?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: One specific task (groceries, 1-hour sit, phone call) I can delegate this week (100% local):",
    "ctaBtn": "Build My Caregiver Respite Plan",
    "resultBadge": "STEP 2 • YOUR GUILT-FREE CAREGIVER SUSTAINABILITY PLAN",
    "noteTitle": "One Concrete Task to Hand Off This Week",
    "meterLabel": "Caregiver Sustainability Reserve",
    "scriptTitle": "Specific, Easy-to-Say-Yes Respite Request",
    "stepsTitle": "3 Sustainable Moves to Protect the Caregiver",
    "stickyTitle": "Want to check your body’s hidden chronic stress load?",
    "stickySub": "Take the free 60-second Stress Check next",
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
    "savedCard": "1080×1920 PNG Summary Card saved!",
    "cardIdxLabel": "Index",
    "cardModeLabel": "Mode"
  },
  "ko": {
    "title": "돌봄·간병 피로 점검 & 죄책감 없는 휴식 플래너 | DopaBrain",
    "metaDesc": "부모님·아이·가족을 돌보느라 정작 내 에너지가 바닥났는데 쉬면 죄책감이 드나요? 5가지 돌봄 소진 부하를 비공개로 점검하고 현실적인 도움 요청 문장을 준비하세요.",
    "kicker": "돌봄 피로·간병 소진 점검 · 지속 가능 휴식 플랜",
    "heroTitle": "돌봄·간병 피로 점검 & 죄책감 없는 휴식 플래너",
    "heroLead": "부모님·아이·가족을 돌보느라 정작 내 에너지가 바닥났는데 쉬면 죄책감이 드나요? 5가지 돌봄 소진 부하를 비공개로 점검하고 현실적인 도움 요청 문장을 준비하세요.",
    "chip1": "5가지 돌봄 부하",
    "chip2": "구체적 도움 요청",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 현재 돌봄 부담 점검 (1 = 여유 있음, 5 = 혼자 과부하)",
    "step1Title": "지금 돌봄 과정에서 나를 가장 지치게 하는 보이지 않는 부담은?",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
    "inputLabel": "선택: 이번 주 가족·지인·서비스에 맡길 수 있는 구체적 일 1가지 (100% 로컬):",
    "ctaBtn": "내 돌봄 휴식·도움 요청 플랜 보기",
    "resultBadge": "2단계 • 죄책감 없는 지속 가능 돌봄 회복 플랜",
    "noteTitle": "이번 주 나누어 맡길 구체적 항목 1가지",
    "meterLabel": "돌봄 지속 가능 에너지 지수",
    "scriptTitle": "상대가 바로 수락하기 쉬운 구체적 도움 요청 멘트",
    "stepsTitle": "돌보는 나 자신을 지키기 위한 3가지 현실 단계",
    "stickyTitle": "돌봄 속에 누적된 나의 전반적인 스트레스 지수도 점검해 볼까요?",
    "stickySub": "무료 60초 스트레스 체크로 현재 회복 필요도 확인하기",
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
    "savedCard": "1080×1920 요약 카드를 저장했습니다!",
    "cardIdxLabel": "지수",
    "cardModeLabel": "단계"
  },
  "zh": {
    "title": "照护者疲惫与无愧疚喘息支持规划 | DopaBrain",
    "heroTitle": "照护者疲惫与喘息支持规划师",
    "heroLead": "一边独力照料父母、孩子或家人已经撑到快熄火，却连歇一小时都觉得有负罪感？在本地评估 5 大隐形重担，拟定一条具体好开口的周度喘息委托。",
    "back": "← 心理健康实验室",
    "chip3": "100% 本地隐私",
    "skip": "跳至工具正文",
    "langLabel": "语言：",
    "resetBtn": "重置",
    "storyBtn": "保存 1080×1920 总结卡片 (PNG)",
    "copyBtn": "复制脚本",
    "shareBtn": "分享工具",
    "faqTitle": "常见问题解答",
    "refTitle": "心理学框架与参考文献",
    "discTitle": "编辑与自我反思声明：",
    "discText": "本交互工作区为教育性自我反思工具，不构成临床诊断或医疗治疗。",
    "privacy": "隐私政策",
    "terms": "使用条款",
    "copied": "已复制定制方案脚本！",
    "shared": "已复制工具链接！",
    "savedCard": "已保存 1080×1920 PNG 卡片！",
    "cardIdxLabel": "指数",
    "cardModeLabel": "模式",
    "metaDesc": "照顾年迈父母、孩子或伴侣已经耗空精力，却一停下来休息就内心愧疚？本地评估 5 项隐形照护负担，写下一条具体且别人易接手的求助请求。",
    "kicker": "照护倦怠缓冲 • 可持续喘息支持",
    "chip1": "5 大照护重担",
    "chip2": "具体求助话术",
    "step1Badge": "第 1 步 • 评估近期照护负荷（1 = 有支援，5 = 独自过载）",
    "step1Title": "照顾家人的过程里，此刻哪几份隐形消耗压得你最重？",
    "step1Sub": "所有评分与私人备注 100% 仅保存在本地浏览器，绝不外泄。",
    "inputLabel": "选填：这周我能分出去的 1 件具体小事（买菜、照看 1 小时或代打电话）（100% 本地）：",
    "ctaBtn": "生成我的照护喘息支持计划",
    "resultBadge": "第 2 步 • 你的无负罪感可持续照护方案",
    "noteTitle": "本周准备分出去的 1 件具体事务",
    "meterLabel": "照护可持续能量余量",
    "scriptTitle": "具体清晰、对方很容易点头答应的求助表达",
    "stepsTitle": "守护“照护者本人”的 3 项可持续行动",
    "stickyTitle": "想连同身体长期积累的慢性应激负荷一起检测吗？",
    "stickySub": "打开免费 60 秒整体压力测试",
    "stickyBtn": "压力检测 →"
  },
  "ja": {
    "title": "介護・ケア疲れチェック＆罪悪感ゼロの休息設計 | DopaBrain",
    "heroTitle": "介護・ケア疲れ＆レスパイト支援設計",
    "heroLead": "家族のお世話で心身が限界に近いのに、自分が休むと申し訳なさを感じますか？5つのケア負担をローカルで整理し、角を立てずに1つだけ任せる依頼文を作りましょう。",
    "back": "← メンタルウェルネス・ラボ",
    "chip3": "100% ローカル非公開",
    "skip": "ツール本文へ",
    "langLabel": "言語:",
    "resetBtn": "リセット",
    "storyBtn": "1080×1920 要約カード保存 (PNG)",
    "copyBtn": "文面をコピー",
    "shareBtn": "ツールを共有",
    "faqTitle": "よくある質問",
    "refTitle": "心理学フレームワーク・参考文献",
    "discTitle": "編集および自己省察に関する注記:",
    "discText": "本ツールは教育目的の自己省察ワークスペースであり、臨床診断や医療行為ではありません。",
    "privacy": "プライバシーポリシー",
    "terms": "利用規約",
    "copied": "カスタム文面をコピーしました！",
    "shared": "ツールリンクをコピーしました！",
    "savedCard": "1080×1920 PNG カードを保存しました！",
    "cardIdxLabel": "指数",
    "cardModeLabel": "モード",
    "metaDesc": "親・子ども・家族のケアでエネルギーが枯渇しているのに休むと罪悪感が湧きますか？5つの見えないケア負担を点検し、相手が引き受けやすい具体的な助けの頼み方を作成します。",
    "kicker": "ケア疲労ケア • 持続可能なレスパイト",
    "chip1": "5つのケア負担",
    "chip2": "具体的な依頼文",
    "step1Badge": "STEP 1 • 現在のケア負荷をチェック（1 = 支えあり、5 = 孤立過負荷）",
    "step1Title": "今、お世話の中で最も重くのしかかっている見えない負担は何ですか？",
    "step1Sub": "回答とメモはブラウザ内のみに保存され、外部には一切送信されません。",
    "inputLabel": "任意：今週だれかに任せられそうな具体的タスク1つ（買い物・1時間見守り・電話連絡）（100% ローカル）：",
    "ctaBtn": "ケア休息＆サポート計画を作成",
    "resultBadge": "STEP 2 • 罪悪感を手放す持続可能ケア計画",
    "noteTitle": "今週手渡す具体的なタスク1つ",
    "meterLabel": "ケア継続エネルギー余力",
    "scriptTitle": "相手が「いいよ」と言いやすい具体的お願いフレーズ",
    "stepsTitle": "支えるあなた自身を守る 3 つの現実的ステップ",
    "stickyTitle": "介護や育児で積み上がった慢性ストレス全体も確認しますか？",
    "stickySub": "無料60秒のストレスチェックで現在地を把握",
    "stickyBtn": "ストレスチェック →"
  },
  "es": {
    "skip": "Ir a la herramienta",
    "back": "← Wellness Lab",
    "langLabel": "Idioma:",
    "resetBtn": "Reiniciar",
    "storyBtn": "Guardar tarjeta resumen 1080×1920 (PNG)",
    "copyBtn": "Copiar frase",
    "shareBtn": "Compartir herramienta",
    "faqTitle": "Preguntas frecuentes",
    "refTitle": "Marcos psicológicos y referencias",
    "discTitle": "Aviso editorial de autorreflexión:",
    "discText": "Este espacio interactivo es una herramienta educativa de autorreflexión, no diagnóstico clínico ni tratamiento médico.",
    "privacy": "Privacidad",
    "terms": "Términos",
    "copied": "¡Frase copiada!",
    "shared": "¡Enlace copiado!",
    "savedCard": "¡Tarjeta PNG 1080×1920 guardada!",
    "cardIdxLabel": "Índice",
    "cardModeLabel": "Modo",
    "title": "Planificador de Respiro y Apoyo para Cuidadores | DopaBrain",
    "heroTitle": "Planificador de Agotamiento y Respiro para Cuidadores",
    "heroLead": "¿Cuidando a padres, hijos o pareja casi en reserva y sintiendo culpa cada vez que paras? Audita 5 cargas en local y prepara un pedido de relevo fácil de aceptar.",
    "metaDesc": "¿Cuidando a un familiar sin reservas y con culpa al descansar? Evalúa 5 cargas del cuidador en local y redacta una petición concreta de relevo.",
    "kicker": "DESGASTE DEL CUIDADOR • RESPIRO SOSTENIBLE",
    "chip1": "5 Cargas de Cuidado",
    "chip2": "Pedido Concreto",
    "chip3": "100 % Privado (Local)",
    "step1Badge": "PASO 1 • MIDE TU CARGA ACTUAL DE CUIDADO (1 = APOYADO, 5 = SOBRECARGA SOLO)",
    "step1Title": "¿Qué exigencias invisibles del cuidado pesan más ahora mismo?",
    "step1Sub": "Tus respuestas quedan 100 % privadas en tu navegador; ningún dato personal sale de aquí.",
    "inputLabel": "Opcional: Una tarea concreta (compras, 1 hora de relevo, llamada) que puedo delegar esta semana (100 % local):",
    "ctaBtn": "Crear Plan de Respiro del Cuidador",
    "resultBadge": "PASO 2 • TU PLAN SOSTENIBLE Y SIN CULPA PARA CUIDAR",
    "noteTitle": "Una Tarea Concreta para Delegar Esta Semana",
    "meterLabel": "Reserva Sostenible del Cuidador",
    "scriptTitle": "Petición de Relevo Clara y Fácil de Aceptar",
    "stepsTitle": "3 Pasos Sostenibles para Proteger a Quien Cuida",
    "stickyTitle": "¿Quieres revisar la carga de estrés crónico en tu cuerpo?",
    "stickySub": "Haz después el Test gratuito de Estrés (60 segundos)",
    "stickyBtn": "Test Estrés →"
  },
  "pt": {
    "skip": "Ir para a ferramenta",
    "back": "← Wellness Lab",
    "langLabel": "Idioma:",
    "resetBtn": "Redefinir",
    "storyBtn": "Salvar card resumo 1080×1920 (PNG)",
    "copyBtn": "Copiar frase",
    "shareBtn": "Compartilhar",
    "faqTitle": "Perguntas frequentes",
    "refTitle": "Referências psicológicas",
    "discTitle": "Aviso editorial de autorreflexão:",
    "discText": "Este espaço interativo é uma ferramenta educativa de autorreflexão, não diagnóstico clínico ou tratamento médico.",
    "privacy": "Privacidade",
    "terms": "Termos",
    "copied": "Frase copiada!",
    "shared": "Link copiado!",
    "savedCard": "Card PNG 1080×1920 salvo!",
    "cardIdxLabel": "Índice",
    "cardModeLabel": "Modo",
    "title": "Planejador de Exaustão e Respiro para Cuidadores | DopaBrain",
    "heroTitle": "Planejador de Esgotamento e Respiro para Cuidadores",
    "heroLead": "Cuidando de alguém querido no limite das forças e com culpa toda vez que descansa? Avalie 5 pesos localmente e prepare um pedido concreto de revezamento.",
    "metaDesc": "Cuidando de pais, filhos ou parceiro quase sem reservas e com culpa ao descansar? Avalie 5 sobrecargas localmente e monte um pedido concreto de apoio.",
    "kicker": "FADIGA DO CUIDADOR • RESPIRO SUSTENTÁVEL",
    "chip1": "5 Cargas do Cuidado",
    "chip2": "Pedido Objetivo",
    "chip3": "100 % Privado (Local)",
    "step1Badge": "PASSO 1 • AVALIE SUA CARGA DE CUIDADO ATUAL (1 = APOIADO, 5 = SOZINHO)",
    "step1Title": "Quais exigências invisíveis do cuidado estão pesando mais agora?",
    "step1Sub": "Suas respostas ficam 100 % privadas no navegador; nada pessoal é enviado.",
    "inputLabel": "Opcional: Uma tarefa específica (mercado, 1 hora de companhia, ligação) para delegar na semana (100 % local):",
    "ctaBtn": "Montar Meu Plano de Respiro",
    "resultBadge": "PASSO 2 • SEU PLANO SEM CULPA DE SUSTENTAÇÃO DO CUIDADOR",
    "noteTitle": "Uma Tarefa Prática para Passar Adiante na Semana",
    "meterLabel": "Reserva de Sustentação do Cuidador",
    "scriptTitle": "Pedido de Apoio Específico e Fácil de Aceitar",
    "stepsTitle": "3 Movimentos Sustentáveis para Proteger Quem Cuida",
    "stickyTitle": "Quer avaliar a carga de estresse crônico no seu corpo?",
    "stickySub": "Faça grátis o Check-up de Estresse em 60 segundos",
    "stickyBtn": "Check Estresse →"
  },
  "de": {
    "title": "Pflege-Erschöpfungscheck & Entlastungsplaner | DopaBrain",
    "heroTitle": "Pflege-Erschöpfungs- & Entlastungsplaner",
    "heroLead": "Du läufst für Angehörige auf Reserve und hast bei jeder eigenen Pause ein schlechtes Gewissen? Bewerte 5 stille Lasten lokal für eine klare, leicht annehmbare Bitte um Hilfe.",
    "back": "← Mental-Wellness-Labor",
    "chip3": "100 % Privat (Lokal)",
    "skip": "Zum Tool springen",
    "langLabel": "Sprache:",
    "resetBtn": "Zurücksetzen",
    "storyBtn": "1080×1920 Infokarte speichern (PNG)",
    "copyBtn": "Text kopieren",
    "shareBtn": "Tool teilen",
    "faqTitle": "Häufig gestellte Fragen",
    "refTitle": "Psychologische Modelle & Referenzen",
    "discTitle": "Hinweis zur Selbstreflexion:",
    "discText": "Dieser interaktive Bereich dient der edukativen Selbstreflexion und ersetzt keine klinische Diagnose oder Behandlung.",
    "privacy": "Datenschutz",
    "terms": "Nutzungsbedingungen",
    "copied": "Plan-Text kopiert!",
    "shared": "Tool-Link kopiert!",
    "savedCard": "1080×1920 PNG-Karte gespeichert!",
    "cardIdxLabel": "Index",
    "cardModeLabel": "Modus",
    "metaDesc": "Du pflegst Eltern, Kinder oder Partner auf letzter Reserve und fühlst dich schuldig beim Ausruhen? Prüfe 5 Pflege-Lasten lokal für eine konkrete Bitte um Entlastung.",
    "kicker": "PFLEGE-ERMÜDUNG • NACHHALTIGE ENTLASTUNG",
    "chip1": "5 Pflege-Lasten",
    "chip2": "Konkretes Hilfeskript",
    "step1Badge": "SCHRITT 1 • AKTUELLE PFLEGELAST PRÜFEN (1 = UNTERSTÜTZT, 5 = ALLEIN ÜBERLASTET)",
    "step1Title": "Welche unsichtbaren Anforderungen drücken dich bei der Pflege gerade am stärksten?",
    "step1Sub": "Alle Antworten bleiben zu 100 % privat und lokal in deinem Browser.",
    "inputLabel": "Optional: Eine konkrete Aufgabe (Einkauf, 1 Std. Vertretung, Anruf) zum Abgeben (100 % lokal):",
    "ctaBtn": "Meinen Entlastungsplan erstellen",
    "resultBadge": "SCHRITT 2 • DEIN SCHULDFREIER PFLEGE-AUSGLEICHSPLAN",
    "noteTitle": "Eine konkrete Aufgabe zum Abgeben diese Woche",
    "meterLabel": "Nachhaltigkeits-Reserve in der Pflege",
    "scriptTitle": "Konkrete Bitte um Entlastung, die leicht mit Ja beantwortet wird",
    "stepsTitle": "3 tragfähige Schritte zum Schutz der pflegenden Person",
    "stickyTitle": "Die versteckte chronische Stresslast deines Körpers prüfen?",
    "stickySub": "Mache jetzt den kostenlosen 60-Sekunden-Stresscheck",
    "stickyBtn": "Stresscheck →"
  },
  "fr": {
    "title": "Épuisement de l’Aidant & Plan Répit Sans Culpabilité | DopaBrain",
    "heroTitle": "Plan Répit & Épuisement de l’Aidant",
    "heroLead": "À bout de force en soutenant un proche, tout en culpabilisant à la moindre pause ? Cartographiez 5 charges invisibles en local et préparez une demande de relais simple à accepter.",
    "back": "← Labo Bien-Être Mental",
    "chip3": "100 % Privé (Local)",
    "skip": "Aller à l’outil",
    "langLabel": "Langue :",
    "resetBtn": "Réinitialiser",
    "storyBtn": "Enregistrer carte Résumé 1080×1920 (PNG)",
    "copyBtn": "Copier le script",
    "shareBtn": "Partager l’outil",
    "faqTitle": "Questions fréquentes",
    "refTitle": "Cadres psychologiques & références",
    "discTitle": "Avertissement éditorial d’autoréflexion :",
    "discText": "Cet espace interactif est un outil pédagogique d’autoréflexion, non un diagnostic clinique ni un traitement médical.",
    "privacy": "Confidentialité",
    "terms": "Conditions",
    "copied": "Script copié !",
    "shared": "Lien de l’outil copié !",
    "savedCard": "Carte PNG 1080×1920 enregistrée !",
    "cardIdxLabel": "Indice",
    "cardModeLabel": "Mode",
    "metaDesc": "Aider un parent, enfant ou conjoint à bout de souffle en culpabilisant dès que vous soufflez ? Évaluez 5 charges d’aidant en local et formulez une demande de relais précise.",
    "kicker": "USURE DE L’AIDANT • RÉPIT DURABLE",
    "chip1": "5 charges d’aidant",
    "chip2": "Script demande claire",
    "step1Badge": "ÉTAPE 1 • ÉVALUER VOTRE CHARGE ACTUELLE (1 = SOUTENU, 5 = SURCHARGE SOLO)",
    "step1Title": "Quelles demandes invisibles pèsent le plus lourd dans votre rôle d’aidant(e) ?",
    "step1Sub": "Vos réponses restent 100 % locales dans votre navigateur, rien n’est envoyé.",
    "inputLabel": "Optionnel : Une tâche précise (courses, 1h de présence, appel) à déléguer (100 % local) :",
    "ctaBtn": "Créer mon plan de répit d’aidant",
    "resultBadge": "ÉTAPE 2 • VOTRE PLAN DE PRÉSERVATION SANS CULPABILITÉ",
    "noteTitle": "Tâche précise à confier cette semaine",
    "meterLabel": "Réserve d’endurance de l’aidant",
    "scriptTitle": "Demande de relais précise et facile à accepter",
    "stepsTitle": "3 gestes durables pour protéger aussi celui ou celle qui aide",
    "stickyTitle": "Mesurer la charge globale de stress chronique sur votre corps ?",
    "stickySub": "Passez le Test de Stress gratuit en 60 secondes",
    "stickyBtn": "Test Stress →"
  },
  "ru": {
    "title": "План отдыха при выгорании ухаживающего | DopaBrain",
    "heroTitle": "План отдыха при выгорании ухаживающего",
    "heroLead": "Оцените 5 нагрузок ухода и составьте конкретную просьбу о передышке без вины.",
    "back": "← Wellness Lab"
  },
  "hi": {
    "title": "केयरगिवर थकान व रेस्पाइट प्लानर | DopaBrain",
    "heroTitle": "केयरगिवर थकान व रेस्पाइट प्लानर",
    "heroLead": "5 देखभाल बोझ जांचें और बिना अपराधबोध के एक ठोस मदद अनुरोध तैयार करें।",
    "back": "← Wellness Lab"
  },
  "id": {
    "title": "Perencana Pemulihan Lelah Caregiver | DopaBrain",
    "heroTitle": "Perencana Pemulihan Lelah Caregiver",
    "heroLead": "Audit 5 beban pengasuhan secara lokal dan susun permintaan bantuan konkret tanpa rasa bersalah.",
    "back": "← Wellness Lab"
  },
  "tr": {
    "title": "Bakım Veren Yorgunluğu ve Mola Planlayıcı | DopaBrain",
    "heroTitle": "Bakım Veren Yorgunluğu ve Mola Planlayıcı",
    "heroLead": "5 bakım yükünü değerlendirin ve suçluluk duymadan somut destek isteği hazırlayın.",
    "back": "← Wellness Lab"
  }
};

  var AXES = [
  {
    "id": "solo_default",
    "en": "Default Solo Carrier — Handling appointments, meds, and meals alone without backup",
    "ko": "단독 전담 부담 — 병원·약·식사·행정을 대체 인력 없이 혼자 떠안고 있음",
    "zh": "默认独揽兜底 — 挂号、配药、饮食和跑腿全靠你一个人死扛没有备份人手",
    "ja": "単独ケア固定 — 通院・服薬・食事・手続きをバックアップなしで一人抱えている",
    "de": "Alleiniger Standard-Träger — Termine, Medikamente und Einkauf allein ohne Vertretung stemmen",
    "fr": "Porteur(se) par défaut seul(e) — Rendez-vous, soins et repas gérés sans relais",
    "es": "Carga en solitario por defecto — Llevar citas, medicinas y comidas sin relevo habitual",
    "pt": "Responsável único por padrão — Assumir consultas, remédios e refeições sem reserva"
  },
  {
    "id": "rest_guilt",
    "en": "Rest Guilt — Feeling selfish whenever you step away for 30 minutes of personal quiet",
    "ko": "휴식 죄책감 — 30분만 혼자 쉬어도 이기적인 것 같아 마음이 불편함",
    "zh": "休息深感愧疚 — 哪怕只想单独安静歇 30 分钟都会责怪自己自私",
    "ja": "休むことへの罪悪感 — 30分ひとりになるだけで自分が冷たい気がして落ち着かない",
    "de": "Ruheschuld — Sich egoistisch fühlen, sobald man 30 Minuten für sich selbst nimmt",
    "fr": "Culpabilité du répit — Se sentir égoïste en prenant 30 minutes de calme pour soi",
    "es": "Culpa al parar — Sentir egoísmo cuando tomas 30 minutos de silencio propio",
    "pt": "Culpa ao pausar — Sentir egoísmo sempre que se afasta 30 minutos para respirar"
  },
  {
    "id": "on_call_alert",
    "en": "24/7 On-Call Vigilance — Keeping ears open and phone loud even while trying to sleep",
    "ko": "24시간 대기 긴장 — 잠들거나 쉴 때도 혹시 모를 호출에 귀를 열어둠",
    "zh": "全年 24 小时待命神经 — 连睡觉时都不敢开静音、耳朵时刻竖着等呼唤",
    "ja": "24時間待機神経 — 眠るときも呼び出しに備えて電話音量を下げられず神経を張っている",
    "de": "24/7-Rufbereitschaft — Ohren offen und Handy laut lassen selbst beim Schlafversuch",
    "fr": "Vigilance H24 — Garder le téléphone fort et l’oreille tendue même la nuit",
    "es": "Alerta 24/7 — Mantener oído atento y móvil alto incluso al intentar dormir",
    "pt": "Prontidão 24/7 — Ficar de ouvido em pé e celular alto até na hora de dormir"
  },
  {
    "id": "erased_self",
    "en": "Postponed Own Care — Skipping your own checkups, meals, or friendships for months",
    "ko": "내 건강 후순위 — 정작 나의 병원·식사·친구 만남은 몇 달째 미루는 중",
    "zh": "个人体检与社交长期延后 — 自己的看病、好好吃饭和老友见面拖了好几个月",
    "ja": "自分のケア後回し — 自身の通院・食事・友人との時間が何ヶ月も後回しになっている",
    "de": "Eigene Vorsorge gestrichen — Eigene Arzttermine, Mahlzeiten oder Freundschaften monatelang verschieben",
    "fr": "Propre soin oublié — Repousser depuis des mois ses rendez-vous, repas ou amis",
    "es": "Autocuidado postergado — Saltarte tus chequeos médicos, comidas o amistades meses seguidos",
    "pt": "Autocuidado adiado — Pular seus próprios exames, refeições ou amizades há meses"
  },
  {
    "id": "silent_grief",
    "en": "Unspoken Resentment & Grief — Carrying complicated emotions with nobody safe to vent to",
    "ko": "말 못 할 감정 누적 — 서운함·막막함·슬픔을 털어놓을 안전한 창구가 없음",
    "zh": "无处安放的复杂悲伤委屈 — 满心心酸和委屈找不到安全窗口倾吐",
    "ja": "言えない哀しみと不満 — モヤモヤや喪失感を安心して吐き出せる相手がいない",
    "de": "Stiller Groll & Trauer — Schwierige Gefühle tragen ohne sicheren Ort zum Reden",
    "fr": "Peine et rancœur tues — Porter des émotions lourdes sans oreille sûre pour déposer",
    "es": "Duelo y cansancio callados — Cargar emociones difíciles sin nadie seguro con quien desahogarte",
    "pt": "Luto e exaustão calados — Carregar sentimentos pesados sem ninguém seguro para desabafar"
  }
];

  var TIERS = {
  "low": {
    "en": {
      "T": "Critical Caregiver Depletion — Shift from Solo Hero to Specific Delegation",
      "D": "Longitudinal caregiver studies show solo vigilance without planned respite harms both caregiver health and care quality. Asking for one narrow, time-boxed task makes it far easier for others to say yes.",
      "S": "\"I need a 2-hour recharge window this week to stay steady. Could you cover [specific time/errand] on Thursday or Saturday?\"",
      "L": [
        "Replace vague \"I’m fine\" replies with one concrete 60-minute task someone can take over this week.",
        "Book one postponed personal health or rest anchor for yourself before Friday.",
        "Explore one local/community respite option, delivery shortcut, or support group to widen your safety net."
      ]
    },
    "ko": {
      "T": "돌봄 소진 위험 — 혼자 버티기에서 \"구체적 1건 위임\"으로 즉시 전환하세요",
      "D": "돌봄 연구에 따르면 휴식 없는 단독 간병은 돌보는 사람의 건강과 돌봄의 질을 동시에 떨어뜨립니다. \"도와줘\" 대신 시간과 내용이 분명한 1가지를 요청할 때 주변의 실제 지원율이 크게 올라갑니다.",
      "S": "\"지치지 않고 계속 잘 돌보려면 이번 주 2시간 정도 온전히 쉬는 시간이 꼭 필요해. 목요일이나 토요일 중 [특정 심부름/2시간 돌봄]을 맡아줄 수 있을까?\"",
      "L": [
        "\"괜찮아\" 대신 이번 주 누군가 대신해 줄 수 있는 60분짜리 구체적 일 1개를 바로 요청하세요.",
        "금요일 전까지 미뤄둔 나의 건강 검진·식사·휴식 앵커 1개를 먼저 예약하세요.",
        "반찬 배달·지역 돌봄 지원 서비스·돌봄 커뮤니티 등 외부 완충 장치를 1가지 찾아보세요."
      ]
    },
    "zh": {
      "T": "照护深度透支 — 从“独胆英雄硬扛”转向“拆出一件明确委托”",
      "D": "长期照护追踪研究证实：缺少有计划喘息的孤军奋战既伤损照护者健康，也会拉低照顾质量。不要泛泛说“好累求帮忙”，把请求缩到“周四帮忙跑腿 1 小时”，亲友才真的能答应。",
      "S": "“为了我这周也能稳住状态照顾好家里，我急需 2 小时歇脚回血。周四或周六方便帮我顶一下 [买菜/陪坐 2 小时] 吗？”",
      "L": [
        "别再习惯性回答“我没事”——本周直接指派 1 项 60 分钟具体事务分给家人或朋友。",
        "周五前为自己先预约落实 1 项拖延已久的个人体检、理发或安静吃饭锚点。",
        "查找并试用 1 项社区居家照护、代买配送或线上照护互助群来垫厚安全网。"
      ]
    },
    "ja": {
      "T": "ケア枯渇の危険サイン — 「一人で背負う」から「1つだけ具体的に頼む」へ切り替えよう",
      "D": "ケア研究では休息なき単独介護はケアする側の健康とケアの質を同時に下げることが示されています。「助けて」と漠然と言うより日時と用件を絞った1件なら周囲は驚くほど引き受けやすくなります。",
      "S": "「崩れずにケアを続けるため、今週2時間だけ自分の回復時間が必要です。木曜か土曜に[買い物・1時間見守り]だけお願いできるかな？」",
      "L": [
        "「大丈夫」と返すのをやめ、今週誰かが代われる60分の具体的タスク1つをそのまま頼む。",
        "金曜日までに後回しにしていた自分の健診・食事・休養の予定1つを先に確定する。",
        "宅配や地域のレスパイト制度・家族サポート窓口など外部の支えを1つ調べて使う。"
      ]
    },
    "de": {
      "T": "Kritische Pflegemüdigkeit — Vom Alleinkampf zur gezielten Einzelaufgabe wechseln",
      "D": "Studien zeigen: Einsame Dauerpflege ohne geplante Entlastung schadet Pflegenden und Pflegequalität zugleich. Eine klar eingegrenzte 1-Stunden-Aufgabe macht anderen das Ja-Sagen enorm leicht.",
      "S": "„Um stabil zu bleiben, brauche ich diese Woche 2 Stunden Auszeit. Könntest du Donnerstag oder Samstag [konkreten Besorgungs- oder Sitzdienst] übernehmen?“",
      "L": [
        "Ersetze „Geht schon“ diese Woche durch genau eine konkrete 60-Minuten-Aufgabe für jemand anderen.",
        "Buche noch vor Freitag einen aufgeschobenen eigenen Arzt-, Essens- oder Ruhetermin.",
        "Prüfe eine lokale Entlastungshilfe, einen Lieferdienst oder Austausch mit anderen Pflegenden."
      ]
    },
    "fr": {
      "T": "Épuisement critique — Passez du solo héroïque à une délégation précise",
      "D": "Les études montrent que l’aide solitaire sans répit planifié fragilise à la fois l’aidant et la qualité du soin. Demander une tâche bornée (jour + durée + lieu) facilite vraiment l’acceptation.",
      "S": "« Pour tenir sur la durée, j’ai besoin d’une pause de 2h cette semaine. Pourrais-tu assurer [course / présence précise] jeudi ou samedi ? »",
      "L": [
        "Remplacez « Ça va aller » par 1 tâche concrète de 60 minutes confiée cette semaine.",
        "Bloquez avant vendredi un soin ou temps de repos personnel que vous repoussiez.",
        "Explorez une ressource locale de répit, livraison ou groupe de soutien d’aidants."
      ]
    },
    "es": {
      "T": "Desgaste crítico — Pasa de cargar solo a delegar tareas acotadas",
      "D": "Estudios de cuidadores muestran que vigilar en solitario sin respiro programado daña tanto al cuidador como la calidad del cuidado. Pedir una tarea acotada facilita el «sí».",
      "S": "«Necesito un respiro de 2 horas esta semana para mantenerme firme. ¿Podrías cubrir [horario o recado concreto] el jueves o el sábado?»",
      "L": [
        "Cambia el «estoy bien» por una tarea concreta de 60 minutos que alguien pueda asumir esta semana.",
        "Reserva antes del viernes una cita médica propia o un descanso protegido pendiente.",
        "Explora un servicio comunitario de apoyo, entregas a domicilio o grupo de cuidadores."
      ]
    },
    "pt": {
      "T": "Esgotamento crítico — Troque heroísmo solitário por delegação objetiva",
      "D": "Estudos longitudinais mostram que vigília solitária sem pausa planejada adoece o cuidador e reduz a qualidade do cuidado. Pedir uma tarefa delimitada facilita muito o «sim».",
      "S": "«Preciso de uma janela de 2 horas de respiro nesta semana para seguir firme. Você consegue cobrir [horário ou tarefa exata] na quinta ou no sábado?»",
      "L": [
        "Troque o vago «tá tudo bem» por 1 tarefa prática de 60 minutos que alguém possa assumir esta semana.",
        "Agende até sexta-feira um cuidado de saúde seu adiado ou janela protegida de sono.",
        "Busque um apoio comunitário, entrega por aplicativo ou grupo de cuidadores para ampliar sua rede."
      ]
    }
  },
  "mid": {
    "en": {
      "T": "Heavy Stretch — Lock In Two Weekly Micro-Respite Pockets",
      "D": "You are showing up with tremendous heart, and building small predictable breaks now will keep your compassion sustainable for the long haul.",
      "S": "\"Resting for an hour is part of the care plan, not taking away from it.\"",
      "L": [
        "Keep a running \"Easy Help List\" (3 small chores) ready whenever someone asks how to help.",
        "Protect 20 minutes daily for something purely yours (walk, music, tea, call a friend).",
        "Lower non-essential household standards (paper plates or simple meals count as smart care)."
      ]
    },
    "ko": {
      "T": "부담 누적 구간 — 주 2회 고정 미니 휴식 포켓을 먼저 확보하세요",
      "D": "큰 책임감으로 잘 해내고 계시지만, 지금부터 예측 가능한 짧은 휴식을 고정해 두어야 장기전에서 지치지 않습니다.",
      "S": "\"내가 한 시간 쉬는 것도 돌봄 계획의 일부이지, 누군가의 몫을 빼앗는 게 아니야.\"",
      "L": [
        "누군가 \"도울 일 없어?\"라고 물을 때 바로 건넬 \"간단 도움 목록 3가지\"를 메모해 두세요.",
        "하루 20분은 오직 나만을 위한 시간(산책·음악·차 한 잔)으로 꼭 지키세요.",
        "집안일 완벽 기준을 낮춰 간편식이나 배달을 쓰는 것도 현명한 돌봄 전략입니다."
      ]
    },
    "zh": {
      "T": "高强度连轴期 — 先锁死每周两段固定的微型喘息口袋时间",
      "D": "你付出着极大的善意与耐心，但正因为是持久战，现在就必须划出可预见的固定短休窗口才撑得久。",
      "S": "“我休息好这 1 小时也是整套照护计划里必不可少的一环，不是从别人手里抢时间。”",
      "L": [
        "手边常备一份写好“3 件小跑腿”的《易上手帮忙清单》，一有人客气问需不需要帮忙就发过去。",
        "每天死守 20 分钟完全只属于自己的片段（散步、戴耳机听歌、喝茶或和挚友通话）。",
        "放低非核心家务标准（偶尔点简单外卖、用纸盘完全是聪明的照护节能策略）。"
      ]
    },
    "ja": {
      "T": "負担蓄積ゾーン — 週2回のミニ休養ポケットを先に固定しよう",
      "D": "大きな愛情と責任感で支え続けていますが、長期戦だからこそ予測できる小さな休憩枠をスケジュールに固定することが不可欠です。",
      "S": "「私が1時間休むことも大切なケア計画の一部であって、誰かの分を奪うことじゃない。」",
      "L": [
        "「何か手伝えることある？」と聞かれたらすぐ渡せる「小さな頼みごと3選メモ」を用意する。",
        "毎日20分だけは純粋に自分だけのための時間（散歩・音楽・お茶・友人との電話）を守る。",
        "家事の完璧基準を下げ、手軽な惣菜や時短サービスを使うことも賢い介護戦略と認める。"
      ]
    },
    "de": {
      "T": "Intensive Phase — Zwei wöchentliche Mikro-Atempausen fest einbauen",
      "D": "Du gibst enorm viel Herzblut; kleine verlässliche Auszeiten halten dein Mitgefühl langfristig tragfähig.",
      "S": "„Eine Stunde Pause gehört zum Pflegeplan dazu – sie nimmt niemandem etwas weg.“",
      "L": [
        "Halte eine „Leicht-Helfen-Liste“ mit 3 Kleinigkeiten bereit, wenn jemand Hilfe anbietet.",
        "Schütze täglich 20 Minuten ganz allein für dich (Spaziergang, Musik, Tee, Telefonat).",
        "Senke unwichtige Haushaltsansprüche bewusst – fertiges Essen zählt als kluge Entlastung."
      ]
    },
    "fr": {
      "T": "Période intense — Verrouillez deux poches hebdomadaires de micro-répit",
      "D": "Vous donnez beaucoup de cœur ; fixer de courtes pauses prévisibles préservera votre élan dans la durée.",
      "S": "« Prendre une heure pour souffler fait partie intégrante du soin, ce n’est rien retirer à personne. »",
      "L": [
        "Gardez une liste de « 3 petits services faciles » prête dès qu’un proche propose son aide.",
        "Protégez 20 minutes quotidiennes rien que pour vous (marche, musique, thé, appel ami).",
        "Allégez vos exigences ménagères non vitales : simplifier les repas est une vraie stratégie."
      ]
    },
    "es": {
      "T": "Tramo exigente — Asegura dos micro-respiros semanales fijos",
      "D": "Estás sosteniendo muchísimo; crear pausas breves previsibles desde ya hará sostenible tu cuidado a largo plazo.",
      "S": "«Descansar una hora forma parte del plan de cuidado, no le quita nada.»",
      "L": [
        "Ten una «Lista de Ayuda Fácil» (3 encargos pequeños) lista cuando alguien ofrezca mano.",
        "Protege 20 minutos diarios puramente tuyos (caminar, música, té o llamar a alguien querido).",
        "Baja exigencias no esenciales en casa — simplicidad práctica también es cuidar bien."
      ]
    },
    "pt": {
      "T": "Fase pesada — Trave dois blocos semanais fixos de microrrespiro",
      "D": "Você tem se doado com enorme entrega; garantir pequenas pausas previsíveis agora preserva sua força no longo prazo.",
      "S": "«Descansar uma hora faz parte do plano de cuidado — não é tirar de ninguém.»",
      "L": [
        "Deixe pronta uma «Lista de Ajuda Fácil» (3 tarefas rápidas) para quando alguém perguntar como ajudar.",
        "Proteja 20 minutos por dia só para você (caminhada, música, chá ou conversa leve).",
        "Reduza padrões domésticos não essenciais — simplicidade também é cuidado inteligente."
      ]
    }
  },
  "high": {
    "en": {
      "T": "Balanced Care Rhythm — Keep Shared Support Channels Open",
      "D": "You have built healthier boundaries and pacing around caregiving. Keep checking in monthly as care needs evolve.",
      "S": "\"Caring sustainably means caring for the caregiver too.\"",
      "L": [
        "Maintain your regular respite swaps before exhaustion ever spikes.",
        "Keep one personal friendship or joy ritual active outside caregiving.",
        "Give yourself credit for steady, compassionate presence every week."
      ]
    },
    "ko": {
      "T": "균형 잡힌 돌봄 리듬 — 함께 나누는 지원망을 계속 열어 두세요",
      "D": "돌봄과 자기 돌봄 사이의 균형이 아주 건강하게 유지되고 있습니다. 돌봄 강도가 변할 때마다 월 1회 부담을 재점검하세요.",
      "S": "\"오래 따뜻하게 돌보려면 돌보는 나 역시 돌봄의 대상에 포함되어야 해.\"",
      "L": [
        "피로가 쌓이기 전에 정기적인 휴식 교대 일정을 꾸준히 유지하세요.",
        "돌봄 역할 밖의 개인적 우정이나 작은 즐거움을 계속 지켜 나가세요.",
        "매주 묵묵히 곁을 지키고 있는 스스로를 따뜻하게 인정해 주세요."
      ]
    },
    "zh": {
      "T": "平衡稳妥的照护节拍 — 继续保持互助管道畅通",
      "D": "你在悉心照料家人与照顾好自己之间守住了健康的边界。随着被照顾者状况变化，记得每月回头微调一下精力配比即可。",
      "S": "“只有持续照顾好照护者自己，关爱才能一直温暖不枯竭。”",
      "L": [
        "继续在感到筋疲力尽之前就让固定换班与替手机制提前运转。",
        "在家庭照护角色之外，始终留住一两段纯私人的友情联络或快乐小仪式。",
        "每周认真肯定一次自己平稳温和地陪在身边的珍贵付出。"
      ]
    },
    "ja": {
      "T": "バランスの取れたケアリズム — 支え合いの窓口を開き続けよう",
      "D": "ケアとセルフケアの境界線が健やかに保たれています。お世話の状況が変わるたび月1回だけ負担バランスを見直してください。",
      "S": "「持続可能な優しさとは、ケアする自分自身も大切にケアの対象に含めること。」",
      "L": [
        "疲れ切る前に定期的な交代・レスパイトの予定を回し続ける。",
        "ケア役の外にある自分の友情や小さな楽しみの時間を絶やさない。",
        "毎週、静かに寄り添い続けている自分自身の歩みに拍手を送る。"
      ]
    },
    "de": {
      "T": "Ausgeglichener Pflege-Rhythmus — Geteilte Hilfskanäle offen halten",
      "D": "Deine Grenzen und Pausen greifen gesund. Prüfe einfach monatlich kurz nach, wenn sich der Pflegebedarf verändert.",
      "S": "„Nachhaltige Fürsorge bedeutet immer auch Fürsorge für die pflegende Person.“",
      "L": [
        "Behalte regelmäßige Entlastungswechsel bei, lange bevor Erschöpfung steigt.",
        "Pflege außerhalb der Pflege eine eigene Freundschaft oder ein festes kleines Hobby.",
        "Anerkenne jede Woche bewusst deine verlässliche, ruhige Präsenz."
      ]
    },
    "fr": {
      "T": "Rythme d’aidant équilibré — Gardez vos relais ouverts",
      "D": "Vos limites et respirations sont bien en place. Refaites simplement un point mensuel si les besoins de votre proche évoluent.",
      "S": "« Prendre soin durablement signifie prendre soin aussi de la personne qui aide. »",
      "L": [
        "Maintenez vos tours de relais réguliers avant même que la fatigue monte.",
        "Gardez vivante une amitié ou activité personnelle en dehors du rôle d’aidant.",
        "Reconnaissez chaque semaine la valeur de votre présence stable et attentive."
      ]
    },
    "es": {
      "T": "Ritmo equilibrado de cuidado — Mantén abiertos los canales de relevo",
      "D": "Has logrado límites y relevos más sanos alrededor del cuidado. Revisa mensualmente conforme cambien las necesidades.",
      "S": "«Cuidar de forma sostenible también significa cuidar de quien cuida.»",
      "L": [
        "Mantén tus relevos regulares antes de que aparezca el agotamiento.",
        "Conserva activa al menos una amistad o actividad personal fuera del rol.",
        "Reconoce el valor de tu presencia serena y constante cada semana."
      ]
    },
    "pt": {
      "T": "Ritmo equilibrado — Mantenha abertos os canais de apoio compartilhado",
      "D": "Você construiu limites mais saudáveis ao redor do cuidado. Revise todo mês conforme as necessidades mudarem.",
      "S": "«Cuidar de forma sustentável significa cuidar de quem cuida também.»",
      "L": [
        "Mantenha seus revezamentos regulares antes da exaustão voltar.",
        "Preserve uma amizade pessoal ou ritual de prazer fora da rotina do cuidado.",
        "Reconheça o valor da sua presença constante e afetuosa toda semana."
      ]
    }
  }
};

  var STORAGE_KEY = "dopabrain_caregiver_relief_v1";
  var state = { lang: 'en', vals: {}, note: '' };
  AXES.forEach(function (a) { state.vals[a.id] = 3; });

  function detectLang() {
    var p = new URLSearchParams(window.location.search).get('lang');
    if (p && SUPPORTED.indexOf(p.toLowerCase()) !== -1) return p.toLowerCase();
    var nav = (navigator.language || 'en').slice(0, 2).toLowerCase();
    return SUPPORTED.indexOf(nav) !== -1 ? nav : 'en';
  }

  function t(key) {
    return (UI[state.lang] && UI[state.lang][key]) || UI.en[key] || '';
  }

  function loc(o) {
    if (!o) return '';
    return o[state.lang] || o.en || '';
  }

  function pickTier(tierObj) {
    return tierObj[state.lang] || tierObj.en;
  }

  function sendSafeEvent(band) {
    if (typeof window.gtag === 'function') {
      window.gtag('event', "caregiver_relief_complete", {
        tool_slug: "caregiver-exhaustion-relief-check",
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
      lbl.textContent = loc(ax);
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
    var tObj = pickTier(res.tier);

    document.getElementById('verdictTitle').textContent = tObj.T;
    document.getElementById('verdictDesc').textContent = tObj.D;
    document.getElementById('pctOut').textContent = res.pct + '%';
    document.getElementById('pctBar').style.width = res.pct + '%';
    document.getElementById('scriptOut').textContent = tObj.S;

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
    tObj.L.forEach(function (item) {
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
      var shareUrl = "https://dopabrain.com/portal/tools/caregiver-exhaustion-relief-check.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
      }
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute();
      var tObj = pickTier(res.tier);
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "caregiver-exhaustion-relief-check",
        filename: "dopabrain-caregiver-exhaustion-relief-check-card.png",
        badge: t('kicker'),
        headline: tObj.T,
        subtitle: t('meterLabel') + ': ' + res.pct + '%',
        metrics: [
          { label: t('cardIdxLabel') || 'Index', value: res.pct + '%' },
          { label: t('cardModeLabel') || 'Mode', value: res.band.toUpperCase() }
        ],
        quote: tObj.S,
        accent: "#14b8a6",
        accent2: "#3b82f6"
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
