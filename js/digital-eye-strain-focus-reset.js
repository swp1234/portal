/* Digital Eye Strain & 20-20-20 Focus Reset
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "Digital Eye Strain & 20-20-20 Focus Reset | DopaBrain",
    "metaDesc": "Dry eyes, brow tension, or afternoon brain fog after hours of close screens? Audit 5 visual-ergonomic stressors locally and run a 60-second panoramic focus reset.",
    "kicker": "VISUAL FATIGUE • 20-20-20 FOCUS RESET",
    "heroTitle": "Digital Eye Strain & 20-20-20 Focus Reset",
    "heroLead": "Dry eyes, brow tension, or afternoon brain fog after hours of close screens? Audit 5 visual-ergonomic stressors locally and run a 60-second panoramic focus reset.",
    "chip1": "5 Visual Stressors",
    "chip2": "20-20-20 Reset",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • AUDIT SCREEN & VISUAL FATIGUE FACTORS (1 = LOW, 5 = HIGH)",
    "step1Title": "What is straining your eyes and visual focus right now?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: The distant landmark (6m+ away) I will gaze at every 20 minutes (100% local):",
    "ctaBtn": "Generate My Visual Focus Reset",
    "resultBadge": "STEP 2 • YOUR 60-SECOND VISUAL RECOVERY PROTOCOL",
    "noteTitle": "My 20-20-20 Distant Focal Landmark",
    "meterLabel": "Visual Comfort & Clarity",
    "scriptTitle": "60-Second Panoramic Vision Reset Cue",
    "stepsTitle": "3 Immediate Moves to Relieve Screen Fatigue",
    "stickyTitle": "Want to check your visual contrast sensitivity?",
    "stickySub": "Try the free Color Sensitivity Check next",
    "stickyBtn": "Color Check →",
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
    "title": "디지털 눈 피로·20-20-20 시야 집중 리셋 | DopaBrain",
    "metaDesc": "장시간 모니터·스마트폰 사용 후 눈이 뻑뻑하고 미간 긴장과 오후 멍함이 몰려오나요? 5가지 시각 피로 요인을 점검하고 60초 원거리 시야 리셋을 실행하세요.",
    "kicker": "디지털 눈 피로 · 20-20-20 시야 집중 리셋",
    "heroTitle": "디지털 눈 피로·20-20-20 시야 집중 리셋",
    "heroLead": "장시간 모니터·스마트폰 사용 후 눈이 뻑뻑하고 미간 긴장과 오후 멍함이 몰려오나요? 5가지 시각 피로 요인을 점검하고 60초 원거리 시야 리셋을 실행하세요.",
    "chip1": "5가지 시각 피로",
    "chip2": "20-20-20 리셋",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 화면·시각 피로 요인 점검 (1 = 낮음, 5 = 높음)",
    "step1Title": "지금 눈과 시각 집중력을 가장 지치게 하는 환경 요인은?",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
    "inputLabel": "선택: 20분마다 20초씩 바라볼 6m 이상 먼 곳의 목표물 (100% 로컬):",
    "ctaBtn": "내 눈 피로·집중 리셋 플랜 만들기",
    "resultBadge": "2단계 • 60초 시각·집중 회복 프로토콜",
    "noteTitle": "나의 20-20-20 원거리 휴식 지점",
    "meterLabel": "시각 쾌적도·선명도",
    "scriptTitle": "60초 파노라마 시야 이완 가이드",
    "stepsTitle": "화면 피로를 바로 덜어주는 3가지 행동",
    "stickyTitle": "나의 색채 대비 민감도와 시각 인지를 점검해 볼까요?",
    "stickySub": "무료 색감·시각 변별력 테스트 바로 해보기",
    "stickyBtn": "시각 테스트 →",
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
    "title": "数字视疲劳与 20-20-20 护眼专注重置 | DopaBrain",
    "heroTitle": "数字视疲劳与 20-20-20 护眼重置",
    "heroLead": "盯屏久了眼睛干涩酸胀、眉骨发紧、下午头晕昏沉？在本地自查 5 大用眼负担，立刻完成一套 60 秒全景远眺护眼放松。",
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
    "metaDesc": "连续看屏幕后眼睛干涩、眉心发紧或下午脑雾沉沉？本地评估 5 大视觉人体工学压力源，一键做 60 秒全景远眺护眼重置。",
    "kicker": "视觉疲劳舒缓 • 20-20-20 重置",
    "chip1": "5 项用眼负担",
    "chip2": "20-20-20 重置",
    "step1Badge": "第 1 步 • 审计屏幕与视觉疲劳因素（1 = 轻度，5 = 严重）",
    "step1Title": "眼下最消耗你双眼与视觉专注度的是哪些因素？",
    "step1Sub": "所有选项仅在浏览器本地运算，绝不向外界传送任何数据。",
    "inputLabel": "选填：我每隔 20 分钟要看 20 秒的远方参照物（6 米外）（100% 本地）：",
    "ctaBtn": "生成我的视觉护眼重置方案",
    "resultBadge": "第 2 步 • 你的 60 秒视觉恢复协议",
    "noteTitle": "我的 20-20-20 远眺参照地标",
    "meterLabel": "视觉舒适与清晰度",
    "scriptTitle": "60 秒全景视野放松引导词",
    "stepsTitle": "立刻缓解盯屏疲劳的 3 个动作",
    "stickyTitle": "想顺便测一下自己的色彩对比辨别敏锐度吗？",
    "stickySub": "体验免费色觉与视觉敏锐度测试",
    "stickyBtn": "色觉测试 →"
  },
  "ja": {
    "title": "デジタル眼精疲労＆20-20-20視覚リセット | DopaBrain",
    "heroTitle": "デジタル眼精疲労＆20-20-20 リセット",
    "heroLead": "モニター作業で目がシバシバしたり眉間に力が入ったりしますか？5つの目の負担要因をローカルで点検し、60秒のパノラマ遠景リセットで視界をほぐしましょう。",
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
    "metaDesc": "長時間の画面作業で目の乾き・眉間のこり・午後の頭のもやを感じますか？5つの視覚エルゴノミクス負荷を診断し、60秒の遠景リセットを実行します。",
    "kicker": "視覚疲労ケア • 20-20-20 リセット",
    "chip1": "5つの視覚負担",
    "chip2": "20-20-20 ルール",
    "step1Badge": "STEP 1 • 画面・視覚疲労要因をチェック（1 = 低い、5 = 高い）",
    "step1Title": "今、目と視覚的な集中力を最も疲れさせている環境要因は？",
    "step1Sub": "回答とメモはブラウザ内のみに保存され、外部には一切送信されません。",
    "inputLabel": "任意：20分ごとに20秒眺める6m以上先の目印（100% ローカル）：",
    "ctaBtn": "視覚・集中リセットプラン作成",
    "resultBadge": "STEP 2 • 60秒パノラマ視覚リカバリー",
    "noteTitle": "私の20-20-20 遠景目標スポット",
    "meterLabel": "視覚の快適さ・クリア度",
    "scriptTitle": "60秒パノラマ視野リラックスガイド",
    "stepsTitle": "画面疲れをすぐ和らげる 3 つのアクション",
    "stickyTitle": "色彩コントラストの識別感度も試してみますか？",
    "stickySub": "無料の色彩感覚・視覚チェックへ進む",
    "stickyBtn": "色彩チェック →"
  },
  "es": {
    "skip": "Ir a la herramienta",
    "back": "← Wellness Lab",
    "langLabel": "Idioma:",
    "resetBtn": "Reiniciar",
    "storyBtn": "Guardar tarjeta resumen 1080×1920 (PNG)",
    "copyBtn": "Copiar frase",
    "shareBtn": "Compartir herramienta",
    "faqTitle": "Preguntas frecuentes",
    "refTitle": "Marcos psicológicos y referencias",
    "discTitle": "Aviso editorial de autorreflexión:",
    "discText": "Este espacio interactivo es una herramienta educativa de autorreflexión, no diagnóstico clínico ni tratamiento médico.",
    "privacy": "Privacidad",
    "terms": "Términos",
    "copied": "¡Frase copiada!",
    "shared": "¡Enlace copiado!",
    "savedCard": "¡Tarjeta PNG 1080×1920 guardada!",
    "cardIdxLabel": "Índice",
    "cardModeLabel": "Modo",
    "title": "Fatiga Visual Digital y Reinicio 20-20-20 | DopaBrain",
    "heroTitle": "Fatiga Visual Digital y Reinicio Panorámico 20-20-20",
    "heroLead": "¿Ojos cansados, tensión frontal o niebla de tarde tras pantallas cercanas? Evalúa 5 cargas ergonómicas en local y haz un reseteo visual de 60 segundos.",
    "metaDesc": "¿Ojos secos, ceño tenso o niebla mental tras horas frente a la pantalla? Audita 5 factores visuales en local y ejecuta un reinicio panorámico de 60 segundos.",
    "kicker": "FATIGA VISUAL • REINICIO DE ENFOQUE 20-20-20",
    "chip1": "5 Cargas Visuales",
    "chip2": "Regla 20-20-20",
    "chip3": "100 % Privado (Local)",
    "step1Badge": "PASO 1 • AUDITA PANTALLA Y FATIGA OCULAR (1 = BAJA, 5 = ALTA)",
    "step1Title": "¿Qué está cargando más tu vista y enfoque visual ahora?",
    "step1Sub": "Tus respuestas quedan 100 % privadas en tu navegador; ningún dato sale de aquí.",
    "inputLabel": "Opcional: El punto lejano (a 6 m o más) que miraré cada 20 minutos (100 % local):",
    "ctaBtn": "Generar Reinicio de Enfoque Visual",
    "resultBadge": "PASO 2 • TU PROTOCOLO DE DESCANSO VISUAL DE 60s",
    "noteTitle": "Mi Punto Focal Lejano 20-20-20",
    "meterLabel": "Confort y Nitidez Visual",
    "scriptTitle": "Guía de 60 Segundos en Visión Panorámica",
    "stepsTitle": "3 Pasos Inmediatos para Aliviar la Fatiga de Pantalla",
    "stickyTitle": "¿Quieres probar tu sensibilidad al contraste de color?",
    "stickySub": "Prueba gratis el Chequeo de Sensibilidad Cromática",
    "stickyBtn": "Test de Color →"
  },
  "pt": {
    "skip": "Ir para a ferramenta",
    "back": "← Wellness Lab",
    "langLabel": "Idioma:",
    "resetBtn": "Redefinir",
    "storyBtn": "Salvar card resumo 1080×1920 (PNG)",
    "copyBtn": "Copiar frase",
    "shareBtn": "Compartilhar",
    "faqTitle": "Perguntas frequentes",
    "refTitle": "Referências psicológicas",
    "discTitle": "Aviso editorial de autorreflexão:",
    "discText": "Este espaço interativo é uma ferramenta educativa de autorreflexão, não diagnóstico clínico ou tratamento médico.",
    "privacy": "Privacidade",
    "terms": "Termos",
    "copied": "Frase copiada!",
    "shared": "Link copiado!",
    "savedCard": "Card PNG 1080×1920 salvo!",
    "cardIdxLabel": "Índice",
    "cardModeLabel": "Modo",
    "title": "Fadiga Ocular Digital e Reset de Foco 20-20-20 | DopaBrain",
    "heroTitle": "Fadiga Ocular Digital e Reset Panorâmico 20-20-20",
    "heroLead": "Olhos ressecados, tensão na testa ou cansaço à tarde após horas de tela? Avalie 5 cargas visuais localmente e faça um alívio panorâmico de 60 segundos.",
    "metaDesc": "Olhos secos, testa tensa ou névoa mental após horas de tela de perto? Audite 5 estressores ergonômicos localmente e faça um reset panorâmico de 60 segundos.",
    "kicker": "CANSAÇO VISUAL • RESET DE FOCO 20-20-20",
    "chip1": "5 Fatores Visuais",
    "chip2": "Regra 20-20-20",
    "chip3": "100 % Privado (Local)",
    "step1Badge": "PASSO 1 • AVALIE SUA FADIGA DE TELA E VISÃO (1 = LEVE, 5 = ALTA)",
    "step1Title": "O que está cansando seus olhos e seu foco visual agora?",
    "step1Sub": "Suas respostas permanecem 100 % privadas no navegador; nada pessoal é enviado.",
    "inputLabel": "Opcional: O ponto distante (6 m+) para o qual vou olhar a cada 20 minutos (100 % local):",
    "ctaBtn": "Gerar Reset de Foco Visual",
    "resultBadge": "PASSO 2 • SEU PROTOCOLO DE RECUPERAÇÃO VISUAL DE 60s",
    "noteTitle": "Meu Ponto Focal Distante 20-20-20",
    "meterLabel": "Conforto e Clareza Visual",
    "scriptTitle": "Guia de 60 Segundos em Visão Panorâmica",
    "stepsTitle": "3 Ações Imediatas para Aliviar o Cansaço de Tela",
    "stickyTitle": "Quer testar sua sensibilidade a contraste e cores?",
    "stickySub": "Experimente grátis o Teste de Sensibilidade de Cores",
    "stickyBtn": "Teste Cores →"
  },
  "de": {
    "title": "Digitale Augenbelastung & 20-20-20 Fokus-Reset | DopaBrain",
    "heroTitle": "Digitale Augenbelastung & 20-20-20 Reset",
    "heroLead": "Trockene Augen oder Kopfdruck nach stundenlangem Starren? Prüfe 5 ergonomische Sehfaktoren lokal und löse die Spannung mit 60 Sekunden Panoramablick.",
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
    "metaDesc": "Trockene Augen, Stirnspannung oder Nachmittags-Nebel nach Bildschirmarbeit? Bewerte 5 Sehstress-Faktoren lokal und starte einen 60-Sekunden-Weitblick-Reset.",
    "kicker": "SEHERMÜDUNG • 20-20-20 FOKUS-RESET",
    "chip1": "5 Seh-Stressoren",
    "chip2": "20-20-20 Reset",
    "step1Badge": "SCHRITT 1 • BILDSCHIRM- & SEHERMÜDUNG PRÜFEN (1 = GERING, 5 = HOCH)",
    "step1Title": "Was strengt deine Augen und deinen Sehfokus genau jetzt am stärksten an?",
    "step1Sub": "Alle Antworten bleiben zu 100 % privat und lokal in deinem Browser.",
    "inputLabel": "Optional: Mein Fernpunkt (6m+ entfernt) für alle 20 Minuten (100 % lokal):",
    "ctaBtn": "Meinen Augen-Reset erstellen",
    "resultBadge": "SCHRITT 2 • DEIN 60-SEKUNDEN-SEHENTSPANNUNGSPROTOKOLL",
    "noteTitle": "Mein 20-20-20-Fernpunkt",
    "meterLabel": "Sehkomfort & Klarheit",
    "scriptTitle": "60-Sekunden-Anleitung für Panoramablick",
    "stepsTitle": "3 Sofort-Schritte gegen Bildschirmmüdigkeit",
    "stickyTitle": "Willst du deine Farb- & Kontrastempfindlichkeit prüfen?",
    "stickySub": "Probiere als Nächstes den kostenlosen Farbseh-Test",
    "stickyBtn": "Farbtest →"
  },
  "fr": {
    "title": "Fatigue Oculaire Numérique & Reset 20-20-20 | DopaBrain",
    "heroTitle": "Fatigue Visuelle & Reset Focus 20-20-20",
    "heroLead": "Yeux qui piquent, sourcils crispés ou baisse de clarté en fin d’après-midi ? Évaluez 5 stress visuels en local et relâchez la tension en 60 secondes de regard panoramique.",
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
    "metaDesc": "Yeux secs, front tendu ou brouillard après des heures d’écran ? Évaluez 5 facteurs visuels en local et réalisez une détente panoramique de 60 secondes.",
    "kicker": "FATIGUE VISUELLE • RESET 20-20-20",
    "chip1": "5 stress visuels",
    "chip2": "Pause 20-20-20",
    "step1Badge": "ÉTAPE 1 • ÉVALUER LA FATIGUE VISUELLE D’ÉCRAN (1 = FAIBLE, 5 = FORTE)",
    "step1Title": "Qu’est-ce qui fatigue le plus vos yeux et votre attention visuelle ?",
    "step1Sub": "Vos réponses restent 100 % locales dans votre navigateur, rien n’est envoyé.",
    "inputLabel": "Optionnel : Le point lointain (à 6 m+) à fixer toutes les 20 min (100 % local) :",
    "ctaBtn": "Générer mon reset visuel",
    "resultBadge": "ÉTAPE 2 • VOTRE PROTOCOLE VISUEL DE 60 SECONDES",
    "noteTitle": "Mon repère visuel lointain 20-20-20",
    "meterLabel": "Confort & clarté visuelle",
    "scriptTitle": "Guide de vision panoramique 60 secondes",
    "stepsTitle": "3 gestes immédiats contre la fatigue des écrans",
    "stickyTitle": "Tester aussi votre sensibilité aux contrastes de couleurs ?",
    "stickySub": "Essayez notre Test gratuit de Discrimination Chromatique",
    "stickyBtn": "Test Couleurs →"
  },
  "ru": {
    "title": "Сброс усталости глаз 20-20-20 и фокуса | DopaBrain",
    "heroTitle": "Сброс усталости глаз 20-20-20 и фокуса",
    "heroLead": "Проверьте 5 факторов усталости от экрана и сделайте 60-секундную разгрузку зрения.",
    "back": "← Wellness Lab"
  },
  "hi": {
    "title": "डिजिटल आई स्ट्रेन व 20-20-20 फोकस रीसेट | DopaBrain",
    "heroTitle": "डिजिटल आई स्ट्रेन व 20-20-20 फोकस रीसेट",
    "heroLead": "5 स्क्रीन थकान कारण जांचें और 60-सेकंड का पैनोरमिक विज़ुअल ब्रेक लें।",
    "back": "← Wellness Lab"
  },
  "id": {
    "title": "Reset Lelah Mata Digital 20-20-20 | DopaBrain",
    "heroTitle": "Reset Lelah Mata Digital 20-20-20",
    "heroLead": "Audit 5 pemicu kelelahan layar dan lakukan relaksasi pandang jauh 60 detik.",
    "back": "← Wellness Lab"
  },
  "tr": {
    "title": "Dijital Göz Yorgunluğu ve 20-20-20 Sıfırlama | DopaBrain",
    "heroTitle": "Dijital Göz Yorgunluğu ve 20-20-20 Sıfırlama",
    "heroLead": "5 ekran yorgunluğu etkenini kontrol edin ve 60 saniyelik uzak odak molası verin.",
    "back": "← Wellness Lab"
  }
};

  var AXES = [
  {
    "id": "long_close_focus",
    "en": "Unbroken Close Focus — Staring at a screen 45+ minutes without looking far away",
    "ko": "연속 근거리 응시 — 먼 곳을 보지 않고 45분 이상 계속 화면 집중",
    "zh": "久盯近距屏幕 — 连续 45 分钟以上未向远处眺望放松眼肌",
    "ja": "長時間の近距離注視 — 45分以上遠くを見ずに画面を見続けている",
    "de": "Langer Nahfokus — Über 45 Minuten ohne Fernblick auf den Bildschirm starren",
    "fr": "Fixation proche prolongée — Fixer l’écran 45 min+ sans regarder au loin",
    "es": "Enfoque cercano continuo — Mirar la pantalla 45+ minutos sin mirar a lo lejos",
    "pt": "Foco próximo ininterrupto — Encarar a tela por 45+ minutos sem olhar para longe"
  },
  {
    "id": "low_blink",
    "en": "Reduced Blinking & Dryness — Feeling gritty, tired, or squinting at small text",
    "ko": "눈 깜빡임 감소 — 눈이 뻑뻑하거나 작은 글씨에 미간을 찌푸림",
    "zh": "眨眼变少干涩 — 觉得眼球发干磨砂或对着小字不停眯眼皱眉",
    "ja": "まばたき減少・乾燥 — 目のゴロゴロ感や小さな文字への眉間の力みがある",
    "de": "Weniger Blinzeln & Trockenheit — Sandiges Gefühl oder Zusammenkneifen bei kleiner Schrift",
    "fr": "Clignements réduits — Yeux secs, sensation de sable ou plissement sur petits textes",
    "es": "Menor parpadeo y sequedad — Sensación arenosa, cansancio o entrecerrar los ojos al leer",
    "pt": "Pouco piscar e ressecamento — Sensação de areia nos olhos ou apertar a vista em textos pequenos"
  },
  {
    "id": "glare_contrast",
    "en": "Harsh Glare or Dark Room — Bright screen in dim room or overhead window glare",
    "ko": "눈부심·조명 불균형 — 어두운 방의 밝은 화면 또는 강한 빛 반사",
    "zh": "强反光或明暗差 — 黑屋看亮屏或窗外顶光在屏幕产生刺眼反光",
    "ja": "眩しさ・明暗差 — 暗い部屋で明るい画面を見る、または照明の映り込みが強い",
    "de": "Blenden & Kontraststress — Heller Monitor im dunklen Raum oder Fensterreflexion",
    "fr": "Reflets & contrastes forts — Écran vif dans pièce sombre ou reflets directs",
    "es": "Deslumbramiento o cuarto oscuro — Pantalla brillante a oscuras o reflejo de ventana detrás",
    "pt": "Reflexo forte ou quarto escuro — Tela muito clara no escuro ou brilho direto de janela"
  },
  {
    "id": "close_distance",
    "en": "Leaning Too Close — Screen closer than arm’s length or phone held near chin",
    "ko": "지나치게 가까운 거리 — 팔 길이보다 가깝게 모니터·폰을 봄",
    "zh": "贴屏太近 — 屏幕比一臂距离还近，或低头把手机凑到下巴处",
    "ja": "画面との距離が近すぎ — 腕の長さより近く画面やスマホを見つめている",
    "de": "Zu geringer Abstand — Bildschirm näher als Armlänge oder Handy direkt vorm Kinn",
    "fr": "Distance trop courte — Écran plus proche qu’une longueur de bras",
    "es": "Inclinarte muy cerca — Pantalla a menos de un brazo o móvil pegado al rostro",
    "pt": "Distância curta demais — Tela mais perto que um braço estendido ou celular colado no rosto"
  },
  {
    "id": "neck_jaw_lock",
    "en": "Forward-Head Tension — Tight shoulders, jaw, or brow paired with screen work",
    "ko": "거북목·턱 긴장 — 화면에 집중하며 어깨·턱·미간에 힘이 들어감",
    "zh": "头前倾颈紧绷 — 一专注就脖子前伸、咬紧牙关或紧锁眉头",
    "ja": "前のめり・顎のこわばり — 画面に集中すると首が前に出て肩や歯を噛みしめる",
    "de": "Kopf-vor-Spannung — Angespannte Schultern, fester Kiefer oder gerunzelte Stirn",
    "fr": "Tension cou & mâchoire — Épaules remontées, mâchoire serrée ou front crispé",
    "es": "Tensión cervical y mandibular — Hombros, mandíbula o entrecejo rígidos frente al monitor",
    "pt": "Tensão de pescoço e mandíbula — Ombros elevados, maxilar travado ou testa franzida na tela"
  }
];

  var TIERS = {
  "low": {
    "en": {
      "T": "High Visual Fatigue — Step Away for a 60-Second Panoramic Eye Reset Now",
      "D": "Sustained close-up focus locks your ciliary eye muscles and narrows autonomic alertness. Widening your gaze to distant scenery releases eye strain and mental tunnel vision together.",
      "S": "\"Soften the brow, blink slowly 10 times, look 6 meters away for 20 seconds, and notice your peripheral edges without moving your eyes.\"",
      "L": [
        "Look at a point at least 6 meters (20 feet) away for 20 full seconds and do 10 deliberate full blinks.",
        "Increase browser zoom to 110–125% and match screen brightness to room light.",
        "Drop your shoulders, unclench your jaw, and place screens an arm’s length away."
      ]
    },
    "ko": {
      "T": "시각 피로 누적 — 지금 바로 60초 원거리 파노라마 휴식이 필요합니다",
      "D": "장시간 근거리 응시는 눈의 조절근을 긴장시키고 뇌의 피로감까지 키웁니다. 먼 풍경으로 시야를 넓히면 눈의 긴장과 머리의 답답함이 함께 풀립니다.",
      "S": "\"미간 힘을 풀고 천천히 10번 깜빡인 뒤, 6m 이상 먼 곳을 20초간 바라보며 양옆 주변 시야까지 부드럽게 느껴보세요.\"",
      "L": [
        "지금 6m 이상 먼 지점을 20초간 바라보며 눈을 천천히 10번 완전히 깜빡이세요.",
        "브라우저 글씨 크기를 110~125%로 키우고 화면 밝기를 실내 조명과 맞추세요.",
        "어깨와 턱 힘을 빼고 모니터를 팔 길이만큼 떨어뜨려 배치하세요."
      ]
    },
    "zh": {
      "T": "视觉疲劳度高 — 立刻停下来做 60 秒远眺全景放松",
      "D": "持续近看会锁紧睫状肌并收窄自主神经警觉度。主动把视线放宽到远处风景，能把眼睛僵硬和头脑发蒙一起卸下来。",
      "S": "“松开眉心，慢慢完整眨眼 10 次，望向 6 米外远景 20 秒，眼睛不动、同时柔柔感知左右两侧余光边缘。”",
      "L": [
        "马上望向至少 6 米外的物体足足 20 秒，并有意识缓慢完全眨眼 10 次。",
        "把浏览器缩放调成 110%～125%，并把屏幕亮度调至与室内光线相近。",
        "沉肩、松开上下咬合的牙齿，把显示器拉远到约一臂距离。"
      ]
    },
    "ja": {
      "T": "視覚疲労が高い状態 — 今すぐ60秒のパノラマ遠景リセットを行おう",
      "D": "長時間の近見作業はピント調節筋を固まらせ、自律神経の緊張も強めます。遠くへ視界を広げるだけで目のこりと頭の詰まりが同時に緩みます。",
      "S": "「眉間の力を抜き、ゆっくり10回まばたきして、6m以上先を20秒見つめながら左右の周辺視野までふんわり感じよう。」",
      "L": [
        "6m以上離れた点を20秒しっかり眺め、意識してゆっくり10回完全にまばたきする。",
        "ブラウザ表示倍率を110〜125%に上げ、画面輝度を部屋の明るさに合わせる。",
        "肩を落とし奥歯の噛みしめを外し、モニターを腕の長さほど離す。"
      ]
    },
    "de": {
      "T": "Hohe Sehermüdung — Jetzt 60 Sekunden Panoramablick-Reset machen",
      "D": "Dauer-Nahfokus verkrampft den Ziliarmuskel und verengt die Aufmerksamkeit. Ein weiter Fernblick entspannt Augenlinse und geistigen Tunnelblick zugleich.",
      "S": "„Stirn lockern, 10-mal langsam blinzeln, 20 Sekunden über 6 Meter in die Ferne schauen und entspannt den Seitenblick wahrnehmen.“",
      "L": [
        "Schaue volle 20 Sekunden mindestens 6 Meter weit weg und blinzle 10-mal bewusst komplett.",
        "Stelle den Browser-Zoom auf 110–125 % und passe die Helligkeit dem Raumlicht an.",
        "Lasse Schultern und Kiefer locker und rücke den Bildschirm auf volle Armlänge ab."
      ]
    },
    "fr": {
      "T": "Forte fatigue visuelle — Accordez-vous 60 s de pause panoramique maintenant",
      "D": "La vision proche continue fige les muscles oculaires et rétrécit l’attention. Élargir le regard au loin détend à la fois les yeux et la surcharge mentale.",
      "S": "« Relâchez le front, clignez lentement 10 fois, regardez à plus de 6 mètres 20 s puis accueillez doucement votre vision périphérique. »",
      "L": [
        "Fixez un point à au moins 6 mètres pendant 20 secondes et clignez 10 fois à fond.",
        "Passez le zoom navigateur à 110–125 % et ajustez la luminosité à la pièce.",
        "Relâchez épaules et mâchoire puis reculez l’écran à bonne longueur de bras."
      ]
    },
    "es": {
      "T": "Fatiga visual alta — Haz ya un reinicio panorámico de 60 segundos",
      "D": "El enfoque cercano sostenido bloquea el músculo ciliar y estrecha la alerta nerviosa. Ampliar la mirada a un punto lejano relaja la vista y la visión en túnel mental a la vez.",
      "S": "«Suavizo el entrecejo, parpadeo despacio 10 veces, miro a 6 metros 20 segundos y noto los bordes laterales sin mover los ojos.»",
      "L": [
        "Mira un punto a al menos 6 metros de distancia durante 20 segundos completos y parpadea lento 10 veces.",
        "Sube el zoom del navegador a 110–125 % e iguala el brillo de pantalla con la luz del cuarto.",
        "Suelta hombros y mandíbula y coloca la pantalla a distancia de un brazo."
      ]
    },
    "pt": {
      "T": "Fadiga visual alta — Faça um reset panorâmico de 60 segundos agora",
      "D": "Foco próximo prolongado trava a musculatura ocular e estreita o estado de alerta. Abrir o olhar para longe relaxa os olhos e a visão em túnel mental juntos.",
      "S": "«Suavizo a testa, pisco devagar 10 vezes, olho a 6 metros por 20 segundos e percebo as bordas laterais sem mover os olhos.»",
      "L": [
        "Olhe para algo a pelo menos 6 metros de distância por 20 segundos inteiros e faça 10 piscadas completas.",
        "Aumente o zoom do navegador para 110–125 % e equipare o brilho da tela à luz do ambiente.",
        "Solte os ombros, relaxe o maxilar e mantenha o monitor à distância de um braço."
      ]
    }
  },
  "mid": {
    "en": {
      "T": "Moderate Screen Strain — Anchor 20-20-20 Pauses to Natural Breakpoints",
      "D": "Your visual setup is mostly fine, and pairing brief far-gaze resets with water sips will keep afternoon focus noticeably sharper.",
      "S": "\"Every sip of water is my cue to look far away and relax my eyes.\"",
      "L": [
        "Look far away for 20 seconds whenever a file saves, loads, or a call ends.",
        "Turn on warm evening color temperature 2 hours before sleep.",
        "Keep a small glass of water beside your desk to encourage hydration and blinking."
      ]
    },
    "ko": {
      "T": "중간 화면 피로 — 작업 전환마다 20초 원거리 보기를 연결하세요",
      "D": "기본 환경은 무난합니다. 물 한 모금 마실 때마다 20초 먼 곳 보기를 묶어두면 오후 집중력이 훨씬 오래 유지됩니다.",
      "S": "\"물 한 모금 마실 때마다 먼 곳을 20초 바라보며 눈을 쉬게 해줄게.\"",
      "L": [
        "회의가 끝나거나 작업이 전환될 때마다 20초간 창밖이나 먼 곳을 보세요.",
        "취침 2시간 전에는 야간 따뜻한 색온도(나이트 시프트)를 켜 두세요.",
        "책상 옆 물 한 잔을 두고 마실 때마다 눈 깜빡임과 휴식을 함께 챙기세요."
      ]
    },
    "zh": {
      "T": "轻中度视疲劳 — 把 20-20-20 护眼短歇挂钩到日常小空档",
      "D": "你的用眼条件整体尚可，每次喝水或等加载时顺便望远 20 秒，就能让下午眼脑清醒度大不相同。",
      "S": "“每次端水喝一口，就是我看向窗外远方松弛双眼的信号。”",
      "L": [
        "每当保存文件、等页面加载或一场通话结束，顺眼望向远处 20 秒。",
        "睡前 2 小时把屏幕开启夜间暖色温。",
        "桌旁常备一杯水，喝水顺带提醒自己多眨眼休息。"
      ]
    },
    "ja": {
      "T": "中程度の画面疲労 — 作業の区切りごとに20秒遠景を結びつけよう",
      "D": "基本環境は良好です。水を一口飲むたびに20秒遠くを見る習慣を加えるだけで、午後の集中持続力がぐっと上がります。",
      "S": "「水を一口飲むたびが、遠くを眺めて目を休める私の合図。」",
      "L": [
        "ファイル保存や通話終了のたびに20秒間、窓の外や遠い景色を眺める。",
        "就寝2時間前には画面の色温度を暖かい夜間モードに切り替える。",
        "机にコップ1杯の水を置き、水分補給とまばたき休憩をセットにする。"
      ]
    },
    "de": {
      "T": "Mittlere Belastung — 20-20-20-Pausen an natürliche Stopps koppeln",
      "D": "Dein Setup passt größtenteils; kurze Fernblicke bei jedem Schluck Wasser halten den Nachmittagsfokus deutlich schärfer.",
      "S": "„Jeder Schluck Wasser erinnert mich kurz an 20 Sekunden Weitblick für meine Augen.“",
      "L": [
        "Schaue beim Speichern, Laden oder nach Calls jeweils 20 Sekunden in die Ferne.",
        "Aktiviere 2 Stunden vor dem Schlaf eine wärmere Farbtemperatur.",
        "Stelle ein kleines Glas Wasser bereit, um Trinken und Blinzeln zu koppeln."
      ]
    },
    "fr": {
      "T": "Fatigue modérée — Accrochez les pauses 20-20-20 aux transitions naturelles",
      "D": "Votre installation est correcte ; associer un regard au loin à chaque gorgée d’eau gardera votre concentration nette l’après-midi.",
      "S": "« Chaque gorgée d’eau est mon signal pour regarder au loin 20 secondes et reposer mes yeux. »",
      "L": [
        "Regardez au loin 20 s après chaque appel, enregistrement ou changement de fichier.",
        "Activez une teinte d’écran plus chaude 2 heures avant le coucher.",
        "Gardez un verre d’eau sur le bureau pour penser à hydrater et cligner des yeux."
      ]
    },
    "es": {
      "T": "Tensión moderada — Ancla pausas 20-20-20 a descansos naturales",
      "D": "Tu ergonomía visual es aceptable; unir breves descansos a distancia con tragos de agua mantendrá tu tarde mucho más nítida.",
      "S": "«Cada trago de agua es mi señal para mirar lejos y relajar la vista.»",
      "L": [
        "Mira lejos 20 segundos cada vez que guardes un archivo o termine una llamada.",
        "Activa tono cálido nocturno en pantalla 2 horas antes de dormir.",
        "Ten un vaso pequeño de agua junto a tu mesa para recordar hidratarte y parpadear."
      ]
    },
    "pt": {
      "T": "Tensão moderada — Conecte pausas 20-20-20 a intervalos naturais",
      "D": "Sua ergonomia está razoável; combinar olhares distantes rápidos com goles de água deixa o foco da tarde muito mais nítido.",
      "S": "«Cada gole de água é meu lembrete para olhar longe e descansar os olhos.»",
      "L": [
        "Olhe para longe por 20 segundos sempre que salvar um arquivo ou encerrar uma chamada.",
        "Ative o filtro de cor morna à noite 2 horas antes de deitar.",
        "Deixe um copo de água na mesa para incentivar hidratação e piscadas."
      ]
    }
  },
  "high": {
    "en": {
      "T": "Comfortable Visual Ergonomics — Keep Your Clean Eye-Rest Rhythm",
      "D": "Your lighting, distance, and break habits are supporting crisp visual focus well. Keep protecting brief outdoor daylight breaks when possible.",
      "S": "\"Rested eyes keep my mind calm and steady all afternoon.\"",
      "L": [
        "Keep your 20-20-20 distant landmark habit during deep work sessions.",
        "Take a 5-minute natural-light break around midday.",
        "Avoid bright close screens during the last 30 minutes before bed."
      ]
    },
    "ko": {
      "T": "쾌적한 시각 환경 — 지금의 눈 휴식 리듬을 꾸준히 유지하세요",
      "D": "조명·거리·휴식 습관이 눈의 피로를 잘 예방하고 있습니다. 가능하다면 낮에 짧은 야외 자연광 휴식도 함께 유지해 보세요.",
      "S": "\"편안한 눈 컨디션이 오후 내내 맑은 집중력을 지켜준다.\"",
      "L": [
        "깊은 집중 작업 중에도 20-20-20 원거리 휴식 습관을 유지하세요.",
        "점심 무렵 5분간 자연광을 쬐며 시야를 넓혀주세요.",
        "취침 전 마지막 30분은 가까운 밝은 화면을 피하세요."
      ]
    },
    "zh": {
      "T": "舒适良好的视觉环境 — 维持你清爽的护眼节律",
      "D": "你的光线、视距和停顿节奏都在很好地托举双眼舒适度。有条件时白天多晒几分钟自然光会更好。",
      "S": "“舒适舒展的双眼让我的思考一下午都平稳清晰。”",
      "L": [
        "深度专注期间继续保持 20-20-20 远眺地标习惯。",
        "午间抽空接收 5 分钟室外自然光照。",
        "睡前最后 30 分钟尽量避开近距离高亮屏幕。"
      ]
    },
    "ja": {
      "T": "快適な視覚環境 — この良い目の休息リズムを続けよう",
      "D": "照明・距離・休憩習慣がクリアな視界をよく支えています。日中の短い自然光休憩もできる範囲で取り入れましょう。",
      "S": "「休まった目が、午後いっぱいの穏やかで確かな集中力を保ってくれる。」",
      "L": [
        "集中作業中も20-20-20の遠景目印を見る習慣を継続する。",
        "昼頃に5分ほど自然光を取り入れて視野をリフレッシュする。",
        "就寝前最後の30分は近い明るい画面をなるべく控える。"
      ]
    },
    "de": {
      "T": "Angenehme Seh-Ergonomie — Deinen guten Augenrhythmus beibehalten",
      "D": "Licht, Abstand und Pausen stützen deine Augen optimal. Schütze wenn möglich weiterhin kurze Tageslicht-Pausen draußen.",
      "S": "„Ausgeruhte Augen halten meinen Kopf den ganzen Nachmittag ruhig und klar.“",
      "L": [
        "Behalte deinen 20-20-20-Fernpunkt bei intensiven Arbeitsblöcken bei.",
        "Gönne dir mittags 5 Minuten echtes Tageslicht.",
        "Vermeide in den letzten 30 Minuten vor dem Schlaf helles Nahlicht."
      ]
    },
    "fr": {
      "T": "Ergonomie visuelle confortable — Gardez ce bon rythme de repos",
      "D": "Éclairage, distance et pauses soutiennent déjà bien votre clarté visuelle. Maintenez si possible une courte pause à la lumière naturelle.",
      "S": "« Des yeux reposés gardent mon esprit posé et lucide tout l’après-midi. »",
      "L": [
        "Conservez votre repère 20-20-20 pendant vos sessions denses.",
        "Prenez 5 minutes de lumière naturelle vers la mi-journée.",
        "Évitez les écrans brillants de près dans les 30 dernières minutes avant le sommeil."
      ]
    },
    "es": {
      "T": "Ergonomía visual cómoda — Sostén tu ritmo de cuidado ocular",
      "D": "Tu iluminación, distancia y pausas apoyan bien el enfoque visual. Sigue protegiendo breves ratos de luz natural al día.",
      "S": "«Ojos descansados mantienen mi mente serena y estable toda la tarde.»",
      "L": [
        "Conserva el hábito 20-20-20 en bloques largos de trabajo.",
        "Toma 5 minutos de luz natural cerca del mediodía.",
        "Evita pantallas brillantes de cerca en los últimos 30 minutos antes de dormir."
      ]
    },
    "pt": {
      "T": "Ergonomia visual confortável — Mantenha seu ritmo limpo de descanso",
      "D": "Sua iluminação, distância e pausas sustentam bem a clareza visual. Continue protegendo breves intervalos à luz natural.",
      "S": "«Olhos descansados mantêm minha mente calma e firme a tarde toda.»",
      "L": [
        "Mantenha o hábito 20-20-20 nos blocos longos de foco.",
        "Faça uma pausa de 5 minutos com luz natural por volta do meio-dia.",
        "Evite telas muito claras de perto nos últimos 30 minutos antes de dormir."
      ]
    }
  }
};

  var STORAGE_KEY = "dopabrain_eye_strain_reset_v1";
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
      window.gtag('event', "eye_strain_reset_complete", {
        tool_slug: "digital-eye-strain-focus-reset",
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
      var shareUrl = "https://dopabrain.com/portal/tools/digital-eye-strain-focus-reset.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
      }
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute();
      var tObj = pickTier(res.tier);
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "digital-eye-strain-focus-reset",
        filename: "dopabrain-digital-eye-strain-focus-reset-card.png",
        badge: t('kicker'),
        headline: tObj.T,
        subtitle: t('meterLabel') + ': ' + res.pct + '%',
        metrics: [
          { label: t('cardIdxLabel') || 'Index', value: res.pct + '%' },
          { label: t('cardModeLabel') || 'Mode', value: res.band.toUpperCase() }
        ],
        quote: tObj.S,
        accent: "#06b6d4",
        accent2: "#10b981"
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
