/* Doctor Visit & Medical Appointment Anxiety Calm Prep
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "Doctor Visit & Medical Appointment Anxiety Calm Prep | DopaBrain",
    "metaDesc": "Putting off routine checkups or feeling your pulse spike in the waiting room and forgetting every question once the doctor walks in? Organize 5 appointment nerves locally and pack a 3-question note.",
    "kicker": "APPOINTMENT ANXIETY • WAITING-ROOM CALM PREP",
    "heroTitle": "Doctor Visit & Medical Appointment Anxiety Calm Prep",
    "heroLead": "Putting off routine checkups or feeling your pulse spike in the waiting room and forgetting every question once the doctor walks in? Organize 5 appointment nerves locally and pack a 3-question note.",
    "chip1": "5 Visit Triggers",
    "chip2": "3-Question Prep",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • CHECK YOUR APPOINTMENT NERVES (1 = STEADY, 5 = AVOIDING VISIT)",
    "step1Title": "What makes medical or dental visits feel most stressful for you?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: Top 2 questions or symptoms I want to read straight off my phone in the room (100% local):",
    "ctaBtn": "Build My Calm Appointment Kit",
    "resultBadge": "STEP 2 • YOUR WAITING-ROOM & EXAM-ROOM CALM PROTOCOL",
    "noteTitle": "My Exam-Room Question Anchor (Read Aloud Calmly)",
    "meterLabel": "Appointment Composure Score",
    "scriptTitle": "Honest, Helpful Opening Line for Your Clinician",
    "stepsTitle": "3 Grounding Moves From Waiting Room to Follow-Up",
    "stickyTitle": "Want to measure your overall baseline stress load too?",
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
    "title": "병원·치과·건강검진 불안 완화 & 질문 메모 준비 키트 | DopaBrain",
    "metaDesc": "정기 검진이나 치과 예약을 자꾸 미루거나, 진료실에 들어가면 긴장해서 물어볼 말을 다 까먹나요? 5가지 진료 불안을 정리하고 대기실 진정 루틴과 3줄 질문 메모를 준비하세요.",
    "kicker": "병원·건강검진 대기 불안 · 진료 준비 캘름 키트",
    "heroTitle": "병원·치과·건강검진 불안 완화 & 질문 메모 준비 키트",
    "heroLead": "정기 검진이나 치과 예약을 자꾸 미루거나, 진료실에 들어가면 긴장해서 물어볼 말을 다 까먹나요? 5가지 진료 불안을 정리하고 대기실 진정 루틴과 3줄 질문 메모를 준비하세요.",
    "chip1": "5가지 진료 불안",
    "chip2": "3줄 질문 메모",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 병원·검진 방문 전 긴장 신호 점검 (1 = 차분함, 5 = 예약 미룸)",
    "step1Title": "병원이나 검진 방문에서 마음을 가장 긴장시키는 요인은 무엇인가요?",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
    "inputLabel": "선택: 진료실에서 폰을 보고 그대로 읽을 핵심 질문·증상 2줄 (100% 로컬):",
    "ctaBtn": "내 병원 대기실 진정 & 질문 플랜 보기",
    "resultBadge": "2단계 • 대기실·진료실 평정심 프로토콜",
    "noteTitle": "진료실에서 그대로 읽을 질문 메모",
    "meterLabel": "진료 방문 평정심 지수",
    "scriptTitle": "의료진에게 편하게 협조를 구하는 첫 한마디",
    "stepsTitle": "대기실부터 귀가까지 불안을 낮추는 3단계",
    "stickyTitle": "평소 누적된 전반적인 스트레스 긴장도도 함께 확인해 볼까요?",
    "stickySub": "무료 60초 스트레스 체크로 긴장도 점검하기",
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
    "title": "看病与体检预约候诊室减压准备工具 | DopaBrain",
    "heroTitle": "看病与体检预约候诊减压准备",
    "heroLead": "拖着不敢约例行体检，或一坐进候诊室血压心跳狂飙、见面却紧张忘词？在本地梳理5大就诊顾虑，准备好照着念的手机2个问题与诊后奖励。",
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
    "metaDesc": "因为害怕看病一拖再拖？或者一坐进候诊室心跳加速、等医生进来却把想问的话忘得一干二净？在本地理清5大就诊焦虑，备好3个问题手机备忘。",
    "kicker": "就诊稳心 • 候诊室与诊室镇定准备",
    "chip1": "5大就诊不安",
    "chip2": "3问备忘准备",
    "step1Badge": "第 1 步 • 检视去医院或牙科前的紧张信号（1 = 平静，5 = 逃避预约）",
    "step1Title": "面对医疗或牙科检查时，最让你感到压力的是哪一环？",
    "step1Sub": "全部评估和想问医生的隐私条目只保留在你本地浏览器中，绝无外传。",
    "inputLabel": "选填：我进诊室后准备直接照着手机读出的前2个问题或症状（100%本地）：",
    "ctaBtn": "生成我的从容就诊准备包",
    "resultBadge": "第 2 步 • 你的候诊室 & 诊室稳心协议",
    "noteTitle": "我的诊室照念清单（淡定读出来）",
    "meterLabel": "就诊从容定力得分",
    "scriptTitle": "一进诊室就能帮医生体谅你的真诚开场白",
    "stepsTitle": "从候诊区到拿结果全程着地的3个定心招",
    "stickyTitle": "想顺便测一下近期的整体基础压力负荷吗？",
    "stickySub": "体验免费的60秒压力水平检查",
    "stickyBtn": "压力检查 →"
  },
  "ja": {
    "title": "病院・歯医者の予約＆待合室パニック鎮静キット | DopaBrain",
    "heroTitle": "病院・健診の待合室＆診察不安リセット準備",
    "heroLead": "検査の予約を先延ばしにしてしまう、白衣を見ると脈が上がる、診察室で頭が真っ白になる？5つの受診緊張をローカル点検し、医師にそのまま読み上げられる質問メモを作成。",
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
    "metaDesc": "健康診断や歯医者を先延ばしにしたり、待合室で脈拍が上がり診察室に入った瞬間に質問を全部忘れていませんか？5つの受診不安をローカル整理しスマホ用質問メモを作成。",
    "kicker": "受診不安ケア • 待合室＆診察室リラックス準備",
    "chip1": "5つの受診不安",
    "chip2": "3つの質問メモ",
    "step1Badge": "STEP 1 • 受診や検査前の緊張サインを確認（1 = 落ち着き、5 = 先延ばし中）",
    "step1Title": "病院や歯医者の予約・受診で一番ストレスを感じる場面はどこですか？",
    "step1Sub": "回答や症状メモはお使いのブラウザ内のみで処理され、外部へ送信されません。",
    "inputLabel": "任意：診察室でスマホを見ながらそのまま聞く予定のトップ2の質問・症状（100%ローカル）：",
    "ctaBtn": "安心受診キットを作る",
    "resultBadge": "STEP 2 • 待合室〜診察室の落ち着きプロトコル",
    "noteTitle": "診察室でそのまま読む質問リスト",
    "meterLabel": "受診時の落ち着きスコア",
    "scriptTitle": "医師・看護師に緊張を先に伝える誠実なひと言",
    "stepsTitle": "待合室から結果説明まで落ち着いて乗り切る3つのコツ",
    "stickyTitle": "普段の全体的なストレス負荷も一緒に確認してみませんか？",
    "stickySub": "無料の60秒ストレスチェックを受ける",
    "stickyBtn": "ストレス診断 →"
  },
  "es": {
    "title": "Preparación Serena para Citas Médicas y Chequeos | DopaBrain",
    "metaDesc": "¿Evitas revisiones médicas por nervios en la sala de espera o te quedas en blanco al entrar? Ordena 5 temores y lleva tus 2 preguntas anotadas en el móvil.",
    "kicker": "ANSIEDAD EN CONSULTA • CALMA EN SALA DE ESPERA",
    "heroTitle": "Guía de Calma para Consultas Médicas y Chequeos",
    "heroLead": "¿Sube tu pulso en la sala de espera o olvidas tus preguntas cuando entra el médico? Prepara en tu navegador 5 nervios frecuentes y lleva tu nota breve.",
    "chip1": "5 Nervios de visita",
    "chip2": "Nota de 3 puntos",
    "chip3": "100% Privado (local)",
    "step1Badge": "PASO 1 • MIDE TUS NERVIOS ANTES DE LA CITA (1 = SERENO, 5 = LA EVITO)",
    "step1Title": "¿Qué parte de las citas médicas o controles te genera más tensión?",
    "step1Sub": "Tus respuestas permanecen 100% privadas en tu navegador.",
    "inputLabel": "Opcional: Mis 2 preguntas o síntomas clave para leer directo del móvil en consulta:",
    "ctaBtn": "Crear mi kit de calma para la cita",
    "resultBadge": "PASO 2 • TU PROTOCOLO DE CALMA EN SALA Y CONSULTORIO",
    "noteTitle": "Mi nota de preguntas para leer tranquilo",
    "meterLabel": "Serenidad para la consulta",
    "scriptTitle": "Frase inicial sincera y útil para tu profesional",
    "stepsTitle": "3 pasos de calma desde la sala de espera hasta salir",
    "stickyTitle": "¿Quieres medir también tu carga general de estrés diario?",
    "stickySub": "Haz gratis el Test de Estrés en 60 segundos",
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
    "savedCard": "¡Tarjeta PNG 1080×1920 guardada!",
    "cardIdxLabel": "Índice",
    "cardModeLabel": "Modo"
  },
  "pt": {
    "title": "Preparação Calma para Consultas Médicas e Check-ups | DopaBrain",
    "metaDesc": "Adiando exames de rotina ou sentindo o coração disparar na recepção e dando branco na sala? Organize 5 receios e leve suas 2 perguntas anotadas.",
    "kicker": "ANSIEDADE EM CONSULTAS • CALMA NA SALA DE ESPERA",
    "heroTitle": "Preparação Calma para Consultas Médicas e Check-ups",
    "heroLead": "Pressão sobe na sala de espera ou fogem todas as perguntas quando o médico entra? Mapeie 5 nervosismos localmente e leve um roteiro curto de perguntas.",
    "chip1": "5 Gatilhos na consulta",
    "chip2": "Roteiro de 3 pontos",
    "chip3": "100% Privado (local)",
    "step1Badge": "PASSO 1 • MEÇA SEU NERVOSISMO NA CONSULTA (1 = FIRME, 5 = EVITO MARCAR)",
    "step1Title": "O que torna consultas médicas ou odontológicas mais tensas para você?",
    "step1Sub": "Tudo permanece 100% privado no navegador local.",
    "inputLabel": "Opcional: As 2 principais dúvidas ou sintomas para ler do celular na sala (100% local):",
    "ctaBtn": "Gerar meu kit de calma na consulta",
    "resultBadge": "PASSO 2 • SEU PROTOCOLO DE CALMA NA SALA DE ESPERA",
    "noteTitle": "Minha lista de perguntas na sala (ler tranquilo)",
    "meterLabel": "Estabilidade para a consulta",
    "scriptTitle": "Frase de abertura sincera e prática para o profissional",
    "stepsTitle": "3 apoios da recepção até o retorno de resultados",
    "stickyTitle": "Quer medir também seu nível geral de estresse de base?",
    "stickySub": "Faça o Check-up de Estresse em 60 segundos",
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
    "savedCard": "Card PNG 1080×1920 salvo!",
    "cardIdxLabel": "Índice",
    "cardModeLabel": "Modo"
  },
  "de": {
    "title": "Arztbesuch & Wartezimmer-Angst ruhig vorbereiten | DopaBrain",
    "heroTitle": "Arzt- & Vorsorgetermine ruhig vorbereiten",
    "heroLead": "Im Wartezimmer schießt der Blutdruck hoch und im Sprechzimmer ist der Kopf leer? Prüfe 5 Ängste lokal und nimm deine 2 Handy-Fragen mit.",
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
    "metaDesc": "Vorsorge schieben oder im Wartezimmer Pulsrasen bekommen und vor dem Arzt alles vergessen? Ordne 5 Termin-Nerven lokal mit einer fertigen Fragen-Notiz fürs Handy.",
    "kicker": "TERMIN-ANGST • WARTEZIMMER-RUHEKIT",
    "chip1": "5 Termin-Trigger",
    "chip2": "3-Fragen-Check",
    "step1Badge": "SCHRITT 1 • ARZT-NERVOSITÄT PRÜFEN (1 = RUHIG, 5 = VERMEIDEND)",
    "step1Title": "Was löst vor Arzt- oder Zahnarztterminen am meisten Stress aus?",
    "step1Sub": "Alle Angaben bleiben zu 100 % privat und lokal in deinem Browser.",
    "inputLabel": "Optional: Meine Top-2-Fragen fürs Sprechzimmer zum Ablesen (100 % lokal):",
    "ctaBtn": "Mein ruhiges Termin-Kit bauen",
    "resultBadge": "SCHRITT 2 • DEIN WARTE- & SPRECHZIMMER-PROTOKOLL",
    "noteTitle": "Mein Fragen-Anker fürs Sprechzimmer",
    "meterLabel": "Termin-Gelassenheit",
    "scriptTitle": "Hilfreicher offener Einstieg für Ärztin oder Arzt",
    "stepsTitle": "3 Erdungs-Schritte vom Wartezimmer bis nach dem Termin",
    "stickyTitle": "Willst du auch deine allgemeine Grundstress-Belastung messen?",
    "stickySub": "Starte den kostenlosen 60-Sek-Stresscheck",
    "stickyBtn": "Stresstest →"
  },
  "fr": {
    "title": "Rendez-Vous Médical & Salle d’Attente : Prépa Calme | DopaBrain",
    "heroTitle": "Préparer Sereinement Vos Rendez-Vous Médicaux",
    "heroLead": "Tension qui grimpe dès l’arrivée et trou de mémoire devant le praticien ? Auditez 5 blocages en local et emportez vos 2 questions clés à lire sur le téléphone.",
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
    "metaDesc": "Repousser vos bilans ou sentir le cœur s’emballer en salle d’attente puis tout oublier devant le médecin ? Structurez 5 appréhensions en local avec votre pense-bête.",
    "kicker": "ANXIÉTÉ MÉDICALE • PRÉPA CALME EN SALLE D’ATTENTE",
    "chip1": "5 freins d’attente",
    "chip2": "Mémo 3 questions",
    "step1Badge": "ÉTAPE 1 • MESURER LE TRAC MÉDICAL (1 = POSÉ, 5 = ÉVITÉ)",
    "step1Title": "Qu’est-ce qui rend les visites médicales ou dentaires le plus stressantes ?",
    "step1Sub": "Vos réponses restent 100 % locales dans votre navigateur.",
    "inputLabel": "Optionnel : Mes 2 questions ou symptômes clés à lire sur mon téléphone (100 % local) :",
    "ctaBtn": "Créer mon kit consultation calme",
    "resultBadge": "ÉTAPE 2 • VOTRE PROTOCOLE SALLE D’ATTENTE & CABINET",
    "noteTitle": "Mes questions à lire calmement",
    "meterLabel": "Sang-froid en consultation",
    "scriptTitle": "Phrase d’ouverture simple et utile pour le praticien",
    "stepsTitle": "3 ancrages du hall d’attente jusqu’au suivi",
    "stickyTitle": "Envie de vérifier aussi votre niveau global de stress ?",
    "stickySub": "Faites le Stress Check gratuit en 60 secondes",
    "stickyBtn": "Bilan stress →"
  },
  "ru": {
    "title": "Спокойная подготовка к визиту к врачу | DopaBrain",
    "heroTitle": "Спокойная подготовка к визиту к врачу",
    "heroLead": "Снимите волнение в очереди и возьмите с собой 2 чётких вопроса врачу.",
    "back": "← Wellness Lab"
  },
  "hi": {
    "title": "डॉक्टर विज़िट व मेडिकल चेकअप काम प्रेप | DopaBrain",
    "heroTitle": "डॉक्टर विज़िट व मेडिकल चेकअप काम प्रेप",
    "heroLead": "वेटिंग रूम की घबराहट शांत करें और डॉक्टर से पूछने के 2 स्पष्ट सवाल तैयार रखें।",
    "back": "← Wellness Lab"
  },
  "id": {
    "title": "Persiapan Tenang Kunjungan Dokter & Cek Kesehatan | DopaBrain",
    "heroTitle": "Persiapan Tenang Kunjungan Dokter & Cek Kesehatan",
    "heroLead": "Redakan gugup ruang tunggu dan siapkan 2 pertanyaan utama untuk dokter.",
    "back": "← Wellness Lab"
  },
  "tr": {
    "title": "Doktor Randevusu Sakinlik ve Soru Hazırlığı | DopaBrain",
    "heroTitle": "Doktor Randevusu Sakinlik ve Soru Hazırlığı",
    "heroLead": "Bekleme odası heyecanını yatıştırın ve muayene için net 2 soru hazırlayın.",
    "back": "← Wellness Lab"
  }
};

  var AXES = [
  {
    "id": "white_coat_pulse",
    "en": "Waiting-Room Pulse Spike — Blood pressure and heart rate climbing the moment you sit in the lobby",
    "ko": "대기실 심박 상승(백의 긴장) — 접수하고 대기실에 앉자마자 맥박과 혈압이 올라감",
    "zh": "白大褂候诊心率飙升——刚坐进大厅血压心率就开始往上窜",
    "ja": "白衣高血圧・待合ドキドキ — ロビーに座った瞬間から脈拍と血圧が跳ね上がる",
    "de": "Weißkittel-Puls — Blutdruck und Herzschlag steigen schon in der Lobby",
    "fr": "Pouls blouse blanche — Tension et rythme cardiaque qui montent dès la salle d’attente",
    "es": "Pulso de \"bata blanca\" — Presión y latidos subiendo apenas te sientas en recepción",
    "pt": "Efeito do \"jaleco branco\" — Pressão e pulso subindo assim que senta na recepção"
  },
  {
    "id": "symptom_googling",
    "en": "Pre-Visit Symptom Searching — Reading worst-case forum threads the night before an exam",
    "ko": "방문 전 증상 검색 — 검진 전날 밤 온라인 최악의 사례만 찾아보며 겁이 커짐",
    "zh": "诊前狂搜症状贴——检查前一晚把吓人的最坏病例论坛全翻一遍",
    "ja": "前夜の症状検索 — 診察前夜に最悪のケースばかりのネット記事を読み漁る",
    "de": "Vorab-Symptom-Googeln — Am Vorabend Schreckens-Foren durchlesen",
    "fr": "Recherche anxiogène la veille — Lire les pires scénarios sur Internet avant l’examen",
    "es": "Buscar síntomas antes — Leer foros con los peores escenarios la noche anterior",
    "pt": "Pesquisar sintomas antes — Ler fóruns alarmistas na véspera do exame"
  },
  {
    "id": "blank_in_room",
    "en": "Exam-Room Blank Mind — Forgetting your main questions or feeling rushed once the clinician enters",
    "ko": "진료실 머릿속 백지 — 의사 선생님을 마주하면 준비한 질문을 다 잊어버림",
    "zh": "进诊室瞬间断片——医生一进来就觉得时间紧，把最关键的问题全忘了",
    "ja": "診察室で頭真っ白 — 先生を前にすると焦って一番聞きたかった質問が飛ぶ",
    "de": "Sprechzimmer-Blackout — Hauptfragen vergessen oder gehetzt fühlen",
    "fr": "Trou noir au cabinet — Oublier ses questions essentielles dès que le médecin entre",
    "es": "Mente en blanco dentro — Olvidar tus dudas o sentir apuro al entrar el profesional",
    "pt": "Branco dentro da sala — Esquecer dúvidas ou sentir pressa quando o médico chega"
  },
  {
    "id": "avoidance_delay",
    "en": "Postponing Routine Checks — Delaying simple dental or annual visits out of vague dread",
    "ko": "정기 검진 회피 — 막연한 두려움 때문에 간단한 치과·정기검진을 계속 미룸",
    "zh": "拖延常规体检——因为莫名害怕，把简单洗牙或年度复查一拖再拖",
    "ja": "定期検診の先送り — 漠然とした怖さで歯のメンテや年1回の検査を遅らせる",
    "de": "Vorsorge aufschieben — Zahnarzt oder Jahrescheck aus diffusem Unbehagen vertagen",
    "fr": "Reporter les bilans — Repousser dentiste ou contrôle annuel par appréhension floue",
    "es": "Postergar chequeos anuales — Aplazar revisiones dentales o generales por temor vago",
    "pt": "Adiar check-ups de rotina — Empurrar exames anuais simples por receio vago"
  },
  {
    "id": "results_waiting",
    "en": "Portal-Refresh Anxiety — Checking lab portals repeatedly before the clinician explains results",
    "ko": "결과창 강박 확인 — 설명을 듣기 전 검사 수치만 보며 스스로 최악을 추측함",
    "zh": "反复刷化验报告——医生还没解读，就对着化验单上下箭头干着急",
    "ja": "検査結果待ちソワソワ — 医師の説明前にマイページを何度も更新して不安になる",
    "de": "Befund-Aktualisieren — Ständig Laborportale prüfen vor dem Arztgespräch",
    "fr": "Rafraîchir les résultats — Guetter le portail labo sans attendre l’avis médical",
    "es": "Ansiedad esperando resultados — Refrescar el portal de laboratorio sin parar antes de consulta",
    "pt": "Ansiedade esperando laudo — Atualizar resultados sem parar antes da explicação médica"
  }
];

  var TIERS = {
  "low": {
    "en": {
      "T": "High Appointment Nerves — Name It Upfront & Bring Your Written Note",
      "D": "Clinicians see white-coat anxiety every single day and appreciate when patients say so upfront—they naturally slow down, explain each step clearly, and let you breathe before taking vitals.",
      "S": "\"Hi! I get a bit nervous at medical appointments, so I jotted down 2 quick questions on my phone—could you walk me through each step as we go?\"",
      "L": [
        "Pause all symptom-Googling 24 hours before your visit—save questions solely for the clinician.",
        "In the waiting room, uncross your legs, drop your shoulders, and take 6 slow 4-in/6-out breaths before vitals.",
        "Plan a small pleasant post-visit reward (favorite coffee, pastry, or quiet walk) right afterward."
      ]
    },
    "ko": {
      "T": "진료 긴장도 높음 — \"긴장된다\"고 먼저 말하고 적어둔 메모를 그대로 읽으세요",
      "D": "의료진은 백의 긴장과 병원 불안을 매일 접하며, 환자가 \"제가 조금 긴장하는 편이라 메모를 보고 여쭤볼게요\"라고 먼저 말해주면 훨씬 천천히 친절하게 설명해 줍니다.",
      "S": "\"안녕하세요, 제가 병원에 오면 조금 긴장해서 질문을 2가지 적어 왔어요. 진행하실 때 단계별로 짧게 설명해 주시면 마음이 훨씬 편할 것 같아요.\"",
      "L": [
        "방문 24시간 전부터는 온라인 증상 검색을 멈추고 모든 질문은 의료진에게만 아껴 두세요.",
        "대기실에서 다리를 풀고 어깨 힘을 뺀 채 4초 들숨·6초 날숨을 6회 천천히 쉬세요.",
        "진료 직후 나에게 주는 작은 보상(좋아하는 커피·디저트·가벼운 산책)을 미리 정해 두세요."
      ]
    },
    "zh": {
      "T": "就诊紧张偏高 — 进门先坦诚说明 + 拿出写好的手机备忘清单",
      "D": "医生每天都见大量“白大褂紧张”，非常欢迎患者一开口直说——这样他们会自动放慢语速、提前解释每一步，也会先让你喘几口气再测血压。",
      "S": "“医生您好，我进医院会稍微有点紧张，所以我在手机里写好了2个小问题——检查每一步您能顺便提醒我一下吗？”",
      "L": [
        "就诊前24小时停掉搜症状，把所有疑问专门留给面前的临床医生解答。",
        "在候诊室先双脚着地不翘二郎腿、双肩下沉，测血压前静做6次「4秒吸/6秒呼」。",
        "提前约好检查结束后给自己一份喜欢的小奖励（热拿铁、甜点或安静散会儿步）。"
      ]
    },
    "ja": {
      "T": "受診の緊張高め — 最初に「緊張しています」と伝え、書いたメモを出す",
      "D": "医療者は白衣不安に毎日接しており、最初に一言伝えてくれる患者さんを大歓迎します。説明をゆっくり丁寧にしたり、測定前に一息つかせてくれるようになります。",
      "S": "「すみません、病院だと少し緊張しやすいのでスマホに質問を2つメモしてきました。手順も一言ずつ教えてもらいながら進めていただけますか？」",
      "L": [
        "受診24時間前からはネット検索を一切止め、疑問はすべて目の前の医師に聞く用へ残す。",
        "待合室では足を組まずに両足を床へつけ、肩を落として計測前に「4秒吸い・6秒吐き」を6回行う。",
        "終わったら即ご褒美（お気に入りのコーヒーや焼き菓子、のんびり散歩）を必ず予約しておく。"
      ]
    },
    "de": {
      "T": "Hohe Termin-Nervosität — Gleich offen ansprechen & geschriebene Notiz mitnehmen",
      "D": "Praxisteams kennen Weißkittel-Nervosität täglich und danken es dir, wenn du sie direkt benennst: Sie werden langsamer, erklären jeden Schritt und lassen dich vor dem Messen durchatmen.",
      "S": "„Hallo! Ich bin bei Terminen etwas nervös und habe mir 2 kurze Fragen notiert – können wir jeden Schritt kurz ansagen, während wir vorgehen?“",
      "L": [
        "24 Stunden vorher nicht mehr Symptome googeln – Fragen direkt der Ärztin stellen.",
        "Im Wartezimmer Beine entkreuzen, Schultern senken und vor dem Messen 6× langsam 4-in/6-out atmen.",
        "Eine kleine Belohnung direkt für danach einplanen (Lieblingskaffee, Gebäck oder Spaziergang)."
      ]
    },
    "fr": {
      "T": "Forte nervosité médicale — Annoncez-le d’emblée et sortez votre note écrite",
      "D": "Les soignants voient l’effet blouse blanche chaque jour et apprécient qu’on le dise d’entrée : ils ralentissent, expliquent chaque geste et vous laissent souffler avant la tension.",
      "S": "« Bonjour, je suis un peu stressé(e) lors des rendez-vous médicaux, j’ai donc noté 2 petites questions sur mon téléphone — pourriez-vous m’expliquer chaque étape au fur et à mesure ? »",
      "L": [
        "Stoppez toute recherche de symptômes 24 h avant — gardez vos questions pour le praticien.",
        "En salle d’attente, décroisez les jambes, relâchez les épaules et faites 6 respirations lentes 4/6 avant les constantes.",
        "Prévoyez une douce récompense juste après la sortie (bon café, pâtisserie ou balade calme)."
      ]
    },
    "es": {
      "T": "Nervios altos en consulta — Nómbralo al entrar y lleva tus notas escritas",
      "D": "Los profesionales ven ansiedad de \"bata blanca\" cada día y agradecen que lo digas desde el minuto uno: bajan el ritmo, explican cada paso y te dejan respirar antes de tomar signos.",
      "S": "\"¡Hola! Suelo ponerme algo nervioso en las citas médicas, así que anoté 2 dudas rápidas en el móvil — ¿podría explicarme cada paso tranquilo mientras avanzamos?\"",
      "L": [
        "Corta toda búsqueda de síntomas 24 horas antes y guarda tus dudas solo para la consulta.",
        "En recepción descruza piernas, baja hombros y haz 6 respiraciones lentas (4 entra / 6 sale) antes de la presión.",
        "Planea un pequeño premio agradable justo al terminar (café, dulce o paseo tranquilo)."
      ]
    },
    "pt": {
      "T": "Nervosismo alto na consulta — Avise logo no começo e leve anotações escritas",
      "D": "Profissionais de saúde atendem síndrome do jaleco branco todos os dias e agradecem quando o paciente avisa: eles desaceleram, explicam cada passo e deixam você respirar antes de medir pressão.",
      "S": "\"Oi! Costumo ficar um pouco nervoso em consultas médicas, então anotei 2 dúvidas no celular — você consegue ir me explicando cada etapa com calma?\"",
      "L": [
        "Corte pesquisas de sintomas no Google 24h antes — guarde perguntas apenas para a consulta.",
        "Na sala de espera, descruce as pernas, solte os ombros e faça 6 ciclos lentos de 4-entra / 6-sai antes da triagem.",
        "Planeje uma pequena recompensa logo após sair (café gostoso ou caminhada calma)."
      ]
    }
  },
  "mid": {
    "en": {
      "T": "Manageable Pre-Visit Butterflies — Bring Your 2-Line Checklist",
      "D": "Writing down your top questions removes memory pressure and ensures you leave the appointment with clear next steps.",
      "S": "\"Showing up for routine care is an act of calm self-respect.\"",
      "L": [
        "Arrive 10 minutes early so rushing does not spike your heart rate.",
        "Ask \"What are the main 1–2 takeaways I should remember?\" before wrapping up.",
        "Book your next routine check at the desk so you do not have to think about it later."
      ]
    },
    "ko": {
      "T": "가벼운 진료 전 긴장 — 2줄 질문 메모만 챙겨도 훨씬 든든합니다",
      "D": "핵심 질문 2가지만 메모해 가면 진료실에서 당황하지 않고 필요한 답을 명확히 얻어 나올 수 있습니다.",
      "S": "\"미루지 않고 정기 점검을 챙기는 건 나를 아끼는 가장 현명한 행동이야.\"",
      "L": [
        "서두르다 맥박이 뛰지 않도록 10분 여유 있게 도착하세요.",
        "진료 마무리 전 \"제가 가장 기억해야 할 핵심 1~2가지만 다시 짚어주실 수 있을까요?\"라고 물어보세요.",
        "다음 정기 검진은 데스크에서 미리 예약해 두어 나중의 결정 피로를 없애세요."
      ]
    },
    "zh": {
      "T": "轻度诊前紧张 — 备好2行问题小清单防忘词",
      "D": "把最关键的问题写下来，就能卸下靠脑子硬记的压力，带着明确后续方案走出诊室。",
      "S": "“按时来做常规健康检查，是对自己平静而稳重的照顾。”",
      "L": [
        "比预约早到10分钟，避免一路赶路拉高心率。",
        "临结束前问一句：“我最需要记住的1–2个重点注意事项是什么？”",
        "趁在前台顺手定好下次复查时间，免得拖回家又纠结。"
      ]
    },
    "ja": {
      "T": "軽い診察緊張 — 2行質問チェックリストを持参して記憶負担ゼロへ",
      "D": "一番聞きたい項目を紙かスマホに書いておけば緊張して忘れる心配がなくなり、次のステップを明確にして帰れます。",
      "S": "「定期健診に足を運ぶことは、自分自身への落ち着いた敬意。」",
      "L": [
        "駆け足で心拍数が上がらないよう予約10分前には到着する。",
        "終わりに「これだけは覚えておくべき1〜2つの要点は何ですか？」と確認する。",
        "次回予約は帰宅して先送りせず、会計時にその場で取ってしまう。"
      ]
    },
    "de": {
      "T": "Leichtes Bauchkribbeln — 2-Zeilen-Checkliste mitbringen",
      "D": "Aufgeschriebene Fragen nehmen den Erinnerungsdruck und sichern klare nächste Schritte.",
      "S": "„Zur Vorsorge zu gehen ist ruhige Selbstachtung.“",
      "L": [
        "10 Min früher ankommen, damit Hektik nicht den Puls treibt.",
        "Am Ende fragen: „Was sind die 1–2 wichtigsten Punkte für mich?“",
        "Den nächsten Kontrolltermin gleich an der Rezeption mitbuchen."
      ]
    },
    "fr": {
      "T": "Appréhension légère — Emportez votre mini-liste de 2 questions",
      "D": "Écrire vos priorités libère la mémoire et assure de repartir avec des suites claires.",
      "S": "« Prendre soin de sa santé préventive est un geste de calme respect de soi. »",
      "L": [
        "Arrivez 10 min en avance pour ne pas courir ni monter en pression.",
        "Demandez avant de partir : « Quels sont les 1 à 2 points clés à retenir ? »",
        "Fixez le prochain rendez-vous de suivi directement au secrétariat."
      ]
    },
    "es": {
      "T": "Cosquilleo manejable — Lleva lista breve de 2 líneas",
      "D": "Tener tus preguntas escritas quita presión de memoria y garantiza salir con claridad.",
      "S": "\"Cuidar mi salud preventiva con revisiones regulares es autorespeto tranquilo.\"",
      "L": [
        "Llega 10 minutos antes para evitar prisas al registrarte.",
        "Pregunta al cierre: \"¿Cuáles son los 1–2 puntos clave que debo recordar?\".",
        "Deja agendado el siguiente control al salir para olvidarte del trámite."
      ]
    },
    "pt": {
      "T": "Friozinho controlável — Leve checklist de 2 linhas no celular",
      "D": "Anotar as dúvidas principais tira o peso da memória e evita sair com perguntas faltando.",
      "S": "\"Comparecer aos exames de rotina é um gesto calmo de cuidado comigo.\"",
      "L": [
        "Chegue 10 minutos antes para não entrar com adrenalina de corrida.",
        "Pergunte no fechamento: \"Quais são os 1–2 pontos principais para eu lembrar?\".",
        "Já agende o próximo retorno na saída para não precisar pensar nisso depois."
      ]
    }
  },
  "high": {
    "en": {
      "T": "Calm Preventive Care Mindset — Proactive & Grounded",
      "D": "You treat checkups as routine maintenance rather than emergencies. Keep using clear written notes to get maximum value from every visit.",
      "S": "\"Information brings clarity and calm action.\"",
      "L": [
        "Keep an updated one-page list of medications/dates in your private notes.",
        "Take a calm breath and appreciate completing your preventive care.",
        "Treat yourself to a nice post-appointment break."
      ]
    },
    "ko": {
      "T": "안정적인 건강 관리 태도 — 차분하고 주도적으로 잘 챙기고 있습니다",
      "D": "병원 방문을 위기가 아닌 정기 점검으로 담담하게 대하고 계십니다. 지금처럼 간결한 질문 메모 습관을 유지하세요.",
      "S": "\"정확한 확인이 막연한 걱정보다 훨씬 큰 안심을 준다.\"",
      "L": [
        "복용 중인 영양제·약과 최근 검진 날짜를 개인 메모 한 페이지에 유지하세요.",
        "건강을 챙긴 스스로를 가볍게 칭찬하며 하루를 이어 가세요.",
        "진료 후 짧은 휴식과 수분 보충을 챙기세요."
      ]
    },
    "zh": {
      "T": "从容预防保健心态 — 主动而踏实",
      "D": "你把体检看作日常保养而非危机事件，继续用清晰笔记提升每次沟通效率。",
      "S": "“信息清晰，就能带来从容笃定的行动。”",
      "L": [
        "私密备忘里维护一页常用药/检查日期极简清单。",
        "深呼吸一口气，肯定自己按时照顾身体的行动力。",
        "看完诊给自己留一小段舒心的休息时间。"
      ]
    },
    "ja": {
      "T": "落ち着いた予防ケア意識 — 主体的で安定",
      "D": "定期健診を緊急事態ではなく日常メンテナンスとして受け止められています。メモ活用でさらに質を高めましょう。",
      "S": "「明確な情報が、落ち着きと的確な行動をもたらす。」",
      "L": [
        "服用薬や検査日の1ページメモをプライベートに更新し続ける。",
        "健康管理を完了した自分をしっかり肯定する。",
        "受診後のホッとする休憩時間を楽しむ。"
      ]
    },
    "de": {
      "T": "Gelassene Vorsorge-Haltung — Aktiv & geerdet",
      "D": "Du siehst Checks als Routinepflege statt Notfall. Nutze weiter klare Notizen.",
      "S": "„Klarheit bringt Ruhe und besonnenes Handeln.“",
      "L": [
        "Aktuelle Medikamenten-/Terminliste privat aktuell halten.",
        "Sich bewusst über erledigte Vorsorge freuen.",
        "Danach eine schöne Pause genießen."
      ]
    },
    "fr": {
      "T": "Esprit prévention serein — Proactif et posé",
      "D": "Vous voyez les bilans comme un entretien naturel plutôt qu’une alerte.",
      "S": "« Des repères clairs apportent calme et action juste. »",
      "L": [
        "Gardez une fiche privée à jour de vos traitements et dates clés.",
        "Savourez d’avoir accompli votre suivi santé.",
        "Offrez-vous une pause agréable après la visite."
      ]
    },
    "es": {
      "T": "Enfoque sereno de cuidado preventivo — Ordenado y tranquilo",
      "D": "Ves los controles como mantenimiento rutinario, no emergencias. Sigue usando notas concisas.",
      "S": "\"La información clara trae tranquilidad y acción serena.\"",
      "L": [
        "Guarda en tus notas privadas una lista actualizada de medicamentos o fechas.",
        "Respira profundo y valora haber cumplido con tu chequeo.",
        "Regálate una pausa amable tras la visita."
      ]
    },
    "pt": {
      "T": "Postura tranquila de prevenção — Organizado e sereno",
      "D": "Você trata check-ups como manutenção comum, sem alarme desnecessário.",
      "S": "\"Informação traz clareza e ação tranquila.\"",
      "L": [
        "Mantenha numa nota privada a lista atual de medicações e exames.",
        "Respire fundo e comemore ter cumprido seu cuidado preventivo.",
        "Curta uma pausa leve depois do atendimento."
      ]
    }
  }
};

  var STORAGE_KEY = "dopabrain_clinic_appointment_calm_v1";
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
      window.gtag('event', "clinic_appointment_calm_complete", {
        tool_slug: "health-checkup-appointment-calm",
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
      var shareUrl = "https://dopabrain.com/portal/tools/health-checkup-appointment-calm.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
      }
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute();
      var tObj = pickTier(res.tier);
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "health-checkup-appointment-calm",
        filename: "dopabrain-health-checkup-appointment-calm-card.png",
        badge: t('kicker'),
        headline: tObj.T,
        subtitle: t('meterLabel') + ': ' + res.pct + '%',
        metrics: [
          { label: t('cardIdxLabel') || 'Index', value: res.pct + '%' },
          { label: t('cardModeLabel') || 'Mode', value: res.band.toUpperCase() }
        ],
        quote: tObj.S,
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
