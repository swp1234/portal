/* 45-Minute Evening Wind-Down & Melatonin Buffer
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "45-Minute Evening Wind-Down & Melatonin Buffer | DopaBrain",
    "metaDesc": "Going straight from bright laptop screens or intense chats into bed—and wondering why your brain stays wired for 90 minutes? Build a gentle 45-minute 3-stage landing buffer locally.",
    "kicker": "SLEEP HYGIENE • 45-MINUTE EVENING WIND-DOWN BUFFER",
    "heroTitle": "45-Minute Evening Wind-Down & Melatonin Buffer",
    "heroLead": "Going straight from bright laptop screens or intense chats into bed—and wondering why your brain stays wired for 90 minutes? Build a gentle 45-minute 3-stage landing buffer locally.",
    "chip1": "5 Bedtime Brakes",
    "chip2": "45-Min 3-Stage Plan",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • CHECK YOUR PRE-BED AROUSAL HABITS (1 = CALM, 5 = WIRED)",
    "step1Title": "What keeps your brain running in fifth gear right up to lights-out?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: My target lights-out time & favorite low-screen wind-down cue (100% local):",
    "ctaBtn": "Build My 45-Minute Wind-Down Buffer",
    "resultBadge": "STEP 2 • YOUR 45-MINUTE SLEEP LANDING RUNWAY",
    "noteTitle": "My Target Wind-Down Cue",
    "meterLabel": "Sleep-Onset Readiness",
    "scriptTitle": "Evening Brake Mantra",
    "stepsTitle": "The 15-15-15 Evening Downshift Sequence",
    "stickyTitle": "Pair your final 15 minutes with calm rain or brown noise?",
    "stickySub": "Open the free Sleep Soundscape Player",
    "stickyBtn": "Play Sleep Sound →",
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
    "title": "취침 45분 전 3단계 저녁 다운시프트 & 멜라토닌 버퍼 설계기 | DopaBrain",
    "metaDesc": "밝은 모니터·카톡에서 침대로 직행했다가 90분씩 잠 못 들고 뒤척이나요? 15분 정리·15분 조명/체온 다운·15분 아날로그 휴식의 45분 착륙 버퍼를 설계하세요.",
    "kicker": "수면 위생 · 취침 45분 전 3단계 저녁 다운시프트 버퍼",
    "heroTitle": "취침 45분 전 3단계 저녁 다운시프트 & 멜라토닌 버퍼 설계기",
    "heroLead": "밝은 모니터·카톡에서 침대로 직행했다가 90분씩 잠 못 들고 뒤척이나요? 15분 정리·15분 조명/체온 다운·15분 아날로그 휴식의 45분 착륙 버퍼를 설계하세요.",
    "chip1": "5가지 수면 브레이크",
    "chip2": "45분 3단계 착륙",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 취침 1시간 전 각성 습관 점검 (1 = 차분, 5 = 각성 심함)",
    "step1Title": "불 끄기 직전까지 뇌를 5단 기어로 돌게 만드는 습관은?",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
    "inputLabel": "선택: 목표 소등 시각과 좋아하는 아날로그 휴식 1가지 (100% 로컬):",
    "ctaBtn": "내 45분 저녁 착륙 버퍼 플랜 보기",
    "resultBadge": "2단계 • 45분 수면 착륙 활주로 프로토콜",
    "noteTitle": "내 저녁 다운시프트 시작 앵커",
    "meterLabel": "입면 준비도",
    "scriptTitle": "저녁 각성 스위치를 내리는 한 줄 앵커",
    "stepsTitle": "뇌를 5단에서 1단으로 내리는 15-15-15 순서",
    "stickyTitle": "마지막 15분 착륙 구간에 잔잔한 빗소리·브라운 노이즈를 더해 볼까요?",
    "stickySub": "무료 수면 화이트·브라운 노이즈 열기",
    "stickyBtn": "수면 사운드 →",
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
    "title": "睡前45分钟三段降速缓冲跑道与褪黑素护航 | DopaBrain",
    "heroTitle": "睡前45分钟降速与褪黑素入睡缓冲跑道",
    "heroLead": "合上亮屏电脑或刷完群聊直接上床，大脑却像没踩刹车一样狂转90分钟？在本地排查5大睡前亢奋刹车失灵点，启动三段15分钟柔和降落跑道。",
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
    "metaDesc": "刚关掉刺眼电脑或激烈聊天就一头倒进被窝，却翻来覆去90分钟大脑还在高速空转？在本地搭起轻柔的45分钟「15-15-15」睡眠降落跑道。",
    "kicker": "睡眠卫生 • 45分钟睡前降速与褪黑素缓冲",
    "chip1": "5大入睡刹车点",
    "chip2": "45分钟三段跑道",
    "step1Badge": "第 1 步 • 检视临睡前的觉醒习惯（1 = 平缓，5 = 高速空转）",
    "step1Title": "是什么让大脑直到熄灯前一秒都还停在五档高速上？",
    "step1Sub": "全部评估与个人关机暗示仅存在当前浏览器本地，绝无泄露。",
    "inputLabel": "选填：我的目标熄灯时间 + 最喜欢的无屏幕放松助眠小信号（100%本地）：",
    "ctaBtn": "搭好我的45分钟睡前降落跑道",
    "resultBadge": "第 2 步 • 你的45分钟睡眠平滑降落跑道",
    "noteTitle": "我的睡前固定收尾暗号",
    "meterLabel": "入睡准备就绪度",
    "scriptTitle": "晚间大脑“换挡降速”口诀",
    "stepsTitle": "15-15-15 晚间平滑换挡三部曲",
    "stickyTitle": "在最后15分钟搭配舒缓雨声或褐噪音一起收尾吗？",
    "stickySub": "打开免费睡眠声景播放器",
    "stickyBtn": "播放助眠声 →"
  },
  "ja": {
    "title": "就寝45分前「15-15-15」クールダウン＆メラトニン保護タイマー | DopaBrain",
    "heroTitle": "就寝前45分の段階クールダウン＆睡眠滑走路",
    "heroLead": "直前まで強い光や刺激を見て布団に飛び込み、脳がブレーキをかけられず90分眠れない？5つの覚醒習慣をローカル整理し「15-15-15」着陸プロトコルを用意。",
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
    "metaDesc": "明るいPC画面や濃いチャットの直後に布団へ入り、90分も頭が冴えたまま眠れずにいませんか？5つの入眠ブレーキをローカル点検し3段階45分の着陸滑走路を作成。",
    "kicker": "睡眠衛生 • 45分間ナイト・ワインドダウン設計",
    "chip1": "5つの覚醒ブレーキ",
    "chip2": "45分3段階滑走路",
    "step1Badge": "STEP 1 • 寝る直前の覚醒習慣をチェック（1 = 穏やか、5 = フル回転中）",
    "step1Title": "消灯の瞬間まで脳をトップギアのまま回し続けている原因は何ですか？",
    "step1Sub": "回答や設定メモはお使いのブラウザ内のみで処理されます。",
    "inputLabel": "任意：目標の消灯時刻＆お気に入りの低画面リラックス合図（100%ローカル）：",
    "ctaBtn": "45分間の着陸滑走路を作る",
    "resultBadge": "STEP 2 • 45分で眠りへ着地するナイト・ランウェイ",
    "noteTitle": "毎晩繰り返す入眠スイッチ",
    "meterLabel": "スムーズ入眠準備スコア",
    "scriptTitle": "夜のブレーキ・マントラ",
    "stepsTitle": "15-15-15 イブニング・ダウンシフト3ステップ",
    "stickyTitle": "最後の15分に穏やかな雨音やブラウンノイズを合わせますか？",
    "stickySub": "無料の睡眠サウンドスケープを開く",
    "stickyBtn": "睡眠音を聴く →"
  },
  "es": {
    "title": "Buffer Nocturno de 45 Minutos y Transición a la Melatonina | DopaBrain",
    "metaDesc": "¿Pasas directo de pantallas brillantes o charlas intensas a la cama y sigues alerta 90 minutos? Crea en local una rampa nocturna suave de 45 minutos en 3 etapas.",
    "kicker": "HIGIENE DEL SUEÑO • BUFFER NOCTURNO DE 45 MINUTOS",
    "heroTitle": "Buffer Nocturno de 45 Minutos para Melatonina y Sueño",
    "heroLead": "¿Saltas directo del brillo del portátil a la almohada y tu mente tarda 90 minutos en bajar? Diseña en local una rampa suave 15-15-15 antes de dormir.",
    "chip1": "5 Frenos Nocturnos",
    "chip2": "Plan 15-15-15",
    "chip3": "100% Privado (Local)",
    "step1Badge": "PASO 1 • REVISA TUS HÁBITOS PRE-SUEÑO (1 = SERENO, 5 = ACELERADO)",
    "step1Title": "¿Qué mantiene tu cerebro en quinta marcha justo hasta apagar la luz?",
    "step1Sub": "Todas tus respuestas permanecen 100% privadas en tu navegador local; ningún dato personal sale del dispositivo.",
    "inputLabel": "Opcional: Mi hora objetivo de apagar luces y ritual sin pantalla favorito (100% local):",
    "ctaBtn": "Crear Mi Buffer Nocturno de 45 Min",
    "resultBadge": "PASO 2 • TU PISTA DE ATERRIZAJE AL SUEÑO DE 45 MIN",
    "noteTitle": "Mi Señal Objetivo de Desconexión",
    "meterLabel": "Preparación para Dormir",
    "scriptTitle": "Mantra de Freno Vespertino",
    "stepsTitle": "La Secuencia de Descenso Nocturno 15-15-15",
    "stickyTitle": "¿Acompañas tus últimos 15 minutos con lluvia o ruido marrón?",
    "stickySub": "Abre gratis el Reproductor de Sonidos Nocturnos",
    "stickyBtn": "Poner Sonido →",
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
    "title": "Buffer Noturno de 45 Minutos para Desacelerar e Dormir | DopaBrain",
    "metaDesc": "Indo direto da tela brilhante ou discussões intensas para a cama e rolando 90 minutos acordado? Crie no navegador uma rampa suave de 45 minutos em 3 etapas.",
    "kicker": "HIGIENE DO SONO • BUFFER NOTURNO DE 45 MINUTOS",
    "heroTitle": "Buffer Noturno de 45 Minutos para Melatonina e Sono",
    "heroLead": "Vai direto do brilho do notebook para o travesseiro e seu cérebro continua ligado 90 minutos? Monte localmente uma descida gradual 15-15-15 antes de deitar.",
    "chip1": "5 Freios Noturnos",
    "chip2": "Plano 15-15-15",
    "chip3": "100% Privado (Local)",
    "step1Badge": "PASSO 1 • VERIFIQUE HÁBITOS PRÉ-SONO (1 = CALMO, 5 = LIGADO NO 220V)",
    "step1Title": "O que mantém seu cérebro em quinta marcha até apagar a luz?",
    "step1Sub": "Todas as suas respostas ficam 100% privadas no navegador local; nenhum dado pessoal sai do dispositivo.",
    "inputLabel": "Opcional: Meu horário-alvo de apagar as luzes e ritual sem tela favorito (100% local):",
    "ctaBtn": "Montar Meu Buffer Noturno de 45 Min",
    "resultBadge": "PASSO 2 • SUA PISTA DE POUSO DE 45 MIN PARA O SONO",
    "noteTitle": "Meu Ritual Alvo de Desaceleração",
    "meterLabel": "Prontidão para Adormecer",
    "scriptTitle": "Mantra de Freio Noturno",
    "stepsTitle": "A Sequência de Desaceleração 15-15-15",
    "stickyTitle": "Quer combinar os últimos 15 minutos com chuva calma ou ruído marrom?",
    "stickySub": "Abra grátis o Player de Paisagens Sonoras",
    "stickyBtn": "Tocar Som Noturno →",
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
    "title": "45-Minuten-Abend-Runway & Melatonin-Puffer | DopaBrain",
    "heroTitle": "45-Min-Abend-Ausklang & Melatonin-Schutzpuffer",
    "heroLead": "Vom grellen Display direkt unter die Decke und das Gehirn rast 90 Minuten weiter? Prüfe 5 Wachhalter lokal für deine 3-teilige 45-Min-Landebahn.",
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
    "metaDesc": "Vom hellen Laptop oder wilden Chats direkt ins Bett – und 90 Min lang wach? Prüfe 5 Schlaf-Bremsen lokal und bau dir eine sanfte 15-15-15-Abend-Landebahn.",
    "kicker": "SCHLAFHYGIENE • 45-MIN-ABEND-RUNWAY",
    "chip1": "5 Schlaf-Bremsen",
    "chip2": "45-Min-3-Stufen",
    "step1Badge": "SCHRITT 1 • ABEND-ERREGBARKEIT PRÜFEN (1 = RUHIG, 5 = HOCHTOURIG)",
    "step1Title": "Was hält dein Gehirn bis zur Sekunde des Lichtausmachens im 5. Gang?",
    "step1Sub": "Alle Angaben bleiben zu 100 % privat und lokal in deinem Browser.",
    "inputLabel": "Optional: Meine Ziel-Schlafenszeit & liebstes bildschirmfreies Abend-Signal (100 % lokal):",
    "ctaBtn": "Meinen 45-Min-Abend-Runway bauen",
    "resultBadge": "SCHRITT 2 • DEINE 45-MINUTEN-LANDEBAHN IN DEN SCHLAF",
    "noteTitle": "Mein festes Ausklangs-Signal",
    "meterLabel": "Einschlaf-Bereitschaft",
    "scriptTitle": "Abendliches Runterschalt-Mantra",
    "stepsTitle": "Die 15-15-15-Sequenz zum Runterschalten am Abend",
    "stickyTitle": "Die letzten 15 Minuten mit ruhigem Regen oder Braunrauschen begleiten?",
    "stickySub": "Kostenlosen Schlaf-Sound-Player öffnen",
    "stickyBtn": "Schlafsound →"
  },
  "fr": {
    "title": "Sas du Soir de 45 Minutes & Protection Mélatonine | DopaBrain",
    "heroTitle": "Sas du Soir en 45 Minutes & Piste d’Atterrissage Sommeil",
    "heroLead": "Sauter de l’écran au lit puis cogiter 90 minutes ? Auditez 5 stimulants du soir en local et lancez une séquence douce en trois temps de 15 minutes.",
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
    "metaDesc": "Passer d’un écran vif ou d’échanges intenses au lit — et rester 90 min les yeux grands ouverts ? Auditez 5 freins au sommeil en local avec la piste 15-15-15.",
    "kicker": "HYGIÈNE DU SOMMEIL • SAS DE DÉCOMPRESSION 45 MIN",
    "chip1": "5 freins au coucher",
    "chip2": "Plan 3×15 min",
    "step1Badge": "ÉTAPE 1 • MESURER L’ÉVEIL DE FIN DE SOIRÉE (1 = CALME, 5 = SURVOLTÉ)",
    "step1Title": "Qu’est-ce qui garde votre cerveau en cinquième vitesse jusqu’à l’extinction ?",
    "step1Sub": "Vos réponses restent 100 % locales dans votre navigateur.",
    "inputLabel": "Optionnel : Mon heure d’extinction visée & rituel doux sans écran (100 % local) :",
    "ctaBtn": "Créer ma piste d’atterrissage 45 min",
    "resultBadge": "ÉTAPE 2 • VOTRE SÉQUENCE DOUCE VERS LE SOMMEIL",
    "noteTitle": "Mon signal habituel du soir",
    "meterLabel": "Préparation à l’endormissement",
    "scriptTitle": "Mantra du ralentissement du soir",
    "stepsTitle": "La séquence de descente 15-15-15 en soirée",
    "stickyTitle": "Accompagner vos 15 dernières minutes d’une pluie douce ou bruit brun ?",
    "stickySub": "Ouvrir le lecteur gratuit Paysages Sonores",
    "stickyBtn": "Lancer l’audio →"
  },
  "ru": {
    "title": "45-минутный вечерний буфер перед сном | DopaBrain",
    "heroTitle": "45-минутный вечерний буфер перед сном",
    "heroLead": "Мягкий переход от экранов ко сну по схеме 15-15-15: свет, тепло и аналоговый отдых.",
    "back": "← Wellness Lab"
  },
  "hi": {
    "title": "45-मिनट शाम वाइंड-डाउन स्लीप बफर | DopaBrain",
    "heroTitle": "45-मिनट शाम वाइंड-डाउन स्लीप बफर",
    "heroLead": "15-15-15 धीमी रोशनी, गुनगुने स्नान और शांत विश्राम से गहरी नींद की तैयारी करें।",
    "back": "← Wellness Lab"
  },
  "id": {
    "title": "Buffer Santai Malam 45 Menit Sebelum Tidur | DopaBrain",
    "heroTitle": "Buffer Santai Malam 45 Menit Sebelum Tidur",
    "heroLead": "Transisi mulus dari layar ke tidur nyenyak dengan urutan 15-15-15 cahaya redup & analog.",
    "back": "← Wellness Lab"
  },
  "tr": {
    "title": "45 Dakikalık Akşam Sakinleşme Tamponu | DopaBrain",
    "heroTitle": "45 Dakikalık Akşam Sakinleşme Tamponu",
    "heroLead": "15-15-15 loş ışık, ılık duş ve ekransız geçiş planıyla uykuya yumuşak inin.",
    "back": "← Wellness Lab"
  }
};

  var AXES = [
  {
    "id": "overhead_bright_light",
    "en": "Overhead White LEDs — Keeping bright ceiling lights on until the exact second I get into bed",
    "ko": "밝은 천장 조명 — 침대 눕기 1분 전까지 대낮 같은 형광등·LED를 켜 둠",
    "zh": "头顶冷白强LED照到躺下——一直开着明亮吸顶灯直到钻进被窝前一秒",
    "ja": "明るい白色天井灯のまま — 布団に入る直前まで煌々と白い照明をつけている",
    "de": "Grelle Decken-LEDs — Helles Licht bis exakt zur Sekunde des Hinlegens",
    "fr": "Plafonniers blancs allumés — Lumière crue gardée jusqu’à la seconde du coucher",
    "es": "Luces LED Blancas de Techo — Mantener luz intensa hasta el segundo de acostarte",
    "pt": "LEDs Brancos do Teto — Ficar sob luz forte até o segundo exato de deitar"
  },
  {
    "id": "late_work_chat",
    "en": "Late Work/News Input — Reading emails, debates, or intense news inside the final 60 minutes",
    "ko": "심야 업무·뉴스 자극 — 자기 전 1시간 안에 업무 메일이나 자극적 뉴스를 봄",
    "zh": "睡前60分钟刷工作/刺激新闻——临睡还在看邮件、争论或高情绪资讯",
    "ja": "寝る60分前の仕事・刺激情報 — メールや議論・重いニュースを直前まで読んでいる",
    "de": "Späte Arbeits-/News-Flut — Mails, Debatten oder News in den letzten 60 Min",
    "fr": "Travail ou actu tardifs — Lire mails, débats ou infos tendues dans la dernière heure",
    "es": "Trabajo o Noticias Tarde — Leer correos, debates o noticias intensas en los últimos 60 minutos",
    "pt": "Trabalho ou Notícias Tarde — Ler e-mails, debates ou manchetes tensas nos últimos 60 minutos"
  },
  {
    "id": "zero_runway",
    "en": "Zero Landing Buffer — Expecting my brain to switch from 100 mph to asleep in 3 minutes",
    "ko": "착륙 활주로 없음 — 100km로 달리다 불 끄면 3분 만에 잠들길 기대함",
    "zh": "零着陆缓冲跑道——指望大脑在3分钟内从时速120直接熄火入睡",
    "ja": "着陸滑走路ゼロ — 時速100kmの頭が3分でそのまま眠りに落ちると思ってしまう",
    "de": "Keine Landebahn — Vom Vollgas in 3 Min auf Schlaf umschalten wollen",
    "fr": "Aucune piste d’atterrissage — Exiger du cerveau qu’il passe de 130 km/h au sommeil en 3 min",
    "es": "Cero Pista de Aterrizaje — Esperar que el cerebro pase de 100 km/h a dormir en 3 minutos",
    "pt": "Zero Pista de Pouso — Esperar o cérebro ir de 100 km/h para dormindo em 3 minutos"
  },
  {
    "id": "warm_stuffy_room",
    "en": "Warm Bedroom / Late Heavy Meal — Skipping the core body temperature drop that signals sleep",
    "ko": "체온 하강 방해 — 더운 실내나 늦은 야식으로 심부 체온 하강을 막음",
    "zh": "卧室偏闷热或夜宵太晚——缺了帮助触发睡意的核心体温微降",
    "ja": "暑い寝室・遅い重めの食事 — 入眠スイッチである深部体温の低下を妨げている",
    "de": "Warmes Zimmer / spätes Essen — Fehlender Abfall der Körperkerntemperatur",
    "fr": "Chambre trop chaude / repas tardif — Bloquer la baisse de température propice au sommeil",
    "es": "Cuarto Cálido o Cena Pesada — Saltar el descenso térmico natural que inicia el sueño",
    "pt": "Quarto Quente ou Jantar Pesado — Pular a queda de temperatura central que sinaliza sono"
  },
  {
    "id": "inconsistent_cue",
    "en": "No Repeating Cue — Doing something totally different every night so the brain lacks a sleep trigger",
    "ko": "고정 수면 신호 부재 — 매일 취침 패턴이 제각각이라 뇌가 잠들 타이밍을 모름",
    "zh": "没有重复入睡暗号——每晚做法完全随机，大脑学不会“该睡了”的条件反射",
    "ja": "決まった合図がない — 毎晩やることがバラバラで脳が睡眠モードを覚えられない",
    "de": "Kein festes Ritual — Jeden Abend etwas anderes ohne wiederholtes Schlaf-Signal",
    "fr": "Pas de repère récurrent — Des rituels changeants qui n’apprennent rien au cerveau",
    "es": "Sin Señal Repetida — Hacer algo distinto cada noche sin entrenar un reflejo de sueño",
    "pt": "Sem Sinal Repetido — Fazer algo diferente toda noite sem treinar gatilho de sono"
  }
];

  var TIERS = {
  "low": {
    "en": {
      "T": "Wired at Bedtime — Run the 15-15-15 Runway (Dim + Shower + Analog 15 Min)",
      "D": "Sleep neuroscience (Walker; Haghayegh et al.) shows dimming overhead light 45–60 minutes before bed plus a warm shower (which triggers a post-shower core temperature drop) cuts sleep-onset latency significantly.",
      "S": "\"Brains don’t have an off switch—they have a 45-minute dimmer switch.\"",
      "L": [
        "Min 0–15 (Close Day): Set tomorrow’s clothes/list, plug phone outside reach, switch off ceiling LEDs.",
        "Min 15–30 (Body Drop): Warm shower or warm washcloth + cool bedroom (~18–20°C / 65–68°F).",
        "Min 30–45 (Analog Glide): Low-stakes paper book, light stretching, or calm rain audio until eyelids feel heavy."
      ]
    },
    "ko": {
      "T": "취침 직전 과각성 — 15분 정리 · 15분 조도/온수 샤워 · 15분 아날로그 착륙을 고정하세요",
      "D": "수면 신경과학 연구에 따르면 취침 45~60분 전 간접 조명 전환과 따뜻한 샤워(샤워 후 심부 체온 하강 유도)가 멜라토닌 분비와 입면 속도를 뚜렷하게 높여 줍니다.",
      "S": "\"뇌에는 즉시 꺼지는 스위치가 아니라 45분짜리 조도 조절기(디머)가 있다.\"",
      "L": [
        "0~15분(하루 닫기): 내일 준비·할 일 3줄 정리 후 폰 충전기를 침대 밖으로 두고 천장등 소등.",
        "15~30분(체온 하강): 따뜻한 샤워나 족욕으로 혈관을 넓힌 뒤 침실을 서늘하게 유지.",
        "30~45분(아날로그 착륙): 종이책·가벼운 스트레칭·빗소리로 눈꺼풀이 무거워질 때 눕기."
      ]
    },
    "zh": {
      "T": "睡前高度亢奋 — 今晚启动「15-15-15」降落跑道（调暗 + 温水澡 + 纸质/音频15分钟）",
      "D": "睡眠神经科学（Walker; Haghayegh 等）发现：睡前45–60分钟调暗顶灯 + 洗个温水澡（出浴后促进核心体温回落）能大幅缩短入睡潜伏期。",
      "S": "“人类大脑没有一键关机键——它需要一条45分钟平滑调暗的滑翔开关。”",
      "L": [
        "0–15分钟（收尾今天）：把明天衣服/包备好、手机放到手臂够不着的地方充电、关掉头顶冷白灯。",
        "15–30分钟（身体降温）：冲个温水澡或用温毛巾敷颈肩，配合微凉卧室温湿度（约 18–20°C）。",
        "30–45分钟（离线滑行）：翻几页轻松闲书、轻度伸展或听稳稳的雨声，直到眼皮自然发沉再关灯。"
      ]
    },
    "ja": {
      "T": "就寝前に頭がフル回転 — 「15-15-15」滑走路を実行（減光＋入浴＋アナログ15分）",
      "D": "睡眠神経科学（ウォーカーら）が示す通り、45〜60分前に照明を落としぬるめの入浴・シャワーで深部体温を下げる流れを作ると入眠時間は劇的に縮みます。",
      "S": "「脳に電源オフボタンはない——あるのは45分かけてゆっくり暗くする調光スイッチだ。」",
      "L": [
        "0〜15分（今日の終了）：明日の服・メモを整え、スマホを手の届かない場所へ充電し天井の白灯を消す。",
        "15〜30分（体温ダウン）：温かいシャワー・入浴または蒸しタオル＋少し涼しい寝室環境（18〜20℃目安）。",
        "30〜45分（アナログ着陸）：刺激の少ない紙の本、軽いストレッチ、または雨音を聴いてまぶたが重くなるのを待つ。"
      ]
    },
    "de": {
      "T": "Abends noch voll auf Touren — Die 15-15-15-Landebahn (Dimmen + Dusche + Analog)",
      "D": "Schlafforschung (Walker; Haghayegh) zeigt: Deckenlicht 45–60 Min vorher dimmen plus eine warme Dusche (löst anschließend den Temperaturabfall aus) verkürzt die Einschlafzeit deutlich.",
      "S": "„Gehirne haben keinen Ausschalter – sie haben einen 45-Minuten-Dimmer.“",
      "L": [
        "Min 0–15 (Tag schließen): Kleidung/Liste für morgen hinlegen, Handy außer Reichweite laden, Deckenlicht aus.",
        "Min 15–30 (Körper-Abstieg): Warme Dusche oder warmes Tuch + kühles Schlafzimmer (ca. 18–20 °C).",
        "Min 30–45 (Analog gleiten): Entspanntes Papierbuch, leichtes Dehnen oder ruhiger Regen, bis die Lider schwer werden."
      ]
    },
    "fr": {
      "T": "Cerveau survolté le soir — Lancez la piste 15-15-15 (Tamiser + Douche + Papier/Audio)",
      "D": "Les neurosciences du sommeil (Walker ; Haghayegh) montrent que baisser la lumière 45–60 min avant et prendre une douche tiède (qui fait ensuite redescendre la température interne) accélère l’endormissement.",
      "S": "« Le cerveau n’a pas d’interrupteur marche/arrêt — il a un variateur de 45 minutes. »",
      "L": [
        "Min 0–15 (Clôturer le jour) : Préparez affaires/liste de demain, branchez le téléphone hors de portée, coupez les plafonniers.",
        "Min 15–30 (Baisse thermique) : Douche chaude/tiède ou gant tiède + chambre fraîche (18–20 °C).",
        "Min 30–45 (Glisse sans écran) : Livre papier calme, étirement doux ou bruit de pluie jusqu’aux paupières lourdes."
      ]
    },
    "es": {
      "T": "Cerebro Acelerado al Acostarte — Haz la Rampa 15-15-15 (Luz + Ducha + Analógico)",
      "D": "La neurociencia del sueño (Walker; Haghayegh et al.) muestra que atenuar luces del techo 45–60 min antes y tomar una ducha tibia (que provoca luego caída térmica central) recorta fuerte el tiempo para conciliar el sueño.",
      "S": "\"El cerebro no tiene botón de apagado: tiene un regulador gradual de 45 minutos.\"",
      "L": [
        "Min 0–15 (Cerrar el día): Prepara ropa/lista de mañana, carga el móvil lejos y apaga LEDs de techo.",
        "Min 15–30 (Descenso corporal): Ducha tibia o toalla cálida + habitación fresca (~18–20 °C).",
        "Min 30–45 (Planeo analógico): Libro en papel ligero, estiramiento suave o lluvia tranquila hasta sentir párpados pesados."
      ]
    },
    "pt": {
      "T": "Acelerado na Hora de Dormir — Rode a Rampa 15-15-15 (Luz Baixa + Banho + Analógico)",
      "D": "A neurociência do sono (Walker; Haghayegh et al.) mostra que baixar luzes do teto 45–60 min antes e tomar banho morno (disparando queda térmica após o banho) encurta bem o tempo até adormecer.",
      "S": "\"O cérebro não tem botão de desliga — ele tem um dimmer gradual de 45 minutos.\"",
      "L": [
        "Min 0–15 (Fechar o dia): Separe roupa/lista de amanhã, ponha celular longe e apague LEDs do teto.",
        "Min 15–30 (Queda térmica): Banho morno ou toalha quente + quarto fresco (~18–20 °C).",
        "Min 30–45 (Voo analógico): Livro em papel leve, alongamento suave ou som de chuva até a pálpebra pesar."
      ]
    }
  },
  "mid": {
    "en": {
      "T": "Almost Smooth — Dim Lights 30 Min Earlier & Park Work/News Feeds",
      "D": "You already have decent sleep instincts; dimming overhead lights is the easiest high-impact lever.",
      "S": "\"Warm lamp on, screens parked, quiet mind.\"",
      "L": [
        "Set an automatic 10 PM \"dim lights\" reminder.",
        "Swap exciting thrillers/news for calm familiar audio or fiction.",
        "Keep the same 2-step cue every night to train sleepiness."
      ]
    },
    "ko": {
      "T": "거의 안정적 — 간접 조명 30분 앞당기기와 심야 뉴스·업무 차단만 더하면 완벽합니다",
      "D": "기본 수면 리듬이 좋습니다. 천장등을 30분만 일찍 끄고 간접등으로 바꿔도 입면이 훨씬 부드러워집니다.",
      "S": "\"따뜻한 스탠드 켜기, 화면 내려놓기, 고요한 마무리.\"",
      "L": [
        "매일 취침 45분 전 \"간접등 전환\" 자동 알림을 걸어 두세요.",
        "자극적인 뉴스·스릴러 대신 익숙한 오디오나 잔잔한 책으로 바꾸세요.",
        "매일 같은 2단계 신호를 반복해 뇌에 수면 조건반사를 만드세요."
      ]
    },
    "zh": {
      "T": "接近顺畅 — 把调暗灯光提前30分钟，并停刷工作与新闻流",
      "D": "你本来就有不错的作息直觉；把刺眼白灯早半小时关掉是最省力又最见效的一步。",
      "S": "“暖灯亮起来、手机靠边站、念头慢下来。”",
      "L": [
        "手机设个晚上10点“关大灯换台灯”自动提醒。",
        "把刺激悬疑剧/热搜换成熟悉的舒缓声音或轻松小说。",
        "每天坚持同一套2步收尾暗号，帮身体秒懂困意。"
      ]
    },
    "ja": {
      "T": "ほぼスムーズ — 30分早く減光し仕事・ニュース画面を閉じる",
      "D": "良い睡眠直感をお持ちです。天井の照明を30分早く消すのが一番効果的で楽なレバーです。",
      "S": "「暖色ランプON、画面は駐車、心は静かに。」",
      "L": [
        "22時に「照明を暗くする」自動リマインダーをセットする。",
        "刺激的なサスペンスやニュースを穏やかな物語や雨音に変える。",
        "毎晩同じ2ステップの合図を繰り返して眠気を条件づける。"
      ]
    },
    "de": {
      "T": "Fast reibungslos — Licht 30 Min früher dimmen & Arbeit/News parken",
      "D": "Gute Basis; früheres Dimmen ist der leichteste Hebel mit größter Wirkung.",
      "S": "„Warmes Licht an, Screens geparkt, Kopf ruhig.“",
      "L": [
        "Automatische 22-Uhr-Erinnerung zum Lichtdimmen setzen.",
        "Spannende Thriller/News gegen ruhige Fiktion oder Regen tauschen.",
        "Dasselbe 2-Schritte-Signal jeden Abend wiederholen."
      ]
    },
    "fr": {
      "T": "Presque fluide — Tamisez 30 min plus tôt et coupez travail/actualités",
      "D": "De bons réflexes déjà en place ; baisser la lumière plus tôt reste le levier le plus simple.",
      "S": "« Lampe douce allumée, écrans posés, esprit calme. »",
      "L": [
        "Mettez une alarme douce à 22 h pour passer aux lampes d’appoint.",
        "Troquez séries tendues ou actus contre une lecture ou un audio paisible.",
        "Répétez le même petit rituel en 2 gestes chaque soir."
      ]
    },
    "es": {
      "T": "Casi Fluido — Atenúa Luces 30 Min Antes y Aparca Trabajo y Noticias",
      "D": "Ya tienes buen instinto nocturno; bajar la iluminación de techo es la palanca más fácil y efectiva.",
      "S": "\"Lámpara cálida encendida, pantallas aparcadas, mente tranquila.\"",
      "L": [
        "Pon recordatorio automático a las 22:00 para \"atenuar luces\".",
        "Cambia thrillers o noticias por audio familiar calmo o lectura ligera.",
        "Repite exactamente los mismos 2 gestos cada noche para entrenar somnolencia."
      ]
    },
    "pt": {
      "T": "Quase Suave — Baixe Luzes 30 Min Antes e Estacione Trabalho e Notícias",
      "D": "Você já tem bons instintos noturnos; reduzir luzes altas do teto é a alavanca mais rápida.",
      "S": "\"Abajur morno ligado, telas estacionadas, mente quieta.\"",
      "L": [
        "Programe lembrete automático às 22h para \"diminuir luzes\".",
        "Troque notícias ou séries tensas por áudio familiar calmo ou ficção leve.",
        "Repita o mesmo ritual de 2 passos toda noite para treinar sonolência."
      ]
    }
  },
  "high": {
    "en": {
      "T": "Restorative Evening Rhythm — Smooth Melatonin Glide Into Sleep",
      "D": "Your pre-sleep buffer protects deep sleep quality night after night.",
      "S": "\"Protecting my last 45 minutes protects all of tomorrow.\"",
      "L": [
        "Keep preserving your dim-light final hour.",
        "Enjoy unhurried screen-free evenings.",
        "Keep wake-up time steady for effortless sleep pressure."
      ]
    },
    "ko": {
      "T": "이상적인 저녁 리듬 — 부드러운 멜라토닌 착륙을 잘 지키고 있습니다",
      "D": "취침 전 착륙 버퍼가 깊은 수면의 질을 안정적으로 지켜 주고 있습니다.",
      "S": "\"하루의 마지막 45분을 지키는 것이 내일 하루 전체를 지킨다.\"",
      "L": [
        "어두운 조명 마지막 1시간 습관을 계속 유지하세요.",
        "화면 없는 여유로운 저녁 시간을 즐기세요.",
        "기상 시각을 일정하게 유지해 자연스러운 수면압을 지키세요."
      ]
    },
    "zh": {
      "T": "滋养身心的晚间节律 — 平顺步入褪黑素深睡时刻",
      "D": "你的睡前缓冲仪式一夜夜护住了高质量深度睡眠。",
      "S": "“护住睡前这45分钟，就是在护住明天的全部精力。”",
      "L": [
        "继续保持睡前最后1小时低光照好习惯。",
        "充分享受无屏打扰的慢节奏夜晚。",
        "保持起床时间稳定，白天的睡眠驱动力自然充沛。"
      ]
    },
    "ja": {
      "T": "回復を促す夜のリズム — 自然なメラトニン移行",
      "D": "就寝前のバッファが毎晩の深い睡眠の質を守っています。",
      "S": "「夜の最後の45分を守ることは、明日1日全体を守ること。」",
      "L": [
        "最後の1時間の控えめな照明リズムを保ち続ける。",
        "スクリーンに追われないゆったりした夜を味わう。",
        "起床時刻を一定に保ち、夜の自然な眠気を育てる。"
      ]
    },
    "de": {
      "T": "Erholsamer Abend-Rhythmus — Sanfter Melatonin-Übergang",
      "D": "Dein Puffer schützt die Tiefschlaf-Qualität Nacht für Nacht.",
      "S": "„Meine letzten 45 Min am Abend schützen meinen ganzen morgigen Tag.“",
      "L": [
        "Die gedimmte letzte Stunde konsequent beibehalten.",
        "Entspannte, bildschirmfreie Abende genießen.",
        "Aufstehzeit stabil halten für natürlichen Schlafdruck."
      ]
    },
    "fr": {
      "T": "Rythme du soir réparateur — Glisse fluide vers le sommeil",
      "D": "Votre sas du soir protège la qualité du sommeil profond nuit après nuit.",
      "S": "« Protéger mes 45 dernières minutes du soir protège toute ma journée de demain. »",
      "L": [
        "Conservez cette dernière heure sous lumière douce.",
        "Profitez de soirées calmes sans écrans.",
        "Gardez une heure de lever régulière."
      ]
    },
    "es": {
      "T": "Ritmo Nocturno Reparador — Transición Suave de Melatonina",
      "D": "Tu colchón previo al sueño protege un descanso profundo noche tras noche.",
      "S": "\"Proteger mis últimos 45 minutos protege todo el día siguiente.\"",
      "L": [
        "Mantén tu última hora con luz cálida tenue.",
        "Disfruta noches sin pantallas ni prisas.",
        "Conserva estable la hora de despertar para mantener presión de sueño."
      ]
    },
    "pt": {
      "T": "Ritmo Noturno Restaurador — Deslize Suave para o Sono Profundo",
      "D": "Seu buffer pré-sono protege noites profundas em sequência.",
      "S": "\"Proteger meus últimos 45 minutos protege todo o dia de amanhã.\"",
      "L": [
        "Preserva sua hora final com iluminação baixa e quente.",
        "Curta noites tranquilas longe de telas.",
        "Mantenha horário firme ao acordar para ter sono natural."
      ]
    }
  }
};

  var STORAGE_KEY = "dopabrain_evening_winddown_timer_v1";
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
      window.gtag('event', "evening_winddown_timer_complete", {
        tool_slug: "shift-end-evening-winddown-timer",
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
      var shareUrl = "https://dopabrain.com/portal/tools/shift-end-evening-winddown-timer.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
      }
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute();
      var tObj = pickTier(res.tier);
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "shift-end-evening-winddown-timer",
        filename: "dopabrain-shift-end-evening-winddown-timer-card.png",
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
