/* Neuro-Friendly Study Block & Active-Recall Customizer
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "Neuro-Friendly Study Block & Active-Recall Customizer | DopaBrain",
    "metaDesc": "Does the rigid 25/5 Pomodoro bell cut you off right as you hit flow—or feel too long when exhausted? Audit 5 study-stamina patterns locally and customize your ideal focus/recall cadence.",
    "kicker": "LEARNING SCIENCE • NEURO-FRIENDLY STUDY BLOCK CUSTOMIZER",
    "heroTitle": "Neuro-Friendly Study Block & Active-Recall Customizer",
    "heroLead": "Does the rigid 25/5 Pomodoro bell cut you off right as you hit flow—or feel too long when exhausted? Audit 5 study-stamina patterns locally and customize your ideal focus/recall cadence.",
    "chip1": "5 Study Rhythms",
    "chip2": "Recall Cadence",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • CHECK YOUR STUDY & RETENTION FRICTION (1 = SMOOTH, 5 = STRUGGLING)",
    "step1Title": "What breaks your learning efficiency most during study sessions?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: The exact topic I will actively recall from memory at the end of Block 1 (100% local):",
    "ctaBtn": "Build My Custom Study & Recall Cadence",
    "resultBadge": "STEP 2 • YOUR PERSONALIZED STUDY & ACTIVE-RECALL CADENCE",
    "noteTitle": "Block 1 Active-Recall Target",
    "meterLabel": "Retention & Flow Fit",
    "scriptTitle": "End-of-Block 3-Minute Recall Cue",
    "stepsTitle": "3 Cognitive-Science Rules That Double Exam Retention",
    "stickyTitle": "Launch your custom study timer block right now",
    "stickySub": "Open the free Pomodoro Focus Timer",
    "stickyBtn": "Start Study →",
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
    "title": "뇌 친화적 맞춤 공부 블록 & 액티브 리콜 설계기 | DopaBrain",
    "metaDesc": "획일적인 25분 뽀모도로가 몰입 직전에 흐름을 끊거나, 지친 날엔 너무 길게 느껴지나요? 5가지 학습 리듬을 점검하고 액티브 리콜(백지 인출)이 결합된 나만의 맞춤 공부 블록을 설계하세요.",
    "kicker": "학습 과학 · 뇌 친화적 맞춤 공부 블록 & 인출 복습 설계기",
    "heroTitle": "뇌 친화적 맞춤 공부 블록 & 액티브 리콜 설계기",
    "heroLead": "획일적인 25분 뽀모도로가 몰입 직전에 흐름을 끊거나, 지친 날엔 너무 길게 느껴지나요? 5가지 학습 리듬을 점검하고 액티브 리콜(백지 인출)이 결합된 나만의 맞춤 공부 블록을 설계하세요.",
    "chip1": "5가지 학습 리듬",
    "chip2": "인출 복습 주기",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 공부 집중과 기억 정착 마찰 점검 (1 = 원활, 5 = 어려움)",
    "step1Title": "공부·자격증 준비 중 학습 효율을 가장 크게 떨어뜨리는 요소는?",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
    "inputLabel": "선택: 1블록 종료 후 책을 덮고 백지로 떠올려 볼 핵심 주제 (100% 로컬):",
    "ctaBtn": "내 맞춤 공부 블록 & 인출 플랜 보기",
    "resultBadge": "2단계 • 맞춤형 학습 블록 & 액티브 리콜 프로토콜",
    "noteTitle": "1블록 백지 인출 목표",
    "meterLabel": "기억 정착·몰입 적합도",
    "scriptTitle": "블록 종료 3분 백지 인출 루틴",
    "stepsTitle": "같은 시간에 기억 정착을 2배 높이는 3가지 학습 과학",
    "stickyTitle": "설계한 맞춤 공부 블록으로 지금 바로 타이머를 시작해 볼까요?",
    "stickySub": "무료 뽀모도로 집중 타이머 실행",
    "stickyBtn": "공부 시작 →",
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
    "title": "脑友好型定制学习块与主动提取节奏设计器 | DopaBrain",
    "heroTitle": "脑友好定制学习块与主动回忆节奏设计器",
    "heroLead": "一刀切25/5番茄钟并不适合每个人、每一天。本地排查5类学习疲劳与忘得快症结，匹配15/3微起步、40/10心流或50/10交叉练习及末尾3分钟闭卷自测。",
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
    "metaDesc": "死板的“25分钟学/5分钟歇”总在刚进心流时响铃打断你，或累的时候觉得25分钟度日如年？本地评估5大学习耐力节奏，定制专属专注/闭卷回忆周期。",
    "kicker": "学习科学 • 脑友好学习区块与主动回忆自定义",
    "chip1": "5大学习节奏",
    "chip2": "主动回忆周期",
    "step1Badge": "第 1 步 • 评估学习吸收与记忆提取卡点（1 = 顺滑，5 = 吃力）",
    "step1Title": "备考或自学过程中，什么最容易破坏你的学习留存率？",
    "step1Sub": "全部评估与复习题目仅存本地，打造贴合大脑的学习节拍。",
    "inputLabel": "选填：第1学习块结束时我将合上书凭记忆硬复述的那个精准考点（100%本地）：",
    "ctaBtn": "生成我的定制学习块与主动提取配速",
    "resultBadge": "第 2 步 • 你的个性化大脑友好学习与提取周期表",
    "noteTitle": "第1学习块闭卷主动回忆目标",
    "meterLabel": "记忆留存与心流契合度",
    "scriptTitle": "每块收尾3分钟闭卷提取提示口诀",
    "stepsTitle": "相同时间让考前记住率翻倍的3条认知科学规律",
    "stickyTitle": "即刻按刚设计好的学习节奏开启计时专注块吧",
    "stickySub": "打开免费番茄专注计时器投入学习",
    "stickyBtn": "开始学习 →"
  },
  "ja": {
    "title": "脳に優しいカスタム学習ブロック＆想起サイクル設計 | DopaBrain",
    "heroTitle": "脳に優しい学習ブロック＆想起ペース設計器",
    "heroLead": "全員に25分タイマーが合うわけではありません。5つの記憶漏れと疲労パターンをローカル点検し、15/3スモールスタートや40/10フロー＋終了前3分想起を組みます。",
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
    "metaDesc": "一律の25分/5分ポモドーロだと集中が乗った瞬間に切られたり、疲れた日は長く感じたりしませんか？5つの学習リズムを点検し自分に合う集中×白紙想起設計を作ります。",
    "kicker": "学習科学 • 脳に優しい学習ブロック＆アクティブリコール設計",
    "chip1": "5つの学習リズム",
    "chip2": "想起復習ペース",
    "step1Badge": "STEP 1 • 学習リズムと記憶定着の詰まりを評価（1 = 順調、5 = 苦戦）",
    "step1Title": "勉強や資格学習の効率をいちばん邪魔している要因は何ですか？",
    "step1Sub": "回答や復習テーマはブラウザ内にのみ保存され、外部に送信されません。",
    "inputLabel": "任意：第1ブロックの最後に本を閉じて自力で思い出す具体的なテーマ（100% ローカル）：",
    "ctaBtn": "カスタム学習＆想起ペースを作る",
    "resultBadge": "STEP 2 • あなた仕様の学習ブロック＆アクティブリコール計画",
    "noteTitle": "第1ブロックの想起ターゲット",
    "meterLabel": "記憶定着・フロー適合度",
    "scriptTitle": "ブロック終了時の3分間クローズドブック想起キュー",
    "stepsTitle": "同じ勉強時間で試験定着率を倍増させる3つの認知科学ルール",
    "stickyTitle": "決めたカスタム学習ペースで今すぐタイマーをスタートしますか",
    "stickySub": "無料のポモドーロ集中タイマーを開く",
    "stickyBtn": "学習開始 →"
  },
  "es": {
    "title": "Personalizador de Bloques de Estudio y Recuerdo Activo | DopaBrain",
    "metaDesc": "¿La alarma rígida de 25/5 te corta justo al entrar en flujo o se siente eterna cuando estás cansado? Ajusta 5 patrones de estudio en local y crea tu cadencia ideal de foco.",
    "kicker": "CIENCIA DEL APRENDIZAJE • BLOQUES DE ESTUDIO ADAPTADOS",
    "heroTitle": "Personalizador de Bloques de Estudio y Recuerdo Activo",
    "heroLead": "¿El clásico 25/5 te interrumpe en pleno flujo o te pesa demasiado cuando hay fatiga? Evalúa 5 patrones de estudio en local y ajusta tu cadencia real de retención.",
    "chip1": "5 Ritmos de Estudio",
    "chip2": "Cadencia con Recuerdo",
    "chip3": "100% Privado (Local)",
    "step1Badge": "PASO 1 • REVISA TU FRICCIÓN AL ESTUDIAR (1 = FLUIDO, 5 = BLOQUEADO)",
    "step1Title": "¿Qué rompe más tu eficiencia durante una sesión de estudio?",
    "step1Sub": "Todas tus respuestas permanecen 100% privadas en tu navegador local; ningún dato personal sale del dispositivo.",
    "inputLabel": "Opcional: El tema exacto que recordaré de memoria al cerrar el Bloque 1 (100% local):",
    "ctaBtn": "Crear Mi Cadencia de Estudio y Recuerdo",
    "resultBadge": "PASO 2 • TU CADENCIA PERSONALIZADA DE ESTUDIO Y RECUERDO ACTIVO",
    "noteTitle": "Objetivo de Recuerdo Activo del Bloque 1",
    "meterLabel": "Ajuste de Retención y Flujo",
    "scriptTitle": "Cierre de 3 Minutos de Recuerdo al Final del Bloque",
    "stepsTitle": "3 Reglas de Ciencia Cognitiva que Duplican tu Retención",
    "stickyTitle": "Inicia ahora mismo tu bloque personalizado de estudio",
    "stickySub": "Abre gratis el Temporizador Pomodoro",
    "stickyBtn": "Empezar Estudio →",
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
    "title": "Personalizador de Blocos de Estudo e Recordação Ativa | DopaBrain",
    "metaDesc": "O alarme rígido 25/5 corta seu fluxo na melhor hora ou pesa demais no cansaço? Audite 5 padrões de estudo no navegador e ajuste sua cadência ideal de foco.",
    "kicker": "CIÊNCIA DA APRENDIZAGEM • BLOCOS DE ESTUDO ADAPTADOS",
    "heroTitle": "Personalizador de Blocos de Estudo e Recordação Ativa",
    "heroLead": "O Pomodoro fixo de 25/5 atrapalha seu ritmo profundo ou parece longo demais nos dias cansados? Avalie 5 gargalos no navegador e ache sua cadência ideal.",
    "chip1": "5 Ritmos de Estudo",
    "chip2": "Cadência de Recordação",
    "chip3": "100% Privado (Local)",
    "step1Badge": "PASSO 1 • VERIFIQUE SEU ATRITO NO ESTUDO (1 = FLUIDO, 5 = TRAVADO)",
    "step1Title": "O que mais derruba seu rendimento durante as sessões de estudo?",
    "step1Sub": "Todas as suas respostas ficam 100% privadas no navegador local; nenhum dado pessoal sai do dispositivo.",
    "inputLabel": "Opcional: O tópico exato que vou recordar de cabeça no fim do Bloco 1 (100% local):",
    "ctaBtn": "Montar Minha Cadência de Estudo e Revisão",
    "resultBadge": "PASSO 2 • SUA CADÊNCIA SOB MEDIDA DE ESTUDO E RECORDAÇÃO",
    "noteTitle": "Alvo de Recordação Ativa do Bloco 1",
    "meterLabel": "Ajuste de Retenção e Fluxo",
    "scriptTitle": "Fechamento de 3 Minutos de Recordação Pós-Bloco",
    "stepsTitle": "3 Regras da Ciência Cognitiva que Dobram a Retenção em Provas",
    "stickyTitle": "Comece agora mesmo seu bloco personalizado de estudos",
    "stickySub": "Abra grátis o Timer Pomodoro de Foco",
    "stickyBtn": "Iniciar Estudo →",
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
    "title": "Gehirnfreundlicher Lernblock- & Active-Recall-Konfigurator | DopaBrain",
    "heroTitle": "Lernblock- & Active-Recall-Konfigurator",
    "heroLead": "Nicht jeder Kopf passt in starre 25/5-Schablonen. Bewerte 5 Lern- & Behaltensmuster lokal und wähle deinen optimalen Takt samt 3-Minuten-Abruf am Blockende.",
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
    "metaDesc": "Unterbricht dich der starre 25/5-Pomodoro-Wecker genau im Flow — oder wirkt erschöpft zu lang? Prüfe 5 Lern-Rhythmen lokal für deinen idealen Fokus-/Abruftakt.",
    "kicker": "LERNSCIENCE • GEHIRNFREUNDLICHE LERNBLÖCKE",
    "chip1": "5 Lern-Rhythmen",
    "chip2": "Abruf-Taktung",
    "step1Badge": "SCHRITT 1 • LERN- & BEHALTENS-BREMSEN PRÜFEN (1 = FLIESSEND, 5 = ZÄH)",
    "step1Title": "Was bremst deine Lerneffizienz während der Lerneinheiten am stärksten?",
    "step1Sub": "Alle Notizen bleiben zu 100 % privat und lokal in deinem Browser.",
    "inputLabel": "Optional: Das genaue Thema, das ich am Ende von Block 1 frei abrufe (100 % lokal):",
    "ctaBtn": "Meinen Lern- & Abruf-Rhythmus bauen",
    "resultBadge": "SCHRITT 2 • DEIN PERSONALISIERTER LERN- & ABRUF-TAKT",
    "noteTitle": "Mein Abruf-Ziel für Block 1",
    "meterLabel": "Behaltens- & Flow-Passung",
    "scriptTitle": "3-Minuten-Abrufimpuls am Blockende",
    "stepsTitle": "3 kognitionswissenschaftliche Regeln für doppelte Prüfungs-Merkleistung",
    "stickyTitle": "Deinen maßgeschneiderten Lernblock jetzt direkt per Timer starten",
    "stickySub": "Kostenlosen Pomodoro-Fokus-Timer öffnen",
    "stickyBtn": "Lernen starten →"
  },
  "fr": {
    "title": "Blocs d’Étude & Rappel Actif Sur Mesure | DopaBrain",
    "heroTitle": "Configurateur de Blocs d’Étude & Rappel Actif",
    "heroLead": "Le 25/5 rigide ne convient pas à chaque cerveau ni à chaque journée. Évaluez 5 freins d’étude en local pour caler votre rythme optimal et 3 min de rappel à livre fermé.",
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
    "metaDesc": "La sonnerie rigide 25/5 vous coupe en plein flow — ou paraît interminable les jours de fatigue ? Auditez 5 rythmes d’apprentissage en local pour votre cadence idéale.",
    "kicker": "SCIENCES COGNITIVES • BLOCS D’ÉTUDE SUR MESURE",
    "chip1": "5 rythmes d’étude",
    "chip2": "Cadence de rappel",
    "step1Badge": "ÉTAPE 1 • ÉVALUER LES FREINS DE MÉMORISATION (1 = FLUIDE, 5 = DIFFICILE)",
    "step1Title": "Qu’est-ce qui casse le plus votre efficacité pendant vos sessions d’étude ?",
    "step1Sub": "Vos thèmes restent 100 % privés et locaux dans votre navigateur.",
    "inputLabel": "Optionnel : Le sujet exact que je restituerai de mémoire à la fin du Bloc 1 (100 % local) :",
    "ctaBtn": "Créer ma cadence étude & rappel",
    "resultBadge": "ÉTAPE 2 • VOTRE RYTHME D’ÉTUDE & RAPPEL ACTIF",
    "noteTitle": "Ma cible de rappel du Bloc 1",
    "meterLabel": "Adéquation rétention & flow",
    "scriptTitle": "Routine de rappel actif en 3 minutes en fin de bloc",
    "stepsTitle": "3 lois cognitives qui doublent la mémorisation aux examens",
    "stickyTitle": "Lancer tout de suite votre bloc d’étude personnalisé au minuteur",
    "stickySub": "Ouvrir notre Minuteur Pomodoro gratuit",
    "stickyBtn": "Lancer l’étude →"
  },
  "ru": {
    "title": "Конструктор учебных блоков и активного вспоминания | DopaBrain",
    "heroTitle": "Конструктор учебных блоков и активного вспоминания",
    "heroLead": "Подберите ритм 15/3, 25/5 или 50/10 с проверкой памяти без перегрузки.",
    "back": "← Wellness Lab"
  },
  "hi": {
    "title": "न्यूरो-फ्रेंडली स्टडी ब्लॉक और एक्टिव रिकॉल कस्टमाइज़र | DopaBrain",
    "heroTitle": "न्यूरो-फ्रेंडली स्टडी ब्लॉक और एक्टिव रिकॉल कस्टमाइज़र",
    "heroLead": "15/3, 25/5 या 50/10 स्टडी ब्लॉक और एक्टिव रिकॉल से याददाश्त बढ़ाएं।",
    "back": "← Wellness Lab"
  },
  "id": {
    "title": "Kustomisasi Blok Belajar & Active Recall | DopaBrain",
    "heroTitle": "Kustomisasi Blok Belajar & Active Recall",
    "heroLead": "Sesuaikan ritme belajar 15/3, 25/5, atau 50/10 dengan latihan ingat aktif.",
    "back": "← Wellness Lab"
  },
  "tr": {
    "title": "Beyin Dostu Çalışma Bloğu ve Aktif Hatırlama Planı | DopaBrain",
    "heroTitle": "Beyin Dostu Çalışma Bloğu ve Aktif Hatırlama Planı",
    "heroLead": "15/3, 25/5 veya 50/10 odak ritminizi aktif hatırlama ile kişiselleştirin.",
    "back": "← Wellness Lab"
  }
};

  var AXES = [
  {
    "id": "passive_rereading",
    "en": "Passive Highlighting Loop — Re-reading notes without testing recall from blank paper",
    "ko": "수동 밑줄 긋기 — 책을 덮고 떠올리지 않고 눈으로만 반복해서 읽음",
    "zh": "纯被动划线通读循环——只拿眼睛来回扫笔记，却从不合书拿白纸自测到底记得多少",
    "ja": "受動的な線引き・再読ループ——ノートを目で追うだけで本を閉じた白紙テストをしない",
    "de": "Passives Markieren & Wiederlesen ohne freien Selbsttest auf leerem Papier",
    "fr": "Relecture et surlignage passifs sans jamais tester le rappel sur feuille blanche",
    "es": "Bucle de Subrayar Pasivo — Releer apuntes sin probar el recuerdo en papel en blanco",
    "pt": "Ciclo de Grifar Passivamente — Reler resumos sem testar a memória em folha limpa"
  },
  {
    "id": "rigid_bell_mismatch",
    "en": "Timer Length Mismatch — 25 min cuts off deep flow OR feels impossibly long on tired days",
    "ko": "타이머 길이 부조화 — 25분이 몰입을 끊거나, 피곤한 날엔 너무 길어 부담됨",
    "zh": "机械钟点时长水土不服——状态好时25分钟刚热身就被铃吵醒，疲惫时又嫌25分钟太熬人",
    "ja": "タイマー秒数との不適合——乗ってきた25分でベルが鳴り、疲れた日は25分すら長すぎる",
    "de": "Starres 25-Min-Klingeln reißt aus dem Flow — oder fühlt sich erschöpft viel zu lang an",
    "fr": "Sonnerie rigide inadaptée : 25 min coupe votre élan ou paraît trop long les jours à plat",
    "es": "Desajuste de Duración — 25 min corta el flujo profundo o se hace eterno en días cansados",
    "pt": "Duração Desajustada — 25 min corta o fluxo ou parece impossível em dias exaustos"
  },
  {
    "id": "phone_break_hijack",
    "en": "5-Min Break Turns Into 35 Min — Picking up social feeds during study breaks",
    "ko": "5분 휴식의 35분화 — 쉬는 시간에 폰을 집었다가 공부 흐름이 완전히 끊김",
    "zh": "5分钟课间休息刷成35分钟黑洞——中场一摸手机信息流，彻底毁掉下一轮学习衔接",
    "ja": "5分休憩の35分膨張——休憩中にスマホを触って戻れなくなり勉強の流れが完全に壊れる",
    "de": "Aus 5 Min. Pause werden 35 Min. Social-Feed-Absturz zwischen den Lernrunden",
    "fr": "La pause de 5 min dérive en 35 min à cause du téléphone pris en main",
    "es": "Pausa de 5 Min Convertida en 35 — Abrir redes sociales en medio del descanso",
    "pt": "Pausa de 5 Min Vira 35 — Pegar o celular para ver redes sociais no intervalo"
  },
  {
    "id": "marathon_cram_fade",
    "en": "3-Hour Cramming Burn — Studying straight through until comprehension drops to zero",
    "ko": "무휴식 3시간 벼락치기 — 쉬지 않고 밀어붙이다 후반에 기억이 안 남음",
    "zh": "无休止3小时马拉松填鸭——一直硬撑不休息学到理解力和记忆力双双归零",
    "ja": "無休憩3時間ぶっ通し——限界を超えて詰め込み続け、後半は何も頭に残らない",
    "de": "3-Std.-Pauken am Stück bis Aufmerksamkeit & Behalten komplett absinken",
    "fr": "Bachotage marathon de 3 heures d’affilée jusqu’à saturation totale de compréhension",
    "es": "Maratón de 3 Horas Seguidas — Estudiar sin pausar hasta que la comprensión cae a cero",
    "pt": "Maratona de 3 Horas Direto — Estudar sem pausa até a compreensão zerar"
  },
  {
    "id": "zero_spaced_review",
    "en": "No Next-Day Check — Moving on without a quick 5-minute 24-hour recall check",
    "ko": "다음 날 복습 누락 — 24시간 뒤 5분 인출 점검 없이 새 진도만 나감",
    "zh": "缺少隔天24小时快速回捞——学完直接拼命赶下一章，第二天连5分钟回忆巩固都不做",
    "ja": "翌日の5分復習ゼロ——進めることばかり急ぎ24時間後の短い思い出し点検を省いてしまう",
    "de": "Kein 24-Stunden-Kurzcheck: weiterhetzen ohne 5 Min. Abruf am nächsten Tag",
    "fr": "Zéro révision à 24h : foncer vers la suite sans consacrer 5 min de rappel le lendemain",
    "es": "Sin Repaso al Día Siguiente — Pasar de tema sin chequeo rápido a las 24 horas",
    "pt": "Zero Checagem no Dia Seguinte — Avançar de assunto sem revisão rápida em 24h"
  }
];

  var TIERS = {
  "low": {
    "en": {
      "T": "High Study Friction — Use 15/3 Micro-Starts + Mandatory 2-Min Closed-Book Recall",
      "D": "Cognitive psychology (Roediger & Karpicke, 2006) shows retrieving material from memory beats passive re-reading by 50%+. Starting with low-resistance 15-minute blocks and screen-free 3-minute breaks rebuilds study stamina rapidly.",
      "S": "\"15 minutes focused input, 2 minutes blank-paper recall, 3 minutes standing break without my phone.\"",
      "L": [
        "Start Block 1 at just 15–20 minutes so resistance stays low; extend to 40/10 only if you naturally want to keep going.",
        "Spend the final 2–3 minutes of every block writing 3 key points from memory with the book closed.",
        "Take phone-free breaks (water, stretch, window gaze) so the hippocampus consolidates what you just studied."
      ]
    },
    "ko": {
      "T": "학습 마찰 높음 — 15분/3분 미니 블록 + 2분 백지 인출로 리듬을 살리세요",
      "D": "인지심리학 연구(Roediger & Karpicke, 2006)에 따르면 책을 덮고 직접 떠올리는 인출 연습이 단순 재독보다 장기 기억을 50% 이상 높입니다. 15분 미니 블록과 스마트폰 없는 3분 휴식으로 시작해 보세요.",
      "S": "\"15분 집중 입력 → 2분 책 덮고 백지 인출 → 3분 폰 없는 기지개 휴식.\"",
      "L": [
        "1블록은 부담 없는 15~20분으로 시작하고, 흐름이 붙었을 때만 40/10으로 늘리세요.",
        "매 블록 마지막 2~3분은 책을 덮고 방금 배운 핵심 3가지를 백지에 직접 적어 보세요.",
        "쉬는 시간엔 폰 대신 물 마시기·기지개로 해마가 방금 배운 내용을 정리할 틈을 주세요."
      ]
    },
    "zh": {
      "T": "高学习启动阻力——启用15/3微型起跑 + 每轮末尾强制2分钟闭卷白纸提取",
      "D": "认知心理学经典实验(Roediger & Karpicke, 2006)证实：闭卷主动提取的长期保留率比单纯重读高出50%以上！先用超低心理阻力的15分钟启动、配合3分钟完全无手机休息，学习耐力迅速反弹。",
      "S": "“15分钟专心输入，2分钟合书白纸提取要点，3分钟离机站立远眺绝不摸手机。”",
      "L": [
        "第一轮直接设为极好上手的15–20分钟降低起步心理门槛；真进入流畅状态再顺势拉长至40/10",
        "每个学习块最后2–3分钟合上资料，凭空写出3条刚才学到的核心点",
        "课间3分钟坚决无手机休息（喝水、拉伸、看窗外），让海马体安稳压实刚学进来的记忆"
      ]
    },
    "ja": {
      "T": "学習摩擦が高い状態——「15/3ミニ始動」＋「終了前2分の本閉じ白紙想起」へ",
      "D": "認知心理学の名研究(Roediger & Karpicke, 2006)では、受動的な再読よりも「記憶から引き出す練習」が50%以上高い定着率を生むと証明されています。最初は15分から軽く始めましょう。",
      "S": "「15分の集中インプット → 2分の本閉じ白紙想起 → スマホなしの3分立ち休憩。」",
      "L": [
        "第1ブロックは心理的ハードルの低い15〜20分から始め、勢いに乗った日だけ40/10へ伸ばす",
        "毎ブロック最後の2〜3分は教材を閉じ、記憶だけを頼りに要点を3つ書き出す",
        "休憩中はスマホを見ず（水・ストレッチ・窓の外を見る）海馬の記憶定着を妨げない"
      ]
    },
    "de": {
      "T": "Hohe Lern-Reibung — Starte mit 15/3-Mikroblöcken + 2 Min. Abruf ohne Buch",
      "D": "Kognitionspsychologie (Roediger & Karpicke, 2006) beweist: Aktives Abrufen schlägt passives Wiederlesen um >50 %. Niedrigschwellige 15-Min-Starts plus handylose Pausen bauen Ausdauer schnell auf.",
      "S": "„15 Min. konzentrierter Input, 2 Min. freier Abruf auf leerem Blatt, 3 Min. Stehpause ohne Handy.“",
      "L": [
        "Block 1 bewusst bei leichten 15–20 Min. ansetzen; nur bei echtem Flow auf 40/10 dehnen",
        "Die letzten 2–3 Min. jedes Blocks bei geschlossenen Unterlagen 3 Kernpunkte aus dem Kopf notieren",
        "Pausen komplett handylos gestalten (Wasser, Strecken, Fensterblick), damit der Hippocampus konsolidiert"
      ]
    },
    "fr": {
      "T": "Forte friction d’étude — Blocs d’amorce 15/3 + 2 min de rappel livre fermé",
      "D": "Les travaux de Roediger & Karpicke (2006) montrent que le rappel actif surpasse la relecture passive de plus de 50 %. Démarrer par 15 minutes légères puis faire de vraies pauses sans mobile rebâtit vite l’endurance.",
      "S": "« 15 min d’étude ciblée, 2 min de restitution sur feuille blanche, 3 min debout sans téléphone. »",
      "L": [
        "Lancer le Bloc 1 sur 15–20 min faciles pour lever la résistance ; passer à 40/10 seulement en plein élan",
        "Consacrer les 2–3 dernières minutes support fermé à écrire 3 idées clés de mémoire",
        "Prendre des pauses sans téléphone (eau, étirements, regard au loin) pour laisser l’hippocampe consolider"
      ]
    },
    "es": {
      "T": "Fricción Alta al Estudiar — Micro-Inicios 15/3 + 2 Min Obligatorios con Libro Cerrado",
      "D": "La psicología cognitiva (Roediger y Karpicke, 2006) muestra que recuperar de memoria supera a la relectura pasiva en más del 50%. Empezar con bloques suaves de 15 min y descansos de 3 min sin móvil reconstruye rápido el ritmo.",
      "S": "\"15 minutos de entrada enfocada, 2 minutos de recuerdo en hoja en blanco y 3 minutos de pausa de pie sin celular.\"",
      "L": [
        "Arranca el Bloque 1 en 15–20 minutos para bajar la fricción; alarga a 40/10 solo si el flujo pide seguir.",
        "Dedica los últimos 2–3 minutos de cada bloque a escribir 3 ideas clave de memoria con el libro cerrado.",
        "Toma pausas sin pantallas (agua, estiramiento, mirar por la ventana) para consolidar memoria en el hipocampo."
      ]
    },
    "pt": {
      "T": "Atrito Alto — Use Micro-Inícios 15/3 + 2 Min Obrigatórios de Livro Fechado",
      "D": "A psicologia cognitiva (Roediger & Karpicke, 2006) mostra que puxar conteúdo da memória supera releitura passiva em 50%+. Blocos leves de 15 min com pausas de 3 min sem celular reconstroem o fôlego rápido.",
      "S": "\"15 minutos de estudo focado, 2 minutos anotando do zero em folha limpa e 3 minutos em pé sem celular.\"",
      "L": [
        "Comece o Bloco 1 com apenas 15–20 minutos para vencer a inércia; estique para 40/10 só se fluir bem.",
        "Use os últimos 2–3 minutos de cada bloco para escrever 3 pontos-chave de memória com o livro fechado.",
        "Faça intervalos sem tela (água, alongamento, janela) para o hipocampo consolidar o aprendizado."
      ]
    }
  },
  "mid": {
    "en": {
      "T": "Balanced Learner — Upgrade to 40/10 Flow Blocks With Spaced Recall",
      "D": "You have solid baseline stamina; shifting from passive review to closed-book recall and 40/10 flow blocks will boost retention sharply.",
      "S": "\"40 minutes deep study, 5 minutes closed-book self-quiz, 10 minutes true offline rest.\"",
      "L": [
        "End every 40-minute block with 3 self-test questions written for tomorrow morning.",
        "Keep your smartphone in another room during breaks.",
        "Start tomorrow’s session by answering yesterday’s 3 questions cold."
      ]
    },
    "ko": {
      "T": "안정적 학습 리듬 — 40분 몰입 + 5분 백지 정리 + 10분 오프라인 휴식을 추천합니다",
      "D": "기본 지구력이 좋습니다. 40분 몰입 끝에 5분간 핵심을 스스로 설명해 보는 인출 단계를 넣으면 성적이 크게 뜁니다.",
      "S": "\"40분 깊은 학습 + 5분 셀프 퀴즈 + 10분 완전 오프라인 휴식.\"",
      "L": [
        "매 40분 블록 끝에 내일 아침 스스로에게 낼 문제 3개를 적어 두세요.",
        "쉬는 시간에도 스마트폰은 다른 방에 두고 눈을 쉬게 하세요.",
        "내일 공부는 어제 만든 3문제를 책 없이 풀어보는 것으로 시작하세요."
      ]
    },
    "zh": {
      "T": "平稳学习者——升级到40/10深度流区块 + 间隔提取",
      "D": "你已经有不错基础时长；把结尾复习换成合书自考并换用40/10心流配比，保留率将显著跃升。",
      "S": "“40分钟深度钻研，5分钟合书自测，10分钟纯离线真休息。”",
      "L": [
        "每个40分钟学习块结束顺手给自己出3道留给明早做的小考题",
        "课间休息把手机安稳留在另一个房间里",
        "第二天坐下先裸考做完昨天留下的那3道自测题再开新课"
      ]
    },
    "ja": {
      "T": "安定した学習者——40/10フロー枠＋間隔アクティブリコールへ進化",
      "D": "基礎体力は十分です。終了時の本閉じ自己テストと40/10ペースに切り替えると定着が跳ね上がります。",
      "S": "「40分の深い学習、5分の本閉じセルフクイズ、10分の完全オフ休憩。」",
      "L": [
        "40分ブロックの終わりに明日の朝用の確認クイズを3問だけ書いておく",
        "休憩時間中もスマホは別の部屋に置いたままにする",
        "翌日の勉強はまず昨日の3問を見ずに答えるところから始める"
      ]
    },
    "de": {
      "T": "Ausgewogener Lerner — Auf 40/10-Flowblöcke mit Intervall-Abruf upgraden",
      "D": "Deine Basis-Ausdauer sitzt; geschlossener Selbsttest plus 40/10-Takt steigert die Behaltensquote stark.",
      "S": "„40 Min. tief lernen, 5 Min. Selbsttest ohne Unterlagen, 10 Min. echte Offline-Pause.“",
      "L": [
        "Am Ende jedes 40-Min-Blocks 3 kurze Testfragen für morgen früh notieren",
        "Smartphone auch während der Pausen im Nebenzimmer lassen",
        "Die nächste Einheit morgens kalt mit den 3 Fragen von gestern starten"
      ]
    },
    "fr": {
      "T": "Apprenant équilibré — Passez aux blocs 40/10 avec rappel espacé",
      "D": "Votre endurance de base est bonne ; passer au test livre fermé en rythme 40/10 décuple la rétention.",
      "S": "« 40 min d’étude profonde, 5 min d’auto-test livre fermé, 10 min de vrai repos déconnecté. »",
      "L": [
        "Clôturer chaque bloc de 40 min en préparant 3 questions pour le lendemain matin",
        "Laisser le smartphone dans une autre pièce même pendant la pause",
        "Démarrer la séance du lendemain à froid en répondant aux 3 questions de la veille"
      ]
    },
    "es": {
      "T": "Estudiante Equilibrado — Pasa a Bloques 40/10 con Recuerdo Espaciado",
      "D": "Tienes buena base; cambiar repaso pasivo por autoevaluación a libro cerrado y bloques de 40/10 eleva fuerte la retención.",
      "S": "\"40 minutos de estudio profundo, 5 de autotest sin mirar y 10 de descanso real offline.\"",
      "L": [
        "Termina cada bloque de 40 min redactando 3 preguntas clave para responder mañana.",
        "Deja el smartphone en otro cuarto durante las pausas.",
        "Empieza mañana respondiendo en frío las 3 preguntas de ayer."
      ]
    },
    "pt": {
      "T": "Estudante Equilibrado — Suba para Blocos 40/10 com Revisão Espaçada",
      "D": "Você tem boa base; trocar revisão passiva por autoteste de livro fechado e blocos 40/10 eleva muito a fixação.",
      "S": "\"40 minutos de estudo fundo, 5 minutos de autoteste fechado e 10 minutos offline reais.\"",
      "L": [
        "Feche cada bloco de 40 min escrevendo 3 perguntas rápidas para responder na manhã seguinte.",
        "Deixe o smartphone em outro cômodo durante as pausas.",
        "Comece a sessão de amanhã respondendo de cabeça às 3 perguntas de ontem."
      ]
    }
  },
  "high": {
    "en": {
      "T": "Elite Learning Cadence — Pair 50/10 Deep Blocks With Interleaving",
      "D": "Your focus and retrieval habits are already research-grade. Mixing problem types across blocks strengthens real-world exam transfer.",
      "S": "\"Test myself early, rest cleanly, mix problem types.\"",
      "L": [
        "Interleave 2 related topics inside a single 50-minute practice set.",
        "Teach a tricky concept out loud in 60 seconds (Feynman check).",
        "Protect sleep—overnight memory consolidation locks in your study hours."
      ]
    },
    "ko": {
      "T": "최상급 학습 리듬 — 50/10 딥블록에 교차 학습(인터리빙)을 더해 보세요",
      "D": "집중력과 인출 습관이 학습 과학 정석에 매우 가깝습니다. 유사한 문제 유형을 섞어 푸는 교차 학습으로 응용력을 완성하세요.",
      "S": "\"일찍 스스로 시험하고, 깔끔히 쉬며, 문제 유형을 섞어 응용한다.\"",
      "L": [
        "50분 연습 블록 안에서 연관된 2가지 개념을 섞어 풀어 보세요.",
        "어려운 개념은 60초 안에 소리 내어 쉽게 설명해 보세요(파인만 점검).",
        "수면 중 기억이 정착되므로 시험 전날에도 7시간 이상 잠을 지키세요."
      ]
    },
    "zh": {
      "T": "精英级高效学习节律——用50/10深度块结合“穿插交错练习”",
      "D": "你的专注与主动回忆习惯已是科研级别。在同一轮里交错混合不同题型，考场迁移实战力最强。",
      "S": "“尽早考自己，干净彻底休息，交错混合题型练迁移。”",
      "L": [
        "在单一50分钟练习块中有意识把2个关联知识点交错混练",
        "挑最绕的概念尝试用60秒脱离教材大声讲清（费曼检验）",
        "誓死守住夜里充足睡眠——睡眠才是整晚帮你把白昼学时压实成记忆的引擎"
      ]
    },
    "ja": {
      "T": "エリート学習ペース——50/10ブロック×インターリービング（交互学習）",
      "D": "集中と想起の習慣は研究水準レベルです。複数単元を混ぜて演習すると本番応用力がさらに強まります。",
      "S": "「早めに自分を試し、しっかり休み、異なる問題タイプを混ぜて鍛える。」",
      "L": [
        "50分の演習セットの中で関連する2テーマを交互に混ぜて解く",
        "手強い概念を教材なしで60秒声に出して説明してみる（ファインマン・チェック）",
        "睡眠時間をしっかり守る（夜間の記憶固定が昼の学習を本物にする）"
      ]
    },
    "de": {
      "T": "Top-Lernrhythmus — 50/10-Blöcke mit Interleaving verbinden",
      "D": "Fokus und Abruf sind auf Top-Niveau; gemischtes Üben stärkt den sicheren Transfer in Prüfungen.",
      "S": "„Früh selbst testen, sauber ausruhen, Aufgabentypen mischen.“",
      "L": [
        "Innerhalb eines 50-Min-Sets bewusst 2 verwandte Themen verzahnt üben",
        "Ein kniffliges Konzept frei in 60 Sekunden laut erklären (Feynman-Check)",
        "Schlaf schützen — nächtliche Konsolidierung veredelt deine Lernstunden"
      ]
    },
    "fr": {
      "T": "Cadence d’apprentissage d’élite — Blocs 50/10 et pratique entrelacée",
      "D": "Votre concentration et votre rappel actif sont déjà de très haut niveau ; varier les types d’exercices booste le transfert.",
      "S": "« M’auto-tester tôt, récupérer pleinement et entrelacer les exercices. »",
      "L": [
        "Mélanger 2 notions proches dans une même série pratique de 50 minutes",
        "Expliquer à voix haute une notion ardue en 60 s sans notes (test de Feynman)",
        "Protéger votre sommeil : la consolidation nocturne scelle vos heures d’étude"
      ]
    },
    "es": {
      "T": "Cadencia de Alto Nivel — Combina Bloques 50/10 con Práctica Intercalada",
      "D": "Tus hábitos de foco y recuperación ya siguen la evidencia científica. Mezclar tipos de problemas fortalece la transferencia en exámenes.",
      "S": "\"Me evalúo pronto, descanso limpio y mezclo tipos de ejercicio.\"",
      "L": [
        "Intercala 2 temas relacionados dentro de una misma sesión práctica de 50 minutos.",
        "Explica un concepto difícil en voz alta en 60 segundos (prueba Feynman).",
        "Protege el sueño nocturno: ahí se consolida lo estudiado."
      ]
    },
    "pt": {
      "T": "Cadência de Elite — Combine Blocos 50/10 com Prática Intercalada",
      "D": "Seus hábitos de foco e evocação já seguem o estado da arte. Alternar tipos de questão reforça a transferência na prova.",
      "S": "\"Testo-me cedo, descanso limpo e misturo tipos de problema.\"",
      "L": [
        "Intercale 2 tópicos próximos dentro do mesmo bloco prático de 50 minutos.",
        "Explique um conceito difícil em voz alta em 60 segundos (técnica Feynman).",
        "Proteja o sono — a consolidação noturna trava o estudo na memória."
      ]
    }
  }
};

  var STORAGE_KEY = "dopabrain_study_pomodoro_customizer_v1";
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
      window.gtag('event', "study_pomodoro_customizer_complete", {
        tool_slug: "study-pomodoro-customizer",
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
      var shareUrl = "https://dopabrain.com/portal/tools/study-pomodoro-customizer.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
      }
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute();
      var tObj = pickTier(res.tier);
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "study-pomodoro-customizer",
        filename: "dopabrain-study-pomodoro-customizer-card.png",
        badge: t('kicker'),
        headline: tObj.T,
        subtitle: t('meterLabel') + ': ' + res.pct + '%',
        metrics: [
          { label: t('cardIdxLabel') || 'Index', value: res.pct + '%' },
          { label: t('cardModeLabel') || 'Mode', value: res.band.toUpperCase() }
        ],
        quote: tObj.S,
        accent: "#3b82f6",
        accent2: "#8b5cf6"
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
