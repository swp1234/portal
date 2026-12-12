/* Needle & Blood-Draw Fear Applied-Tension Calm Kit
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "Needle & Blood-Draw Fear Applied-Tension Calm Kit | DopaBrain",
    "metaDesc": "Feel woozy, cold-sweaty, or faint around blood draws and vaccines? Learn why normal relaxation can backfire for needle fainting—and prep Öst’s evidence-based Applied Tension + recline request locally.",
    "kicker": "CLINICAL CBT SKILL • NEEDLE & BLOOD-DRAW APPLIED TENSION KIT",
    "heroTitle": "Needle & Blood-Draw Fear Applied-Tension Calm Kit",
    "heroLead": "Feel woozy, cold-sweaty, or faint around blood draws and vaccines? Learn why normal relaxation can backfire for needle fainting—and prep Öst’s evidence-based Applied Tension + recline request locally.",
    "chip1": "5 Vasovagal Cues",
    "chip2": "Applied Tension",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • CHECK YOUR NEEDLE / BLOOD-DRAW SYMPTOMS (1 = NONE, 5 = STRONG)",
    "step1Title": "What usually happens during blood tests or injections?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: One request I will tell the nurse/phlebotomist upfront (100% local):",
    "ctaBtn": "Build My Blood-Draw Calm & Applied-Tension Plan",
    "resultBadge": "STEP 2 • YOUR APPLIED-TENSION & CLINIC REQUEST PROTOCOL",
    "noteTitle": "My Nurse Check-In Request",
    "meterLabel": "Blood-Draw Steadiness",
    "scriptTitle": "Simple Upfront Recline & Look-Away Script",
    "stepsTitle": "3 Clinical Steps (Applied Tension + Hydration + Recline)",
    "stickyTitle": "Want to understand your broader physical anxiety patterns?",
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
    "title": "주사·채혈 공포 & 어지러움 예방 응용 긴장법(Applied Tension) 키트 | DopaBrain",
    "metaDesc": "채혈이나 예방접종만 하면 식은땀이 나고 눈앞이 핑 돌 것 같나요? 일반 이완 대신 혈압을 안정시키는 응용 긴장법(Applied Tension)과 눕기 요청 멘트를 미리 준비하세요.",
    "kicker": "불안 완화 · 주사·채혈 공포 & 미주신경 어지러움 예방 키트",
    "heroTitle": "주사·채혈 공포 & 어지러움 예방 응용 긴장법(Applied Tension) 키트",
    "heroLead": "채혈이나 예방접종만 하면 식은땀이 나고 눈앞이 핑 돌 것 같나요? 일반 이완 대신 혈압을 안정시키는 응용 긴장법(Applied Tension)과 눕기 요청 멘트를 미리 준비하세요.",
    "chip1": "5가지 어지럼 신호",
    "chip2": "응용 긴장법",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 주사·채혈 시 나타나는 신체 반응 점검 (1 = 없음, 5 = 강함)",
    "step1Title": "채혈·주사 전후로 가장 신경 쓰이는 신체 반응은?",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
    "inputLabel": "선택: 채혈 전 간호사·임상병리사에게 미리 전할 1줄 요청 (100% 로컬):",
    "ctaBtn": "내 채혈 안심 & 응용 긴장법 플랜 보기",
    "resultBadge": "2단계 • 어지러움 예방 응용 긴장법 & 요청 프로토콜",
    "noteTitle": "채혈 전 의료진 전달 1줄",
    "meterLabel": "채혈 안정 준비도",
    "scriptTitle": "채혈 전 편하게 말하는 눕기·시선 돌리기 멘트",
    "stepsTitle": "채혈 어지러움을 줄이는 임상 3단계",
    "stickyTitle": "신체형 불안 패턴을 무료 2분 불안 유형 테스트로 점검해 볼까요?",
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
    "title": "抽血与打针晕针防晕（应用张力技术）稳心包 | DopaBrain",
    "heroTitle": "抽血与打针晕针防晕（应用张力法）稳心包",
    "heroLead": "抽血或打针时容易眼前发黑、发软甚至差点晕倒？一般焦虑越放松越好，但血管迷走晕厥反过来需要肌肉轻微绷紧维持血压！在本地备好平躺话术与应用张力步骤。",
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
    "metaDesc": "一抽血或打疫苗就发晕、冒冷汗、眼前发黑？了解为什么常规“深呼吸彻底放松”对晕针反而帮倒忙，在本地准备好临床循证的 Öst 应用张力法与平躺请求话术。",
    "kicker": "临床CBT技能 • 抽血与注射防晕应用张力包",
    "chip1": "5项晕针信号",
    "chip2": "应用张力法",
    "step1Badge": "第 1 步 • 检视过往抽血或注射时的反应（1 = 无感，5 = 明显发晕）",
    "step1Title": "面对抽血、打针或验血时，身体通常会发生什么？",
    "step1Sub": "全部评估与护士沟通备注仅存当前浏览器本地，绝无泄露。",
    "inputLabel": "选填：抽血前我会主动跟护士/检验员直说的1句请求（100%本地）：",
    "ctaBtn": "生成我的防晕针与应用张力计划",
    "resultBadge": "第 2 步 • 你的应用张力与诊室平躺配合协议",
    "noteTitle": "我的护士沟通开场请求",
    "meterLabel": "抽血稳压定力",
    "scriptTitle": "零尴尬「提前申请平躺 + 转头移开视线」话术",
    "stepsTitle": "3个临床防晕步骤（应用张力 + 喝水补液 + 平躺）",
    "stickyTitle": "想进一步了解你更广泛的躯体焦虑触发模式吗？",
    "stickySub": "体验免费的焦虑类型测评",
    "stickyBtn": "焦虑测试 →"
  },
  "ja": {
    "title": "採血・注射のめまい失神対策「応用緊張法（Applied Tension）」キット | DopaBrain",
    "heroTitle": "採血・注射のふらつき対策「応用緊張法」キット",
    "heroLead": "血液検査や注射で血の気が引いてクラッとする？一般的な不安と違い、迷走神経反射では血圧を保つ「応用緊張法」と事前横臥が有効です。看護師への一言をローカル準備。",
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
    "metaDesc": "採血や予防接種で冷や汗・血の気が引く・目の前が暗くなる感覚になりやすい方へ。なぜ通常のリラックス法が逆効果になることがあるかを学び、臨床技法「応用緊張法」と横臥リクエストをローカル準備。",
    "kicker": "臨床CBTスキル • 採血・注射 血管迷走神経対策キット",
    "chip1": "5つの失神サイン",
    "chip2": "応用緊張法",
    "step1Badge": "STEP 1 • 採血・注射時の体調サインを確認（1 = 平気、5 = 強いふらつき）",
    "step1Title": "採血や注射のとき、身体にどんな反応が起きやすいですか？",
    "step1Sub": "回答やメモはお使いのブラウザ内のみで処理されます。",
    "inputLabel": "任意：看護師・検査技師に最初にそのまま伝える1つの要望（100%ローカル）：",
    "ctaBtn": "防めまい＆応用緊張プランを作る",
    "resultBadge": "STEP 2 • 応用緊張法＋ベッド横臥リクエストプロトコル",
    "noteTitle": "スタッフへの事前リクエスト",
    "meterLabel": "採血時の血圧安定サポート",
    "scriptTitle": "遠慮ゼロの「横になって視線を外したい」一言台本",
    "stepsTitle": "臨床で実証された3ステップ（応用緊張＋水分補給＋横臥）",
    "stickyTitle": "身体に出やすい不安パターンの全体像も確認してみませんか？",
    "stickySub": "無料の不安タイプ診断へ",
    "stickyBtn": "不安診断 →"
  },
  "es": {
    "title": "Kit de Calma para Miedo a Agujas, Análisis de Sangre y Mareos | DopaBrain",
    "metaDesc": "¿Te mareas o temes desmayarte en análisis de sangre y vacunas? Evalúa 5 desencadenantes vasovagales en tu navegador y obtén un protocolo de tensión aplicada y postura horizontal.",
    "kicker": "CALMA MÉDICA • ANSIEDAD POR AGUJAS Y RESPUESTA VASOVAGAL",
    "heroTitle": "Kit de Calma ante Agujas y Análisis de Sangre",
    "heroLead": "¿Sientes mareo o sudor frío antes de una extracción o vacuna? Identifica 5 señales vasovagales de forma local y lleva un guion exacto de Tensión Aplicada y camilla.",
    "chip1": "5 Señales de mareo",
    "chip2": "Tensión aplicada",
    "chip3": "100% Privado (local)",
    "step1Badge": "PASO 1 • MIDE TU RESPUESTA ANTES DEL PINCHAZO (1 = LEVE, 5 = MUY INTENSO)",
    "step1Title": "¿Qué activa más tu reflejo de mareo o rechazo antes de una extracción?",
    "step1Sub": "Todas tus respuestas permanecen 100% privadas en tu navegador.",
    "inputLabel": "Opcional: Próxima cita o detalle (análisis en ayunas, vacuna, clínica — 100% local):",
    "ctaBtn": "Generar mi protocolo para extracción serena",
    "resultBadge": "PASO 2 • TU PROTOCOLO DE TENSIÓN APLICADA Y CAMILLA",
    "noteTitle": "Nota personal para esta cita",
    "meterLabel": "Estabilidad física frente al pinchazo",
    "scriptTitle": "Frase exacta para avisar al equipo de enfermería",
    "stepsTitle": "3 pasos fisiológicos que frenan la bajada de presión",
    "stickyTitle": "¿Tu cuerpo reacciona igual antes de otras consultas médicas?",
    "stickySub": "Prepara tu mente en 2 minutos para citas médicas de control",
    "stickyBtn": "Cita médica →",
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
    "title": "Kit de Calma para Medo de Agulhas, Exame de Sangue e Tontura | DopaBrain",
    "metaDesc": "Sente tontura ou medo de desmaiar ao tirar sangue e tomar vacinas? Mapeie 5 gatilhos vasovagais no navegador e gere um roteiro prático de Tensão Aplicada e maca.",
    "kicker": "CALMA EM EXAMES • MEDO DE AGULHAS E REFLEXO VASOVAGAL",
    "heroTitle": "Kit de Calma para Agulhas e Coleta de Sangue",
    "heroLead": "A pressão cai só de ver a agulha ou a sala de coleta? Avalie 5 gatilhos localmente e leve um plano pronto com Tensão Aplicada muscular e aviso à equipe.",
    "chip1": "5 Sinais de tontura",
    "chip2": "Tensão aplicada",
    "chip3": "100% Privado (local)",
    "step1Badge": "PASSO 1 • MEÇA SUA REAÇÃO ANTES DO EXAME (1 = LEVE, 5 = MUITO FORTE)",
    "step1Title": "O que mais dispara sua tontura ou trava antes de tirar sangue?",
    "step1Sub": "Seus dados ficam 100% no navegador local — nada sai do aparelho.",
    "inputLabel": "Opcional: Seu próximo exame ou detalhe (jejum, vacina, laboratório — 100% local):",
    "ctaBtn": "Gerar meu protocolo de coleta tranquila",
    "resultBadge": "PASSO 2 • SEU ROTEIRO DE TENSÃO APLICADA E POSTURA",
    "noteTitle": "Lembrete pessoal para este exame",
    "meterLabel": "Estabilidade física para a coleta",
    "scriptTitle": "Frase curta para dizer ao técnico logo ao entrar",
    "stepsTitle": "3 manobras físicas que seguram a pressão na hora",
    "stickyTitle": "Outras consultas de saúde também aceleram seu coração?",
    "stickySub": "Monte um roteiro rápido de calma para check-ups médicos",
    "stickyBtn": "Check-up médico →",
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
    "title": "Spritzenangst & Ohnmacht: Applied Tension Kit | DopaBrain",
    "heroTitle": "Blutabnahme & Spritzen ohne Schwindel (Applied Tension)",
    "heroLead": "Dir wird beim Blutabnehmen schnell flau? Anders als bei normaler Angst hilft hier gezieltes Muskel-Anspannen gegen den Blutdruckabfall. Bereite Klinik-Bitte & Technik lokal vor.",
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
    "metaDesc": "Schwindel, kalter Schweiß oder Schwarzsehen beim Blutabnehmen und Impfen? Lerne Östs klinische „Applied Tension“-Technik plus Liege-Bitte lokal gegen Vasovagal-Abfall.",
    "kicker": "KLINISCHES CBT-TOOL • SPRITZEN & BLUTABNAHME APPLIED TENSION",
    "chip1": "5 Vasovagal-Zeichen",
    "chip2": "Applied Tension",
    "step1Badge": "SCHRITT 1 • BLUTABNAHME-SYMPTOME PRÜFEN (1 = KEINE, 5 = STARK)",
    "step1Title": "Was passiert meist bei Bluttests oder Impfungen bei dir?",
    "step1Sub": "Alle Angaben bleiben zu 100 % privat und lokal in deinem Browser.",
    "inputLabel": "Optional: Eine Bitte, die ich dem Praxis-Team direkt zu Beginn sage (100 % lokal):",
    "ctaBtn": "Meinen Applied-Tension-Plan bauen",
    "resultBadge": "SCHRITT 2 • DEIN APPLIED-TENSION- & LIEGE-PROTOKOLL",
    "noteTitle": "Meine Bitte an das Praxisteam",
    "meterLabel": "Stabilität bei der Blutabnahme",
    "scriptTitle": "Kurze Bitte fürs Hinlegen & Wegschauen",
    "stepsTitle": "3 klinische Schritte (Applied Tension + Wasser + Liegen)",
    "stickyTitle": "Möchtest du deine körperlichen Angstmuster breiter verstehen?",
    "stickySub": "Starte den kostenlosen Angsttypen-Test",
    "stickyBtn": "Angsttest →"
  },
  "fr": {
    "title": "Peur des Aiguilles & Malaise : Kit Tension Appliquée | DopaBrain",
    "heroTitle": "Éviter le Malaise à la Prise de Sang (Tension Appliquée)",
    "heroLead": "Tête qui tourne devant la seringue ? Contrairement au stress classique, la chute vasovagale se contre avec une douce tension musculaire des jambes et en s’allongeant.",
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
    "metaDesc": "Sueurs froides, voile noir ou malaise lors d’une prise de sang ou d’un vaccin ? Préparez en local la technique clinique de Tension Appliquée (Öst) et votre demande d’allongement.",
    "kicker": "OUTIL TCC CLINIQUE • TENSION APPLIQUÉE PRISE DE SANG & AIGUILLES",
    "chip1": "5 signaux vasovagaux",
    "chip2": "Tension Appliquée",
    "step1Badge": "ÉTAPE 1 • VÉRIFIER VOS SIGNES EN PRISE DE SANG (1 = AUCUN, 5 = FORT)",
    "step1Title": "Que se passe-t-il habituellement lors d’une prise de sang ou piqûre ?",
    "step1Sub": "Vos réponses restent 100 % locales dans votre navigateur.",
    "inputLabel": "Optionnel : Une demande simple à dire d’entrée à l’infirmier(ère) (100 % local) :",
    "ctaBtn": "Créer mon plan anti-malaise",
    "resultBadge": "ÉTAPE 2 • VOTRE PROTOCOLE TENSION APPLIQUÉE & ALLONGEMENT",
    "noteTitle": "Ma demande dès l’arrivée",
    "meterLabel": "Stabilité pendant le prélèvement",
    "scriptTitle": "Phrase simple pour s’allonger et regarder ailleurs",
    "stepsTitle": "3 étapes cliniques (Tension Appliquée + hydratation + allongement)",
    "stickyTitle": "Envie de mieux cerner vos réactions physiques d’anxiété ?",
    "stickySub": "Faites le test Type d’Anxiété gratuit",
    "stickyBtn": "Test anxiété →"
  },
  "ru": {
    "title": "Набор от страха уколов и обморока при сдаче крови | DopaBrain",
    "heroTitle": "Набор от страха уколов и обморока при сдаче крови",
    "heroLead": "Техника прикладного напряжения и фраза для медсестры против головокружения.",
    "back": "← Wellness Lab"
  },
  "hi": {
    "title": "सुई और ब्लड-ड्रॉ डर एप्लाइड टेंशन शांत किट | DopaBrain",
    "heroTitle": "सुई और ब्लड-ड्रॉ डर एप्लाइड टेंशन शांत किट",
    "heroLead": "ब्लड टेस्ट में चक्कर रोकने के लिए एप्लाइड टेंशन और नर्स अनुरोध स्क्रिप्ट तैयार करें।",
    "back": "← Wellness Lab"
  },
  "id": {
    "title": "Kit Tenang Takut Jarum & Cegah Pusing Ambil Darah | DopaBrain",
    "heroTitle": "Kit Tenang Takut Jarum & Cegah Pusing Ambil Darah",
    "heroLead": "Siapkan teknik Applied Tension dan skrip minta berbaring untuk tes darah yang tenang.",
    "back": "← Wellness Lab"
  },
  "tr": {
    "title": "İğne ve Kan Alma Korkusu Uygulamalı Gerilim Kiti | DopaBrain",
    "heroTitle": "İğne ve Kan Alma Korkusu Uygulamalı Gerilim Kiti",
    "heroLead": "Kan alımında baş dönmesini önlemek için kas germe tekniği ve uzanma talebi hazırlayın.",
    "back": "← Wellness Lab"
  }
};

  var AXES = [
  {
    "id": "dizzy_drop",
    "en": "Sudden Wooziness / Tunnel Vision — Feeling blood pressure dip or ears ringing at sight of needles",
    "ko": "갑작스런 어지러움·시야 좁아짐 — 바늘을 보거나 찌르는 순간 혈압이 떨어지는 느낌",
    "zh": "突发头晕视野变窄——看到针头就觉得血压往下掉、耳鸣眼花",
    "ja": "急なめまい・視界狭窄 — 針を見た途端に血圧が下がる感じや耳鳴りがする",
    "de": "Plötzlicher Schwindel / Tunnelblick — Blutdruckabfall oder Ohrensausen",
    "fr": "Vertige / voile noir soudain — Sensation de chute de tension ou d’oreilles qui sifflent",
    "es": "Historial de síncope vasovagal — Haber sentido visión borrosa, zumbido o desmayo antes",
    "pt": "Histórico de queda de pressão — Já ter tido vista escura, suor frio ou desmaio antes"
  },
  {
    "id": "fasting_dehydration",
    "en": "Dehydrated / Empty Stomach — Skipping water before blood draws (making veins harder to find)",
    "ko": "수분 부족·공복 상태 — 채혈 전 물까지 안 마셔서 혈관이 좁아지고 더 어지러움",
    "zh": "空腹缺水少喝白水——抽血前干脆连水也不喝，导致血管更干瘪难找",
    "ja": "水分不足・空腹 — 採血前に水まで控えてしまい血管が出にくくなる",
    "de": "Dehydriert / nüchtern — Vor dem Test auch Wasser weggelassen",
    "fr": "Déshydratation à jeun — Éviter même l’eau avant le test (veines moins visibles)",
    "es": "Efecto del ayuno — Sentir debilidad o vacío estomacal desde la mañana",
    "pt": "Peso do jejum — Chegar com fraqueza ou queda de energia por ficar sem comer"
  },
  {
    "id": "watching_needle",
    "en": "Watching the Syringe — Staring directly at the vial or tray instead of looking away",
    "ko": "주사기 응시 — 시선을 돌리지 못하고 바늘과 채혈 튜브를 계속 쳐다봄",
    "zh": "直盯针管和托盘——忍不住一直看着操作台和抽血管而不是移开视线",
    "ja": "針や試験管を直視 — 視線を外さず処置トレイをじっと見てしまう",
    "de": "Spritze beobachten — Direkt auf Nadel und Röhrchen starren statt wegzuschauen",
    "fr": "Fixer la seringue — Regarder l’aiguille et les tubes au lieu de détourner les yeux",
    "es": "Anticipación en sala de espera — Acelerarse al oír turnos o ver frascos",
    "pt": "Espera na recepção — Coração acelerar ouvindo senhas ou vendo frascos de coleta"
  },
  {
    "id": "silent_embarrassment",
    "en": "Hiding Fainting History — Sitting upright silently instead of asking to lie down",
    "ko": "부끄러워 숨김 — 어지러운 편인데 말 못 하고 꼿꼿이 앉아 버팀",
    "zh": "不好意思说曾晕过——硬撑着坐直不说，而不肯提前申请躺着抽",
    "ja": "失神歴を隠す — 「横になりたい」と言いづらくて黙って椅子に座り続ける",
    "de": "Ohnmachts-Neigung verheimlichen — Still aufrecht sitzen statt ums Liegen zu bitten",
    "fr": "Taire ses antécédents — Rester assis en silence au lieu de demander à s’allonger",
    "es": "Miedo a pedir acostarte — Vergüenza de solicitar camilla reclinada al personal",
    "pt": "Vergonha de pedir maca — Receio de incomodar pedindo para fazer o exame deitado"
  },
  {
    "id": "standing_too_fast",
    "en": "Jumping Up Immediately — Standing up 10 seconds after the bandage goes on",
    "ko": "직후 급기립 — 반창고 붙이자마자 10초 만에 벌떡 일어섬",
    "zh": "刚贴完棉签就猛起身——拔针10秒不到立刻站起来走人",
    "ja": "処置直後の急起立 — 絆創膏を貼られて10秒でパッと立ち上がってしまう",
    "de": "Zu schnelles Aufstehen — 10 Sek. nach dem Pflaster sofort aufspringen",
    "fr": "Se lever trop vite — Bondir debout 10 secondes après le pansement",
    "es": "Mirar el brazo o la aguja — Que observar el proceso dispare el reflejo",
    "pt": "Olhar para o braço — Ver a seringa ou o preparo disparar mal-estar imediato"
  }
];

  var TIERS = {
  "low": {
    "en": {
      "T": "Strong Vasovagal Response — Request Lying Flat + Practice Öst’s Applied Tension (Non-Draw Arm & Legs)",
      "D": "Clinical research (Öst & Sterner) discovered that blood-needle fainting involves a sudden dip in blood pressure (vasovagal reflex). Gently tensing leg and core muscles for 10–15 seconds (Applied Tension—keeping the blood-draw arm completely relaxed!) helps keep blood pressure steady. Always inform your clinician.",
      "S": "\"Hi! I sometimes feel lightheaded during blood draws—could I lie down for this, look away, and chat briefly while you go?\"",
      "L": [
        "Ask upfront to lie flat (zero embarrassment—phlebotomists LOVE knowing beforehand!) and drink extra plain water (allowed even for fasting labs unless told otherwise).",
        "Applied Tension: gently tense your leg, glute, and non-draw hand muscles for 10–15s until face feels warm, release to neutral 20s, repeat (keep the draw arm totally limp!).",
        "Rest 3–5 minutes afterward with juice or a snack before standing up slowly."
      ]
    },
    "ko": {
      "T": "어지러움 반응 강함 — 누워서 채혈 요청 + 비채혈쪽 다리·팔 응용 긴장법(Applied Tension)을 쓰세요",
      "D": "임상 심리학(Öst & Sterner)에 따르면 채혈 어지러움은 일시적 혈압 저하(미주신경 반사)와 관련 있습니다. 채혈하는 팔은 완전히 힘 빼고, 다리와 반대쪽 주먹만 10~15초 부드럽게 힘주었다 푸는 \"응용 긴장법\"과 누워서 받기가 큰 도움이 됩니다(반드시 의료진에게 알리세요).",
      "S": "\"안녕하세요! 제가 채혈할 때 어지러울 때가 있어서 혹시 누워서 시선을 돌리고 받아도 괜찮을까요?\"",
      "L": [
        "시작 전 \"누워서 받을 수 있을까요?\"라고 편히 말씀하세요(의료진이 미리 알면 훨씬 안전하고 환영합니다). 금식 검사라도 보통 맹물은 충분히 마셔도 됩니다.",
        "응용 긴장법: 채혈하는 팔은 완전히 힘 빼고, 양쪽 다리·엉덩이·반대쪽 손만 10~15초 지긋이 힘주었다가 20초 풀기를 반복해 혈압을 유지하세요.",
        "끝난 뒤 바로 일어서지 말고 3~5분간 천천히 쉬며 수분·간식을 챙긴 뒤 일어나세요."
      ]
    },
    "zh": {
      "T": "显著血管迷走反应 — 提前申请躺下 + 配合 Öst 应用张力法（只绷紧双腿和非抽血侧手臂）",
      "D": "临床心理学（Öst & Sterner）发现：晕血晕针涉及心跳血压的短暂下降（血管迷走反射）。与普通焦虑不同，轻轻交替收紧双腿、臀部及未抽血那只手的肌肉10–15秒（抽血那条手臂务必全程彻底放松！）能有效稳住血压防晕。请务必提前告知医护人员。",
      "S": "“护士您好！我抽血时偶尔容易头晕血压低，请问可以躺着抽、让我把头转开不看，顺便稍微聊两句天吗？”",
      "L": [
        "进门直接开口申请躺着抽（检验科老师非常喜欢提前知道，完全不丢人！）并在前1小时多喝足纯白开水（除非医嘱明确禁水，常规空腹验血通常可喝白水）。",
        "应用张力练习：轻轻绷紧双腿、臀部及另一只手/躯干肌肉持续10–15秒，感到面部微热后放松回常态停20秒，循环几次（切记：正在抽血的那条手臂要像面条一样完全松软不动！）。",
        "抽完务必先卧坐休息3–5分钟，喝口备好的果汁或吃点小点心再慢慢起身。"
      ]
    },
    "ja": {
      "T": "血管迷走神経反応が強め — 最初から横臥を依頼＋Östの「応用緊張法」（採血腕は完全脱力）",
      "D": "臨床研究（Öst & Sterner）が発見した通り、採血・注射での失神は一時的な血圧低下（血管迷走神経反射）が原因です。脚やお尻・反対側の手を10〜15秒ほど軽くギュッと緊張させる「応用緊張法」（※採血する腕だけは絶対に力を抜くこと！）で血圧を保てます。必ず事前にスタッフへ伝えてください。",
      "S": "「すみません、採血のとき少し血の気が引いてふらつくことがあるので、横になって視線を外して受けてもいいですか？少し雑談しながらだと助かります！」",
      "L": [
        "最初から「横になって受けたい」と伝える（看護師さんにとって事前申告は大歓迎です！）。禁水指示がなければ採血1時間前に常温の水をしっかり飲む。",
        "応用緊張法：脚・お尻・採血しない側の手や体幹を10〜15秒軽く力んで顔が少し温かくなったら20秒戻すを繰り返す（採血側の腕は完全にダランと緩める！）。",
        "終了後はすぐ立たず3〜5分休んで、水分やちょっとした軽食をとってからゆっくり起き上がる。"
      ]
    },
    "de": {
      "T": "Deutliche Vasovagal-Reaktion — Hinlegen erbitten + Östs Applied Tension (Blut-Arm locker lassen!)",
      "D": "Klinische Forschung (Öst & Sterner) zeigt: Ohnmacht bei Nadeln entsteht durch einen plötzlichen Blutdruckabfall. Sanftes Anspannen von Bein- und Rumpfmuskeln für 10–15 Sek. (während der Punktions-Arm komplett schlaff bleibt!) hält den Kreislauf stabil. Praxisteam immer vorab informieren.",
      "S": "„Hallo! Mir wird beim Blutabnehmen manchmal etwas schummrig – könnte ich mich dafür kurz hinlegen, wegschauen und ein paar Worte plaudern?“",
      "L": [
        "Direkt vorab ums Hinlegen bitten (Praxisteams sind dafür sehr dankbar!) und reichlich klares Wasser trinken (sofern ärztlich erlaubt).",
        "Applied Tension: Bein-, Gesäß- und freie Handmuskeln 10–15 Sek. leicht anspannen bis das Gesicht warm wird, 20 Sek. lockern, wiederholen (Punktionsarm ganz weich lassen!).",
        "Danach 3–5 Min liegen/sitzen bleiben mit etwas Saft oder Snack, erst dann langsam aufstehen."
      ]
    },
    "fr": {
      "T": "Réaction vasovagale marquée — Demandez à vous allonger + Tension Appliquée (bras piqué bien relâché)",
      "D": "Öst & Sterner ont montré que le malaise face aux aiguilles provient d’une chute passagère de tension artérielle. Contracter doucement jambes, fessiers et main libre pendant 10 à 15 sec (en gardant le bras piqué totalement mou !) stabilise la tension. Prévenez toujours l’équipe.",
      "S": "« Bonjour ! Je fais parfois un petit malaise lors des prises de sang — serait-il possible de m’allonger, regarder ailleurs et discuter un peu pendant le geste ? »",
      "L": [
        "Demandez d’emblée à vous allonger (les infirmiers préfèrent toujours le savoir avant !) et hydratez-vous bien à l’eau claire si le jeûne l’autorise.",
        "Tension Appliquée : contractez doucement jambes, fessiers et main opposée 10–15 sec jusqu’à sentir une chaleur douce au visage, relâchez 20 sec, répétez (bras du prélèvement totalement détendu !).",
        "Restez au calme 3 à 5 minutes après avec un jus ou encas avant de vous lever doucement."
      ]
    },
    "es": {
      "T": "Reflejo vasovagal intenso — Pide camilla de inmediato y aplica Tensión Aplicada",
      "D": "El desmayo por agujas ocurre por un rebote del nervio vago que baja la presión arterial, no por debilidad emocional. La técnica de Öst (Tensión Aplicada) combinada con postura acostada mantiene el flujo cerebral estable.",
      "S": "\"Hola, suelo marearme o bajar la presión en extracciones; ¿me permiten acostarme en la camilla y avisarme cuando terminen? No necesito mirar.\"",
      "L": [
        "Bebe 400 ml de agua tibia antes de salir (si el examen lo permite) y lleva un snack salado para después.",
        "Cruza los tobillos y tensa suavemente pantorrillas y muslos durante 10 segundos en ciclos mientras esperas y sin aguantar la respiración.",
        "Mira hacia el extremo opuesto, aprieta una pelota blanda en la mano libre y quédate acostado 5 minutos más tras terminar."
      ]
    },
    "pt": {
      "T": "Reflexo vasovagal intenso — Peça maca na entrada e use Tensão Aplicada",
      "D": "A tontura com agulha é uma queda real da pressão arterial pelo nervo vago, não frescura. A técnica de Tensão Aplicada (Lars-Göran Öst) junto da posição deitada sustenta o sangue no cérebro e evita o desmaio.",
      "S": "\"Oi, costumo ter queda de pressão em coleta de sangue. Posso fazer deitado na maca e não olhar para a agulha?\"",
      "L": [
        "Tome cerca de 400 ml de água antes (se o exame liberar) e leve uma fruta ou bolacha salgada para comer logo depois.",
        "Faça ciclos de 10 segundos contraindo panturrilhas e coxas e soltando sem prender a respiração.",
        "Vire o rosto para o lado oposto, aperte uma bolinha macia com a outra mão e fique deitado 5 minutos após o curativo."
      ]
    }
  },
  "mid": {
    "en": {
      "T": "Mild Needle Nerves — Hydrate Well, Look Away & Chat During the 30-Second Draw",
      "D": "Hydration plumps veins for a fast single-try draw, and chatting occupies attention cleanly.",
      "S": "\"Hydrate well, look away, keep my draw arm loose, and take 2 slow minutes after.\"",
      "L": [
        "Drink 2 glasses of plain water 1 hour beforehand (confirm fasting rules).",
        "Look at a poster on the opposite wall and ask the nurse one casual question.",
        "Sit 2 minutes afterward before walking out."
      ]
    },
    "ko": {
      "T": "가벼운 주사 긴장 — 충분한 물 섭취 + 시선 돌리기 + 짧은 대화만으로 훨씬 수월합니다",
      "D": "충분히 물을 마시면 혈관이 잘 잡혀 훨씬 빠르고 덜 아프게 끝납니다.",
      "S": "\"물 충분히 마시기, 시선 돌리기, 채혈 팔 힘 빼기, 끝나고 2분 쉬기.\"",
      "L": [
        "검사 1시간 전 맹물 2컵으로 수분을 보충하세요(금식 안내 확인).",
        "반대쪽 벽을 보며 간호사와 가벼운 한 마디를 나눠 보세요.",
        "채혈 직후 2분만 앉아 숨을 고른 뒤 이동하세요."
      ]
    },
    "zh": {
      "T": "轻度打针紧张 — 多喝水、视线移开、抽血那30秒聊点家常",
      "D": "充足水能让血管更充盈好找、一针就过；轻松聊天也能顺畅转移注意力。",
      "S": "“喝够水、把视线转开、抽血手臂松软放好，完事静坐2分钟。”",
      "L": [
        "出发前1小时喝两杯纯水（提前确认该检查是否禁水）。",
        "视线盯向对面墙上的海报，随口跟护士聊句无关的小问题。",
        "拔针后再多安坐2分钟才起身离开。"
      ]
    },
    "ja": {
      "T": "軽い針の緊張 — しっかり水分・視線そらし・30秒だけおしゃべり",
      "D": "水分をとると血管が浮きやすく1回でスムーズに終わり、会話が注意を自然に逸らしてくれます。",
      "S": "「しっかり水分、視線は反対側、腕はダラン、終わったら2分休憩。」",
      "L": [
        "1時間前に常温の水をコップ2杯飲む（絶飲食ルールを確認の上）。",
        "反対側の壁のポスターを見ながら看護師さんに軽い質問を1つ振ってみる。",
        "終わった後2分間は椅子に座ったまま落ち着いてから立ち上がる。"
      ]
    },
    "de": {
      "T": "Leichte Nadel-Nerven — Gut trinken, wegschauen & 30 Sek. plaudern",
      "D": "Hydration macht Venen leicht auffindbar, und ein kurzes Gespräch lenkt sauber ab.",
      "S": "„Gut trinken, wegschauen, Arm locker lassen, 2 Min ruhig sitzen.“",
      "L": [
        "1 Std vorher 2 Gläser stilles Wasser trinken (Nüchtern-Regel beachten).",
        "Ein Poster an der Gegenwand ansehen und kurz locker plaudern.",
        "Nach dem Pflaster 2 Minuten sitzen bleiben."
      ]
    },
    "fr": {
      "T": "Léger trac des aiguilles — Hydratez-vous, regardez ailleurs et discutez 30 sec",
      "D": "L’eau aide la veine à se voir du premier coup et la discussion occupe l’esprit.",
      "S": "« Bien s’hydrater, détourner les yeux, relâcher le bras et attendre 2 min après. »",
      "L": [
        "Buvez 2 verres d’eau claire 1 h avant (sauf contre-indication stricte).",
        "Fixez une affiche sur le mur opposé et posez une question légère au soignant.",
        "Restez assis(e) 2 minutes ensuite avant de sortir."
      ]
    },
    "es": {
      "T": "Tensión moderada — Anticipa aviso breve, distracción auditiva y pies firmes",
      "D": "Tu cuerpo responde al estrés anticipatorio, pero con postura cómoda y un foco mental claro evitas que escale.",
      "S": "\"Prefiero mirar hacia el otro lado mientras conversamos un tema ligero; me avisan cuando ya esté listo.\"",
      "L": [
        "Coloca auriculares con un audio conversacional o música rítmica para ocuparte del canal auditivo.",
        "Apoya ambos pies firmes en el suelo o pide silla reclinada antes de apoyar el brazo.",
        "Hidrátate bien el día previo para facilitar la punción al primer intento."
      ]
    },
    "pt": {
      "T": "Tensão moderada — Aviso direto, fone no ouvido e postura apoiada",
      "D": "Seu corpo reage à antecipação, mas um pedido objetivo e foco externo impedem a escalada do mal-estar.",
      "S": "\"Vou olhar para o outro lado e manter o braço bem solto; pode só me avisar quando acabar.\"",
      "L": [
        "Use fone de ouvido em um só lado com conversa leve ou música para distrair o cérebro.",
        "Peça cadeira reclinável ou deixe os dois pés firmes no chão sem cruzar alto.",
        "Hidrate-se bem na véspera para a veia aparecer fácil de primeira."
      ]
    }
  },
  "high": {
    "en": {
      "T": "Steady & Calm — Easy Routine Lab Visits",
      "D": "Your hydration and calm routine make medical labs quick and stress-free.",
      "S": "\"A 30-second routine check protects my long-term health.\"",
      "L": [
        "Keep hydrating well before lab mornings.",
        "Keep shoulders and draw arm relaxed.",
        "Treat yourself to a nice breakfast afterward."
      ]
    },
    "ko": {
      "T": "안정적인 대처 — 정기 혈액검사와 접종을 편안하게 소화하고 있습니다",
      "D": "수분 보충과 차분한 태도로 정기 검진을 아주 매끄럽게 해내고 있습니다.",
      "S": "\"30초의 가벼운 검진이 내 건강을 든든히 지켜 준다.\"",
      "L": [
        "검사 전날·당일 수분 섭취 습관을 유지하세요.",
        "어깨와 팔 힘을 편안히 빼고 받으세요.",
        "검사 후 맛있는 아침 식사로 스스로를 챙기세요."
      ]
    },
    "zh": {
      "T": "沉稳淡定 — 轻松顺利的常规化验",
      "D": "你的充分补水和沉稳流程让化验抽血快捷又毫不费心。",
      "S": "“短短30秒的常规检查，能长久守护我的健康。”",
      "L": [
        "化验早晨继续保持充分喝白开水的好习惯。",
        "双肩与抽血手臂保持自然松弛。",
        "抽完血去吃一顿热腾腾的好早餐犒劳自己。"
      ]
    },
    "ja": {
      "T": "落ち着いて安定 — スムーズな検査ルーティン",
      "D": "十分な水分補給と落ち着いた習慣で、検査も手早く気楽に済ませられています。",
      "S": "「たった30秒の定期検査が、これからの健康を長く守る。」",
      "L": [
        "検査朝のコップの水習慣をそのまま続ける。",
        "肩と腕の力を抜いてリラックスして臨む。",
        "検査後に美味しい朝ごはんを味わう楽しみを作る。"
      ]
    },
    "de": {
      "T": "Ruhig & souverän — Entspannte Routine-Checks",
      "D": "Hydration und Routine machen Labortermine kurz und stressfrei.",
      "S": "„Ein kurzer 30-Sek-Check schützt langfristig meine Gesundheit.“",
      "L": [
        "Weiter gut trinken vor morgendlichen Terminen.",
        "Schultern und Arm locker halten.",
        "Sich danach ein gutes Frühstück gönnen."
      ]
    },
    "fr": {
      "T": "Calme et serein(e) — Bilans de routine sans stress",
      "D": "Votre hydratation et votre calme rendent les prélèvements rapides et simples.",
      "S": "« Un contrôle de 30 secondes protège durablement ma santé. »",
      "L": [
        "Continuez à bien vous hydrater les matins d’analyse.",
        "Gardez épaules et bras détendus.",
        "Offrez-vous un bon petit-déjeuner juste après."
      ]
    },
    "es": {
      "T": "Buen control ante agujas — Rutina breve y respiración fluida",
      "D": "Tu respuesta corporal está regulada. Un par de hábitos simples mantienen la experiencia rápida y sin incidentes.",
      "S": "\"Todo listo por aquí; mantengo los hombros sueltos y respiro lento hasta terminar.\"",
      "L": [
        "Lleva manga holgada para evitar presión innecesaria en el brazo.",
        "Exhala lento justo al momento de sentir el algodón frío.",
        "Come algo nutritivo al salir para recuperar energía estable."
      ]
    },
    "pt": {
      "T": "Boa tranquilidade na coleta — Fluxo rápido e confortável",
      "D": "Sua resposta fisiológica está bem regulada. Pequenos cuidados práticos deixam tudo ainda mais simples.",
      "S": "\"Tudo certo por aqui: ombros relaxados e respiração longa durante a coleta.\"",
      "L": [
        "Vá com blusa de manga larga e fácil de dobrar.",
        "Solte o ar devagar assim que sentir o algodão com álcool.",
        "Faça um lanche leve logo ao sair do laboratório."
      ]
    }
  }
};

  var STORAGE_KEY = "dopabrain_needle_blood_draw_v1";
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
      window.gtag('event', "needle_blood_draw_calm_complete", {
        tool_slug: "needle-blood-draw-faint-calm-kit",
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
      var shareUrl = "https://dopabrain.com/portal/tools/needle-blood-draw-faint-calm-kit.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
      }
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute();
      var tObj = pickTier(res.tier);
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "needle-blood-draw-faint-calm-kit",
        filename: "dopabrain-needle-blood-draw-faint-calm-kit-card.png",
        badge: t('kicker'),
        headline: tObj.T,
        subtitle: t('meterLabel') + ': ' + res.pct + '%',
        metrics: [
          { label: t('cardIdxLabel') || 'Index', value: res.pct + '%' },
          { label: t('cardModeLabel') || 'Mode', value: res.band.toUpperCase() }
        ],
        quote: tObj.S,
        accent: "#ec4899",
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
