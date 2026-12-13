/* Work-From-Home 5-Minute Shutdown Ritual Builder
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "Work-From-Home 5-Minute Shutdown Ritual Builder | DopaBrain",
    "metaDesc": "Working from your living room or bedroom and feeling like your workday never truly ends at 6 PM? Audit 5 remote-work bleed leaks locally and install a crisp 5-minute physical off-switch.",
    "kicker": "REMOTE WORK BOUNDARY • 5-MINUTE SHUTDOWN RITUAL",
    "heroTitle": "Work-From-Home 5-Minute Shutdown Ritual Builder",
    "heroLead": "Working from your living room or bedroom and feeling like your workday never truly ends at 6 PM? Audit 5 remote-work bleed leaks locally and install a crisp 5-minute physical off-switch.",
    "chip1": "5 WFH Bleed Leaks",
    "chip2": "5-Min Off-Switch",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • CHECK WHERE WORK BLEEDS INTO HOME LIFE (1 = CLEAN, 5 = ALWAYS ON)",
    "step1Title": "What keeps your brain stuck in \"work mode\" after logging off at home?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: My 3-step physical 5-minute shutdown sequence (e.g., close laptop → change shirt → 10-min walk, 100% local):",
    "ctaBtn": "Build My 5-Minute Shutdown Ritual",
    "resultBadge": "STEP 2 • YOUR REMOTE-WORK PSYCHOLOGICAL DETACHMENT PLAN",
    "noteTitle": "My Daily 5-Minute Physical Off-Switch",
    "meterLabel": "Evening Detachment Strength",
    "scriptTitle": "Zeigarnik-Effect Closure Cue",
    "stepsTitle": "3 Research-Backed Moves to Separate Desk from Home",
    "stickyTitle": "Is blurred work-from-home time quietly fueling burnout?",
    "stickySub": "Take the free 90-second Burnout Test next",
    "stickyBtn": "Burnout Test →",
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
    "title": "재택근무 완벽 퇴근·5분 업무 종료 스위치 빌더 | DopaBrain",
    "metaDesc": "집에서 일하다 보니 오후 6시가 지나도 머릿속 업무 탭이 계속 열려 있나요? 5가지 재택 경계 누수를 점검하고 뇌에 퇴근 신호를 주는 5분 물리적 스위치를 설계하세요.",
    "kicker": "재택근무 퇴근 스위치 · 5분 업무 종료 의식 빌더",
    "heroTitle": "재택근무 완벽 퇴근·5분 업무 종료 스위치 빌더",
    "heroLead": "집에서 일하다 보니 오후 6시가 지나도 머릿속 업무 탭이 계속 열려 있나요? 5가지 재택 경계 누수를 점검하고 뇌에 퇴근 신호를 주는 5분 물리적 스위치를 설계하세요.",
    "chip1": "5가지 재택 경계 누수",
    "chip2": "5분 퇴근 스위치",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 재택근무와 일상이 섞이는 지점 점검 (1 = 분리됨, 5 = 계속 이어짐)",
    "step1Title": "집에서 일과를 마친 뒤에도 뇌가 계속 \"업무 모드\"에 머무르는 이유는?",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
    "inputLabel": "선택: 나만의 5분 물리적 퇴근 시퀀스 3단계 (예: 노트북 덮기 → 옷 갈아입기 → 10분 산책, 100% 로컬):",
    "ctaBtn": "내 5분 재택 퇴근 스위치 완성하기",
    "resultBadge": "2단계 • 재택근무 심리적 분리(퇴근) 프로토콜",
    "noteTitle": "나의 매일 5분 물리적 퇴근 의식",
    "meterLabel": "퇴근 후 심리적 분리 지수",
    "scriptTitle": "미완성 업무 생각을 닫는 종료 선언 문장",
    "stepsTitle": "책상과 집을 확실히 분리하는 3가지 습관",
    "stickyTitle": "흐릿한 재택 경계선이 만성 번아웃으로 이어지고 있지는 않을까요?",
    "stickySub": "무료 90초 번아웃 테스트로 회복 필요도 점검하기",
    "stickyBtn": "번아웃 테스트 →",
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
    "title": "居家办公下班“5分钟物理关机仪式”生成器 | DopaBrain",
    "heroTitle": "居家办公下班5分钟物理关机仪式生成器",
    "heroLead": "没有了上下班通勤路，大脑分不清什么时候才算彻底下班？本地梳理5大居家残余挂念点，用一套5分钟物理关机动作帮大脑合上工作电脑。",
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
    "metaDesc": "在客厅或卧室远程办公，总觉得晚上6点过了上班模式还在脑海里继续亮灯？本地诊断5大居家混界漏电点，设定干脆的5分钟物理收工开关。",
    "kicker": "居家办公边界 • 5分钟下班关机仪式",
    "chip1": "5大混界漏电",
    "chip2": "5分钟关机开关",
    "step1Badge": "第 1 步 • 排查工作如何渗入居家私人生活（1 = 泾渭分明，5 = 永远在线）",
    "step1Title": "居家下线后，是什么让你的大脑还一直挂在“上班档位”退不出来？",
    "step1Sub": "全部评估与关机仪式步骤仅保存在当前浏览器，100%私密。",
    "inputLabel": "选填：我的3步物理5分钟收工顺序（例如：合上笔记本→换上家居服→出门走10分钟，100%本地）：",
    "ctaBtn": "生成我的5分钟物理下班仪式",
    "resultBadge": "第 2 步 • 你的居家心理下班抽离协议",
    "noteTitle": "我每日的5分钟物理收工开关",
    "meterLabel": "晚间心理抽离度",
    "scriptTitle": "消灭蔡加尼克未完记忆的“收工封口宣言”",
    "stepsTitle": "用心理学动作把书桌彻底还给生活的3步法则",
    "stickyTitle": "居家与上班混成一团是不是正悄悄燃起慢性职业倦怠？",
    "stickySub": "做一次免费90秒倦怠风险测试",
    "stickyBtn": "倦怠检查 →"
  },
  "ja": {
    "title": "在宅ワーク完璧オフ「5分シャットダウン儀式」ビルダー | DopaBrain",
    "heroTitle": "在宅ワーク5分シャットダウン儀式ビルダー",
    "heroLead": "通勤時間がないぶん脳が「もう仕事は終わり」と認識できなくなっていませんか？5つの在宅境界漏れをローカル点検し、5分で切り替わる物理スイッチを設定します。",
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
    "metaDesc": "自宅のリビングや寝室で働いているせいで18時を過ぎても仕事モードが切れませんか？5つの公私混同漏れを点検し脳に終業を伝える5分スイッチを作ります。",
    "kicker": "テレワーク境界 • 5分終業シャットダウン儀式",
    "chip1": "5つの公私混同",
    "chip2": "5分オフスイッチ",
    "step1Badge": "STEP 1 • 仕事が自宅時間に染み出すポイントを評価（1 = 分離、5 = 常時オン）",
    "step1Title": "PCを閉じたあとも脳が「仕事モード」に居座り続ける原因は何ですか？",
    "step1Sub": "回答と終業ルーティンメモはブラウザ内のみに保存され外部送信されません。",
    "inputLabel": "任意：自分の5分・物理的終業シークエンス3ステップ（例：PC閉じる→着替える→10分散歩、100% ローカル）：",
    "ctaBtn": "5分シャットダウン儀式を作る",
    "resultBadge": "STEP 2 • 在宅ワーク後の心理的デタッチメント計画",
    "noteTitle": "毎日実践する5分物理オフスイッチ",
    "meterLabel": "夜の心理的切り替え度",
    "scriptTitle": "ツァイガルニク効果（未完了のモヤモヤ）を閉じる終業合図",
    "stepsTitle": "仕事机と自宅の休息をくっきり分ける3つの研究に基づく手",
    "stickyTitle": "曖昧な在宅時間の境界線が静かなバーンアウトを進めていませんか？",
    "stickySub": "無料の90秒バーンアウト診断へ",
    "stickyBtn": "燃え尽き診断 →"
  },
  "es": {
    "title": "Creador de Ritual de Cierre en Teletrabajo (5 Minutos) | DopaBrain",
    "metaDesc": "¿Trabajas desde casa y sientes que la jornada no termina a las 6 PM? Audita 5 fugas del trabajo remoto en local e instala un interruptor de cierre en 5 minutos.",
    "kicker": "LÍMITE DE TELETRABAJO • RITUAL DE CIERRE DE 5 MINUTOS",
    "heroTitle": "Creador de Ritual de Cierre en Teletrabajo (5 Minutos)",
    "heroLead": "¿Trabajas desde tu sala o habitación y sientes que la oficina nunca cierra? Evalúa 5 fugas de límites en local e instala un apagado físico en 5 minutos.",
    "chip1": "5 Fugas en Teletrabajo",
    "chip2": "Apagado en 5 Min",
    "chip3": "100% Privado (Local)",
    "step1Badge": "PASO 1 • REVISA DÓNDE EL TRABAJO INVADE TU CASA (1 = CLARO, 5 = SIEMPRE ACTIVO)",
    "step1Title": "¿Qué mantiene tu cerebro en \"modo trabajo\" tras cerrar sesión en casa?",
    "step1Sub": "Todas tus respuestas permanecen 100% privadas en tu navegador local; ningún dato personal sale del dispositivo.",
    "inputLabel": "Opcional: Mi secuencia física de 3 pasos en 5 minutos (ej. cerrar laptop → cambiar camiseta → caminar 10 min, 100% local):",
    "ctaBtn": "Crear Mi Ritual de Cierre de 5 Min",
    "resultBadge": "PASO 2 • TU PLAN DE DESCONEXIÓN PSICOLÓGICA EN TELETRABAJO",
    "noteTitle": "Mi Interruptor Físico Diario de 5 Minutos",
    "meterLabel": "Fuerza de Desconexión Nocturna",
    "scriptTitle": "Señal de Cierre para el Efecto Zeigarnik",
    "stepsTitle": "3 Pasos con Evidencia para Separar el Escritorio del Hogar",
    "stickyTitle": "¿El horario difuso en casa está alimentando burnout silencioso?",
    "stickySub": "Haz el Test de Burnout gratuito de 90 segundos",
    "stickyBtn": "Test de Burnout →",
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
    "title": "Criador de Ritual de Encerramento no Home Office (5 Minutos) | DopaBrain",
    "metaDesc": "Trabalhando de casa e sentindo que o expediente nunca acaba às 18h? Audite 5 vazamentos do home office localmente e instale um desligamento físico em 5 minutos.",
    "kicker": "LIMITE NO HOME OFFICE • RITUAL DE FECHAMENTO DE 5 MINUTOS",
    "heroTitle": "Criador de Ritual de Encerramento no Home Office (5 Minutos)",
    "heroLead": "Trabalha da sala ou do quarto e sente que o dia nunca fecha? Mapeie 5 vazamentos do remoto no navegador e crie um botão de desligamento físico em 5 minutos.",
    "chip1": "5 Vazamentos no Remoto",
    "chip2": "Desligamento 5 Min",
    "chip3": "100% Privado (Local)",
    "step1Badge": "PASSO 1 • VEJA ONDE O TRABALHO INVADE A CASA (1 = LIMPO, 5 = SEMPRE LIGADO)",
    "step1Title": "O que mantém seu cérebro em \"modo trabalho\" após encerrar em casa?",
    "step1Sub": "Todas as suas respostas ficam 100% privadas no navegador local; nenhum dado pessoal sai do dispositivo.",
    "inputLabel": "Opcional: Minha sequência física de 3 passos em 5 minutos (ex.: fechar notebook → trocar camisa → caminhar 10 min, 100% local):",
    "ctaBtn": "Criar Meu Ritual de Encerramento de 5 Min",
    "resultBadge": "PASSO 2 • SEU PLANO DE DESCONEXÃO PSICOLÓGICA NO HOME OFFICE",
    "noteTitle": "Meu Desligamento Físico Diário de 5 Minutos",
    "meterLabel": "Força de Desconexão Noturna",
    "scriptTitle": "Sinal de Fechamento do Efeito Zeigarnik",
    "stepsTitle": "3 Passos Científicos para Separar a Mesa da Casa",
    "stickyTitle": "Horário borrado em casa está gerando burnout silencioso?",
    "stickySub": "Faça o Teste de Burnout gratuito de 90 segundos",
    "stickyBtn": "Teste de Burnout →",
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
    "title": "Homeoffice 5-Minuten-Feierabend-Ritual Generator | DopaBrain",
    "heroTitle": "Homeoffice 5-Minuten-Shutdown-Ritual Builder",
    "heroLead": "Ohne Arbeitsweg merkt dein Gehirn abends kaum, dass wirklich Schluss ist. Analysiere 5 typische Homeoffice-Lecks lokal und installiere deinen physischen 5-Min-Schalter.",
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
    "metaDesc": "Im Wohn- oder Schlafzimmer arbeiten, bis der Arbeitstag um 18 Uhr innerlich nie wirklich endet? Prüfe 5 Homeoffice-Lecks lokal für einen klaren 5-Min-Schalter.",
    "kicker": "REMOTE-GRENZE • 5-MIN-FEIERABEND-RITUAL",
    "chip1": "5 Homeoffice-Lecks",
    "chip2": "5-Min-Schalter",
    "step1Badge": "SCHRITT 1 • ENTRIESELUNG INS PRIVATLEBEN PRÜFEN (1 = KLAR, 5 = DAUER-AN)",
    "step1Title": "Was hält dein Gehirn nach dem Ausloggen zuhause weiter im Arbeitsmodus?",
    "step1Sub": "Alle Notizen bleiben zu 100 % privat und lokal in deinem Browser.",
    "inputLabel": "Optional: Meine 3 physischen 5-Min-Schritte (z. B. Laptop zu → Shirt wechseln → 10 Min. raus, 100 % lokal):",
    "ctaBtn": "Mein 5-Minuten-Shutdown-Ritual bauen",
    "resultBadge": "SCHRITT 2 • DEIN HOMEOFFICE-ABSCHALT-PROTOKOLL",
    "noteTitle": "Mein täglicher 5-Min-Physisch-Schalter",
    "meterLabel": "Abendliche Abschalt-Tiefe",
    "scriptTitle": "Zeigarnik-Abschlussformel für offene Aufgaben",
    "stepsTitle": "3 erforschte Schritte, um Schreibtisch und Zuhause zu trennen",
    "stickyTitle": "Füttert die verschwommene Homeoffice-Zeit still deinen Burnout?",
    "stickySub": "Kostenlosen 90-Sek-Burnout-Test machen",
    "stickyBtn": "Burnout-Test →"
  },
  "fr": {
    "title": "Télétravail : Créer son Rituel de Déconnexion en 5 Min | DopaBrain",
    "heroTitle": "Rituel Physique de Fin de Journée Télétravail (5 Min)",
    "heroLead": "Sans trajet retour, le cerveau reste coincé en mode boulot toute la soirée. Repérez 5 fuites en local et installez une séquence physique de fermeture en 5 minutes.",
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
    "metaDesc": "Travailler depuis le salon ou la chambre avec la sensation que la journée ne s’arrête jamais à 18h ? Auditez 5 fuites du télétravail en local pour poser un vrai bouton Off.",
    "kicker": "FRONTIÈRE TÉLÉTRAVAIL • RITUEL FIN DE JOURNÉE 5 MIN",
    "chip1": "5 fuites maison",
    "chip2": "Coupure 5 min",
    "step1Badge": "ÉTAPE 1 • REPÉRER LE MÉLANGE PRO / PERSO (1 = NET, 5 = TOUJOURS ACTIF)",
    "step1Title": "Qu’est-ce qui garde votre esprit en « mode travail » le soir chez vous ?",
    "step1Sub": "Vos réglages restent 100 % locaux dans votre navigateur, rien n’est transmis.",
    "inputLabel": "Optionnel : Ma séquence physique en 3 gestes (ex. fermer le PC → changer de haut → marcher 10 min, 100 % local) :",
    "ctaBtn": "Créer mon rituel de fermeture 5 min",
    "resultBadge": "ÉTAPE 2 • VOTRE PROTOCOLE DE DÉTACHEMENT SOIR",
    "noteTitle": "Mon bouton Off quotidien de 5 minutes",
    "meterLabel": "Force de coupure vespérale",
    "scriptTitle": "Phrase de clôture contre l’effet Zeigarnik",
    "stepsTitle": "3 leviers scientifiques pour séparer bureau et vie privée",
    "stickyTitle": "Cette frontière floue à domicile alimente-t-elle un burn-out ?",
    "stickySub": "Faire le test gratuit Burn-out en 90 s",
    "stickyBtn": "Test Burn-out →"
  },
  "ru": {
    "title": "5-минутный ритуал завершения удалёнки | DopaBrain",
    "heroTitle": "5-минутный ритуал завершения удалёнки",
    "heroLead": "Отделите работу дома от вечера с помощью чёткого 5-минутного ритуала.",
    "back": "← Wellness Lab"
  },
  "hi": {
    "title": "वर्क-फ्रॉम-होम 5-मिनट शटडाउन रिचुअल | DopaBrain",
    "heroTitle": "वर्क-फ्रॉम-होम 5-मिनट शटडाउन रिचुअल",
    "heroLead": "रिमोट काम को शाम में घुसने से रोकें और 5-मिनट का स्पष्ट ऑफ-स्विच बनाएं।",
    "back": "← Wellness Lab"
  },
  "id": {
    "title": "Ritual Selesai Kerja WFH 5 Menit | DopaBrain",
    "heroTitle": "Ritual Selesai Kerja WFH 5 Menit",
    "heroLead": "Hentikan kerja remote merembes ke malam hari dengan saklar fisik 5 menit.",
    "back": "← Wellness Lab"
  },
  "tr": {
    "title": "Evden Çalışma 5 Dakikalık Kapanış Ritüeli | DopaBrain",
    "heroTitle": "Evden Çalışma 5 Dakikalık Kapanış Ritüeli",
    "heroLead": "Uzaktan çalışmanın akşama taşmasını 5 dakikalık fiziksel kapanışla durdurun.",
    "back": "← Wellness Lab"
  }
};

  var AXES = [
  {
    "id": "visible_laptop",
    "en": "Open Laptop in Sight — Seeing your glowing work monitor from the couch or bed all evening",
    "ko": "시야 속 업무 노트북 — 소파나 침대에서도 켜진 업무 모니터가 계속 눈에 들어옴",
    "zh": "工作电脑仍在客厅/卧室视线里——晚上躺沙发或床上都能瞄见发光的工作屏幕",
    "ja": "視界に仕事PC——ソファやベッドからでもデスクの業務用モニターが見えている",
    "de": "Sichtbarer Arbeits-Laptop: vom Sofa oder Bett aus ständig auf den Monitor schauen",
    "fr": "Ordinateur pro toujours en vue depuis le canapé ou le lit toute la soirée",
    "es": "Laptop Abierta a la Vista — Ver la pantalla encendida desde el sofá o la cama toda la noche",
    "pt": "Notebook Aberto à Vista — Ver o monitor brilhando do sofá ou da cama a noite toda"
  },
  {
    "id": "zeigarnik_loops",
    "en": "Unwritten Loose Ends — Stopping abruptly without jotting tomorrow’s first step, so tasks replay at dinner",
    "ko": "미정리 잔여 업무 — 내일 첫 할 일을 안 적고 덮어 저녁 내내 머릿속에 맴돔",
    "zh": "没写收尾直接合盖——没写明日第一件具体待办，于是工作悬念在吃晚饭时反复蹦出来",
    "ja": "やり残しメモなし——明日の最初の一手を書かずに閉じたため夕食中も頭に残る",
    "de": "Offene Zeigarnik-Schleifen: abrupt stoppen ohne morgigen ersten Schritt aufzuschreiben",
    "fr": "Boucles ouvertes (Zeigarnik) : arrêter sans noter le premier pas du lendemain",
    "es": "Pendientes Sin Anotar — Cerrar de golpe sin apuntar el primer paso de mañana y rumiar en la cena",
    "pt": "Pendências Sem Anotar — Parar de repente sem registrar o primeiro passo de amanhã"
  },
  {
    "id": "phone_work_chat",
    "en": "Work Chat on Personal Phone — Glancing at Slack/Teams/work email from the kitchen or sofa",
    "ko": "개인폰 업무 메신저 — 저녁 식사 중이나 소파에서 슬랙·업무 메일을 습관적으로 확인",
    "zh": "私人手机装工作群/邮箱——在厨房做饭或坐沙发时习惯性扫一眼Slack/工作消息",
    "ja": "私用スマホの仕事チャット——キッチンやソファでついSlackやメールを開いてしまう",
    "de": "Job-Chat auf dem Privathandy: auf dem Sofa oder in der Küche kurz in Slack/Mail schauen",
    "fr": "Messagerie pro sur le téléphone perso consultée machinalement sur le canapé",
    "es": "Chat Laboral en Teléfono Personal — Mirar Slack, Teams o correo desde la cocina o el sillón",
    "pt": "Chat de Trabalho no Celular Pessoal — Espiar Slack, Teams ou e-mail da cozinha ou sofá"
  },
  {
    "id": "same_outfit_room",
    "en": "Zero Sensory Transition — Staying in the exact same chair, lighting, and clothes after 6 PM",
    "ko": "감각 전환 부재 — 6시 이후에도 똑같은 옷·조명·자리에서 계속 머무름",
    "zh": "全无感官环境切换——晚上6点后还穿着同样衣服、开着同样惨白顶灯、坐在同个椅子里",
    "ja": "感覚の切り替えゼロ——18時を過ぎても同じ服・同じ照明・同じ椅子に居続けている",
    "de": "Null Sinneswechsel: nach 18 Uhr dieselben Klamotten, dasselbe kalte Licht, derselbe Stuhl",
    "fr": "Zéro transition sensorielle : mêmes vêtements, même éclairage et même chaise après 18h",
    "es": "Cero Transición Sensorial — Quedarte en la misma silla, luz y ropa después de las 18:00",
    "pt": "Zero Transição Sensorial — Continuar na mesma cadeira, luz e roupa após 18h"
  },
  {
    "id": "no_fake_commute",
    "en": "Missing Transition Buffer — Jumping straight from final call to dinner with zero decompression gap",
    "ko": "퇴근길 완충 부재 — 마지막 회의 직후 숨 돌릴 틈 없이 바로 저녁 일상으로 넘어감",
    "zh": "缺失下班过渡缓冲——刚结束最后一个语音会，零喘息直接端碗做家务",
    "ja": "通勤代わりの余白ゼロ——最終会議から1秒も間を置かずそのまま夕飯・家事に突入",
    "de": "Kein Übergangs-Puffer: direkt vom letzten Call ins Abendessen ohne kurze Dekompression",
    "fr": "Aucun sas de transition : passer directement du dernier appel au dîner sans souffler",
    "es": "Sin Colchón Entre Llamadas y Cena — Saltar de la última videollamada a la mesa sin pausa",
    "pt": "Sem Pausa Até o Jantar — Pular da última chamada direto para o jantar sem respiro"
  }
];

  var TIERS = {
  "low": {
    "en": {
      "T": "Blurred Always-On Home — Install a Physical Closing Ritual & Fake Commute Today",
      "D": "Organizational psychologist Sabine Sonnentag proved \"psychological detachment\" after hours is the single strongest predictor of next-day recovery. Without an office commute, your brain needs a deliberate 5-minute closing sequence to release the Zeigarnik open-loop effect.",
      "S": "\"Tomorrow’s top 2 priorities are written down safely. The office is closed until 9 AM—my home belongs to rest now.\"",
      "L": [
        "Spend 2 minutes writing tomorrow’s #1–2 starting steps so your brain drops unfinished loops (Zeigarnik closure).",
        "Physically close and cover/stash your work laptop out of sight + switch room lighting from bright cool to warm.",
        "Take a 10-minute \"fake commute\" (walk around the block, change shirts, or play one favorite song)."
      ]
    },
    "ko": {
      "T": "경계 붕괴 상태 — 오늘부터 물리적 덮개 의식과 10분 \"가짜 퇴근길\"을 설치하세요",
      "D": "조직심리학자 자비네 조넨타크의 연구에 따르면 퇴근 후 \"심리적 분리\"가 다음 날 회복력의 가장 강력한 예측 변수입니다. 출퇴근길이 없는 재택에서는 의도적인 5분 종료 시퀀스가 뇌에 퇴근 신호를 전달합니다.",
      "S": "\"내일 아침 첫 할 일 2가지를 안전하게 적어 두었어. 오전 9시까지 사무실은 문 닫음—이제 이 공간은 온전한 내 집이야.\"",
      "L": [
        "퇴근 전 2분간 내일 아침 바로 시작할 1~2가지를 메모해 미완성 업무 잔상을 닫으세요.",
        "업무 노트북을 덮어 시야 밖 서랍이나 덮개 아래로 치우고 방 조명을 따뜻한 전구색으로 바꾸세요.",
        "동네 한 바퀴 10분 산책·옷 갈아입기·좋아하는 노래 1곡으로 나만의 \"가짜 퇴근길\"을 만드세요."
      ]
    },
    "zh": {
      "T": "居家全时混线——今天就搭好物理收工仪式 + 10分钟“假装通勤”",
      "D": "组织心理学家Sabine Sonnentag的大量追踪证明：下班后的“心理抽离”(Psychological Detachment)是预测次日精力恢复的第一因子。在家没了地铁通勤，你需要5分钟明确收工动作告诉大脑合上未完任务(Zeigarnik闭环)。",
      "S": "“明天最重要的前两件事已安稳写上纸面。办公室今晚正式打烊到明早9点——现在我屋里的一切属于休息与生活。”",
      "L": [
        "下线前花2分钟写好明天最先动手的1–2件事，让大脑安心放手闭环",
        "物理合上工作笔记本并放进抽屉/包里彻底眼不见为净 + 房间冷白灯切成暖色台灯",
        "来一趟10分钟“假通勤”（下楼绕小区走一圈、换下工装T恤或放一首最喜欢的下班歌）"
      ]
    },
    "ja": {
      "T": "常時オンの公私混同——「物理クローズ儀式＋10分の偽通勤」を今日から設置",
      "D": "組織心理学者サビネ・ゾンネンタークの研究では、終業後の「心理的デタッチメント（頭を切り離すこと）」が翌日の回復力を最も強く左右します。",
      "S": "「明日の最重要2件は紙に安全に預けた。オフィスは朝9時まで閉店。ここから先の部屋は休息と私の時間。」",
      "L": [
        "終了前2分で明日の最初の一手1〜2個を紙に書き出し脳の未完了ループ（ツァイガルニク効果）を閉じる",
        "ノートPCを物理的に閉じて視界外へ片づけ、部屋の照明を昼白色から暖色へ切り替える",
        "10分間の「疑似通勤」（外をひと回り歩く・部屋着に着替える・お気に入りの1曲を流す）を挟む"
      ]
    },
    "de": {
      "T": "Verschwommene Dauerbereitschaft — Physisches Abschlussritual & Fake-Arbeitsweg starten",
      "D": "Arbeitspsychologin Sabine Sonnentag zeigte: „Psychologisches Abschalten“ nach Feierabend ist der stärkste Prädiktor für Erholung am nächsten Tag. Ohne Pendelweg braucht dein Gehirn 5 Min. bewusstes Beenden.",
      "S": "„Die Top 2 für morgen stehen sicher auf dem Papier. Das Büro hat bis 9 Uhr zu — mein Zuhause gehört jetzt der Erholung.“",
      "L": [
        "2 Minuten lang morgen anstehende 1–2 Startpunkte aufschreiben (Zeigarnik-Schleife schließen)",
        "Arbeits-Laptop zuklappen und außer Sichtweite legen + Raumlicht von kalt auf warm umschalten",
        "Einen 10-Minuten-„Fake-Arbeitsweg“ machen (kurz um den Block gehen, Shirt wechseln, Lieblingssong)"
      ]
    },
    "fr": {
      "T": "Forte confusion maison/travail — Installez un rituel physique & un « faux trajet »",
      "D": "Les travaux de Sabine Sonnentag prouvent que le détachement psychologique le soir est le facteur n°1 de récupération. Sans trajet retour, votre cerveau a besoin d’une clôture nette en 5 minutes.",
      "S": "« Mes 2 priorités de demain sont posées par écrit. Le bureau ferme jusqu’à 9h — cet appartement redevient un lieu de repos. »",
      "L": [
        "Noter 2 min les 1 ou 2 premiers gestes de demain pour fermer l’effet Zeigarnik",
        "Fermer et ranger physiquement l’ordinateur pro hors de vue + passer à une lumière chaude",
        "Faire un « faux trajet retour » de 10 min (tour du pâté de maisons, changer de tenue ou chanson favorite)"
      ]
    },
    "es": {
      "T": "Casa Siempre en Modo Oficina — Instala Hoy un Ritual de Cierre y un \"Trayecto Falso\"",
      "D": "La psicóloga organizacional Sabine Sonnentag demostró que la \"desconexión psicológica\" tras trabajar es el mayor predictor de recuperación al día siguiente. Sin trayecto de vuelta, tu cerebro necesita 5 minutos deliberados para cerrar bucles abiertos (efecto Zeigarnik).",
      "S": "\"Las 2 prioridades de mañana ya están anotadas a salvo. La oficina cierra hasta las 9 AM: mi casa es para descansar.\"",
      "L": [
        "Dedica 2 minutos a escribir los pasos #1 y #2 de mañana para soltar tareas pendientes (cierre Zeigarnik).",
        "Cierra y guarda la laptop fuera de vista y cambia la luz del cuarto de fría intensa a cálida.",
        "Haz un \"trayecto falso\" de 10 minutos (da la vuelta a la manzana, cámbiate de ropa o pon tu canción favorita)."
      ]
    },
    "pt": {
      "T": "Casa Sempre em Modo Trabalho — Instale Hoje um Ritual de Fechamento e \"Trajeto Falso\"",
      "D": "A pesquisadora Sabine Sonnentag provou que o \"desapego psicológico\" após o expediente é o maior preditor de energia no dia seguinte. Sem deslocamento físico, o cérebro precisa de 5 minutos intencionais para fechar abas mentais (efeito Zeigarnik).",
      "S": "\"As 2 prioridades de amanhã estão anotadas com segurança. O escritório fechou até as 9h — minha casa agora pertence ao descanso.\"",
      "L": [
        "Gaste 2 minutos escrevendo os passos #1 e #2 de amanhã para o cérebro soltar pendências.",
        "Feche e guarde o notebook fora de vista e mude a luz do cômodo de fria para morna.",
        "Faça um \"trajeto falso\" de 10 minutos (volta no quarteirão, trocar de camiseta ou ouvir uma música)."
      ]
    }
  },
  "mid": {
    "en": {
      "T": "Partial Detachment — Silence Evening Work Pings & Change Lighting",
      "D": "Your end-of-day boundary works most evenings, yet stray chat pings pull you right back into problem-solving. Scheduled notification pause closes that leak.",
      "S": "\"Work notifications sleep from 6:30 PM to 8:30 AM so my evenings stay genuinely restorative.\"",
      "L": [
        "Enable automatic quiet schedule on work chat/email apps every evening.",
        "Change one sensory cue at log-off (lamp, candle, music, or comfy hoodie).",
        "Avoid \"just checking one quick email\" after dinner."
      ]
    },
    "ko": {
      "T": "부분 분리 상태 — 저녁 업무 알림 자동 차단과 조명 전환만 더하세요",
      "D": "대체로 잘 마무리하고 있지만 가끔 울리는 업무 알림이 저녁 집중을 깨뜨립니다. 자동 알림 일시중지만 설정해도 완벽해집니다.",
      "S": "\"오후 6시 30분부터 다음 날 아침까지 업무 알림을 재워야 저녁이 진짜 휴식이 된다.\"",
      "L": [
        "업무 메신저·메일 앱에 매일 저녁 자동 방해금지 일정을 설정하세요.",
        "퇴근 시각에 조명·음악·편한 옷 중 감각 신호 1가지를 반드시 바꾸세요.",
        "저녁 식사 후 \"딱 한 통만 확인\" 습관을 의식적으로 멈추세요."
      ]
    },
    "zh": {
      "T": "部分抽离——把晚间工作消息彻底静音并切换室内灯光氛围",
      "D": "你大部分晚上关得住工作；主要是零星跳出的聊天提醒会把大脑瞬间拖回解题状态。设置定时免打扰就能补上最后一个口子。",
      "S": "“每晚18:30到次日8:30工作提示音进入休眠，确保我的夜晚真正回血。”",
      "L": [
        "在工作聊天与邮箱App开启每晚自动定时勿扰时段",
        "每天收工固定换一个感官线索（暖灯、香薰、轻音乐或换件柔软帽衫）",
        "坚决戒掉晚饭后“我就顺便瞥一眼邮件”的小手痒"
      ]
    },
    "ja": {
      "T": "部分的な切り替え——夜の業務通知を自動停止し照明・音を変える",
      "D": "おおむね終業できていますが、ときどき届く通知が脳を仕事モードへ引き戻します。自動おやすみ設定で隙間を塞ぎましょう。",
      "S": "「18:30〜翌8:30は業務通知を自動スリープにし、夜の時間を本物の回復に充てる。」",
      "L": [
        "ビジネスチャットやメールアプリの自動夜間サイレント設定をオンにする",
        "ログオフ合図として照明・ルームウェア・音楽など五感のどれか1つを毎日変える",
        "夕食後の「念のため1通だけ確認」をやめる"
      ]
    },
    "de": {
      "T": "Teilweises Abschalten — Abend-Pings stumm schalten & Lichtstimmung wechseln",
      "D": "Meist klappt der Feierabend; einzelne Chat-Benachrichtigungen ziehen dich jedoch sofort zurück ins Problemlösen.",
      "S": "„Arbeits-Benachrichtigungen ruhen von 18:30 bis 8:30 Uhr — mein Abend bleibt erholsam.“",
      "L": [
        "Automatische Ruhezeit für Job-Chats & Mails jeden Abend aktivieren",
        "Beim Ausloggen bewusst 1 Sinnesreiz ändern (Lampe, Musik oder bequemer Pulli)",
        "Auf „nur kurz eine Mail nach dem Essen“ verzichten"
      ]
    },
    "fr": {
      "T": "Coupure partielle — Coupez les notifications du soir & changez d’ambiance",
      "D": "Vous déconnectez souvent bien, mais un ping isolé réactive aussitôt votre cerveau analytique.",
      "S": "« Les notifications pro dorment de 18h30 à 8h30 pour que mes soirées régénèrent vraiment. »",
      "L": [
        "Programmer automatiquement les heures calmes sur vos apps de messagerie pro",
        "Changer un repère sensoriel au moment de couper (lampe chaude, musique, sweat confortable)",
        "Éviter le réflexe « je regarde juste un mail » après le dîner"
      ]
    },
    "es": {
      "T": "Desconexión Parcial — Pausa Notificaciones Nocturnas y Cambia la Luz",
      "D": "Tu límite funciona casi todas las tardes, pero mensajes sueltos te devuelven al trabajo. Programar silencio nocturno sella esa fuga.",
      "S": "\"Las notificaciones laborales duermen de 18:30 a 8:30 para que mis noches recuperen energía real.\"",
      "L": [
        "Activa horario silencioso automático cada noche en apps de chat y correo.",
        "Cambia una señal sensorial al terminar (lámpara cálida, música o sudadera cómoda).",
        "Evita \"solo revisar un correo rápido\" después de cenar."
      ]
    },
    "pt": {
      "T": "Desconexão Parcial — Silencie Alertas Noturnos e Mude a Iluminação",
      "D": "Seu limite funciona na maioria das noites, mas avisos avulsos puxam sua mente de volta. Agendar pausa de notificações fecha essa fresta.",
      "S": "\"Notificações de trabalho dormem das 18h30 às 8h30 para que minhas noites realmente recuperem energia.\"",
      "L": [
        "Ative horário silencioso automático todo fim de tarde nos apps do trabalho.",
        "Mude um estímulo sensorial ao encerrar (abajur, vela ou moletom confortável).",
        "Evite \"só dar uma olhadinha no e-mail\" depois do jantar."
      ]
    }
  },
  "high": {
    "en": {
      "T": "Clean Remote-Work Boundary — Strong Evening Restoration",
      "D": "You have created clear physical and mental cues that protect your home sanctuary. Keep honoring your shutdown ritual even during busy sprints.",
      "S": "\"A clean shutdown today is the secret to sharp focus tomorrow.\"",
      "L": [
        "Keep your 2-minute tomorrow-list habit at log-off.",
        "Protect weekend rooms completely free of work devices.",
        "Notice how much fresher Monday feels when evenings stay truly off."
      ]
    },
    "ko": {
      "T": "깔끔한 재택 경계선 — 집과 일의 분리가 매우 건강하게 유지되고 있습니다",
      "D": "물리적·심리적 퇴근 신호가 아주 잘 자리 잡았습니다. 바쁜 주간에도 이 5분 의식만큼은 건너뛰지 말고 지켜 주세요.",
      "S": "\"오늘 깔끔하게 닫는 습관이 내일 아침 맑은 몰입의 비결이다.\"",
      "L": [
        "퇴근 직전 2분 내일 메모 습관을 계속 이어 가세요.",
        "주말에는 업무 기기가 보이지 않는 쾌적한 집 환경을 유지하세요.",
        "저녁이 온전히 분리될 때 월요일 컨디션이 얼마나 가벼워지는지 느껴 보세요."
      ]
    },
    "zh": {
      "T": "干净利落的居家边界——高质量的晚间复原力",
      "D": "你早已用清楚的物理与心理线索把客厅保护成了真正的歇息港湾。忙季也记得继续守好仪式感。",
      "S": "“今天干脆地彻底收工，正是明天早上精力清明、锐利专注的秘诀。”",
      "L": [
        "保持每天下班花2分钟写明日清单的省心动作",
        "守住周末卧室与休息空间彻底零工作设备出现",
        "感受晚间彻底断电后周一清晨那份久违的轻盈清醒"
      ]
    },
    "ja": {
      "T": "見事な在宅境界線——質の高い夜の回復習慣",
      "D": "自宅の安らぎを守る物理的・心理的キューがしっかり定着しています。忙しい週ほどこの儀式を続けましょう。",
      "S": "「今日のきれいな終業が、明日の鋭い集中力の秘密になる。」",
      "L": [
        "終了時の2分・明日メモ習慣をそのまま維持する",
        "週末のリラックス空間から仕事用デバイスを完全に遠ざける",
        "しっかりオフにした夜がもたらす月曜朝の軽やかさを味わう"
      ]
    },
    "de": {
      "T": "Saubere Homeoffice-Grenze — starke abendliche Erholung",
      "D": "Du hast klare räumliche und mentale Signale geschaffen, die dein Zuhause schützen.",
      "S": "„Ein sauberer Feierabend heute ist das Geheimnis für scharfen Fokus morgen.“",
      "L": [
        "Das 2-Min-Morgen-Notiz-Ritual beim Ausloggen beibehalten",
        "Wochenend-Räume weiter komplett frei von Arbeitsgeräten lassen",
        "Den frischen Kopf genießen, den echte Abende offline bringen"
      ]
    },
    "fr": {
      "T": "Frontière télétravail nette — excellente récupération le soir",
      "D": "Vous avez installé des repères physiques et mentaux solides qui protègent votre foyer.",
      "S": "« Une fermeture propre ce soir est le secret d’une lucidité vive demain matin. »",
      "L": [
        "Conserver le mémo de 2 min pour demain avant de fermer",
        "Garder vos pièces de repos sans appareils pro le week-end",
        "Savourer la légèreté d’esprit que procurent de vraies soirées hors ligne"
      ]
    },
    "es": {
      "T": "Límite Limpio en Teletrabajo — Sólida Recuperación Nocturna",
      "D": "Creaste señales físicas y mentales claras que protegen tu hogar como refugio. Honra tu ritual incluso en semanas intensas.",
      "S": "\"Un buen cierre hoy es el secreto de un enfoque nítido mañana.\"",
      "L": [
        "Mantén tu hábito de 2 minutos anotando mañana antes de desconectar.",
        "Protege habitaciones de fin de semana libres de pantallas de trabajo.",
        "Nota lo fresco que llega el lunes cuando las noches descansan de verdad."
      ]
    },
    "pt": {
      "T": "Limite Limpo no Home Office — Boa Restauração Noturna",
      "D": "Você construiu sinais físicos e mentais claros que protegem seu lar. Honre o ritual mesmo em semanas intensas.",
      "S": "\"Um encerramento limpo hoje garante foco afiado amanhã.\"",
      "L": [
        "Mantenha o hábito de 2 minutos anotando a lista de amanhã ao encerrar.",
        "Preserva ambientes livres de aparelhos de trabalho no fim de semana.",
        "Perceba como segunda-feira fica mais leve quando a noite realmente desliga."
      ]
    }
  }
};

  var STORAGE_KEY = "dopabrain_wfh_shutdown_v1";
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
      window.gtag('event', "wfh_shutdown_complete", {
        tool_slug: "work-from-home-shutdown-ritual",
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
      var shareUrl = "https://dopabrain.com/portal/tools/work-from-home-shutdown-ritual.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
      }
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute();
      var tObj = pickTier(res.tier);
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "work-from-home-shutdown-ritual",
        filename: "dopabrain-work-from-home-shutdown-ritual-card.png",
        badge: t('kicker'),
        headline: tObj.T,
        subtitle: t('meterLabel') + ': ' + res.pct + '%',
        metrics: [
          { label: t('cardIdxLabel') || 'Index', value: res.pct + '%' },
          { label: t('cardModeLabel') || 'Mode', value: res.band.toUpperCase() }
        ],
        quote: tObj.S,
        accent: "#6366f1",
        accent2: "#22c55e"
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
