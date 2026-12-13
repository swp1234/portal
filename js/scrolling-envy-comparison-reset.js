/* Social Media Envy & FOMO Grounding Reset
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "Social Media Envy & FOMO Grounding Reset | DopaBrain",
    "metaDesc": "Feeling suddenly behind in life, career, or travel after 10 minutes on social feeds? Audit 5 algorithmic envy triggers locally and turn passive FOMO into calm clarity.",
    "kicker": "SOCIAL MEDIA ENVY • FOMO REALITY GROUNDING",
    "heroTitle": "Social Media Envy & FOMO Grounding Reset",
    "heroLead": "Feeling suddenly behind in life, career, or travel after 10 minutes on social feeds? Audit 5 algorithmic envy triggers locally and turn passive FOMO into calm clarity.",
    "chip1": "5 Feed Envy Traps",
    "chip2": "FOMO-to-JOMO Shift",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • CHECK WHICH FEED PATTERNS TRIGGER ENVY OR FOMO (1 = RARE, 5 = STRONG)",
    "step1Title": "What leaves you feeling subtly worse right after scrolling?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: 1 real-life thing I genuinely appreciate right now that would never go viral (100% local):",
    "ctaBtn": "Reset My FOMO & Feed Hygiene",
    "resultBadge": "STEP 2 • YOUR CALM REALITY-ANCHOR & FEED RESET",
    "noteTitle": "My Real-Life Anchor (Off-Camera Value)",
    "meterLabel": "Emotional Independence from Feeds",
    "scriptTitle": "Highlight-Reel Reality Reminder",
    "stepsTitle": "3 Immediate Moves to Turn FOMO into Calm Focus",
    "stickyTitle": "Want a clean 20-minute break away from highlight-reel feeds?",
    "stickySub": "Start the free Digital Detox Timer next",
    "stickyBtn": "Detox Timer →",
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
    "title": "SNS 상대적 박탈감·FOMO 진정 & 현실 감각 리셋 | DopaBrain",
    "metaDesc": "SNS를 딱 10분 봤을 뿐인데 나만 뒤처지고 초라해진 기분이 드나요? 5가지 알고리즘 박탈감 유발 요인을 점검하고 FOMO를 차분한 내 삶의 기준으로 되돌리세요.",
    "kicker": "SNS 박탈감·FOMO 진정 · 현실 앵커 리셋",
    "heroTitle": "SNS 상대적 박탈감·FOMO 진정 & 현실 감각 리셋",
    "heroLead": "SNS를 딱 10분 봤을 뿐인데 나만 뒤처지고 초라해진 기분이 드나요? 5가지 알고리즘 박탈감 유발 요인을 점검하고 FOMO를 차분한 내 삶의 기준으로 되돌리세요.",
    "chip1": "5가지 피드 박탈감",
    "chip2": "FOMO→JOMO 전환",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 박탈감·FOMO를 유발하는 피드 패턴 점검 (1 = 드묾, 5 = 강함)",
    "step1Title": "스크롤 직후 기분을 은근히 가라앉히는 가장 큰 원인은 무엇인가요?",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
    "inputLabel": "선택: SNS에 자랑할 일은 아니지만 지금 내 삶에서 진짜 소중한 것 1가지 (100% 로컬):",
    "ctaBtn": "내 FOMO 진정 & 피드 정리 플랜 보기",
    "resultBadge": "2단계 • 현실 앵커 복원 및 피드 위생 플랜",
    "noteTitle": "카메라 밖 나의 진짜 소중한 가치",
    "meterLabel": "피드 비교로부터의 정서적 독립도",
    "scriptTitle": "하이라이트 착시를 깨는 현실 문장",
    "stepsTitle": "FOMO를 내 삶의 집중력으로 바꾸는 3단계",
    "stickyTitle": "비교 피드에서 벗어나 20분간 조용한 디지털 휴식을 가져볼까요?",
    "stickySub": "무료 디지털 디톡스 타이머로 고요한 현실 감각 되찾기",
    "stickyBtn": "디톡스 타이머 →",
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
    "title": "刷屏羡慕与FOMO(错失焦虑)现实稳心重置 | DopaBrain",
    "heroTitle": "刷屏羡慕与FOMO错失焦虑现实稳心重置",
    "heroLead": "看别人天天聚会升职旅行，越刷心里越发慌发虚？本地自查5大被动“偷窥信息流”损耗，一键切回不赶场、珍惜真实日常的JOMO笃定感。",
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
    "metaDesc": "只是刷了10分钟动态就觉得别人都过得光鲜、自己处处错失？在本地核查5大算法嫉妒与错失焦虑开关，把被动FOMO切换为安宁JOMO。",
    "kicker": "社交焦虑缓释 • 刷屏羡慕与FOMO现实接地重置",
    "chip1": "5大信息流嫉妒",
    "chip2": "FOMO转JOMO",
    "step1Badge": "第 1 步 • 评估引发羡慕或错失焦虑的刷屏模式（1 = 少见，5 = 强烈）",
    "step1Title": "每次滑完动态后，到底是什么让你心里微妙地变沉变酸？",
    "step1Sub": "全部评估与内心真正珍惜清单100%存本地浏览器。",
    "inputLabel": "选填：我此刻真实生活里打心底喜欢、哪怕根本发不上热搜的1件珍贵小事（100%本地）：",
    "ctaBtn": "重置我的FOMO与信息流卫生习惯",
    "resultBadge": "第 2 步 • 你的现实立足点与纯净信息流重置方案",
    "noteTitle": "镜头之外我真正珍视的价值",
    "meterLabel": "不受动态比较左右独立度",
    "scriptTitle": "看破“拼贴高光集锦”幻象的一句话",
    "stepsTitle": "瞬间把FOMO错失恐慌扭转为踏实专注的3步切换",
    "stickyTitle": "想来一次干净的20分钟彻底离开精修动态流小憩吗？",
    "stickySub": "打开免费数字排毒专注计时器",
    "stickyBtn": "排毒计时 →"
  },
  "ja": {
    "title": "SNS嫉妬＆FOMO（取り残され不安）現実グラウンディングリセット | DopaBrain",
    "heroTitle": "SNS羨望＆FOMO現実グラウンディングリセット",
    "heroLead": "他人の楽しそうな集まりや実績を見るたびに落ち着かなくなることはありませんか？5つの受動閲覧ロスをローカル点検し、自分の今を味わうJOMOへ切り替えます。",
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
    "metaDesc": "たった10分フィードを眺めただけで人生やキャリアで取り残された気分になりませんか？5つのアルゴリズム嫉妬スイッチをローカル点検しFOMOを穏やかなJOMOへ変えます。",
    "kicker": "SNS疲労ケア • FOMO（取り残され不安）現実接地",
    "chip1": "5つのSNS嫉妬",
    "chip2": "FOMOからJOMOへ",
    "step1Badge": "STEP 1 • 羨望やFOMOを引き起こす閲覧パターンを評価（1 = まれ、5 = 強い）",
    "step1Title": "スクロールした直後、気持ちをじわっと沈ませている正体は何ですか？",
    "step1Sub": "回答と大切な価値メモはブラウザ内にのみ保存され外部へ送信されません。",
    "inputLabel": "任意：SNS映えしなくても今自分の生活で心から大切に思えること1つ（100% ローカル）：",
    "ctaBtn": "FOMOとフィード習慣をリセットする",
    "resultBadge": "STEP 2 • 現実アンカー回復＆クリーンフィード計画",
    "noteTitle": "カメラの外にある私の大切な価値",
    "meterLabel": "フィードからの感情的自立度",
    "scriptTitle": "合成ハイライトの錯覚を解く現実フレーズ",
    "stepsTitle": "FOMOの焦りを穏やかな集中へ戻す3つの即効ステップ",
    "stickyTitle": "きらびやかな投稿から離れて20分間の静かなデジタル休憩をとりますか？",
    "stickySub": "無料のデジタルデトックスタイマーへ",
    "stickyBtn": "デトックス →"
  },
  "es": {
    "title": "Reinicio de Envidia en Redes y FOMO con Calma | DopaBrain",
    "metaDesc": "¿Te sientes atrás en vida, carrera o viajes tras 10 minutos en redes? Audita 5 disparadores algorítmicos en local y convierte el FOMO pasivo en foco sereno.",
    "kicker": "ENVIDIA EN REDES • ANCLA CONTRA EL FOMO",
    "heroTitle": "Reinicio de Envidia en Redes y FOMO con Calma",
    "heroLead": "¿Diez minutos de scroll te dejan con sensación de atraso o FOMO? Evalúa 5 trampas del feed en local y cambia comparación ansiosa por calma en tu vida real.",
    "chip1": "5 Trampas de Feed",
    "chip2": "De FOMO a JOMO",
    "chip3": "100% Privado (Local)",
    "step1Badge": "PASO 1 • MIDE QUÉ PATRONES DEL FEED ACTIVAN FOMO (1 = RARO, 5 = FUERTE)",
    "step1Title": "¿Qué te deja sintiéndote sutilmente peor justo después de scrollear?",
    "step1Sub": "Todas tus respuestas permanecen 100% privadas en tu navegador local; ningún dato personal sale del dispositivo.",
    "inputLabel": "Opcional: 1 cosa real que aprecio hoy en mi vida y jamás se haría viral (100% local):",
    "ctaBtn": "Reiniciar Mi FOMO e Higiene de Feed",
    "resultBadge": "PASO 2 • TU ANCLA DE REALIDAD SERENA Y REINICIO DE FEED",
    "noteTitle": "Mi Ancla Real Fuera de Cámara",
    "meterLabel": "Independencia Emocional del Feed",
    "scriptTitle": "Recordatorio de Escaparate Editado",
    "stepsTitle": "3 Pasos Inmediatos para Pasar del FOMO a Calma Activa",
    "stickyTitle": "¿Quieres una pausa limpia de 20 minutos lejos de feeds editados?",
    "stickySub": "Inicia gratis el Temporizador Detox Digital",
    "stickyBtn": "Timer Detox →",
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
    "title": "Reset de Inveja no Feed e FOMO com Calma | DopaBrain",
    "metaDesc": "Sentindo atraso na vida, carreira ou viagens após 10 minutos de rolagem? Audite 5 gatilhos algorítmicos localmente e troque FOMO passivo por clareza.",
    "kicker": "INVEJA NO FEED • ANCORAGEM CONTRA FOMO",
    "heroTitle": "Reset de Inveja no Feed e FOMO com Calma",
    "heroLead": "Dez minutos de feed deixaram sensação sutil de atraso ou FOMO? Mapeie 5 gatilhos de comparação no navegador e resgate paz com sua vida real.",
    "chip1": "5 Gatilhos do Feed",
    "chip2": "Do FOMO ao JOMO",
    "chip3": "100% Privado (Local)",
    "step1Badge": "PASSO 1 • VEJA O QUE DISPARA INVEJA OU FOMO NO FEED (1 = RARO, 5 = FORTE)",
    "step1Title": "O que deixa você sutilmente pior logo após rolar o feed?",
    "step1Sub": "Todas as suas respostas ficam 100% privadas no navegador local; nenhum dado pessoal sai do dispositivo.",
    "inputLabel": "Opcional: 1 coisa real que valorizo hoje e nunca viraria post viral (100% local):",
    "ctaBtn": "Reiniciar Meu FOMO e Higiene de Feed",
    "resultBadge": "PASSO 2 • SUA ÂNCORA DE REALIDADE CALMA E RESET DE FEED",
    "noteTitle": "Minha Âncora Real Fora das Câmeras",
    "meterLabel": "Independência Emocional do Feed",
    "scriptTitle": "Lembrete do Compilado Editado",
    "stepsTitle": "3 Passos Imediatos para Virar FOMO em Foco Calmo",
    "stickyTitle": "Quer uma pausa limpa de 20 minutos longe de feeds editados?",
    "stickySub": "Inicie grátis o Timer Detox Digital",
    "stickyBtn": "Timer Detox →",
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
    "title": "Social-Media-Neid & FOMO: Erdungs-Reset | DopaBrain",
    "heroTitle": "Scrolling-Neid & FOMO Erdungs-Reset",
    "heroLead": "Passives Scrollen verknüpft fremde Traum-Momente zu einem unfairen Gesamtbild. Analysiere 5 FOMO-Fallen lokal für entspannten Fokus im echten Leben.",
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
    "metaDesc": "Nach 10 Min. Feed das Gefühl, überall im Leben etwas zu verpassen? Prüfe 5 algorithmische Neid-Trigger lokal und verwandle FOMO ruhig in JOMO.",
    "kicker": "FEED-HYGIENE • FOMO-REALITÄTS-RESET",
    "chip1": "5 Neid-Fallen",
    "chip2": "FOMO zu JOMO",
    "step1Badge": "SCHRITT 1 • NEID- & FOMO-MUSTER PRÜFEN (1 = SELTEN, 5 = STARK)",
    "step1Title": "Was drückt deine Stimmung direkt nach dem Scrollen am stärksten?",
    "step1Sub": "Alle Notizen bleiben zu 100 % privat und lokal in deinem Browser.",
    "inputLabel": "Optional: 1 echte Sache in meinem Leben, die mir viel bedeutet und keinen Post braucht (100 % lokal):",
    "ctaBtn": "Mein FOMO & Feed-Setup resetten",
    "resultBadge": "SCHRITT 2 • DEIN REALITÄTS-ANKER & FEED-RESET",
    "noteTitle": "Mein echter Offline-Wert",
    "meterLabel": "Emotionale Feed-Unabhängigkeit",
    "scriptTitle": "Realitäts-Check für Highlight-Zusammenschnitte",
    "stepsTitle": "3 direkte Schritte von FOMO zu ruhiger Präsenz",
    "stickyTitle": "Eine saubere 20-Minuten-Pause fern von allen Highlight-Feeds nehmen?",
    "stickySub": "Kostenlosen Digital-Detox-Timer starten",
    "stickyBtn": "Detox-Timer →"
  },
  "fr": {
    "title": "Envie de Scroller & Anxiété FOMO : Reset d’Ancrage | DopaBrain",
    "heroTitle": "Reset Envie de Scroll & FOMO Réaliste",
    "heroLead": "Regarder passivement des moments choisis active le manque. Repérez 5 mécanismes d’envie en local et retrouvez la joie sereine d’avancer à votre rythme (JOMO).",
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
    "metaDesc": "Sensation soudaine de passer à côté de tout après 10 minutes de réseaux ? Auditez 5 déclencheurs algorithmiques en local pour transformer le FOMO en calme JOMO.",
    "kicker": "HYGIÈNE NUMÉRIQUE • ANCRAGE ANTI-FOMO",
    "chip1": "5 pièges FOMO",
    "chip2": "Cap FOMO → JOMO",
    "step1Badge": "ÉTAPE 1 • MESURER LES DÉCLENCHEURS DE FOMO (1 = RARE, 5 = FORT)",
    "step1Title": "Qu’est-ce qui alourdit subtilement votre humeur juste après avoir scrollé ?",
    "step1Sub": "Vos pensées restent 100 % locales dans votre navigateur.",
    "inputLabel": "Optionnel : 1 vraie chose précieuse de ma vie qui n’a aucun besoin de likers (100 % local) :",
    "ctaBtn": "Réinitialiser mon FOMO & mes fils",
    "resultBadge": "ÉTAPE 2 • VOTRE ANCRAGE RÉEL & TRI DE FLUX",
    "noteTitle": "Ma vraie valeur hors caméra",
    "meterLabel": "Indépendance face aux réseaux",
    "scriptTitle": "Rappel lucide sur le montage collectif des feeds",
    "stepsTitle": "3 gestes immédiats pour changer le FOMO en sérénité",
    "stickyTitle": "Prendre une vraie pause de 20 min loin des vitrines sociales ?",
    "stickySub": "Lancer notre Minuteur Détox Numérique gratuit",
    "stickyBtn": "Timer Détox →"
  },
  "ru": {
    "title": "Сброс зависти от соцсетей и FOMO | DopaBrain",
    "heroTitle": "Сброс зависти от соцсетей и FOMO",
    "heroLead": "Прервите сравнение с чужими хайлайтами и верните спокойную опору в реальности.",
    "back": "← Wellness Lab"
  },
  "hi": {
    "title": "सोशल मीडिया जलन व FOMO ग्राउंडिंग रीसेट | DopaBrain",
    "heroTitle": "सोशल मीडिया जलन व FOMO ग्राउंडिंग रीसेट",
    "heroLead": "सोशल फीड की तुलना तोड़ें और असली जीवन के सुकून (JOMO) पर लौटें।",
    "back": "← Wellness Lab"
  },
  "id": {
    "title": "Reset Iri Media Sosial & FOMO | DopaBrain",
    "heroTitle": "Reset Iri Media Sosial & FOMO",
    "heroLead": "Hentikan perbandingan hidup di feed medsos dan kembalikan ketenangan JOMO Anda.",
    "back": "← Wellness Lab"
  },
  "tr": {
    "title": "Sosyal Medya Kıskançlığı ve FOMO Sıfırlama | DopaBrain",
    "heroTitle": "Sosyal Medya Kıskançlığı ve FOMO Sıfırlama",
    "heroLead": "Filtrelenmiş akış kıyaslamasını bırakın ve gerçek hayat dinginliğine dönün.",
    "back": "← Wellness Lab"
  }
};

  var AXES = [
  {
    "id": "passive_lurking",
    "en": "Passive Scroll Spiral — Consuming curated life updates silently without real two-way chat",
    "ko": "수동적 눈팅 스크롤 — 실제 대화 없이 타인의 화려한 근황만 묵묵히 소비함",
    "zh": "纯被动“潜水”狂刷——不和真朋友聊天互动，光默默看别人精修近况消耗情绪",
    "ja": "受動的な見張りスクロール——実際の会話なしに他人の華やかな近況だけ無言で眺め続ける",
    "de": "Passives Lurken ohne echte 1:1-Interaktion — nur fremde Highlights konsumieren",
    "fr": "Consommation passive silencieuse sans vrai échange humain avec qui que ce soit",
    "es": "Espiral de Observación Pasiva — Consumir vidas editadas en silencio sin charla real",
    "pt": "Espiral de Rolagem Passiva — Consumir vidas editadas em silêncio sem conversa real"
  },
  {
    "id": "milestone_envy",
    "en": "Milestone Highlight Shock — Promotions, homes, or vacations making your real week feel small",
    "ko": "성취 하이라이트 충격 — 승진·집·여행 소식에 내 평범한 일상이 갑자기 초라해 보임",
    "zh": "人生大事件对比打击——看到升职买房旅行照，自己本来平静的这周瞬间显得寒酸渺小",
    "ja": "節目ハイライトの衝撃——昇進・マイホーム・旅行写真を見て自分の普通の週が急に小さく見える",
    "de": "Meilenstein-Schock: Beförderungen, Häuser oder Urlaube lassen die eigene Woche mickrig wirken",
    "fr": "Choc des grands caps : promotions, achats ou voyages qui rapetissent votre semaine ordinaire",
    "es": "Choque de Hitos — Ascensos, casas o viajes ajenos haciendo sentir pequeña tu semana real",
    "pt": "Choque de Marcos — Promoções, casas ou viagens alheias diminuindo sua semana comum"
  },
  {
    "id": "fomo_events",
    "en": "Social FOMO Pull — Seeing group outings online and feeling left out even when you needed rest",
    "ko": "모임 소외감(FOMO) — 쉴 필요가 있었으면서도 남들 모임 사진을 보면 불안해짐",
    "zh": "明明累得要命需要独处休息，看到聚会合影还是瞬间感到被世界抛下的FOMO恐慌",
    "ja": "本当は休みたかったのに集まりの写真を見た瞬間に取り残され不安(FOMO)が湧く",
    "de": "Soziale FOMO: Gruppenfotos erzeugen Ausgeschlossenheitsgefühl, obwohl du eigentlich Ruhe brauchtest",
    "fr": "FOMO social : voir une photo de groupe et regretter alors qu’on avait justement besoin de repos",
    "es": "Tirón del FOMO Social — Ver salidas en grupo online y sentirte excluido incluso necesitando descanso",
    "pt": "Puxão do FOMO Social — Ver encontros online e sentir exclusão mesmo precisando descansar"
  },
  {
    "id": "envy_follow_trap",
    "en": "Hate-Following Accounts — Still following pages that reliably leave you feeling inadequate",
    "ko": "비교 계정 유지 — 볼 때마다 위축되는 계정을 습관적으로 계속 팔로우함",
    "zh": "口嫌体正直继续关注“刺痛源”——明知看某些账号次次自卑，却还一直留在列表里",
    "ja": "劣等感アカウントをフォロー継続——見るたびに辛くなると分かっているのに消せない",
    "de": "Weiterhin Accounts folgen, die zuverlässig ein Gefühl von Ungenügen auslösen",
    "fr": "Continuer de suivre par habitude des comptes qui laissent systématiquement un goût amer",
    "es": "Seguir por Inercia Negativa — Mantener cuentas que siempre te dejan con sensación de carencia",
    "pt": "Seguir por Hábito Nocivo — Manter páginas que deixam sensação certa de insuficiência"
  },
  {
    "id": "late_night_scroll",
    "en": "Tired-Brain Scrolling — Opening social apps when lonely or exhausted (lowest resilience)",
    "ko": "지친 밤 피드 접속 — 외롭거나 방전된 밤에 무방비 상태로 피드를 열음",
    "zh": "深夜极度疲惫或孤单时刷动态——挑心里防线最脆弱的时刻直接把脑子泡进比较池",
    "ja": "疲れた夜の防御力ゼロ閲覧——孤独でくたくたな深夜に無防備でSNSを開いてしまう",
    "de": "Müdes Nacht-Scrollen in einsamen Momenten, wenn die emotionale Widerstandskraft am niedrigsten ist",
    "fr": "Scroll nocturne à bout de forces ou isolé au moment où la résilience est au plus bas",
    "es": "Scroll con Cerebro Cansado — Abrir apps sociales al sentir soledad o agotamiento nocturno",
    "pt": "Rolagem com Cérebro Cansado — Abrir apps sociais na solidão ou exaustão noturna"
  }
];

  var TIERS = {
  "low": {
    "en": {
      "T": "Strong Feed-Envy Spike — Mute 5 Trigger Accounts & Switch to Direct Connection",
      "D": "Experimental psychology studies (Verduyn et al., 2015) found that passive scrolling increases envy and lowers mood reliably, while active direct messaging with a real friend lifts mood. You are comparing your messy behind-the-scenes to 500 strangers’ best 3 seconds.",
      "S": "\"I am seeing a composite highlight reel stitched together from hundreds of different people—no single human lives all of those highlights at once.\"",
      "L": [
        "Mute (quietly, no drama) the top 5 accounts that trigger comparison today.",
        "Close the feed and send ONE real text or voice note to a friend you actually like.",
        "Turn envy into 1 clear clue: ask \"Does this show a genuine value I want to build slowly, or just status noise?\""
      ]
    },
    "ko": {
      "T": "피드 박탈감 높음 — 비교 유발 계정 5개 뮤트와 \"진짜 1:1 연락\"으로 즉시 전환하세요",
      "D": "심리학 실험(Verduyn et al., 2015)에 따르면 수동적 피드 소비는 시기심과 우울감을 높이는 반면, 실제 지인과의 1:1 대화는 기분을 회복시킵니다. 나의 일상 뒷모습을 수백 명의 편집된 3초 하이라이트와 비교하지 마세요.",
      "S": "\"내가 보고 있는 건 수백 명의 가장 좋은 3초만 이어 붙인 합성 화면이야. 그 모든 걸 동시에 다 누리며 사는 사람은 아무도 없어.\"",
      "L": [
        "볼 때마다 기분이 가라앉는 계정 5개를 오늘 조용히 뮤트(숨기기)하세요.",
        "피드를 닫고 진짜 좋아하는 친구 1명에게 짧은 안부 메시지를 직접 보내세요.",
        "부러움이 올라올 때 \"진짜 내가 천천히 키우고 싶은 가치인가, 단순 과시 소음인가?\" 딱 한 번만 구분해 보세요."
      ]
    },
    "zh": {
      "T": "强烈比较与FOMO飙升——静音5个刺痛账号 + 转向真人一对一联系",
      "D": "实验心理学(Verduyn et al., 2015)反复确认：被动滑屏会稳定推高嫉妒并拉低情绪，而主动给一位真朋友发消息却能拉升快乐。别再拿自己杂乱的后台去对比500个陌生人拼凑起来的最佳3秒！",
      "S": "“我眼前看到的只是几百个不同的人拼接起来的高光蒙太奇——世界上传闻中过得全美满的那一个人并不存在。”",
      "L": [
        "今天不声不响对最容易让你心里发堵的5个账号按下“屏蔽/静音”",
        "关掉App，转头立刻给你真正喜欢的一位老朋友发条文字或语音问候",
        "把这股羡慕提炼成1条清醒线索：“它反映的到底是我真想慢慢耕耘的价值，还是虚荣噪音？”"
      ]
    },
    "ja": {
      "T": "強いFOMO・嫉妬スパイク——5件ミュート＋リアルな友人1人への連絡へ切替",
      "D": "実験心理学(Verduynら, 2015)は、受動的なSNS閲覧が確実に嫉妬と気分の落ち込みを生む一方、親しい友人との直接やり取りは気分を上げると証明しています。",
      "S": "「画面に映っているのは数百人の最高3秒間を継ぎ接ぎしたコラージュ。その全てを一人で生きている人間はいない。」",
      "L": [
        "比較モヤモヤを最も生む上位5アカウントを今日こっそりミュートする",
        "アプリを閉じて、実際に好きな友人1人に短いテキストやボイスメッセージを送る",
        "羨望を「自分が本当に育てたい価値か、ただのステータス雑音か？」を見抜くヒントに変える"
      ]
    },
    "de": {
      "T": "Starker Feed-Neid — 5 Trigger stummschalten & echten 1:1-Kontakt wählen",
      "D": "Experimentelle Psychologie (Verduyn et al., 2015) zeigte: Passives Scrollen senkt verlässlich die Stimmung, während direktes Schreiben mit Freunden sie hebt. Niemand lebt die Highlights von 500 Fremden gleichzeitig.",
      "S": "„Ich sehe hier ein zusammenmontiertes Best-of aus Hunderten fremden Leben — kein einzelner Mensch lebt all das zugleich.“",
      "L": [
        "Die 5 größten Vergleichs-Trigger heute völlig still und unspektakulär stummschalten",
        "Feed schließen und genau EINEM echten Freund kurz schreiben oder eine Sprachnotiz schicken",
        "Neid als Hinweis nutzen: „Zeigt das auf einen echten Wunschwert — oder reinen Status-Lärm?“"
      ]
    },
    "fr": {
      "T": "Fort pic de FOMO — Mettez 5 comptes en sourdine & passez à un vrai lien direct",
      "D": "Les études (Verduyn et al., 2015) montrent que scroller passivement dégrade l’humeur, alors qu’écrire directement à un ami la relève. Personne ne vit à la fois les meilleurs extraits de 500 inconnus.",
      "S": "« Je regarde un montage composite issu de centaines de vies différentes : aucun être humain ne vit tout cela en même temps. »",
      "L": [
        "Mettre en sourdine dès aujourd’hui (sans bruit) les 5 comptes les plus anxiogènes",
        "Fermer l’appli et envoyer UN vrai message ou vocal à un ami apprécié",
        "Traduire l’envie : « Est-ce une valeur réelle à bâtir doucement, ou du bruit statutaire ? »"
      ]
    },
    "es": {
      "T": "Pico Fuerte de Envidia en Feed — Silencia 5 Cuentas y Pasa a Conexión Directa",
      "D": "Estudios experimentales (Verduyn et al., 2015) probaron que el scroll pasivo aumenta la envidia y baja el ánimo, mientras escribir directamente a un amigo real mejora el bienestar. Comparas tu rutina real con 3 segundos elegidos de 500 desconocidos.",
      "S": "\"Estoy viendo un montaje compuesto de cientos de personas distintas: ningún ser humano vive todos esos momentos a la vez.\"",
      "L": [
        "Silencia discretamente hoy las 5 cuentas que más te activan comparación.",
        "Cierra el feed y manda UN mensaje real o nota de voz a alguien que aprecias.",
        "Usa la envidia como pista: pregúntate \"¿Esto señala un valor genuino o solo ruido de estatus?\""
      ]
    },
    "pt": {
      "T": "Pico Forte de Inveja no Feed — Silencie 5 Contas e Vá para Conexão Direta",
      "D": "Estudos experimentais (Verduyn et al., 2015) mostraram que rolagem passiva eleva inveja e derruba o humor, enquanto conversar com um amigo real eleva bem-estar. Você compara seu dia inteiro aos melhores 3 segundos de 500 estranhos.",
      "S": "\"Estou vendo um compilado montado de centenas de pessoas diferentes — nenhum humano vive todos esses auges ao mesmo tempo.\"",
      "L": [
        "Silencie hoje (sem drama) os 5 perfis que mais disparam comparação.",
        "Feche o feed e mande UMA mensagem real ou áudio a um amigo querido.",
        "Transforme inveja em pista: pergunte \"Isso revela um valor meu ou só barulho de status?\""
      ]
    }
  },
  "mid": {
    "en": {
      "T": "Occasional FOMO Dip — Curate Feed for Craft & Joy, Not Status",
      "D": "You spot comparison fairly quickly, yet tired evening scrolling still sneaks in. Curating your feed toward hobbies, humor, and craft turns it back into an inspiring tool.",
      "S": "\"Choosing quiet rest tonight is JOMO—the joy of missing out on noise I didn’t want.\"",
      "L": [
        "Set a 15-minute daily app timer on passive image/video feeds.",
        "Keep social apps off your nightstand after 10 PM.",
        "Replace one scroll break with a quick walk, tea, or offline hobby."
      ]
    },
    "ko": {
      "T": "간헐적 FOMO — 과시형 피드를 줄이고 배움·취향 중심으로 재정렬하세요",
      "D": "비교 심리를 꽤 잘 알아차리지만 지친 밤에 가끔 흔들립니다. 피드를 과시형에서 취미·유머·배움 중심으로만 조정해도 체감이 완전히 달라집니다.",
      "S": "\"오늘 밤 조용히 쉬는 선택은 소외가 아니라 내가 고른 평온(JOMO)이야.\"",
      "L": [
        "수동 소비가 심한 피드 앱에 하루 15분 사용 제한 타이머를 걸어 두세요.",
        "밤 10시 이후 침대에서는 피드 앱을 열지 않는 원칙을 지키세요.",
        "무의식적 스크롤 타임 1회를 차 한 잔이나 가벼운 스트레칭으로 바꿔 보세요."
      ]
    },
    "zh": {
      "T": "偶发错失小波动——为灵感手艺与快乐筛选关注列表，而非为攀比",
      "D": "晚上疲惫时的随手刷容易趁虚而入。把内容调回有趣爱好、手艺与幽默，信息流才算为你服务。",
      "S": "“今晚刻意选择安静早歇，才是JOMO——错过根本不想要的喧嚣带来的纯粹喜悦。”",
      "L": [
        "给图片和短视频娱乐流设置每日15分钟限额计时器",
        "晚上10点一过手机社交App坚决不带到床头",
        "拿其中一次滑屏间歇换成散步5分钟、泡杯热茶或摆弄线下爱好"
      ]
    },
    "ja": {
      "T": "時々のFOMOゆらぎ——見栄ではなく「趣味・技術・笑い」へフィードを整理",
      "D": "疲れた夜のスクロールだけ塞げば、SNSを自分の興味を広げる道具に戻せます。",
      "S": "「今夜は静かな休息を選ぶ。要らない雑音を逃す喜び（JOMO）がここにある。」",
      "L": [
        "画像・ショート動画系アプリに1日15分の利用タイマーを設定する",
        "22時以降はベッドサイドでSNSアプリを開かないルールを作る",
        "スマホ休憩の1回を短い散歩・温かいお茶・オフラインの趣味に置き換える"
      ]
    },
    "de": {
      "T": "Gelegentlicher FOMO-Knick — Feed auf Handwerk & Freude statt Status trimmen",
      "D": "Wenn müdes Abendscrollen wegfällt, wird dein Feed wieder zur entspannten Inspirationsquelle.",
      "S": "„Heute Abend ruhige Erholung zu wählen ist JOMO — Freude am Auslassen von Lärm.“",
      "L": [
        "Einen 15-Min-Tagestimer für passive Bild- und Video-Feeds setzen",
        "Social-Apps nach 22 Uhr strikt vom Nachttisch verbannen",
        "Eine Scroll-Pause gegen einen kurzen Spaziergang, Tee oder Offline-Hobby tauschen"
      ]
    },
    "fr": {
      "T": "Légers creux de FOMO — Triez vos fils pour le plaisir & l’artisanat",
      "D": "Réorienter votre fil vers vos vraies passions neutralise l’envie du soir.",
      "S": "« Choisir le calme ce soir, c’est le JOMO : la joie de manquer du bruit dont je ne veux pas. »",
      "L": [
        "Poser un minuteur de 15 min/jour sur les flux vidéo et photos passifs",
        "Éloigner les réseaux de la table de nuit après 22h",
        "Remplacer une pause scroll par 5 min de marche, un thé ou un loisir calme"
      ]
    },
    "es": {
      "T": "Bajón Puntual de FOMO — Cura tu Feed hacia Oficio y Alegría, No Estatus",
      "D": "Detectas la trampa pronto, pero el scroll nocturno con cansancio aún se cuela. Orientar el feed a hobbies y humor lo vuelve sano.",
      "S": "\"Elegir descanso tranquilo esta noche es JOMO: alegría de perderme ruido que ni quería.\"",
      "L": [
        "Pon un temporizador diario de 15 minutos en apps visuales pasivas.",
        "Deja las redes fuera de la mesita de noche después de las 22:00.",
        "Cambia una pausa de scroll por caminar breve, té o hobby analógico."
      ]
    },
    "pt": {
      "T": "Queda Ocasional de FOMO — Direcione o Feed para Ofício e Alegria",
      "D": "Você percebe rápido, mas a rolagem cansada à noite ainda escapa. Ajustar o feed para hobbies e humor recupera leveza.",
      "S": "\"Escolher descanso calmo hoje à noite é JOMO — a alegria de ficar fora de barulho que não quero.\"",
      "L": [
        "Coloque limite diário de 15 minutos em feeds passivos de imagem/vídeo.",
        "Tire apps sociais do criado-mudo após as 22h.",
        "Troque uma pausa de rolagem por caminhada curta, chá ou hobby offline."
      ]
    }
  },
  "high": {
    "en": {
      "T": "Strong Grounded Perspective — Healthy JOMO & Real-World Anchors",
      "D": "Your sense of worth is firmly rooted in real life rather than algorithmic feeds. Keep investing in offline friendships and personal craft.",
      "S": "\"My real life does not need an audience to feel meaningful.\"",
      "L": [
        "Keep following only accounts that spark genuine curiosity or kindness.",
        "Continue nurturing direct 1:1 friendships offline.",
        "Enjoy the peace of moving at your own pace."
      ]
    },
    "ko": {
      "T": "단단한 현실 중심 — 피드 소음에 흔들리지 않는 건강한 JOMO 상태입니다",
      "D": "자존감과 만족의 기준이 알고리즘이 아닌 실제 삶에 단단히 뿌리내려 있습니다. 지금의 건강한 오프라인 중심 생활을 유지하세요.",
      "S": "\"내 진짜 삶은 누군가의 좋아요가 없어도 충분히 의미 있고 충만하다.\"",
      "L": [
        "진심으로 호기심과 따뜻함을 주는 계정만 소수로 유지하세요.",
        "오프라인의 진솔한 1:1 관계를 계속 가꾸어 나가세요.",
        "남의 속도가 아닌 나만의 리듬으로 걷는 평온함을 즐기세요."
      ]
    },
    "zh": {
      "T": "稳固的现实接地定力——健康的JOMO与真实生活锚点",
      "D": "你的价值感扎根于线下生活与挚友关系，很少被推荐算法牵着走。继续投资不需发朋友圈的快乐！",
      "S": "“我真实美好的人生，不需要观众点赞来证明意义。”",
      "L": [
        "继续只留真正激发好奇或温暖善意的少数账号",
        "持续经营线下真实的一对一挚友连结",
        "享受按自己舒适配速不疾不徐前行的内心安宁"
      ]
    },
    "ja": {
      "T": "確かな現実視点——健全なJOMOとリアルな軸",
      "D": "アルゴリズムの波ではなく実生活に深く根差した自己価値を持てています。",
      "S": "「私のリアルな人生には、意味を証明するための観客も『いいね』も要らない。」",
      "L": [
        "純粋な好奇心や優しさをくれるアカウントだけを残し続ける",
        "オフラインの1対1の友情を大切に育て続ける",
        "自分のペースで進める日々の静かな満足感を味わう"
      ]
    },
    "de": {
      "T": "Stark geerdete Perspektive — gesundes JOMO & echte Anker",
      "D": "Dein Selbstwert ruht sicher im echten Leben statt in algorithmischen Feeds.",
      "S": "„Mein reales Leben braucht kein Publikum, um sich sinnvoll anzufühlen.“",
      "L": [
        "Weiterhin nur Accounts folgen, die echte Neugier oder Freundlichkeit wecken",
        "Echte 1:1-Freundschaften offline pflegen",
        "Die Ruhe genießen, im eigenen Tempo unterwegs zu sein"
      ]
    },
    "fr": {
      "T": "Ancrage solide — sain JOMO et repères bien réels",
      "D": "Votre estime puise dans votre vraie vie plutôt que dans les vitrines algorithmiques.",
      "S": "« Ma vraie vie n’a besoin d’aucun public pour avoir du sens. »",
      "L": [
        "Ne garder que les comptes qui nourrissent curiosité sincère ou bienveillance",
        "Continuer à cultiver vos liens directs hors ligne",
        "Savourer la sérénité d’avancer à votre propre rythme"
      ]
    },
    "es": {
      "T": "Perspectiva Sólida — JOMO Sano y Anclas en la Vida Real",
      "D": "Tu valor personal está arraigado en tu vida concreta, no en métricas algorítmicas.",
      "S": "\"Mi vida real no necesita audiencia para sentirse valiosa.\"",
      "L": [
        "Sigue solo cuentas que despierten curiosidad genuina o amabilidad.",
        "Sigue nutriendo amistades 1 a 1 fuera de pantalla.",
        "Disfruta la paz de avanzar a tu propio paso."
      ]
    },
    "pt": {
      "T": "Perspectiva Bem Ancorada — JOMO Saudável e Vínculos Reais",
      "D": "Seu valor próprio está firme na vida real, não em feeds algorítmicos.",
      "S": "\"Minha vida real não precisa de plateia para ter sentido.\"",
      "L": [
        "Siga só contas que despertem curiosidade genuína ou gentileza.",
        "Continue nutrindo amizades 1 a 1 fora das telas.",
        "Curta a paz de andar no seu próprio passo."
      ]
    }
  }
};

  var STORAGE_KEY = "dopabrain_scrolling_envy_v1";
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
      window.gtag('event', "scrolling_envy_complete", {
        tool_slug: "scrolling-envy-comparison-reset",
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
      var shareUrl = "https://dopabrain.com/portal/tools/scrolling-envy-comparison-reset.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
      }
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute();
      var tObj = pickTier(res.tier);
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "scrolling-envy-comparison-reset",
        filename: "dopabrain-scrolling-envy-comparison-reset-card.png",
        badge: t('kicker'),
        headline: tObj.T,
        subtitle: t('meterLabel') + ': ' + res.pct + '%',
        metrics: [
          { label: t('cardIdxLabel') || 'Index', value: res.pct + '%' },
          { label: t('cardModeLabel') || 'Mode', value: res.band.toUpperCase() }
        ],
        quote: tObj.S,
        accent: "#a855f7",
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
