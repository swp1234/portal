/* Waiting for Medical & Lab Test Results Calm Companion
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "Waiting for Medical & Lab Test Results Calm Companion | DopaBrain",
    "metaDesc": "Refreshing your patient portal every 15 minutes and Googling worst-case outcomes while waiting for lab results? Steady your nervous system with a Portal-Check Window & grounding anchor locally.",
    "kicker": "UNCERTAINTY CALM • WAITING FOR MEDICAL / LAB TEST RESULTS COMPANION",
    "heroTitle": "Waiting for Medical & Lab Test Results Calm Companion",
    "heroLead": "Refreshing your patient portal every 15 minutes and Googling worst-case outcomes while waiting for lab results? Steady your nervous system with a Portal-Check Window & grounding anchor locally.",
    "chip1": "5 Waiting Loops",
    "chip2": "Portal-Check Window",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • CHECK YOUR WAITING-PERIOD ANXIETY LOOPS (1 = STEADY, 5 = CONSUMED)",
    "step1Title": "How is waiting for results pulling at your nervous system today?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: One gentle, absorbing activity I can lean into today while waiting (100% local):",
    "ctaBtn": "Build My Waiting-Period Calm Anchor",
    "resultBadge": "STEP 2 • YOUR UNCERTAINTY GROUNDING PROTOCOL",
    "noteTitle": "My Gentle Waiting Anchor",
    "meterLabel": "Uncertainty Steadiness",
    "scriptTitle": "Compassionate Reality Statement for Waiting Days",
    "stepsTitle": "3 Gentle Guardrails Until Official Results Arrive",
    "stickyTitle": "Feeling physical tension build up during a stressful waiting week?",
    "stickySub": "Take the free 2-Min Stress Check",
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
    "title": "건강검진·병원 검사 결과 기다릴 때 불안 완화 & 검색 차단 컴패니언 | DopaBrain",
    "metaDesc": "병원 검사·건강검진 결과를 기다리며 15분마다 앱을 새로고침하고 최악의 병명을 검색하고 계신가요? 포털 확인 시간 창과 현실 그라운딩으로 대기 불안을 부드럽게 진정시키세요.",
    "kicker": "불확실성 진정 · 건강검진·병원 검사 결과 대기 불안 완화 컴패니언",
    "heroTitle": "건강검진·병원 검사 결과 기다릴 때 불안 완화 & 검색 차단 컴패니언",
    "heroLead": "병원 검사·건강검진 결과를 기다리며 15분마다 앱을 새로고침하고 최악의 병명을 검색하고 계신가요? 포털 확인 시간 창과 현실 그라운딩으로 대기 불안을 부드럽게 진정시키세요.",
    "chip1": "5가지 대기 불안",
    "chip2": "앱 확인 시간창",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 검사 결과 대기 중 불안 신호 점검 (1 = 안정, 5 = 매우 불안)",
    "step1Title": "검사 결과를 기다리는 동안 가장 크게 마음을 흔드는 패턴은?",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
    "inputLabel": "선택: 결과를 기다리는 동안 오늘 마음을 잠시 내려놓을 편안한 활동 1가지 (100% 로컬):",
    "ctaBtn": "내 결과 대기 안정 앵커 보기",
    "resultBadge": "2단계 • 불확실한 대기 시간을 버티는 안정 프로토콜",
    "noteTitle": "오늘의 편안한 몰입 활동",
    "meterLabel": "대기 시간 안정 지수",
    "scriptTitle": "기다리는 동안 마음을 붙잡아 주는 현실 문장",
    "stepsTitle": "공식 결과가 나오기 전까지 마음을 지키는 3가지 안전장치",
    "stickyTitle": "기다림 속에서 쌓인 신체 스트레스 긴장을 가볍게 점검해 볼까요?",
    "stickySub": "무료 2분 스트레스 테스트 바로가기",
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
    "title": "等待体检与化验报告焦虑缓解 & 停搜指南 | DopaBrain",
    "heroTitle": "等待体检与化验报告焦虑缓解与停搜指南",
    "heroLead": "明知道一直刷新并不会让报告出得更快，却管不住手反复点开并瞎搜生僻医学词？本地设定每天两次查报告窗口 + 动手分心锚，安稳度过等待日。",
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
    "metaDesc": "等医院检查化验单期间每15分钟狂刷一次就医App、深夜疯狂百度/Google最坏病症？本地划好每日2次查报告时间窗与安心落地活动，护住睡眠与定力。",
    "kicker": "未知期稳心 • 等待化验与体检结果陪护指南",
    "chip1": "5大等待循环",
    "chip2": "固定查报窗口",
    "step1Badge": "第 1 步 • 评估等报告期耗神循环（1 = 踏实，5 = 满脑子占满）",
    "step1Title": "等待化验结果这几天，什么念头最死死扯紧你的神经？",
    "step1Sub": "全部评估与个人稳心小活动100%存在本地浏览器，绝对私密安全。",
    "inputLabel": "选填：等待期里我今天能专心投入1件温柔动手小事（做饭、散步、拼图等，100%本地）：",
    "ctaBtn": "生成我的报告等待期稳心锚点",
    "resultBadge": "第 2 步 • 你的未知等待期稳心防护协议",
    "noteTitle": "今日等待期温柔专注小事",
    "meterLabel": "不确定期心理稳度",
    "scriptTitle": "等报告日子里温柔又不失理性的现实现言",
    "stepsTitle": "官方正式报告到达前保护身心的3条护栏规则",
    "stickyTitle": "高压力的等报告周是不是已经在身体里攒了一股紧张僵硬感？",
    "stickySub": "用2分钟测一测当下身心压力水平",
    "stickyBtn": "压力检查 →"
  },
  "ja": {
    "title": "健康診断・医療検査の結果待ち不安緩和＆検索ストップ | DopaBrain",
    "heroTitle": "検査結果待ちの不安緩和＆検索ストップガイド",
    "heroLead": "何度も確認しても結果は早まらないと頭では分かっているのに手が止まらない時期に。5つの待ちループをローカル整理し、1日2回の確認窓と心を守る手順を作ります。",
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
    "metaDesc": "病院の検査結果を待つあいだ15分おきにアプリを更新し、夜中に最悪の病名を検索していませんか？1日2回の確認時間枠と現実アンカーで待ち時間の消耗を抑えます。",
    "kicker": "不確実性のケア • 検査結果待ちの落ち着きコンパニオン",
    "chip1": "5つの待機ループ",
    "chip2": "1日2回確認枠",
    "step1Badge": "STEP 1 • 結果待ちの不安ループを評価（1 = 落ち着き、5 = 頭がいっぱい）",
    "step1Title": "結果を待つ間、いま神経を最も消耗させている行動は何ですか？",
    "step1Sub": "回答や過ごし方メモはブラウザ内にのみ保存され、外部へは一切送信されません。",
    "inputLabel": "任意：結果待ちの今日、手を動かして気持ちを休める穏やかな活動1つ（100% ローカル）：",
    "ctaBtn": "結果待ちの安心アンカーを作る",
    "resultBadge": "STEP 2 • 不確実な待機日を守る現実グラウンディング計画",
    "noteTitle": "今日の穏やかな手仕事・活動アンカー",
    "meterLabel": "待機期間の心の安定度",
    "scriptTitle": "待つ日々に添える思いやりと現実のひと言",
    "stepsTitle": "正式な結果が届くまで心を守る3つのガードレール",
    "stickyTitle": "結果待ちの週に体へ溜まった緊張ストレスも2分で確かめてみますか？",
    "stickySub": "無料の2分ストレスチェックを開く",
    "stickyBtn": "ストレス診断 →"
  },
  "es": {
    "title": "Acompañante de Calma Esperando Resultados Médicos y Análisis | DopaBrain",
    "metaDesc": "¿Actualizando el portal médico cada 15 minutos y buscando lo peor en Google mientras esperas análisis? Calma tu sistema nervioso en local con ventanas fijas de consulta.",
    "kicker": "CALMA EN INCERTIDUMBRE • ESPERA DE RESULTADOS MÉDICOS",
    "heroTitle": "Guía de Calma Mientras Esperas Resultados Médicos",
    "heroLead": "¿Recargas el portal de salud cada 15 minutos buscando escenarios graves? Regula el sistema nervioso en local fijando solo dos ventanas de consulta al día.",
    "chip1": "5 Bucles de Espera",
    "chip2": "Ventana de Portal",
    "chip3": "100% Privado (Local)",
    "step1Badge": "PASO 1 • REVISA BUCLES DE ANSIEDAD EN LA ESPERA (1 = SERENO, 5 = ABSORTO)",
    "step1Title": "¿Cómo está afectando a tu sistema nervioso esperar resultados hoy?",
    "step1Sub": "Todas tus respuestas permanecen 100% privadas en tu navegador local; ningún dato personal sale del dispositivo.",
    "inputLabel": "Opcional: Una actividad manual y absorbente que haré hoy mientras espero (100% local):",
    "ctaBtn": "Crear Mi Ancla de Calma en la Espera",
    "resultBadge": "PASO 2 • TU PROTOCOLO DE ARRAIGO ANTE LA INCERTIDUMBRE",
    "noteTitle": "Mi Actividad Ancla de Hoy",
    "meterLabel": "Estabilidad Ante Incertidumbre",
    "scriptTitle": "Declaración Realista y Compasiva para Días de Espera",
    "stepsTitle": "3 Barandas Suaves Hasta Recibir los Resultados Oficiales",
    "stickyTitle": "¿Sientes tensión física acumulada durante una semana de espera?",
    "stickySub": "Haz gratis el Check de Estrés en 2 Min",
    "stickyBtn": "Test de Estrés →",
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
    "title": "Guia de Calma Esperando Resultados de Exames Médicos | DopaBrain",
    "metaDesc": "Atualizando o portal do laboratório a cada 15 minutos e pesquisando o pior cenário enquanto espera o laudo? Acalme o sistema nervoso no navegador com janelas fixas.",
    "kicker": "CALMA NA INCERTEZA • ESPERA DE EXAMES E LAUDOS",
    "heroTitle": "Guia de Calma Enquanto Espera Resultados de Exames",
    "heroLead": "Recarregando o aplicativo do exame a cada 15 minutos buscando o pior cenário? Regule seu sistema nervoso localmente com janelas fixas e âncora prática.",
    "chip1": "5 Ciclos da Espera",
    "chip2": "Janela de Consulta",
    "chip3": "100% Privado (Local)",
    "step1Badge": "PASSO 1 • VERIFIQUE ANSIEDADE NA ESPERA (1 = FIRME, 5 = CONSUMIDO)",
    "step1Title": "Como esperar resultados está puxando seu sistema nervoso hoje?",
    "step1Sub": "Todas as suas respostas ficam 100% privadas no navegador local; nenhum dado pessoal sai do dispositivo.",
    "inputLabel": "Opcional: Uma atividade manual e envolvente para hoje enquanto espero (100% local):",
    "ctaBtn": "Montar Minha Âncora de Calma na Espera",
    "resultBadge": "PASSO 2 • SEU PROTOCOLO DE ATERRAMENTO NA INCERTEZA",
    "noteTitle": "Minha Atividade Âncora Hoje",
    "meterLabel": "Estabilidade Diante da Incerteza",
    "scriptTitle": "Declaração Realista e Gentil para Dias de Espera",
    "stepsTitle": "3 Guias Suaves Até os Resultados Oficiais Chegarem",
    "stickyTitle": "Sentindo tensão física acumular durante a semana de espera?",
    "stickySub": "Faça grátis o Check de Estresse em 2 Min",
    "stickyBtn": "Teste de Estresse →",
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
    "title": "Warten auf Labor- & Befundergebnisse: Ruhe-Begleiter | DopaBrain",
    "heroTitle": "Warten auf Medizin- & Laborbefunde Ruhe-Begleiter",
    "heroLead": "Die Tage zwischen Test und Ergebnis kosten oft mehr Kraft als der Termin selbst. Analysiere 5 Warte-Schleifen lokal für zwei ruhige Check-Fenster statt Dauer-Grübeln.",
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
    "metaDesc": "Alle 15 Minuten die Patienten-App aktualisieren und nachts Horrorszenarien googeln? Begrenze Checks auf 2 feste Zeitfenster & finde ruhigen Halt bis zum Befund.",
    "kicker": "UNGEWISSHEITS-RUHE • WARTEN AUF BEFUNDE",
    "chip1": "5 Warte-Schleifen",
    "chip2": "2 Check-Fenster/Tag",
    "step1Badge": "SCHRITT 1 • WARTESTRESS-SCHLEIFEN PRÜFEN (1 = RUHIG, 5 = ÜBERLASTET)",
    "step1Title": "Was zerrt beim Warten auf den Befund heute am stärksten an deinen Nerven?",
    "step1Sub": "Alle Notizen bleiben zu 100 % privat und lokal in deinem Browser.",
    "inputLabel": "Optional: Eine ruhige, fesselnde Beschäftigung für heute während des Wartens (100 % lokal):",
    "ctaBtn": "Meinen Wartezeit-Ruheanker bauen",
    "resultBadge": "SCHRITT 2 • DEIN ERDUNGS-PROTOKOLL FÜR UNGEWISSE TAGE",
    "noteTitle": "Mein ruhiger Wartezeit-Anker heute",
    "meterLabel": "Stabilität in der Ungewissheit",
    "scriptTitle": "Mitfühlender Realitätssatz für Wartetage",
    "stepsTitle": "3 sanfte Leitplanken bis zum offiziellen Gespräch mit der Ärztin",
    "stickyTitle": "Spürst du in dieser Wartewoche körperliche Anspannung aufbauen?",
    "stickySub": "Kostenlosen 2-Min-Stresscheck machen",
    "stickyBtn": "Stress-Check →"
  },
  "fr": {
    "title": "Attente de Résultats Médicaux : Guide de Sérénité | DopaBrain",
    "heroTitle": "Compagnon Calme en Attente de Résultats Médicaux",
    "heroLead": "L’attente d’un examen épuise souvent plus que l’examen lui-même. Repérez 5 boucles d’anxiété en local pour cadrer les vérifications et retrouver du souffle dès aujourd’hui.",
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
    "metaDesc": "Actualiser votre portail patient toutes les 15 min et chercher le pire sur Google en attendant un bilan ? Limitez à 2 créneaux/jour et posez un ancrage doux en local.",
    "kicker": "APAISEMENT INCERTITUDE • ATTENTE D’ANALYSES",
    "chip1": "5 boucles d’attente",
    "chip2": "2 créneaux/jour",
    "step1Badge": "ÉTAPE 1 • ÉVALUER LES BOUCLES D’ATTENTE (1 = CALME, 5 = ENVAHISSANT)",
    "step1Title": "Qu’est-ce qui tire le plus sur vos nerfs pendant cette attente aujourd’hui ?",
    "step1Sub": "Vos pensées restent 100 % privées et locales dans votre navigateur.",
    "inputLabel": "Optionnel : Une activité douce et absorbante pour m’apaiser aujourd’hui (100 % local) :",
    "ctaBtn": "Construire mon ancrage d’attente",
    "resultBadge": "ÉTAPE 2 • VOTRE PROTOCOLE POUR TRAVERSER L’INCERTITUDE",
    "noteTitle": "Mon ancrage apaisant pour aujourd’hui",
    "meterLabel": "Stabilité face à l’incertitude",
    "scriptTitle": "Phrase réaliste et bienveillante pour les jours d’attente",
    "stepsTitle": "3 garde-fous doux jusqu’à l’arrivée du résultat officiel",
    "stickyTitle": "Sentez-vous la tension physique monter durant cette semaine d’attente ?",
    "stickySub": "Faire le test gratuit Stress en 2 min",
    "stickyBtn": "Test Stress →"
  },
  "ru": {
    "title": "Спокойное ожидание результатов анализов | DopaBrain",
    "heroTitle": "Спокойное ожидание результатов анализов",
    "heroLead": "Остановите навязчивый гуглинг и обновления портала с правилом 2 проверок в день.",
    "back": "← Wellness Lab"
  },
  "hi": {
    "title": "मेडिकल टेस्ट रिज़ल्ट प्रतीक्षा शांति किट | DopaBrain",
    "heroTitle": "मेडिकल टेस्ट रिज़ल्ट प्रतीक्षा शांति किट",
    "heroLead": "बार-बार पोर्टल चेक और रात की सर्च रोकें—दिन में 2 बार चेक नियम और ग्राउंडिंग अपनाएं।",
    "back": "← Wellness Lab"
  },
  "id": {
    "title": "Pendamping Tenang Menunggu Hasil Tes Medis | DopaBrain",
    "heroTitle": "Pendamping Tenang Menunggu Hasil Tes Medis",
    "heroLead": "Hentikan refresh portal dan cari penyakit tengah malam dengan aturan cek 2 kali sehari.",
    "back": "← Wellness Lab"
  },
  "tr": {
    "title": "Tıbbi Test Sonucu Bekleme Sakinlik Kiti | DopaBrain",
    "heroTitle": "Tıbbi Test Sonucu Bekleme Sakinlik Kiti",
    "heroLead": "Sürekli sonuç yenileme ve gece aramalarını günde 2 kontrol penceresiyle yatıştırın.",
    "back": "← Wellness Lab"
  }
};

  var AXES = [
  {
    "id": "portal_refresh_loop",
    "en": "Portal Refreshing — Checking email or patient portal dozens of times a day for updates",
    "ko": "결과 앱 반복 확인 — 하루에도 수십 번 병원 앱이나 문자를 새로고침함",
    "zh": "强迫刷新就医电子报告——每天刷新电子病历门户或短信通知几十遍",
    "ja": "検査アプリ連打更新——1日に何十回も診察アプリやSMS通知を更新し続けている",
    "de": "Portal-Zwang: Patienten-App oder E-Mails Dutzende Male täglich aktualisieren",
    "fr": "Actualisation compulsive du dossier patient ou des SMS des dizaines de fois par jour",
    "es": "Recargar el Portal — Revisar el correo o portal del paciente decenas de veces al día",
    "pt": "Recarregar o Portal — Conferir e-mail ou aplicativo do exame dezenas de vezes ao dia"
  },
  {
    "id": "symptom_search_spiral",
    "en": "Worst-Case Searching — Googling raw lab numbers or rare diagnoses late at night",
    "ko": "최악 시나리오 검색 — 밤마다 희귀 질환이나 무서운 후기를 찾아봄",
    "zh": "深夜按原始数值瞎搜最坏病名——拿着未解读化验缩写去搜罕见病越搜越吓人",
    "ja": "最悪の病名検索——専門医の説明前の生数値や難病ワードを深夜に検索してしまう",
    "de": "Horrorsuche im Netz: rohe Labor-Kürzel spätabends nach seltenen Diagnosen googeln",
    "fr": "Spirale de recherche nocturne : taper des valeurs brutes ou maladies rares sur Google",
    "es": "Búsqueda de Peor Escenario — Googlear cifras brutas de laboratorio o diagnósticos raros de noche",
    "pt": "Busca por Pior Cenário — Jogar siglas brutas ou diagnósticos raros no Google à noite"
  },
  {
    "id": "silence_as_bad_news",
    "en": "Reading Silence as Danger — Assuming \"no call yet\" automatically means bad news",
    "ko": "침묵=나쁜 소식 해석 — 연락이 늦어질수록 안 좋은 결과일 거라 단정함",
    "zh": "把“还没来电话”直接脑补成坏消息——其实多半只是排期慢，却总默认出了大事",
    "ja": "沈黙＝悪い知らせと解釈——単に処理待ちなだけなのに連絡が遅いと悪い結果だと決めつける",
    "de": "Schweigen als Gefahr deuten: „Noch kein Anruf“ automatisch als schlechte Nachricht lesen",
    "fr": "Prendre le silence pour une mauvaise nouvelle au lieu d’un simple délai administratif",
    "es": "Leer Silencio Como Malas Noticias — Asumir que \"aún no llaman\" equivale a algo grave",
    "pt": "Ler Silêncio Como Má Notícia — Presumir que \"não ligaram ainda\" é sinal de perigo"
  },
  {
    "id": "body_hyper_scanning",
    "en": "Body Hyper-Scanning — Monitoring every tiny twinge or heartbeat as \"proof\"",
    "ko": "신체 과민 관찰 — 평범한 뻐근함이나 심박까지 이상 신호로 과잉 해석함",
    "zh": "身体极度放大警觉扫描——稍微一点肌肉跳动或心跳变化都被立刻拿来当“确诊证据”",
    "ja": "体の過敏スキャン——普段からあるわずかな違和感や鼓動を異常の証拠として見張ってしまう",
    "de": "Körper-Hyperscanning: jedes harmlose Zwicken oder Herzklopfen als „Beweis“ werten",
    "fr": "Hyper-surveillance corporelle : interpréter le moindre battement ou tiraillement comme une preuve",
    "es": "Hipervigilancia Corporal — Monitorear cada punzada o latido como supuesta prueba",
    "pt": "Hipervigilância Corporal — Checar cada fisgada ou batimento como \"prova\""
  },
  {
    "id": "holding_life_pause",
    "en": "Putting Today on Hold — Unable to enjoy meals, walks, or friends until the result lands",
    "ko": "일상 전면 정지 — 결과 전까지 식사·산책·대화조차 전혀 즐기지 못함",
    "zh": "在报告落地前先把生活按暂停键——饭也吃不香、散步也不敢放松，仿佛不能开心",
    "ja": "日常の停止ボタン——結果が出るまで食事や散歩や友人との会話すら楽しんではいけない気がする",
    "de": "Leben auf Pause stellen: bis zum Befund weder Essen noch Freunde genießen können",
    "fr": "Mettre sa vie sur pause : impossible de savourer repas ou balades avant le verdict",
    "es": "Pausar la Vida Hoy — No poder disfrutar comidas, paseos ni amigos hasta ver el informe",
    "pt": "Pausar a Vida Hoje — Não conseguir curtir refeição, passeio ou amigos até o laudo sair"
  }
];

  var TIERS = {
  "low": {
    "en": {
      "T": "High Waiting Anxiety — Cap Portal Checks to 2 Times/Day & Pause Medical Searching",
      "D": "Research on waiting uncertainty (Sweeny) shows \"scanxiety\" peaks because humans have zero control during the gap—limiting portal refreshes and engaging in flow activities meaningfully reduces distress without changing outcomes.",
      "S": "\"Checking the portal 20 times today will not speed up the lab or change the answer. I will check once at 11 AM and once at 4 PM, and let my doctor interpret the actual numbers.\"",
      "L": [
        "Set two fixed 2-minute portal check windows (e.g., 11 AM & 4 PM) instead of continuous refreshing.",
        "Agree not to Google raw lab acronyms—write questions on paper for your doctor instead.",
        "Schedule one absorbing, hands-on activity (cooking, walking with a friend, puzzle, warm shower) to give your mind real relief."
      ]
    },
    "ko": {
      "T": "대기 불안 높음 — 앱 확인을 하루 2회로 제한하고 증상 검색을 잠시 멈추세요",
      "D": "불확실성 대기 심리 연구(Sweeny)에 따르면 결과를 통제할 수 없는 공백기엔 확인 행동을 줄이고 몰입 활동으로 주의를 옮기는 것이 불안을 가장 효과적으로 낮춥니다.",
      "S": "\"오늘 앱을 20번 새로고침해도 결과가 빨라지거나 바뀌지 않는다. 오전 11시와 오후 4시 딱 두 번만 확인하고, 해석은 전문 의료진에게 맡기겠다.\"",
      "L": [
        "수시 확인 대신 오전 11시·오후 4시 딱 두 번만 2분간 확인하는 시간창을 정하세요.",
        "검색창 대신 종이에 의사 선생님께 물어볼 질문 2가지만 적어 두세요.",
        "요리·산책·퍼즐·따뜻한 샤워처럼 손을 쓰는 편안한 활동 1가지를 오늘 일정에 넣으세요."
      ]
    },
    "zh": {
      "T": "等待期高焦虑——把查App严格缩为每日2次 + 立即停搜原始数值",
      "D": "等待不确定性心理学(Sweeny等)发现，“等报告焦虑”(scanxiety)最伤人正因为人处于完全无法干预结果的状态；把刷新次数关进固定时间窗并做点双手投入的事，能实打实减痛而不影响结局。",
      "S": "“今天狂刷20遍门户网站，既不会让化验室跑更快，也不会改变那张纸的结果。我只在上午11点和下午4点各看1次，专业数值留给医生解读。”",
      "L": [
        "用每天固定两次短短2分钟的查询窗口（例如 11:00 与 16:00），彻底取代全天隔几分钟刷一次",
        "跟自己拉勾绝不自己百度Google化验单缩写——有疑问全部抄进纸本准备当面问主治医生",
        "安排今天去干1件需要双手专注的治愈小事（做一道菜、陪朋友走走、拼图或洗个长热水澡）救回喘息空间"
      ]
    },
    "ja": {
      "T": "結果待ち不安が強い状態——アプリ確認は1日2回限定＆深夜の病気検索をストップ",
      "D": "不確実性待ちの研究(Sweenyら)では、コントロールできない待機期間のストレス（スキャンザイエティ）は、確認回数を制限し手の動く活動へ移るだけで大幅に和らぐと示されています。",
      "S": "「今日20回ポータルを更新しても検査室のスピードも結果も変わらない。11時と16時の2回だけ見て、数字の解釈は主治医に任せる。」",
      "L": [
        "1日中更新し続ける代わりに「11時と16時の各2分だけ確認する窓」を固定する",
        "生の検査数値や略語を自分で検索しないと決め、気になる質問だけ紙に書いて医師へ持参する",
        "手と五感を使う没頭できる心地よい予定を今日1つ入れる（料理・友人との散歩・パズル・温かい入浴）"
      ]
    },
    "de": {
      "T": "Hohe Wartezeit-Angst — Portal-Checks auf 2x täglich begrenzen & Med-Suche stoppen",
      "D": "Forschung zu Ungewissheits-Stress (Sweeny) zeigt: „Scanxiety“ bremst man durch feste Check-Fenster und fesselnde Tätigkeiten spürbar, ohne dass sich am Laborablauf irgendetwas verschlechtert.",
      "S": "„Das Portal heute 20-mal zu laden beschleunigt kein Labor und ändert keinen Wert. Ich prüfe um 11 Uhr und 16 Uhr und überlasse die Deutung meiner Ärztin.“",
      "L": [
        "Genau 2 feste 2-Minuten-Checkfenster (z. B. 11 & 16 Uhr) statt Dauer-Aktualisieren setzen",
        "Kein Googeln roher Laborwerte — offene Fragen einfach auf Papier für den Arzttermin sammeln",
        "Heute eine fesselnde, handfeste Aktivität planen (Kochen, Spaziergang mit Freund, Puzzle, warmes Bad)"
      ]
    },
    "fr": {
      "T": "Forte anxiété d’attente — Limitez le portail à 2 fois/jour & stoppez les recherches Google",
      "D": "Les travaux de Kate Sweeny sur l’attente incertaine montrent que borner les vérifications et investir une activité absorbante réduit nettement la détresse sans rien changer au résultat.",
      "S": "« Actualiser le portail 20 fois aujourd’hui n’accélère pas le labo. Je vérifie à 11h et 16h, et je laisse mon médecin interpréter les chiffres réels. »",
      "L": [
        "Fixer deux créneaux brefs de 2 min (11h et 16h) au lieu de rafraîchir sans arrêt",
        "S’interdire de chercher les acronymes médicaux en ligne — noter ses questions sur papier pour le médecin",
        "Prévoir une activité manuelle ou apaisante (cuisine, marche avec un proche, puzzle, douche chaude)"
      ]
    },
    "es": {
      "T": "Ansiedad Alta de Espera — Limita el Portal a 2 Veces al Día y Pausa Búsquedas Médicas",
      "D": "Estudios sobre espera incerta (Sweeny) muestran que la ansiedad sube porque no hay control en la pausa; acotar revisiones del portal y entrar en actividades con manos ocupadas baja fuerte la angustia.",
      "S": "\"Revisar el portal 20 veces hoy no acelerará el laboratorio ni cambiará el dato. Miraré una vez a las 11:00 y otra a las 16:00, y dejaré que mi médico interprete los valores reales.\"",
      "L": [
        "Fija dos ventanas exactas de 2 min al día (ej. 11:00 y 16:00) en lugar de refrescar sin parar.",
        "Acuerda no buscar siglas sueltas en Google; anota dudas en papel para tu médico.",
        "Agenda una actividad manual absorbente (cocinar, caminar con alguien, rompecabezas, ducha tibia)."
      ]
    },
    "pt": {
      "T": "Ansiedade Alta na Espera — Trave Checagens em 2 Vezes/Dia e Pause Buscas Médicas",
      "D": "Pesquisas sobre espera incerta (Sweeny) mostram que a angústia dispara pela falta de controle na lacuna; limitar acessos ao portal e entrar em atividades práticas reduz bem o estresse sem mudar o exame.",
      "S": "\"Checar o portal 20 vezes hoje não apressa o laboratório nem muda o resultado. Vou olhar às 11h e às 16h e deixar o médico interpretar os números reais.\"",
      "L": [
        "Defina duas janelas fixas de 2 min por dia (ex.: 11h e 16h) em vez de atualizar sem parar.",
        "Combine consigo não jogar siglas brutas na busca; anote dúvidas no papel para o médico.",
        "Agende uma atividade prática envolvente (cozinhar, caminhar com alguém, quebra-cabeça, banho morno)."
      ]
    }
  },
  "mid": {
    "en": {
      "T": "Moderate Waiting Nerves — Keep 2 Check Windows & Write Doctor Questions on Paper",
      "D": "Replacing midnight web searches with a short question list protects sleep while keeping you prepared.",
      "S": "\"Today I only need to live today—we will handle real facts together when they arrive.\"",
      "L": [
        "Mute raw health-portal push alerts if they startle you.",
        "Tell one trusted friend you are in a waiting window for warm company.",
        "Keep caffeine light and protect bedtime calm."
      ]
    },
    "ko": {
      "T": "중간 대기 긴장 — 하루 2회 확인 규칙과 질문 메모로 중심을 지키세요",
      "D": "밤중 검색 대신 질문 메모 2줄로 바꾸면 수면과 마음의 여유를 함께 지킬 수 있습니다.",
      "S": "\"오늘은 오늘의 하루만 살면 된다. 실제 결과가 나오면 그때 사실에 맞게 대처하면 된다.\"",
      "L": [
        "갑작스러운 알림이 놀랍다면 푸시 알림을 끄고 정해진 시간에 직접 열어 보세요.",
        "신뢰하는 지인 1명에게 기다리는 중이라고 가볍게 나누어 보세요.",
        "카페인을 줄이고 저녁 휴식 루틴을 지켜 주세요."
      ]
    },
    "zh": {
      "T": "中度悬念紧张——保留每日两次查看窗口 + 把疑惑写进纸上给医生",
      "D": "用一张写着问题的纸条替代深夜联网瞎猜，既守住了整晚好觉又能在见医生时问到点子上。",
      "S": "“今天我只用先过好今天本身——真到了事实出来那天，我们再一起从容应对。”",
      "L": [
        "如果电子病历生冷推送容易吓你一跳，先把即刻通知铃声静音",
        "告诉一位信得过的朋友你正在等报告，找个温暖陪伴聊聊天",
        "减少过多浓咖啡摄入，好好守护晚上的安静入睡"
      ]
    },
    "ja": {
      "T": "中程度の待機緊張——確認窓2回＋先生への質問メモで夜の検索を防ぐ",
      "D": "深夜のネット検索を短い質問メモに置き換えるだけで睡眠と備えの両方を守れます。",
      "S": "「今日はただ今日を生きるだけでいい。本当の事実が届いたときに一緒に向き合おう。」",
      "L": [
        "生の通知音に驚くなら一時的に通知サウンドだけミュートにしておく",
        "信頼できる友人1人に「今結果待ちなんだ」と伝えて温かい時間をもらう",
        "カフェインを控えめにして夜の安眠を守る"
      ]
    },
    "de": {
      "T": "Moderate Warte-Nerven — 2 Check-Fenster & Fragenliste fürs Arztgespräch",
      "D": "Nächtliches Suchen durch eine kurze Fragenliste zu ersetzen schützt Schlaf und Vorbereitung zugleich.",
      "S": "„Heute muss ich nur heute leben — mit den echten Fakten gehen wir gemeinsam um, sobald sie da sind.“",
      "L": [
        "Push-Töne des Gesundheitsportals vorübergehend stumm schalten, falls sie erschrecken",
        "Einem vertrauten Menschen kurz Bescheid sagen für entspannte Gesellschaft",
        "Koffein niedrig halten & die Abendruhe schützen"
      ]
    },
    "fr": {
      "T": "Tension modérée — Gardez 2 vérifications & notez vos questions pour le médecin",
      "D": "Remplacer les recherches nocturnes par une liste papier protège le sommeil tout en préparant la consultation.",
      "S": "« Aujourd’hui j’ai seulement besoin de vivre aujourd’hui : on traitera les faits ensemble quand ils arriveront. »",
      "L": [
        "Couper les alertes sonores du portail si elles vous font sursauter",
        "Prévenir un proche de confiance que vous attendez un résultat pour partager un moment calme",
        "Modérer la caféine et protéger votre sommeil du soir"
      ]
    },
    "es": {
      "T": "Nervios Moderados — Sostén 2 Ventanas de Revisión y Anota Preguntas en Papel",
      "D": "Reemplazar búsquedas nocturnas por una lista breve de preguntas cuida el sueño y te deja preparado.",
      "S": "\"Hoy solo necesito vivir el día de hoy; trataremos los hechos reales cuando lleguen.\"",
      "L": [
        "Silencia notificaciones bruscas del portal médico si te sobresaltan.",
        "Cuéntale a un amigo de confianza que estás en espera para tener compañía cálida.",
        "Modera la cafeína y protege la calma antes de dormir."
      ]
    },
    "pt": {
      "T": "Nervosismo Moderado — Mantenha 2 Janelas de Acesso e Lista no Papel",
      "D": "Trocar pesquisas noturnas por lista curta de perguntas protege seu sono e prepara você.",
      "S": "\"Hoje só preciso viver o dia de hoje — lidaremos com fatos reais quando chegarem.\"",
      "L": [
        "Desligue alertas bruscos do portal médico se assustarem você.",
        "Conte a um amigo de confiança que está esperando para ter companhia calma.",
        "Pegue leve na cafeína e proteja o descanso noturno."
      ]
    }
  },
  "high": {
    "en": {
      "T": "Steady Uncertainty Tolerance — Grounded Waiting Mindset",
      "D": "You are honoring uncertainty with self-kindness rather than compulsive checking.",
      "S": "\"Facts come later; kindness and rest belong right now.\"",
      "L": [
        "Keep normal meal and walk rhythms.",
        "Prepare 2 clear questions for your follow-up visit.",
        "Give yourself extra grace this week."
      ]
    },
    "ko": {
      "T": "안정적인 불확실성 대처 — 차분한 대기 태도",
      "D": "강박적 검색 대신 스스로를 돌보며 기다리는 건강한 태도를 유지하고 있습니다.",
      "S": "\"사실 확인은 결과와 함께, 휴식과 다정함은 지금 여기에.\"",
      "L": [
        "평소 식사와 가벼운 산책 리듬을 유지하세요.",
        "진료 시 물어볼 핵심 질문 2가지만 준비해 두세요.",
        "이번 주는 평소보다 자신에게 더 너그럽게 대해 주세요."
      ]
    },
    "zh": {
      "T": "从容平稳接纳不确定性——踏实善待自己的等待心态",
      "D": "你用温柔善意陪着自己度过未知间隙，而不是靠强迫刷屏折磨神经。",
      "S": "“确定答案留给以后；此时此刻该给自己的，是温柔善意和好好歇息。”",
      "L": [
        "保持平日准点吃好三餐和散步呼吸的新鲜节律",
        "预先写下2个复诊时想从容询问的好问题",
        "这几天特意多给自己一点加倍的包容与体谅"
      ]
    },
    "ja": {
      "T": "落ち着いた待機マインド——不確実性に優しさで向き合えている状態",
      "D": "強迫的な確認ではなく自己への思いやりをもって待ち時間を過ごせています。",
      "S": "「事実はあとから届く。今この瞬間に必要なのは優しさと休息。」",
      "L": [
        "普段通りの食事と散歩のリズムを保つ",
        "次の診察で聞く明確な質問を2つメモしておく",
        "今週は意識して自分にもう少し優しく過ごす"
      ]
    },
    "de": {
      "T": "Gelassene Ungewissheits-Toleranz — gut geerdete Haltung",
      "D": "Du begegnest der Wartezeit freundlich zu dir selbst statt mit zwanghaftem Checken.",
      "S": "„Fakten kommen später; Freundlichkeit und Ruhe gehören ins Jetzt.“",
      "L": [
        "Normale Mahlzeiten und Spaziergänge beibehalten",
        "2 klare Fragen für das nächste Gespräch notieren",
        "Dir diese Woche bewusst extra Nachsicht schenken"
      ]
    },
    "fr": {
      "T": "Belle tolérance à l’incertitude — attente posée et bienveillante",
      "D": "Vous traversez ce moment avec douceur envers vous-même plutôt que par contrôle compulsif.",
      "S": "« Les faits viendront ensuite ; la douceur et le repos appartiennent à maintenant. »",
      "L": [
        "Conserver vos repas et marches habituels",
        "Préparer 2 questions précises pour le prochain rendez-vous",
        "Vous accorder un supplément de douceur cette semaine"
      ]
    },
    "es": {
      "T": "Tolerancia Estable a la Incertidumbre — Mente Anclada en la Espera",
      "D": "Transitas la incertidumbre con trato amable hacia ti en vez de verificación compulsiva.",
      "S": "\"Los datos llegan después; la amabilidad y el descanso pertenecen al presente.\"",
      "L": [
        "Mantén ritmos normales de comidas y caminatas.",
        "Prepara 2 preguntas claras para la cita de revisión.",
        "Date paciencia extra esta semana."
      ]
    },
    "pt": {
      "T": "Boa Tolerância à Incerteza — Mente Firme na Espera",
      "D": "Você atravessa a espera com gentileza consigo mesmo em vez de checagem compulsiva.",
      "S": "\"Fatos vêm depois; gentileza e descanso pertencem ao agora.\"",
      "L": [
        "Mantenha horários normais de refeição e caminhada.",
        "Prepare 2 perguntas objetivas para o retorno.",
        "Dê a si mesmo paciência extra esta semana."
      ]
    }
  }
};

  var STORAGE_KEY = "dopabrain_med_wait_v1";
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
      window.gtag('event', "medical_wait_calm_complete", {
        tool_slug: "waiting-for-medical-test-results-calm",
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
      var shareUrl = "https://dopabrain.com/portal/tools/waiting-for-medical-test-results-calm.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
      }
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute();
      var tObj = pickTier(res.tier);
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "waiting-for-medical-test-results-calm",
        filename: "dopabrain-waiting-for-medical-test-results-calm-card.png",
        badge: t('kicker'),
        headline: tObj.T,
        subtitle: t('meterLabel') + ': ' + res.pct + '%',
        metrics: [
          { label: t('cardIdxLabel') || 'Index', value: res.pct + '%' },
          { label: t('cardModeLabel') || 'Mode', value: res.band.toUpperCase() }
        ],
        quote: tObj.S,
        accent: "#06b6d4",
        accent2: "#6366f1"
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
