/* Last-Minute Event Anxiety & Honest RSVP Calibration Kit
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "Last-Minute Event Anxiety & Honest RSVP Calibration Kit | DopaBrain",
    "metaDesc": "Two hours before a party or dinner suddenly wanting to cancel everything? Tell genuine burnout apart from normal anticipatory jitters locally—and copy either a 45-min cameo plan or a warm, guilt-free decline.",
    "kicker": "SOCIAL CALM • PRE-EVENT DREAD & HONEST RSVP CALIBRATION KIT",
    "heroTitle": "Last-Minute Event Anxiety & Honest RSVP Calibration Kit",
    "heroLead": "Two hours before a party or dinner suddenly wanting to cancel everything? Tell genuine burnout apart from normal anticipatory jitters locally—and copy either a 45-min cameo plan or a warm, guilt-free decline.",
    "chip1": "5 Dread vs Drain Checks",
    "chip2": "45-Min Cameo or Warm Cancel",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • CHECK YOUR PRE-EVENT SIGNALS (1 = READY, 5 = OVERWHELMED)",
    "step1Title": "What is driving the urge to cancel tonight’s plans?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: The event + my honest 45-minute cameo cap OR warm reschedule date (100% local):",
    "ctaBtn": "Calibrate My RSVP & Copy Warm Script",
    "resultBadge": "STEP 2 • YOUR HONEST RSVP & ZERO-GUILT SCRIPT",
    "noteTitle": "My Clear Plan Tonight",
    "meterLabel": "Event Energy Margin",
    "scriptTitle": "Warm, Honest Text (Cameo Heads-Up OR Kind Cancel With New Date)",
    "stepsTitle": "3 Rules That Keep Friendships Warm Without Burning Yourself Out",
    "stickyTitle": "See how anticipatory social anxiety interacts with your nervous system.",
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
    "title": "모임·약속 직전 취소 충동 점검 & 45분 참석·정중 거절 스크립트 | DopaBrain",
    "metaDesc": "모임 2시간 전만 되면 갑자기 취소하고 싶고 죄책감이 밀려오나요? 진짜 체력 방전과 단순 예기 불안을 구분하고 45분 짧은 참석 플랜 또는 따뜻한 취소 멘트를 선택하세요.",
    "kicker": "사교 불안 케어 · 약속 직전 취소 충동 점검 & 45분 참석/정중 거절 키트",
    "heroTitle": "모임·약속 직전 취소 충동 점검 & 45분 참석·정중 거절 스크립트",
    "heroLead": "모임 2시간 전만 되면 갑자기 취소하고 싶고 죄책감이 밀려오나요? 진짜 체력 방전과 단순 예기 불안을 구분하고 45분 짧은 참석 플랜 또는 따뜻한 취소 멘트를 선택하세요.",
    "chip1": "5가지 불안 vs 방전",
    "chip2": "45분 참석·따뜻한 거절",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 모임 직전 긴장·에너지 상태 점검 (1 = 여유, 5 = 완전 방전)",
    "step1Title": "오늘 약속을 취소하고 싶게 만드는 가장 큰 이유는?",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
    "inputLabel": "선택: 오늘 약속 + 45분만 들르기 목표 또는 다음 만남 대체 날짜 (100% 로컬):",
    "ctaBtn": "내 약속 판단 & 따뜻한 스크립트 보기",
    "resultBadge": "2단계 • 후회와 죄책감을 줄이는 약속 조율 프로토콜",
    "noteTitle": "오늘 나의 깔끔한 약속 계획",
    "meterLabel": "사교 에너지 여유도",
    "scriptTitle": "상대 기분을 지키며 깔끔하게 전하는 1줄 문자",
    "stepsTitle": "체력과 우정을 모두 지키는 3가지 약속 원칙",
    "stickyTitle": "약속 전 예기 불안이 내 불안 패턴과 어떻게 연결되는지 알아볼까요?",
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
    "title": "临行前聚会焦虑与体面回复/取消校准工具 | DopaBrain",
    "heroTitle": "临行前聚会焦虑与坦诚赴约校准器",
    "heroLead": "聚会或晚饭前两小时突然只想取消在家躺着？在本地分清真耗竭与常规临门紧张，备好“露面45分钟”或温柔改期的零愧疚短信。",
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
    "metaDesc": "聚会前两小时突然想全盘放鸽子？在本地分辨是真正耗竭还是常见的临出门怯场，一键复制“只露面45分钟”方案或真诚零愧疚的改期短信。",
    "kicker": "社交松弛 • 临行前赴约焦虑与坦诚回复校准",
    "chip1": "5项赴约自查",
    "chip2": "45分钟露面或改期",
    "step1Badge": "第 1 步 • 检视临出门前的退缩信号（1 = 轻松，5 = 极度抗拒）",
    "step1Title": "是什么触发了今晚想临时取消聚会的冲动？",
    "step1Sub": "所有评估和具体活动备注仅保存在本地浏览器，绝不外泄。",
    "inputLabel": "选填：聚会名目 + 我坦诚设定的45分钟露面上限 OR 具体改期日（100%本地）：",
    "ctaBtn": "校准回复并生成零愧疚话术",
    "resultBadge": "第 2 步 • 你的坦诚赴约或温和改期方案",
    "noteTitle": "我的今晚清晰方案",
    "meterLabel": "赴约精力余量",
    "scriptTitle": "温暖坦诚短信（露面报备 OR 诚恳改期+约下次）",
    "stepsTitle": "既不内耗自己又不冷落朋友的3条社交守则",
    "stickyTitle": "看看预期性社交焦虑是如何牵动神经系统的。",
    "stickySub": "体验免费的2分钟焦虑类型测试",
    "stickyBtn": "焦虑类型 →"
  },
  "ja": {
    "title": "ドタキャン罪悪感＆直前の外出億劫を整理する返信キット | DopaBrain",
    "heroTitle": "予定直前の億劫・正直な返信バランス調整キット",
    "heroLead": "待ち合わせ2時間前に急に行きたくなくなる？本当の限界か「行く前だけの腰の重さ」かをローカルで見極め、45分参加宣言または温かいリスケ文面を作成。",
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
    "metaDesc": "食事会やイベントの2時間前になって急に全部キャンセルしたくなる？本当の消耗か一時的な気後れかをローカル診断し「45分だけ顔出し」または誠実なリスケ文を作成。",
    "kicker": "社交の余裕 • 直前の予定キャンセル罪悪感＆正直返信",
    "chip1": "5つの不安要因",
    "chip2": "45分顔出し・リスケ",
    "step1Badge": "STEP 1 • 直前のキャンセル衝動をチェック（1 = 元気、5 = 消耗中）",
    "step1Title": "今夜の予定を取りやめたくなる一番の理由は何ですか？",
    "step1Sub": "回答や予定メモはブラウザ内のみで処理され、外部送信はありません。",
    "inputLabel": "任意：イベント名＋「45分だけ顔出し」上限または具体的な別日案（100%ローカル）：",
    "ctaBtn": "返信方針と温かな文面を作る",
    "resultBadge": "STEP 2 • 罪悪感ゼロの正直な返信プラン",
    "noteTitle": "今夜のクリアな選択",
    "meterLabel": "社交エネルギー余力",
    "scriptTitle": "温かく誠実な連絡（早帰り宣言 OR 別日提案キャンセル）",
    "stepsTitle": "無理せず友情を温かく保つ3つのルール",
    "stickyTitle": "予期的な対人不安が自律神経にどう影響しているか確認してみましょう。",
    "stickySub": "無料の2分不安タイプ診断へ",
    "stickyBtn": "不安タイプ →"
  },
  "es": {
    "title": "Kit de Ansiedad Pre-Evento y Cancelación Honesta Sin Culpa | DopaBrain",
    "metaDesc": "¿Dos horas antes de una cena quieres cancelar todo de golpe? Distingue en local entre agotamiento real y nervios previos, y copia plan breve de 45 min o cancelación cálida.",
    "kicker": "CALMA SOCIAL • KIT DE CONFIRMACIÓN Y CANCELACIÓN HONESTA",
    "heroTitle": "Kit de Nervios Pre-Evento y Cancelación Honesta Sin Culpa",
    "heroLead": "¿Faltan dos horas para salir y te dan ganas de cancelar todo? Separa agotamiento genuino de nervios previos en local y elige llegada breve de 45 min o baja amable.",
    "chip1": "5 Chequeos de Energía",
    "chip2": "Visita 45m o Baja Amable",
    "chip3": "100% Privado (Local)",
    "step1Badge": "PASO 1 • REVISA TUS SEÑALES PRE-EVENTO (1 = LISTO, 5 = SATURADO)",
    "step1Title": "¿Qué está impulsando las ganas de cancelar el plan de hoy?",
    "step1Sub": "Todas tus respuestas permanecen 100% privadas en tu navegador local; ningún dato personal sale del dispositivo.",
    "inputLabel": "Opcional: El evento + mi tope honesto de 45 min O nueva fecha amable (100% local):",
    "ctaBtn": "Calibrar Mi Respuesta y Copiar Guion",
    "resultBadge": "PASO 2 • TU RESPUESTA HONESTA Y GUION SIN CULPA",
    "noteTitle": "Mi Plan Claro para Hoy",
    "meterLabel": "Margen de Energía Social",
    "scriptTitle": "Mensaje Cálido y Honesto (Visita Breve o Reprogramación)",
    "stepsTitle": "3 Reglas que Cuidan Amistades Sin Agotarte",
    "stickyTitle": "Mira cómo interactúa la ansiedad social anticipatoria con tu sistema nervioso.",
    "stickySub": "Haz gratis el Test de Tipo de Ansiedad en 2 Min",
    "stickyBtn": "Test de Ansiedad →",
    "skip": "Ir a la herramienta",
    "back": "← Laboratorio de Bienestar Mental",
    "langLabel": "Idioma:",
    "resetBtn": "Reiniciar",
    "storyBtn": "Guardar Tarjeta Resumen 1080×1920 (PNG)",
    "copyBtn": "Copiar Guion",
    "shareBtn": "Compartir Herramienta",
    "faqTitle": "Preguntas Frecuentes",
    "refTitle": "Marcos Psicológicos y Referencias",
    "discTitle": "Aviso Editorial de Autorreflexión:",
    "discText": "Este espacio interactivo es una herramienta educativa de autorreflexión y no sustituye diagnóstico clínico ni tratamiento médico.",
    "privacy": "Política de Privacidad",
    "terms": "Términos",
    "copied": "¡Guion del plan copiado!",
    "shared": "¡Enlace de la herramienta copiado!",
    "savedCard": "¡Tarjeta PNG 1080×1920 guardada!",
    "cardIdxLabel": "Índice",
    "cardModeLabel": "Modo"
  },
  "pt": {
    "title": "Kit de Ansiedade Pré-Evento e Cancelamento Honesto Sem Culpa | DopaBrain",
    "metaDesc": "Duas horas antes da festa ou jantar batendo vontade de cancelar tudo? Separe localmente exaustão real de frio na barriga prévio e copie ida rápida de 45 min ou desmarque gentil.",
    "kicker": "CALMA SOCIAL • KIT DE RSVP E CANCELAMENTO HONESTO",
    "heroTitle": "Kit de Nervosismo Pré-Evento e Cancelamento Sem Culpa",
    "heroLead": "Faltam duas horas para sair e bateu vontade súbita de desmarcar tudo? Diferencie exaustão real de frio na barriga no navegador e escolha entre ir 45 min ou remarcar.",
    "chip1": "5 Checagens de Energia",
    "chip2": "Passada 45m ou Remarque",
    "chip3": "100% Privado (Local)",
    "step1Badge": "PASSO 1 • VERIFIQUE SINAIS PRÉ-EVENTO (1 = PRONTO, 5 = SATURADO)",
    "step1Title": "O que está puxando a vontade de cancelar os planos de hoje?",
    "step1Sub": "Todas as suas respostas ficam 100% privadas no navegador local; nenhum dado pessoal sai do dispositivo.",
    "inputLabel": "Opcional: O evento + meu limite honesto de 45 min OU nova data gentil (100% local):",
    "ctaBtn": "Calibrar Meu RSVP e Copiar Roteiro",
    "resultBadge": "PASSO 2 • SEU RSVP HONESTO E FALA SEM CULPA",
    "noteTitle": "Meu Plano Claro para Hoje",
    "meterLabel": "Margem de Energia Social",
    "scriptTitle": "Mensagem Gentil e Honesta (Passada Rápida ou Nova Data)",
    "stepsTitle": "3 Regras que Mantêm Amizades Fortes Sem Esgotar Você",
    "stickyTitle": "Veja como a ansiedade social antecipatória atua no sistema nervoso.",
    "stickySub": "Faça grátis o Teste de Tipo de Ansiedade em 2 Min",
    "stickyBtn": "Teste de Ansiedade →",
    "skip": "Ir para a ferramenta",
    "back": "← Laboratório de Bem-Estar Mental",
    "langLabel": "Idioma:",
    "resetBtn": "Reiniciar",
    "storyBtn": "Salvar Cartão Resumo 1080×1920 (PNG)",
    "copyBtn": "Copiar Roteiro",
    "shareBtn": "Compartilhar Ferramenta",
    "faqTitle": "Perguntas Frequentes",
    "refTitle": "Modelos Psicológicos e Referências",
    "discTitle": "Nota Editorial de Autorreflexão:",
    "discText": "Este espaço interativo é uma ferramenta educativa de autorreflexão e não substitui diagnóstico clínico ou tratamento médico.",
    "privacy": "Política de Privacidade",
    "terms": "Termos",
    "copied": "Roteiro do plano copiado!",
    "shared": "Link da ferramenta copiado!",
    "savedCard": "Cartão PNG 1080×1920 salvo!",
    "cardIdxLabel": "Índice",
    "cardModeLabel": "Modo"
  },
  "de": {
    "title": "Kurzfristiger Verabredungs-Druck & ehrliche Absage | DopaBrain",
    "heroTitle": "Lampenfieber vor Treffen & ehrliche Zu-/Absage",
    "heroLead": "Zwei Stunden vorher willst du plötzlich kneifen? Trenne echte Erschöpfung von normaler Anlauf-Unruhe lokal – mit 45-Min-Option oder ehrlichem Ersatztermin.",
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
    "metaDesc": "2 Stunden vor der Party plötzlich alles absagen wollen? Unterscheide echte Erschöpfung von normalem Start-Lampenfieber lokal – mit 45-Min-Stippvisite oder warmer Absage.",
    "kicker": "SOZIALE RUHE • VERABREDUNGS-DRUCK & EHRLICHE ABSAGE",
    "chip1": "5 Druck-Faktoren",
    "chip2": "45-Min oder Absage",
    "step1Badge": "SCHRITT 1 • VORAB-SIGNALE PRÜFEN (1 = BEREIT, 5 = ÜBERFORDERT)",
    "step1Title": "Was treibt gerade den Impuls, heute Abend abzusagen?",
    "step1Sub": "Alle Angaben bleiben zu 100 % privat und lokal in deinem Browser.",
    "inputLabel": "Optional: Event + mein 45-Min-Zeitlimit ODER neuer Terminvorschlag (100 % lokal):",
    "ctaBtn": "Antwort kalibrieren & Text bauen",
    "resultBadge": "SCHRITT 2 • DEIN SCHULDFREIER ZU-/ABSAGE-PLAN",
    "noteTitle": "Mein klarer Plan für heute Abend",
    "meterLabel": "Soziale Energiereserve",
    "scriptTitle": "Herzliche Nachricht (Kurzbesuch ODER Absage mit neuem Datum)",
    "stepsTitle": "3 Regeln für warme Freundschaften ohne Selbstüberforderung",
    "stickyTitle": "Prüfe, wie Erwartungsangst auf dein Nervensystem wirkt.",
    "stickySub": "Starte den kostenlosen 2-Min-Angsttypen-Test",
    "stickyBtn": "Angsttyp-Test →"
  },
  "fr": {
    "title": "Anxiété Avant Sortie & Annulation Sans Culpabilité | DopaBrain",
    "heroTitle": "Gérer le Trac d’Avant-Sortie & Répondre Sans Culpabilité",
    "heroLead": "Deux heures avant, vous voulez tout annuler ? Triez en local vraie fatigue et appréhension passagère, puis copiez un passage de 45 min ou une annulation aimable.",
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
    "metaDesc": "Envie de tout annuler 2 heures avant un dîner ? Distinguez en local vrai épuisement et trac anticipatoire — avec option passage express de 45 min ou report chaleureux.",
    "kicker": "AISANCE SOCIALE • ANXIÉTÉ D’AVANT-SOIRÉE & RÉPONSE HONNÊTE",
    "chip1": "5 signaux clés",
    "chip2": "45 min ou report",
    "step1Badge": "ÉTAPE 1 • ÉVALUER LES SIGNAUX D’AVANT-SORTIE (1 = PRÊT, 5 = SATURÉ)",
    "step1Title": "Qu’est-ce qui déclenche l’envie d’annuler votre sortie ce soir ?",
    "step1Sub": "Vos réponses restent 100 % locales dans votre navigateur.",
    "inputLabel": "Optionnel : L’événement + mon plafond de 45 min OU une date de report (100 % local) :",
    "ctaBtn": "Calibrer ma réponse sans culpabilité",
    "resultBadge": "ÉTAPE 2 • VOTRE PLAN HONNÊTE POUR CE SOIR",
    "noteTitle": "Mon choix clair ce soir",
    "meterLabel": "Marge d’énergie sociale",
    "scriptTitle": "Message chaleureux (prévenir d’un coucou court OU reporter avec une date)",
    "stepsTitle": "3 règles pour garder des amis proches sans vous vider",
    "stickyTitle": "Voyez comment l’anxiété d’anticipation agit sur votre système nerveux.",
    "stickySub": "Faites le test Type d’Anxiété gratuit en 2 min",
    "stickyBtn": "Test anxiété →"
  },
  "ru": {
    "title": "Кит против тревоги перед встречей и вежливой отмены | DopaBrain",
    "heroTitle": "Кит против тревоги перед встречей и вежливой отмены",
    "heroLead": "Отличите реальную усталость от волнения: визит на 45 минут или тёплый перенос на новую дату.",
    "back": "← Wellness Lab"
  },
  "hi": {
    "title": "लास्ट-मिनट इवेंट चिंता और ईमानदार RSVP किट | DopaBrain",
    "heroTitle": "लास्ट-मिनट इवेंट चिंता और ईमानदार RSVP किट",
    "heroLead": "असली थकान व घबराहट को अलग करें: 45-मिनट विज़िट या नई तारीख के साथ विनम्र संदेश।",
    "back": "← Wellness Lab"
  },
  "id": {
    "title": "Kit Cemas Sebelum Acara & Skrip Batal Sopan | DopaBrain",
    "heroTitle": "Kit Cemas Sebelum Acara & Skrip Batal Sopan",
    "heroLead": "Bedakan lelah asli vs gugup sesaat: mampir 45 menit atau batal hangat dengan jadwal pengganti.",
    "back": "← Wellness Lab"
  },
  "tr": {
    "title": "Son Dakika Etkinlik Kaygısı ve Nazik İptal Kiti | DopaBrain",
    "heroTitle": "Son Dakika Etkinlik Kaygısı ve Nazik İptal Kiti",
    "heroLead": "Gerçek yorgunlukla ön kaygıyı ayırın: 45 dk uğrama veya yeni tarihli sıcak iptal mesajı.",
    "back": "← Wellness Lab"
  }
};

  var AXES = [
  {
    "id": "genuine_physical_exhaustion",
    "en": "True Physical Depletion — Running on <5h sleep, illness, or emotional overload today",
    "ko": "진짜 체력 고갈 — 수면 부족·컨디션 저하로 물리적 에너지가 바닥난 상태",
    "zh": "真身体耗竭——昨晚睡不足5小时、生病不适或情绪已经彻底透支",
    "ja": "本当の身体的消耗 — 睡眠5時間未満、体調不良、またはメンタルが完全に枯渇",
    "de": "Echte körperliche Erschöpfung — Unter 5 Std. Schlaf, kränklich oder emotional leer",
    "fr": "Vrai épuisement physique — Moins de 5 h de sommeil, fébrile ou saturé aujourd’hui",
    "es": "Agotamiento Físico Real — Arrastrar <5h de sueño, malestar físico o sobrecarga hoy",
    "pt": "Esgotamento Físico Real — Rodando com <5h de sono, mal-estar ou sobrecarga hoje"
  },
  {
    "id": "anticipatory_jitters",
    "en": "Classic 2-Hour Pre-Event Jitters — Feeling dread right before leaving even though you usually enjoy it once there",
    "ko": "출발 2시간 전 예기 불안 — 막상 가면 괜찮은데 나가기 직전에만 유독 귀찮고 떨림",
    "zh": "典型两小时前怯场——临出门前很想逃，但以往真到了现场其实都挺开心",
    "ja": "直前2時間の尻込み — 行く前だけ憂鬱だが、行ってみると意外と楽しいタイプ",
    "de": "Klassisches Start-Fieber — Unlust kurz vorher, obwohl es vor Ort meist schön wird",
    "fr": "Trac classique H-2 — Appréhension avant de partir alors qu’une fois sur place tout va bien",
    "es": "Nervios Clásicos 2 Horas Antes — Pereza al salir aunque sueles disfrutar al llegar",
    "pt": "Frio na Barriga Clássico 2h Antes — Aperto antes de sair mesmo curtindo ao chegar lá"
  },
  {
    "id": "all_or_nothing_stay",
    "en": "All-or-Nothing Stay Trap — Thinking \"If I go I must stay 4 hours until midnight\"",
    "ko": "전부 아니면 전무 — \"한 번 가면 밤 12시까지 끝까지 있어야 한다\"는 압박감",
    "zh": "要么不去要么熬通宵——总以为“只要去了就必须撑满4小时到散场”",
    "ja": "全か無かの罠 — 「行くなら深夜まで4時間フル滞在しなきゃ」と思い込む",
    "de": "Alles-oder-nichts-Falle — Denken: „Wenn ich gehe, muss ich 4 Std. bleiben“",
    "fr": "Piège du tout-ou-rien — Croire que venir oblige à rester 4 h jusqu’à la fin",
    "es": "Trampa de Quedarse Todo-o-Nada — Creer \"si voy, debo quedarme 4 horas hasta medianoche\"",
    "pt": "Armadilha de Ficar Tudo-ou-Nada — Achar \"se eu for, preciso ficar 4 horas até meia-noite\""
  },
  {
    "id": "elaborate_fake_excuse",
    "en": "Fake-Excuse Guilt — Inventing dramatic lies instead of a short, warm honest note",
    "ko": "거짓 핑계 죄책감 — 짧고 솔직한 양해 대신 복잡한 거짓말을 지어내다 더 괴로움",
    "zh": "编假借口内疚——硬编戏剧化谎言，反而不敢发一条简短真诚的实话",
    "ja": "嘘の言い訳への罪悪感 — 短い正直な一言より大げさな作り話を考えて苦しい",
    "de": "Lügen-Schuld — Dramatische Ausreden erfinden statt knapp ehrlich zu bleiben",
    "fr": "Culpabilité du faux prétexte — Inventer une grosse excuse au lieu d’un mot simple et vrai",
    "es": "Culpa de Excusa Inventada — Crear mentiras dramáticas en vez de una nota breve sincera",
    "pt": "Culpa da Desculpa Inventada — Inventar histórias mirabolantes em vez de nota breve sincera"
  },
  {
    "id": "last_minute_ghosting",
    "en": "Waiting Until 15 Min Before — Delaying the text out of guilt, which hurts hosts most",
    "ko": "임박 통보 — 미안해서 미루다가 15분 전에야 연락해 오히려 더 미안해짐",
    "zh": "拖到开场前15分钟才说——因为内疚一直不敢发，反而最耽误组织者",
    "ja": "15分前までの先延ばし — 罪悪感で連絡が遅れ、一番主催者を困らせてしまう",
    "de": "Aufschieben bis 15 Min vorher — Aus Schuld warten, was Gastgeber am meisten trifft",
    "fr": "Attendre 15 min avant — Retarder le SMS par culpabilité, ce qui pénalise l’hôte",
    "es": "Avisar 15 Minutos Antes — Demorar el mensaje por culpa, que es lo que más incomoda",
    "pt": "Deixar para 15 Min Antes — Adiar o aviso por culpa, o que mais frustra quem convidou"
  }
];

  var TIERS = {
  "low": {
    "en": {
      "T": "Truly Drained — Cancel Early & Warmly With a Concrete Replacement Date (Zero Fake Excuses)",
      "D": "When you are genuinely depleted, pushing through builds resentment. Friends rarely mind an honest early heads-up—what preserves trust is warmth, zero elaborate lies, and proposing a specific coffee/call next week.",
      "S": "\"Hey [Name], I’m completely wiped out today and wouldn’t be great company—I’m so sorry to miss tonight! Can I treat you to coffee next Thursday or Saturday to catch up properly?\"",
      "L": [
        "Send the honest text as early as you know—never wait until 10 minutes before start time.",
        "Skip dramatic fake excuses; \"running on empty today\" is warm, adult, and relatable.",
        "Always include a concrete follow-up invite so the other person feels valued, not brushed off."
      ]
    },
    "ko": {
      "T": "진짜 방전 상태 — 거짓 핑계 없이 일찍·따뜻하게 양해를 구하고 대체 날짜를 먼저 제안하세요",
      "D": "진짜 체력이 바닥났을 때 억지로 가면 서로 피곤해집니다. 거짓말을 길게 늘어놓기보다 일찍 솔직하고 따뜻하게 알리고, 구체적인 다음 만남 날짜를 먼저 제안하면 신뢰가 오히려 단단해집니다.",
      "S": "\"[이름]아, 오늘 컨디션이 너무 떨어져서 도저히 제대로 함께하기 어려울 것 같아 미리 연락해. 정말 미안해! 다음 주 목요일이나 토요일에 내가 커피 살게, 그때 꼭 얼굴 보자!\"",
      "L": [
        "못 갈 것 같다면 10분 전까지 끌지 말고 결정되는 즉시 일찍 연락하세요.",
        "복잡한 거짓말은 빼고 \"오늘 체력이 바닥나서\"처럼 담백하고 진솔하게 전하세요.",
        "상대가 거절당했다고 느끼지 않도록 구체적인 다음 만남 제안 1줄을 꼭 덧붙이세요."
      ]
    },
    "zh": {
      "T": "真实精力枯竭 — 趁早温和取消 + 主动提出具体替代约见日（不编假借口）",
      "D": "真透支时硬撑只会攒怨气。朋友很少介意提前收到真诚说明——守住信任的关键在于态度温暖、不编复杂谎言，并主动提议下周具体某天喝咖啡或通话。",
      "S": "“抱歉呀 [名字]！我今天整个人电量彻底耗干了，去了一定迷糊状态不好，实在很可惜今晚缺席！下周四或周六我请你喝咖啡补聊好不好？”",
      "L": [
        "一旦确定撑不住就尽早发消息，千万别拖到开场前10分钟。",
        "省掉夸张借口；“今天实在精力见底”既真实又温和拉近距离。",
        "一定附带具体的下次邀约日，让对方感到你很重视这段关系而不是敷衍推脱。"
      ]
    },
    "ja": {
      "T": "本当に消耗状態 — 嘘なしで早めに温かく断り「具体的な代替案」を添える",
      "D": "完全に限界のときに無理して参加すると不満しか残りません。正直で早めの連絡に加え、具体的な別日を提案すれば信頼は揺らぎません。",
      "S": "「〇〇ごめん、今日体力が本当に底をついていて全然良い時間になれなさそう…今夜は本当に残念だけどお休みさせて！来週木曜か土曜にお茶ご馳走させてくれない？」",
      "L": [
        "無理だと分かった時点で即連絡（開始10分前まで引き延ばさない）。",
        "作り話は不要。「今日はエネルギー切れで」のほうが誠実で大人らしい。",
        "「来週の〇日」と具体的な代案をセットにして、相手を大切に思う気持ちを伝える。"
      ]
    },
    "de": {
      "T": "Echt erschöpft — Früh & herzlich mit konkretem Ersatztermin absagen (keine Ausreden)",
      "D": "Wer völlig leer hingeht, sammelt nur Groll. Freunde verzeihen frühe, ehrliche Absagen leicht – Vertrauen bleibt durch Wärme und ein konkretes neues Datum.",
      "S": "„Hey [Name], ich bin heute komplett platt und wäre keine gute Gesellschaft – tut mir so leid für heute Abend! Darf ich dich nächste Woche Donnerstag oder Samstag zum Kaffee einladen?“",
      "L": [
        "Ehrlich schreiben, sobald du es merkst – nie erst 10 Minuten vor Start.",
        "Große Ausreden weglassen; „heute komplett leer“ ist warm und erwachsen.",
        "Immer einen konkreten Folgetermin vorschlagen, damit Wertschätzung spürbar bleibt."
      ]
    },
    "fr": {
      "T": "Vraiment à plat — Annulez tôt avec chaleur et une date précise de remplacement",
      "D": "Se forcer à bout de souffle nourrit la rancœur. Un mot honnête envoyé tôt ne vexe pas si vous montrez de l’affection et proposez un vrai créneau la semaine suivante.",
      "S": "« Coucou [Prénom], je suis complètement vidé(e) aujourd’hui et je ne serais pas en état de profiter — pardon de manquer ce soir ! Je t’invite au café jeudi ou samedi prochain ? »",
      "L": [
        "Prévenez dès que vous le savez — jamais à 10 minutes de l’heure.",
        "Évitez les romans mensongers : « je suis à plat aujourd’hui » sonne juste et humain.",
        "Proposez toujours une vraie option de rattrapage pour montrer que l’autre compte."
      ]
    },
    "es": {
      "T": "Vacío Real — Cancela Pronto con Calidez y Propón Nueva Fecha Concreta (Cero Mentiras)",
      "D": "Cuando estás verdaderamente agotado, forzar asistencia genera resentimiento. Los amigos agradecen un aviso temprano honesto: lo que cuida la confianza es calidez y proponer otra fecha concreta.",
      "S": "\"¡Hola [Nombre]! Hoy estoy completamente sin energía y no sería buena compañía — ¡qué pena perderme esta noche! ¿Te invito un café el próximo jueves o sábado para ponernos al día bien?\"",
      "L": [
        "Manda el aviso honesto apenas lo sepas: nunca esperes a 10 minutos antes.",
        "Salta excusas inventadas complejas: \"hoy vengo con batería en cero\" es adulto y cercano.",
        "Incluye siempre una invitación concreta siguiente para que la persona se sienta valorada."
      ]
    },
    "pt": {
      "T": "Sem Bateria Real — Desmarque Cedo com Carinho e Nova Data Concreta (Zero Mentira)",
      "D": "Quando você está de fato esgotado, empurrar gera ressentimento. Amigos raramente se importam com aviso cedo sincero — o que preserva confiança é afeto e propor novo encontro concreto.",
      "S": "\"Oi [Nome]! Hoje estou completamente sem energia e não seria boa companhia — sinto muito perder hoje à noite! Posso pagar um café na próxima quinta ou sábado pra gente colocar o papo em dia?\"",
      "L": [
        "Mande o texto honesto assim que perceber — nunca deixe para 10 minutos antes.",
        "Pule desculpas dramáticas inventadas: \"hoje estou no zero de bateria\" é adulto e humano.",
        "Inclua sempre um convite concreto de retorno para a pessoa sentir apreço real."
      ]
    }
  },
  "mid": {
    "en": {
      "T": "Anticipatory Jitters — Try the 45-Minute Cameo Option (Permission to Leave Early!)",
      "D": "Behavioral activation shows pre-event dread peaks 90 minutes before arriving and usually drops within 15 minutes of walking in. Giving yourself explicit permission to stay just 45 minutes removes the trapped feeling.",
      "S": "\"So excited to see you tonight! Quick heads-up I have an early morning tomorrow, so I’ll drop by for the first hour to say hi and celebrate!\"",
      "L": [
        "Text your early-exit heads-up BEFORE arriving so leaving at minute 45 feels effortless.",
        "Arrive with 1 friendly question ready to skip awkward openings.",
        "Re-check your mood at minute 30: stay if energized, leave proudly at 45 if ready."
      ]
    },
    "ko": {
      "T": "예기 불안 구간 — \"45분만 반갑게 들르고 먼저 나오기\" 카메오 전략을 써 보세요",
      "D": "행동활성화 연구에 따르면 모임 전 불안은 출발 90분 전에 정점을 찍고 도착 후 15분이면 대부분 가라앉습니다. \"45분만 인사하고 먼저 나온다\"고 미리 정하면 압박감이 사라집니다.",
      "S": "\"오늘 너무 기대돼! 내일 아침 일정이 있어서 초반 1시간 정도 반갑게 얼굴 보고 먼저 들어갈 것 같아—이따 보자!\"",
      "L": [
        "도착 전에 \"초반 1시간만 들른다\"고 미리 알리면 45분 뒤 일어설 때 눈치가 전혀 안 보입니다.",
        "어색한 첫 5분을 넘길 가벼운 안부 질문 1개만 챙겨 가세요.",
        "30분 뒤 즐겁다면 더 있고, 피곤하면 약속대로 45분에 당당히 귀가하세요."
      ]
    },
    "zh": {
      "T": "常规临门怯场 — 试试「只露面45分钟」轻盈选项（先给自己准许早退！）",
      "D": "行为激活研究表明，去聚会前的紧张往往在开场前90分钟达到顶峰，进门15分钟后就会回落。提前允许自己只待45分钟，就能瞬间拿掉“被困住”的压迫感。",
      "S": "“今晚好开心能见你们！提前打声招呼我明早得早起，所以先过去露个面聊第一个小时哈！”",
      "L": [
        "出门前先发“我明早有事只聊前面一小会儿”，到45分钟退场时毫不尴尬。",
        "心里先备好1个轻巧问候问题，丝滑跳过开场寒暄卡顿。",
        "第30分钟感受一下状态：越聊越精神就多待，想走了就踏实满45分钟离开。"
      ]
    },
    "ja": {
      "T": "直前の尻込みモード — 「45分だけ顔出しプラン」を試す（早帰りOK許可！）",
      "D": "行動活性化研究では、行く前の不安は出発90分前がピークで現地に着いて15分で下がることが多いと知られています。「45分で帰っていい」と決めれば閉塞感が消えます。",
      "S": "「今日会えるの楽しみ！明日の朝ちょっと早いから最初の45分〜1時間だけ顔出すね！」",
      "L": [
        "到着前に「今日は早めに抜けるね」と先送りしておけば45分でスッと帰れる。",
        "最初の気まずさを越えるための質問ネタを1つだけ頭に用意して入る。",
        "30分時点で気分を再点検：楽しければ延長、疲れていたら誇らしく45分で帰宅。"
      ]
    },
    "de": {
      "T": "Anlauf-Lampenfieber — Die „45-Minuten-Stippvisite“ wählen (früh gehen erlaubt!)",
      "D": "Vorfreude-Unruhe gipfelt 90 Min vor Start und fällt oft 15 Min nach Ankunft ab. Die explizite Erlaubnis, nach 45 Min zu gehen, nimmt das Eingesperrt-Gefühl.",
      "S": "„Freu mich sehr auf euch heute Abend! Kurze Info vorab: Ich muss morgen früh raus und schaue für die erste dreiviertel Stunde kurz rein!“",
      "L": [
        "Die frühe Verabschiedung VORHER per Text ankündigen – dann ist Gehen leicht.",
        "Mit einer freundlichen Frage im Kopf ankommen.",
        "Nach 30 Min checken: bei Energie bleiben, sonst zufrieden nach 45 Min heim."
      ]
    },
    "fr": {
      "T": "Trac d’avant-départ — Tentez l’option « passage de 45 minutes » (droit de partir tôt !)",
      "D": "L’appréhension culmine 90 min avant et chute souvent 15 min après l’arrivée. S’autoriser d’avance un passage de 45 min enlève tout sentiment d’être piégé.",
      "S": "« Trop content(e) de vous voir ce soir ! Petit mot d’avance, j’ai un réveil tôt demain donc je passe juste la première heure pour trinquons et papoter ! »",
      "L": [
        "Annoncez votre départ anticipé AVANT d’arriver pour partir sans effort à T+45 min.",
        "Arrivez avec une question simple en tête pour briser la glace.",
        "Faites un point à 30 min : si ça vous porte, restez ; sinon, partez fier à 45 min."
      ]
    },
    "es": {
      "T": "Nervios Anticipatorios — Prueba la Opción Visita de 45 Minutos (¡Con Permiso de Salir Pronto!)",
      "D": "La activación conductual muestra que los nervios alcanzan pico 90 minutos antes y bajan 15 minutos después de llegar. Darte permiso explícito de quedarte solo 45 minutos quita la sensación de trampa.",
      "S": "\"¡Qué ilusión verlos hoy! Aviso rápido que madrugo mañana, así que paso la primera horita a saludar y celebrar!\"",
      "L": [
        "Avisa de tu salida temprana ANTES de llegar para irte al minuto 45 sin tensión.",
        "Lleva 1 pregunta amable pensada para saltar silencios iniciales.",
        "Recalibra al minuto 30: quédate si disfrutas o despídete orgulloso al 45 si toca descansar."
      ]
    },
    "pt": {
      "T": "Frio na Barriga Antecipatório — Teste a Passada de 45 Minutos (Com Permissão de Sair Cedo!)",
      "D": "A ativação comportamental mostra que a ansiedade atinge pico 90 min antes e cai 15 min depois de chegar. Dar-se permissão explícita para ficar só 45 minutos tira a sensação de prisão.",
      "S": "\"Super animado pra ver vocês hoje! Só avisando que acordo cedo amanhã, então passo na primeira horinha pra dar um oi e comemorar!\"",
      "L": [
        "Avise da saída antecipada ANTES de chegar para ir embora aos 45 min sem peso.",
        "Leve 1 pergunta simpática pronta para quebrar o gelo inicial.",
        "Reavalie aos 30 min: fique se animar ou saia feliz aos 45 se pedir descanso."
      ]
    }
  },
  "high": {
    "en": {
      "T": "Steady Social Margin — Enjoy Connection at Your Own Pace",
      "D": "Your energy and boundaries are aligned for a relaxed gathering.",
      "S": "\"Showing up lightly beats forcing perfection.\"",
      "L": [
        "Take a 3-minute quiet breather outside if noise climbs.",
        "Focus on 1–2 genuine conversations over working the whole room.",
        "Leave while you still feel good."
      ]
    },
    "ko": {
      "T": "충분한 사교 여유 — 편안한 페이스로 만남을 즐기실 상태입니다",
      "D": "에너지와 경계가 잘 맞아 편안하게 교류할 수 있는 좋은 컨디션입니다.",
      "S": "\"완벽하게 어울리려 애쓰지 않고 가볍게 함께하는 것만으로 충분하다.\"",
      "L": [
        "공간이 시끄러우면 잠깐 3분 바깥 공기를 쐬고 들어오세요.",
        "모두와 친해지려 하기보다 1~2명과 깊은 대화를 나눠 보세요.",
        "기분이 가장 좋을 때 기분 좋게 마무리하고 귀가하세요."
      ]
    },
    "zh": {
      "T": "社交余量稳定 — 按自己的节奏自在享受相聚",
      "D": "你的精力和边界都很稳当，放松去享受轻松的聚会吧。",
      "S": "“轻装到场，远胜过硬撑完美表现。”",
      "L": [
        "现场有点吵的话随时出去吸3分钟安静空气。",
        "专注1–2段真诚舒心的深聊，不必满场社交。",
        "趁兴致还好的时候体面告别回家。"
      ]
    },
    "ja": {
      "T": "社交マージン安定 — 自分のペースで心地よく楽しむ",
      "D": "エネルギーと境界線のバランスが良好です。肩の力を抜いてどうぞ。",
      "S": "「完璧に振る舞うより、軽やかに顔を出せるほうがずっと良い。」",
      "L": [
        "会場が賑やかすぎたら3分だけ外で深呼吸する。",
        "全員と話すより1〜2人との心地よい会話に集中する。",
        "まだ楽しいと思える余力のあるうちに切り上げる。"
      ]
    },
    "de": {
      "T": "Stabile Sozial-Reserve — Begegnungen im eigenen Tempo genießen",
      "D": "Energie und Grenzen sind gut im Einklang.",
      "S": "„Locker aufzutauchen schlägt verkrampfte Perfektion.“",
      "L": [
        "Bei hohem Lärmpegel 3 Min kurz an die frische Luft gehen.",
        "Auf 1–2 echte Gespräche statt den ganzen Raum konzentrieren.",
        "Gehen, solange die Stimmung angenehm ist."
      ]
    },
    "fr": {
      "T": "Marge sociale stable — Savourez la rencontre à votre rythme",
      "D": "Énergie et limites sont bien alignées pour passer un bon moment.",
      "S": "« Venir léger vaut mieux que forcer la perfection. »",
      "L": [
        "Prenez 3 minutes d’air calme dehors si le bruit monte.",
        "Privilégiez 1 à 2 vraies discussions plutôt que tout le salon.",
        "Partez pendant que vous êtes encore bien."
      ]
    },
    "es": {
      "T": "Margen Social Estable — Disfruta Conectar a Tu Ritmo",
      "D": "Tu energía y límites están alineados para una reunión relajada.",
      "S": "\"Presentarme ligero supera forzar perfección.\"",
      "L": [
        "Toma un respiro silencioso de 3 min afuera si sube el ruido.",
        "Enfócate en 1–2 charlas genuinas en vez de recorrer todo el salón.",
        "Despídete mientras aún te sientas bien."
      ]
    },
    "pt": {
      "T": "Margem Social Estável — Curta a Conexão no Seu Ritmo",
      "D": "Sua energia e limites estão alinhados para um encontro leve.",
      "S": "\"Aparecer leve vence forçar perfeição.\"",
      "L": [
        "Faça uma pausa de 3 min lá fora se o barulho subir.",
        "Foque em 1–2 boas conversas em vez de circular por todo o salão.",
        "Vá embora enquanto ainda estiver se sentindo bem."
      ]
    }
  }
};

  var STORAGE_KEY = "dopabrain_event_rsvp_v1";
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
      window.gtag('event', "event_rsvp_calm_complete", {
        tool_slug: "social-event-cancel-guilt-script",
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
      var shareUrl = "https://dopabrain.com/portal/tools/social-event-cancel-guilt-script.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
      }
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute();
      var tObj = pickTier(res.tier);
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "social-event-cancel-guilt-script",
        filename: "dopabrain-social-event-cancel-guilt-script-card.png",
        badge: t('kicker'),
        headline: tObj.T,
        subtitle: t('meterLabel') + ': ' + res.pct + '%',
        metrics: [
          { label: t('cardIdxLabel') || 'Index', value: res.pct + '%' },
          { label: t('cardModeLabel') || 'Mode', value: res.band.toUpperCase() }
        ],
        quote: tObj.S,
        accent: "#f97316",
        accent2: "#ec4899"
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
