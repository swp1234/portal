/* Phone Call & Voicemail Dread 3-Line Starter Kit
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "Phone Call & Voicemail Dread 3-Line Starter Kit | DopaBrain",
    "metaDesc": "Putting off a 2-minute doctor, bank, or client phone call for three weeks? Audit 5 call-anxiety loops locally and build a 3-line opening + voicemail backup script.",
    "kicker": "SOCIAL ANXIETY • PHONE CALL & VOICEMAIL DREAD STARTER",
    "heroTitle": "Phone Call & Voicemail Dread 3-Line Starter Kit",
    "heroLead": "Putting off a 2-minute doctor, bank, or client phone call for three weeks? Audit 5 call-anxiety loops locally and build a 3-line opening + voicemail backup script.",
    "chip1": "5 Call Loops",
    "chip2": "3-Line Opener + Voicemail",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • CHECK YOUR PHONE-CALL DREAD PATTERNS (1 = EASY, 5 = AVOIDING)",
    "step1Title": "What makes pressing the green Call button feel so heavy?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: The ONE quick call I’ve been avoiding + my 1-sentence goal (100% local):",
    "ctaBtn": "Build My 3-Line Call & Voicemail Script",
    "resultBadge": "STEP 2 • YOUR ZERO-FREEZE 3-LINE PHONE SCRIPT",
    "noteTitle": "My 1-Call Target Today",
    "meterLabel": "Call Readiness Score",
    "scriptTitle": "Exact 3-Line Opening + Calm Voicemail Template",
    "stepsTitle": "3 Tricks That Turn Phone Dread Into a 90-Second Relief",
    "stickyTitle": "Curious how social & anticipatory anxiety show up across your day?",
    "stickySub": "Take the free 2-Min Anxiety Type Test",
    "stickyBtn": "Anxiety Type Test →",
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
    "title": "전화 공포증(콜 포비아) 완화 & 3줄 통화 스크립트 키트 | DopaBrain",
    "metaDesc": "2분이면 끝날 병원·은행·고객 전화를 3주째 미루고 있나요? 5가지 통화 공포 패턴을 점검하고 3줄 첫마디·음성메시지 백업 메모로 지금 바로 걸어 보세요.",
    "kicker": "통화 불안 케어 · 전화 공포증(콜 포비아) & 3줄 통화 메모 키트",
    "heroTitle": "전화 공포증(콜 포비아) 완화 & 3줄 통화 스크립트 키트",
    "heroLead": "2분이면 끝날 병원·은행·고객 전화를 3주째 미루고 있나요? 5가지 통화 공포 패턴을 점검하고 3줄 첫마디·음성메시지 백업 메모로 지금 바로 걸어 보세요.",
    "chip1": "5가지 통화 불안",
    "chip2": "3줄 첫마디·메모",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 전화 통화 불안·회피 패턴 점검 (1 = 편함, 5 = 극도 회피)",
    "step1Title": "초록색 통화 버튼을 누르기 전에 가장 망설여지는 이유는?",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
    "inputLabel": "선택: 미뤄 둔 전화 1통 + 통화로 해결할 목적 1줄 (100% 로컬):",
    "ctaBtn": "내 3줄 통화 첫마디 & 안심 메모 보기",
    "resultBadge": "2단계 • 말문이 막히지 않는 3줄 통화 스크립트",
    "noteTitle": "오늘 끝낼 전화 1통",
    "meterLabel": "통화 실행 준비도",
    "scriptTitle": "그대로 읽으면 되는 3줄 첫마디 & 부재중 메모",
    "stepsTitle": "전화 공포를 90초 만에 후련함으로 바꾸는 3가지 요령",
    "stickyTitle": "일상 속 사회적·예기 불안이 어떤 패턴으로 나타나는지 알아볼까요?",
    "stickySub": "무료 2분 불안 유형 테스트 바로가기",
    "stickyBtn": "불안 유형 테스트 →",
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
    "title": "打电话与语音信箱恐惧：3行开场破冰包 | DopaBrain",
    "heroTitle": "打电话与语音信箱恐惧：3行破冰包",
    "heroLead": "一个2分钟就能搞定的医院、银行或客服电话硬是拖了三星期？在本地梳理5大拨号僵住循环，备好照着念就行的3行开场与留言脚本。",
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
    "metaDesc": "为了躲一个只需2分钟的医院预约、银行或客户电话拖了整整三周？在本地排查5大电话焦虑循环，写好现成的3行开场白和语音留言兜底稿。",
    "kicker": "社交焦虑 • 拨号与留言恐惧3行破冰脚本",
    "chip1": "5大拨号卡顿",
    "chip2": "3行照念+留言",
    "step1Badge": "第 1 步 • 检视按下绿色拨号键前的顾虑（1 = 轻松，5 = 一拖再拖）",
    "step1Title": "是什么让按下那颗拨号键显得那么沉重？",
    "step1Sub": "全部评估和待打这通电话的备注仅存本地浏览器，绝无泄露。",
    "inputLabel": "选填：我拖了很久的那通小电话 + 1句话核心目标（100%本地）：",
    "ctaBtn": "生成我的3行拨号与留言脚本",
    "resultBadge": "第 2 步 • 你的零卡壳3行打电话方案",
    "noteTitle": "我今天的1通目标电话",
    "meterLabel": "拨号准备度得分",
    "scriptTitle": "照念即可的3行开场白 + 冷静语音留言模板",
    "stepsTitle": "把打电话煎熬变成90秒解脱的3个小窍门",
    "stickyTitle": "想看看社交和预期性焦虑如何影响你的日常生活吗？",
    "stickySub": "体验免费的2分钟焦虑类型测试",
    "stickyBtn": "焦虑测试 →"
  },
  "ja": {
    "title": "電話恐怖・留守電フリーズを90秒で突破する3行台本 | DopaBrain",
    "heroTitle": "電話が怖い・留守電で固まる人の3行スタート台本",
    "heroLead": "たった2分の電話予約を何週間も後回しにして罪悪感を抱えていませんか？5つの不安ブレーキをローカル整理し、そのまま音読できる3行オープニング台本を作成。",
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
    "metaDesc": "2分で終わる病院・銀行・取引先への電話を3週間も先延ばししていませんか？5つの電話不安ループをローカル診断し、そのまま読める3行開始＆留守電台本を作成。",
    "kicker": "対人不安ケア • 電話＆留守電フリーズ3行スタートキット",
    "chip1": "5つの電話不安",
    "chip2": "3行台本＋留守電",
    "step1Badge": "STEP 1 • 通話ボタンを押す前のブレーキを確認（1 = 平気、5 = 回避中）",
    "step1Title": "緑の通話ボタンを押す指が重くなる一番の理由は何ですか？",
    "step1Sub": "回答や通話メモはお使いのブラウザ内のみで処理されます。",
    "inputLabel": "任意：ずっと避けている1本の電話＋1行の用件メモ（100%ローカル）：",
    "ctaBtn": "そのまま読める3行電話台本を作る",
    "resultBadge": "STEP 2 • フリーズしない3行通話プロトコル",
    "noteTitle": "今日片付ける1本の電話",
    "meterLabel": "通話スタンバイ度",
    "scriptTitle": "そのまま音読できる3行冒頭トーク＋留守電テンプレート",
    "stepsTitle": "電話の憂鬱を90秒のスッキリに変える3つの小ワザ",
    "stickyTitle": "社会不安や予期不安が日常でどう出やすいかチェックしてみませんか？",
    "stickySub": "無料の2分不安タイプ診断へ",
    "stickyBtn": "不安診断 →"
  },
  "es": {
    "title": "Guion para Superar el Miedo a Llamar y Dejar Buzón de Voz | DopaBrain",
    "metaDesc": "¿Te paralizas pensando qué decir si salta el contestador? Audita 5 bloqueos al teléfono y arma un guion de apertura de 3 líneas + cierre limpio de buzón en 2 minutos.",
    "kicker": "COMUNICACIÓN PRÁCTICA • LLAMADAS Y BUZÓN DE VOZ",
    "heroTitle": "Guion contra el Miedo a Llamar y al Buzón de Voz",
    "heroLead": "¿La sola idea de que salte el buzón de voz te hace colgar antes del pitido? Evalúa 5 frenos localmente y ten delante un guion literal para humano o contestador.",
    "chip1": "Apertura 3 líneas",
    "chip2": "Respaldo buzón",
    "chip3": "100% Privado (local)",
    "step1Badge": "PASO 1 • MIDE TU FRICCIÓN TELEFÓNICA (1 = FÁCIL, 5 = LO EVITO)",
    "step1Title": "¿Qué parte de llamar o dejar mensaje de voz te frena más?",
    "step1Sub": "Todo permanece 100% en tu navegador local.",
    "inputLabel": "Opcional: Número, nombre o gestión breve para recordar en pantalla (100% local):",
    "ctaBtn": "Generar tarjeta para llamada y buzón",
    "resultBadge": "PASO 2 • TU TARJETA LITERAL PARA LLAMADA Y BUZÓN",
    "noteTitle": "Gestión exacta frente a ti",
    "meterLabel": "Soltura para marcar hoy",
    "scriptTitle": "Guion dual (Si responde alguien / Si salta buzón de voz)",
    "stepsTitle": "3 pasos físicos para marcar en 3-2-1 sin colgar",
    "stickyTitle": "¿Sientes la misma traba con otras llamadas largas o difíciles?",
    "stickySub": "Descubre la apertura en 2 líneas para citas y trámites",
    "stickyBtn": "Llamada inicial →",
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
    "savedCard": "¡Tarjeta PNG 1080×1920 guardada!",
    "cardIdxLabel": "Índice",
    "cardModeLabel": "Modo"
  },
  "pt": {
    "title": "Roteiro para Destravar Medo de Ligar e Caixa Postal | DopaBrain",
    "metaDesc": "Trava e desliga quando cai na caixa postal? Mapeie 5 receios ao telefone no navegador e leve uma cola exata de 3 linhas para atendimento ou recado de voz.",
    "kicker": "COMUNICAÇÃO LEVE • LIGAÇÕES E CAIXA POSTAL",
    "heroTitle": "Roteiro para Medo de Ligar e Caixa Postal",
    "heroLead": "Desliga antes do bip só pelo medo de gaguejar no recado? Audite 5 travas localmente e tenha na tela as 3 linhas exatas para falar com gente ou secretária eletrônica.",
    "chip1": "Cola de 3 linhas",
    "chip2": "Plano caixa postal",
    "chip3": "100% Privado (local)",
    "step1Badge": "PASSO 1 • MEÇA SEU ATRITO AO TELEFONE (1 = TRANQUILO, 5 = EVITO DIAS)",
    "step1Title": "O que trava você na hora de ligar ou deixar mensagem gravada?",
    "step1Sub": "Seus textos ficam 100% locais no aparelho — nada sai daqui.",
    "inputLabel": "Opcional: Assunto curto da ligação para ler na hora (100% local):",
    "ctaBtn": "Montar cartão de ligação e caixa postal",
    "resultBadge": "PASSO 2 • SUA COLA DUPLA (ATENDIMENTO E CAIXA POSTAL)",
    "noteTitle": "Meta da ligação diante dos olhos",
    "meterLabel": "Coragem calma para discar",
    "scriptTitle": "Fala pronta (Se atenderem / Se cair na caixa postal)",
    "stepsTitle": "3 manobras rápidas para ligar no 3-2-1 sem travar",
    "stickyTitle": "Ligação difícil de trabalho ou médica também dá frio na barriga?",
    "stickySub": "Monte aberturas enxutas de 2 linhas em 2 minutos",
    "stickyBtn": "Abertura rápida →",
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
    "savedCard": "Card PNG 1080×1920 salvo!",
    "cardIdxLabel": "Índice",
    "cardModeLabel": "Modo"
  },
  "de": {
    "title": "Telefonangst & Mailbox-Panik: 3-Zeilen-Start-Skript | DopaBrain",
    "heroTitle": "Telefonangst überwinden: Dein 3-Zeilen-Einstiegsskript",
    "heroLead": "Ein simpler 2-Min-Anruf liegt seit Wochen schwer im Magen? Prüfe 5 Blockaden lokal und lies einfach deinen vorbereiteten 3-Zeilen-Start vor.",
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
    "metaDesc": "Ein 2-Min-Anruf beim Arzt, Amt oder Kunden seit 3 Wochen aufgeschoben? Analysiere 5 Telefon-Hemmschwellen lokal mit fertigem 3-Zeilen-Einstieg & Mailbox-Text.",
    "kicker": "SOZIALE ANGST • TELEFON- & MAILBOX-STARTERKIT",
    "chip1": "5 Telefon-Loops",
    "chip2": "3-Zeiler + Mailbox",
    "step1Badge": "SCHRITT 1 • TELEFON-HEMMUNG PRÜFEN (1 = LEICHT, 5 = VERMEIDEND)",
    "step1Title": "Was macht den Druck auf die grüne Anruftaste so schwer?",
    "step1Sub": "Alle Angaben bleiben zu 100 % privat und lokal in deinem Browser.",
    "inputLabel": "Optional: Der EINE Anruf + mein 1-Satz-Anliegen (100 % lokal):",
    "ctaBtn": "Mein 3-Zeilen-Anrufskript bauen",
    "resultBadge": "SCHRITT 2 • DEIN BLOCKADEFREIES ANRUF-SKRIPT",
    "noteTitle": "Mein heutiges Anruf-Ziel",
    "meterLabel": "Anruf-Bereitschaft",
    "scriptTitle": "Exakter 3-Zeilen-Einstieg + ruhiger Mailbox-Text",
    "stepsTitle": "3 Tricks für 90 Sekunden Erleichterung statt wochenlangem Druck",
    "stickyTitle": "Sieh, wie sich soziale & Erwartungsangst über deinen Tag verteilt.",
    "stickySub": "Starte den kostenlosen 2-Min-Angsttypen-Test",
    "stickyBtn": "Angsttyp-Test →"
  },
  "fr": {
    "title": "Peur du Téléphone & Répondeur : Kit d’Amorce en 3 Lignes | DopaBrain",
    "heroTitle": "Dépasser la Peur d’Appeler : Script Prêt en 3 Lignes",
    "heroLead": "Repousser un coup de fil de 2 minutes depuis des semaines ? Démêlez 5 freins en local et lisez simplement votre amorce en 3 lignes avec filet répondeur.",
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
    "metaDesc": "Un appel de 2 min chez le médecin ou la banque repoussé depuis 3 semaines ? Auditez 5 blocages en local et préparez 3 lignes prêtes à lire + un modèle répondeur.",
    "kicker": "ANXIÉTÉ SOCIALE • KIT APPEL & RÉPONDEUR EN 3 LIGNES",
    "chip1": "5 freins d’appel",
    "chip2": "3 lignes + répondeur",
    "step1Badge": "ÉTAPE 1 • MESURER L’APPRÉHENSION D’APPELER (1 = AISÉ, 5 = ÉVITÉ)",
    "step1Title": "Qu’est-ce qui rend si lourd le geste d’appuyer sur Appeler ?",
    "step1Sub": "Vos réponses restent 100 % locales dans votre navigateur.",
    "inputLabel": "Optionnel : L’UNIQUE appel repoussé + mon objectif en 1 phrase (100 % local) :",
    "ctaBtn": "Créer mon script appel & répondeur",
    "resultBadge": "ÉTAPE 2 • VOTRE TRAME ZÉRO BLOCAGE EN 3 LIGNES",
    "noteTitle": "Mon appel cible du jour",
    "meterLabel": "Score d’aisance d’appel",
    "scriptTitle": "Amorce exacte en 3 lignes + message calme de répondeur",
    "stepsTitle": "3 astuces pour transformer l’angoisse en soulagement en 90 secondes",
    "stickyTitle": "Envie d’explorer comment l’anxiété sociale teinte vos journées ?",
    "stickySub": "Faites le test Type d’Anxiété gratuit en 2 min",
    "stickyBtn": "Test anxiété →"
  },
  "ru": {
    "title": "Набор из 3 строк против страха телефонных звонков | DopaBrain",
    "heroTitle": "Набор из 3 строк против страха телефонных звонков",
    "heroLead": "Сделайте отложенный 2-минутный звонок спокойно с подсказкой из 3 строк на стикере.",
    "back": "← Wellness Lab"
  },
  "hi": {
    "title": "फ़ोन कॉल और वॉइसमेल घबराहट 3-लाइन स्टार्टर किट | DopaBrain",
    "heroTitle": "फ़ोन कॉल और वॉइसमेल घबराहट 3-लाइन स्टार्टर किट",
    "heroLead": "3-लाइन ओपनिंग नोट और शांत पॉज़ वाक्य के साथ टाली हुई कॉल 2 मिनट में निपटाएं।",
    "back": "← Wellness Lab"
  },
  "id": {
    "title": "Kit Pemula 3 Baris Atasi Takut Menelepon | DopaBrain",
    "heroTitle": "Kit Pemula 3 Baris Atasi Takut Menelepon",
    "heroLead": "Selesaikan telepon 2 menit yang tertunda dengan catatan pembuka 3 baris dan jeda tenang.",
    "back": "← Wellness Lab"
  },
  "tr": {
    "title": "Telefon Görüşmesi Kaygısı 3 Satırlık Başlangıç Kiti | DopaBrain",
    "heroTitle": "Telefon Görüşmesi Kaygısı 3 Satırlık Başlangıç Kiti",
    "heroLead": "Ertelenen 2 dakikalık aramaları 3 satırlık açılış notuyla rahatça tamamlayın.",
    "back": "← Wellness Lab"
  }
};

  var AXES = [
  {
    "id": "mind_blank_fear",
    "en": "Mind-Blank Fear — Worrying I’ll stumble over my name or forget why I called",
    "ko": "머릿속 백지 공포 — 상대가 받자마자 말이 꼬이거나 용건을 잊을까 봐 두려움",
    "zh": "害怕脑子一片空白——担心一接通连自己名字都结巴或忘了为什么打来",
    "ja": "頭が真っ白になる恐怖 — 繋がった瞬間に名前を噛んだり用件を忘れそう",
    "de": "Blackout-Angst — Sorge, beim Namen zu stottern oder den Grund zu vergessen",
    "fr": "Peur du trou noir — Crainte de bafouiller son nom ou d’oublier la raison de l’appel",
    "es": "Pánico al pitido del buzón — Colgar en silencio al oír el contestador automático",
    "pt": "Travamento no bip — Desligar mudo assim que entra a gravação automática"
  },
  {
    "id": "surprise_question_dread",
    "en": "Unscripted Curveballs — Fearing they’ll ask for an account number or date I don’t have ready",
    "ko": "돌발 질문 걱정 — 준비 안 된 예약 번호나 날짜를 갑자기 물어볼까 봐 긴장함",
    "zh": "怕对方突然反问——担心被问到账号、单号或日期而手里刚好没准备",
    "ja": "予想外の質問への恐怖 — 番号や日付を急に聞かれて手元になかったらと怖い",
    "de": "Überraschungsfragen — Sorge vor Kundennummern oder Daten, die nicht bereitliegen",
    "fr": "Peur de la question piège — Crainte qu’on demande un numéro ou une date non préparés",
    "es": "Olvidar tu teléfono al final — Apresurarte tanto al dejar recado que dices mal el número",
    "pt": "Correr no número de retorno — Falar o telefone rápido demais no final do recado"
  },
  {
    "id": "bothering_stranger",
    "en": "\"I’m Bothering Them\" Guilt — Feeling intrusive calling someone whose job is to answer",
    "ko": "민폐 죄책감 — 응대가 업무인 곳에 전화하면서도 방해하는 기분이 듦",
    "zh": "“怕打扰别人”内疚——哪怕对方本来就是专职接电话，也觉得自己很冒昧",
    "ja": "「迷惑では」罪悪感 — 電話対応が仕事の相手に対しても申し訳なく感じる",
    "de": "„Ich störe“-Schuld — Sich aufdringlich fühlen bei Leuten, deren Job das Antworten ist",
    "fr": "Culpabilité de déranger — Se sentir indiscret envers quelqu’un payé pour répondre",
    "es": "Miedo a interrumpir — Sentir que llamar molesta más que escribir correo",
    "pt": "Receio de atrapalhar — Achar que ligar incomoda mesmo quando resolve rápido"
  },
  {
    "id": "voicemail_freeze",
    "en": "Voicemail Beep Panic — Hanging up awkwardly the moment an automated greeting plays",
    "ko": "음성사서함 당황 — 자동응답 삐 소리가 나면 당황해서 그냥 끊어 버림",
    "zh": "听见语音信箱“嘀”一声就慌——一听到自动提示音就手忙脚乱直接挂断",
    "ja": "留守電ビープ音フリーズ — 自動音声が出た瞬間に慌てて切ってしまう",
    "de": "Mailbox-Beep-Panik — Bei automatischer Ansage reflexartig auflegen",
    "fr": "Panique du bip répondeur — Raccrocher maladroitement dès la messagerie vocale",
    "es": "Que alguien cerca escuche — Tensión si hay compañeros o familia en la habitación",
    "pt": "Medo de ouvirem perto — Vergonha de falar com gente no mesmo cômodo"
  },
  {
    "id": "weeks_of_micro_dread",
    "en": "3-Week Tax for a 2-Min Call — Carrying daily guilt far heavier than the call itself",
    "ko": "2분 전화를 3주간 걱정 — 실제 통화보다 미루는 동안의 스트레스가 10배 큼",
    "zh": "为2分钟电话付三周心理税——每天背着比打电话本身重十倍的内疚感",
    "ja": "2分の電話に3週間の精神コスト — 実際の通話より重い罪悪感を毎日引きずる",
    "de": "3 Wochen Steuer für 2 Min — Täglich schwerere Schuld als der Anruf selbst",
    "fr": "3 semaines d’impôt mental — Porter chaque jour une culpabilité pire que l’appel",
    "es": "Postergar semanas — Dejar que una llamada de 2 minutos pese toda la semana",
    "pt": "Adiar por semanas — Deixar uma ligação de 2 minutos pesar na cabeça por dias"
  }
];

  var TIERS = {
  "low": {
    "en": {
      "T": "High Call Avoidance — Write 3 Bullets on Paper, Stand Up & Dial on a 3-2-1 Count",
      "D": "Phone anxiety thrives on lack of visual cues and fear of blanking out. Writing your exact first sentence, key ID/date, and a calm pause phrase (\"Let me check that for one second!\") on a sticky note eliminates 90% of the freeze.",
      "S": "\"Hi, my name is [Name]—I’m calling about [1-line goal]. Could you point me to the right person or help me check [Detail]?\" (Pause phrase: \"Great, give me two seconds to jot that down.\")",
      "L": [
        "Jot 3 items before dialing: 1) Your opening line · 2) Account/date info · 3) Pen in hand.",
        "Stand up or pace slowly while talking—upright posture opens your diaphragm and steadies your voice.",
        "Count \"3-2-1\" and tap Call before your brain negotiates another delay; reward yourself immediately after hanging up."
      ]
    },
    "ko": {
      "T": "통화 회피 높음 — 종이에 3줄 메모를 적고 일어서서 3-2-1 카운트 후 바로 걸어 보세요",
      "D": "전화 공포는 표정이 보이지 않는 상태에서 말이 막힐까 두려워 생깁니다. 첫 문장·필요한 번호·여유 문구(\"잠시만 확인해 볼게요\") 3줄을 메모지에 적어 두고 읽으면 말 막힘의 90%가 사라집니다.",
      "S": "\"안녕하세요, [이름]입니다. [한 줄 용건] 때문에 연락드렸는데요, 확인 부탁드릴 수 있을까요?\" (여유 멘트: \"네, 잠시만요—메모하면서 들을게요!\")",
      "L": [
        "걸기 전 메모지에 ①첫 문장 ②예약/계좌 정보 ③펜 3가지만 미리 준비하세요.",
        "앉아서 움츠리기보다 서서 천천히 걸으며 통화하면 호흡과 목소리가 훨씬 편안해집니다.",
        "\"3-2-1\"을 세고 생각이 끼어들기 전에 누른 뒤, 끊자마자 시원한 물 한 잔으로 보상해 주세요."
      ]
    },
    "zh": {
      "T": "重度拖延回避 — 便利贴写3行要点、站起身倒数「3-2-1」直接点拨号",
      "D": "电话焦虑往往来自缺少视觉表情和害怕卡壳。在手边纸条提前写好第一句话、关键单号以及一句缓冲金句（“请稍等我核对一秒钟！”），就能直接消掉90%的慌张。",
      "S": "“您好，我叫 [姓名]，这次来电想咨询/办理 [1句话目标]。方便请您帮忙查一下或转接处理吗？”（缓冲金句：“好的没问题，请等我两秒记下来~”）",
      "L": [
        "拨号前在纸上备好3样：1) 照念开场第一句 · 2) 身份证/单号/备选日期 · 3) 拿好笔。",
        "接通时站起来或慢慢踱步——挺直身体能打开横膈膜，声音立刻稳很多。",
        "默念「3-2-1」不给大脑讨价还价的时间直接按下拨号，挂断立刻奖励自己喝口好喝的！"
      ]
    },
    "ja": {
      "T": "電話回避レベル高 — 付箋に3行メモ・立ち上がって「3-2-1」で発信ボタンを押す",
      "D": "電話不安の正体は「表情が見えない」と「言葉に詰まる恐怖」です。最初の1文・会員番号・時間稼ぎフレーズ（「少々お待ちください確認します！」）を紙に書くだけで9割解決します。",
      "S": "「お忙しいところすみません、[名前]と申します。[1行の用件]の件でお電話しました。担当の方かご確認をお願いできますでしょうか？」（時間稼ぎ：「はい、少しメモしますね」）",
      "L": [
        "掛ける前にメモ3点を揃える：1) 冒頭そのまま読む1文 · 2) 番号/予約候補日 · 3) ペン。",
        "通話中は立ってゆっくり歩く——背筋が伸び横隔膜が開くと声が震えにくくなります。",
        "脳が言い訳を始める前に「3-2-1」でタップし、切った瞬間に小さなご褒美を自分にあげる。"
      ]
    },
    "de": {
      "T": "Hohe Anruf-Vermeidung — 3 Stichpunkte notieren, aufstehen & bei 3-2-1 wählen",
      "D": "Telefonangst entsteht ohne Mimik und aus Blackout-Sorge. Den ersten Satz, wichtige Daten und einen Pausen-Satz („Einen kurzen Moment, ich schaue nach!“) auf Papier lösen 90 % des Freezes.",
      "S": "„Guten Tag, mein Name ist [Name] – ich rufe an wegen [1-Satz-Ziel]. Könnten Sie mir dazu kurz weiterhelfen?“ (Pausen-Satz: „Geben Sie mir zwei Sekunden zum Mitschreiben.“)",
      "L": [
        "Vor dem Wählen 3 Dinge bereit legen: 1) Erster Satz · 2) Nummern/Daten · 3) Stift.",
        "Beim Sprechen aufstehen – aufrechte Haltung beruhigt Atmung und Stimme.",
        "„3-2-1“ zählen und tippen, bevor dein Kopf weiter verhandelt; danach direkt belohnen."
      ]
    },
    "fr": {
      "T": "Fort évitement — Notez 3 points sur papier, levez-vous et appelez au compte « 3-2-1 »",
      "D": "L’angoisse vient du manque de visuel et de la peur du blanc. Écrire votre toute première phrase, vos numéros et une phrase tampon (« Deux secondes, je vérifie ça ! ») supprime 90 % du blocage.",
      "S": "« Bonjour, je m’appelle [Prénom] — j’appelle au sujet de [objectif en 1 ligne]. Pourriez-vous m’aider ou m’orienter ? » (Tampon : « Très bien, deux secondes que je note. »)",
      "L": [
        "Préparez 3 choses avant d’appeler : 1) Phrase d’ouverture · 2) Numéro/dates · 3) Stylo en main.",
        "Tenez-vous debout en parlant : la posture ouvre le diaphragme et pose la voix.",
        "Comptez « 3-2-1 » et lancez l’appel avant que votre cerveau négocie ; récompensez-vous juste après."
      ]
    },
    "es": {
      "T": "Bloqueo alto con llamadas/buzón — Ponte de pie, lee 3 líneas y da tu número al inicio y final",
      "D": "El miedo al buzón nace de improvisar contra el reloj. Si ya tienes el recado de 15 segundos escrito y dices tu teléfono pausado dos veces, nunca vuelves a colgar en el pitido.",
      "S": "Atiende: \"Hola, soy [Nombre]. Llamo por [gestión]; ¿con quién puedo verlo?\" | Buzón: \"Hola, soy [Nombre], mi número es [xxx-xxx-xxx]. Llamo por [gestión]. Repito mi teléfono [xxx-xxx-xxx]. ¡Gracias!\"",
      "L": [
        "Levántate al marcar y da un paseo lento en un cuarto tranquilo: estar de pie despeja la voz.",
        "En buzón de voz, di tu número de contacto al principio y repítelo despacio al final.",
        "Cuenta 3-2-1 y pulsa Llamar antes de reescribir la nota mentalmente."
      ]
    },
    "pt": {
      "T": "Trava forte com ligações — Fique de pé, leia 3 linhas e diga seu número 2 vezes",
      "D": "O pavor da caixa postal vem de tentar improvisar contra o relógio. Com o texto de 15 segundos pronto na tela e o telefone dito devagar no início e no fim, você não congela mais no bip.",
      "S": "Se atender: \"Oi, sou [Nome], ligo sobre [assunto]; consegue me orientar?\" | Caixa postal: \"Oi, sou [Nome], meu número é [xx-xxxxx-xxxx]. Ligo sobre [assunto]. Repetindo: [xx-xxxxx-xxxx]. Obrigado!\"",
      "L": [
        "Levante da cadeira e vá para um canto isolado ao discar — ficar de pé abre o fôlego.",
        "Na caixa postal, fale seu telefone logo após o nome e repita devagar ao encerrar.",
        "Conte 3-2-1 e toque em Ligar antes de inventar outra desculpa para amanhã."
      ]
    }
  },
  "mid": {
    "en": {
      "T": "Mild Phone Nerves — Prep One Sticky Note & Batch 2 Calls Together",
      "D": "Once call #1 ends smoothly, momentum carries you straight through call #2.",
      "S": "\"Two minutes of awkwardness beats two weeks of nagging guilt.\"",
      "L": [
        "Write your callback number at the top for voicemails.",
        "Make routine calls right after lunch when energy steadies.",
        "Remember: a slight stumble sounds completely human."
      ]
    },
    "ko": {
      "T": "가벼운 통화 긴장 — 포스트잇 1장 메모로 2통을 한 번에 처리하세요",
      "D": "첫 통화 1통만 넘기면 긴장이 풀려 두 번째 통화는 훨씬 가볍게 끝납니다.",
      "S": "\"2분의 어색함이 2주간의 찝찝한 죄책감을 끝낸다.\"",
      "L": [
        "부재중 대비 회신 번호를 메모 맨 위에 적어 두세요.",
        "점심 직후 에너지가 안정될 때 몰아서 처리해 보세요.",
        "말이 살짝 더듬어져도 상대는 전혀 신경 쓰지 않습니다."
      ]
    },
    "zh": {
      "T": "轻度拨号紧张 — 写1张小便利贴，趁热打包连打2通电话",
      "D": "第一通顺利挂断后的松快顺势，能一口气轻松带你打完第二通。",
      "S": "“两分钟的小局促，完胜两星期压在心头的琐事债。”",
      "L": [
        "便利贴最上面先写好自己手机号，留语音信箱直接照念。",
        "选在午饭后精力稳、对方也容易接通的时间拨出常规电话。",
        "记着：哪怕话尾略微结巴一下下，听起来也完全自然有温度。"
      ]
    },
    "ja": {
      "T": "軽い電話緊張 — 付箋1枚を用意して2本まとめて一気に片付ける",
      "D": "1本目が無事終わった達成感の勢いで、2本目も驚くほど軽く掛けられます。",
      "S": "「2分のぎこちなさは、2週間引きずるモヤモヤに必ず勝つ。」",
      "L": [
        "留守電用に自分の折り返し番号をメモの一番上に書いておく。",
        "事務的な電話は気分が安定している昼過ぎにまとめて掛ける。",
        "少し言葉に詰まっても、人間味があってまったく問題ないと思い出す。"
      ]
    },
    "de": {
      "T": "Leichtes Telefon-Fieber — 1 Klebezettel nutzen & 2 Anrufe bündeln",
      "D": "Läuft Anruf Nr. 1 glatt, trägt dich der Schwung mühelos durch Nr. 2.",
      "S": "„Zwei Minuten Unbehagen schlagen zwei Wochen schlechtes Gewissen.“",
      "L": [
        "Eigene Rückrufnummer für Mailboxen ganz nach oben schreiben.",
        "Routine-Anrufe nach dem Mittagessen bündeln.",
        "Ein kleiner Hänger klingt völlig normal und menschlich."
      ]
    },
    "fr": {
      "T": "Léger trac — 1 post-it préparé et 2 appels regroupés à la suite",
      "D": "Une fois le premier appel passé, l’élan vous porte tout droit pour le second.",
      "S": "« Deux minutes de gêne valent mieux que deux semaines de culpabilité. »",
      "L": [
        "Notez votre numéro de rappel tout en haut pour les répondeurs.",
        "Passez les appels courants après le déjeuner quand l’énergie est stable.",
        "Un léger hésitement sonne parfaitement humain."
      ]
    },
    "es": {
      "T": "Fricción moderada — Agrupa 2 llamadas cortas con nota delante",
      "D": "Con apoyo visual sencillo resuelves sin atasco; la primera llamada rompe la barrera para las siguientes.",
      "S": "\"Hola, llamo breve sobre [tema]; ¿prefieren verlo ahora o dejo mensaje?\"",
      "L": [
        "Usa auriculares para tener las manos libres y anotar nombres o códigos.",
        "Si cae en buzón, sonríe levemente al leer tu frase final: suaviza el tono al instante.",
        "Toma un vaso de agua apenas cuelgues para cerrar el microestrés."
      ]
    },
    "pt": {
      "T": "Atrito médio — Resolva 2 ligações seguidas com cola na tela",
      "D": "Com o roteiro na frente você flui bem; passar da primeira chamada já limpa o peso da lista.",
      "S": "\"Oi! É ligação rápida sobre [assunto] — pode falar agora por 2 minutinhos?\"",
      "L": [
        "Use fone para deixar mãos livres para anotar protocolo.",
        "Se cair na caixa postal, dê um sorriso leve lendo o recado — muda a firmeza da voz.",
        "Comemore o alívio imediato assim que encerrar."
      ]
    }
  },
  "high": {
    "en": {
      "T": "Confident Caller — Smooth, Low-Friction Phone Habits",
      "D": "You knock out voice admin quickly without letting it pile up.",
      "S": "\"Quick clarity beats endless back-and-forth threads.\"",
      "L": [
        "Keep jotting key confirmation numbers during calls.",
        "Batch admin calls into one 15-min weekly slot.",
        "Enjoy the instant relief of closed loops."
      ]
    },
    "ko": {
      "T": "여유로운 통화 감각 — 불필요한 미루기 없이 깔끔히 해결합니다",
      "D": "전화 업무를 미루지 않고 가볍게 처리하는 좋은 리듬을 갖고 있습니다.",
      "S": "\"짧은 통화 한 통이 10통의 문자를 대신한다.\"",
      "L": [
        "통화 중 접수 번호·담당자 이름을 짧게 적는 습관을 유지하세요.",
        "주 1회 15분 행정 통화 슬롯을 활용해 보세요.",
        "미완료 항목이 사라지는 개운함을 만끽하세요."
      ]
    },
    "zh": {
      "T": "从容拨号达人 — 高效利落的语音沟通习惯",
      "D": "你习惯把需要通话确认的事干脆清掉，不让它们囤成待办大山。",
      "S": "“两分钟说清的事，好过十个来回文字拉扯。”",
      "L": [
        "通话时顺手记下确认回执号或对方姓氏。",
        "每周设一个15分钟行政通话批处理时段。",
        "享受一件件清掉待办事项的爽快解脱感。"
      ]
    },
    "ja": {
      "T": "スムーズな通話習慣 — 手早く片付く快適ルーティン",
      "D": "電話案件を溜め込まず、手際よく処理できています。",
      "S": "「長いチャット往復より、2分の通話のほうがずっと明快。」",
      "L": [
        "通話中に確認番号や担当者名を手早くメモする癖を続ける。",
        "週1回15分の「事務電話まとめタイム」を作る。",
        "タスクが完了する瞬間のスッキリ感を楽しむ。"
      ]
    },
    "de": {
      "T": "Souveräner Anrufer — Reibungslose Telefon-Routine",
      "D": "Du klärst Anliegen zügig direkt am Hörer statt sie aufzustapeln.",
      "S": "„Kurze Klarheit schlägt endlose Nachrichten-Ketten.“",
      "L": [
        "Bestätigungsnummern beim Telefonieren kurz mitschreiben.",
        "Routine-Anrufe einmal pro Woche in 15 Min bündeln.",
        "Die schnelle Erleichterung erledigter Punkte genießen."
      ]
    },
    "fr": {
      "T": "Appel serein — Habitudes fluides et sans friction",
      "D": "Vous réglez rapidement ce qui doit être appelé sans laisser s’entasser.",
      "S": "« Deux minutes de clarté valent dix échanges écrits interminables. »",
      "L": [
        "Notez les numéros de dossier pendant l’appel.",
        "Regroupez l’administratif sur un créneau hebdomadaire de 15 min.",
        "Savourez le soulagement immédiat des boucles bouclées."
      ]
    },
    "es": {
      "T": "Buena fluidez telefónica — Cierres claros y eficientes",
      "D": "Manejas llamadas y contestadores sin bloqueo. Mantén el hábito de repetir números despacio.",
      "S": "\"Mensaje corto, número pausado dos veces y tema resuelto en 90 segundos.\"",
      "L": [
        "Deja siempre tu mejor franja horaria si esperas devolución de llamada.",
        "Anota fecha y hora de la llamada para seguimiento rápido.",
        "Celebra resolver en 2 minutos lo que costaría días de espera."
      ]
    },
    "pt": {
      "T": "Boa desenvoltura — Recados objetivos e retorno fácil",
      "D": "Você já lida bem com ligações e recados gravados. Mantenha o cuidado de soletrar números devagar.",
      "S": "\"Recado direto em 15 segundos, número pausado duas vezes e assunto resolvido.\"",
      "L": [
        "Informe sempre o melhor horário para receber retorno.",
        "Anote data e nome de quem atendeu no mesmo bloco.",
        "Aproveite a velocidade de resolver em 2 minutos."
      ]
    }
  }
};

  var STORAGE_KEY = "dopabrain_phone_dread_v1";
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
      window.gtag('event', "phone_call_dread_complete", {
        tool_slug: "phone-call-voicemail-dread-reset",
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
      var shareUrl = "https://dopabrain.com/portal/tools/phone-call-voicemail-dread-reset.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
      }
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute();
      var tObj = pickTier(res.tier);
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "phone-call-voicemail-dread-reset",
        filename: "dopabrain-phone-call-voicemail-dread-reset-card.png",
        badge: t('kicker'),
        headline: tObj.T,
        subtitle: t('meterLabel') + ': ' + res.pct + '%',
        metrics: [
          { label: t('cardIdxLabel') || 'Index', value: res.pct + '%' },
          { label: t('cardModeLabel') || 'Mode', value: res.band.toUpperCase() }
        ],
        quote: tObj.S,
        accent: "#f59e0b",
        accent2: "#ef4444"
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
