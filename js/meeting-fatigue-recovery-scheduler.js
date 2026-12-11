/* Video Call & Meeting Fatigue Recovery Scheduler
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "Video Call & Meeting Fatigue Recovery Scheduler | DopaBrain",
    "metaDesc": "Drained after back-to-back video calls even when you barely spoke? Score 5 proven Zoom-fatigue triggers locally and build a 5-minute buffer protocol between calls.",
    "kicker": "REMOTE WORK BURNOUT • MEETING RECOVERY",
    "heroTitle": "Video Call & Meeting Fatigue Recovery Scheduler",
    "heroLead": "Drained after back-to-back video calls even when you barely spoke? Score 5 proven Zoom-fatigue triggers locally and build a 5-minute buffer protocol between calls.",
    "chip1": "5 Video-Call Drains",
    "chip2": "5-Min Buffer Plan",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • AUDIT TODAY’S MEETING FATIGUE FACTORS (1 = LOW, 5 = EXTREME)",
    "step1Title": "Which virtual-meeting drains are taxing your brain most?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: One recurring meeting I can shorten by 10 min, make audio-only, or move async (100% local):",
    "ctaBtn": "Build My Meeting Recovery Plan",
    "resultBadge": "STEP 2 • YOUR BACK-TO-BACK CALL RECOVERY PROTOCOL",
    "noteTitle": "Calendar Simplification Target",
    "meterLabel": "Post-Call Cognitive Reserve",
    "scriptTitle": "Polite Camera-Off / Async Boundary Script",
    "stepsTitle": "3 Evidence-Based Resets Between Video Calls",
    "stickyTitle": "Are stacked meetings pushing you toward deeper burnout?",
    "stickySub": "Take the free Burnout Risk Test in 90 seconds",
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
    "title": "화상회의·연속 미팅 피로 회복 스케줄러 | DopaBrain",
    "metaDesc": "말을 많이 하지도 않았는데 연속 화상회의만 끝나면 녹초가 되나요? 5가지 화상회의 피로 요인을 점검하고 회의 사이 5분 회복 버퍼 루틴을 설계하세요.",
    "kicker": "화상회의 피로 회복 · 줌 피로 리셋 플래너",
    "heroTitle": "화상회의·연속 미팅 피로 회복 스케줄러",
    "heroLead": "말을 많이 하지도 않았는데 연속 화상회의만 끝나면 녹초가 되나요? 5가지 화상회의 피로 요인을 점검하고 회의 사이 5분 회복 버퍼 루틴을 설계하세요.",
    "chip1": "5가지 회의 피로 요인",
    "chip2": "5분 회복 버퍼",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 오늘의 화상회의 피로 요인 점검 (1 = 낮음, 5 = 매우 심함)",
    "step1Title": "지금 뇌 에너지를 가장 빠르게 소모시키는 회의 요인은 무엇인가요?",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
    "inputLabel": "선택: 10분 단축·음성 전용·비동기 공유로 전환할 수 있는 회의 1건 (100% 로컬):",
    "ctaBtn": "내 회의 피로 회복 스케줄 만들기",
    "resultBadge": "2단계 • 연속 회의 회복·버퍼 프로토콜",
    "noteTitle": "캘린더 다이어트 실행 대상",
    "meterLabel": "회의 후 남은 인지 여유도",
    "scriptTitle": "정중한 카메라 오프·비동기 전환 멘트",
    "stepsTitle": "회의 사이 뇌 피로를 씻어내는 3가지 즉시 루틴",
    "stickyTitle": "연속 회의 피로가 만성 번아웃으로 이어지고 있지는 않을까요?",
    "stickySub": "무료 90초 번아웃 테스트로 현재 에너지 고갈 단계 확인",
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
    "title": "视频会议疲劳与间隔恢复排程器 | DopaBrain",
    "heroTitle": "视频会议与连续开会疲劳恢复器",
    "heroLead": "连着开完一串线上会议，明明大多时间只是在听，却感觉大脑被掏空？在本地评估 5 大视频疲劳触发源，给日程嵌入 5 分钟复原缓冲。",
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
    "metaDesc": "连着开了几场视频会明明没怎么说话却累垮？本地打分 5 项科学证实的 Zoom 疲劳诱因，安排会议间 5 分钟护脑恢复间隔。",
    "kicker": "远程办公倦怠缓解 • 会议间隔修复",
    "chip1": "5 大视频耗损",
    "chip2": "5 分钟恢复间隔",
    "step1Badge": "第 1 步 • 审计今天会议疲劳因素（1 = 轻度，5 = 极重）",
    "step1Title": "眼下主要是哪几类线上会议特征最耗费你脑力？",
    "step1Sub": "回答与日历记录 100% 仅保存在本地浏览器，绝不对外传输。",
    "inputLabel": "选填：我能提议缩短 10 分钟、改纯语音或改成文字异步同步的 1 场例会（100% 本地）：",
    "ctaBtn": "生成我的会议恢复排程协议",
    "resultBadge": "第 2 步 • 你的连轴会议恢复与缓冲方案",
    "noteTitle": "本周日程精简重点对象",
    "meterLabel": "会后大脑认知余量",
    "scriptTitle": "得体自然的“关摄像头 / 转异步同步”沟通话术",
    "stepsTitle": "视频会议间隙立刻洗去脑疲劳的 3 个动作",
    "stickyTitle": "密集开会是不是已经把你推向慢性倦怠边缘了？",
    "stickySub": "90 秒做一做免费职业倦怠风险测试",
    "stickyBtn": "倦怠检测 →"
  },
  "ja": {
    "title": "オンライン会議疲労＆回復スケジューラー | DopaBrain",
    "heroTitle": "オンライン会議・連続MTG疲労回復設計",
    "heroLead": "連続オンライン会議のあと喋っていなくてもヘトヘトになりますか？5つのWeb会議疲労要因をローカルで点検し、会議間の5分脳リフレッシュを組み込みましょう。",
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
    "metaDesc": "ほとんど発言していないのに連続Web会議だけでぐったり疲れますか？スタンフォード研究ベースのZoom疲れ5要因を診断し、会議間の5分回復ルーティンを組みます。",
    "kicker": "リモート疲労対策 • 会議間リカバリー",
    "chip1": "5つの会議疲労",
    "chip2": "5分回復バッファ",
    "step1Badge": "STEP 1 • 今日の会議疲労要因をチェック（1 = 低い、5 = 非常に高い）",
    "step1Title": "今、あなたの脳エネルギーを最も速く削っている会議要因は何ですか？",
    "step1Sub": "回答とメモはブラウザ内のみに保存され、外部には一切送信されません。",
    "inputLabel": "任意：10分短縮・音声のみ・非同期共有に変えられそうな定例会議1件（100% ローカル）：",
    "ctaBtn": "会議疲労リカバリー計画を作成",
    "resultBadge": "STEP 2 • 連続会議間の回復バッファ手順",
    "noteTitle": "カレンダースリム化の第一候補",
    "meterLabel": "会議後の認知余力",
    "scriptTitle": "丁寧なカメラオフ・非同期移行のひとこと例",
    "stepsTitle": "会議と会議の合間に脳疲労を抜く 3 つの科学習慣",
    "stickyTitle": "連続会議の疲れが慢性バーンアウトにつながっていませんか？",
    "stickySub": "無料90秒バーンアウト危険度チェックで消耗度を把握",
    "stickyBtn": "バーンアウト診断 →"
  },
  "es": {
    "title": "Programador de Recuperación tras Fatiga de Videollamadas | DopaBrain",
    "metaDesc": "¿Agotado después de videollamadas seguidas aunque apenas hablaras? Evalúa 5 causas probadas de fatiga Zoom y diseña pausas de 5 minutos entre reuniones.",
    "kicker": "DESGASTE EN TRABAJO REMOTO • RECUPERACIÓN TRAS REUNIONES",
    "heroTitle": "Plan de Recuperación ante Fatiga por Videollamadas",
    "heroLead": "¿Exhausto tras reuniones virtuales en cadena aunque apenas hayas intervenido? Audita 5 causas probadas de fatiga de pantalla y fija colchones de 5 min.",
    "chip1": "5 Drenajes de video",
    "chip2": "Pausa de 5 min",
    "chip3": "100% Privado (local)",
    "step1Badge": "PASO 1 • MIDE TU FATIGA POR REUNIONES HOY (1 = BAJA, 5 = EXTREMA)",
    "step1Title": "¿Qué aspectos de las videollamadas desgastan más tu cerebro?",
    "step1Sub": "Tus datos permanecen 100% locales en tu navegador.",
    "inputLabel": "Opcional: Una reunión recurrente para acortar 10 min, pasar a solo audio o volver asíncrona:",
    "ctaBtn": "Crear mi plan de recuperación de reuniones",
    "resultBadge": "PASO 2 • TU PROTOCOLO DE RECUPERACIÓN ENTRE VIDEOLLAMADAS",
    "noteTitle": "Reunión candidata a simplificar en agenda",
    "meterLabel": "Reserva cognitiva posreunión",
    "scriptTitle": "Frase amable para apagar cámara o pasar a nota escrita",
    "stepsTitle": "3 reinicios con respaldo científico entre videollamadas",
    "stickyTitle": "¿Las reuniones en cadena te están empujando hacia burnout profundo?",
    "stickySub": "Haz gratis el Test de Riesgo de Burnout en 90s",
    "stickyBtn": "Test de Burnout →",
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
    "title": "Agendador de Recuperação de Fadiga em Videochamadas | DopaBrain",
    "metaDesc": "Esgotado após chamadas seguidas mesmo falando pouco? Audite 5 gatilhos comprovados de fadiga em vídeo e monte intervalos de 5 minutos entre reuniões.",
    "kicker": "DESGASTE REMOTO • RECUPERAÇÃO ENTRE REUNIÕES",
    "heroTitle": "Plano de Recuperação contra Fadiga de Videochamadas",
    "heroLead": "Exausto após uma sequência de chamadas de vídeo mesmo quase sem falar? Mapeie 5 desgastes provados localmente e crie pausas de 5 min entre blocos.",
    "chip1": "5 Drenos em vídeo",
    "chip2": "Intervalo de 5 min",
    "chip3": "100% Privado (local)",
    "step1Badge": "PASSO 1 • MEÇA SUA FADIGA EM REUNIÕES HOJE (1 = LEVE, 5 = EXTREMA)",
    "step1Title": "Quais fatores das chamadas virtuais mais esgotam sua mente?",
    "step1Sub": "Tudo fica 100% no navegador local.",
    "inputLabel": "Opcional: Uma reunião recorrente para encurtar 10 min, fazer só em áudio ou virar texto:",
    "ctaBtn": "Montar meu plano de recuperação de calls",
    "resultBadge": "PASSO 2 • SEU PROTOCOLO ENTRE VIDEOCHAMADAS",
    "noteTitle": "Alvo de simplificação na agenda",
    "meterLabel": "Reserva cognitiva pós-chamada",
    "scriptTitle": "Fala elegante para câmera fechada ou formato assíncrono",
    "stepsTitle": "3 pausas baseadas em evidência entre videochamadas",
    "stickyTitle": "Reuniões empilhadas estão empurrando você para burnout?",
    "stickySub": "Faça o Teste de Burnout gratuito em 90s",
    "stickyBtn": "Teste de Burnout →",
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
    "title": "Videocall- & Meeting-Fatigue-Erholungsplaner | DopaBrain",
    "heroTitle": "Videocall- & Meeting-Fatigue-Planer",
    "heroLead": "Völlig leer nach endlosen Video-Calls, selbst wenn du meist nur zugehört hast? Prüfe 5 Zoom-Fatigue-Faktoren lokal für wirksame 5-Minuten-Puffer zwischen Calls.",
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
    "metaDesc": "Nach endlosen Videocalls völlig ausgelaugt, obwohl du kaum gesprochen hast? Bewerte 5 Zoom-Fatigue-Trigger lokal für 5-Minuten-Puffer zwischen Terminen.",
    "kicker": "REMOTE-ERSCHÖPFUNG • MEETING-ERHOLUNG",
    "chip1": "5 Call-Stressoren",
    "chip2": "5-Min-Pufferplan",
    "step1Badge": "SCHRITT 1 • HEUTIGE MEETING-ERMÜDUNG PRÜFEN (1 = GERING, 5 = EXTREM)",
    "step1Title": "Welche Videocall-Faktoren belasten deinen Kopf heute am stärksten?",
    "step1Sub": "Alle Antworten bleiben zu 100 % privat und lokal in deinem Browser.",
    "inputLabel": "Optional: Ein Regeltermin zum Kürzen um 10 Min, Audio-Only oder Asynchron (100 % lokal):",
    "ctaBtn": "Meinen Meeting-Erholungsplan bauen",
    "resultBadge": "SCHRITT 2 • DEIN PUFFER- & ERHOLUNGSPROTOKOLL",
    "noteTitle": "Mein Kalender-Vereinfachungsziel",
    "meterLabel": "Kognitive Reserve nach Calls",
    "scriptTitle": "Höfliche Kamera-aus / Asynchron-Vorlage",
    "stepsTitle": "3 wissenschaftlich gestützte Pausen zwischen Videocalls",
    "stickyTitle": "Treiben dich gestapelte Meetings Richtung Burnout?",
    "stickySub": "Mache den kostenlosen 90-Sekunden-Burnout-Risikotest",
    "stickyBtn": "Burnout-Test →"
  },
  "fr": {
    "title": "Planificateur Anti-Fatigue Réunions & Visio | DopaBrain",
    "heroTitle": "Planificateur Anti-Fatigue Visio & Réunions",
    "heroLead": "Épuisé(e) après des visios en série même en ayant surtout écouté ? Évaluez 5 déclencheurs de fatigue vidéo en local et installez un protocole de sas de 5 min.",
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
    "metaDesc": "Vidé(e) après des visios enchaînées même sans beaucoup parler ? Évaluez 5 facteurs de fatigue Zoom en local et installez un sas de 5 minutes entre chaque appel.",
    "kicker": "USURE TÉLÉTRAVAIL • RÉCUPÉRATION VISIO",
    "chip1": "5 facteurs visio",
    "chip2": "Sas de 5 minutes",
    "step1Badge": "ÉTAPE 1 • ÉVALUER LA FATIGUE DE RÉUNION (1 = FAIBLE, 5 = EXTRÊME)",
    "step1Title": "Quels aspects des appels vidéo taxent le plus votre cerveau aujourd’hui ?",
    "step1Sub": "Vos réponses restent 100 % locales dans votre navigateur, rien n’est transmis.",
    "inputLabel": "Optionnel : Une réunion récurrente à raccourcir de 10 min ou passer en asynchrone (100 % local) :",
    "ctaBtn": "Créer mon plan de récupération visio",
    "resultBadge": "ÉTAPE 2 • VOTRE PROTOCOLE DE SAS ENTRE APPELS",
    "noteTitle": "Ma cible d’allègement d’agenda",
    "meterLabel": "Réserve cognitive après appel",
    "scriptTitle": "Formule polie pour couper la caméra ou passer en écrit",
    "stepsTitle": "3 gestes scientifiquement étayés entre deux visios",
    "stickyTitle": "L’accumulation de réunions vous rapproche-t-elle du burn-out ?",
    "stickySub": "Passez le Test Risque Burn-out gratuit en 90 secondes",
    "stickyBtn": "Test Burn-out →"
  },
  "ru": {
    "title": "Восстановление после усталости от созвонов | DopaBrain",
    "heroTitle": "Восстановление после усталости от созвонов",
    "heroLead": "Оцените 5 факторов Zoom-усталости и настройте 5-минутные буферы между встречами.",
    "back": "← Wellness Lab"
  },
  "hi": {
    "title": "वीडियो कॉल व मीटिंग फटीग शेड्यूलर | DopaBrain",
    "heroTitle": "वीडियो कॉल व मीटिंग फटीग शेड्यूलर",
    "heroLead": "5 ज़ूम-फटीग कारण जांचें और लगातार मीटिंग के बीच 5-मिनट रिकवरी बफर बनाएं।",
    "back": "← Wellness Lab"
  },
  "id": {
    "title": "Penjadwal Pemulihan Lelah Meeting Online | DopaBrain",
    "heroTitle": "Penjadwal Pemulihan Lelah Meeting Online",
    "heroLead": "Ukur 5 pemicu lelah Zoom dan susun jeda pemulihan 5 menit di antara rapat beruntun.",
    "back": "← Wellness Lab"
  },
  "tr": {
    "title": "Video Toplantı Yorgunluğu Planlayıcı | DopaBrain",
    "heroTitle": "Video Toplantı Yorgunluğu Planlayıcı",
    "heroLead": "5 Zoom yorgunluğu tetikleyicisini puanlayın ve toplantılar arası 5 dk mola planlayın.",
    "back": "← Wellness Lab"
  }
};

  var AXES = [
  {
    "id": "mirror_anxiety",
    "en": "Self-View Mirror Load — Watching your own camera thumbnail throughout calls",
    "ko": "내 화면 응시 피로 — 회의 내내 카메라 속 내 표정과 모습을 계속 의식함",
    "zh": "自拍镜面耗神 — 开会全程余光一直在盯角落里自己的摄像头小画面",
    "ja": "自撮りミラー負荷 — 会議中ずっと画面内の自分の表情や写りを意識し続ける",
    "de": "Selbstansicht-Spiegellast — Ständig die eigene kleine Kamera-Kachel beobachten",
    "fr": "Charge du miroir caméra — Surveiller en continu votre propre vignette à l’écran",
    "es": "Carga del espejo propio — Mirar tu propia miniatura de cámara durante toda la llamada",
    "pt": "Peso da própria câmera — Ficar se vigiando na tela pequena durante toda a call"
  },
  {
    "id": "zero_buffers",
    "en": "Back-to-Back Stacking — Jumping straight from one call to the next with 0 minutes between",
    "ko": "연속 무버퍼 일정 — 회의가 끝나자마자 0분 간격으로 다음 회의에 입장함",
    "zh": "零间隔背靠背排满 — 上一场刚挂断 0 分钟就秒进下一场会议",
    "ja": "バッファなしの連続予約 — 1つ終わった0分後にそのまま次の会議へ入室する",
    "de": "Nahtlose Termindichte — Direkt mit 0 Minuten Abstand von Call zu Call springen",
    "fr": "Enchaînement sans sas — Passer d’une visio à l’autre avec zéro minute d’écart",
    "es": "Sin colchones entre salas — Saltar de una llamada a otra con cero minutos en medio",
    "pt": "Zero folga entre calls — Pular de uma sala direto para outra sem nenhum minuto livre"
  },
  {
    "id": "physical_freeze",
    "en": "Seated Camera Lock — Staying rigid in one frame angle for hours without moving",
    "ko": "카메라 고정 자세 — 프레임 안에 맞추느라 몇 시간째 몸을 못 움직임",
    "zh": "镜头框僵坐锁死 — 为了不出镜头画面，一坐数小时一动不敢动",
    "ja": "カメラ枠への身体固定 — 画角から外れないよう何時間も同じ姿勢で固まっている",
    "de": "Kamera-Sitzstarre — Stundenlang starr im engen Bildausschnitt verharren",
    "fr": "Immobilisme devant l’objectif — Rester figé(e) des heures dans le cadre caméra",
    "es": "Inmovilidad frente al encuadre — Mantenerte rígido horas dentro del recuadro de cámara",
    "pt": "Imobilidade na câmera — Ficar travado horas no mesmo enquadramento sem levantar"
  },
  {
    "id": "nonverbal_strain",
    "en": "Grid Eye-Contact Overload — Scanning multiple close-up faces and nodding harder than in person",
    "ko": "다중 시선·표정 과부하 — 여러 얼굴을 가까이 보며 과장된 고개 끄덕임 유지",
    "zh": "九宫格近距眼神压 — 近距离直视一屏幕人脸，不得不更用力点头给表情反馈",
    "ja": "グリッド視線＆リアクション過多 — 複数の近距離の顔を見ながら大げさに頷き続ける",
    "de": "Grid-Blickkontakt-Überlast — Viele nahe Gesichter scannen und übertrieben nicken",
    "fr": "Surcharge du regard en grille — Scruter plusieurs visages proches en sur-hochant la tête",
    "es": "Sobrecarga visual de cuadrícula — Mirar caras en primer plano y asentir más que en persona",
    "pt": "Excesso de rostos perto — Escanear várias câmeras e gesticular mais que ao vivo"
  },
  {
    "id": "status_bloat",
    "en": "Low-Agency Status Calls — Sitting through recurring updates that could be a 2-minute note",
    "ko": "단순 보고형 회의 과다 — 짧은 글로 대체 가능한 공유 회의에 장시간 참석",
    "zh": "低自主性汇报会 — 大量原本 2 分钟文字就能看完的例行同步却得坐满全场",
    "ja": "報告だけの定例会過多 — テキスト2分で済む共有のために長時間出席し続ける",
    "de": "Reine Status-Calls — Wiederkehrende Runden absitzen, die eine 2-Min-Notiz wären",
    "fr": "Réunions de statut inutiles — Subir des points qu’une note de 2 min remplacerait",
    "es": "Llamadas de estatus vacías — Asistir a reportes que cabrían en 2 líneas escritas",
    "pt": "Calls de status vazias — Ficar em atualizações recorrentes que cabiam em 2 linhas escritas"
  }
];

  var TIERS = {
  "low": {
    "en": {
      "T": "Severe Video-Call Exhaustion — Insert 5-Minute Buffers & Hide Self-View Now",
      "D": "Stanford’s Zoom Fatigue research shows constant self-view monitoring, close-up eye gaze, and zero movement rapidly spike stress hormones. Small mechanical tweaks slash exhaustion immediately.",
      "S": "\"I’ll be listening actively off-camera for the next 20 minutes while taking notes so I can stay fresh for our afternoon review.\"",
      "L": [
        "Click \"Hide Self-View\" permanently in Zoom/Meet/Teams right now.",
        "Set default calendar invites to 25 or 50 minutes to protect a 5–10 min screen-free walk between calls.",
        "Convert at least one low-interactivity call this week to audio-only while standing or pacing."
      ]
    },
    "ko": {
      "T": "심한 화상회의 탈진 — 지금 당장 내 화면 숨기기 & 5분 버퍼를 넣으세요",
      "D": "스탠퍼드대 화상회의 피로 연구에 따르면 내 얼굴 지속 노출, 근접 시선, 부동 자세가 뇌 피로를 급격히 높입니다. 설정 몇 가지만 바꿔도 피로도가 즉시 절반 가까이 줄어듭니다.",
      "S": "\"오후 리뷰 집중력을 위해 이번 공유 세션 20분은 카메라를 끄고 메모하며 경청하겠습니다.\"",
      "L": [
        "지금 바로 Zoom/Meet/Teams에서 \"내 화면 숨기기\"를 기본값으로 켜세요.",
        "기본 회의 길이를 25분/50분으로 설정해 회의 사이 5분 이상 화면 이탈 버퍼를 확보하세요.",
        "이번 주 단순 공유 회의 1건은 이어폰 음성 전용으로 전환해 서서 걸으며 들으세요."
      ]
    },
    "zh": {
      "T": "重度视频会议透支 — 立刻开启“隐藏自己视图”并强插 5 分钟缓冲",
      "D": "斯坦福大学 Zoom 疲劳研究表明：持续盯看自己镜像、超大近距眼神接触与久坐不动会迅速拉升压力激素。改掉两三个软件小设置即可立竿见影降耗一半。",
      "S": "“为了保留下午评审所需的清醒度，接下来这 20 分钟共有环节我会关闭摄像头边记笔记边认真倾听。”",
      "L": [
        "现在就在 Zoom / Meet / Teams 里永久点击“隐藏自我视图（Hide Self-View）”。",
        "把日历默认会议时长改为 25 分钟或 50 分钟，确保每场之间有 5～10 分钟离屏走动。",
        "本周挑至少 1 场低互动听讲会改成纯音频耳机收听，同时站着或原地慢走。"
      ]
    },
    "ja": {
      "T": "重度のWeb会議消耗 — 今すぐ「セルフビュー非表示」と5分バッファを入れよう",
      "D": "スタンフォード大学のZoom疲労研究では、鏡のように映る自分の姿・近距離の視線・不動姿勢がストレスホルモンを急上昇させると示されています。設定を変えるだけで疲労は即座に半減します。",
      "S": "「午後のレビューへ集中力を残すため、今回の共有パート20分間はカメラをオフにしてメモを取りながら傾聴いたします。」",
      "L": [
        "今すぐ Zoom / Meet / Teams で「自分のみ非表示（セルフビューを隠す）」を常時ONにする。",
        "標準の会議設定を25分・50分に変更し、会議間に5〜10分画面を離れて歩く余白を確保する。",
        "今週、発言少なめの会議を最低1件はイヤホン音声のみに切り替え立って歩きながら聞く。"
      ]
    },
    "de": {
      "T": "Schwere Videocall-Erschöpfung — Jetzt „Selbstansicht ausblenden“ & 5-Min-Puffer setzen",
      "D": "Stanfords Zoom-Fatigue-Studie zeigt: Dauernde Selbstansicht, naher Blickkontakt und Bewegungslosigkeit treiben Stresshormone hoch. Kleine Einstellungswechsel halbieren die Last sofort.",
      "S": "„Ich höre die nächsten 20 Minuten aufmerksam ohne Kamera mit Notizen zu, damit ich für den Nachmittagsreview frisch bleibe.“",
      "L": [
        "Klicke in Zoom/Meet/Teams jetzt dauerhaft auf „Selbstansicht ausblenden“.",
        "Stelle Standard-Termine auf 25 oder 50 Minuten für 5–10 Minuten Gehen ohne Bildschirm.",
        "Stelle diese Woche mindestens einen passiveren Call auf reines Audio beim Stehen oder Gehen um."
      ]
    },
    "fr": {
      "T": "Forte fatigue visio — Masquez l’auto-vue et insérez 5 min de sas maintenant",
      "D": "Les recherches de Stanford sur la Zoom Fatigue prouvent que l’auto-surveillance, les visages en gros plan et l’immobilité épuisent vite. Deux réglages réduisent de moitié cette usure.",
      "S": "« Pour garder ma lucidité cet après-midi, je coupe la caméra 20 min tout en écoutant attentivement et en prenant des notes. »",
      "L": [
        "Activez définitivement « Masquer l’aperçu de soi » dans Zoom, Meet ou Teams.",
        "Réglez vos invitations par défaut sur 25 ou 50 min pour préserver 5 à 10 min loin de l’écran.",
        "Passez au moins un appel passif cette semaine en audio seul en restant debout ou en marchant."
      ]
    },
    "es": {
      "T": "Agotamiento severo — Añade pausas de 5 minutos y oculta tu vista propia ya",
      "D": "Estudios de Stanford sobre fatiga de videoconferencias muestran que verse a uno mismo, mirar rostros de cerca y no moverse elevan el estrés. Tres ajustes mecánicos bajan el desgaste hoy mismo.",
      "S": "\"Estaré escuchando atento con la cámara apagada los próximos 20 minutos mientras tomo notas para llegar fresco a la revisión de la tarde.\"",
      "L": [
        "Pulsa ahora mismo \"Ocultar vista propia\" de forma permanente en Zoom, Meet o Teams.",
        "Configura invitaciones por defecto de 25 o 50 minutos para caminar 5–10 min sin pantalla entre salas.",
        "Pasa al menos una llamada de baja interacción esta semana a solo audio mientras caminas."
      ]
    },
    "pt": {
      "T": "Exaustão alta em vídeo — Insira intervalos de 5 min e oculte sua visualização já",
      "D": "Pesquisa de Stanford sobre Zoom Fatigue prova que vigiar sua própria imagem, rostos muito perto e ficar imóvel disparam estresse rapidamente. Pequenos ajustes mecânicos cortam o desgaste hoje.",
      "S": "\"Vou seguir acompanhando atento com a câmera fechada nos próximos 20 minutos enquanto anoto para chegar inteiro na reunião da tarde.\"",
      "L": [
        "Ative agora \"Ocultar minha visualização\" em definitivo no Zoom, Meet ou Teams.",
        "Padronize convites de 25 ou 50 minutos para garantir 5–10 min de caminhada longe da tela entre calls.",
        "Converta pelo menos uma call passiva desta semana para só áudio andando pelo quarto."
      ]
    }
  },
  "mid": {
    "en": {
      "T": "Moderate Meeting Drag — Cluster Calls & Protect One Deep Block",
      "D": "Your meeting load is tolerable, but scattered calls shatter deep focus. Grouping syncs and adding 3-minute eye resets will restore afternoon energy.",
      "S": "\"Could we bundle our quick check-in into Thursday’s 15-minute sync so both of us keep Wednesday morning clear?\"",
      "L": [
        "Look 20 feet away from screens for 60 seconds after every call.",
        "Hold a daily 90-minute \"No-Meeting Focus\" block on your calendar.",
        "Shrink meeting windows by 20% on screen so faces appear further away."
      ]
    },
    "ko": {
      "T": "중간 수준 회의 피로 — 회의를 한 시간대에 묶어 집중 블록을 지키세요",
      "D": "감당할 수 있는 회의량이지만 중간중간 흩어진 회의가 몰입을 끊고 있습니다. 회의를 묶고 3분 시각 휴식을 넣으면 오후 컨디션이 크게 살아납니다.",
      "S": "\"수요일 오전 집중 시간을 서로 지킬 수 있도록 간단한 확인 사항은 목요일 15분 싱크에 묶어 논의해도 될까요?\"",
      "L": [
        "매 회의 직후 60초간 창밖 6m 이상 먼 곳을 바라보며 안구 긴장을 푸세요.",
        "캘린더에 매일 90분 \"회의 없는 집중 블록\"을 미리 잠가 두세요.",
        "화상회의 창 크기를 전체 화면 대신 70%로 줄여 시선 압박감을 낮추세요."
      ]
    },
    "zh": {
      "T": "中度开会耗损 — 把会拢到固定时段，守住一段大块专注",
      "D": "会议总量尚可接受，但穿插散落的会议把整块思考切得支离破碎。归并同步会再加上 3 分钟远眺护眼，下午状态就能显著回弹。",
      "S": "“为了大家都能守住周三上午深度产出，我们把这几个简短对接并进周四的 15 分钟碰头好吗？”",
      "L": [
        "每次挂断会议后花 60 秒看 6 米外景物松弛眼肌。",
        "在日程表上每天固定锁死一块 90 分钟“无会议深度工作区”。",
        "把会议窗口缩小到屏幕 70% 左右，拉远视觉压迫感。"
      ]
    },
    "ja": {
      "T": "中程度の会議疲労 — 会議を固めて1日1本の深い集中ブロックを守ろう",
      "D": "合計時間は許容内でも点在する会議が深い集中を分断しています。会議をまとめ、会議後に3分目を休めるだけで午後の体力が戻ります。",
      "S": "「水曜午前の集中時間を互いに確保するため、確認事項は木曜の15分シンクにまとめませんか？」",
      "L": [
        "毎回の通話直後、60秒間6m以上先を眺めて目の緊張をほぐす。",
        "カレンダーに毎日90分の「会議なし集中ブロック」を先行ロックする。",
        "Web会議ウィンドウを全画面から70%幅へ縮小して視線圧を弱める。"
      ]
    },
    "de": {
      "T": "Mittlere Meeting-Last — Calls bündeln & einen Fokusblock schützen",
      "D": "Deine Meeting-Menge ist machbar, aber verstreute Termine zerhacken tiefes Arbeiten. Gebündelte Syncs plus kurze Augenpausen bringen Nachmittagskraft zurück.",
      "S": "„Können wir unseren kurzen Abgleich in den 15-Min-Donnerstags-Sync legen, damit der Mittwochmorgen frei bleibt?“",
      "L": [
        "Schaue nach jedem Call 60 Sekunden mindestens 6 Meter weit weg.",
        "Blocke täglich ein festes 90-Minuten-Fenster „Keine Meetings“ im Kalender.",
        "Verkleinere das Videofenster um rund 20 %, damit Gesichter weniger nah wirken."
      ]
    },
    "fr": {
      "T": "Fatigue modérée — Regroupez les appels et protégez un grand bloc calme",
      "D": "Le volume reste gérable mais les réunions éparpillées hachent votre concentration. Grouper vos points rendra vite de l’élan à vos après-midis.",
      "S": "« Pouvons-nous regrouper ce point rapide dans l’échange de 15 min jeudi pour garder mercredi matin libre ? »",
      "L": [
        "Regardez au loin à 6 mètres pendant 60 secondes après chaque appel.",
        "Verrouillez chaque jour un bloc de 90 minutes « Sans réunion » dans votre agenda.",
        "Réduisez la fenêtre visio d’environ 20 % pour adoucir la proximité des visages."
      ]
    },
    "es": {
      "T": "Desgaste moderado — Agrupa llamadas y protege un bloque continuo",
      "D": "Tu volumen de reuniones es llevadero, pero dispersarlas rompe el foco profundo. Juntarlas y descansar ojos 3 minutos devuelve energía vespertina.",
      "S": "\"¿Podríamos juntar nuestro chequeo rápido en la llamada de 15 min del jueves para dejar libre la mañana del miércoles?\"",
      "L": [
        "Mira a 6 metros de distancia de la pantalla por 60 segundos al cerrar cada llamada.",
        "Protege un bloque diario de 90 minutos sin reuniones en el calendario.",
        "Reduce un 20% el tamaño de ventana para ver los rostros más lejos."
      ]
    },
    "pt": {
      "T": "Desgaste moderado — Agrupe calls e proteja um bloco fundo",
      "D": "O volume é administrável, mas reuniões picadas quebram a concentração. Agrupar blocos devolve energia à tarde.",
      "S": "\"Conseguimos juntar esse alinhamento na janela de 15 min de quinta para ambos ficarem com quarta livre?\"",
      "L": [
        "Olhe a 6 metros de distância por 60 segundos após cada chamada.",
        "Bloqueie 90 minutos diários como \"Sem Reuniões\" na agenda.",
        "Diminua em 20% a janela do vídeo para afastar os rostos na tela."
      ]
    }
  },
  "high": {
    "en": {
      "T": "Sustainable Call Rhythm — Keep Guarding Async-First Norms",
      "D": "Your calendar structure protects cognitive recovery well. Keep using concise agendas and screen-free transition breaks.",
      "S": "\"Clear async notes keep our live conversations shorter, sharper, and more energizing.\"",
      "L": [
        "Share 3-line written pre-reads before live sessions to cut call time in half.",
        "Keep standing or stretching during audio-friendly check-ins.",
        "Audit recurring invites once a month and sunset stale meetings."
      ]
    },
    "ko": {
      "T": "건강한 회의 리듬 — 비동기 우선 원칙과 버퍼 습관을 잘 지키고 있습니다",
      "D": "인지 회복을 지키는 회의 구조가 잘 잡혀 있습니다. 짧은 안건 공유와 회의 사이 눈 휴식 습관을 그대로 유지하세요.",
      "S": "\"명확한 비동기 사전 공유가 실시간 회의를 더 짧고 생산적으로 만들어 준다.\"",
      "L": [
        "회의 전 3줄 요약 사전 공유로 실시간 소요 시간을 절반으로 유지하세요.",
        "음성 중심 미팅에서는 가볍게 서 있거나 스트레칭을 병행하세요.",
        "월 1회 반복 회의를 점검해 목적이 끝난 미팅을 정리하세요."
      ]
    },
    "zh": {
      "T": "健康的开会节律 — 继续维护“先异步文字、再短开短了”规范",
      "D": "你的日程架构很懂得保护脑力恢复。继续坚持简明议程和会后无屏喘息习惯。",
      "S": "“先看清三行异步摘要，开起实时会议来就会又短、又准、还不累。”",
      "L": [
        "开会前先发 3 行文字预读材料，直接砍半线上讨论耗时。",
        "可只听音频的沟通照常站起来活动或轻轻伸展。",
        "每月清理一次重复例会，把失去意义的定期会议顺手取消。"
      ]
    },
    "ja": {
      "T": "持続可能な会議リズム — 「非同期ファースト」と余白習慣を続けよう",
      "D": "認知回復を守るカレンダー設計ができています。簡潔なアジェンダ事前共有と画面を離れる休憩を続けましょう。",
      "S": "「明確な非同期メモのおかげで、リアルタイム会議も短く鋭く負担なく終えられる。」",
      "L": [
        "会議前に3行の事前共有メモを出し通話時間を半分に抑える。",
        "音声参加できる確認会では立ち姿勢や軽いストレッチを取り入れる。",
        "月1回定例リストを見直し役目を終えた会議を整理する。"
      ]
    },
    "de": {
      "T": "Nachhaltiger Call-Rhythmus — Asynchrone Standards weiter schützen",
      "D": "Deine Kalenderstruktur schützt Erholung gut. Bleibe bei knappen Agenden und bildschirmfreien kurzen Übergängen.",
      "S": "„Klare asynchrone Notizen machen Live-Gespräche kürzer, fokussierter und leichter.“",
      "L": [
        "Teile vor Live-Calls 3 Zeilen Vorab-Info, um Gesprächszeit zu halbieren.",
        "Stehe oder dehne dich locker bei reinen Audio-Abstimmungen.",
        "Prüfe monatlich Serientermine und beende überholte Runden."
      ]
    },
    "fr": {
      "T": "Rythme d’appels sain — Maintenez vos normes asynchrones",
      "D": "Votre agenda préserve déjà bien la récupération mentale. Poursuivez avec des ordres du jour concis et de vraies coupures sans écran.",
      "S": "« Des notes asynchrones claires rendent nos échanges en direct plus courts et plus vifs. »",
      "L": [
        "Partagez 3 lignes en amont avant chaque point pour diviser la durée par deux.",
        "Restez debout ou étirez-vous lors des points faciles en audio.",
        "Passez en revue chaque mois les réunions récurrentes pour supprimer celles obsolètes."
      ]
    },
    "es": {
      "T": "Ritmo sostenible de llamadas — Sigue cuidando la cultura asíncrona",
      "D": "Tu agenda protege bien tu recuperación mental. Mantén agendas claras y pausas sin pantalla.",
      "S": "\"Notas claras por escrito hacen nuestras charlas en vivo más cortas y energizantes.\"",
      "L": [
        "Comparte resúmenes previos de 3 líneas para acortar llamadas a la mitad.",
        "Estira o escucha de pie en revisiones donde no hace falta pantalla.",
        "Revisa citas recurrentes una vez al mes y da de baja las obsoletas."
      ]
    },
    "pt": {
      "T": "Ritmo saudável de calls — Continue defendendo foco assíncrono",
      "D": "Sua agenda protege bem a recuperação cognitiva.",
      "S": "\"Notas prévias objetivas tornam nossas conversas ao vivo mais curtas e leves.\"",
      "L": [
        "Envie resumos de 3 linhas antes das reuniões para cortar duração pela metade.",
        "Alongue ou ouça em pé em alinhamentos leves.",
        "Revise convites recorrentes todo mês e cancele os obsoletos."
      ]
    }
  }
};

  var STORAGE_KEY = "dopabrain_meeting_fatigue_v1";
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
      window.gtag('event', "meeting_fatigue_complete", {
        tool_slug: "meeting-fatigue-recovery-scheduler",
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
      var shareUrl = "https://dopabrain.com/portal/tools/meeting-fatigue-recovery-scheduler.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
      }
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute();
      var tObj = pickTier(res.tier);
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "meeting-fatigue-recovery-scheduler",
        filename: "dopabrain-meeting-fatigue-recovery-scheduler-card.png",
        badge: t('kicker'),
        headline: tObj.T,
        subtitle: t('meterLabel') + ': ' + res.pct + '%',
        metrics: [
          { label: t('cardIdxLabel') || 'Index', value: res.pct + '%' },
          { label: t('cardModeLabel') || 'Mode', value: res.band.toUpperCase() }
        ],
        quote: tObj.S,
        accent: "#6366f1",
        accent2: "#06b6d4"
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
