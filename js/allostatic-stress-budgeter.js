/* Allostatic Stress Load & Daily Energy Budgeter
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "Allostatic Stress Load & Daily Energy Budgeter | DopaBrain",
    "metaDesc": "Wondering why small tasks feel heavy even after a weekend off? Map 5 hidden allostatic stress deposits locally and balance today’s energy budget before hitting empty.",
    "kicker": "ALLOSTATIC LOAD • DAILY ENERGY BUDGET",
    "heroTitle": "Allostatic Stress Load & Daily Energy Budgeter",
    "heroLead": "Wondering why small tasks feel heavy even after a weekend off? Map 5 hidden allostatic stress deposits locally and balance today’s energy budget before hitting empty.",
    "chip1": "5 Stress Deposits",
    "chip2": "Daily Budget Plan",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • RATE HIDDEN STRESS DEPOSITS TODAY (1 = LIGHT, 5 = HEAVY)",
    "step1Title": "What invisible loads are draining your daily energy budget?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: One non-essential obligation I will postpone or simplify today (100% local):",
    "ctaBtn": "Calculate My Stress Budget",
    "resultBadge": "STEP 2 • YOUR DAILY ALLOSTATIC ENERGY PLAN",
    "noteTitle": "Today’s Intentional Energy Trade-Off",
    "meterLabel": "Remaining Adaptive Reserve",
    "scriptTitle": "Self-Pacing Permission Line",
    "stepsTitle": "3 Immediate Moves to Lower Allostatic Load",
    "stickyTitle": "Want a full 60-second stress-load profile?",
    "stickySub": "Take the free Stress Check & get a personalized reset plan",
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
    "title": "만성 스트레스 부하·일일 에너지 예산 플래너 | DopaBrain",
    "metaDesc": "주말에 쉬었는데도 사소한 일에 쉽게 지치나요? 누적된 5가지 만성 스트레스 요인을 비공개로 점검하고 오늘의 에너지 예산을 균형 있게 재조정하세요.",
    "kicker": "만성 스트레스 부하 · 하루 에너지 예산표",
    "heroTitle": "만성 스트레스 부하·일일 에너지 예산 플래너",
    "heroLead": "주말에 쉬었는데도 사소한 일에 쉽게 지치나요? 누적된 5가지 만성 스트레스 요인을 비공개로 점검하고 오늘의 에너지 예산을 균형 있게 재조정하세요.",
    "chip1": "5가지 스트레스 부하",
    "chip2": "일일 에너지 예산",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 오늘의 누적 스트레스 부하 점검 (1 = 가벼움, 5 = 매우 무거움)",
    "step1Title": "오늘 내 에너지 통장에서 가장 크게 빠져나가는 보이지 않는 부하는?",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
    "inputLabel": "선택: 오늘 과감히 미루거나 단순화할 비핵심 일정 1가지 (100% 로컬):",
    "ctaBtn": "내 스트레스 에너지 예산 계산하기",
    "resultBadge": "2단계 • 오늘의 스트레스 부하 균형 플랜",
    "noteTitle": "오늘 내가 지키기로 한 에너지 절약 선택",
    "meterLabel": "남은 회복·적응 여유 에너지",
    "scriptTitle": "속도를 조절하는 자기 허용 문장",
    "stepsTitle": "스트레스 부하를 낮추는 3가지 즉시 행동",
    "stickyTitle": "60초 만에 나의 전체 스트레스 지수를 점검해 볼까요?",
    "stickySub": "무료 스트레스 체크로 현재 긴장도와 회복 루틴 확인",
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
    "chip3": "100% 本地隐私",
    "step1Sub": "所有作答与备注仅保存在你的本地浏览器中，绝不上传至任何服务器。",
    "skip": "跳至工具正文",
    "back": "← Wellness Lab",
    "langLabel": "语言：",
    "resetBtn": "重置",
    "storyBtn": "保存 1080×1920 总结卡片 (PNG)",
    "copyBtn": "复制话术",
    "shareBtn": "分享工具",
    "faqTitle": "常见问题",
    "refTitle": "心理学框架与参考文献",
    "discTitle": "编辑与自我觉察声明：",
    "discText": "本交互工作区仅为自我觉察与教育参考工具，不替代临床诊断或医疗治疗。",
    "privacy": "隐私政策",
    "terms": "服务条款",
    "copied": "已复制定制话术！",
    "shared": "已复制工具链接！",
    "savedCard": "已保存 1080×1920 PNG 总结卡片！",
    "title": "慢性压力负荷与每日能量预算器 | DopaBrain",
    "heroTitle": "慢性压力负荷与每日能量预算器",
    "heroLead": "排查5大隐性压力消耗，在耗竭前科学平衡今日精力预算与恢复节奏。",
    "metaDesc": "好奇为什么休息过一个周末，做点小事还是觉得累？在本地盘点5大隐性生理心理压力存款，透支前先配平今日能量预算。",
    "kicker": "稳态负荷 • 每日能量预算管理",
    "chip1": "5项压力存款",
    "chip2": "每日预算方案",
    "step1Badge": "第1步 • 评估今日隐性压力负荷（1 = 轻缓，5 = 沉重）",
    "step1Title": "今日有哪些看不见的消耗正从你的能量账户悄悄扣款？",
    "inputLabel": "可选：今天我愿意推迟或简化的 1 件非核心事项（100% 本地）：",
    "ctaBtn": "计算今日压力能量预算",
    "resultBadge": "第2步 • 你的每日稳态能量配平方案",
    "noteTitle": "今日有意识的节能取舍",
    "meterLabel": "剩余适应储备能量",
    "scriptTitle": "自我步调调整许可语",
    "stepsTitle": "降低稳态负荷的 3 个即时动作",
    "stickyTitle": "想做一个 60 秒完整的压力负荷自画像吗？",
    "stickySub": "体验免费压力自测并获取定制重置方案",
    "stickyBtn": "压力检测 →"
  },
  "ja": {
    "chip3": "100% ローカル非公開",
    "step1Sub": "回答やメモはお使いのブラウザ内のみに保存され、外部サーバーへ送信されません。",
    "skip": "ツール本文へ",
    "back": "← Wellness Lab",
    "langLabel": "言語：",
    "resetBtn": "リセット",
    "storyBtn": "1080×1920 まとめカードを保存 (PNG)",
    "copyBtn": "文面をコピー",
    "shareBtn": "ツールを共有",
    "faqTitle": "よくある質問",
    "refTitle": "心理学的フレームワーク・参考文献",
    "discTitle": "編集および自己理解に関するご案内：",
    "discText": "本ツールは教育・自己理解のためのセルフケアツールであり、臨床診断や医療行為ではありません。",
    "privacy": "プライバシーポリシー",
    "terms": "利用規約",
    "copied": "文面をコピーしました！",
    "shared": "ツールリンクをコピーしました！",
    "savedCard": "1080×1920 まとめカードを保存しました！",
    "title": "慢性ストレス負荷＆エネルギー予算設計 | DopaBrain",
    "heroTitle": "慢性ストレス負荷＆エネルギー予算設計",
    "heroLead": "隠れた5つのストレス消耗を可視化し、燃え尽き前に今日のエネルギー配分を整えます。",
    "metaDesc": "週末休んでも小さなタスクが重く感じる理由。隠れた5つの慢性ストレス負担（アロスタティック負荷）を整理し、ガス欠前に今日のエネルギー予算を組む。",
    "kicker": "アロスタティック負荷 • デイリーエネルギー予算",
    "chip1": "5つの蓄積負荷",
    "chip2": "今日の予算案",
    "step1Badge": "ステップ1 • 今日の隠れたストレス負荷を点検（1 = 軽い、5 = 非常に重い）",
    "step1Title": "今日のエネルギー残高を密かに削っている見えない負荷は？",
    "inputLabel": "任意：今日あえて後回し・簡素化する非コア予定1つ（100%ローカル）：",
    "ctaBtn": "ストレスエネルギー予算を計算",
    "resultBadge": "ステップ2 • 今日のアロスタティック負荷調整プラン",
    "noteTitle": "今日の意識的な省エネ選択",
    "meterLabel": "残りの適応余力エネルギー",
    "scriptTitle": "ペースを守る自己許可フレーズ",
    "stepsTitle": "ストレス負荷を今すぐ下げる3つの行動",
    "stickyTitle": "60秒で総合的なストレス負荷プロフィールも確認しますか？",
    "stickySub": "無料ストレスチェックで現在の緊張度を確認",
    "stickyBtn": "ストレス診断 →"
  },
  "es": {
    "title": "Presupuesto de Carga Alostática y Energía Diaria | DopaBrain",
    "metaDesc": "¿Las tareas pequeñas pesan demasiado incluso tras el fin de semana? Mapea 5 cargas alostáticas invisibles y equilibra tu presupuesto diario de energía.",
    "kicker": "CARGA ALOSTÁTICA • PRESUPUESTO DE ENERGÍA DIARIA",
    "heroTitle": "Calculadora de Carga Alostática y Energía Diaria",
    "heroLead": "¿Las tareas pequeñas pesan demasiado incluso tras el fin de semana? Mapea 5 depósitos de estrés acumulados y equilibra tu energía diaria antes de agotarte.",
    "chip1": "5 Cargas invisibles",
    "chip2": "Plan de gasto diario",
    "chip3": "100% Privado (local)",
    "step1Badge": "PASO 1 • VALORA TUS CARGAS OCULTAS DE HOY (1 = LIGERA, 5 = PESADA)",
    "step1Title": "¿Qué cargas invisibles están drenando tu presupuesto energético hoy?",
    "step1Sub": "Tus datos quedan 100% en tu navegador local; nada se sube a servidores.",
    "inputLabel": "Opcional: Una obligación no urgente que aplazaré o simplificaré hoy (100% local):",
    "ctaBtn": "Calcular mi presupuesto de estrés",
    "resultBadge": "PASO 2 • TU PLAN DIARIO DE ENERGÍA ALOSTÁTICA",
    "noteTitle": "Ajuste intencional de energía para hoy",
    "meterLabel": "Reserva adaptativa restante",
    "scriptTitle": "Frase de permiso para bajar el ritmo",
    "stepsTitle": "3 acciones inmediatas para bajar la carga alostática",
    "stickyTitle": "¿Quieres un perfil completo de tu nivel de estrés en 60 segundos?",
    "stickySub": "Haz el Test gratuito de Estrés y obtén tu guía",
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
    "title": "Orçamento de Carga Alostática e Energia Diária | DopaBrain",
    "metaDesc": "Pequenas tarefas parecem pesadas mesmo após descansar? Mapeie 5 depósitos invisíveis de estresse e equilibre seu orçamento diário de energia.",
    "kicker": "CARGA ALOSTÁTICA • ORÇAMENTO DIÁRIO DE ENERGIA",
    "heroTitle": "Orçamento de Carga Alostática e Energia Diária",
    "heroLead": "Pequenas tarefas parecem pesadas mesmo após descansar no fim de semana? Mapeie 5 fontes invisíveis de desgaste e proteja sua reserva hoje.",
    "chip1": "5 Cargas ocultas",
    "chip2": "Plano diário de energia",
    "chip3": "100% Privado (local)",
    "step1Badge": "PASSO 1 • AVALIE SUAS CARGAS OCULTAS HOJE (1 = LEVE, 5 = PESADA)",
    "step1Title": "Que desgastes invisíveis estão consumindo sua energia hoje?",
    "step1Sub": "Suas respostas permanecem 100% no seu navegador local.",
    "inputLabel": "Opcional: Uma obrigação não essencial que vou adiar ou simplificar hoje (100% local):",
    "ctaBtn": "Calcular meu orçamento de estresse",
    "resultBadge": "PASSO 2 • SEU PLANO DIÁRIO DE CARGA ALOSTÁTICA",
    "noteTitle": "Troca intencional de energia de hoje",
    "meterLabel": "Reserva adaptativa restante",
    "scriptTitle": "Frase de permissão para ajustar o ritmo",
    "stepsTitle": "3 medidas imediatas para aliviar a carga alostática",
    "stickyTitle": "Quer um retrato completo do seu estresse em 60 segundos?",
    "stickySub": "Faça o Check-up de Estresse gratuito",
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
    "chip3": "100% Lokal & Privat",
    "step1Sub": "Alle Antworten und Notizen bleiben zu 100 % lokal in deinem Browser – nichts wird übertragen.",
    "skip": "Zum Tool springen",
    "back": "← Wellness Lab",
    "langLabel": "Sprache:",
    "resetBtn": "Zurücksetzen",
    "storyBtn": "1080×1920 Karte speichern (PNG)",
    "copyBtn": "Skript kopieren",
    "shareBtn": "Tool teilen",
    "faqTitle": "Häufig gestellte Fragen",
    "refTitle": "Psychologische Modelle & Quellen",
    "discTitle": "Hinweis zur Selbstreflexion:",
    "discText": "Dieses interaktive Angebot dient der Selbstreflexion und ersetzt keine ärztliche oder psychotherapeutische Diagnose.",
    "privacy": "Datenschutz",
    "terms": "Nutzungsbedingungen",
    "copied": "Skript kopiert!",
    "shared": "Tool-Link kopiert!",
    "savedCard": "1080×1920 PNG-Karte gespeichert!",
    "title": "Allostatische Stresslast & Energie-Budget | DopaBrain",
    "heroTitle": "Allostatische Stresslast & Energie-Budget",
    "heroLead": "Erfasse 5 versteckte Stressfaktoren und plane dein realistisches Tages-Energiebudget.",
    "metaDesc": "Kleine Aufgaben fühlen sich trotz freiem Wochenende schwer an? Erfasse 5 versteckte allostatische Stressposten lokal und gleiche dein heutiges Energiebudget aus.",
    "kicker": "ALLOSTATISCHE LAST • TAGES-ENERGIEBUDGET",
    "chip1": "5 Stress-Posten",
    "chip2": "Tagesbudget-Plan",
    "step1Badge": "SCHRITT 1 • VERSTECKTE STRESS-EINZAHLUNGEN BEWERTEN (1 = LEICHT, 5 = SCHWER)",
    "step1Title": "Welche unsichtbaren Lasten zehren heute an deinem Energiekonto?",
    "inputLabel": "Optional: Eine nicht-essenzielle Pflicht für heute vereinfachen/verschieben (100 % lokal):",
    "ctaBtn": "Mein Stressbudget berechnen",
    "resultBadge": "SCHRITT 2 • DEIN ALLOSTATISCHER TAGES-ENERGIEPLAN",
    "noteTitle": "Mein bewusster Energie-Tausch heute",
    "meterLabel": "Verbleibende Anpassungsreserve",
    "scriptTitle": "Selbst-Erlaubnis für realistisches Tempo",
    "stepsTitle": "3 Sofort-Schritte zur Senkung der Stresslast",
    "stickyTitle": "Lust auf ein 60-Sekunden-Stress-Profil?",
    "stickySub": "Kostenlosen Stress-Check mit Reset-Plan machen",
    "stickyBtn": "Stress-Check →"
  },
  "fr": {
    "chip3": "100% Local & Privé",
    "step1Sub": "Toutes vos réponses et notes restent strictement privées dans votre navigateur.",
    "skip": "Aller à l’outil",
    "back": "← Wellness Lab",
    "langLabel": "Langue :",
    "resetBtn": "Réinitialiser",
    "storyBtn": "Enregistrer la carte 1080×1920 (PNG)",
    "copyBtn": "Copier le script",
    "shareBtn": "Partager l’outil",
    "faqTitle": "Questions fréquentes",
    "refTitle": "Cadres psychologiques et références",
    "discTitle": "Avertissement d’auto-réflexion :",
    "discText": "Cet espace interactif est un outil éducatif d’auto-réflexion et ne remplace ni un diagnostic clinique ni un avis médical.",
    "privacy": "Confidentialité",
    "terms": "Conditions",
    "copied": "Script copié !",
    "shared": "Lien de l’outil copié !",
    "savedCard": "Carte résumé 1080×1920 PNG enregistrée !",
    "title": "Budget Énergie & Charge Allostatique | DopaBrain",
    "heroTitle": "Budget Énergie & Charge Allostatique",
    "heroLead": "Identifiez 5 fuites invisibles de stress cumulé et équilibrez votre budget énergie du jour.",
    "metaDesc": "Pourquoi de petites tâches pèsent-elles autant même après un week-end ? Cartographiez 5 dépôts cachés de stress cumulé pour équilibrer votre budget énergie.",
    "kicker": "CHARGE ALLOSTATIQUE • BUDGET ÉNERGIE DU JOUR",
    "chip1": "5 Dépôts Stress",
    "chip2": "Budget du Jour",
    "step1Badge": "ÉTAPE 1 • ÉVALUEZ VOS CHARGES INVISIBLES (1 = LÉGER, 5 = LOURD)",
    "step1Title": "Quelles charges silencieuses puisent dans votre budget énergie ?",
    "inputLabel": "Optionnel : Une obligation secondaire à reporter ou simplifier (100 % local) :",
    "ctaBtn": "Calculer mon budget stress du jour",
    "resultBadge": "ÉTAPE 2 • VOTRE PLAN D’ÉNERGIE QUOTIDIEN",
    "noteTitle": "Mon arbitrage énergie du jour",
    "meterLabel": "Réserve d’adaptation restante",
    "scriptTitle": "Phrase d’autorisation pour ralentir",
    "stepsTitle": "3 gestes immédiats pour alléger la charge cumulée",
    "stickyTitle": "Envie d’un bilan complet de votre charge de stress en 60 s ?",
    "stickySub": "Passez le test Stress gratuit avec plan adapté",
    "stickyBtn": "Bilan Stress →"
  },
  "ru": {
    "title": "Бюджет энергии и аллостатической нагрузки | DopaBrain",
    "heroTitle": "Бюджет энергии и аллостатической нагрузки",
    "heroLead": "Выявите 5 скрытых утечек хронического стресса и сбалансируйте запас сил на день.",
    "back": "← Wellness Lab"
  },
  "hi": {
    "title": "एलोस्टैटिक स्ट्रेस लोड व एनर्जी बटर | DopaBrain",
    "heroTitle": "एलोस्टैटिक स्ट्रेस लोड व एनर्जी बटर",
    "heroLead": "5 छिपे हुए तनाव स्रोतों को पहचानें और थकान से पहले आज की ऊर्जा का संतुलन बनाएं।",
    "back": "← Wellness Lab"
  },
  "id": {
    "title": "Kalkulator Beban Stres & Anggaran Energi | DopaBrain",
    "heroTitle": "Kalkulator Beban Stres & Anggaran Energi",
    "heroLead": "Petakan 5 penguras stres tersembunyi dan atur anggaran energi harian sebelum burnout.",
    "back": "← Wellness Lab"
  },
  "tr": {
    "title": "Allostatik Stres Yükü ve Enerji Bütçesi | DopaBrain",
    "heroTitle": "Allostatik Stres Yükü ve Enerji Bütçesi",
    "heroLead": "5 gizli stres tüketimini haritalayın ve tükenmeden günlük enerji bütçenizi dengeleyin.",
    "back": "← Wellness Lab"
  }
};

  var AXES = [
  {
    "id": "sleep_deficit",
    "en": "Sleep & Circadian Debt — Running on fragmented or short sleep for 2+ nights",
    "ko": "수면·리듬 부채 — 이틀 이상 짧거나 끊긴 수면 상태로 버팀",
    "zh": "睡眠与节律欠债 — 连续两晚以上处于睡眠不足或断断续续状态",
    "ja": "睡眠・リズム負債 — 2晩以上、短時間睡眠や中途覚醒が続いている",
    "de": "Schlaf- & Rhythmusdefizit — Zwei oder mehr Nächte zu kurz oder zerstückelt geschlafen",
    "fr": "Dette de sommeil — Plus de deux nuits écourtées ou hachées d’affilée",
    "es": "Deuda de sueño y ritmo — Llevas 2+ noches con sueño corto o interrumpido",
    "pt": "Dívida de sono — Passando 2+ noites com sono curto ou fragmentado"
  },
  {
    "id": "emotional_masking",
    "en": "Emotional Masking — Staying upbeat or polite all day while feeling depleted",
    "ko": "감정 가면 피로 — 지쳐 있는데도 하루 종일 밝고 친절한 태도 유지",
    "zh": "情绪面具消耗 — 身心已很疲惫却整天保持笑容与礼貌营业",
    "ja": "感情マスク疲労 — 疲れているのに一日中明るく礼儀正しく振る舞っている",
    "de": "Emotionales Maskieren — Den ganzen Tag freundlich und souverän wirken trotz Erschöpfung",
    "fr": "Masque émotionnel — Rester souriant et disponible toute la journée malgré la fatigue",
    "es": "Enmascaramiento emocional — Sonreír o sostener buen ánimo todo el día estando agotado",
    "pt": "Máscara emocional — Manter simpatia o dia inteiro estando esgotado por dentro"
  },
  {
    "id": "decision_volume",
    "en": "Micro-Decision Fatigue — Making dozens of small choices with zero templates",
    "ko": "미세 결정 피로 — 기준 없이 수많은 작은 선택을 계속 처리함",
    "zh": "微决策疲劳 — 缺乏固定模板，整天做着几十个琐碎小决定",
    "ja": "微小な決断疲れ — ルール化されず毎日何十もの小さな選択を繰り返す",
    "de": "Mikro-Entscheidungsmüdigkeit — Dutzende kleine Entscheidungen ohne Standardroutine",
    "fr": "Fatigue décisionnelle — Multiplier les petits choix sans routines prêtes",
    "es": "Fatiga de microdecisiones — Decidir decenas de detalles cotidianos sin plantillas",
    "pt": "Fadiga de microdecisões — Tomar dezenas de pequenas decisões sem padrão pronto"
  },
  {
    "id": "unfinished_admin",
    "en": "Background Life Admin — Bills, forms, or unresolved logistics hovering mentally",
    "ko": "밀린 생활 행정 — 고지서·서류·연락 등 미처리 일이 머릿속에 맴돔",
    "zh": "悬而未决的生活杂务 — 账单、表格、待回邮件在脑后持续嗡嗡作响",
    "ja": "未処理の生活事務 — 請求・手続き・返信待ちが頭の片隅にずっと残る",
    "de": "Offene Alltags-Orga — Rechnungen, Formulare oder ausstehende Antworten schwirren im Kopf",
    "fr": "Admin en arrière-plan — Factures, démarches ou réponses en attente qui pèsent",
    "es": "Gestiones pendientes de fondo — Facturas, formularios o logística mental abierta",
    "pt": "Pendências em segundo plano — Contas, formulários ou logística rodando na cabeça"
  },
  {
    "id": "sensory_noise",
    "en": "Continuous Sensory Input — Commute noise, bright screens, or zero quiet breaks",
    "ko": "연속 감각 자극 — 소음·강한 조명·화면 노출로 고요한 틈이 없음",
    "zh": "持续感官噪音 — 通勤嘈杂、高亮度屏幕且全天缺乏安静空档",
    "ja": "連続的な感覚刺激 — 騒音・強い画面光ばかりで静かな余白がゼロ",
    "de": "Dauerhafter Reizpegel — Pendellärm, helle Bildschirme und keine stillen Pausen",
    "fr": "Surcharge sensorielle continue — Bruit, écrans vifs et zéro vraie pause calme",
    "es": "Ruido sensorial continuo — Tráfico, pantallas brillantes y cero pausas silenciosas",
    "pt": "Estímulo sensorial contínuo — Barulho de trajeto, telas fortes e zero pausa em silêncio"
  }
];

  var TIERS = {
  "low": {
    "enT": "Reserve Running Thin — Switch to Maintenance-Mode Energy Budget Today",
    "koT": "적응 여유 에너지 고갈 직전 — 오늘은 유지 모드로 예산을 줄이세요",
    "enD": "When cumulative allostatic load stacks across sleep, emotions, and admin, even small friction triggers exhaustion. Protect minimum essentials and add two quiet recovery pockets.",
    "koD": "수면·감정·생활 부하가 겹치면 작은 일도 버겁게 느껴집니다. 오늘은 필수 1~2가지만 남기고 의도적인 회복 구간을 먼저 확보하세요.",
    "enS": "\"My energy budget is real, not infinite. Protecting a smaller list today prevents a multi-day crash tomorrow.\"",
    "koS": "\"내 에너지 통장은 무한하지 않아. 오늘 목록을 줄여 지키는 것이 내일 더 큰 방전을 막는 가장 현명한 선택이야.\"",
    "enL": [
      "Cut today’s must-do list down to 1 essential output and defer optional errands.",
      "Insert two 10-minute zero-screen quiet breaks before dinner.",
      "Automate dinner and bedtime tonight so you make zero extra decisions after 8 PM."
    ],
    "koL": [
      "오늘 반드시 끝낼 일을 딱 1개로 줄이고 선택 일정은 과감히 미루세요.",
      "저녁 식사 전 화면 없는 10분 고요한 휴식을 2회 넣으세요.",
      "오후 8시 이후 추가 결정이 없도록 저녁 메뉴와 취침 루틴을 단순화하세요."
    ],
    "zhT": "适应储备接近见底 — 今日请切换至“维持模式”低功耗预算",
    "jaT": "適応予備力が枯渇寸前 — 今日はメンテナンスモードへ予算を縮小しましょう",
    "deT": "Reserve fast erschöpft — Heute auf Erhaltungs-Budget umschalten",
    "frT": "Réserve très basse — Passez en budget de maintenance aujourd’hui",
    "zhD": "当睡眠、情绪与琐事压力叠加时，很小的一点摩擦也会显得沉重。今天只保留核心必需，并先插入两段安静的回血间隙。",
    "jaD": "睡眠・感情・雑務の負荷が重なると些細なことも重く感じられます。今日は必須1〜2件だけ残し、静かな回復枠を先に確保してください。",
    "deD": "Wenn Schlaf-, Emotions- und Orga-Last zusammenkommen, erschöpft selbst Kleines. Reduzieren Sie heute auf Minima und schaffen Sie zwei ruhige Inseln.",
    "frD": "Quand sommeil, émotions et logistique s’accumulent, la moindre friction pèse lourd. Gardez l’essentiel et placez deux bulles de calme.",
    "zhS": "“我的精力预算实实在在是有限的。今天主动缩小清单，是为了避免明天陷入多日宕机。”",
    "jaS": "「私のエネルギー予算は有限。今日あえてリストを絞って守ることが、明日以降の大きな失速を防ぐ最善策。」",
    "deS": "„Mein Energiebudget ist real, nicht endlos. Eine kleinere Liste heute verhindert morgen den tagelangen Einbruch.“",
    "frS": "« Mon budget énergie est réel, pas illimité. Réduire la liste aujourd’hui évite la panne durable demain. »",
    "zhL": [
      "把今日必做项缩减为 1 项核心产出，其余可选项果断延期。",
      "晚饭前安排两次各 10 分钟、完全不看屏幕的静息暂停。",
      "今晚把晚餐与睡前流程极简化，晚上 8 点后不再做多余决定。"
    ],
    "jaL": [
      "今日絶対に終えるタスクを1つだけに絞り、任意予定は迷わず延期します。",
      "夕食前に画面なしの静かな10分休憩を2回入れます。",
      "20時以降は追加の決断がいらないよう夕食と就寝準備を簡素化します。"
    ],
    "deL": [
      "Heutige Pflichtliste auf 1 Kernaufgabe kürzen und Optionals verschieben.",
      "Vor dem Abendessen zweimal 10 Minuten stille Pause ohne Bildschirm einschieben.",
      "Abendessen und Routine vereinfachen – nach 20 Uhr keine weiteren Entscheidungen mehr."
    ],
    "frL": [
      "Réduisez votre liste du jour à 1 livrable essentiel et reportez le reste.",
      "Insérez deux pauses calmes de 10 min sans écran avant le dîner.",
      "Simplifiez repas et coucher pour n’avoir plus aucun choix à faire après 20 h."
    ],
    "esT": "Reserva baja — Activa presupuesto de mantenimiento hoy",
    "esD": "Cuando sueño, desgaste emocional y trámites se acumulan, cualquier roce pequeño agota. Reduce exigencias al mínimo hoy y agrega dos pausas silenciosas.",
    "esS": "\"Mi energía es un presupuesto real, no infinito. Cuidar una lista corta hoy evita un bajón de varios días mañana.\"",
    "esL": [
      "Recorta tu lista de hoy a 1 entrega esencial y pospón recados opcionales.",
      "Incluye dos pausas de 10 minutos sin pantallas antes de cenar.",
      "Simplifica la cena y la hora de dormir para no tomar decisiones tras las 20:00."
    ],
    "ptT": "Reserva no limite — Mude para orçamento de manutenção hoje",
    "ptD": "Quando sono, emoções e pendências se somam, até atritos pequenos parecem exaustivos. Foque no mínimo essencial hoje com duas pausas de silêncio.",
    "ptS": "\"Minha energia é um orçamento real, não infinito. Proteger uma lista menor hoje evita uma queda de dias amanhã.\"",
    "ptL": [
      "Reduza a lista de hoje a 1 entrega indispensável e adie recados opcionais.",
      "Insira duas pausas de 10 minutos sem telas antes do jantar.",
      "Deixe jantar e rotina noturna simples para zero decisões extras após 20h."
    ]
  },
  "mid": {
    "enT": "Balanced-Tight Budget — Trim One Hidden Drain to Stay Steady",
    "koT": "빠듯한 균형 상태 — 숨은 누수 요인 1개만 줄여도 안정됩니다",
    "enD": "You have enough capacity for key priorities, provided you stop spending reserve on low-value multitasking and unspoken favors.",
    "koD": "핵심 과제를 해낼 여력은 충분합니다. 가치가 낮은 멀티태스킹과 무리한 부탁 수락만 줄이면 하루를 안정적으로 마칠 수 있습니다.",
    "enS": "\"I can do important work today without saying yes to every extra request.\"",
    "koS": "\"모든 추가 부탁을 다 들어주지 않아도 오늘 중요한 일은 충분히 잘 해낼 수 있어.\"",
    "enL": [
      "Batch all minor life-admin messages into one 15-minute afternoon window.",
      "Take a brisk 5-minute outdoor walk or stretch between work blocks.",
      "Set a clear stop time tonight to protect sleep recovery."
    ],
    "koL": [
      "사소한 생활·업무 메시지는 오후 15분 한 타임에 몰아서 처리하세요.",
      "업무 블록 사이에 5분 산책이나 가벼운 스트레칭을 넣으세요.",
      "수면 회복을 위해 오늘의 명확한 마감 시간을 미리 정해두세요."
    ],
    "zhT": "紧平衡预算 — 砍掉一处隐形漏水即可平稳过关",
    "jaT": "ギリギリ均衡予算 — 隠れた消耗1つを削るだけで今日が安定します",
    "deT": "Knapp balanciertes Budget — Ein verstecktes Leck schließen genügt",
    "frT": "Budget tendu mais équilibré — Coupez une fuite cachée pour rester stable",
    "zhD": "你有足够余力完成重点目标，只要少在低价值多任务切换和勉强答应别人上消耗储备即可。",
    "jaD": "重要課題を進める余力はあります。価値の低い同時進行や無理な頼まれごとの引き受けを減らせば穏やかに終えられます。",
    "deD": "Für Kernziele reicht die Kraft gut, solange Sie Reserve nicht an unwichtiges Multitasking und stumme Gefallen verlieren.",
    "frD": "Vous avez assez de réserve pour l’essentiel, à condition de limiter le multitâche et les faveurs non essentielles.",
    "zhS": "“我今天不用对所有额外请求说好，也能把最重要的事做好。”",
    "jaS": "「すべての追加頼みにイエスと言わなくても、今日大事な仕事は十分やり切れる。」",
    "deS": "„Ich kann heute Wichtiges gut erledigen, ohne zu jedem Extrawunsch Ja zu sagen.“",
    "frS": "« Je peux avancer sur l’essentiel sans dire oui à chaque demande supplémentaire. »",
    "zhL": [
      "把零碎生活消息统一集中在下午某个 15 分钟窗口处理。",
      "工作块之间起身户外快走或拉伸 5 分钟。",
      "提前约定今晚停工时刻，守护夜间睡眠恢复。"
    ],
    "jaL": [
      "細かな生活・連絡対応は午後の15分枠にまとめて処理します。",
      "作業ブロックの合間に5分の外歩きかストレッチを入れます。",
      "睡眠回復を守るため今夜の明確な終了時刻を先に決めます。"
    ],
    "deL": [
      "Kleine Orga-Nachrichten gesammelt in einem 15-Minuten-Block nachmittags erledigen.",
      "Zwischen Arbeitsblöcken 5 Minuten draußen gehen oder dehnen.",
      "Heutigen Arbeitsstopp früh festlegen, um Schlaf zu schützen."
    ],
    "frL": [
      "Regroupez les messages administratifs sur un créneau unique de 15 min l’après-midi.",
      "Faites 5 min de marche ou d’étirements entre deux blocs.",
      "Fixez une heure de fin claire ce soir pour protéger le sommeil."
    ],
    "esT": "Presupuesto ajustado — Recorta un drenaje oculto para seguir estable",
    "esD": "Tienes energía suficiente para lo importante si evitas malgastarla en multitarea o favores implícitos.",
    "esS": "\"Puedo avanzar en lo clave hoy sin decir sí a cada pedido extra.\"",
    "esL": [
      "Agrupa mensajes y trámites menores en una sola ventana de 15 minutos por la tarde.",
      "Camina 5 minutos al aire libre o estira entre bloques de trabajo.",
      "Fija una hora clara de cierre esta noche para proteger el descanso."
    ],
    "ptT": "Orçamento equilibrado no limite — Corte um dreno oculto hoje",
    "ptD": "Você tem fôlego para prioridades desde que evite multitarefa desnecessária e favores automáticos.",
    "ptS": "\"Posso entregar o que importa hoje sem aceitar cada pedido extra.\"",
    "ptL": [
      "Agrupe pequenas mensagens e burocracias em 1 janela de 15 minutos à tarde.",
      "Faça uma caminhada leve de 5 minutos ou alongue entre blocos.",
      "Defina horário claro de encerramento hoje para proteger seu sono."
    ]
  },
  "high": {
    "enT": "Healthy Adaptive Reserve — Invest Surplus Wisely Without Overbooking",
    "koT": "여유로운 적응 에너지 — 과부하 없이 핵심 목표에 투자하세요",
    "enD": "Your allostatic balance is in a strong recovery zone. Use this clarity for meaningful progress while preserving the sleep and quiet habits that built it.",
    "koD": "스트레스 부하가 안정적으로 관리되고 있습니다. 이 맑은 에너지를 의미 있는 목표에 쓰되, 지금의 수면·휴식 리듬을 깨지 마세요.",
    "enS": "\"Feeling good is a signal to stay steady, not to double my workload.\"",
    "koS": "\"컨디션이 좋을수록 무리하게 일정을 2배로 늘리지 않고 이 좋은 리듬을 꾸준히 지킬게.\"",
    "enL": [
      "Invest your best 60 minutes into a high-value creative or strategic goal.",
      "Keep a 20% buffer open on your calendar rather than filling every gap.",
      "Log which habit helped most today so you can repeat it next week."
    ],
    "koL": [
      "가장 맑은 60분을 가치 높은 창작·전략 목표에 먼저 투자하세요.",
      "빈 시간마다 일정을 채우지 말고 20% 완충 여유를 남겨두세요.",
      "오늘 컨디션 유지에 가장 도움 된 습관 1가지를 기억해 두세요."
    ],
    "zhT": "健康的适应余量 — 善用盈余精力而不超额透支",
    "jaT": "ゆとりの適応エネルギー — 詰め込みすぎず重要目標に投資を",
    "deT": "Gesunde Reserve — Überschuss klug nutzen ohne Überbuchung",
    "frT": "Réserve saine — Investissez ce surplus sans surcharger l’agenda",
    "zhD": "你的压力与恢复处于优质稳态区间。用这份清爽去推进有意义的目标，同时保住让你状态稳定的睡眠与留白习惯。",
    "jaD": "ストレス負荷が安定管理されています。意味ある目標へ活かしつつ、今の良い睡眠と休息リズムを壊さないようにしましょう。",
    "deD": "Ihre Balance befindet sich in einer starken Erholungszone. Nutzen Sie die Klarheit gezielt und bewahren Sie Ihren Schlaf- und Ruherhythmus.",
    "frD": "Votre équilibre est dans une excellente zone. Mettez cette clarté au service de projets choisis tout en gardant vos habitudes de repos.",
    "zhS": "“状态好是为了走得稳，而不是把日程表翻倍填满。”",
    "jaS": "「調子が良い時ほど予定を2倍に詰めず、この良いリズムを淡々と保つ。」",
    "deS": "„Mich gut zu fühlen ist ein Signal für Kontinuität – nicht für doppeltes Pensum.“",
    "frS": "« Me sentir en forme est un signal pour rester régulier, pas pour doubler ma charge. »",
    "zhL": [
      "把最佳 60 分钟投入一项高价值的创造性或战略目标。",
      "日历上刻意保留 20% 留白，不要见缝插针塞满。",
      "记下今天最帮你保持好状态的 1 个习惯，下周复刻。"
    ],
    "jaL": [
      "最も冴えている60分を価値の高い創作や戦略タスクに充てます。",
      "予定の空きを全部埋めず、カレンダーに20%の余白を残します。",
      "今日の良い調子を支えた習慣を1つメモし、来週も繰り返しましょう。"
    ],
    "deL": [
      "Die besten 60 Minuten in ein hochwertiges Kreativ- oder Strategieziel stecken.",
      "20 % Kalenderpuffer bewusst freihalten statt jede Lücke zu füllen.",
      "Notieren, welche Gewohnheit heute besonders geholfen hat."
    ],
    "frL": [
      "Consacrez vos 60 meilleures minutes à un objectif créatif ou stratégique fort.",
      "Gardez 20 % de tampon libre dans l’agenda au lieu de remplir chaque trou.",
      "Notez l’habitude la plus aidante du jour pour la répéter la semaine prochaine."
    ],
    "esT": "Reserva saludable — Invierte el excedente sin sobrecargar tu agenda",
    "esD": "Tu equilibrio alostático está en buena zona de recuperación. Úsalo con criterio conservando el descanso que lo sostiene.",
    "esS": "\"Sentirme bien es señal de constancia, no excusa para duplicar mi carga.\"",
    "esL": [
      "Dedica tus mejores 60 minutos a una meta creativa o estratégica relevante.",
      "Mantén un 20% de margen libre en el calendario.",
      "Anota qué hábito te ayudó más hoy para repetirlo la próxima semana."
    ],
    "ptT": "Reserva saudável — Use o fôlego extra sem lotar a agenda",
    "ptD": "Seu equilíbrio alostático está ótimo. Avance no que importa preservando os hábitos de sono e silêncio.",
    "ptS": "\"Estar bem é sinal para manter ritmo constante, não dobrar a carga.\"",
    "ptL": [
      "Invista seus melhores 60 minutos numa meta criativa ou estratégica.",
      "Deixe 20% da agenda livre como margem de respiro.",
      "Anote qual hábito mais ajudou hoje para repetir na próxima semana."
    ]
  }
};

  var STORAGE_KEY = "dopabrain_allostatic_budget_v1";
  var state = { lang: 'en', vals: {}, note: '' };
  AXES.forEach(function (a) { state.vals[a.id] = 3; });

  function detectLang() {
    var p = new URLSearchParams(window.location.search).get('lang');
    if (p && SUPPORTED.indexOf(p.toLowerCase()) !== -1) return p.toLowerCase();
    var nav = (navigator.language || 'en').slice(0, 2).toLowerCase();
    return SUPPORTED.indexOf(nav) !== -1 ? nav : 'en';
  }

  function loc(o) {
    return (o && (o[state.lang] || o.en)) || '';
  }

  function pickTier(tier, suffix) {
    return (tier && (tier[state.lang + suffix] || tier['en' + suffix])) || '';
  }

  function t(key) {
    return (UI[state.lang] && UI[state.lang][key]) || UI.en[key] || '';
  }

  function sendSafeEvent(band) {
    if (typeof window.gtag === 'function') {
      window.gtag('event', "allostatic_budget_complete", {
        tool_slug: "allostatic-stress-budgeter",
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

    document.getElementById('verdictTitle').textContent = pickTier(res.tier, 'T');
    document.getElementById('verdictDesc').textContent = pickTier(res.tier, 'D');
    document.getElementById('pctOut').textContent = res.pct + '%';
    document.getElementById('pctBar').style.width = res.pct + '%';
    document.getElementById('scriptOut').textContent = pickTier(res.tier, 'S');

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
    (pickTier(res.tier, 'L') || []).forEach(function (item) {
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
      var shareUrl = "https://dopabrain.com/portal/tools/allostatic-stress-budgeter.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
      }
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute();
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "allostatic-stress-budgeter",
        filename: 'dopabrain-allostatic-stress-budgeter-card.png',
        badge: "ALLOSTATIC LOAD • DAILY ENERGY BUDGET",
        headline: pickTier(res.tier, 'T'),
        subtitle: t('meterLabel') + ': ' + res.pct + '%',
        metrics: [
          { label: 'Index', value: res.pct + '%' },
          { label: 'Mode', value: res.band.toUpperCase() }
        ],
        quote: pickTier(res.tier, 'S'),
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
