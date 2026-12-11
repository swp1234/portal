/* Time-Blindness & Realistic Departure Buffer Planner
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "Time-Blindness & Realistic Departure Buffer Planner | DopaBrain",
    "metaDesc": "Always running 10 minutes late because \"one last quick thing\" ate your commute margin? Audit 5 planning-fallacy traps locally and build a backwards-scheduled departure routine.",
    "kicker": "EXECUTIVE FUNCTION • ADHD TIME-BLINDNESS & DEPARTURE BUFFER",
    "heroTitle": "Time-Blindness & Realistic Departure Buffer Planner",
    "heroLead": "Always running 10 minutes late because \"one last quick thing\" ate your commute margin? Audit 5 planning-fallacy traps locally and build a backwards-scheduled departure routine.",
    "chip1": "5 Time Traps",
    "chip2": "Backwards Buffer",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • CHECK YOUR DEPARTURE TIME LEAKS (1 = ON TIME, 5 = ALWAYS RUSHED)",
    "step1Title": "Where do the hidden 12 minutes vanish before you leave?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: My next appointment & real \"shoes-on\" launch time (100% local):",
    "ctaBtn": "Build My Backwards Departure Buffer",
    "resultBadge": "STEP 2 • YOUR PLANNING-FALLACY-PROOF DEPARTURE PROTOCOL",
    "noteTitle": "My Hard \"Out-the-Door\" Time",
    "meterLabel": "Arrival Calm & Margin",
    "scriptTitle": "No-Last-Minute-Task Rule",
    "stepsTitle": "3 Fast Fixes for Time Blindness & Chronic Rushing",
    "stickyTitle": "Want a visible countdown clock to keep prep time tangible?",
    "stickySub": "Open the free Visible Countdown Timer",
    "stickyBtn": "Open Timer →",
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
    "title": "시간 맹점(만성 지각) 해결·현실 출발 버퍼 설계기 | DopaBrain",
    "metaDesc": "\"딱 2분만 이것만 하고 나가야지\" 하다가 늘 10분씩 아슬아슬하게 늦나요? 5가지 계획 오류 함정을 점검하고 역산 출발 버퍼 루틴으로 마음 편한 도착을 만드세요.",
    "kicker": "실행기능 · 시간 맹점(만성 지각) 출발 버퍼 계산기",
    "heroTitle": "시간 맹점(만성 지각) 해결·현실 출발 버퍼 설계기",
    "heroLead": "\"딱 2분만 이것만 하고 나가야지\" 하다가 늘 10분씩 아슬아슬하게 늦나요? 5가지 계획 오류 함정을 점검하고 역산 출발 버퍼 루틴으로 마음 편한 도착을 만드세요.",
    "chip1": "5가지 시간 함정",
    "chip2": "역산 출발 버퍼",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 외출·미팅 전 시간 누수 습관 점검 (1 = 여유, 5 = 늘 촉박)",
    "step1Title": "집이나 자리에서 출발하기 직전 12분이 늘 사라지는 구간은?",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
    "inputLabel": "선택: 다음 약속 시각과 실제 현관문 통과(신발 신는) 시각 (100% 로컬):",
    "ctaBtn": "내 역산 출발 버퍼 플랜 보기",
    "resultBadge": "2단계 • 계획 오류를 막는 역산 출발 프로토콜",
    "noteTitle": "현관문 통과 절대 시각",
    "meterLabel": "도착 여유도",
    "scriptTitle": "출발 15분 전 추가 작업 금지 룰",
    "stepsTitle": "시간 맹점과 아슬아슬한 지각을 끝내는 3단계",
    "stickyTitle": "준비 시간이 눈에 보이도록 카운트다운 타이머를 띄워 두고 움직여 볼까요?",
    "stickySub": "무료 시각 카운트다운 타이머 열기",
    "stickyBtn": "타이머 열기 →",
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
    "title": "时间盲症与现实出发缓冲时间规划器 | DopaBrain",
    "heroTitle": "时间盲症与现实出发缓冲时间规划器",
    "heroLead": "补齐找钥匙与停车等隐形过渡时间，用倒推闹钟告别总是迟到10分钟。",
    "back": "← 心理健康实验室",
    "skip": "跳至工具",
    "langLabel": "语言：",
    "chip3": "100% 本地隐私",
    "step1Sub": "所有输入与评分 100% 仅保存在本地浏览器中。",
    "resetBtn": "重置",
    "storyBtn": "保存 1080×1920 总结卡 (PNG)",
    "copyBtn": "复制内容",
    "shareBtn": "分享工具",
    "faqTitle": "常见问题",
    "refTitle": "心理学框架与参考文献",
    "discTitle": "自我觉察说明：",
    "discText": "本互动工具仅供日常自我觉察与科普参考，不构成临床诊断或医疗建议。",
    "privacy": "隐私政策",
    "terms": "使用条款",
    "kicker": "执行功能 • ADHD 时间盲区与出门倒推缓冲器",
    "chip1": "5 大时间黑洞",
    "chip2": "倒推缓冲法则",
    "step1Badge": "第 1 步 • 检视出门前的隐形时间漏斗（1 = 准时，5 = 总是赶着出门）",
    "step1Title": "每次出门前，那神秘消失的 12 分钟都漏去哪了？",
    "inputLabel": "可选：下一次预约时间与真正“穿好鞋出门”的死线（100% 本地）：",
    "ctaBtn": "生成倒推式出门缓冲方案",
    "resultBadge": "第 2 步 • 抗“计划谬误”出门安全协议",
    "noteTitle": "我的硬性“关门出发”时间线",
    "meterLabel": "赴约从容度",
    "scriptTitle": "最后 15 分钟零新任务铁律",
    "stepsTitle": "改善时间盲区与出门匆忙的 3 个快招",
    "stickyTitle": "需要一个看得见的倒计时时钟让准备时间更直观吗？",
    "stickySub": "打开免费可视化倒计时器",
    "stickyBtn": "打开时钟 →",
    "copied": "已复制铁律！",
    "shared": "已复制链接！",
    "savedCard": "已保存 1080×1920 总结卡 (PNG)！"
  },
  "ja": {
    "title": "時間盲・遅刻グセ解消の逆算バッファ設計 | DopaBrain",
    "heroTitle": "時間盲・遅刻グセ解消の逆算バッファ設計",
    "heroLead": "鍵・駐車・移動の見えない15分を逆算し、余裕ある出発リズムを作ります。",
    "back": "← ウェルネスラボ",
    "skip": "ツールへ移動",
    "langLabel": "言語：",
    "chip3": "100% ローカル完結",
    "step1Sub": "入力内容と評価は 100% ブラウザ内にのみ保存されます。",
    "resetBtn": "リセット",
    "storyBtn": "1080×1920 要約カードを保存 (PNG)",
    "copyBtn": "コピー",
    "shareBtn": "ツールを共有",
    "faqTitle": "よくある質問",
    "refTitle": "心理学的フレームワークと参考文献",
    "discTitle": "セルフケアに関するご案内：",
    "discText": "本ツールは日常のセルフチェック用であり、医学的診断や治療に代わるものではありません。",
    "privacy": "プライバシーポリシー",
    "terms": "利用規約",
    "kicker": "実行機能 • 時間盲と出発バッファ設計",
    "chip1": "5つの時間ロス",
    "chip2": "逆算バッファ法",
    "step1Badge": "ステップ 1 • 出発前の時間漏れを確認（1 = 余裕、5 = 毎回バタバタ）",
    "step1Title": "出かける直前、消える12分間はどこへ漏れていますか？",
    "inputLabel": "任意：次の予定と「靴を履いてドアを出る」時刻（100%ローカル）：",
    "ctaBtn": "逆算出発バッファを作成",
    "resultBadge": "ステップ 2 • 計画錯誤を防ぐ出発プロトコル",
    "noteTitle": "絶対の「ドアを出る」デッドライン",
    "meterLabel": "到着時の心の余裕度",
    "scriptTitle": "出発15分前の「新タスク禁止」ルール",
    "stepsTitle": "時間盲とギリギリ出発を直す3つの工夫",
    "stickyTitle": "残り時間が視覚でわかるタイマーを使いますか？",
    "stickySub": "無料のビジュアルタイマーを開く",
    "stickyBtn": "タイマーへ →",
    "copied": "ルールをコピーしました！",
    "shared": "URLをコピーしました！",
    "savedCard": "1080×1920 要約カードを保存しました！"
  },
  "es": {
    "title": "Planificador de Ceguera Temporal y Margen de Salida | DopaBrain",
    "metaDesc": "¿Siempre llegas 10 minutos tarde porque \"una cosita rápida más\" se comió tu margen? Audita 5 trampas de falacia de planificación y calcula tu hora real de salida.",
    "kicker": "FUNCIÓN EJECUTIVA • CEGUERA TEMPORAL Y MARGEN DE SALIDA",
    "heroTitle": "Planificador contra la Ceguera Temporal y Salidas con Margen",
    "heroLead": "¿Llegas 10 minutos tarde casi siempre porque \"algo rápido antes de salir\" se tragó tu margen? Audita 5 trampas del tiempo y arma tu cuenta atrás de salida.",
    "chip1": "5 Trampas de tiempo",
    "chip2": "Margen hacia atrás",
    "chip3": "100% Privado (local)",
    "step1Badge": "PASO 1 • DETECTA DÓNDE SE FUGAN TUS MINUTOS (1 = PUNTUAL, 5 = SIEMPRE APURADO)",
    "step1Title": "¿Dónde desaparecen esos 12 minutos ocultos antes de cruzar la puerta?",
    "step1Sub": "Tus datos quedan 100% locales en tu navegador.",
    "inputLabel": "Opcional: Mi próxima cita y mi hora real de \"zapatos puestos\" (100% local):",
    "ctaBtn": "Calcular mi margen realista de salida",
    "resultBadge": "PASO 2 • TU PROTOCOLO ANTI-CEGUERA TEMPORAL DE SALIDA",
    "noteTitle": "Mi hora firme de \"puerta cerrada\"",
    "meterLabel": "Calma y margen de llegada",
    "scriptTitle": "Regla de cero tareas de último minuto",
    "stepsTitle": "3 soluciones rápidas para la ceguera temporal y las prisas",
    "stickyTitle": "¿Quieres un reloj visible para hacer tangible el tiempo de preparación?",
    "stickySub": "Abre gratis el Temporizador de Cuenta Atrás Visible",
    "stickyBtn": "Abrir reloj →",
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
    "title": "Planejador contra Cegueira Temporal e Margem de Saída | DopaBrain",
    "metaDesc": "Sempre chegando 10 minutos atrasado porque \"só mais uma coisinha\" comeu seu tempo? Audite 5 armadilhas de planejamento e monte sua rotina regressiva de saída.",
    "kicker": "FUNÇÃO EXECUTIVA • CEGUEIRA TEMPORAL E MARGEM DE SAÍDA",
    "heroTitle": "Planejador contra Cegueira Temporal e Margem de Saída",
    "heroLead": "Sempre correndo 10 minutos atrasado porque \"algo rapidinho\" engoliu sua margem? Mapeie 5 armadilhas temporais localmente e construa saída sem correria.",
    "chip1": "5 Armadilhas do tempo",
    "chip2": "Margem regressiva",
    "chip3": "100% Privado (local)",
    "step1Badge": "PASSO 1 • VEJA ONDE OS MINUTOS SOMEM ANTES DE SAIR (1 = NO PRAZO, 5 = CORRENDO)",
    "step1Title": "Onde desaparecem os 12 minutos escondidos antes de fechar a porta?",
    "step1Sub": "Tudo fica 100% privado no seu navegador local.",
    "inputLabel": "Opcional: Meu próximo compromisso e hora real de sair com calçado (100% local):",
    "ctaBtn": "Calcular minha margem regressiva de saída",
    "resultBadge": "PASSO 2 • SEU PROTOCOLO ANTI-ATRASO E MARGEM REAL",
    "noteTitle": "Minha hora firme de \"sair pela porta\"",
    "meterLabel": "Calma e folga na chegada",
    "scriptTitle": "Regra de zero tarefas nos últimos minutos",
    "stepsTitle": "3 ajustes rápidos contra cegueira temporal e atraso crônico",
    "stickyTitle": "Quer um relógio visível para tornar o tempo de preparo concreto?",
    "stickySub": "Abra o Temporizador Visível gratuito em seguida",
    "stickyBtn": "Abrir timer →",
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
    "title": "Zeitblindheit & Realistischer Abfahrts-Puffer-Planer | DopaBrain",
    "heroTitle": "Zeitblindheit & Realistischer Abfahrts-Puffer-Planer",
    "heroLead": "Beende chronisches Zuspätkommen mit Rückwärts-Planung und +15-Min-Übergangspuffer.",
    "back": "← Mental-Wellness-Labor",
    "skip": "Zum Tool springen",
    "langLabel": "Sprache:",
    "chip3": "100% Privat (Lokal)",
    "step1Sub": "Deine Angaben bleiben zu 100% lokal in deinem Browser.",
    "resetBtn": "Zurücksetzen",
    "storyBtn": "1080×1920 Karte speichern (PNG)",
    "copyBtn": "Kopieren",
    "shareBtn": "Tool teilen",
    "faqTitle": "Häufig gestellte Fragen",
    "refTitle": "Psychologische Grundlagen & Quellen",
    "discTitle": "Hinweis zur Selbstreflexion:",
    "discText": "Dieses interaktive Tool dient der eigenen Reflexion im Alltag und ersetzt keine klinische Diagnose oder Therapie.",
    "privacy": "Datenschutz",
    "terms": "Nutzungsbedingungen",
    "kicker": "EXEKUTIVE FUNKTION • ZEITBLINDHEIT & ABFAHRTSPUFFER",
    "chip1": "5 Zeitfallen",
    "chip2": "Rückwärts-Puffer",
    "step1Badge": "SCHRITT 1 • ABFAHRTS-ZEITLECKS PRÜFEN (1 = PÜNKTLICH, 5 = IMMER GEHETZT)",
    "step1Title": "Wo verschwinden vor dem Losgehen die versteckten 12 Minuten?",
    "inputLabel": "Optional: Mein nächster Termin & echte „Schuhe-an“-Startzeit (100% lokal):",
    "ctaBtn": "Rückwärts-Abfahrtspuffer erstellen",
    "resultBadge": "SCHRITT 2 • DEIN PLANUNGSFEHLER-SICHERES PROTOKOLL",
    "noteTitle": "Meine harte „Tür-zu“-Zeit",
    "meterLabel": "Ankunfts-Gelassenheit",
    "scriptTitle": "Keine-letzte-Aufgabe-Regel",
    "stepsTitle": "3 schnelle Tricks gegen Zeitblindheit & Hetze",
    "stickyTitle": "Hilft dir ein gut sichtbarer Countdown beim Vorbereiten?",
    "stickySub": "Kostenlosen Countdown-Timer öffnen",
    "stickyBtn": "Timer öffnen →",
    "copied": "Regel kopiert!",
    "shared": "Link kopiert!",
    "savedCard": "1080×1920 PNG-Karte gespeichert!"
  },
  "fr": {
    "title": "Planificateur Marge de Départ & Cécité Temporelle | DopaBrain",
    "heroTitle": "Planificateur Marge de Départ & Cécité Temporelle",
    "heroLead": "Stoppez les retards de 10 min en ajoutant les transitions cachées à rebours.",
    "back": "← Labo Bien-Être Mental",
    "skip": "Aller à l’outil",
    "langLabel": "Langue :",
    "chip3": "100% Privé (Local)",
    "step1Sub": "Vos réponses restent 100% locales dans votre navigateur.",
    "resetBtn": "Réinitialiser",
    "storyBtn": "Enregistrer la carte 1080×1920 (PNG)",
    "copyBtn": "Copier",
    "shareBtn": "Partager",
    "faqTitle": "Questions Fréquentes",
    "refTitle": "Cadres Psychologiques et Références",
    "discTitle": "Note d’auto-réflexion :",
    "discText": "Cet espace interactif est un outil éducatif de réflexion personnelle, et non un diagnostic clinique ou traitement médical.",
    "privacy": "Confidentialité",
    "terms": "Conditions",
    "kicker": "FONCTIONS EXÉCUTIVES • CÉCITÉ TEMPORELLE & MARGE DE DÉPART",
    "chip1": "5 pièges temporels",
    "chip2": "Marge inversée",
    "step1Badge": "ÉTAPE 1 • REPÉRER VOS FUITES DE TEMPS (1 = À L’HEURE, 5 = TOUJOURS PRESSÉ)",
    "step1Title": "Où disparaissent les 12 minutes cachées avant chaque départ ?",
    "inputLabel": "Optionnel : mon prochain rendez-vous et l’heure réelle de sortie (100% local) :",
    "ctaBtn": "Calculer ma marge de départ",
    "resultBadge": "ÉTAPE 2 • VOTRE PROTOCOLE ANTI-RETARD",
    "noteTitle": "Mon heure limite ferme « porte fermée »",
    "meterLabel": "Sérénité à l’arrivée",
    "scriptTitle": "Règle zéro nouvelle tâche à -15 min",
    "stepsTitle": "3 astuces rapides contre la course de dernière minute",
    "stickyTitle": "Besoin d’un compte à rebours visuel pendant vos préparatifs ?",
    "stickySub": "Ouvrir le minuteur visuel gratuit",
    "stickyBtn": "Minuteur →",
    "copied": "Règle copiée !",
    "shared": "Lien copié !",
    "savedCard": "Carte PNG 1080×1920 enregistrée !"
  },
  "ru": {
    "title": "Планировщик запаса времени выхода при «слепоте ко времени» | DopaBrain",
    "heroTitle": "Планировщик запаса времени выхода при «слепоте ко времени»",
    "heroLead": "Учтите скрытые 15 минут сборов и перестаньте опаздывать на 10 минут.",
    "back": "← Wellness Lab"
  },
  "hi": {
    "title": "टाइम-ब्लाइंडनेस और प्रस्थान बफ़र प्लानर | DopaBrain",
    "heroTitle": "टाइम-ब्लाइंडनेस और प्रस्थान बफ़र प्लानर",
    "heroLead": "छुपे हुए 15 मिनट जोड़ें और उल्टी गिनती अलार्म से समय पर पहुंचें।",
    "back": "← Wellness Lab"
  },
  "id": {
    "title": "Perencana Buffer Berangkat Anti Telat & Time-Blindness | DopaBrain",
    "heroTitle": "Perencana Buffer Berangkat Anti Telat & Time-Blindness",
    "heroLead": "Hentikan kebiasaan telat 10 menit dengan jadwal mundur +15 menit transisi.",
    "back": "← Wellness Lab"
  },
  "tr": {
    "title": "Zaman Körlüğü ve Gerçekçi Çıkış Tampon Planlayıcı | DopaBrain",
    "heroTitle": "Zaman Körlüğü ve Gerçekçi Çıkış Tampon Planlayıcı",
    "heroLead": "Gizli geçiş dakikalarını ekleyip geriye dönük alarmlarla geç kalmayı bitirin.",
    "back": "← Wellness Lab"
  }
};

  var AXES = [
  {
    "id": "best_case_commute",
    "en": "Best-Case Traffic Math — Using the fastest-ever 20-min drive instead of real 32-min average",
    "ko": "최단 기록 기준 계산 — 평소 32분 걸리는 길을 역대 최단 20분으로 계산함",
    "zh": "按最理想路况估算 — 总拿最快一次 20 分钟算时间，而不是平均 32 分钟",
    "ja": "最短記録で計算 — 平均32分ではなく、一番早かった20分を基準にしてしまう",
    "de": "Best-Case-Fahrtzeit — Mit dem Rekordwert von 20 Min. statt realer 32 Min. rechnen",
    "fr": "Calcul idéal — Compter 20 min de trajet record au lieu des 32 min habituelles",
    "es": "Cálculo del mejor tráfico posible — Usar el récord de 20 min en vez del promedio real de 32 min",
    "pt": "Conta do melhor trânsito — Usar o recorde de 20 min em vez da média real de 32 min"
  },
  {
    "id": "one_more_task_trap",
    "en": "\"Just 2 Minutes\" Trap — Starting dishes or an email 6 minutes before leaving",
    "ko": "출발 직전 딴짓 — 나가기 6분 전에 갑자기 메일 답장이나 정리를 시작함",
    "zh": "“只要 2 分钟”陷阱 — 出门前 6 分钟还要顺手洗碗或回一封邮件",
    "ja": "「あと2分だけ」の罠 — 出発6分前に洗い物やメール返信を始めてしまう",
    "de": "„Nur 2 Minuten“-Falle — 6 Min. vor Abfahrt noch schnell abspülen oder mailen",
    "fr": "Piège du « juste 2 min » — Lancer la vaisselle ou un e-mail 6 min avant de partir",
    "es": "Trampa de \"solo 2 minutos\" — Empezar platos o un correo 6 minutos antes de salir",
    "pt": "Armadilha do \"só 2 minutinhos\" — Começar louça ou e-mail 6 minutos antes de sair"
  },
  {
    "id": "invisible_transitions",
    "en": "Invisible Transition Minutes — Forgetting keys, elevator, parking, and walking to the door",
    "ko": "전환 시간 누락 — 신발·열쇠·엘리베이터·주차 후 도보 10분을 계산에서 뺌",
    "zh": "隐形衔接耗时 — 漏算找钥匙、等电梯、停车和走到门口的时间",
    "ja": "見えない移動ロス — 鍵探し・エレベーター待ち・駐車・徒歩の分数を抜かす",
    "de": "Unsichtbare Übergänge — Schlüssel, Aufzug, Parken und Fußweg vergessen",
    "fr": "Transitions invisibles — Oublier clés, ascenseur, stationnement et marche d’entrée",
    "es": "Minutos invisibles de transición — Olvidar llaves, ascensor, aparcar y caminar a la entrada",
    "pt": "Minutos invisíveis de transição — Esquecer chaves, elevador, vaga e caminhada até a porta"
  },
  {
    "id": "clock_blind_prep",
    "en": "No Mid-Prep Checkpoint — Getting ready without a 15-minute warning chime",
    "ko": "중간 알림 부재 — 15분 전 경고음 없이 준비하다 시계 보고 깜짝 놀람",
    "zh": "缺少中段提醒铃 — 准备过程中没有“提前 15 分钟停手”声音提示",
    "ja": "準備中のアラーム不在 — 15分前の「作業ストップ通知」なしで支度してしまう",
    "de": "Ohne Vorwarn-Signal — Sich fertig machen ohne 15-Minuten-Warnton",
    "fr": "Préparation sans repère — Se préparer sans alarme de rappel à -15 minutes",
    "es": "Preparación sin alarma intermedia — Vestirte sin un aviso sonoro a 15 minutos de salir",
    "pt": "Preparo sem alarme no meio — Arrumar-se sem um toque de aviso 15 min antes"
  },
  {
    "id": "waiting_boredom_dread",
    "en": "Fear of Arriving Early — Delaying departure to avoid 5 minutes of quiet waiting",
    "ko": "일찍 도착 거부감 — 5분 먼저 기다리는 게 지루해 일부러 늦게 출발함",
    "zh": "抗拒早到等待 — 为了不想早到干等 5 分钟，下意识拖延出门",
    "ja": "早着きへの退屈感 — 5分待つのが退屈で、無意識に出発を遅らせてしまう",
    "de": "Angst vor dem Warten — Abfahrt verzögern, um nicht 5 Min. ruhig warten zu müssen",
    "fr": "Peur d’attendre tôt — Retarder le départ pour éviter 5 minutes d’attente calme",
    "es": "Miedo a llegar temprano — Retrasar la salida para evitar 5 minutos de espera tranquila",
    "pt": "Medo de chegar cedo — Adiar a saída para não esperar 5 minutos em silêncio"
  }
];

  var TIERS = {
  "low": {
    "enT": "Strong Time Blindness — Add +15 Min Hidden-Transition Buffer & Two Audio Chimes",
    "koT": "시간 맹점 강함 — 숨은 전환 시간 +15분과 2단계 알람(준비 종료/문 통과)을 고정하세요",
    "enD": "Kahneman & Tversky’s Planning Fallacy research shows human brains estimate best-case scenarios while ignoring transition friction (keys, parking, elevators). Backwards scheduling from \"arrive 10 min early with a podcast\" removes rushing cortisol completely.",
    "koD": "카너먼과 트버스키의 계획 오류 연구에 따르면 뇌는 늘 최선의 시간만 계산하고 전환 마찰(주차·엘리베이터·도보)을 빼먹습니다. \"10분 일찍 도착해 좋아하는 음악 듣기\" 기준으로 역산하세요.",
    "enS": "\"Zero new tasks inside the final 15 minutes—I’d rather read peacefully for 8 minutes early than sprint breathless.\"",
    "koS": "\"출발 15분 전엔 새 작업 절대 금지. 헐레벌떡 뛰는 것보다 8분 일찍 도착해 차분히 숨 고르는 게 훨씬 낫다.\"",
    "enL": [
      "Add a flat +15 minutes to every GPS commute estimate for shoes, keys, parking, and entry walk.",
      "Set 2 labeled phone alarms: \"Stop all tasks & pack\" (-20 min) and \"Lock door NOW\" (-5 min).",
      "Pack an enjoyable 10-minute early-arrival treat (book, podcast, coffee) so arriving early feels rewarding."
    ],
    "koL": [
      "지도 앱 소요 시간에 신발·주차·도보 전환 버퍼로 무조건 +15분을 더하세요.",
      "알람 2개를 이름으로 고정하세요: \"모든 일 중단·짐 챙기기(-20분)\", \"지금 현관문 통과(-5분)\".",
      "일찍 도착했을 때 즐길 팟캐스트·전자책·커피 루틴을 준비해 10분 여유를 보상으로 바꾸세요."
    ],
    "zhT": "明显时间盲区 — 固定加 +15 分钟衔接缓冲与两道闹钟",
    "jaT": "強い時間盲傾向 — ＋15分の移動バッファと2段階アラームを追加しよう",
    "deT": "Starke Zeitblindheit — +15 Min. Übergangspuffer & 2 Signaltöne fest einbauen",
    "frT": "Forte cécité temporelle — Ajouter +15 min de marge et 2 alarmes",
    "zhD": "卡纳曼与特沃斯基的“计划谬误”研究表明，大脑天然按理想情况估算并忽略衔接摩擦（钥匙、电梯、停车）。从“早到 10 分钟听播客”倒推就能彻底告别赶路焦虑。",
    "jaD": "カーネマン＆トベルスキーの「計画錯誤」研究では、脳は移行の手間（鍵・エレベーター・駐車）を省いて最短見積もりしがちです。「10分前に着いて音声を聴く」前提で逆算しましょう。",
    "deD": "Kahneman & Tverskys „Planungsfehlschluss“ zeigt: Unser Gehirn unterschätzt Übergänge (Schlüssel, Parken, Aufzug). Rückwärts planen ab „10 Min. früher da mit Podcast“ nimmt jeden Stress.",
    "frD": "Le biais de planification (Kahneman & Tversky) fait oublier les frictions (clés, parking, ascenseur). Planifier pour « arriver 10 min tôt avec un podcast » élimine le stress.",
    "zhS": "“最后 15 分钟严禁开新任务——我宁可早到安静看 8 分钟书，也不要气喘吁吁地一路狂奔。”",
    "jaS": "「出発前15分は新しいタスク禁止。息を切らして走るより、8分早く着いて落ち着いて過ごす。」",
    "deS": "„Keine neue Aufgabe in den letzten 15 Minuten – lieber 8 Min. ruhig früher lesen als außer Atem sprinten.“",
    "frS": "« Zéro nouvelle tâche dans les 15 dernières minutes : je préfère lire 8 min d’avance au calme que courir essoufflé. »",
    "zhL": [
      "在所有导航预估通勤时间上直接固定加 +15 分钟（穿鞋、钥匙、停车与进楼）。",
      "设置 2 个带标签闹钟：“停下所有事打包”（-20 分）和“立刻关门出发”（-5 分）。",
      "包里带一份早到 10 分钟的小奖励（书、播客或咖啡），让早到变成享受。"
    ],
    "jaL": [
      "ナビの所要時間に一律＋15分（靴・鍵・駐車・徒歩）を上乗せする。",
      "スマホに2つのラベル付きアラームを設定：「作業終了・支度」（-20分）と「今すぐドアを出る」（-5分）。",
      "10分早く着いたとき用の楽しみ（本・ポッドキャスト・飲み物）を鞄に入れておく。"
    ],
    "deL": [
      "Auf jede Navi-Fahrtzeit pauschal +15 Min. für Schuhe, Schlüssel, Parken & Weg aufschlagen.",
      "Zwei beschriftete Handy-Alarme stellen: „Alles stoppen & packen“ (-20 Min.) und „Tür ZU!“ (-5 Min.).",
      "Eine kleine 10-Minuten-Belohnung für frühes Ankommen einpacken (Buch, Podcast, Kaffee)."
    ],
    "frL": [
      "Ajoutez +15 min fixes à chaque temps GPS (clés, chaussures, parking, marche).",
      "Réglez 2 alarmes nommées : « Tout stopper & préparer » (-20 min) et « Sortir MAINTENANT » (-5 min).",
      "Emportez un petit plaisir de 10 min (livre, podcast) pour apprécier d’arriver en avance."
    ],
    "esT": "Ceguera temporal marcada — Suma +15 min de transición y dos avisos sonoros",
    "esD": "La investigación sobre Falacia de Planificación (Kahneman y Tversky) muestra que calculamos el escenario ideal olvidando llaves, ascensor y aparcamiento. Planificar hacia atrás para llegar 10 min antes con un pódcast elimina el cortisol de correr.",
    "esS": "\"Cero tareas nuevas en los últimos 15 minutos — prefiero leer tranquilo 8 minutos antes que correr sin aliento.\"",
    "esL": [
      "Suma +15 minutos fijos a cualquier estimado del GPS por calzado, llaves, ascensor y entrada.",
      "Pon 2 alarmas con etiqueta: \"Soltar todo y empacar\" (-20 min) y \"Cerrar puerta YA\" (-5 min).",
      "Lleva un gusto breve para esos 10 minutos de margen (libro, pódcast o café)."
    ],
    "ptT": "Cegueira temporal forte — Adicione +15 min de transição e dois alarmes claros",
    "ptD": "A pesquisa da Falácia do Planejamento (Kahneman & Tversky) mostra que estimamos o cenário perfeito esquecendo chaves, elevador e estacionamento. Planejar de trás para frente mirando chegar 10 min antes corta a correria.",
    "ptS": "\"Zero tarefas novas nos últimos 15 minutos — prefiro ler tranquilo 8 minutos antes do que correr sem fôlego.\"",
    "ptL": [
      "Some +15 minutos fixos a qualquer tempo de GPS para sapatos, chaves, elevador e caminhada.",
      "Configure 2 alarmes nomeados: \"Parar tudo e arrumar mochila\" (-20 min) e \"Passar pela porta AGORA\" (-5 min).",
      "Leve uma recompensa curta para os 10 min de folga (podcast, música ou café)."
    ]
  },
  "mid": {
    "enT": "Occasional Last-Minute Rush — Pre-Stage Bag & Lock a 15-Min Warning Alarm",
    "koT": "가끔 아슬아슬함 — 전날 가방 세팅 + 출발 15분 전 알림만 넣으면 여유로워집니다",
    "enD": "Your timing is usually close; eliminating the final 5-minute key/wallet hunt makes departures effortless.",
    "koD": "대체로 잘 맞추지만 막판 5분 물건 찾기만 없애도 훨씬 여유롭게 도착합니다.",
    "enS": "\"Keys and bag by the door the night before; stop new tasks 15 minutes early.\"",
    "koS": "\"가방과 열쇠는 전날 현관에, 출발 15분 전엔 새 작업 멈춤.\"",
    "enL": [
      "Stage wallet, keys, and charger in one landing tray by the exit.",
      "Use realistic average travel time rather than best-case traffic.",
      "Keep a 10-minute calendar buffer before every call or departure."
    ],
    "koL": [
      "지갑·열쇠·이어폰을 현관 앞 트레이 한 곳에 고정하세요.",
      "최단 기록이 아닌 평균 소요 시간으로 출발 시각을 잡으세요.",
      "모든 미팅·외출 앞 10분은 빈 완충 블록으로 비워 두세요."
    ],
    "zhT": "偶尔踩点赶路 — 提前放好随身包与 15 分钟提示铃",
    "jaT": "ときどきギリギリ型 — 前夜の準備と15分前アラームで余裕を",
    "deT": "Gelegentliche Hektik — Tasche vorpacken & 15-Min-Alarm setzen",
    "frT": "Course occasionnelle — Préparer le sac et fixer une alarme -15 min",
    "zhD": "你的时间把握接近准确；只要省去最后 5 分钟翻找钥匙钱包的慌乱，出门就会从容得多。",
    "jaD": "時間感覚はかなり合っています。直前5分の鍵・財布探しをなくすだけで出発がぐっと楽になります。",
    "deD": "Ihr Timing passt fast; entfällt das 5-Minuten-Suchen nach Schlüssel/Portemonnaie, wird der Start mühelos.",
    "frD": "Votre timing est presque bon ; supprimer les 5 min à chercher clés et portefeuille suffit.",
    "zhS": "“前晚就把包和钥匙放门口；提前 15 分钟停下手头新事。”",
    "jaS": "「鍵と鞄は前夜に玄関へ。15分前には新しいことを始めない。」",
    "deS": "„Schlüssel und Tasche abends an die Tür; 15 Minuten vorher nichts Neues starten.“",
    "frS": "« Clés et sac près de la porte la veille ; aucune nouvelle tâche 15 min avant. »",
    "zhL": [
      "在玄关固定放一个托盘集中放钱包、钥匙和耳机。",
      "用日常真实平均耗时，不要用顺畅特例耗时。",
      "每次会议或出门前都在日历里多留 10 分钟缓冲。"
    ],
    "jaL": [
      "玄関のトレイ1か所に財布・鍵・イヤホンをまとめる。",
      "最速タイムではなく普段の平均所要時間で予定を組む。",
      "予定や外出の前に10分の余白ブロックを入れておく。"
    ],
    "deL": [
      "Portemonnaie, Schlüssel und Ladekabel in einer Schale am Ausgang sammeln.",
      "Realistische Durchschnitts-Fahrtzeit statt Bestwert verwenden.",
      "Vor jedem Termin 10 Minuten Kalenderpuffer einplanen."
    ],
    "frL": [
      "Regroupez clés, portefeuille et écouteurs sur un plateau près de l’entrée.",
      "Basez-vous sur la durée moyenne réelle, jamais sur le meilleur trajet.",
      "Gardez une marge de 10 min dans l’agenda avant chaque rendez-vous."
    ],
    "esT": "Apuro ocasional al final — Prepara bolso junto a la puerta y fija aviso a -15 min",
    "esD": "Tu cálculo suele acercarse; eliminar los 5 minutos finales buscando llaves o cartera vuelve fluida la salida.",
    "esS": "\"Llaves y bolso junto a la puerta la noche anterior; cero tareas nuevas 15 minutos antes.\"",
    "esL": [
      "Deja cartera, llaves y cargador en una sola bandeja junto a la salida.",
      "Usa tiempo promedio real de trayecto y nunca el mínimo histórico.",
      "Guarda un colchón de 10 minutos entre llamadas o traslados."
    ],
    "ptT": "Correria ocasional no final — Deixe tudo perto da porta e use aviso de 15 min",
    "ptD": "Seu cálculo quase fecha; eliminar os 5 minutos finais procurando chaves deixa tudo leve.",
    "ptS": "\"Chaves e mochila na porta na véspera; nenhuma tarefa nova faltando 15 minutos.\"",
    "ptL": [
      "Centralize carteira, chaves e carregador numa bandeja fixa na saída.",
      "Use o tempo médio real de trajeto em vez do melhor tempo da semana.",
      "Reserve 10 minutos de respiro entre reuniões ou compromissos."
    ]
  },
  "high": {
    "enT": "Calm & Punctual Rhythm — Generous Time Margin",
    "koT": "여유로운 시간 감각 — 안정적인 완충 리듬을 지키고 계십니다",
    "enD": "Arriving unhurried protects your nervous system and sets a calm tone for every meeting.",
    "koD": "서두르지 않는 출발 습관이 하루의 긴장을 크게 줄여 주고 있습니다.",
    "enS": "\"Arrive calm, breathe once, begin clearly.\"",
    "koS": "\"여유 있게 도착해 숨 한 번 고르고 선명하게 시작한다.\"",
    "enL": [
      "Keep enjoying calm 5–10 minute arrival buffers.",
      "Use early minutes for quiet breathing rather than frantic inbox checking.",
      "Share realistic buffer habits gently when planning group outings."
    ],
    "koL": [
      "5~10분 먼저 도착하는 기분 좋은 여유를 계속 누리세요.",
      "먼저 도착한 몇 분은 메일 확인 대신 조용한 호흡으로 쓰세요.",
      "여럿이 움직일 때도 넉넉한 전환 버퍼를 자연스럽게 제안해 보세요."
    ],
    "zhT": "从容准时节奏 — 留有充裕缓冲时间",
    "jaT": "穏やかで余裕のあるペース — 心地よい時間マージンを維持",
    "deT": "Ruhiger, pünktlicher Rhythmus — Großzügiges Zeitpolster",
    "frT": "Rythme calme et ponctuel — Belle marge de sérénité",
    "zhD": "不慌不忙地抵达能保护你的神经系统，也为每次会面定下沉稳基调。",
    "jaD": "余裕を持って到着することで自律神経が守られ、どんな予定も落ち着いて始められます。",
    "deD": "Ungehetztes Ankommen schützt Ihr Nervensystem und setzt einen ruhigen Ton für jeden Termin.",
    "frD": "Arriver sans courir protège votre système nerveux et installe un climat calme.",
    "zhS": "“从容抵达，深呼一口气，清晰开始。”",
    "jaS": "「落ち着いて着き、ひと呼吸して、クリアに始める。」",
    "deS": "„Ruhig ankommen, einmal durchatmen, klar beginnen.“",
    "frS": "« Arriver posé, respirer un instant, commencer avec clarté. »",
    "zhL": [
      "继续享受抵达后 5–10 分钟的从容缓冲。",
      "把早到的几分钟用来安静呼吸，而非焦急刷收件箱。",
      "组织多人聚会时温柔地带动大家预留合理缓冲。"
    ],
    "jaL": [
      "到着後の5〜10分のゆとり時間を引き続き大切にする。",
      "早く着いた数分はスマホチェックではなく静かな呼吸に使う。",
      "友人との待ち合わせでも無理のない時間設定を優しく提案する。"
    ],
    "deL": [
      "Weiterhin 5–10 Minuten ruhige Ankunftszeit genießen.",
      "Die frühen Minuten zum Durchatmen statt hektischem Mail-Check nutzen.",
      "Bei Gruppenplänen sanft realistische Puffer vorschlagen."
    ],
    "frL": [
      "Continuez à savourer vos 5–10 min de marge à l’arrivée.",
      "Utilisez ces minutes calmes pour respirer plutôt que vérifier vos e-mails.",
      "Partagez gentiment des horaires réalistes lors des sorties de groupe."
    ],
    "esT": "Ritmo puntual y sereno — Margen generoso de tiempo",
    "esD": "Llegar sin prisas protege tu sistema nervioso y marca un tono calmo en cada encuentro.",
    "esS": "\"Llego sereno, respiro una vez y empiezo claro.\"",
    "esL": [
      "Sigue disfrutando tus colchones de 5–10 minutos al llegar.",
      "Usa los minutos tempranos para respirar tranquilo antes de mirar correos.",
      "Comparte hábitos realistas de horario al coordinar planes en grupo."
    ],
    "ptT": "Ritmo pontual e tranquilo — Boa margem de tempo",
    "ptD": "Chegar sem pressa protege seu sistema nervoso e traz presença calma para cada encontro.",
    "ptS": "\"Chego calmo, respiro fundo uma vez e começo inteiro.\"",
    "ptL": [
      "Continue preservando seus 5–10 minutos de folga na chegada.",
      "Use os minutos iniciais para respirar em vez de checar e-mails correndo.",
      "Ajude grupos a estimarem horários reais com margem."
    ]
  }
};

  var STORAGE_KEY = "dopabrain_time_buffer_planner_v1";
  var state = { lang: 'en', vals: {}, note: '' };
  AXES.forEach(function (a) { state.vals[a.id] = 3; });

  function detectLang() {
    var p = new URLSearchParams(window.location.search).get('lang');
    if (p && SUPPORTED.indexOf(p.toLowerCase()) !== -1) return p.toLowerCase();
    var nav = (navigator.language || 'en').slice(0, 2).toLowerCase();
    return SUPPORTED.indexOf(nav) !== -1 ? nav : 'en';
  }

  function pickTier(tier, suffix) {
    return (tier && (tier[state.lang + suffix] || tier['en' + suffix])) || '';
  }

  function t(key) {
    return (UI[state.lang] && UI[state.lang][key]) || UI.en[key] || '';
  }

  function sendSafeEvent(band) {
    if (typeof window.gtag === 'function') {
      window.gtag('event', "time_buffer_planner_complete", {
        tool_slug: "chronic-lateness-time-buffer",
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
      lbl.textContent = ax[state.lang] || ax.en;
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
      var shareUrl = "https://dopabrain.com/portal/tools/chronic-lateness-time-buffer.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
      }
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute();
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "chronic-lateness-time-buffer",
        filename: 'dopabrain-chronic-lateness-time-buffer-card.png',
        badge: "EXECUTIVE FUNCTION • ADHD TIME-BLINDNESS & DEPARTURE BUFFER",
        headline: pickTier(res.tier, 'T'),
        subtitle: t('meterLabel') + ': ' + res.pct + '%',
        metrics: [
          { label: 'Index', value: res.pct + '%' },
          { label: 'Mode', value: res.band.toUpperCase() }
        ],
        quote: pickTier(res.tier, 'S'),
        accent: "#8b5cf6",
        accent2: "#f59e0b"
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
