/* Dental & Medical Appointment Calm & Control Kit
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "Dental & Medical Appointment Calm & Control Kit | DopaBrain",
    "metaDesc": "Putting off dental cleanings or doctor visits because the waiting room makes your heart race? Audit 5 chair-anxiety triggers locally and prepare a simple hand-signal script that restores control.",
    "kicker": "ANXIETY RELIEF • DENTAL & MEDICAL VISIT CALM KIT",
    "heroTitle": "Dental & Medical Appointment Calm & Control Kit",
    "heroLead": "Putting off dental cleanings or doctor visits because the waiting room makes your heart race? Audit 5 chair-anxiety triggers locally and prepare a simple hand-signal script that restores control.",
    "chip1": "5 Visit Triggers",
    "chip2": "Hand-Signal Script",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • CHECK YOUR APPOINTMENT ANXIETY TRIGGERS (1 = CALM, 5 = HIGH FEAR)",
    "step1Title": "What part of dental or medical appointments spikes tension most?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: One calm request I will share with the clinician at check-in (100% local):",
    "ctaBtn": "Build My Appointment Calm & Control Card",
    "resultBadge": "STEP 2 • YOUR APPOINTMENT CALM & CONTROL PROTOCOL",
    "noteTitle": "My Check-In Comfort Request",
    "meterLabel": "Appointment Calm Readiness",
    "scriptTitle": "Clear 2-Line Clinician Hand-Signal Script",
    "stepsTitle": "3 Evidence-Backed Ways to Stay Grounded in the Chair",
    "stickyTitle": "Want to map how your nervous system handles anticipatory worry?",
    "stickySub": "Take the free Anxiety Type Test next",
    "stickyBtn": "Anxiety Test →",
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
    "title": "치과·병원 진료 불안 진정 & 중단 신호 준비 키트 | DopaBrain",
    "metaDesc": "치과 의자나 병원 대기실만 떠올려도 심장이 뛰고 예약을 미루게 되나요? 5가지 진료 불안 요소를 점검하고 통제감을 되찾는 손신호·사전 요청 스크립트를 준비하세요.",
    "kicker": "불안 완화 · 치과·병원 진료 공포 진정 & 손신호 준비 키트",
    "heroTitle": "치과·병원 진료 불안 진정 & 중단 신호 준비 키트",
    "heroLead": "치과 의자나 병원 대기실만 떠올려도 심장이 뛰고 예약을 미루게 되나요? 5가지 진료 불안 요소를 점검하고 통제감을 되찾는 손신호·사전 요청 스크립트를 준비하세요.",
    "chip1": "5가지 진료 불안",
    "chip2": "손신호·요청 대본",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 병원·치과 방문 시 가장 긴장되는 요소 점검 (1 = 편안, 5 = 극도 긴장)",
    "step1Title": "치과·병원 진료에서 긴장을 가장 크게 올리는 순간은?",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
    "inputLabel": "선택: 진료 시작 전 의료진에게 미리 부탁할 1줄 요청 (100% 로컬):",
    "ctaBtn": "내 진료실 안심·통제 카드 보기",
    "resultBadge": "2단계 • 진료실 통제감 회복 안심 프로토콜",
    "noteTitle": "진료 전 의료진 전달 요청 1줄",
    "meterLabel": "진료실 평온 준비도",
    "scriptTitle": "진료 전 편하게 말하는 2줄 손신호 요청 멘트",
    "stepsTitle": "진료 의자에서 몸과 마음을 진정시키는 3가지 방법",
    "stickyTitle": "예기 불안 패턴을 무료 2분 불안 유형 테스트로 확인해 볼까요?",
    "stickySub": "무료 2분 불안 유형 테스트 바로가기",
    "stickyBtn": "불안 유형 →",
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
    "title": "看牙医与就医恐惧缓解 & “左手举手叫停”控制权卡片 | DopaBrain",
    "heroTitle": "看牙医与就医恐惧缓解 & 举手控制权卡片",
    "heroLead": "躺上治疗椅张不开嘴特别没安全感？心理研究发现恐惧来源是“失去暂停控制权”。在本地备好提前给医生看的“举左手就停”2句沟通脚本，安心完成预防检查。",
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
    "metaDesc": "每次一进牙科诊所或医院候诊室就心慌腿软，结果把洗牙体检一拖再拖？本地检查5大看诊焦虑触发点，备好瞬间重掌控制权的“2句举手暂停协议”。",
    "kicker": "就医舒压 • 牙科与医院看诊焦虑控制权卡",
    "chip1": "5大看诊恐惧",
    "chip2": "举手叫停脚本",
    "step1Badge": "第 1 步 • 评估看牙或就医时令你心跳加速的触发点（1 = 平静，5 = 极恐惧）",
    "step1Title": "在牙科或医院就诊全过程里，哪个环节最拉紧你的神经？",
    "step1Sub": "全部评估与个人就诊舒适请求100%保留本地浏览器，隐私绝不泄露。",
    "inputLabel": "选填：我准备签到来见医生前先开口说清楚的1个小要求（100%本地）：",
    "ctaBtn": "生成我的看诊稳心与控制权沟通卡",
    "resultBadge": "第 2 步 • 你的看诊安全感与手势沟通协议",
    "noteTitle": "看诊前先跟医生对齐的舒适小要求",
    "meterLabel": "就诊现场从容掌控度",
    "scriptTitle": "坐上椅子前温和又清晰的 2 句“举手暂停约定”脚本",
    "stepsTitle": "在治疗椅上瞬间让身体松弛不僵硬的3个科学动作",
    "stickyTitle": "想测一测自己的神经系统面对“未知预感担忧”时的反应模式吗？",
    "stickySub": "体验免费焦虑倾向测试",
    "stickyBtn": "焦虑测试 →"
  },
  "ja": {
    "title": "歯医者・病院の診察不安緩和＆「左手ストップ合図」カード | DopaBrain",
    "heroTitle": "歯科・病院の不安緩和＆左手ストップ合図キット",
    "heroLead": "治療台の上で口を開けて動かなくなる怖さの正体は「自分の意思で止められない感覚」です。5つの緊張要因をローカル点検し、先生に事前伝える2行カードを用意します。",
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
    "metaDesc": "歯科治療や病院の待合室を思うと心臓がドキドキして受診を先延ばしにしていませんか？5つの診察不安を点検し、すぐ主導権を取り戻せる「左手ポーズ合図」の2行を準備します。",
    "kicker": "受診の安心 • 歯科・病院不安コントロールキット",
    "chip1": "5つの受診不安",
    "chip2": "左手合図スクリプト",
    "step1Badge": "STEP 1 • 診察・治療時の不安トリガーを評価（1 = 平気、5 = 強い恐怖）",
    "step1Title": "歯医者や病院の受診で、いちばん体が強ばってしまうのはどの瞬間ですか？",
    "step1Sub": "回答や医師への一言メモはブラウザ内にのみ保存され外部へ送信されません。",
    "inputLabel": "任意：診察が始まる前にスタッフ・医師へそっと伝える1つの希望（100% ローカル）：",
    "ctaBtn": "診察室の安心・コントロールカードを作る",
    "resultBadge": "STEP 2 • 主導権を取り戻す歯科・病院安心プロトコル",
    "noteTitle": "受付・診察前に伝える安心リクエスト",
    "meterLabel": "受診時の落ち着き準備度",
    "scriptTitle": "治療前に気軽に伝えられる2行の左手ポーズ依頼文",
    "stepsTitle": "診察台に座ったまま心拍と肩の力を抜く3つの方法",
    "stickyTitle": "予期不安に神経がどう反応しやすいか無料診断で確認してみませんか？",
    "stickySub": "無料の不安タイプ診断を試す",
    "stickyBtn": "不安診断 →"
  },
  "es": {
    "title": "Kit de Calma y Control en Citas Dentales y Médicas | DopaBrain",
    "metaDesc": "¿Postergas limpiezas dentales o controles médicos porque la sala de espera acelera tu corazón? Audita 5 miedos del sillón y lleva un guion sencillo de señal con la mano.",
    "kicker": "ALIVIO DE ANSIEDAD • VISITAS DENTALES Y MÉDICAS",
    "heroTitle": "Kit de Calma y Control en Consultas Dentales y Médicas",
    "heroLead": "¿Evitas controles médicos o dentales por miedo a sentirte atrapado o tenso en la silla? Mapea 5 detonantes localmente y acuerda una señal de pausa con la mano.",
    "chip1": "5 Detonantes en consulta",
    "chip2": "Guion señal con mano",
    "chip3": "100% Privado (local)",
    "step1Badge": "PASO 1 • MIDE QUÉ TE GENERA MÁS TENSIÓN ANTES DE ENTRAR (1 = CALMO, 5 = TEMOR)",
    "step1Title": "¿Qué parte de la cita dental o médica dispara más nervios?",
    "step1Sub": "Tus datos permanecen 100% en tu navegador local.",
    "inputLabel": "Opcional: Un pedido breve de comodidad que diré al llegar a consulta (100% local):",
    "ctaBtn": "Crear mi tarjeta de calma y control en consulta",
    "resultBadge": "PASO 2 • TU PROTOCOLO DE CALMA Y CONTROL EN CONSULTA",
    "noteTitle": "Mi pedido breve de comodidad al entrar",
    "meterLabel": "Preparación serena para la cita",
    "scriptTitle": "Guion claro de 2 líneas para acordar señal de pausa",
    "stepsTitle": "3 formas respaldadas para mantener la calma en la camilla",
    "stickyTitle": "¿Quieres entender cómo maneja tu sistema nervioso la ansiedad anticipatoria?",
    "stickySub": "Haz el Test gratuito de Tipo de Ansiedad",
    "stickyBtn": "Test de ansiedad →",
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
    "title": "Kit de Calma e Controle em Consultas Dentárias e Médicas | DopaBrain",
    "metaDesc": "Adiando limpeza dentária ou consulta médica porque a sala de espera acelera o coração? Mapeie 5 gatilhos e leve um combinado simples de sinal com a mão.",
    "kicker": "ALÍVIO DE ANSIEDADE • CONSULTAS MÉDICAS E ODONTO",
    "heroTitle": "Kit de Calma e Controle em Consultas Dentárias e Médicas",
    "heroLead": "Evitando dentista ou check-up por receio de perder o controle na cadeira? Audite 5 gatilhos localmente e combine um sinal de pausa imediata com a mão esquerda.",
    "chip1": "5 Gatilhos na consulta",
    "chip2": "Sinal de pausa",
    "chip3": "100% Privado (local)",
    "step1Badge": "PASSO 1 • AVALIE O QUE MAIS DÁ NERVOSO NA CONSULTA (1 = CALMO, 5 = MEDO ALTO)",
    "step1Title": "Que parte da consulta médica ou odontológica dispara mais tensão?",
    "step1Sub": "Tudo permanece 100% privado no navegador local.",
    "inputLabel": "Opcional: Um pedido tranquilo que farei ao profissional na entrada (100% local):",
    "ctaBtn": "Gerar meu cartão de calma e controle",
    "resultBadge": "PASSO 2 • SEU PROTOCOLO DE CALMA NA CONSULTA",
    "noteTitle": "Meu pedido de conforto combinado",
    "meterLabel": "Prontidão calma para a consulta",
    "scriptTitle": "Roteiro de 2 linhas para combinar sinal de pausa",
    "stepsTitle": "3 recursos práticos para ficar aterrado na cadeira",
    "stickyTitle": "Quer mapear como seu sistema nervoso lida com ansiedade antecipatória?",
    "stickySub": "Faça gratuitamente o Teste de Tipo de Ansiedade",
    "stickyBtn": "Tipo de ansiedade →",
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
    "title": "Zahnarzt- & Arzttermin ohne Panik: Handzeichen-Kit | DopaBrain",
    "heroTitle": "Zahnarzt- & Arzttermin Ruhe- & Handzeichen-Kit",
    "heroLead": "Auf dem Behandlungsstuhl ausgeliefert fühlen? Forschung zeigt: Die größte Angst entsteht durch gefühlten Kontrollverlust. Kläre vorab in 2 Sätzen dein Linke-Hand-Stopp-Signal.",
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
    "metaDesc": "Zahnreinigung oder Arztbesuch immer wieder aufgeschoben, weil im Wartezimmer das Herz rast? Prüfe 5 Praxis-Ängste lokal & vereinbare dein klares Handzeichen-Skript.",
    "kicker": "PRAXIS-RUHE • ZAHNARZT- & ARZT-KONTROLL-KIT",
    "chip1": "5 Praxis-Trigger",
    "chip2": "Handzeichen-Skript",
    "step1Badge": "SCHRITT 1 • TERMIN-ANGST PRÜFEN (1 = RUHIG, 5 = STARKE ANGST)",
    "step1Title": "Was treibt beim Zahnarzt- oder Arztbesuch deinen Puls am stärksten hoch?",
    "step1Sub": "Alle Eingaben bleiben zu 100 % privat und lokal in deinem Browser.",
    "inputLabel": "Optional: Eine ruhige Bitte für die Anmeldung oder Ärztin vor dem Start (100 % lokal):",
    "ctaBtn": "Meine Praxis-Ruhekarte bauen",
    "resultBadge": "SCHRITT 2 • DEIN PRAXIS-KONTROLL- & RUHEPROTOKOLL",
    "noteTitle": "Meine klare Bitte vor Behandlungsbeginn",
    "meterLabel": "Behandlungs-Gelassenheit",
    "scriptTitle": "Klares 2-Zeilen-Handzeichen-Skript fürs Team",
    "stepsTitle": "3 wissenschaftlich bewährte Erdungen direkt auf dem Stuhl",
    "stickyTitle": "Willst du verstehen, wie dein Nervensystem auf Erwartungsangst reagiert?",
    "stickySub": "Kostenlosen Angsttyp-Test machen",
    "stickyBtn": "Angsttyp-Test →"
  },
  "fr": {
    "title": "Apaiser l’Anxiété Dentiste & Médecin : Kit Signal de Pause | DopaBrain",
    "heroTitle": "Kit Calme Dentiste & Rendez-vous Médical",
    "heroLead": "La peur sur le fauteuil vient surtout du sentiment de perte de contrôle. Repérez 5 déclencheurs en local et convenez en 2 phrases d’un signal simple de main gauche.",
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
    "metaDesc": "Vous repoussez détartrage ou bilan médical à cause du cœur qui s’emballe en salle d’attente ? Auditez 5 freins en local et préparez votre script de signal de pause.",
    "kicker": "CALME SOINS • KIT DENTISTE & MÉDECIN",
    "chip1": "5 déclencheurs soins",
    "chip2": "Script main gauche",
    "step1Badge": "ÉTAPE 1 • ÉVALUER LES PEURS DE CONSULTATION (1 = CALME, 5 = FORTE PEUR)",
    "step1Title": "Quel moment du rendez-vous médical ou dentaire tend le plus votre corps ?",
    "step1Sub": "Vos notes restent 100 % privées et locales dans votre navigateur.",
    "inputLabel": "Optionnel : Une demande simple à glisser au praticien dès l’accueil (100 % local) :",
    "ctaBtn": "Créer ma fiche calme & contrôle",
    "resultBadge": "ÉTAPE 2 • VOTRE PROTOCOLE DE MAÎTRISE EN CABINET",
    "noteTitle": "Ma demande de confort à l’accueil",
    "meterLabel": "Sérénité en consultation",
    "scriptTitle": "Script en 2 phrases pour convenir du signal de pause",
    "stepsTitle": "3 gestes prouvés pour rester ancré sur le fauteuil",
    "stickyTitle": "Explorer comment votre système nerveux réagit à l’anticipation ?",
    "stickySub": "Faire le test gratuit Type d’Anxiété",
    "stickyBtn": "Test Anxiété →"
  },
  "ru": {
    "title": "Набор спокойствия перед визитом к стоматологу и врачу | DopaBrain",
    "heroTitle": "Набор спокойствия перед визитом к стоматологу и врачу",
    "heroLead": "Подготовьте сигнал паузы рукой и спокойный скрипт для уверенности в кресле.",
    "back": "← Wellness Lab"
  },
  "hi": {
    "title": "डेंटल और मेडिकल विज़िट शांत नियंत्रण किट | DopaBrain",
    "heroTitle": "डेंटल और मेडिकल विज़िट शांत नियंत्रण किट",
    "heroLead": "क्लिनिक की घबराहट कम करने के लिए हैंड-सिग्नल स्क्रिप्ट और शांत तैयारी बनाएं।",
    "back": "← Wellness Lab"
  },
  "id": {
    "title": "Kit Tenang & Kontrol Kunjungan Dokter/Gigi | DopaBrain",
    "heroTitle": "Kit Tenang & Kontrol Kunjungan Dokter/Gigi",
    "heroLead": "Siapkan sinyal jeda tangan dan skrip tenang untuk meredakan cemas di ruang periksa.",
    "back": "← Wellness Lab"
  },
  "tr": {
    "title": "Diş ve Doktor Randevusu Sakinlik ve Kontrol Kiti | DopaBrain",
    "heroTitle": "Diş ve Doktor Randevusu Sakinlik ve Kontrol Kiti",
    "heroLead": "Doktorla el durdurma işareti ve nefes planı hazırlayarak koltuk kaygısını azaltın.",
    "back": "← Wellness Lab"
  }
};

  var AXES = [
  {
    "id": "loss_of_control",
    "en": "Feeling Trapped in the Chair — Fear of not being able to speak or pause during procedures",
    "ko": "통제감 상실 공포 — 의자에 누워 말을 못 하거나 멈출 수 없을 것 같은 두려움",
    "zh": "椅子上动弹不得的失控恐慌——害怕嘴巴被占用时无法说话或叫停操作",
    "ja": "治療台の無力感——口を開けて動けず「止めて」と言えなくなることへの恐怖",
    "de": "Kontrollverlust im Stuhl: Angst, während der Behandlung nicht sprechen oder stoppen zu können",
    "fr": "Perte de contrôle sur le fauteuil : craindre de ne plus pouvoir parler ni stopper",
    "es": "Sensación de estar atrapado — Temor a no poder hablar o detener un paso en medio",
    "pt": "Sensação de preso na cadeira — Medo de não conseguir falar nem pausar o procedimento"
  },
  {
    "id": "sensory_sounds",
    "en": "Drill Sounds & Bright Lights — Sensory overload from clinic smells, lights, or instruments",
    "ko": "소리·조명 과자극 — 치과 기계음·밝은 조명·소독약 냄새에 몸이 굳음",
    "zh": "高速涡轮牙钻刺耳声、强刺眼顶灯与消毒水味导致的感官过载紧绷",
    "ja": "機械音・眩しいライト・薬品の匂いによる感覚過負荷で体が強ばる",
    "de": "Bohrer-Geräusche, grelle Lampe & Praxisgeruch lösen sensorische Überlastung aus",
    "fr": "Surcharge sensorielle due aux bruits d’instruments, lumière vive et odeurs cliniques",
    "es": "Ruidos agudos y luces intensas — Sobrecarga por olores clínicos, lámpara o vibración",
    "pt": "Barulho e luz forte — Sobrecarga com cheiro clínico, refletor ou motorzinho"
  },
  {
    "id": "judgment_shame",
    "en": "Fear of Being Scolded — Worrying the dentist/doctor will judge me for waiting so long",
    "ko": "혼날까 봐 두려움 — 오래 미뤘다고 의료진에게 타박받을 것 같은 위축감",
    "zh": "怕被医护训斥羞愧心理——担心医生数落自己这么久才来检查没照顾好身体",
    "ja": "「なぜもっと早く来なかった」と医師に叱られるのではという恥ずかしさ・萎縮",
    "de": "Angst vor Tadel: Sorge, wegen langem Aufschieben gerügt zu werden",
    "fr": "Peur du reproche : redouter d’être sermonné d’avoir autant attendu avant de consulter",
    "es": "Miedo al regaño — Temer que el dentista o médico juzgue haber tardado en ir",
    "pt": "Receio de bronca — Medo de julgamento por ter demorado tanto tempo para voltar"
  },
  {
    "id": "waiting_room_spike",
    "en": "Waiting-Room Anticipation — Heart pounding and worst-case imagining before my name is called",
    "ko": "대기실 예기 불안 — 이름 불리기 전부터 최악의 상상을 하며 심장이 뜀",
    "zh": "候诊区干坐越想越慌——还没喊到自己名字就已经脑补出最坏疼痛场景",
    "ja": "待合室での予期不安——名前を呼ばれる前から最悪の痛みを想像して動悸がする",
    "de": "Wartezimmer-Herzrasen und Katastrophen-Kopfkino schon vor dem Aufruf",
    "fr": "Montée d’adrénaline en salle d’attente à imaginer le pire avant d’être appelé",
    "es": "Espera anticipatoria — Corazón acelerado en la sala antes de que llamen tu nombre",
    "pt": "Espera na recepção — Coração disparado e piores cenários antes de chamarem seu nome"
  },
  {
    "id": "pain_catastrophize",
    "en": "Surprise-Pain Fear — Tensing every muscle waiting for sudden sharp discomfort",
    "ko": "갑작스런 통증 경계 — 언제 아플지 몰라 온몸에 힘을 주고 숨을 참음",
    "zh": "防备突发尖锐疼痛——浑身肌肉死绷并屏住呼吸等待不知何时刺来的一下痛感",
    "ja": "突然の痛みへの警戒——いつ痛むか分からず全身に力を入れて呼吸を止めてしまう",
    "de": "Schmerz-Erwartungsstarre: jeden Muskel anspannen und auf den plötzlichen Stich warten",
    "fr": "Anticipation douloureuse : crisper tout le corps en bloquant le souffle dans l’attente d’un pic",
    "es": "Tensión por dolor sorpresa — Contraer todo el cuerpo esperando una molestia repentina",
    "pt": "Medo de dor surpresa — Travar todos os músculos esperando uma fisgada repentina"
  }
];

  var TIERS = {
  "low": {
    "en": {
      "T": "High Clinic Anxiety — Pre-Agree a Left-Hand Pause Signal + Bring Earbuds & Sunglass Tint",
      "D": "Clinical dental-anxiety studies show the #1 fear reducer is perceived control: agreeing on a simple \"raise left hand = immediate pause\" cue and asking for \"tell-show-do\" narration drops chair distress dramatically.",
      "S": "\"Hi, I get pretty nervous at appointments—would you mind briefly telling me each step before you do it, and pausing for a breath if I raise my left hand?\"",
      "L": [
        "Agree on the Left-Hand Pause Signal BEFORE reclining so your nervous system knows you have brakes.",
        "Bring earbuds/podcast or calming audio (ask if one earbud is okay) and request sunglasses against bright overhead lamps.",
        "In the chair, unclench your toes and drop your shoulders on every slow nasal exhale."
      ]
    },
    "ko": {
      "T": "진료 불안 높음 — 왼손 중단 신호 사전 합의 + 이어폰·단계별 설명 요청이 핵심입니다",
      "D": "치과 불안 임상 연구에서 긴장을 가장 크게 낮추는 요소는 \"통제감\"입니다. 시작 전 \"왼손을 들면 바로 잠깐 멈춰 주세요\"와 \"다음 단계를 미리 말씀해 주세요\"만 합의해도 공포가 절반 이하로 줄어듭니다.",
      "S": "\"안녕하세요, 제가 진료를 많이 긴장하는 편이라 다음 단계를 짧게 먼저 알려 주시고, 제가 왼손을 들면 잠깐 숨 돌리게 멈춰 주실 수 있을까요?\"",
      "L": [
        "의자가 젖혀지기 전에 \"왼손 들기 = 즉시 잠깐 멈춤\" 신호를 미리 합의해 브레이크를 확보하세요.",
        "가능하면 한쪽 이어폰으로 잔잔한 오디오를 듣고, 눈부신 조명이 부담되면 선글라스·눈가림을 요청하세요.",
        "진료 중에는 발가락 힘을 풀고 코로 천천히 내쉴 때마다 어깨를 툭 떨어뜨리세요."
      ]
    },
    "zh": {
      "T": "高度看诊恐惧——躺下前先约“举左手暂停信号” + 带耳机和遮光墨镜",
      "D": "临床牙科焦虑研究一再确认：降低恐怖感的头号因子是“主观掌控感”！提前商量好“只要举左手就立刻停顿休息”、并请医生顺便做一两句“Tell-Show-Do 预告讲解”，椅上痛苦焦躁会断崖下跌。",
      "S": "“您好，我平时看诊比较紧张——能不能每一步操作前先跟我轻声说一句，而且如果我举起左手，您就暂停几秒让我喘口气好吗？”",
      "L": [
        "在椅子还没放平放倒【之前】就亲口定好“举左手暂停暗号”，让神经系统知道车上有刹车",
        "问清能不能戴一只耳机听舒缓播客或白噪音，并请护目镜/带墨镜挡住刺眼手术灯",
        "坐上椅子后每一下鼻子慢呼气时，故意彻底松开十根脚趾和垮下双肩"
      ]
    },
    "ja": {
      "T": "受診恐怖が強め——倒す前に「左手ストップ合図」を合意＋片耳イヤホン＆色付きメガネ",
      "D": "歯科不安研究で最大の恐怖緩和因子と証明されているのは「自分で制御できる感覚（知覚されたコントロール）」です。「左手を上げたらすぐ止まる」合意と事前一言説明だけで恐怖は大幅に下がります。",
      "S": "「緊張しやすい方なので、始める前に手順をひと言教えていただき、もし私が左手を上げたら一呼吸おいて休ませていただけますか？」",
      "L": [
        "治療台を倒す【前に】「左手を上げたら一時停止」の合図を約束して脳にブレーキの存在を知らせる",
        "片耳イヤホンで落ち着いた音楽を聴いてよいか確認し、眩しいライト対策にサングラスやタオルをお願いする",
        "椅子に座ったら鼻からゆっくり息を吐くたびに、足の指の力と肩の力を意識的に抜く"
      ]
    },
    "de": {
      "T": "Starke Praxis-Angst — Linke-Hand-Stopp vorab klären + Kopfhörer & getönte Brille mitbringen",
      "D": "Klinische Zahnarztangst-Studien belegen: Der stärkste Angstsenker ist gefühlte Kontrolle. Ein simples „Linke Hand heben = sofortige Pause“ plus kurzes Vorab-Erklären („Tell-Show-Do“) senkt Stuhlstress drastisch.",
      "S": "„Hallo, ich bin bei Terminen ziemlich nervös — könnten Sie mir jeden Schritt kurz vorher ansagen und kurz pausieren, falls ich meine linke Hand hebe?“",
      "L": [
        "Das Linke-Hand-Stoppsignal festlegen, BEVOR der Stuhl zurückgefahren wird — dein System weiß, es gibt Bremsen",
        "Einen Kopfhörer mit ruhigem Podcast/Musik nutzen (kurz fragen) & Sonnenbrille gegen das grelle Licht tragen",
        "Im Stuhl bei jedem langsamen Ausatmen durch die Nase bewusst Zehen und Schultern locker lassen"
      ]
    },
    "fr": {
      "T": "Forte anxiété médicale — Convenez du signal main gauche avant + écouteur & lunettes teintées",
      "D": "Les études cliniques montrent que le premier réducteur de peur au cabinet est le sentiment de contrôle : fixer avant l’allongement « main gauche levée = pause immédiate » et demander d’annoncer chaque geste fait chuter le stress.",
      "S": "« Bonjour, je suis assez anxieux en rendez-vous : pourriez-vous m’annoncer brièvement chaque geste avant de le faire et marquer une pause si je lève la main gauche ? »",
      "L": [
        "Convenir du signal « main gauche = pause » AVANT d’incliner le fauteuil pour rassurer votre système nerveux",
        "Apporter un écouteur (avec accord) pour un audio familier et des lunettes teintées contre la lampe",
        "Sur le fauteuil, relâcher volontairement orteils et épaules à chaque lente expiration nasale"
      ]
    },
    "es": {
      "T": "Ansiedad clínica alta — Pacta señal con mano izquierda + lleva auriculares y gafas",
      "D": "Estudios en ansiedad odontológica muestran que el mayor reductor de miedo es el control percibido: acordar \"si levanto la mano izquierda paramos un segundo\" y pedir explicación paso a paso baja mucho la tensión.",
      "S": "\"Hola, suelo ponerme bastante nervioso en las consultas: ¿le importaría avisarme brevemente antes de cada paso y hacer una pausa para respirar si levanto la mano izquierda?\"",
      "L": [
        "Acuerda la señal de pausa con mano izquierda ANTES de reclinar la camilla para sentir freno real.",
        "Lleva auriculares con música o pódcast suave (pregunta si puedes usar uno) y gafas para la luz fuerte.",
        "En el sillón, suelta los dedos de los pies y baja los hombros en cada exhalación lenta por la nariz."
      ]
    },
    "pt": {
      "T": "Ansiedade clínica alta — Combine sinal com mão esquerda + leve fones e óculos escuros",
      "D": "Estudos em ansiedade odontológica mostram que o maior redutor de medo é controle percebido: combinar \"se eu levantar a mão esquerda, pausamos na hora\" e pedir narração prévia de cada etapa derruba o estresse na cadeira.",
      "S": "\"Oi, costumo ficar bem nervoso em consultas — tudo bem se você for me avisando antes de cada passo e pausar para eu respirar caso eu levante a mão esquerda?\"",
      "L": [
        "Combine o sinal de pausa com a mão esquerda ANTES de reclinar a cadeira para ter freio real.",
        "Leve fone com áudio calmo (pergunte se pode usar de um lado) e peça óculos escuros contra o refletor.",
        "Na cadeira, solte os dedos dos pés e abaixe os ombros em cada expiração lenta pelo nariz."
      ]
    }
  },
  "mid": {
    "en": {
      "T": "Manageable Jitters — Use Tell-Show-Do Narration & Waiting-Room Breathing",
      "D": "A brief heads-up to your clinician and a calm waiting-room anchor will make the visit smooth.",
      "S": "\"I have a pause signal, I can breathe slowly, and showing up is real self-care.\"",
      "L": [
        "Book morning slots when waiting rooms run closest to schedule.",
        "Skip extra caffeine 3 hours before the visit.",
        "Plan a gentle small reward right afterward."
      ]
    },
    "ko": {
      "T": "가벼운 긴장 — 단계별 설명 요청과 대기실 천천히 내쉬기만으로 충분합니다",
      "D": "의료진에게 미리 한 줄만 전해 두고 대기실에서 호흡을 고르면 훨씬 수월하게 지나갑니다.",
      "S": "\"언제든 멈춤 신호를 보낼 수 있고, 오늘 방문 자체가 내 몸을 지키는 용기다.\"",
      "L": [
        "대기 지연이 적은 오전 시간대 예약을 추천합니다.",
        "진료 3시간 전에는 심박을 올리는 카페인을 줄여 보세요.",
        "진료 직후 나를 위한 작은 보상을 미리 정해 두세요."
      ]
    },
    "zh": {
      "T": "轻度看诊紧张——请医生步骤预告 + 候诊室平稳呼吸锚定",
      "D": "进诊室先温和提一句紧张习惯、再配合上午准点少等待时段，整场体验会平顺得多。",
      "S": "“我手里握着叫停暗号，我能慢慢呼气，鼓起勇气来看诊本身就是珍贵的自我照顾。”",
      "L": [
        "优先预约医院早晨刚开诊少延误的第一个黄金时段",
        "看诊前3小时尽量少碰浓咖啡提神饮品避免人为飙心率",
        "约好诊所出门后给自己安排一份温柔小小的快乐奖励"
      ]
    },
    "ja": {
      "T": "中程度の受診緊張——「事前説明のお願い」＋待合室の呼吸アンカー",
      "D": "スタッフに一言伝えて朝の待ち時間が短い枠を予約するだけで、驚くほどスムーズに終わります。",
      "S": "「合図の約束がある、ゆっくり息が吐ける、受診すること自体が大切なセルフケア。」",
      "L": [
        "待合時間が最もずれにくい午前早めの診療枠を予約する",
        "受診3時間前は心拍を上げるカフェインを控える",
        "診察が終わった直後のためのささやかなご褒美を決めておく"
      ]
    },
    "de": {
      "T": "Leichte Nervosität — Kurze Vorab-Ansage & ruhiges Atmen im Wartezimmer",
      "D": "Ein kurzer Hinweis ans Team plus ein früher Termin machen den Besuch spürbar entspannt.",
      "S": "„Ich habe ein Pausenzeichen, kann ruhig atmen und dieser Termin ist aktive Selbstfürsorge.“",
      "L": [
        "Morgens frühe Termine buchen, wenn Wartezeiten am kürzesten sind",
        "3 Std. vor dem Termin auf extra Koffein verzichten",
        "Eine kleine, freundliche Belohnung direkt für danach einplanen"
      ]
    },
    "fr": {
      "T": "Appréhension gérable — Demandez l’annonce des gestes & respirez en salle d’attente",
      "D": "Prévenir brièvement l’équipe et choisir un créneau matinal fluide suffit souvent à apaiser la visite.",
      "S": "« J’ai un signal de pause, je respire lentement et prendre soin de ma santé est un acte positif. »",
      "L": [
        "Réserver le matin tôt quand les retards en salle d’attente sont minimes",
        "Éviter le café dans les 3h précédant la consultation",
        "Prévoir une petite récompense douce juste après le rendez-vous"
      ]
    },
    "es": {
      "T": "Nervios manejables — Pide narración previa y ancla respiratoria en espera",
      "D": "Avisar con sencillez al profesional y mantener respiración serena en la sala vuelve fluida la visita.",
      "S": "\"Tengo señal de pausa, respiro lento y cuidarme hoy ya es un triunfo.\"",
      "L": [
        "Reserva primeros turnos de la mañana cuando las consultas van puntuales.",
        "Evita cafeína extra 3 horas antes de entrar.",
        "Planea una pequeña recompensa agradable justo después."
      ]
    },
    "pt": {
      "T": "Nervosismo controlável — Peça aviso prévio de etapas e respire na recepção",
      "D": "Um aviso rápido ao profissional e âncora respiratória na sala de espera deixam a ida tranquila.",
      "S": "\"Tenho sinal de pausa, respiro devagar e comparecer já é autocuidado.\"",
      "L": [
        "Marque horários no começo da manhã quando há menos atrasos na espera.",
        "Evite cafeína extra 3 horas antes do atendimento.",
        "Combine uma pequena recompensa leve logo depois da saída."
      ]
    }
  },
  "high": {
    "en": {
      "T": "Calm & Prepared — Steady Routine Preventive Care",
      "D": "You have strong coping strategies for keeping preventive healthcare calm and stress-free.",
      "S": "\"Small routine checkups prevent big surprises.\"",
      "L": [
        "Book your next routine checkup before leaving the front desk.",
        "Keep shoulders relaxed while waiting.",
        "Celebrate prioritizing preventive health."
      ]
    },
    "ko": {
      "T": "차분한 준비 완료 — 건강한 정기 검진 리듬을 잘 지키고 있습니다",
      "D": "정기 검진과 진료를 차분하게 소화할 수 있는 안정적인 대처 전략을 갖추고 있습니다.",
      "S": "\"가벼운 정기 점검이 큰 걱정을 미리 막아 준다.\"",
      "L": [
        "접수처에서 다음 정기 검진 일정을 바로 잡아 두세요.",
        "대기 중 어깨와 턱 힘을 가볍게 풀어 주세요.",
        "건강을 미리 챙긴 스스로를 칭찬해 주세요."
      ]
    },
    "zh": {
      "T": "沉稳有备看诊心态——健康例行预防好习惯",
      "D": "你早已握有成熟实用的应对手段，把定期洗牙与检查当作稳稳守护未来自己的轻松小事。",
      "S": "“定期温和的日常预防检查，帮我把所有大麻烦轻松挡在门外。”",
      "L": [
        "今天离开前台顺手就能把下一次半年常规复查约好",
        "候诊坐着时保持双肩下沉轻盈呼吸",
        "赞赏自己认真把定期预防健康摆在第一位的行动力"
      ]
    },
    "ja": {
      "T": "落ち着いた受診準備——堅実な予防ケア習慣",
      "D": "定期検診を穏やかにこなせる素晴らしい対処力をお持ちです。",
      "S": "「小さな定期チェックが、将来の大きな不安を未然に防いでくれる。」",
      "L": [
        "会計時に次の半年後定期検診をそのまま予約して帰る",
        "待合中も肩の力を抜いた姿勢を保つ",
        "予防ケアを優先できている自分をしっかり労う"
      ]
    },
    "de": {
      "T": "Ruhig & vorbereitet — starke Vorsorge-Routine",
      "D": "Du gehst Vorsorgetermine gelassen und selbstbestimmt an.",
      "S": "„Kleine Routine-Checks verhindern große Überraschungen.“",
      "L": [
        "Den nächsten Kontrolltermin direkt am Empfang festlegen",
        "Beim Warten weiter entspannte Schultern halten",
        "Deine konsequente Gesundheitsvorsorge wertschätzen"
      ]
    },
    "fr": {
      "T": "Calme et préparé — saine routine préventive",
      "D": "Vous abordez vos soins préventifs avec recul et tranquillité.",
      "S": "« De petits bilans réguliers évitent bien des mauvaises surprises. »",
      "L": [
        "Fixer votre prochain contrôle de routine avant de quitter l’accueil",
        "Garder les épaules relâchées pendant l’attente",
        "Vous féliciter de prendre soin de votre santé sans attendre"
      ]
    },
    "es": {
      "T": "Sereno y preparado — Cuidado preventivo constante",
      "D": "Tienes estrategias firmes para sostener tus revisiones médicas sin angustia.",
      "S": "\"Los controles pequeños a tiempo evitan sustos grandes.\"",
      "L": [
        "Deja agendado tu próximo control antes de salir de recepción.",
        "Mantén hombros sueltos mientras esperas turno.",
        "Celebra cuidar tu salud preventiva."
      ]
    },
    "pt": {
      "T": "Calmo e preparado — Rotina preventiva em dia",
      "D": "Você tem ótimos recursos para manter exames e limpezas sem tensão.",
      "S": "\"Revisões pequenas em dia evitam sustos grandes.\"",
      "L": [
        "Já agende o retorno de rotina antes de sair da recepção.",
        "Mantenha os ombros soltos durante a espera.",
        "Comemore priorizar sua saúde preventiva."
      ]
    }
  }
};

  var STORAGE_KEY = "dopabrain_dental_medical_calm_v1";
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
      window.gtag('event', "dental_medical_calm_complete", {
        tool_slug: "dental-medical-visit-calm-kit",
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
      var shareUrl = "https://dopabrain.com/portal/tools/dental-medical-visit-calm-kit.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
      }
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute();
      var tObj = pickTier(res.tier);
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "dental-medical-visit-calm-kit",
        filename: "dopabrain-dental-medical-visit-calm-kit-card.png",
        badge: t('kicker'),
        headline: tObj.T,
        subtitle: t('meterLabel') + ': ' + res.pct + '%',
        metrics: [
          { label: t('cardIdxLabel') || 'Index', value: res.pct + '%' },
          { label: t('cardModeLabel') || 'Mode', value: res.band.toUpperCase() }
        ],
        quote: tObj.S,
        accent: "#14b8a6",
        accent2: "#0ea5e9"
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
