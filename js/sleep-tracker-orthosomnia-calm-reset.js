/* Sleep-Tracker Score Anxiety (Orthosomnia) Reset
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "Sleep-Tracker Score Anxiety (Orthosomnia) Reset | DopaBrain",
    "metaDesc": "Waking up feeling fine—until your watch flashes \"Sleep Score: 58\" and ruins your whole morning? Break wearable sleep perfectionism with a 7-Day Body-First Check locally.",
    "kicker": "SLEEP CALM • WEARABLE SLEEP-SCORE ANXIETY (ORTHOSOMNIA) RESET",
    "heroTitle": "Sleep-Tracker Score Anxiety (Orthosomnia) Reset",
    "heroLead": "Waking up feeling fine—until your watch flashes \"Sleep Score: 58\" and ruins your whole morning? Break wearable sleep perfectionism with a 7-Day Body-First Check locally.",
    "chip1": "5 Tracker Loops",
    "chip2": "7-Day Score Detox",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • CHECK YOUR SLEEP-DATA ANXIETY SIGNALS (1 = RELAXED, 5 = OBSESSED)",
    "step1Title": "How is sleep tracking accidentally making your sleep feel harder?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: One body-first morning check I will use BEFORE looking at any app (100% local):",
    "ctaBtn": "Build My Orthosomnia Calm Reset",
    "resultBadge": "STEP 2 • YOUR BODY-FIRST SLEEP TRUST PROTOCOL",
    "noteTitle": "My Body-First Morning Check",
    "meterLabel": "Tracker-Free Sleep Peace",
    "scriptTitle": "Evidence-Based Truth About Consumer Sleep Scores",
    "stepsTitle": "3 Steps to Reclaim Natural, Unmeasured Sleep Trust",
    "stickyTitle": "Swap bedtime data-checking for gentle rain or brown noise tonight?",
    "stickySub": "Open the free Rain & Brown Noise Mixer",
    "stickyBtn": "Play Rain Audio →",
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
    "title": "스마트워치·수면 앱 점수 강박(오르소솜니아) 해제 & 편안한 수면 리셋 | DopaBrain",
    "metaDesc": "아침에 꽤 개운하게 일어났는데 워치의 \"수면 점수 58점\"을 본 순간 하루 종일 피곤해진 기분이 드시나요? 7일 체감 우선 리셋으로 수면 점수 강박(오르소솜니아)에서 벗어나세요.",
    "kicker": "수면 평온 · 스마트워치 수면 점수 강박(오르소솜니아) 해제 & 체감 회복 리셋",
    "heroTitle": "스마트워치·수면 앱 점수 강박(오르소솜니아) 해제 & 편안한 수면 리셋",
    "heroLead": "아침에 꽤 개운하게 일어났는데 워치의 \"수면 점수 58점\"을 본 순간 하루 종일 피곤해진 기분이 드시나요? 7일 체감 우선 리셋으로 수면 점수 강박(오르소솜니아)에서 벗어나세요.",
    "chip1": "5가지 점수 강박",
    "chip2": "7일 점수 디톡스",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 수면 트래커·점수 집착 신호 점검 (1 = 여유, 5 = 강박)",
    "step1Title": "수면 측정 앱·워치가 오히려 수면 스트레스를 키우는 패턴은?",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
    "inputLabel": "선택: 앱을 열기 전에 내 몸 상태를 먼저 확인하는 나만의 기준 1가지 (100% 로컬):",
    "ctaBtn": "내 수면 점수 강박 해제 플랜 보기",
    "resultBadge": "2단계 • 숫자보다 내 몸을 믿는 수면 회복 프로토콜",
    "noteTitle": "내 아침 체감 확인 기준",
    "meterLabel": "점수 해방 수면 평온도",
    "scriptTitle": "스마트워치 수면 점수에 대한 과학적 현실 문장",
    "stepsTitle": "자연스러운 수면 신뢰를 되찾는 3가지 실천",
    "stickyTitle": "오늘 밤은 수면 점수 걱정 대신 잔잔한 빗소리로 편히 잠들어 볼까요?",
    "stickySub": "무료 빗소리·백색소음 플레이어 열기",
    "stickyBtn": "빗소리 켜기 →",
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
    "title": "睡眠手环分数焦虑(完美睡眠强迫症/Orthosomnia)缓解 | DopaBrain",
    "heroTitle": "睡眠手环分数焦虑(Orthosomnia)温和重置",
    "heroLead": "原本精神不错，只因App给了个不及格的深度睡眠分数就立刻陷入疲惫？本地排查5大数据反噬效应，通过7天“起床先看体感不看屏”重建对身体的信任。",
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
    "metaDesc": "早上醒来本来神清气爽，一看手表显示“昨晚睡眠得分58”瞬间觉得整天要完蛋？用7天身体体感优先重置打破可穿戴完美睡眠焦虑。",
    "kicker": "睡眠松弛感 • 睡眠手环分数强迫症(Orthosomnia)解除",
    "chip1": "5大数据反噬",
    "chip2": "7天免分数实验",
    "step1Badge": "第 1 步 • 评估睡眠监测数据带来的反向紧绷度（1 = 松弛，5 = 痴迷）",
    "step1Title": "睡眠手环或App评分是怎么无意中让你睡得反而更累的？",
    "step1Sub": "回答和自检感受100%保留本地浏览器，摆脱数据打分。",
    "inputLabel": "选填：我决定早起在看任何手机App之前先自查的1个身体体感信号（100%本地）：",
    "ctaBtn": "生成我的去分数化睡眠信任方案",
    "resultBadge": "第 2 步 • 你的身体体感优先睡眠信任协议",
    "noteTitle": "我的清晨体感优先自查标准",
    "meterLabel": "免评分睡眠松弛度",
    "scriptTitle": "关于穿戴设备睡眠打分的科学客观真相",
    "stepsTitle": "把睡眠从“考卷分数”变回自然修复的3个步调",
    "stickyTitle": "今晚干脆拿稳稳的白噪音雨声替代盯着手表看睡眠统计好吗？",
    "stickySub": "打开免费雨声与棕色白噪音播放器",
    "stickyBtn": "助眠雨声 →"
  },
  "ja": {
    "title": "スマートウォッチ睡眠スコア強迫（オルソソムニア）解除リセット | DopaBrain",
    "heroTitle": "睡眠スコア強迫（オルソソムニア）緩和リセット",
    "heroLead": "手首のスコアを気にしすぎて逆に眠れなくなる「オルソソムニア」に心当たりはありますか？5つのデータ疲れをローカル点検し、アプリより自分の体調を信じる7日間を作ります。",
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
    "metaDesc": "今朝はスッキリ起きたはずなのに「睡眠スコア58点」を見た瞬間に一日が重く感じませんか？5つのスコア逆効果ループを点検し7日間の身体感覚優先リセットへ。",
    "kicker": "睡眠の安心感 • ウェアラブル睡眠スコア強迫（オルソソムニア）対策",
    "chip1": "5つのデータ罠",
    "chip2": "7日スコア断食",
    "step1Badge": "STEP 1 • 睡眠データによる逆ストレス度を評価（1 = 気楽、5 = 執着）",
    "step1Title": "睡眠トラッカーが気づかないうちに睡眠を苦しくさせているパターンは何ですか？",
    "step1Sub": "回答や朝の感覚チェック基準はブラウザ内のみに保存され外部送信されません。",
    "inputLabel": "任意：アプリを開く前にまず自分の体で確かめる朝のサイン1つ（100% ローカル）：",
    "ctaBtn": "スコアに振り回されない睡眠プランを作る",
    "resultBadge": "STEP 2 • アプリの点数より身体を信じる睡眠信頼プロトコル",
    "noteTitle": "アプリを見る前の体感チェック基準",
    "meterLabel": "スコア解放・睡眠平穏度",
    "scriptTitle": "市販トラッカーの睡眠スコアに関する科学的真実",
    "stepsTitle": "「テスト採点」ではない自然な眠りを取り戻す3ステップ",
    "stickyTitle": "今夜はデータ確認をやめて穏やかな雨音・ブラウンノイズで眠ってみませんか？",
    "stickySub": "無料の雨音＆ブラウンノイズ・ミキサーを開く",
    "stickyBtn": "雨音を聴く →"
  },
  "es": {
    "title": "Reinicio de Ansiedad por Puntuación de Sueño (Ortosomnia) | DopaBrain",
    "metaDesc": "¿Despiertas bien hasta que el reloj marca \"Sueño: 58\" y te arruina la mañana? Rompe la obsesión por métricas del sueño con un chequeo corporal de 7 días en local.",
    "kicker": "CALMA AL DORMIR • ANSIEDAD POR PUNTAJE DE SUEÑO (ORTOSOMNIA)",
    "heroTitle": "Reinicio de Ansiedad por Relojes de Sueño (Ortosomnia)",
    "heroLead": "¿Te sientes despejado al abrir los ojos hasta ver \"58 puntos\" en tu app de sueño? Evalúa 5 bucles de datos en local y recupera confianza en tu propio cuerpo.",
    "chip1": "5 Bucles de Métrica",
    "chip2": "Detox de 7 Días",
    "chip3": "100% Privado (Local)",
    "step1Badge": "PASO 1 • REVISA SEÑALES DE ANSIEDAD POR DATOS (1 = RELAJADO, 5 = OBSESIVO)",
    "step1Title": "¿Cómo está dificultando tu sueño el seguimiento en pantalla?",
    "step1Sub": "Todas tus respuestas permanecen 100% privadas en tu navegador local; ningún dato personal sale del dispositivo.",
    "inputLabel": "Opcional: Un chequeo corporal matinal antes de mirar ninguna app (100% local):",
    "ctaBtn": "Crear Mi Reinicio de Ortosomnia",
    "resultBadge": "PASO 2 • TU PROTOCOLO DE CONFIANZA CORPORAL EN EL SUEÑO",
    "noteTitle": "Mi Chequeo Corporal Matinal",
    "meterLabel": "Paz de Sueño Sin Métricas",
    "scriptTitle": "Verdad Basada en Evidencia Sobre Puntajes de Relojes",
    "stepsTitle": "3 Pasos para Recuperar Confianza Natural al Dormir",
    "stickyTitle": "¿Cambiamos la revisión nocturna de datos por lluvia suave hoy?",
    "stickySub": "Abre gratis el Mezclador de Lluvia y Ruido Marrón",
    "stickyBtn": "Poner Lluvia →",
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
    "title": "Reset de Ansiedade por Nota de Sono no Relógio (Ortossonia) | DopaBrain",
    "metaDesc": "Acordando bem até o relógio mostrar \"Nota de Sono: 58\" e estragar sua manhã? Quebre o perfeccionismo das métricas com um check corporal de 7 dias no navegador.",
    "kicker": "CALMA NO SONO • ANSIEDADE POR NOTA DE APLICATIVO (ORTOSONIA)",
    "heroTitle": "Reset de Ansiedade por Aplicativos e Relógios de Sono",
    "heroLead": "Acorda bem até olhar a nota vermelha no aplicativo de sono? Avalie 5 ciclos de obsessão métrica localmente e recupere a confiança nos sinais do corpo.",
    "chip1": "5 Ciclos de Métrica",
    "chip2": "Detox de 7 Dias",
    "chip3": "100% Privado (Local)",
    "step1Badge": "PASSO 1 • VERIFIQUE ANSIEDADE POR DADOS DO SONO (1 = LEVE, 5 = OBCECADO)",
    "step1Title": "Como monitorar o sono na tela está atrapalhando seu descanso?",
    "step1Sub": "Todas as suas respostas ficam 100% privadas no navegador local; nenhum dado pessoal sai do dispositivo.",
    "inputLabel": "Opcional: Um check corporal matinal antes de abrir qualquer app (100% local):",
    "ctaBtn": "Montar Meu Reset de Ortossonia",
    "resultBadge": "PASSO 2 • SEU PROTOCOLO DE CONFIANÇA NO PRÓPRIO CORPO",
    "noteTitle": "Meu Check Corporal da Manhã",
    "meterLabel": "Paz no Sono Sem Métricas",
    "scriptTitle": "Verdade Científica Sobre Notas de Sono em Relógios",
    "stepsTitle": "3 Passos para Resgatar Confiança Natural no Sono",
    "stickyTitle": "Trocar checagem de gráficos à noite por chuva calma hoje?",
    "stickySub": "Abra grátis o Mixer de Chuva e Ruído Marrom",
    "stickyBtn": "Tocar Chuva →",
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
    "title": "Schlaftracker-Perfektionismus (Orthosomnie) ruhig lösen | DopaBrain",
    "heroTitle": "Schlaftracker-Zahlenangst (Orthosomnie) Reset",
    "heroLead": "Wenn der Druck auf einen perfekten 90er-Score deinen echten Schlaf sabotiert: Analysiere 5 Daten-Fallen lokal und vertraue im 7-Tage-Experiment wieder deinem eigenen Gefühl.",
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
    "metaDesc": "Morgens eigentlich fit wach — bis die Uhr „Sleep Score: 58“ anzeigt und den Tag verdirbt? Prüfe 5 Tracker-Schleifen lokal für einen 7-Tage-Körpergefühl-Reset.",
    "kicker": "SCHLAFVERTRAUEN • ORTHOSOMNIE-RESET",
    "chip1": "5 Tracker-Schleifen",
    "chip2": "7-Tage-Score-Pause",
    "step1Badge": "SCHRITT 1 • DATEN-ANSPANNUNG PRÜFEN (1 = ENTSPANNT, 5 = FIXIERT)",
    "step1Title": "Wie macht das Messen deinen Schlaf unbemerkt schwerer statt erholsamer?",
    "step1Sub": "Alle Eingaben bleiben zu 100 % privat und lokal in deinem Browser.",
    "inputLabel": "Optional: Ein echtes Körpergefühl-Signal am Morgen VOR dem Blick in die App (100 % lokal):",
    "ctaBtn": "Meinen Orthosomnie-Reset bauen",
    "resultBadge": "SCHRITT 2 • DEIN KÖRPER-ZUERST-SCHLAFPROTOKOLL",
    "noteTitle": "Mein morgendlicher Körper-Check",
    "meterLabel": "Datenfreie Schlafruhe",
    "scriptTitle": "Evidenzbasierte Wahrheit über Schlaf-Scores am Handgelenk",
    "stepsTitle": "3 Schritte zurück zu natürlichem, unbenotetem Schlafvertrauen",
    "stickyTitle": "Heute Nacht App-Daten checken gegen sanften Regen & Brown Noise tauschen?",
    "stickySub": "Kostenlosen Regen- & Brown-Noise-Mixer öffnen",
    "stickyBtn": "Regenklang →"
  },
  "fr": {
    "title": "Anxiété du Score de Sommeil (Orthosomnie) : Reset Doux | DopaBrain",
    "heroTitle": "Reset Anxiété du Tracker de Sommeil (Orthosomnie)",
    "heroLead": "À force de vouloir optimiser votre score nocturne, le sommeil devient une épreuve. Repérez 5 boucles de perfectionnisme chiffré en local et réapprenez à faire confiance à vos sensations.",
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
    "metaDesc": "Réveillé plutôt en forme… jusqu’à ce que votre montre affiche « Score 58 » et plombe votre matinée ? Déjouez 5 pièges en local grâce au défi 7 jours à l’écoute du corps.",
    "kicker": "CONFIANCE SOMMEIL • RESET ORTHOSOMNIE",
    "chip1": "5 boucles chiffrées",
    "chip2": "Détox score 7 jours",
    "step1Badge": "ÉTAPE 1 • ÉVALUER LA PRESSION DES DONNÉES (1 = DÉTENDU, 5 = OBSÉDÉ)",
    "step1Title": "Comment le suivi chiffré finit-il par alourdir votre propre sommeil ?",
    "step1Sub": "Vos ressentis restent 100 % locaux dans votre navigateur.",
    "inputLabel": "Optionnel : Un ressenti corporel du matin à observer AVANT d’ouvrir toute application (100 % local) :",
    "ctaBtn": "Créer mon reset anti-orthosomnie",
    "resultBadge": "ÉTAPE 2 • VOTRE PROTOCOLE DE CONFIANCE CORPORELLE",
    "noteTitle": "Mon repère corporel du matin",
    "meterLabel": "Sérénité sans capteur",
    "scriptTitle": "Vérité scientifique sur les scores de sommeil grand public",
    "stepsTitle": "3 pas pour retrouver confiance dans un sommeil sans note",
    "stickyTitle": "Troquer les courbes ce soir contre un son doux de pluie ou bruit brun ?",
    "stickySub": "Ouvrir notre Mixeur Pluie & Bruit Brun gratuit",
    "stickyBtn": "Son de pluie →"
  },
  "ru": {
    "title": "Сброс тревоги из-за оценок трекера сна (ортосомния) | DopaBrain",
    "heroTitle": "Сброс тревоги из-за оценок трекера сна (ортосомния)",
    "heroLead": "Остановите перфекционизм вокруг баллов часов 7-дневным тестом доверия телу.",
    "back": "← Wellness Lab"
  },
  "hi": {
    "title": "स्लीप-ट्रैकर स्कोर एंग्ज़ायटी (ऑर्थोसोम्निया) रीसेट | DopaBrain",
    "heroTitle": "स्लीप-ट्रैकर स्कोर एंग्ज़ायटी (ऑर्थोसोम्निया) रीसेट",
    "heroLead": "स्मार्टवॉच के कम स्लीप स्कोर तनाव को 7-दिन के बॉडी-फर्स्ट रीसेट से शांत करें।",
    "back": "← Wellness Lab"
  },
  "id": {
    "title": "Reset Cemas Skor Tidur Smartwatch (Orthosomnia) | DopaBrain",
    "heroTitle": "Reset Cemas Skor Tidur Smartwatch (Orthosomnia)",
    "heroLead": "Hentikan stres melihat skor tidur rendah dengan reset 7 hari berbasis rasa tubuh.",
    "back": "← Wellness Lab"
  },
  "tr": {
    "title": "Uyku Takip Skoru Kaygısı (Ortosomni) Sıfırlama | DopaBrain",
    "heroTitle": "Uyku Takip Skoru Kaygısı (Ortosomni) Sıfırlama",
    "heroLead": "Akıllı saat uyku puanı takıntısını 7 günlük beden odaklı güven deneyiyle bırakın.",
    "back": "← Wellness Lab"
  }
};

  var AXES = [
  {
    "id": "nocebo_morning_score",
    "en": "Morning Score Nocebo — Feeling okay until a low app score instantly makes you feel exhausted",
    "ko": "아침 점수 노시보 — 멀쩡히 일어났다가 낮은 수면 점수를 보는 순간 갑자기 피곤해짐",
    "zh": "清晨分数“反安慰剂效应”——刚起床觉得还好，扫见App超低分瞬间觉得四肢乏力",
    "ja": "朝スコアのノシーボ効果——起きた時は平気だったのに低い数値を見た瞬間ぐったり疲れる",
    "de": "Morgen-Score-Nocebo: eigentlich wach fühlen, bis ein niedriger App-Wert sofort Müdigkeit auslöst",
    "fr": "Effet nocebo du matin : se sentir bien jusqu’à ce qu’un faible score donne aussitôt un coup de barre",
    "es": "Efecto Nocebo Matinal — Sentirte bien hasta que un puntaje bajo te hace sentir agotado al instante",
    "pt": "Efeito Nocebo pela Manhã — Estar ótimo até uma nota baixa fazer você se sentir exausto na hora"
  },
  {
    "id": "rem_deep_obsession",
    "en": "Stage-Graph Worrying — Stressing over wrist-estimated \"Deep Sleep %\" or \"REM minutes\"",
    "ko": "REM·깊은잠 그래프 집착 — 손목 추정치인 깊은 수면 분 수에 과도하게 불안해함",
    "zh": "死盯腕表估算的“深睡分钟与REM占比”——盯着估算曲线焦虑整上午",
    "ja": "REM・深い睡眠グラフへの執着——手首推定値に過ぎない分数の増減に一喜一憂する",
    "de": "Grübeln über geschätzte Tiefschlaf-% oder REM-Minuten am Handgelenk",
    "fr": "Obsession des courbes estimées de sommeil profond ou paradoxal au poignet",
    "es": "Angustia por Gráficos — Estresarte por estimaciones de muñeca sobre \"% de sueño profundo o REM\"",
    "pt": "Angústia com Gráficos — Estressar com estimativas de pulso sobre \"% Sono Profundo ou REM\""
  },
  {
    "id": "bedtime_performance",
    "en": "Trying Harder to Score 90 — Lying tense in bed trying to \"optimize\" tonight’s readiness score",
    "ko": "90점 압박 — 내일 높은 점수를 받으려고 애쓰다 오히려 긴장해서 잠이 안 옴",
    "zh": "为冲击90分躺着较劲——上床后心里暗暗背考分压力，反而越想优化越睡不着",
    "ja": "「90点取るぞ」と力んで緊張——スコアを上げようとするほど交感神経が張って眠れない",
    "de": "Leistungsdruck im Bett für eine 90+ Optimierung macht das Einschlafen erst recht zäh",
    "fr": "Pression de performance au lit pour « scorer 90 » qui empêche justement de dormir",
    "es": "Esfuerzo por Sacar 90 — Acostarte tenso intentando \"optimizar\" la nota de mañana",
    "pt": "Forçar para Tirar 90 — Deitar tenso tentando \"otimizar\" a nota de amanhã"
  },
  {
    "id": "midnight_check_habit",
    "en": "Nighttime Watch Glances — Lighting up your wrist at 2 AM to see how much sleep you logged",
    "ko": "새벽 워치 확인 — 새벽 2시에 시계 화면을 켜서 지금까지 잔 시간을 확인함",
    "zh": "凌晨两三点抬腕亮屏看表——想看“到现在为止我已经睡了几小时”反而刺醒大脑",
    "ja": "深夜2時の画面チラ見——あと何時間寝ているか時計を光らせて脳を起こしてしまう",
    "de": "Nachts um 2 Uhr auf die leuchtende Uhr schauen, wie viel Schlaf schon geloggt wurde",
    "fr": "Allumer la montre à 2h du matin pour vérifier combien d’heures ont déjà été comptées",
    "es": "Miradas Nocturnas al Reloj — Iluminar la muñeca a las 2 AM para ver cuántas horas llevas",
    "pt": "Olhadas Noturnas no Pulso — Acender o relógio às 2h para contar quantas horas já dormiu"
  },
  {
    "id": "ignoring_actual_energy",
    "en": "Distrusting Your Own Body — Trusting an opaque algorithm over how clear you actually feel",
    "ko": "내 몸 감각 불신 — 실제 내 컨디션보다 불투명한 앱 점수를 더 믿어 버림",
    "zh": "用不透明算法推翻自己真实清醒体感——宁可相信算法打分也不信喝水见光后的状态",
    "ja": "自分の体感への不信——水と朝の光で冴えた実感覚よりアルゴリズムの点数を信じてしまう",
    "de": "Dem eigenen Körper misstrauen und einem Algorithmus mehr glauben als deiner wachen Energie",
    "fr": "Se méfier de son propre ressenti et croire un algorithme plutôt que sa clarté réelle",
    "es": "Desconfiar del Propio Cuerpo — Creer a un algoritmo opaco por encima de cómo te sientes",
    "pt": "Desconfiar do Próprio Corpo — Acreditar mais em um algoritmo opaco do que em como você se sente"
  }
];

  var TIERS = {
  "low": {
    "en": {
      "T": "Active Orthosomnia — Try a 7-Day \"No-Score Morning\" or Take the Watch Off at Night",
      "D": "Sleep researchers (Baron et al., 2017) coined \"orthosomnia\" for perfectionistic pursuit of ideal wearable sleep scores—wrist devices cannot measure brainwaves (EEG) accurately, and placebo/nocebo studies show a fake low score measurably worsens daytime alertness.",
      "S": "\"My watch guesses sleep from wrist motion; my actual morning clarity after sunlight and water is a far better measure of recovery.\"",
      "L": [
        "Try a 7-night experiment: charge your watch on your desk overnight (or turn off morning readiness push alerts).",
        "Check how your body actually feels 30 minutes after waking (water + daylight) BEFORE ever glancing at an app.",
        "If you keep tracking, look only at 14-day bedtime consistency trends—never single-night REM/Deep percentages."
      ]
    },
    "ko": {
      "T": "수면 점수 강박 높음 — 7일간 밤에 워치를 벗거나 아침 점수 확인을 쉬어 보세요",
      "D": "수면의학 연구진(Baron et al., 2017)은 완벽한 수면 점수에 집착해 오히려 불면이 심해지는 현상을 \"오르소솜니아(Orthosomnia)\"라 명명했습니다. 손목 기기는 뇌파를 직접 재지 못하며, 낮은 점수를 보는 것 자체가 낮 피로를 키우는 노시보 효과를 일으킵니다.",
      "S": "\"워치는 손목 움직임으로 수면을 추정할 뿐이다. 물 한 잔과 햇빛을 쬔 뒤 내 몸이 느끼는 개운함이 훨씬 정확한 지표다.\"",
      "L": [
        "7일만 밤에 워치를 책상 위에서 충전하거나 아침 수면 점수 푸시 알림을 꺼 두세요.",
        "기상 후 30분(물 한 잔 + 햇빛) 뒤에 내 몸의 실제 컨디션을 먼저 느껴 보세요.",
        "측정을 유지하더라도 하루치 REM/깊은잠 % 대신 2주 단위 취침 시각 일관성만 가볍게 참고하세요."
      ]
    },
    "zh": {
      "T": "明显完美睡眠强迫症(Orthosomnia)——尝试7晚不戴表或关闭早间评分推送",
      "D": "睡眠学界(Baron et al., 2017)专门命名了“Orthosomnia”(完美睡眠强迫症)：消费级手环无法精确测脑电波(EEG)，而安慰剂/反安慰剂对照实验已证实“虚假低分”真的会拉垮白天的清醒警觉度。",
      "S": "“手表只是靠手腕晃动猜睡眠阶段；喝完水见完阳光半小时后我真实的清醒体感，才是最诚实的恢复仪表盘。”",
      "L": [
        "试跑7晚无负担实验：睡前把手环放在客厅桌充电（或彻底关掉早间睡眠打分推送）",
        "每天起床先喝温水、见自然光30分钟，认真感受自己真实状态【之后】再去碰手机",
        "若实在保留佩戴，只看14天“入睡作息规律度”大趋势，彻底不看单晚深睡/REM百分比"
      ]
    },
    "ja": {
      "T": "オルソソムニア進行中——7日間の「スコアを見ない朝」または就寝時の外し実験を",
      "D": "睡眠研究者(Baronら, 2017)はウェアラブルの理想スコアを追い求めて不眠になる現象を「オルソソムニア」と名付けました。手首の測定は脳波(EEG)ではなく推定であり、偽の低スコアを見せただけで日中の集中力が下がることが実験で確認されています。",
      "S": "「時計は手首の動きから推測しているだけ。水と朝日を浴びた後の実際の体の軽さこそが最も正確な回復の物差し。」",
      "L": [
        "7晩だけ時計を寝室外の机で充電してみる（または朝のスコア通知をオフにする）",
        "朝起きてアプリを開く【前に】、水を飲み朝の光を浴びて30分後の実感覚をまず確かめる",
        "計測を続ける場合も単日の深い睡眠％ではなく「14日間の就寝リズム安定性」だけを見る"
      ]
    },
    "de": {
      "T": "Aktive Orthosomnie — 7-Tage-„Kein-Score-am-Morgen“-Test oder Uhr nachts ablegen",
      "D": "Schlafforscher (Baron et al., 2017) nannten die Fixierung auf perfekte Tracker-Werte „Orthosomnie“. Handgelenks-Sensoren messen kein EEG — und Nocebo-Studien zeigen, dass ein künstlich niedriger Score tagsüber messbar müder macht.",
      "S": "„Meine Uhr rät aus Handgelenksbewegungen; mein waches Gefühl 30 Minuten nach Wasser und Tageslicht ist der deutlich ehrlichere Maßstab.“",
      "L": [
        "7 Nächte testen: Uhr über Nacht auf dem Schreibtisch laden (oder Morgen-Score-Push abschalten)",
        "30 Min. nach dem Aufstehen mit Wasser & Licht erst deinen echten Zustand spüren, BEVOR du eine App öffnest",
        "Wenn du trackst, nur noch auf 14-Tage-Bettzeit-Konstanz achten statt auf einzelne REM/Tief-Werte"
      ]
    },
    "fr": {
      "T": "Orthosomnie active — Tentez 7 matins sans score ou posez la montre la nuit",
      "D": "Les chercheurs (Baron et al., 2017) ont nommé « orthosomnie » la quête anxieuse d’un score parfait : une montre ne mesure pas l’EEG et un faux score bas dégrade réellement la vigilance diurne par effet nocebo.",
      "S": "« Ma montre devine à partir du poignet ; ma vraie clarté 30 minutes après eau et lumière du jour mesure bien mieux ma récupération. »",
      "L": [
        "Tester 7 nuits avec la montre en charge sur le bureau (ou couper l’alerte score du matin)",
        "Observer votre état réel 30 min après réveil (eau + jour) AVANT tout regard vers une application",
        "Si vous gardez le suivi, ne regarder que la régularité sur 14 jours, jamais les % d’une seule nuit"
      ]
    },
    "es": {
      "T": "Ortosomnia Activa — Prueba 7 Mañanas Sin Puntaje o Deja el Reloj Cargando Fuera",
      "D": "Investigadores del sueño (Baron et al., 2017) llamaron \"ortosomnia\" a perseguir la nota perfecta en wearables: los sensores de muñeca no miden ondas cerebrales reales (EEG), y estudios nocebo prueban que un puntaje bajo falso empeora el cansancio diurno.",
      "S": "\"Mi reloj estima el sueño por movimiento de muñeca; mi claridad real tras tomar agua y luz matinal mide mucho mejor mi descanso.\"",
      "L": [
        "Haz un experimento de 7 noches: carga el reloj en tu escritorio (o apaga alertas matinales de puntuación).",
        "Evalúa cómo se siente tu cuerpo 30 min después de despertar (agua + luz natural) ANTES de abrir la app.",
        "Si sigues midiendo, mira solo constancia semanal de hora de acostarte y nunca porcentajes diarios de REM/Profundo."
      ]
    },
    "pt": {
      "T": "Ortossonia Ativa — Teste 7 Manhãs Sem Nota ou Carregue o Relógio Fora do Quarto",
      "D": "Pesquisadores do sono (Baron et al., 2017) chamaram de \"ortossonia\" a busca perfeccionista por notas em relógios: sensores de pulso não medem ondas cerebrais (EEG), e estudos nocebo provam que nota baixa falsa piora o cansaço diurno.",
      "S": "\"Meu relógio chuta o sono pelo movimento do pulso; minha clareza real após água e luz da manhã mede muito melhor minha recuperação.\"",
      "L": [
        "Faça um teste de 7 noites: carregue o relógio na mesa à noite (ou desligue alertas matinais de nota).",
        "Observe como seu corpo realmente se sente 30 min após acordar (água + luz) ANTES de abrir qualquer app.",
        "Se continuar medindo, olhe só regularidade de horário em 14 dias — nunca percentuais isolados de REM/Profundo."
      ]
    }
  },
  "mid": {
    "en": {
      "T": "Mild Score Sensitivity — Mute Morning Score Alerts & Look Weekly Instead of Daily",
      "D": "Checking weekly trends removes daily nocebo dips while keeping useful bedtime awareness.",
      "S": "\"My body decides how rested I feel—not a morning badge.\"",
      "L": [
        "Disable \"Sleep Score Ready\" morning push notifications.",
        "Put watch in Theater/Sleep Mode so screen stays dark at night.",
        "Focus on enjoyable wind-down rather than hitting a numeric target."
      ]
    },
    "ko": {
      "T": "가벼운 점수 민감성 — 매일 아침 확인 대신 주 1회 추세만 가볍게 보세요",
      "D": "매일 점수 대신 주간 리듬만 봐도 아침 기분이 훨씬 가벼워집니다.",
      "S": "\"오늘의 컨디션은 앱 점수가 아니라 내 몸이 결정한다.\"",
      "L": [
        "아침 \"수면 점수 도착\" 푸시 알림을 끄세요.",
        "밤중 화면이 켜지지 않도록 수면/극장 모드를 켜 두세요.",
        "숫자 목표 대신 편안한 취침 의식 자체에 집중하세요."
      ]
    },
    "zh": {
      "T": "轻度分数敏感——关闭早安成绩单提醒，改每周看一次而非每天盯盘",
      "D": "按周复盘大趋势就能立刻消灭每日波动引起的心理暗示落差，同时留住作息规律参考。",
      "S": "“我的身体比晨间手机弹窗更懂我昨晚睡得香不香。”",
      "L": [
        "关闭“睡眠评分已生成”早间推送红点",
        "夜间开启手表影院/睡眠勿扰黑屏模式防半夜亮腕惊醒",
        "睡前专注舒服惬意的放松仪式，而不是冲刺数字KPI"
      ]
    },
    "ja": {
      "T": "軽度のスコア敏感——朝の通知を消し、毎日ではなく週1回だけ確認へ",
      "D": "週単位の傾向だけを見ることで、1日の上下によるノシーボ落ち込みをきれいに防げます。",
      "S": "「どれだけ休めたかを決めるのは朝のバッジではなく自分の身体。」",
      "L": [
        "「睡眠スコアが出ました」の朝プッシュ通知をオフにする",
        "夜はウォッチをシアター／おやすみモードにして画面が光らないようにする",
        "数値目標ではなく心地よい入眠前のリラックスに意識を向ける"
      ]
    },
    "de": {
      "T": "Leichte Score-Sensibilität — Morgen-Push stumm & nur wöchentlich prüfen",
      "D": "Wochentrends anzusehen verhindert tägliche Nocebo-Dämpfer und erhält nützliche Bettzeit-Infos.",
      "S": "„Mein Körper entscheidet, wie erholt ich bin — kein Morgen-Badge.“",
      "L": [
        "„Schlafscore bereit“-Morgenbenachrichtigungen abschalten",
        "Uhr nachts in den Theater-/Schlafmodus schalten, damit nichts leuchtet",
        "Fokus auf angenehmes Runterfahren statt auf Zahlenziele legen"
      ]
    },
    "fr": {
      "T": "Sensibilité légère aux chiffres — Coupez les alertes matin & consultez 1 fois/semaine",
      "D": "Suivre la tendance hebdomadaire efface les coups au moral quotidiens.",
      "S": "« C’est mon corps qui sait s’il est reposé, pas une notification matinale. »",
      "L": [
        "Désactiver les notifications matin « Score de sommeil prêt »",
        "Mettre la montre en mode Cinéma/Sommeil la nuit pour éviter tout écran lumineux",
        "Privilégier une détente plaisante le soir plutôt qu’une note chiffrée"
      ]
    },
    "es": {
      "T": "Sensibilidad Leve al Puntaje — Silencia Alertas Matinales y Revisa Solo Semanal",
      "D": "Mirar tendencias semanales quita bajones diarios por nocebo manteniendo orden de horarios.",
      "S": "\"Mi cuerpo decide cuán descansado está, no una medalla en pantalla.\"",
      "L": [
        "Desactiva notificaciones matinales de \"Puntaje de sueño listo\".",
        "Pon el reloj en Modo Teatro/Sueño para que no brille de noche.",
        "Enfócate en disfrutar un buen cierre vespertino en lugar de buscar una nota."
      ]
    },
    "pt": {
      "T": "Sensibilidade Leve à Nota — Silencie Alertas Matinais e Olhe Só por Semana",
      "D": "Acompanhar tendências semanais corta quedas diárias por efeito nocebo mantendo boa noção de horário.",
      "S": "\"Meu corpo decide o quanto descansou — não um selo matinal na tela.\"",
      "L": [
        "Desative notificações de \"Nota de sono pronta\" pela manhã.",
        "Coloque o relógio em Modo Teatro/Sono para a tela ficar apagada de madrugada.",
        "Foque em desacelerar bem antes de deitar em vez de buscar número alto."
      ]
    }
  },
  "high": {
    "en": {
      "T": "Healthy Body-First Sleep Trust — Zero Data Pressure",
      "D": "You treat wearable metrics as loose curiosity rather than a daily grade.",
      "S": "\"Sleep is a gentle biological rhythm, never a graded exam.\"",
      "L": [
        "Keep mornings grounded in light and hydration.",
        "Take periodic tracker-free weekends.",
        "Trust steady habits over nightly graphs."
      ]
    },
    "ko": {
      "T": "건강한 체감 중심 수면 신뢰 — 숫자 압박 제로",
      "D": "수면 데이터를 성적표가 아닌 가벼운 참고치로 건강하게 다루고 있습니다.",
      "S": "\"수면은 채점받는 시험이 아니라 자연스러운 생체 리듬이다.\"",
      "L": [
        "아침은 햇빛과 물 한 잔으로 가볍게 시작하세요.",
        "가끔 주말엔 워치 없이 자유롭게 쉬어 보세요.",
        "하루치 그래프보다 꾸준한 생활 리듬을 믿으세요."
      ]
    },
    "zh": {
      "T": "健康的体感优先信任度——零数据压力好心态",
      "D": "你非常成熟地把可穿戴数据当成茶余饭后参考，绝不会拿它给自己的每天表现判死刑。",
      "S": "“睡眠是温柔的生理韵律，绝不是每晚必须及格的应试考场。”",
      "L": [
        "继续把清晨交给自然光、喝水和身体清醒感受",
        "每隔几周顺手来一个完全不带任何穿戴设备的放松周末",
        "永远把相信长期规律作息摆在任何夜间曲线图之前"
      ]
    },
    "ja": {
      "T": "健やかな体感ベースの睡眠信頼——データストレスゼロ",
      "D": "トラッカーの数字を毎日の成績表ではなく、気楽な参考程度に扱えている理想的な状態です。",
      "S": "「睡眠はやさしい生体リズムであって、毎晩受ける採点テストではない。」",
      "L": [
        "朝は引き続き自然光と水分補給を基本にする",
        "ときどき時計を外して眠る「トラッカーお休み週末」を楽しむ",
        "夜のグラフよりも安定した生活習慣を信じる姿勢を保つ"
      ]
    },
    "de": {
      "T": "Gesundes Körpervertrauen — null Zahlendruck beim Schlafen",
      "D": "Du nutzt Tracker-Werte höchstens als lockere Neugier statt als tägliches Urteil.",
      "S": "„Schlaf ist ein sanfter biologischer Rhythmus, niemals eine benotete Prüfung.“",
      "L": [
        "Morgens weiter mit Licht und Wasser geerdet starten",
        "Hin und wieder ein komplett trackerfreies Wochenende einlegen",
        "Konstanten Gewohnheiten mehr trauen als nächtlichen Kurven"
      ]
    },
    "fr": {
      "T": "Saine confiance corporelle — zéro pression du score",
      "D": "Vous considérez ces mesures comme une simple curiosité sans les transformer en bulletin de notes.",
      "S": "« Le sommeil est un rythme biologique doux, jamais un examen noté. »",
      "L": [
        "Continuer vos matins ancrés dans la lumière et l’hydratation",
        "Prendre de temps en temps un week-end sans capteur",
        "Garder plus confiance dans vos habitudes stables que dans les courbes"
      ]
    },
    "es": {
      "T": "Confianza Corporal Sana — Cero Presión por Datos",
      "D": "Tratas los números del reloj como curiosidad ligera y no como examen diario.",
      "S": "\"El sueño es un ritmo biológico amable, nunca una calificación.\"",
      "L": [
        "Sigue anclando las mañanas en luz natural e hidratación.",
        "Tómate fines de semana sin reloj periódicamente.",
        "Confía en hábitos estables por encima de gráficos nocturnos."
      ]
    },
    "pt": {
      "T": "Confiança Saudável no Corpo — Zero Pressão de Dados",
      "D": "Você trata números do relógio como curiosidade leve e não como prova diária.",
      "S": "\"O sono é um ritmo biológico gentil, nunca uma avaliação com nota.\"",
      "L": [
        "Mantenha manhãs ancoradas em luz natural e hidratação.",
        "Tire fins de semana sem relógio periodicamente.",
        "Confie em hábitos constantes acima de gráficos noturnos."
      ]
    }
  }
};

  var STORAGE_KEY = "dopabrain_orthosomnia_v1";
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
      window.gtag('event', "orthosomnia_reset_complete", {
        tool_slug: "sleep-tracker-orthosomnia-calm-reset",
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
      var shareUrl = "https://dopabrain.com/portal/tools/sleep-tracker-orthosomnia-calm-reset.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
      }
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute();
      var tObj = pickTier(res.tier);
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "sleep-tracker-orthosomnia-calm-reset",
        filename: "dopabrain-sleep-tracker-orthosomnia-calm-reset-card.png",
        badge: t('kicker'),
        headline: tObj.T,
        subtitle: t('meterLabel') + ': ' + res.pct + '%',
        metrics: [
          { label: t('cardIdxLabel') || 'Index', value: res.pct + '%' },
          { label: t('cardModeLabel') || 'Mode', value: res.band.toUpperCase() }
        ],
        quote: tObj.S,
        accent: "#6366f1",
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
