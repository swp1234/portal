/* Workplace Burnout Stage & 14-Day Recovery Roadmap */
(function () {
  'use strict';
  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "Workplace Burnout Stage & 14-Day Recovery Roadmap | DopaBrain",
    "skip": "Skip to Tool",
    "back": "← Mental Wellness Lab",
    "langLabel": "Language:",
    "kicker": "OCCUPATIONAL WELLNESS • BURNOUT RECOVERY ROADMAP",
    "heroTitle": "Workplace Burnout Stage & 14-Day Recovery Roadmap",
    "heroLead": "Burnout is rarely cured by a 1-day nap when work boundary leaks keep draining Tuesday through Friday. Audit 5 strain signals locally and get a calm 14-day recovery step plan.",
    "chip1": "5 Exhaustion Signals",
    "chip2": "14-Day Roadmap",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • CHECK THIS MONTH’S WORK STRAIN (1 = SUSTAINABLE, 5 = EXHAUSTED)",
    "step1Title": "How intense have these 5 burnout signals felt over the past 2 weeks?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: 1 low-value work task you can pause, delegate, or simplify this week (100% local):",
    "ctaBtn": "Generate My 14-Day Recovery Roadmap",
    "resetBtn": "Reset",
    "resultBadge": "STEP 2 • YOUR STRAIN STAGE & NON-DEFENSIVE WORK BOUNDARY SCRIPT",
    "noteTitle": "Your Private Local Note",
    "meterLabel": "Sustainable Work Energy Reserve",
    "scriptTitle": "Calm Manager / Team Boundary Script (Copy & Adapt)",
    "stepsTitle": "3 Moves Across Days 1–14 To Reclaim Energy",
    "storyBtn": "Save 1080×1920 Recovery Card (PNG)",
    "copyBtn": "Copy Work Script",
    "shareBtn": "Share With a Friend",
    "faqTitle": "Frequently Asked Questions",
    "refTitle": "Psychological Frameworks & References",
    "discTitle": "Editorial Self-Reflection Disclaimer:",
    "discText": "This interactive workspace is an educational self-reflection tool, not clinical diagnosis or medical treatment.",
    "privacy": "Privacy Policy",
    "terms": "Terms",
    "stickyTitle": "Want to measure full-body stress load alongside job strain?",
    "stickySub": "Try the free 15-question Stress Check Test",
    "stickyBtn": "Stress Check →",
    "metaDesc": "Check exhaustion, cynicism, boundary erosion, sleep spillover, and dread locally—get a gentle 14-day recovery roadmap & calm manager script.",
    "copied": "Work boundary script copied!",
    "shared": "Challenge link copied!",
    "savedCard": "Burnout Recovery Card saved!"
  },
  "ko": {
    "chip3": "100% 로컬 비공개",
    "skip": "도구 본문으로 이동",
    "back": "← 멘탈 웰니스 랩",
    "langLabel": "언어:",
    "resetBtn": "초기화",
    "copyBtn": "업무 멘트 복사",
    "shareBtn": "친구와 공유",
    "copied": "업무 조율 문장을 복사했습니다!",
    "shared": "공유 링크를 복사했습니다!",
    "savedCard": "번아웃 회복 카드를 저장했습니다!",
    "faqTitle": "자주 묻는 질문",
    "refTitle": "심리학적 프레임워크 및 참고문헌",
    "discTitle": "편집 및 자기성찰 안내:",
    "discText": "본 인터랙티브 도구는 교육용 자기성찰 도구이며 임상 진단이나 의학적 치료가 아닙니다.",
    "privacy": "개인정보처리방침",
    "terms": "이용약관",
    "step1Sub": "모든 입력값은 내 브라우저 안에만 저장되며 외부 서버로 절대 전송되지 않습니다.",
    "noteTitle": "내 비공개 메모",
    "storyBtn": "1080×1920 번아웃 회복 카드 (PNG)",
    "title": "직장 번아웃 단계 자가진단 & 14일 회복 로드맵 | DopaBrain",
    "metaDesc": "단순 주말 휴식으로 안 풀리는 직장인 번아웃! 정서적 고갈, 냉소, 퇴근 후 알림 침범 5가지를 점검하고 14일 회복 로드맵을 받으세요.",
    "kicker": "직무 심리 관리 • 번아웃 14일 회복 로드맵",
    "heroTitle": "직장 번아웃 단계 점검 & 14일 회복 로드맵",
    "heroLead": "퇴근 후 업무 경계가 무너져 있다면 주말 낮잠만으론 번아웃이 풀리지 않습니다. 5가지 소진 신호를 점검하고 팀·상사 조율 문장을 받아보세요.",
    "step1Title": "최근 2주간 아래 5가지 직장 소진 신호는 얼마나 심했나요?",
    "ctaBtn": "내 번아웃 단계 & 14일 회복 플랜 보기",
    "meterLabel": "지속가능 업무 에너지 잔량",
    "scriptTitle": "갈등 없이 업무 우선순위를 조율하는 1문장 스크립트",
    "stepsTitle": "향후 14일간 에너지를 되찾는 3단계 회복 이동",
    "stickyTitle": "일상 전반의 긴장도까지 함께 확인해 볼까요?",
    "stickySub": "3분 무료 스트레스 테스트 바로 진행하기",
    "stickyBtn": "스트레스 테스트 →",
    "chip1": "5가지 소진 신호",
    "chip2": "14일 회복 로드맵",
    "step1Badge": "1단계 • 이달의 직무 피로 신호 체크 (1 = 감당 가능, 5 = 한계 수준)",
    "inputLabel": "선택: 이번 주 멈추거나 위임·단순화할 수 있는 저가치 업무 1가지 (로컬):",
    "resultBadge": "2단계 • 현재 소진 단계 & 차분한 업무 경계 스크립트"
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
    "title": "職場バーンアウト段階＆14日間リカバリー設計 | DopaBrain",
    "heroTitle": "職場バーンアウト＆14日間回復ロードマップ",
    "ctaBtn": "14日間回復ロードマップを作る",
    "meterLabel": "持続可能な仕事エネルギー残量",
    "storyBtn": "1080×1920 カード保存 (PNG)",
    "metaDesc": "消耗・冷笑感・境界崩壊・睡眠への持ち越し・出勤前憂鬱の5サインをローカル評価し、穏やかな14日回復プランと上司向け相談スクリプトを作成。",
    "kicker": "仕事メンタルケア • バーンアウト14日回復ロードマップ",
    "heroLead": "業務境界の漏れを放置したままでは、休日の昼寝だけでは燃え尽きは回復しません。5つの負荷サインから14日間の現実的な回復計画を作ります。",
    "chip1": "5つの消耗サイン",
    "chip2": "14日間ロードマップ",
    "step1Badge": "STEP 1 • 今月の業務負荷をチェック（1 = 持続可能, 5 = 限界に近い）",
    "inputLabel": "任意：今週止めたり簡略化できそうな低価値タスク 1つ（ローカル）：",
    "resultBadge": "STEP 2 • バーンアウト段階 & 角を立てない業務調整スクリプト",
    "scriptTitle": "落ち着いた上司・チーム相談テンプレート（コピー＆調整）",
    "stepsTitle": "Day 1〜14 でエネルギーを取り戻す3つのステップ",
    "stickyTitle": "業務負荷とあわせて全身のストレス蓄積も確認しますか？",
    "stickySub": "無料の15問ストレスチェックを受ける",
    "stickyBtn": "ストレス診断 →",
    "step1Title": "過去2週間で、これら5つのバーンアウト兆候はどのくらい強かったですか？"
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
    "title": "职场倦怠阶段评估与 14 天修复路线图 | DopaBrain",
    "heroTitle": "职场倦怠（Burnout）14天恢复计划",
    "ctaBtn": "生成我的 14 天恢复路线图",
    "meterLabel": "可持续工作精力储备",
    "storyBtn": "保存 1080×1920 恢复卡 (PNG)",
    "metaDesc": "本地评估疲惫感、疏离麻木、边界侵蚀、睡眠反刍与上班前焦虑等5大信号，生成温和可执行的14天职场恢复路线图与沟通话术。",
    "kicker": "职业心理健康 • 职场倦怠 14 天恢复路线图",
    "heroLead": "只要工作日每天都在透支边界，靠周末补觉一天很难真正恢复。本地排查5个损耗信号，获得一份不内耗的14天复原路线图。",
    "chip1": "5项倦怠信号",
    "chip2": "14天恢复路线",
    "step1Badge": "STEP 1 • 检查本月工作消耗度（1 = 可持续，5 = 极度透支）",
    "inputLabel": "选填：本周可以暂停、委派或简化的1件低价值事务（仅本地）：",
    "resultBadge": "STEP 2 • 当前负荷阶段 & 非对抗性工作边界话术",
    "scriptTitle": "平和与上级/团队协调工作量的沟通话术（复制微调）",
    "stepsTitle": "未来 1–14 天逐步回血的 3 个关键动作",
    "stickyTitle": "想同步评估全身压力负荷与职场消耗吗？",
    "stickySub": "免费完成 15 题综合压力测试",
    "stickyBtn": "压力测试 →",
    "step1Title": "过去两周里，这 5 个职场倦怠信号的强烈程度如何？"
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
    "title": "Mapa de Burnout Laboral y Recuperación 14 Días | DopaBrain",
    "heroTitle": "Etapa de Burnout y Plan de Recuperación (14 Días)",
    "ctaBtn": "Generar Plan de 14 Días",
    "meterLabel": "Reserva de Energía Sostenible",
    "storyBtn": "Guardar Tarjeta 1080×1920",
    "metaDesc": "Evalúa agotamiento, cinismo, límites rotos y arrastre nocturno en local para obtener una hoja de ruta suave de 14 días y un guion sereno.",
    "kicker": "SALUD LABORAL • RUTA DE RECUPERACIÓN 14 DÍAS",
    "heroLead": "Una siesta no repara el burnout cuando los límites fallan de martes a viernes. Audita 5 señales y traza un plan calmado de 14 días.",
    "chip1": "5 Señales de Desgaste",
    "chip2": "Hoja de Ruta 14 Días",
    "step1Badge": "PASO 1 • MIDE TU CARGA ESTE MES (1 = SOSTENIBLE, 5 = AGOTADO)",
    "inputLabel": "Opcional: 1 tarea de bajo valor para pausar o simplificar (local):",
    "resultBadge": "PASO 2 • TU ETAPA DE DESGASTE Y GUIÓN SERENO DE LÍMITES",
    "scriptTitle": "Guion tranquilo para conversar carga laboral sin confrontar",
    "stepsTitle": "3 movimientos en los días 1–14 para recuperar energía",
    "stickyTitle": "¿Medir también tu carga corporal total junto al estrés laboral?",
    "stickySub": "Haz el Test gratuito de Estrés de 15 preguntas",
    "stickyBtn": "Test Estrés →",
    "step1Title": "¿Qué intensidad tuvieron estas 5 señales las últimas 2 semanas?"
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
    "title": "Guia de Burnout no Trabalho e Recuperação (14 Dias) | DopaBrain",
    "heroTitle": "Estágio de Burnout & Roteiro de 14 Dias",
    "ctaBtn": "Gerar Roteiro de 14 Dias",
    "meterLabel": "Reserva de Energia Sustentável",
    "storyBtn": "Salvar Card 1080×1920",
    "metaDesc": "Cheque exaustão, desgaste de limites e impacto no sono localmente para gerar um plano calmo de 14 dias + roteiro profissional.",
    "kicker": "SAÚDE OCUPACIONAL • ROTEIRO DE RECUPERAÇÃO 14 DIAS",
    "heroLead": "Cochilar um dia não resolve o burnout se os limites vazam a semana toda. Audite 5 sinais localmente e receba um plano calmo de 14 dias.",
    "chip1": "5 Sinais de Exaustão",
    "chip2": "Plano de 14 Dias",
    "step1Badge": "PASSO 1 • AVALIE O DESGASTE DESTE MÊS (1 = SUSTENTÁVEL, 5 = EXAUSTO)",
    "inputLabel": "Opcional: 1 tarefa de baixo valor para pausar ou simplificar (local):",
    "resultBadge": "PASSO 2 • SEU ESTÁGIO & ROTEIRO CALMO DE LIMITES",
    "scriptTitle": "Script tranquilo para alinhar carga com liderança/equipe",
    "stepsTitle": "3 passos nos dias 1–14 para recuperar energia",
    "stickyTitle": "Quer medir sua carga total de estresse junto à exaustão?",
    "stickySub": "Faça o Teste de Estresse gratuito de 15 perguntas",
    "stickyBtn": "Teste Estresse →",
    "step1Title": "Qual foi a intensidade desses 5 sinais nas últimas 2 semanas?"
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
    "title": "Job-Burnout-Check & 14-Tage-Erholungsplan | DopaBrain",
    "heroTitle": "Burnout-Belastung & 14-Tage-Erholungsplan",
    "ctaBtn": "14-Tage-Erholungsplan erstellen",
    "meterLabel": "Nachhaltige Arbeits-Reserve",
    "storyBtn": "1080×1920 Karte speichern",
    "metaDesc": "Prüfe Erschöpfung, Zynismus, Grenzverlust und Schlaf-Überhang lokal – mit sanftem 14-Tage-Erholungsplan und ruhigem Team-Skript.",
    "kicker": "ARBEITSPSYCHOLOGIE • 14-TAGE-BURNOUT-ERHOLUNG",
    "heroLead": "Ein freier Tag heilt keinen Burnout, solange Arbeitsgrenzen täglich erodieren. Miss 5 Signale lokal und erhalte einen klaren 14-Tage-Plan.",
    "chip1": "5 Erschöpfungssignale",
    "chip2": "14-Tage-Fahrplan",
    "step1Badge": "SCHRITT 1 • ARBEITSLAST DIESEN MONAT (1 = STABIL, 5 = AUSGEBRANNT)",
    "inputLabel": "Optional: 1 Aufgabe mit geringem Wert, die du pausieren kannst:",
    "resultBadge": "SCHRITT 2 • DEINE PHASE & RUHIGES ABGRENZUNGS-SKRIPT",
    "scriptTitle": "Sachliches Gesprächsskript für Führungskraft / Team",
    "stepsTitle": "3 Schritte über Tag 1–14 zurück zu stabiler Energie",
    "stickyTitle": "Zusätzlich deine gesamte körperliche Stresslast messen?",
    "stickySub": "Kostenlosen 15-Fragen-Stresstest starten",
    "stickyBtn": "Stresstest →",
    "step1Title": "Wie stark waren diese 5 Burnout-Signale in den letzten 2 Wochen?"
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
    "title": "Échelle de Burn-out Pro & Plan 14 Jours | DopaBrain",
    "heroTitle": "Évaluation Burn-out Pro & Plan de Récupération 14 Jours",
    "ctaBtn": "Générer mon Plan 14 Jours",
    "meterLabel": "Réserve d’Énergie Professionnelle",
    "storyBtn": "Enregistrer la carte 1080×1920",
    "metaDesc": "Évaluez épuisement, perte de limites et impact sur le sommeil en local : recevez un plan doux sur 14 jours et un script apaisé pour votre équipe.",
    "kicker": "SANTÉ AU TRAVAIL • FEUILLE DE ROUTE 14 JOURS",
    "heroLead": "Une sieste ne soigne pas l’épuisement si les limites fuient toute la semaine. Auditez 5 signaux en local pour tracer un plan sur 14 jours.",
    "chip1": "5 Signaux d’Épuisement",
    "chip2": "Feuille de Route 14j",
    "step1Badge": "ÉTAPE 1 • PRESSION PROFESSIONNELLE (1 = DURABLE, 5 = ÉPUISÉ)",
    "inputLabel": "Optionnel : 1 tâche secondaire à reporter ou alléger cette semaine :",
    "resultBadge": "ÉTAPE 2 • VOTRE STADE & SCRIPT DE CADRAGE POSÉ",
    "scriptTitle": "Script calme pour recadrer la charge avec votre manager",
    "stepsTitle": "3 étapes sur les jours 1–14 pour récupérer sereinement",
    "stickyTitle": "Évaluer aussi votre charge globale de stress physique ?",
    "stickySub": "Faites le Test de Stress gratuit en 15 questions",
    "stickyBtn": "Test Stress →",
    "step1Title": "Quelle intensité ont eu ces 5 signaux ces 2 dernières semaines ?"
  }
};
  var AXES = [
  {
    "id": "exhaust",
    "en": "Waking up already drained before opening your laptop",
    "ko": "출근·노트북을 열기 전부터 이미 체력이 바닥난 느낌",
    "ja": "PCを開く前からすでに消耗している感覚",
    "zh": "早上还没打开工作电脑就已经感到身心俱疲",
    "es": "Despertar agotado antes de abrir el portátil",
    "pt": "Acordar já esgotado antes de abrir o notebook",
    "de": "Schon vor dem Aufklappen des Laptops erschöpft",
    "fr": "Épuisé(e) dès le réveil avant d’ouvrir l’ordinateur"
  },
  {
    "id": "cynic",
    "en": "Detachment or quiet irritability toward meetings & requests",
    "ko": "사소한 회의나 동료 요청에도 속으로 냉소·짜증이 치밀음",
    "ja": "会議や小さな依頼への冷笑・イライラが増えた",
    "zh": "对日常会议与琐碎需求明显出现麻木或烦躁反感",
    "es": "Irritabilidad o cinismo ante reuniones y peticiones",
    "pt": "Irritação ou cinismo silencioso com reuniões e demandas",
    "de": "Zunehmender Zynismus oder Gereiztheit bei Meetings",
    "fr": "Cynisme ou irritabilité face aux réunions et demandes"
  },
  {
    "id": "after",
    "en": "Answering work chats after hours out of anxiety or habit",
    "ko": "퇴근 후나 주말에도 불안해서 업무 톡·메일을 확인하고 답장함",
    "ja": "退勤後や休日も不安からチャットを見て返信してしまう",
    "zh": "下班及周末因焦虑习惯性回消息、无法真正下线",
    "es": "Responder chats laborales fuera de horario por ansiedad",
    "pt": "Responder mensagens de trabalho fora do horário por culpa",
    "de": "Abends und am Wochenende aus Unruhe Nachrichten beantworten",
    "fr": "Répondre aux messages pros le soir par anxiété"
  },
  {
    "id": "dread",
    "en": "Sunday-evening chest tightness thinking about Monday",
    "ko": "일요일 저녁만 되면 월요일 생각에 가슴이 답답하고 잠이 안 옴",
    "ja": "日曜夕方に月曜を思うと胸が重く眠れない",
    "zh": "周日傍晚一想到周一就会胸闷、入睡困难",
    "es": "Nudo en el pecho el domingo pensando en el lunes",
    "pt": "Aperto no peito aos domingos pensando na segunda",
    "de": "Sonntagabend-Beklemmung beim Gedanken an Montag",
    "fr": "Boule au ventre le dimanche soir avant le lundi"
  },
  {
    "id": "efficacy",
    "en": "Brain fog making routine decisions feel 3x slower",
    "ko": "머리가 멍해져 평소 10분 걸리던 결정이 3배 오래 걸림",
    "ja": "ブレインフォグでいつもの判断が3倍重く感じる",
    "zh": "脑雾导致以前十分钟能做完的决定现在反复卡壳",
    "es": "Niebla mental que hace 3x más lentas decisiones simples",
    "pt": "Névoa mental deixando decisões simples 3x mais lentas",
    "de": "Brain Fog verlangsamt Routine-Entscheidungen dreifach",
    "fr": "Brouillard mental rendant chaque décision 3× plus lente"
  }
];
  var TIERS = {
  "high": {
    "enT": "Sustainable Pace (Healthy Work Buffers)",
    "enD": "Your workload and recovery boundaries are well aligned! Keep evening disconnection sacred.",
    "enS": "\"Logging off at 6 PM cleanly today—happy to pick up Q1 priorities first thing tomorrow!\"",
    "enL": [
      "Hold one hard \"laptop closed\" evening boundary all week.",
      "Take a 10-minute outdoor walk between lunch and afternoon calls.",
      "Compare resilience checks cleanly with a teammate (#friend)."
    ],
    "koT": "건강한 지속 가능 페이스 (여유 유지)",
    "koD": "현재 업무 강도와 퇴근 후 회복 균형이 안정적입니다. 정시 오프라인 경계를 그대로 지켜주세요.",
    "koS": "“오늘 저녁 6시 이후엔 재충전을 위해 오프라인으로 전환합니다. 내일 아침 바로 이어서 확인하겠습니다!”",
    "koL": [
      "일주일 내내 저녁 ‘노트북 완전 닫기’ 시각 1곳을 지키세요.",
      "점심 후 오후 회의 전 바깥 공기 10분 산책을 유지하세요.",
      "동료나 친구와 회복탄력성 밸런스를 나눠보세요."
    ],
    "jaT": "持続可能なペース（境界線良好）",
    "jaD": "仕事と休息のバランスが良好です。定時後のオフラインをそのまま死守しましょう。",
    "jaS": "「本日18時でオフラインに切り替えます。続きは明朝一番に対応します！」",
    "jaL": [
      "夜はPCを閉じる時刻を守る。",
      "昼休みに10分外気。",
      "友人と共有。"
    ],
    "zhT": "可持续工作节奏（边界稳健）",
    "zhD": "你目前的工作量与恢复边界非常健康！继续守护下班后的彻底放松。",
    "zhS": "“今天下班后我先完全离线恢复精力，明早第一时间推进下一步！”",
    "zhL": [
      "每天固定时间彻底合上电脑。",
      "午后户外散步10分钟。",
      "发给同频伙伴互测。"
    ],
    "esT": "Ritmo Sostenible",
    "esD": "Tus límites laborales siguen sanos; protege tus tardes.",
    "esS": "\"Desconecto a las 18:00 para recargar; retomamos mañana temprano.\"",
    "esL": [
      "Cerrar portátil a hora fija.",
      "Caminar 10 min al mediodía.",
      "Compartir test."
    ],
    "ptT": "Ritmo Sustentável",
    "ptD": "Seus limites entre trabalho e descanso estão saudáveis.",
    "ptS": "\"Encerro às 18h para descansar e sigo amanhã cedo com tudo!\"",
    "ptL": [
      "Fechar notebook em hora fixa.",
      "10 min de sol no almoço.",
      "Compartilhar."
    ],
    "deT": "Nachhaltiges Arbeitstempo",
    "deD": "Deine Grenzen sind stabil – schütze deine Feierabend-Erholung weiter.",
    "deS": "„Um 18 Uhr klappe ich zu – morgen früh geht es frisch weiter!“",
    "deL": [
      "Feste Feierabend-Grenze.",
      "10 Min. Tageslicht mittags.",
      "Mit Freunden teilen."
    ],
    "frT": "Rythme Soutenable",
    "frD": "Vos limites pro/perso sont saines : préservez vos soirées.",
    "frS": "« Je déconnecte à 18h pour récupérer ; reprise fraîche demain matin ! »",
    "frL": [
      "Heure de déconnexion fixe.",
      "10 min d’air frais à midi.",
      "Partager à un ami."
    ]
  },
  "mid": {
    "enT": "Yellow Burnout Drift (14-Day Micro-Repair Needed)",
    "enD": "Chronic after-hours pings and Sunday dread are eroding recovery. Negotiate scope cleanly and protect 2 recovery evenings this week.",
    "enS": "\"To hit quality on Project A by Friday, which of B or C should move to next week?\"",
    "enL": [
      "Days 1–4: Mute work chat on mobile after 7 PM.",
      "Days 5–10: Trade one low-impact status call for a 3-bullet async note.",
      "Days 11–14: Lock a zero-chore recovery night mid-week."
    ],
    "koT": "주의 번아웃 전조 (14일 미세 복구 필수)",
    "koD": "퇴근 후 업무 연결과 일요 불안이 회복을 갉아먹고 있습니다. 이번 주 우선순위 1개를 협상해 덜어내세요.",
    "koS": "“A 프로젝트 완성도를 이번 주 금요일까지 맞추려면, B와 C 중 어느 작업을 다음 주로 넘기는 게 좋을까요?”",
    "koL": [
      "1~4일차: 평일 저녁 7시 이후 모바일 메신저 알림을 일괄 끄세요.",
      "5~10일차: 30분짜리 보고 회의 1개를 3줄 비동기 요약 공유로 대체 제안하세요.",
      "11~14일차: 수요일 저녁을 ‘완전 휴식·가사/업무 제로 데이’로 확보하세요."
    ],
    "jaT": "イエロー注意圏（14日間の境界線修復を推奨）",
    "jaD": "時間外通知と日曜の憂鬱が回復を削っています。優先順位の再確認スクリプトを送りましょう。",
    "jaS": "「Aを金曜までに仕上げるため、BかCのどちらを来週へ回すべきでしょうか？」",
    "jaL": [
      "1〜4日：19時以降の通知オフ。",
      "5〜10日：会議1つを3行報告へ。",
      "11〜14日：水曜夜を完全休養日。"
    ],
    "zhT": "黄色预警期（需 14 天微调边界）",
    "zhD": "下班后隐性加班正加速消耗情绪缓冲。用下面这句话温和向团队争取取舍空间。",
    "zhS": "“为了确保A项目周五高质量交付，您看B和C里哪一项排到下周更合适？”",
    "zhL": [
      "第1–4天：晚7点后手机工作群静音。",
      "第5–10天：把1个低效同步会改成3行文字汇报。",
      "第11–14天：周中划出1晚彻底放空休息。"
    ],
    "esT": "Alerta Ámbar (Plan 14 Días)",
    "esD": "Negocia alcance esta semana y silencia chats tras las 19h.",
    "esS": "\"Para entregar A el viernes con calidad, ¿movemos B o C a la otra semana?\"",
    "esL": [
      "Días 1–4: sin chat tras 19h.",
      "Días 5–10: cambia 1 reunión por texto.",
      "Días 11–14: noche libre de deberes."
    ],
    "ptT": "Alerta Amarelo (Ajuste 14 Dias)",
    "ptD": "Negocie escopo hoje e silencie chats após 19h.",
    "ptS": "\"Para entregar A na sexta com qualidade, movemos B ou C para a próxima?\"",
    "ptL": [
      "Dias 1–4: mudo após 19h.",
      "Dias 5–10: troque 1 call por 3 linhas.",
      "Dias 11–14: noite zero tarefas."
    ],
    "deT": "Gelbe Drift-Warnung (14-Tage-Reparatur)",
    "deD": "Abend-Chats fressen Erholung auf: kläre Prioritäten und mute ab 19 Uhr.",
    "deS": "„Damit A bis Freitag top wird – verschieben wir B oder C auf nächste Woche?“",
    "deL": [
      "Tag 1–4: Chat ab 19 Uhr stumm.",
      "Tag 5–10: 1 Call durch Kurztext ersetzen.",
      "Tag 11–14: 1 komplett freien Abend."
    ],
    "frT": "Dérive Jaune (Réparation 14 Jours)",
    "frD": "Clarifiez le périmètre cette semaine et coupez les alertes après 19h.",
    "frS": "« Pour réussir A d’ici vendredi, décalons-nous B ou C à la semaine prochaine ? »",
    "frL": [
      "J1–4 : silencieux dès 19h.",
      "J5–10 : 1 réunion en 3 lignes écrites.",
      "J11–14 : 1 soirée sans aucune tâche."
    ]
  },
  "low": {
    "enT": "High Burnout Load (Immediate 14-Day Nervous-System Reset)",
    "enD": "Multi-week exhaustion and sleep spillover signal you need immediate load reduction—not extra grit. Use the scope script tomorrow and guard physical recovery every night for 14 days.",
    "enS": "\"My plate is currently at full bandwidth across X/Y/Z. To protect Friday’s deadline cleanly, let’s pause low-priority item Z until Monday.\"",
    "enL": [
      "Days 1–3: Remove work apps from your phone completely over the next 72 hours.",
      "Days 4–9: Send the calm prioritization script and drop at least 15% non-core output.",
      "Days 10–14: Pair sleep recovery (4 nights) with honest human support or HR/doctor check-in if exhaustion lingers."
    ],
    "koT": "고위험 번아웃 상태 (즉각적인 14일 부하 감량 필요)",
    "koD": "수주간 누적된 피로와 수면 침범은 버티기로 해결할 단계가 아닙니다. 내일 바로 업무 범위 조율 문장을 보내고 14일간 강제 퇴근·수면 복구를 시작하세요.",
    "koS": "“현재 X·Y·Z 업무로 대역폭이 완전히 찼습니다. 금요일 핵심 마감 품질을 지키기 위해 우선순위가 낮은 Z 작업은 다음 주 월요일로 미루고자 합니다.”",
    "koL": [
      "1~3일차: 최소 72시간 동안 스마트폰에서 사내 메신저 앱을 로그아웃하거나 숨기세요.",
      "4~9일차: 위 조율 스크립트로 핵심 외 업무의 15% 이상을 공식 보류·축소하세요.",
      "10~14일차: 수면 4일 분할 상환과 병행하고, 지속 시 신뢰할 동료·전문가의 도움을 받으세요."
    ],
    "jaT": "高リスク・バーンアウト負荷（即時14日リセット）",
    "jaD": "根性で乗り切る段階を超えています。明日から業務量の15%調整と睡眠修復を始めましょう。",
    "jaS": "「現在X・Y・Zで帯域が限界のため、金曜の重要納品を守るべくZを月曜へ調整したいです。」",
    "jaL": [
      "1〜3日：72時間スマホから仕事アプリを外す。",
      "4〜9日：優先度外の業務を15%調整。",
      "10〜14日：4日睡眠回復と信頼できる人へ相談。"
    ],
    "zhT": "重度职业倦怠预警（立即启动 14 天减负）",
    "zhD": "长期疲惫叠加睡眠失守已超过硬抗阈值，明天立刻沟通削减低优先级工作量并强制护眠。",
    "zhS": "“目前X、Y、Z三线已满载，为保住周五核心节点质量，建议将低优先级Z延后到下周一。”",
    "zhL": [
      "第1–3天：手机暂退办公聊天软件72小时。",
      "第4–9天：发送取舍话术砍掉≥15%非核心输出。",
      "第10–14天：配合4晚修复计划，持续不适及时寻求专业支持。"
    ],
    "esT": "Carga Crítica de Burnout (14 Días)",
    "esD": "Reduce al menos 15% de carga secundaria mañana mismo.",
    "esS": "\"Mi capacidad está al 100% con X/Y/Z; aplacemos Z al lunes para proteger la entrega.\"",
    "esL": [
      "Días 1–3: saca apps del móvil 72h.",
      "Días 4–9: recorta 15% carga extra.",
      "Días 10–14: prioriza sueño y apoyo real."
    ],
    "ptT": "Sobrecarga Crítica de Burnout",
    "ptD": "Reduza já 15% das demandas secundárias e proteja seu sono.",
    "ptS": "\"Minha capacidade está no limite entre X/Y/Z; vamos pausar Z até segunda.\"",
    "ptL": [
      "Dias 1–3: tire apps do celular 72h.",
      "Dias 4–9: corte 15% de tarefas extras.",
      "Dias 10–14: priorize sono e apoio."
    ],
    "deT": "Kritische Burnout-Last (Sofort-Reset)",
    "deD": "Reduziere morgen mindestens 15 % Nebenlast und schütze deinen Schlaf 14 Tage lang.",
    "deS": "„Meine Kapazität ist voll ausgelastet – lassen Sie uns Z auf Montag schieben.“",
    "deL": [
      "Tag 1–3: Job-Apps 72 Std. vom Handy.",
      "Tag 4–9: 15 % Nebenaufgaben abgeben.",
      "Tag 10–14: Schlaf & echte Hilfe sichern."
    ],
    "frT": "Charge Critique de Burn-out (14 Jours)",
    "frD": "Réduisez d’au moins 15 % les tâches secondaires dès demain.",
    "frS": "« Ma bande passante est saturée sur X/Y/Z : décalons Z à lundi pour livrer vendredi. »",
    "frL": [
      "J1–3 : retirer les applis pro 72h.",
      "J4–9 : alléger 15 % du non-essentiel.",
      "J10–14 : sommeil + soutien humain."
    ]
  }
};
  var STORAGE_KEY = "dopabrain_workplace_burnout_v1";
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
    if (emit && typeof window.gtag === 'function') window.gtag('event', "burnout_timeline_complete", { tool_slug: "workplace-burnout-recovery-timeline", result_band: res.band, locale: state.lang });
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
    document.getElementById('shareBtn').addEventListener('click', function () { var shareUrl = "https://dopabrain.com/portal/tools/workplace-burnout-recovery-timeline.html" + (state.lang === 'en' ? '#friend' : '?lang=' + state.lang + '#friend'); if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {}); });
    var storyBtn = document.getElementById('storyCardBtn');
    if (storyBtn) {
      storyBtn.dataset.storyBound = '1';
      storyBtn.addEventListener('click', function () {
        if (!window.DopaBrainStoryCard) return;
        var res = compute(); var lk = locKey();
        window.DopaBrainStoryCard.downloadStoryCard({
          slug: "workplace-burnout-recovery-timeline", filename: "dopabrain-workplace-burnout-recovery-timeline-card.png",
          footerUrl: "dopabrain.com/portal/tools/workplace-burnout-recovery-timeline.html",
          emoji: "🌿", badge: "OCCUPATIONAL WELLNESS • BURNOUT RECOVERY ROADMAP",
          headline: res.tier[lk + 'T'] || res.tier.enT, subtitle: t('meterLabel') + ': ' + res.pct + '%',
          metrics: [{ label: "Recovery Buffer", pct: res.pct, valueText: res.pct + '%', color: "#10b981" }],
          takeawayLabel: t('scriptTitle'), takeaway: res.tier[lk + 'S'] || res.tier.enS,
          accent: "#10b981", accent2: "#f59e0b"
        });
        showToast(t('savedCard'));
      });
    }
    window.i18n = { getLanguage: function () { return state.lang; }, setLanguage: function (l) { if (SUPPORTED.indexOf(l) !== -1) { state.lang = l; applyI18n(); } }, t: t };
    applyI18n();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
