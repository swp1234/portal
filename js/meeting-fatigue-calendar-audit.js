/* Meeting Fatigue & Maker-Time Survival Calendar Audit */
(function () {
  'use strict';
  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "Meeting Fatigue & Maker-Time Survival Calendar Audit | DopaBrain",
    "skip": "Skip to Tool",
    "back": "← Mental Wellness Lab",
    "langLabel": "Language:",
    "kicker": "MAKER SCHEDULE AUDIT • CALENDAR CAPACITY",
    "heroTitle": "Meeting Fatigue & Maker-Time Survival Calendar Audit",
    "heroLead": "Five 30-minute meetings scattered through a day do not cost 2.5 hours—they shatter every surrounding block. Audit weekly calls & defend uninterrupted maker time locally.",
    "chip1": "Maker Time %",
    "chip2": "Async Decline Script",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • ENTER WEEKLY MEETINGS & SWITCHING FRICTION",
    "step1Title": "How much uninterrupted thinking space actually survives your week?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "numALabel": "Meetings Per Week (Count)",
    "numBLabel": "Avg Meeting Length (Minutes)",
    "inputLabel": "Optional: Name 1 recurring meeting to test async-first next week:",
    "ctaBtn": "Audit Weekly Meeting Tax",
    "resetBtn": "Reset",
    "resultBadge": "STEP 2 • MAKER-TIME SURVIVAL & ASYNC SCRIPT",
    "kpi1Label": "Annual Call Hours",
    "kpi2Label": "Switch Tax / Week",
    "kpi3Label": "Maker Survival %",
    "noteTitle": "Your Private Local Note",
    "meterLabel": "Calendar Fragmentation Load",
    "scriptTitle": "Polite Async-First Decline / Trim Script",
    "stepsTitle": "Your Next 3 Calendar Protection Moves",
    "storyBtn": "Save 1080×1920 Calendar Card (PNG)",
    "copyBtn": "Copy Async Script",
    "shareBtn": "Challenge a Teammate",
    "faqTitle": "Frequently Asked Questions",
    "refTitle": "Psychological Frameworks & References",
    "discTitle": "Editorial Self-Reflection Disclaimer:",
    "discText": "This interactive workspace is an educational self-reflection tool, not clinical diagnosis or medical treatment.",
    "privacy": "Privacy Policy",
    "terms": "Terms",
    "stickyTitle": "Feeling drained from nonstop video calls & pings?",
    "stickySub": "Check occupational burnout & nervous system fatigue",
    "stickyBtn": "Stress Check →",
    "metaDesc": "Calculate annual meeting hours, attention-switching overhead, and true deep-work Maker Time % locally—plus copy a polite async script.",
    "copied": "Async script copied!",
    "shared": "Audit link copied!",
    "savedCard": "Calendar Card saved!"
  },
  "ko": {
    "chip3": "100% 로컬 비공개",
    "skip": "도구 본문으로 이동",
    "back": "← 멘탈 웰니스 랩",
    "langLabel": "언어:",
    "resetBtn": "초기화",
    "copyBtn": "비동기 전환 멘트 복사",
    "shareBtn": "동료와 공유",
    "copied": "결과 문장을 복사했습니다!",
    "shared": "공유 링크를 복사했습니다!",
    "savedCard": "1080×1920 카드를 저장했습니다!",
    "faqTitle": "자주 묻는 질문",
    "refTitle": "심리학적 프레임워크 및 참고문헌",
    "discTitle": "편집 및 자기성찰 안내:",
    "discText": "본 인터랙티브 도구는 교육용 자기성찰 도구이며 임상 진단이나 의학적 치료가 아닙니다.",
    "privacy": "개인정보처리방침",
    "terms": "이용약관",
    "step1Sub": "모든 입력값은 내 브라우저 안에만 저장되며 외부 서버로 절대 전송되지 않습니다.",
    "noteTitle": "내 비공개 메모",
    "title": "회의 피로도 & 순수 메이커 타임 생존율 캘린더 진단 | DopaBrain",
    "heroTitle": "회의 피로도 & 내 진짜 실무(Maker Time) 생존율 계산기",
    "numALabel": "주간 평균 회의 개수",
    "numBLabel": "회의 1회 평균 길이 (분)",
    "ctaBtn": "연간 회의 시간·실무 생존율 계산",
    "kpi1Label": "연간 회의 총시간",
    "kpi2Label": "전환 손실 시간/주",
    "kpi3Label": "메이커 타임 생존율",
    "meterLabel": "캘린더 파편화 부하도",
    "storyBtn": "1080×1920 캘린더 카드 (PNG)",
    "metaDesc": "연간 회의 시간, 맥락 전환 손실, 진짜 실무(Maker Time) 생존율(%)을 로컬에서 계산하고 정중한 비동기 전환 멘트를 복사하세요.",
    "kicker": "메이커 스케줄 감사 • 캘린더 여백 진단",
    "heroLead": "하루에 30분 회의가 5개 흩어져 있으면 2.5시간만 사라지는 것이 아니라 앞뒤 몰입 블록이 전부 부서집니다. 주간 회의 세금을 정량화해 보세요.",
    "chip1": "메이커 타임 생존 %",
    "chip2": "정중한 비동기 거절 문구",
    "step1Badge": "1단계 • 주간 회의 수, 평균 길이, 전환 마찰 입력",
    "step1Title": "내 일주일 중 끊김 없이 깊게 생각할 수 있는 시간은 얼마나 살아남을까요?",
    "inputLabel": "선택: 다음 주 비동기 문서 전환을 제안해볼 반복 회의 1개:",
    "resultBadge": "2단계 • 메이커 타임 생존율 & 비동기 전환 스크립트",
    "scriptTitle": "정중한 비동기 전환·회의 축소 제안 멘트",
    "stepsTitle": "캘린더를 보호하는 다음 3가지 조치",
    "stickyTitle": "끝없는 화상 회의와 메신저 알림에 지쳐 있나요?",
    "stickySub": "직무 소진 및 자율신경 피로도 무료 점검",
    "stickyBtn": "스트레스 체크 →"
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
    "title": "会議疲れ・メーカータイム生存率カレンダー診断 | DopaBrain",
    "heroTitle": "定例会議疲れ＆集中作業時間（Maker Time）診断機",
    "numALabel": "週間会議回数",
    "numBLabel": "平均時間（分）",
    "ctaBtn": "年間会議時間を算出",
    "kpi1Label": "年間会議時間",
    "kpi2Label": "週の切替ロス",
    "kpi3Label": "集中時間残存率",
    "meterLabel": "カレンダー分断負荷",
    "metaDesc": "年間会議時間・切り替えロス・実質ディープワーク可能率(%)をローカル計算し、角を立てずに会議を非同期化する定型文を作成。",
    "kicker": "メーカースケジュール診断 • カレンダー余白",
    "heroLead": "1日の中に30分会議が5つ点在すると、失うのは2.5時間ではなく前後すべての集中時間です。会議コストを可視化し定型文で守りましょう。",
    "chip1": "メーカー時間生存率 %",
    "chip2": "丁寧な非同期断り文",
    "step1Badge": "STEP 1 • 週の会議数とコンテキスト切り替え負荷を入力",
    "step1Title": "あなたの1週間には切れ目のない思考時間がどれだけ残っていますか？",
    "inputLabel": "任意：来週まず非同期テストしたい定例会議名 1つ：",
    "resultBadge": "STEP 2 • 深い思考の生存率 & 非同期提案スクリプト",
    "scriptTitle": "丁寧な非同期化・短縮提案テンプレート",
    "stepsTitle": "カレンダーを守る次の一手 3選",
    "storyBtn": "1080×1920 会議診断カード保存 (PNG)",
    "stickyTitle": "オンライン会議と通知の連続でぐったり消耗していますか？",
    "stickySub": "燃え尽き度と自律神経の疲労を無料で確認",
    "stickyBtn": "ストレス診断 →"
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
    "title": "会议疲劳与深度创作时间存活率日历审计 | DopaBrain",
    "heroTitle": "每周会议税 & 专注创作时间（Maker Time）审计器",
    "numALabel": "每周会议次数",
    "numBLabel": "平均单次时长（分钟）",
    "ctaBtn": "计算年度会议损耗",
    "kpi1Label": "年均开会工时",
    "kpi2Label": "每周切换损耗",
    "kpi3Label": "Maker 时间存活率",
    "meterLabel": "日程碎片化负载",
    "metaDesc": "本地计算全年开会耗时、上下文切换损耗与真正属于「创造者时段」的保留比例，并一键复制高情商异步改期话术。",
    "kicker": "创造者日程审计 • 日历带宽计算器",
    "heroLead": "一天里穿插5个半小时的短会，吞噬的不止是2.5小时，而是把前后整块思考切碎。测算会议税并复制礼貌异步话术。",
    "chip1": "创造者保留率 %",
    "chip2": "高情商异步话术",
    "step1Badge": "STEP 1 • 输入每周会议数量、平均时长与切换摩擦",
    "step1Title": "每周真正不被打断的深度思考空间还剩多少？",
    "inputLabel": "选填：下周最想试着改为异步沟通的 1 个周期会议：",
    "resultBadge": "STEP 2 • 创造者时段保留率 & 礼貌精简话术",
    "scriptTitle": "礼貌改为异步文档/缩短会议的模板话术",
    "stepsTitle": "保护日历空白块的 3 个即刻动作",
    "storyBtn": "保存 1080×1920 日历卡片 (PNG)",
    "stickyTitle": "连续视频会议和群消息让你精力耗尽了吗？",
    "stickySub": "免费检测职业倦怠与神经系统负荷",
    "stickyBtn": "压力测试 →"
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
    "title": "Auditoría de Fatiga por Reuniones y Tiempo Profundo | DopaBrain",
    "heroTitle": "Calculadora de Carga de Reuniones y Tiempo Creador",
    "numALabel": "Reuniones / semana",
    "numBLabel": "Duración media (min)",
    "ctaBtn": "Calcular Carga Semanal",
    "kpi1Label": "Horas anuales",
    "kpi2Label": "Fricción semanal",
    "kpi3Label": "Tiempo Maker %",
    "meterLabel": "Fragmentación",
    "metaDesc": "Calcula horas anuales en reuniones, coste de cambio de contexto y % real de tiempo creativo en local + plantilla asíncrona educada.",
    "kicker": "AGENDA DE CREADOR • AUDITORÍA DE CALENDARIO",
    "heroLead": "Cinco reuniones de 30 minutos salteadas no cuestan 2,5 horas: rompen todo tu día. Calcula tu % de Maker Time y usa una plantilla asíncrona.",
    "chip1": "% Tiempo Creador",
    "chip2": "Guion Asíncrono Amable",
    "step1Badge": "PASO 1 • INDICA REUNIONES SEMANALES Y FRICCIÓN DE CAMBIO",
    "step1Title": "¿Cuánto espacio mental continuo sobrevive en tu semana?",
    "inputLabel": "Opcional: 1 reunión recurrente para proponer en asíncrono:",
    "resultBadge": "PASO 2 • SUPERVIVENCIA MAKER-TIME Y GUIÓN ASÍNCRONO",
    "scriptTitle": "Plantilla amable para pasar a formato asíncrono",
    "stepsTitle": "3 pasos para blindar tu calendario",
    "storyBtn": "Guardar Tarjeta Agenda 1080×1920 (PNG)",
    "stickyTitle": "¿Agotado por videollamadas seguidas y mensajes constantes?",
    "stickySub": "Evalúa desgaste laboral y carga nerviosa gratuitamente",
    "stickyBtn": "Test Estrés →"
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
    "title": "Auditoria de Fadiga de Reuniões e Tempo Criador | DopaBrain",
    "heroTitle": "Auditoria de Fadiga de Reuniões & Sobrevivência de Foco",
    "numALabel": "Reuniões / Semana",
    "numBLabel": "Duração Média (min)",
    "ctaBtn": "Auditar Custo de Reuniões",
    "kpi1Label": "Horas Anuais",
    "kpi2Label": "Custo Troca / Sem",
    "kpi3Label": "% Foco Vivo",
    "meterLabel": "Fragmentação da Agenda",
    "metaDesc": "Calcule horas anuais em reuniões, custo de troca de contexto e % real de tempo criativo + roteiro assíncrono educado.",
    "kicker": "ROTINA CRIADORA • AUDITORIA DE CALENDÁRIO",
    "heroLead": "Cinco reuniões de 30 min espalhadas no dia destroem seus blocos inteiros. Meça seu % real de tempo criativo localmente agora.",
    "chip1": "% Tempo Criativo",
    "chip2": "Roteiro Assíncrono",
    "step1Badge": "PASSO 1 • INFORME REUNIÕES SEMANAIS E ATRITO DE TROCA",
    "step1Title": "Quanto espaço contínuo de foco sobra na sua semana?",
    "inputLabel": "Opcional: 1 reunião recorrente para propor assíncrona:",
    "resultBadge": "PASSO 2 • % DE TEMPO CRIATIVO & SCRIPT ASSÍNCRONO",
    "scriptTitle": "Roteiro educado para reduzir ou tornar assíncrona",
    "stepsTitle": "Próximos 3 ajustes na sua agenda",
    "storyBtn": "Salvar Card Agenda 1080×1920 (PNG)",
    "stickyTitle": "Exausto após chamadas de vídeo seguidas e mensagens?",
    "stickySub": "Cheque seu desgaste ocupacional e fadiga nervosa grátis",
    "stickyBtn": "Teste Estresse →"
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
    "title": "Meeting-Fatigue & Maker-Time Kalender-Audit | DopaBrain",
    "heroTitle": "Wie viel echte Denkzeit überlebt deine Meetings?",
    "numALabel": "Meetings pro Woche",
    "numBLabel": "Durchschnittsdauer (Min.)",
    "ctaBtn": "Kalender-Steuer berechnen",
    "kpi1Label": "Meeting-Std./Jahr",
    "kpi2Label": "Wechsel-Verlust/Woche",
    "kpi3Label": "Maker-Zeit %",
    "meterLabel": "Kalender-Zersplitterung",
    "storyBtn": "1080×1920 Karte speichern",
    "metaDesc": "Berechne Meeting-Stunden pro Jahr, Wechselkosten & deine echte Maker-Time-% lokal – inklusive höflicher Async-Absagevorlage.",
    "kicker": "MAKER-ZEITPLAN • KALENDER-KAPAZITÄT",
    "heroLead": "Fünf 30-Minuten-Termine über den Tag zerstückeln jede Denkphase. Miss deine echte Maker-Time lokal und kopiere höfliche Async-Alternativen.",
    "chip1": "Maker-Time %",
    "chip2": "Höfliches Async-Skript",
    "step1Badge": "SCHRITT 1 • WOCHEN-MEETINGS & WECHSEL-REIBUNG ANGEBEN",
    "step1Title": "Wie viel zusammenhängende Denkzeit überlebt deine Arbeitswoche?",
    "inputLabel": "Optional: 1 Serientermin, den du nächste Woche asynchron testest:",
    "resultBadge": "SCHRITT 2 • MAKER-TIME-BILANZ & ASYNC-VORLAGE",
    "scriptTitle": "Höfliche Async- statt Call-Vorlage",
    "stepsTitle": "Deine nächsten 3 Schritte für Kalenderschutz",
    "stickyTitle": "Erschöpft von endlosen Video-Calls und Dauer-Pings?",
    "stickySub": "Arbeitsbelastung & Stressniveau kostenlos prüfen",
    "stickyBtn": "Stresstest →"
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
    "title": "Audit Fatigue des Réunions & Temps Maker | DopaBrain",
    "heroTitle": "Combien d’Heures Survit Votre Vrai Travail Face aux Réunions ?",
    "numALabel": "Réunions par semaine",
    "numBLabel": "Durée moyenne (min)",
    "ctaBtn": "Calculer Coût Réunions",
    "kpi1Label": "Heures / an",
    "kpi2Label": "Coût de bascule",
    "kpi3Label": "Temps Maker %",
    "meterLabel": "Fragmentation Agenda",
    "storyBtn": "Enregistrer la carte PNG",
    "metaDesc": "Calculez vos heures annuelles en réunion, la taxe de changement de contexte et votre % réel de Temps Créateur + script asynchrone poli.",
    "kicker": "EMPLOI DU TEMPS • AUDIT FATIGUE RÉUNIONS",
    "heroLead": "Cinq réunions de 30 min dispersées ne coûtent pas 2h30 : elles brisent toute la journée. Mesurez votre Temps Créateur en local.",
    "chip1": "% Temps Créateur",
    "chip2": "Script Async Poli",
    "step1Badge": "ÉTAPE 1 • RÉUNIONS PAR SEMAINE & COÛT DE CONTEXTE",
    "step1Title": "Combien d’espace mental continu survit à votre semaine ?",
    "inputLabel": "Optionnel : 1 réunion récurrente à tester en asynchrone :",
    "resultBadge": "ÉTAPE 2 • SURVIE DE FOCUS & MESSAGE ASYNCHRONE POLI",
    "scriptTitle": "Modèle courtois pour passer en asynchrone",
    "stepsTitle": "Vos 3 prochains leviers de protection d’agenda",
    "stickyTitle": "Épuisé par les appels vidéo et notifications en chaîne ?",
    "stickySub": "Évaluez votre fatigue nerveuse et professionnelle gratuitement",
    "stickyBtn": "Test Stress →"
  }
};
  var AXES = [
  {
    "id": "gaps",
    "en": "Scattered 30-60 min calendar gaps too short for real work (1-5)",
    "ko": "회의 사이에 30~60분씩 어중간하게 찢어져 있는 빈틈 (1-5)",
    "ja": "会議の間の細切れ時間が多い",
    "zh": "会议穿插导致整块时间被切成碎片",
    "es": "Huecos cortos entre llamadas",
    "pt": "Intervalos curtos inúteis",
    "de": "Zerstückelte 30-Min-Lücken zwischen Calls",
    "fr": "Trous de 30 min inexploitables entre appels"
  },
  {
    "id": "cam",
    "en": "On-camera performative exhaustion or passive \"FYI\" calls (1-5)",
    "ko": "발언할 일도 없는 단순 공유 회의·카메라 피로 (1-5)",
    "ja": "聞くだけの会議やカメラ疲れ",
    "zh": "只听不发言的旁听会与镜头疲劳",
    "es": "Fatiga de cámara / llamadas FYI",
    "pt": "Cansaço de câmera / calls sem pauta",
    "de": "Kamera-Müdigkeit / reine Info-Calls",
    "fr": "Fatigue caméra / appels purement FYI"
  },
  {
    "id": "agenda",
    "en": "Meetings starting without pre-read docs or crisp decision owner (1-5)",
    "ko": "사전 문서·안건 없이 일단 모여서 이야기부터 하는 회의 (1-5)",
    "ja": "アジェンダ・事前資料なしの会議",
    "zh": "没有议程与预读文档的无头绪会议",
    "es": "Reuniones sin agenda previa",
    "pt": "Reuniões sem pauta definida",
    "de": "Meetings ohne Agenda oder Protokoll",
    "fr": "Réunions sans ordre du jour écrit"
  }
];
  var TIERS = {
  "low": {
    "enT": "Healthy Maker Calendar — Guard Your Blocks",
    "enD": "Majority of your week remains intact. Cluster remaining meetings onto 2 afternoon windows.",
    "enS": "\"Blocking Tuesday/Thursday afternoons for calls; async updates rest of week.\"",
    "enL": [
      "Group calls back-to-back in afternoon slots.",
      "End meetings cleanly 5 minutes early (25/50m).",
      "Protect mornings for flagship cognitive craft."
    ],
    "koT": "양호한 메이커 캘린더 — 오전 집중 블록 사수",
    "koD": "일정 파편화가 낮습니다. 남아 있는 회의만 오후 특정 요일로 몰아두면 완벽합니다.",
    "koS": "“오전은 딥워크 블록, 화/목 오후에만 미팅 집중 배치.”",
    "koL": [
      "회의는 오후 2~5시 한 블록에 연속 배치",
      "50분/25분 미팅 규칙으로 휴식 확보",
      "단순 진행 공유는 텍스트 요약 대체"
    ],
    "deT": "Starker Maker-Kalender",
    "deD": "Viel geschützte Fokuszeit erhalten.",
    "deS": "„Calls auf Di/Do-Nachmittag bündeln, Vormittag blocken.“",
    "deL": [
      "Meetings auf 25/50 Min. kürzen."
    ],
    "frT": "Bon Équilibre Agenda",
    "frD": "Vos plages de création restent préservées.",
    "frS": "« Regrouper les appels l’après-midi et protéger les matins. »",
    "frL": [
      "Passer aux créneaux 25/50 min."
    ],
    "jaT": "健全なカレンダーバランス",
    "jaD": "深い集中時間が保たれています。",
    "jaS": "「午後に会議を集約し午前を死守。」",
    "jaL": [
      "25分・50分ルールを徹底。"
    ],
    "zhT": "健康创作日程",
    "zhD": "大部分整块专注时间得以保留。",
    "zhS": "“会议集中到下午，上午设为免打扰创作期。”",
    "zhL": [
      "推广 25/50 分钟短会制。"
    ],
    "esT": "Calendario Saludable",
    "esD": "Buen margen de foco profundo.",
    "esS": "\"Agrupa llamadas por la tarde.\"",
    "esL": [
      "Bloquea mañanas sin llamadas."
    ],
    "ptT": "Agenda Saudável",
    "ptD": "Bom tempo protegido.",
    "ptS": "\"Concentre reuniões à tarde.\"",
    "ptL": [
      "Padronize chamadas de 25 min."
    ]
  },
  "mid": {
    "enT": "Fragmented Hybrid Drain — Defragment 2 Calls",
    "enD": "Individual meetings look innocent, yet switch residue eats 25%+ of your energy.",
    "enS": "\"To keep Q1 delivery fast, I’ll post async bullets in Slack by 10 AM and join only if blockers need live talk.\"",
    "enL": [
      "Batch 2 isolated morning calls into one afternoon block.",
      "Convert status updates into 3-bullet written pre-reads.",
      "Decline meetings missing clear agenda calmly."
    ],
    "koT": "중간 파편화 — 흩어진 회의 2개만 합쳐도 하루가 살아납니다",
    "koD": "회의 수보다 시간대 배치가 실무 몰입을 깨고 있습니다. 오전 회의 2개만 비동기로 전환하세요.",
    "koS": "“이번 스프린트 속도 유지를 위해 진행 현황은 오전 10시에 스레드 3줄로 먼저 올리고, 의사결정 안건 있을 때만 실시간 참여하겠습니다.”",
    "koL": [
      "오전에 낀 단발성 회의 2개를 오후로 이동 요청",
      "진행 보고성 회의는 3줄 텍스트 요약 제안",
      "캘린더에 주 2회 “Focus Hold” 공개 등록"
    ],
    "deT": "Mittlere Kalender-Fragmentierung",
    "deD": "Kontextwechsel fressen heimlich Fokuszeit.",
    "deS": "„Für schnellere Umsetzung sende ich das Status-Update vorab schriftlich im Kanal.“",
    "deL": [
      "Vormittagstermine in Nachmittagsblock legen."
    ],
    "frT": "Agenda Fragmenté",
    "frD": "Les appels isolés cassent vos matinées.",
    "frS": "« Je poste mes 3 points d’avancement à 10h et reste dispo si besoin réel d’arbitrage. »",
    "frL": [
      "Convertissez 1 point statut en écrit asynchrone."
    ],
    "jaT": "中程度の会議分断ロス",
    "jaD": "細切れ会議が集中力を削っています。",
    "jaS": "「進捗共有は朝10時にチャット3行で先出しし、論点がある場合のみ参加します。」",
    "jaL": [
      "午前中の定例を午後または非同期へ移行。"
    ],
    "zhT": "中度日程碎片化",
    "zhD": "零散短会正在悄悄吞噬核心产出。",
    "zhS": "“为保证交付节奏，状态汇报改为上午10点群内三条同步，有阻塞项再开短会。”",
    "zhL": [
      "将上午孤立短会合并到下午。"
    ],
    "esT": "Agenda Fragmentada",
    "esD": "Agrupa llamadas sueltas.",
    "esS": "\"Paso actualización asíncrona a las 10 AM.\"",
    "esL": [
      "Convierte 2 status a texto."
    ],
    "ptT": "Agenda Fragmentada",
    "ptD": "Reuniões picadas drenam foco.",
    "ptS": "\"Envio status assíncrono às 10h.\"",
    "ptL": [
      "Agrupe chamadas soltas à tarde."
    ]
  },
  "high": {
    "enT": "Severe Meeting Overload — Nightly Maker Work Trap",
    "enD": "Your daytime calendar is owned by other people’s urgency, pushing real craft into late nights.",
    "enS": "\"My calendar is over 65% meetings this week; could we handle [Meeting] via a 3-bullet doc so core deliverables ship on time?\"",
    "enL": [
      "Propose 1 \"No-Meeting Morning\" trial window this week.",
      "Move 2 low-decision syncs to biweekly or async Loom/text.",
      "Audit workload boundaries using our Burnout 14d Roadmap."
    ],
    "koT": "심각한 회의 과부하 — “낮엔 회의, 밤엔 야근” 위험 구간",
    "koD": "하루 60% 이상이 타인의 회의 일정에 잠식되어 진짜 내 업무를 퇴근 후에 하게 되는 구조입니다.",
    "koS": "“이번 주 캘린더의 65% 이상이 회의라 핵심 과업 마감이 빠듯합니다. [회의명]은 3줄 비동기 문서로 갈음해도 괜찮을까요?”",
    "koL": [
      "팀 내 “노미팅 오전(주 2회)” 시범 운영 제안",
      "결정 권한 없는 단순 참석 회의 2개 격주·문서 전환",
      "번아웃 14일 회복 로드맵으로 업무 경계 즉시 재조정"
    ],
    "deT": "Rot — Chronische Meeting-Überlast",
    "deD": "Der Tag gehört Calls, echte Arbeit wandert in den Feierabend.",
    "deS": "„Mein Kalender liegt bei >65% Calls; können wir diesen Status rein schriftlich klären?“",
    "deL": [
      "Einen „Fokus-Vormittag ohne Meetings“ diese Woche blocken."
    ],
    "frT": "Surcharge Critique — Travail Repoussé le Soir",
    "frD": "Les réunions saturent la journée et créent des heures supplémentaires.",
    "frS": "« Mon agenda dépasse 65% d’appels ; réglons ce point en asynchrone pour livrer à temps. »",
    "frL": [
      "Instaurez 2 matinées sans réunion cette semaine."
    ],
    "jaT": "重度の会議過多 — 夜残業トラップ",
    "jaD": "日中の会議過多で実務が夜に押し出されています。",
    "jaS": "「今週は会議比率が高いため、定例1件を非同期ドキュメント共有に切り替え提案します。」",
    "jaL": [
      "ノーミーティング午前枠を今週2日確保。"
    ],
    "zhT": "重度会议过载 — 谨防深夜补班",
    "zhD": "白天被他人日程占满，被迫加班做核心工作。",
    "zhS": "“本周会议占比超 65%，建议将本次同步改为 3 条文档确认以按期交付。”",
    "zhL": [
      "申请每周两个“无会专注上午”。"
    ],
    "esT": "Sobrecarga Severa",
    "esD": "Protege mañanas ya.",
    "esS": "\"Pasemos esta reunión a documento escrito hoy.\"",
    "esL": [
      "Bloquea 2 mañanas sin calls."
    ],
    "ptT": "Sobrecarga Crítica",
    "ptD": "Excesso de calls empurra entrega para a noite.",
    "ptS": "\"Vamos resolver esta pauta em 3 linhas por texto?\"",
    "ptL": [
      "Negocie 2 manhãs sem reunião."
    ]
  }
};
  var STORAGE_KEY = "dopabrain_meeting_audit_v1";
  var state = { lang: 'en', a: 14, b: 35, vals: {}, note: '' };
  AXES.forEach(function (ax) { state.vals[ax.id] = 3; });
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
    
      var weeklyCallH = (state.a * state.b) / 60;
      var switchH = state.a * 0.28;
      var annualH = Math.round(weeklyCallH * 48);
      var sum = 0; AXES.forEach(function (x) { sum += Number(state.vals[x.id]) || 3; });
      var effectiveUsed = Math.min(40, weeklyCallH + switchH * (sum / 9));
      var makerPct = Math.max(5, Math.min(95, Math.round(((40 - effectiveUsed) / 40) * 100)));
      var drainPct = 100 - makerPct;
      var band = drainPct < 40 ? 'low' : drainPct < 70 ? 'mid' : 'high';
      return { k1: annualH + ' h/yr', k2: '+' + switchH.toFixed(1) + ' h', k3: makerPct + '%', pct: drainPct, band: band, tier: TIERS[band] };
    
  }
  function renderResult(emit) {
    var ea = document.getElementById('numA'), eb = document.getElementById('numB'), inp = document.getElementById('noteInput');
    if (ea) state.a = Math.max(0.1, Number(ea.value) || 14);
    if (eb) state.b = Math.max(0.1, Number(eb.value) || 35);
    state.note = inp ? inp.value.trim() : '';
    var res = compute(); var lk = locKey();
    document.getElementById('verdictTitle').textContent = res.tier[lk + 'T'] || res.tier.enT;
    document.getElementById('verdictDesc').textContent = res.tier[lk + 'D'] || res.tier.enD;
    document.getElementById('kpi1Out').textContent = res.k1;
    document.getElementById('kpi2Out').textContent = res.k2;
    document.getElementById('kpi3Out').textContent = res.k3;
    document.getElementById('pctOut').textContent = res.pct + '%';
    document.getElementById('pctBar').style.width = res.pct + '%';
    document.getElementById('scriptOut').textContent = res.tier[lk + 'S'] || res.tier.enS;
    var nb = document.getElementById('noteBox'), no = document.getElementById('noteOut');
    if (state.note) { no.textContent = state.note; nb.hidden = false; } else { no.textContent = ''; nb.hidden = true; }
    var ul = document.getElementById('actionList'); ul.textContent = '';
    (res.tier[lk + 'L'] || res.tier.enL).forEach(function (item) { var li = document.createElement('li'); li.textContent = item; ul.appendChild(li); });
    document.getElementById('resultCard').hidden = false; saveLocal();
    if (emit && typeof window.gtag === 'function') window.gtag('event', "meeting_audit_complete", { tool_slug: "meeting-fatigue-calendar-audit", result_band: res.band, locale: state.lang });
  }
  function saveLocal() { try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (_) {} }
  function loadLocal() { try { var raw = localStorage.getItem(STORAGE_KEY); if (!raw) return; var p = JSON.parse(raw); if (p && typeof p === 'object') { if (p.vals) state.vals = Object.assign(state.vals, p.vals); if (Number(p.a) > 0) state.a = Number(p.a); if (Number(p.b) > 0) state.b = Number(p.b); if (typeof p.note === 'string') state.note = p.note; } } catch (_) {} }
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
    var ea = document.getElementById('numA'), eb = document.getElementById('numB'), ni = document.getElementById('noteInput');
    if (ea) ea.value = String(state.a); if (eb) eb.value = String(state.b); if (ni && state.note) ni.value = state.note;
    document.getElementById('runBtn').addEventListener('click', function () { renderResult(true); });
    document.getElementById('resetBtn').addEventListener('click', function () { AXES.forEach(function (ax) { state.vals[ax.id] = 3; }); state.a = 14; state.b = 35; state.note = ''; if (ea) ea.value = String(state.a); if (eb) eb.value = String(state.b); if (ni) ni.value = ''; try { localStorage.removeItem(STORAGE_KEY); } catch (_) {} document.getElementById('resultCard').hidden = true; buildAxes(); });
    document.getElementById('copyBtn').addEventListener('click', function () { var txt = document.getElementById('scriptOut').textContent; if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(function () { showToast(t('copied')); }).catch(function () {}); });
    document.getElementById('shareBtn').addEventListener('click', function () { var shareUrl = "https://dopabrain.com/portal/tools/meeting-fatigue-calendar-audit.html" + (state.lang === 'en' ? '#friend' : '?lang=' + state.lang + '#friend'); if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {}); });
    var storyBtn = document.getElementById('storyCardBtn');
    if (storyBtn) {
      storyBtn.dataset.storyBound = '1';
      storyBtn.addEventListener('click', function () {
        if (!window.DopaBrainStoryCard) return;
        var res = compute(); var lk = locKey();
        window.DopaBrainStoryCard.downloadStoryCard({
          slug: "meeting-fatigue-calendar-audit", filename: "dopabrain-meeting-fatigue-calendar-audit-card.png",
          footerUrl: "dopabrain.com/portal/tools/meeting-fatigue-calendar-audit.html",
          emoji: "📅", badge: "MAKER SCHEDULE AUDIT • CALENDAR CAPACITY",
          headline: res.tier[lk + 'T'] || res.tier.enT, subtitle: t('kpi1Label') + ': ' + res.k1 + ' · ' + res.k2,
          metrics: [{ label: "Calendar Drain Risk", pct: res.pct, valueText: res.pct + '%', color: "#38bdf8" }],
          takeawayLabel: t('scriptTitle'), takeaway: res.tier[lk + 'S'] || res.tier.enS,
          accent: "#38bdf8", accent2: "#6366f1"
        });
        showToast(t('savedCard'));
      });
    }
    window.i18n = { getLanguage: function () { return state.lang; }, setLanguage: function (l) { if (SUPPORTED.indexOf(l) !== -1) { state.lang = l; applyI18n(); } }, t: t };
    applyI18n();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
