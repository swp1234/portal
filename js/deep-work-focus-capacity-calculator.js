/* Deep Work & Context-Switch Tax Calculator */
(function () {
  'use strict';
  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "Deep Work & Context-Switch Tax Calculator | DopaBrain",
    "skip": "Skip to Tool",
    "back": "← Mental Wellness Lab",
    "langLabel": "Language:",
    "kicker": "COGNITIVE BANDWIDTH • DEEP WORK CALCULATOR",
    "heroTitle": "Deep Work & Context-Switch Tax Calculator",
    "heroLead": "An 8-hour workday punctured every 18 minutes yields <2 hours of real deep focus. Measure your attention tax locally and protect one clean 90-minute block.",
    "chip1": "5 Attention Taxes",
    "chip2": "90-Min Deep Block",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • RATE TODAY’S ATTENTION FRICTION (1 = CALM SILENCE, 5 = CONSTANT INTERRUPTIONS)",
    "step1Title": "How fragmented is your average workday by these 5 context-switch taxes?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: The 1 deep project deserving an unbreakable 90-minute morning block (100% local):",
    "ctaBtn": "Calculate My True Deep-Work Capacity",
    "resetBtn": "Reset",
    "resultBadge": "STEP 2 • YOUR ATTENTION TAX & PROTECTED 90-MINUTE PROTOCOL",
    "noteTitle": "Your Private Local Note",
    "meterLabel": "Uninterrupted Deep-Focus Efficiency",
    "scriptTitle": "Status Message For Unbroken 90-Minute Focus (Copy & Set)",
    "stepsTitle": "3 Zero-Friction Deep-Work Shields",
    "storyBtn": "Save 1080×1920 Focus Card (PNG)",
    "copyBtn": "Copy Status",
    "shareBtn": "Challenge a Friend",
    "faqTitle": "Frequently Asked Questions",
    "refTitle": "Psychological Frameworks & References",
    "discTitle": "Editorial Self-Reflection Disclaimer:",
    "discText": "This interactive workspace is an educational self-reflection tool, not clinical diagnosis or medical treatment.",
    "privacy": "Privacy Policy",
    "terms": "Terms",
    "stickyTitle": "Ready to lock in a distraction-free focus countdown now?",
    "stickySub": "Launch the free Digital Detox Timer with calming noise",
    "stickyBtn": "Detox Timer →",
    "metaDesc": "See how Slack pings, split screens, and unbuffered meetings tax true deep-work hours—and calculate your optimal 90-minute focus blocks.",
    "copied": "Focus status copied!",
    "shared": "Challenge link copied!",
    "savedCard": "Deep Work Card saved!"
  },
  "ko": {
    "chip3": "100% 로컬 비공개",
    "skip": "도구 본문으로 이동",
    "back": "← 멘탈 웰니스 랩",
    "langLabel": "언어:",
    "resetBtn": "초기화",
    "copyBtn": "상태 문구 복사",
    "shareBtn": "친구와 공유",
    "copied": "집중 상태 메시지를 복사했습니다!",
    "shared": "공유 링크를 복사했습니다!",
    "savedCard": "딥워크 카드를 저장했습니다!",
    "faqTitle": "자주 묻는 질문",
    "refTitle": "심리학적 프레임워크 및 참고문헌",
    "discTitle": "편집 및 자기성찰 안내:",
    "discText": "본 인터랙티브 도구는 교육용 자기성찰 도구이며 임상 진단이나 의학적 치료가 아닙니다.",
    "privacy": "개인정보처리방침",
    "terms": "이용약관",
    "step1Sub": "모든 입력값은 내 브라우저 안에만 저장되며 외부 서버로 절대 전송되지 않습니다.",
    "noteTitle": "내 비공개 메모",
    "storyBtn": "1080×1920 딥워크 집중 카드 (PNG)",
    "title": "딥워크 순수 몰입시간 & 컨텍스트 스위칭 세금 계산기 | DopaBrain",
    "metaDesc": "하루 8시간 일해도 메신저·회의에 쪼개지면 실제 딥워크는 2시간 미만! 5가지 집중 방해 세금을 계산하고 90분 보호 블록을 만드세요.",
    "kicker": "인지 대역폭 • 딥워크 몰입 계산기",
    "heroTitle": "딥워크 순수 몰입시간·방해 세금 계산기",
    "heroLead": "18분마다 한 번씩 메신저에 답하면 주의력 잔여물 때문에 하루 8시간 중 순수 몰입은 2시간도 남지 않습니다.",
    "step1Title": "내 업무 일과에서 아래 5가지 집중 방해 요소는 얼마나 잦나요?",
    "ctaBtn": "내 진짜 딥워크 집중 효율 계산하기",
    "meterLabel": "방해 없는 순수 몰입 효율 지수",
    "scriptTitle": "팀원·동료에게 공유할 90분 집중 상태 문구",
    "stepsTitle": "하루 90분 딥워크를 지키는 3가지 실전 장치",
    "stickyTitle": "지금 당장 방해 없는 집중 타이머를 켜볼까요?",
    "stickySub": "백색소음·디지털 디톡스 타이머 무료 시작",
    "stickyBtn": "디톡스 타이머 →",
    "chip1": "5가지 주의력 세금",
    "chip2": "90분 딥워크 블록",
    "step1Badge": "1단계 • 오늘의 주의 분산 마찰 체크 (1 = 고요한 몰입, 5 = 끊임없는 방해)",
    "inputLabel": "선택: 오전 90분 방해 금지 블록을 배정할 핵심 프로젝트 1개 (로컬):",
    "resultBadge": "2단계 • 내 주의 전환 세금 & 보호된 90분 프로토콜"
  },
  "ja": {
    "chip3": "100% ローカル非公開",
    "skip": "ツール本文へ移動",
    "back": "← メンタル・ウェルネスラボ",
    "langLabel": "言語:",
    "resetBtn": "リセット",
    "copyBtn": "要点をコピー",
    "shareBtn": "友達にシェア",
    "copied": "クリップボードにコピーしました！",
    "shared": "共有リンクをコピーしました！",
    "savedCard": "1080×1920 カードを保存しました！",
    "faqTitle": "よくある質問",
    "refTitle": "心理学フレームワーク・参考文献",
    "discTitle": "セルフチェックに関するご注意:",
    "discText": "本ツールは教育・自己理解を目的としたセルフチェックであり、医師による臨床診断や治療の代替ではありません。",
    "privacy": "プライバシーポリシー",
    "terms": "利用規約",
    "step1Sub": "入力内容はすべてブラウザ内で完結し、外部サーバーへ送信されることはありません。",
    "noteTitle": "ローカル記録メモ",
    "title": "ディープワーク集中容量・切替コスト計算機 | DopaBrain",
    "heroTitle": "ディープワーク集中容量計算機",
    "ctaBtn": "純粋な集中可能時間を計算する",
    "meterLabel": "深い集中効率スコア",
    "storyBtn": "1080×1920 カード保存 (PNG)",
    "metaDesc": "通知やマルチタスクによる集中税を計算し、1日の本質的なディープワーク可能時間と90分保護プロトコルを算出。",
    "kicker": "認知帯域幅 • ディープワーク計算機",
    "heroLead": "18分おきに分断される8時間労働では、実質的な深い集中は2時間未満になります。注意切り替え税を測り、90分の無中断ブロックを守りましょう。",
    "chip1": "5つの注意切り替え税",
    "chip2": "90分ディープブロック",
    "step1Badge": "STEP 1 • 今日の注意分断を評価（1 = 静寂, 5 = 絶え間ない割り込み）",
    "inputLabel": "任意：午前90分ブロックで必ず守りたい最重要タスク 1つ（ローカル）：",
    "resultBadge": "STEP 2 • 注意切り替えコスト & 90分集中シールド",
    "scriptTitle": "90分ディープワーク中のステータスメッセージ（コピーして設定）",
    "stepsTitle": "摩擦ゼロの集中防衛アクション 3選",
    "stickyTitle": "今すぐ通知ゼロの集中カウントダウンを始めますか？",
    "stickySub": "環境音付き 無料デジタルデトックスタイマーを起動",
    "stickyBtn": "タイマーを開く →",
    "step1Title": "5つの注意切り替えロスはどのくらい仕事を分断していますか？"
  },
  "zh": {
    "chip3": "100% 本地隐私安全",
    "skip": "跳至工具正文",
    "back": "← 心理健康实验室",
    "langLabel": "语言:",
    "resetBtn": "重置",
    "copyBtn": "复制结果句",
    "shareBtn": "分享给好友",
    "copied": "已复制到剪贴板！",
    "shared": "分享链接已复制！",
    "savedCard": "1080×1920 图片已保存！",
    "faqTitle": "常见问题",
    "refTitle": "心理学依据与参考文献",
    "discTitle": "自我觉察免责声明:",
    "discText": "本交互工具仅用于日常自我觉察与心理科普，不构成临床诊断或医疗建议。",
    "privacy": "隐私政策",
    "terms": "使用条款",
    "step1Sub": "所有作答仅保存在你的本地浏览器中，不会上传任何个人数据。",
    "noteTitle": "我的本地私密笔记",
    "title": "深度工作与注意力切换成本计算器 | DopaBrain",
    "heroTitle": "深度工作与多任务损耗计算器",
    "ctaBtn": "测算我的真实深度专注容量",
    "meterLabel": "无干扰深度专注效率",
    "storyBtn": "保存 1080×1920 专注卡 (PNG)",
    "metaDesc": "测算频繁切屏与消息提醒造成的「注意力损耗税」，算出全天真正可用于深度工作的时长与90分钟保护方案。",
    "kicker": "认知带宽 • 深度工作算力测算",
    "heroLead": "如果每18分钟被打断一次，8小时工作制里真正的深度产出往往不足2小时。本地测算切换成本，守护整块90分钟。",
    "chip1": "5项专注损耗税",
    "chip2": "90分钟整块护盾",
    "step1Badge": "STEP 1 • 评估日常分心频率（1 = 安静心流，5 = 高频打断）",
    "inputLabel": "选填：最值得留出早上完整 90 分钟的 1 个核心项目（仅本地）：",
    "resultBadge": "STEP 2 • 你的注意力损耗与 90 分钟保护协议",
    "scriptTitle": "90 分钟深度工作勿扰状态文案（复制设置）",
    "stepsTitle": "今日立刻可落地的 3 个低摩擦专注盾牌",
    "stickyTitle": "准备好立刻开启一段无打扰专注倒计时了吗？",
    "stickySub": "启动自带白噪音的免费数字排毒计时器",
    "stickyBtn": "开启计时器 →",
    "step1Title": "这 5 项切换税每天在多大程度上切碎你的专注？"
  },
  "es": {
    "chip3": "100% Privado (Local)",
    "skip": "Ir a la herramienta",
    "back": "← Laboratorio de Bienestar",
    "langLabel": "Idioma:",
    "resetBtn": "Reiniciar",
    "copyBtn": "Copiar resumen",
    "shareBtn": "Retar a un amigo",
    "copied": "¡Copiado al portapapeles!",
    "shared": "¡Enlace compartido copiado!",
    "savedCard": "¡Tarjeta 1080×1920 guardada!",
    "faqTitle": "Preguntas frecuentes",
    "refTitle": "Marcos Psicológicos y Referencias",
    "discTitle": "Aviso editorial de autorreflexión:",
    "discText": "Esta herramienta interactiva es educativa para la autorreflexión; no sustituye un diagnóstico clínico ni tratamiento médico.",
    "privacy": "Política de privacidad",
    "terms": "Términos",
    "step1Sub": "Tus respuestas permanecen 100% privadas en tu navegador local y nunca se envían a servidores externos.",
    "noteTitle": "Tu nota privada local",
    "title": "Calculadora de Trabajo Profundo (Deep Work) | DopaBrain",
    "heroTitle": "Calculadora de Trabajo Profundo y Distracciones",
    "ctaBtn": "Calcular Capacidad Deep Work",
    "meterLabel": "Eficiencia de Enfoque Profundo",
    "storyBtn": "Guardar Tarjeta 1080×1920",
    "metaDesc": "Calcula cuánto cuesta el cambio de contexto por notificaciones y reuniones, y protege un bloque real de 90 minutos sin interrupciones.",
    "kicker": "ANCHO DE BANDA COGNITIVO • CÁLCULO DEEP WORK",
    "heroLead": "Una jornada de 8 horas cortada cada 18 minutos rinde menos de 2 horas de foco real. Mide tu impuesto atencional en local y blinda 90 minutos.",
    "chip1": "5 Impuestos Atencionales",
    "chip2": "Bloque de 90 Minutos",
    "step1Badge": "PASO 1 • MIDE TU FRICCIÓN ATENCIONAL (1 = SILENCIO, 5 = INTERRUPCIONES)",
    "inputLabel": "Opcional: El proyecto clave para un bloque matinal de 90 min (local):",
    "resultBadge": "PASO 2 • TU IMPUESTO DE ENFOQUE Y PROTOCOLO DE 90 MINUTOS",
    "scriptTitle": "Mensaje de estado para 90 minutos sin interrupciones",
    "stepsTitle": "3 escudos de foco profundos sin fricción",
    "stickyTitle": "¿Listo para iniciar ahora una cuenta regresiva sin distracciones?",
    "stickySub": "Abre el Temporizador de Detox Digital con sonidos calmantes",
    "stickyBtn": "Abrir Timer →",
    "step1Title": "¿Cuánto fragmentan tu día laboral estos 5 distractores?"
  },
  "pt": {
    "chip3": "100% Privado (Local)",
    "skip": "Ir para a ferramenta",
    "back": "← Laboratório de Bem-Estar",
    "langLabel": "Idioma:",
    "resetBtn": "Redefinir",
    "copyBtn": "Copiar resumo",
    "shareBtn": "Convidar amigo",
    "copied": "Copiado para a área de transferência!",
    "shared": "Link compartilhado copiado!",
    "savedCard": "Card 1080×1920 salvo!",
    "faqTitle": "Perguntas frequentes",
    "refTitle": "Modelos Psicológicos e Referências",
    "discTitle": "Aviso editorial de autorreflexão:",
    "discText": "Esta ferramenta interativa é educacional para autorreflexão e não substitui diagnóstico clínico ou tratamento médico.",
    "privacy": "Privacidade",
    "terms": "Termos",
    "step1Sub": "Suas respostas permanecem 100% privadas no navegador local e nunca são enviadas a servidores.",
    "noteTitle": "Sua nota privada local",
    "title": "Calculadora de Foco Profundo (Deep Work) | DopaBrain",
    "heroTitle": "Calculadora de Deep Work & Troca de Contexto",
    "ctaBtn": "Calcular Capacidade de Foco",
    "meterLabel": "Eficiência de Foco Profundo",
    "storyBtn": "Salvar Card 1080×1920",
    "metaDesc": "Veja quanto notificações e trocas de aba custam às suas horas reais de foco e blinde um bloco de 90 minutos.",
    "kicker": "LARGURA DE BANDA COGNITIVA • FOCO PROFUNDO",
    "heroLead": "Um dia de 8 horas interrompido a cada 18 minutos rende menos de 2 horas de trabalho profundo. Meça essa taxa localmente agora.",
    "chip1": "5 Taxas de Atenção",
    "chip2": "Bloco Limpo de 90 Min",
    "step1Badge": "PASSO 1 • MEÇA SUA FRAGMENTAÇÃO (1 = SILÊNCIO, 5 = INTERRUPÇÕES)",
    "inputLabel": "Opcional: 1 projeto que merece um bloco matinal de 90 min (local):",
    "resultBadge": "PASSO 2 • SUA TAXA DE TROCA & PROTOCOLO 90 MIN",
    "scriptTitle": "Status para proteger 90 minutos sem interrupções",
    "stepsTitle": "3 escudos simples de foco profundo hoje",
    "stickyTitle": "Pronto para iniciar agora um bloco sem distrações?",
    "stickySub": "Abra o Timer de Detox Digital gratuito com sons relaxantes",
    "stickyBtn": "Abrir Timer →",
    "step1Title": "Quanto essas 5 trocas de contexto quebram seu dia?"
  },
  "de": {
    "chip3": "100% Lokal & Privat",
    "skip": "Direkt zum Tool",
    "back": "← Mental-Wellness-Labor",
    "langLabel": "Sprache:",
    "resetBtn": "Zurücksetzen",
    "copyBtn": "Text kopieren",
    "shareBtn": "Freunde einladen",
    "copied": "In die Zwischenablage kopiert!",
    "shared": "Teilen-Link kopiert!",
    "savedCard": "1080×1920 Karte gespeichert!",
    "faqTitle": "Häufige Fragen",
    "refTitle": "Psychologische Grundlagen & Quellen",
    "discTitle": "Hinweis zur Selbstreflexion:",
    "discText": "Dieses interaktive Tool dient der Bildung und Selbstreflexion und ersetzt keine klinische Diagnose oder Therapie.",
    "privacy": "Datenschutz",
    "terms": "Nutzungsbedingungen",
    "step1Sub": "Alle Angaben bleiben 100 % privat in deinem lokalen Browser und werden nirgendwohin übertragen.",
    "noteTitle": "Deine lokale Notiz",
    "title": "Deep-Work- & Fokus-Kapazitäts-Rechner | DopaBrain",
    "heroTitle": "Deep-Work- & Kontextwechsel-Rechner",
    "ctaBtn": "Reine Deep-Work-Kapazität berechnen",
    "meterLabel": "Ungestörte Fokus-Effizienz",
    "storyBtn": "1080×1920 Karte speichern",
    "metaDesc": "Berechne den echten Kontextwechsel-Verlust durch Pings & Meetings und schütze einen ungestörten 90-Minuten-Deep-Work-Block.",
    "kicker": "KOGNITIVE BANDBREITE • DEEP-WORK-RECHNER",
    "heroLead": "Ein 8-Stunden-Tag mit Störung alle 18 Minuten liefert unter 2 Stunden echtes Deep Work. Miss deine Aufmerksamkeitssteuer lokal.",
    "chip1": "5 Fokus-Steuern",
    "chip2": "90-Min Deep Block",
    "step1Badge": "SCHRITT 1 • FOKUS-UNTERBRECHUNG MESSEN (1 = RUHE, 5 = DAUERFEUER)",
    "inputLabel": "Optional: Das 1 Projekt für deinen geschützten 90-Minuten-Block:",
    "resultBadge": "SCHRITT 2 • DEINE FOKUS-STEUER & 90-MINUTEN-SCHUTZ",
    "scriptTitle": "Statusnachricht für 90 Minuten ungestörten Fokus",
    "stepsTitle": "3 reibungslose Deep-Work-Schilde für heute",
    "stickyTitle": "Bereit für einen störungsfreien Fokus-Countdown?",
    "stickySub": "Starte den kostenlosen Digital-Detox-Timer mit Klanglandschaften",
    "stickyBtn": "Detox-Timer →",
    "step1Title": "Wie stark zerstückeln diese 5 Wechselkosten deinen Tag?"
  },
  "fr": {
    "chip3": "100% Privé (Local)",
    "skip": "Aller à l’outil",
    "back": "← Labo Bien-Être Mental",
    "langLabel": "Langue :",
    "resetBtn": "Réinitialiser",
    "copyBtn": "Copier le résumé",
    "shareBtn": "Partager avec un ami",
    "copied": "Copié dans le presse-papiers !",
    "shared": "Lien de partage copié !",
    "savedCard": "Carte 1080×1920 enregistrée !",
    "faqTitle": "Questions fréquentes",
    "refTitle": "Cadres Psychologiques & Références",
    "discTitle": "Note éditoriale d’auto-réflexion :",
    "discText": "Cet espace interactif est un outil éducatif d’auto-réflexion et ne constitue ni un diagnostic clinique ni un avis médical.",
    "privacy": "Confidentialité",
    "terms": "Conditions",
    "step1Sub": "Vos réponses restent 100 % privées dans votre navigateur local et ne sont jamais transmises.",
    "noteTitle": "Votre note locale privée",
    "title": "Calculateur de Deep Work & Charge Mentale | DopaBrain",
    "heroTitle": "Calculateur de Travail Profond (Deep Work)",
    "ctaBtn": "Calculer ma Capacité Deep Work",
    "meterLabel": "Efficacité de Concentration Profonde",
    "storyBtn": "Enregistrer la carte 1080×1920",
    "metaDesc": "Mesurez la taxe cognitive des notifications et changements de contexte, et protégez un vrai bloc de 90 minutes de Deep Work.",
    "kicker": "BANDE PASSANTE COGNITIVE • CALCULATEUR DEEP WORK",
    "heroLead": "Une journée de 8 h coupée toutes les 18 min produit moins de 2 h de travail profond réel. Mesurez cette perte en local et protégez 90 min.",
    "chip1": "5 Taxes d’Attention",
    "chip2": "Bloc 90 Min Protégé",
    "step1Badge": "ÉTAPE 1 • ÉVALUEZ LA FRAGMENTATION (1 = CALME, 5 = NOTIFS CONSTANTES)",
    "inputLabel": "Optionnel : Le projet prioritaire pour 90 min sans coupure (local) :",
    "resultBadge": "ÉTAPE 2 • VOTRE COÛT D’INTERRUPTION & PROTOCOLE 90 MIN",
    "scriptTitle": "Message de statut pour 90 minutes de concentration pure",
    "stepsTitle": "3 boucliers anti-distraction immédiats",
    "stickyTitle": "Prêt à lancer un minuteur sans distraction maintenant ?",
    "stickySub": "Ouvrez le Minuteur Détox Numérique gratuit avec sons apaisants",
    "stickyBtn": "Minuteur Détox →",
    "step1Title": "À quel point ces 5 interruptions fragmentent-elles votre journée ?"
  }
};
  var AXES = [
  {
    "id": "chat",
    "en": "Instant chat notifications (Slack, Teams, Kakao, email) staying open",
    "ko": "업무 중 메신저(슬랙·카톡·팀즈)·메일 팝업 알림을 계속 켜둠",
    "ja": "仕事中にチャットやメール通知を常時オンにしている",
    "zh": "工作时微信、Slack、邮件弹窗常开不关",
    "es": "Notificaciones de chat/correo abiertas todo el día",
    "pt": "Notificações de chat e e-mail abertas o tempo todo",
    "de": "Chat- & E-Mail-Benachrichtigungen dauerhaft aktiv",
    "fr": "Notifications chat/e-mail ouvertes en continu"
  },
  {
    "id": "mtgs",
    "en": "Scattered 30-min meetings slicing mornings into short slivers",
    "ko": "오전·오후 중간중간 박힌 30분 회의들로 흐름이 자주 끊김",
    "ja": "細切れの30分会議が1日を分断している",
    "zh": "零散的30分钟会议把整天时间切得支离破碎",
    "es": "Reuniones sueltas cortando los bloques de la mañana",
    "pt": "Reuniões picadas quebrando blocos de manhã e tarde",
    "de": "Zerstückelte 30-Min-Meetings zerreißen den Vormittag",
    "fr": "Réunions courtes fragmentant toute la matinée"
  },
  {
    "id": "tabs",
    "en": "Working across 12+ open browser tabs & phone beside keyboard",
    "ko": "브라우저 탭 12개 이상 + 키보드 옆 스마트폰 상시 대기",
    "ja": "12個以上のタブ＋キーボード横のスマホ常駐",
    "zh": "同时开十几个网页标签+手机就在键盘手边",
    "es": "12+ pestañas abiertas y el móvil junto al teclado",
    "pt": "12+ abas abertas e celular ao lado do teclado",
    "de": "12+ offene Tabs und Handy neben der Tastatur",
    "fr": "12+ onglets ouverts et téléphone près du clavier"
  },
  {
    "id": "switch",
    "en": "Jumping cleanly to \"quick favors\" inside deep work hours",
    "ko": "집중하는 중간에 “잠깐 이것만” 요청에 바로 반응해 전환함",
    "ja": "集中作業中に「ちょっとこれだけ」の依頼へ即反応する",
    "zh": "专注写方案时频繁回应“顺手帮我看一下”的临时打断",
    "es": "Responder al instante a \"favores rápidos\" en mitad del foco",
    "pt": "Responder na hora a \"pedidos rápidos\" durante o foco",
    "de": "Sofortiges Reagieren auf „kurze Rückfragen“ im Fokus",
    "fr": "Répondre tout de suite aux « petites demandes » en plein focus"
  },
  {
    "id": "fatigue",
    "en": "Afternoon eye/brain fog before starting core creative output",
    "ko": "정작 핵심 업무를 시작하기도 전에 회의·잡무로 이미 뇌 피로 누적",
    "ja": "重要タスクの前に雑務で脳がすでに疲れている",
    "zh": "还没动笔做核心工作，精力已被杂务和沟通耗空",
    "es": "Llegar con fatiga mental antes de empezar la tarea clave",
    "pt": "Chegar cansado antes mesmo de iniciar a tarefa principal",
    "de": "Gehirn-Müdigkeit schon vor der wichtigsten Aufgabe",
    "fr": "Fatigue mentale avant même de commencer la tâche clé"
  }
];
  var TIERS = {
  "high": {
    "enT": "Clean Deep-Work Vault (~4.5h–6h Daily True Focus)",
    "enD": "Excellent focus hygiene! Guard your first 90 minutes before meetings and protect recovery buffers cleanly.",
    "enS": "\"In deep focus block until 11:00 AM — urgent items only via call, async replies at 11:05.\"",
    "enL": [
      "Keep mornings inbox-free for the first 45 minutes.",
      "Batch async Slack/email replies into two clean windows.",
      "Share this focus score with teammates or friends (#friend)."
    ],
    "koT": "청정 딥워크 확보 (일 4.5~6시간 순수 몰입 가능)",
    "koD": "주의력 위생이 매우 좋습니다! 오전 첫 90분을 회의 없는 블록으로 계속 방어하세요.",
    "koS": "“오전 11시까지 딥워크 집중 블록 중입니다. 급한 용무 외 메신저는 11시 5분에 일괄 회신드릴게요!”",
    "koL": [
      "출근 후 첫 45분간은 메신저 대신 핵심 1작업부터 여세요.",
      "자잘한 메시지는 오전/오후 2번 정해진 시간에만 몰아 답장하세요.",
      "아래 디톡스 타이머로 90분 기록을 재보세요."
    ],
    "jaT": "クリーンな集中環境（1日4.5〜6時間確保）",
    "jaD": "優れた集中衛生です。朝一番の90分をそのまま死守しましょう。",
    "jaS": "「11時までディープワーク中です。急用以外は11:05以降に順次返信します。」",
    "jaL": [
      "朝イチ45分メールを見ない。",
      "チャット返信を1日2回に集約。",
      "タイマーで記録。"
    ],
    "zhT": "纯净深度工作区（每日约 4.5–6 小时真专注）",
    "zhD": "专注保护非常出色！守住每天上午前90分钟不被任何会议侵占。",
    "zhS": "“上午11点前处于深度专注时段，非紧急消息将于11:05统一回复。”",
    "zhL": [
      "早上前45分钟不开群聊。",
      "集中窗口统一回消息。",
      "用计时器跑完整块时间。"
    ],
    "esT": "Bóveda Deep Work Limpia",
    "esD": "Excelente higiene atencional; protege tus primeros 90 min.",
    "esS": "\"En foco profundo hasta las 11:00h — respondo a las 11:05.\"",
    "esL": [
      "45m iniciales sin inbox.",
      "Agrupar respuestas en 2 bloques.",
      "Compartir test."
    ],
    "ptT": "Foco Profundo Protegido",
    "ptD": "Excelente proteção cognitiva; blinde seus primeiros 90 min.",
    "ptS": "\"Em foco profundo até 11h — respondo mensagens às 11h05.\"",
    "ptL": [
      "45m sem e-mail cedo.",
      "Agrupar respostas 2x ao dia.",
      "Usar Detox Timer."
    ],
    "deT": "Sauberer Deep-Work-Tresor",
    "deD": "Starke Fokus-Hygiene: Schütze deine ersten 90 Minuten konsequent.",
    "deS": "„Im Deep-Work-Block bis 11:00 Uhr – Antworten ab 11:05.“",
    "deL": [
      "Erste 45 Min. ohne Postfach.",
      "Nachrichten bündeln.",
      "Mit Freunden vergleichen."
    ],
    "frT": "Sanctuaire Deep Work",
    "frD": "Excellente hygiène d’attention : protégez vos 90 premières minutes.",
    "frS": "« En concentration profonde jusqu’à 11h — réponses à 11h05. »",
    "frL": [
      "45 min sans messagerie le matin.",
      "Grouper les réponses.",
      "Lancer Detox Timer."
    ]
  },
  "mid": {
    "enT": "Fragmented Day (~2h–3.5h Real Deep Work)",
    "enD": "Attention residue from mid-day pings is shaving 40% off cognitive speed. Batch notifications and carve out one quiet 90-minute fortress tomorrow morning.",
    "enS": "\"Notifications paused 9:00–10:30 AM for Q1 deep work; will reply to all threads right after.\"",
    "enL": [
      "Pause desktop Slack/Teams for one 90-minute morning sprint.",
      "Park your phone out of sight across the room during deep work.",
      "Combine scattered 30-min meetings back-to-back into afternoon hours."
    ],
    "koT": "파편화 주의 단계 (일 2~3.5시간 순수 몰입)",
    "koD": "중간중간 들어오는 알림이 실제 집중 속도의 40%를 갉아먹고 있습니다. 내일 오전 단 90분만 알림을 완전히 꺼보세요.",
    "koS": "“오전 9:00~10:30 동안 핵심 문서 작성을 위해 알림을 끕니다. 10시 30분 이후 바로 회신할게요.”",
    "koL": [
      "내일 오전 90분간 PC 메신저 방해 금지 모드를 켜세요.",
      "스마트폰을 책상이 아닌 가방 속 또는 2미터 밖에 두세요.",
      "자잘한 회의는 오후 특정 시간대에 연속으로 붙여 배치하세요."
    ],
    "jaT": "分断注意フェーズ（実働ディープワーク2〜3.5h）",
    "jaD": "通知の割り込みで生産効率が約40%削られています。明朝90分だけ通知オフを。",
    "jaS": "「9:00〜10:30は集中作業のため通知オフ。終了後すぐ返信します。」",
    "jaL": [
      "朝90分チャット通知停止。",
      "スマホを視界外へ置く。",
      "会議を午後に寄せる。"
    ],
    "zhT": "碎片化损耗阶段（实际仅剩 2–3.5 小时专注）",
    "zhD": "注意力残留正削弱你约40%的思考深度。明早先硬切出一个90分钟免打扰堡垒。",
    "zhS": "“9:00–10:30 关闭消息提醒专注产出，10:35 起集中处理所有沟通。”",
    "zhL": [
      "明早锁定90分钟勿扰模式。",
      "把手机挪出视线两米之外。",
      "散会合并到下午时段。"
    ],
    "esT": "Día Fragmentado (~2–3.5h Reales)",
    "esD": "Reserva mañana un bloque de 90 minutos sin avisos.",
    "esS": "\"Sin notificaciones de 9:00 a 10:30 para trabajo profundo.\"",
    "esL": [
      "90m en modo No Molestar.",
      "Móvil en otra sala.",
      "Juntar reuniones por la tarde."
    ],
    "ptT": "Dia Fragmentado (~2–3.5h Reais)",
    "ptD": "Reserve 90 minutos pela manhã em modo Não Perturbe.",
    "ptS": "\"Notificações pausadas 9h–10h30 para foco total.\"",
    "ptL": [
      "Modo Não Perturbe 90m.",
      "Celular longe da mesa.",
      "Agrupar reuniões à tarde."
    ],
    "deT": "Zerstückelter Arbeitstag (~2–3,5h)",
    "deD": "Reserviere morgen früh einen 90-Minuten-Block komplett ohne Chat.",
    "deS": "„Bis 10:30 Uhr im Fokus-Modus – melde mich direkt danach.“",
    "deL": [
      "90 Min. Bitte-nicht-stören.",
      "Handy außer Sichtweite.",
      "Termine nachmittags bündeln."
    ],
    "frT": "Journée Fragmentée (~2–3h30 Réelles)",
    "frD": "Bloquez 90 minutes sans alertes demain matin pour retrouver votre vitesse.",
    "frS": "« Notifications coupées de 9h à 10h30 pour dossier prioritaire. »",
    "frL": [
      "90 min en Ne pas déranger.",
      "Téléphone hors de vue.",
      "Grouper les réunions l’après-midi."
    ]
  },
  "low": {
    "enT": "Hyper-Interrupt Overload (<90m Daily True Focus)",
    "enD": "Your workday is running in pure reactive firefight mode—leaving high-value creative work exhausted by 4 PM. Rescue one 45-minute single-tab block first.",
    "enS": "\"Protected offline focus sprint 9:00–9:45 AM; catching up cleanly on Slack at 9:45.\"",
    "enL": [
      "Start small: lock just ONE 45-minute calendar hold titled \"Do Not Book\".",
      "Close all browser tabs except the single tool you need right now.",
      "Launch the Digital Detox Timer below immediately to claim 25 clean minutes."
    ],
    "koT": "만성 방해 과부하 (일 순수 몰입 90분 미만)",
    "koD": "하루 종일 불 끄듯 메신저와 회의에만 대응하다 오후 4시면 탈진하는 구조입니다. 당장 거창한 계획 대신 ‘45분 단일 탭 집중 블록’ 1개만 먼저 구출하세요.",
    "koS": "“오전 9:00~9:45 동안 핵심 과업 처리를 위해 오프라인 집중 중입니다. 9시 45분에 확인하겠습니다.”",
    "koL": [
      "캘린더에 매일 오전 단 45분짜리 ‘회의 불가 집중 블록’ 1개를 먼저 박으세요.",
      "지금 작업하는 창 1개만 남기고 나머지 브라우저 탭 10개를 과감히 닫으세요.",
      "지금 아래 디톡스 타이머 25분 버튼을 눌러 첫 호흡을 되찾으세요."
    ],
    "jaT": "割り込み過負荷アラート（純粋集中90分未満）",
    "jaD": "1日中リアクション対応だけで夕方に消耗しています。まず45分の「予約不可ブロック」を1つ死守しましょう。",
    "jaS": "「9:00〜9:45は集中ブロック中。9:45に確認します。」",
    "jaL": [
      "毎日45分の予定ブロック確保。",
      "作業タブ1枚以外閉じる。",
      "今すぐ25分タイマー開始。"
    ],
    "zhT": "高频救火超载（每日深度专注不足 90 分钟）",
    "zhD": "整天被动接招让你下午4点前就脑力耗空。先在日历里强制圈出45分钟单标签保护区。",
    "zhS": "“9:00–9:45 专注攻关时段勿扰，9:45 后统一看消息。”",
    "zhL": [
      "每天先锁45分钟日历勿约块。",
      "关掉除当前任务外所有网页标签。",
      "立刻开启下方25分钟戒断计时。"
    ],
    "esT": "Sobrecarga Reactiva (<90m)",
    "esD": "Rescata un bloque diario de 45 min con 1 sola pestaña.",
    "esS": "\"Bloque offline 9:00–9:45; reviso mensajes a las 9:45.\"",
    "esL": [
      "Bloque de 45m en agenda.",
      "Solo 1 pestaña abierta.",
      "25m en Detox Timer ahora."
    ],
    "ptT": "Sobrecarga Reativa (<90m)",
    "ptD": "Resgate hoje 1 bloco diário de 45 min com só 1 aba aberta.",
    "ptS": "\"Foco offline 9h–9h45; retorno mensagens às 9h45.\"",
    "ptL": [
      "Bloco de 45m na agenda.",
      "Fechar todas as abas extras.",
      "Detox Timer de 25m agora."
    ],
    "deT": "Reaktive Überlast (<90 Min.)",
    "deD": "Rette einen täglichen 45-Minuten-Block mit nur 1 offenen Tab.",
    "deS": "„Fokus-Sprint 9:00–9:45 Uhr – ab 9:45 wieder erreichbar.“",
    "deL": [
      "45 Min. im Kalender blocken.",
      "Nur 1 Browser-Tab offen lassen.",
      "Jetzt 25 Min. Detox Timer."
    ],
    "frT": "Surcharge Réactive (<90 min)",
    "frD": "Sauvez un créneau quotidien de 45 min avec un seul onglet ouvert.",
    "frS": "« Sprint hors-ligne 9h–9h45 ; retour sur messagerie à 9h45. »",
    "frL": [
      "Bloquer 45 min à l’agenda.",
      "Un seul onglet ouvert.",
      "Lancer 25 min Detox Timer."
    ]
  }
};
  var STORAGE_KEY = "dopabrain_deep_work_calc_v1";
  var state = { lang: 'en', vals: {}, note: '' };
  AXES.forEach(function (a) { state.vals[a.id] = 3; });
  function detectLang() { var p = new URLSearchParams(window.location.search).get('lang'); if (p && SUPPORTED.indexOf(p.toLowerCase()) !== -1) return p.toLowerCase(); var nav = (navigator.language || 'en').slice(0, 2).toLowerCase(); return SUPPORTED.indexOf(nav) !== -1 ? nav : 'en'; }
  function locKey() { return ['ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr'].indexOf(state.lang) !== -1 ? state.lang : 'en'; }
  function t(key) { var lk = locKey(); return (UI[lk] && UI[lk][key]) || UI.en[key] || ''; }
  function buildAxes() {
    var wrap = document.getElementById('axisList'); if (!wrap) return; wrap.textContent = ''; var lk = locKey();
    AXES.forEach(function (ax) {
      var row = document.createElement('div'); row.className = 'axis-row';
      var head = document.createElement('div'); head.className = 'axis-head';
      var lbl = document.createElement('label'); lbl.setAttribute('for', 'ax-' + ax.id); lbl.textContent = ax[lk] || ax.en;
      var val = document.createElement('span'); val.className = 'axis-val'; val.textContent = state.vals[ax.id] + ' / 5';
      head.appendChild(lbl); head.appendChild(val);
      var inp = document.createElement('input'); inp.type = 'range'; inp.min = '1'; inp.max = '5'; inp.value = String(state.vals[ax.id]); inp.id = 'ax-' + ax.id; inp.className = 'axis-range';
      inp.addEventListener('input', function () { state.vals[ax.id] = Number(inp.value); val.textContent = inp.value + ' / 5'; saveLocal(); });
      row.appendChild(head); row.appendChild(inp); wrap.appendChild(row);
    });
  }
  function compute() {
    var sum = 0; AXES.forEach(function (a) { sum += Number(state.vals[a.id]) || 3; });
    var pct = Math.round(((25 - sum) / 20) * 100);
    var band = pct < 42 ? 'low' : pct < 74 ? 'mid' : 'high';
    return { pct: pct, band: band, tier: TIERS[band] };
  }
  function renderResult(emit) {
    var inp = document.getElementById('noteInput'); state.note = inp ? inp.value.trim() : '';
    var res = compute(); var lk = locKey();
    document.getElementById('verdictTitle').textContent = res.tier[lk + 'T'] || res.tier.enT;
    document.getElementById('verdictDesc').textContent = res.tier[lk + 'D'] || res.tier.enD;
    document.getElementById('pctOut').textContent = res.pct + '%';
    document.getElementById('pctBar').style.width = res.pct + '%';
    document.getElementById('scriptOut').textContent = res.tier[lk + 'S'] || res.tier.enS;
    var nb = document.getElementById('noteBox'); var no = document.getElementById('noteOut');
    if (state.note) { no.textContent = state.note; nb.hidden = false; } else { no.textContent = ''; nb.hidden = true; }
    var ul = document.getElementById('actionList'); ul.textContent = '';
    (res.tier[lk + 'L'] || res.tier.enL).forEach(function (item) { var li = document.createElement('li'); li.textContent = item; ul.appendChild(li); });
    document.getElementById('resultCard').hidden = false; saveLocal();
    if (emit && typeof window.gtag === 'function') window.gtag('event', "deep_work_calc_complete", { tool_slug: "deep-work-focus-capacity-calculator", result_band: res.band, locale: state.lang });
  }
  function saveLocal() { try { localStorage.setItem(STORAGE_KEY, JSON.stringify({ vals: state.vals, note: state.note })); } catch (_) {} }
  function loadLocal() { try { var raw = localStorage.getItem(STORAGE_KEY); if (!raw) return; var p = JSON.parse(raw); if (p.vals && typeof p.vals === 'object') state.vals = Object.assign(state.vals, p.vals); if (typeof p.note === 'string') state.note = p.note; } catch (_) {} }
  function applyI18n() {
    document.documentElement.lang = state.lang; document.title = t('title');
    document.querySelectorAll('[data-i18n]').forEach(function (el) { var val = t(el.getAttribute('data-i18n')); if (!val) return; if (el.tagName === 'META') el.setAttribute('content', val); else el.textContent = val; });
    var back = document.getElementById('backLink'); if (back) back.href = state.lang === 'en' ? '/portal/tools/wellness-lab.html' : '/portal/tools/wellness-lab.html?lang=' + state.lang;
    document.querySelectorAll('.bridge-card[href], .revenue-sticky-cta[href]').forEach(function (a) { try { var u = new URL(a.getAttribute('href'), window.location.origin); if (state.lang === 'en') u.searchParams.delete('lang'); else u.searchParams.set('lang', state.lang); a.setAttribute('href', u.pathname + u.search + u.hash); } catch (_) {} });
    buildAxes(); if (!document.getElementById('resultCard').hidden) renderResult(false);
  }
  function showToast(msg) { var toast = document.getElementById('statusToast'); if (toast) toast.textContent = msg; }
  function init() {
    state.lang = detectLang(); loadLocal();
    var select = document.getElementById('langSelect');
    if (select) { select.value = state.lang; select.addEventListener('change', function () { state.lang = select.value; var u = new URL(window.location.href); u.searchParams.set('lang', state.lang); window.history.replaceState({}, '', u.toString()); applyI18n(); }); }
    var ni = document.getElementById('noteInput'); if (ni && state.note) ni.value = state.note;
    document.getElementById('runBtn').addEventListener('click', function () { renderResult(true); });
    document.getElementById('resetBtn').addEventListener('click', function () { AXES.forEach(function (a) { state.vals[a.id] = 3; }); state.note = ''; if (ni) ni.value = ''; try { localStorage.removeItem(STORAGE_KEY); } catch (_) {} document.getElementById('resultCard').hidden = true; buildAxes(); });
    document.getElementById('copyBtn').addEventListener('click', function () { var txt = document.getElementById('scriptOut').textContent; if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(function () { showToast(t('copied')); }).catch(function () {}); });
    document.getElementById('shareBtn').addEventListener('click', function () { var shareUrl = "https://dopabrain.com/portal/tools/deep-work-focus-capacity-calculator.html" + (state.lang === 'en' ? '#friend' : '?lang=' + state.lang + '#friend'); if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {}); });
    var storyBtn = document.getElementById('storyCardBtn');
    if (storyBtn) {
      storyBtn.dataset.storyBound = '1';
      storyBtn.addEventListener('click', function () {
        if (!window.DopaBrainStoryCard) return;
        var res = compute(); var lk = locKey();
        window.DopaBrainStoryCard.downloadStoryCard({
          slug: "deep-work-focus-capacity-calculator", filename: "dopabrain-deep-work-focus-capacity-calculator-card.png",
          footerUrl: "dopabrain.com/portal/tools/deep-work-focus-capacity-calculator.html",
          emoji: "🎯", badge: "COGNITIVE BANDWIDTH • DEEP WORK CALCULATOR",
          headline: res.tier[lk + 'T'] || res.tier.enT, subtitle: t('meterLabel') + ': ' + res.pct + '%',
          metrics: [{ label: "Deep Work Purity", pct: res.pct, valueText: res.pct + '%', color: "#14b8a6" }],
          takeawayLabel: t('scriptTitle'), takeaway: res.tier[lk + 'S'] || res.tier.enS,
          accent: "#14b8a6", accent2: "#6366f1"
        });
        showToast(t('savedCard'));
      });
    }
    window.i18n = { getLanguage: function () { return state.lang; }, setLanguage: function (l) { if (SUPPORTED.indexOf(l) !== -1) { state.lang = l; applyI18n(); } }, t: t };
    applyI18n();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
