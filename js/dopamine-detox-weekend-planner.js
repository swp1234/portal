/* 48-Hour Realistic Dopamine Detox Weekend Planner
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "48-Hour Realistic Dopamine Detox Weekend Planner | DopaBrain",
    "metaDesc": "Tired of extreme monk-mode detoxes that fail by Saturday noon? Audit 5 high-stimulation reward loops locally and build a sustainable 48-hour low-stim weekend reset.",
    "kicker": "DIGITAL RESET • 48-HOUR DOPAMINE DETOX PLANNER",
    "heroTitle": "48-Hour Realistic Dopamine Detox Weekend Planner",
    "heroLead": "Tired of extreme monk-mode detoxes that fail by Saturday noon? Audit 5 high-stimulation reward loops locally and build a sustainable 48-hour low-stim weekend reset.",
    "chip1": "5 Reward Loops",
    "chip2": "48h Swap Card",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • CHECK YOUR WEEKLY OVERSTIMULATION LOOPS (1 = CALM, 5 = COMPULSIVE)",
    "step1Title": "Which rapid-reward habits hijack your attention most?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: One offline activity I actually look forward to this weekend (100% local):",
    "ctaBtn": "Build My 48-Hour Dopamine Reset Plan",
    "resultBadge": "STEP 2 • YOUR SUSTAINABLE 48-HOUR DOPAMINE RESET",
    "noteTitle": "My Weekend Offline Anchor",
    "meterLabel": "Baseline Attention Calm",
    "scriptTitle": "Weekend Self-Commitment Cue",
    "stepsTitle": "3 Realistic Rules That Make a 48-Hour Reset Stick",
    "stickyTitle": "Curious how digital overstimulation affects your overall stress?",
    "stickySub": "Take the free 2-min Stress Check next",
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
    "title": "현실적인 48시간 도파민 디톡스 주말 플래너 | DopaBrain",
    "metaDesc": "토요일 점심이면 포기하는 극단적 금욕 디톡스는 이제 그만! 5가지 과자극 보상 루프를 비공개로 점검하고 주말 48시간 동안 지킬 수 있는 현실적 저자극 리셋 계획을 세우세요.",
    "kicker": "디지털 리셋 · 48시간 도파민 디톡스 주말 플래너",
    "heroTitle": "현실적인 48시간 도파민 디톡스 주말 플래너",
    "heroLead": "토요일 점심이면 포기하는 극단적 금욕 디톡스는 이제 그만! 5가지 과자극 보상 루프를 비공개로 점검하고 주말 48시간 동안 지킬 수 있는 현실적 저자극 리셋 계획을 세우세요.",
    "chip1": "5가지 과자극 점검",
    "chip2": "48시간 대체 카드",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 주간 과자극 보상 루프 점검 (1 = 안정, 5 = 강박적)",
    "step1Title": "평소 집중력과 휴식을 가장 자주 빼앗는 즉각 보상 습관은?",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
    "inputLabel": "선택: 이번 주말 진심으로 기대되는 오프라인 활동 1가지 (100% 로컬):",
    "ctaBtn": "내 48시간 도파민 디톡스 플랜 보기",
    "resultBadge": "2단계 • 지속 가능한 48시간 도파민 리셋 프로토콜",
    "noteTitle": "주말 오프라인 앵커 활동",
    "meterLabel": "기저 주의력 안정도",
    "scriptTitle": "주말 나와의 약속 1줄",
    "stepsTitle": "48시간 리셋을 끝까지 성공시키는 3가지 현실 규칙",
    "stickyTitle": "디지털 과자극이 현재 스트레스에 미치는 영향을 확인해 볼까요?",
    "stickySub": "무료 2분 스트레스 체크로 현재 피로도 측정",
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
    "title": "48小时多巴胺戒断周末实用规划器 | DopaBrain",
    "heroTitle": "48小时多巴胺戒断周末实用规划器",
    "heroLead": "不用靠极端苦行也能打破短视频与无限刷屏循环。在本地评估5大刺激劫持源，制定真实可落地的48小时低刺激周末重置表。",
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
    "metaDesc": "周末刷完手机反而更累？本地诊断5大高刺激多巴胺劫持习惯，生成不走极端、含离线替代活动的48小时周末重置计划。",
    "kicker": "注意力重置 • 48小时现实版多巴胺周末规划",
    "chip1": "5大劫持习惯",
    "chip2": "48小时替代方案",
    "step1Badge": "第 1 步 • 评估近期高刺激沉迷程度（1 = 少见，5 = 频繁）",
    "step1Title": "哪些低质多巴胺循环正在掏空你的周末恢复力？",
    "step1Sub": "回答与替代清单仅保存在当前浏览器本地，绝不上传。",
    "inputLabel": "选填：我本周末要做的1件高满足感模拟替代活动（100%本地）：",
    "ctaBtn": "生成我的48小时周末重置计划",
    "resultBadge": "第 2 步 • 你的低摩擦多巴胺恢复路线图",
    "noteTitle": "我预定的离线高价值活动",
    "meterLabel": "多巴胺基线健康度",
    "scriptTitle": "周五晚9点开启周末模式的启动语",
    "stepsTitle": "今天就能启动真实多巴胺复位而不半途而废的3步法",
    "stickyTitle": "想搭配柔和白噪音进行30分钟无屏幕阅读或静休？",
    "stickySub": "打开免费白噪音与自然音混音器",
    "stickyBtn": "离线白噪音 →"
  },
  "ja": {
    "title": "48時間リアル・ドーパミンデトックス週末プランナー | DopaBrain",
    "heroTitle": "48時間リアル・ドーパミンデトックス週末プラン",
    "heroLead": "極端な禁欲ではなく「低摩擦の代替行動」で無限スクロールを断ちます。5つの刺激ハイジャック要因を整理し、週末48時間の回復スケジュールを設計。",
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
    "metaDesc": "休日にスマホを見続けて逆に疲れていませんか？5つの過剰刺激ループをローカルで点検し、無理なく実行できる48時間アナログ回復計画を作成します。",
    "kicker": "集中力リセット • 48時間ドーパミンデトックス週末設計",
    "chip1": "5つの刺激要因",
    "chip2": "48時間代替プラン",
    "step1Badge": "STEP 1 • 過剰刺激の頻度を評価（1 = まれ、5 = 頻繁）",
    "step1Title": "どの刺激ループが週末の回復力を奪っていますか？",
    "step1Sub": "回答とメモはブラウザ内だけに保存され、外部送信は一切ありません。",
    "inputLabel": "任意：今週末に置き換える1つのアナログ充実行動（100% ローカル）：",
    "ctaBtn": "48時間リセット計画を作成する",
    "resultBadge": "STEP 2 • 無理なく続く低刺激・高満足リカバリー設計",
    "noteTitle": "私が予約したアナログ置換アクション",
    "meterLabel": "ドーパミン基礎安定度",
    "scriptTitle": "金曜夜21時の切り替えトリガー文",
    "stepsTitle": "挫折せず週末リセットを始める3ステップ",
    "stickyTitle": "画面を置いて読書や昼寝をするとき穏やかな自然音を流しますか？",
    "stickySub": "無料のホワイトノイズ・自然音ミキサーを開く",
    "stickyBtn": "リラックス音 →"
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
    "title": "Planificador Realista de Detox de Dopamina (48 Horas) | DopaBrain",
    "heroTitle": "Planificador Realista de Detox de Dopamina en Fin de Semana (48 h)",
    "heroLead": "¿Harto de ayunos digitales extremos que duran medio sábado? Evalúa 5 bucles de recompensa rápida en local y diseña un fin de semana sereno que sí disfrutes.",
    "metaDesc": "¿Cansado de retos extremos que fallan el sábado al mediodía? Audita 5 bucles de hiperestímulo en local y arma un reseteo sostenible de 48 h para el fin de semana.",
    "kicker": "REINICIO DIGITAL • DETOX DE DOPAMINA REALISTA 48H",
    "chip1": "5 Bucles de Estímulo",
    "chip2": "Tarjeta Relevo 48h",
    "chip3": "100 % Privado (Local)",
    "step1Badge": "PASO 1 • MIDE TUS BUCLES DE HIPERESTÍMULO SEMANALES (1 = CALMA, 5 = COMPULSIVO)",
    "step1Title": "¿Qué hábitos de recompensa inmediata secuestran más tu atención?",
    "step1Sub": "Tus respuestas quedan 100 % privadas en tu navegador; ningún dato sale de aquí.",
    "inputLabel": "Opcional: Una actividad sin pantallas que de verdad me ilusiona este finde (100 % local):",
    "ctaBtn": "Crear mi Plan de Reinicio de Dopamina 48 h",
    "resultBadge": "PASO 2 • TU PROTOCOLO REALISTA DE DETOX 48 HORAS",
    "noteTitle": "Mi Ancla Offline del Fin de Semana",
    "meterLabel": "Calma Basal de Atención",
    "scriptTitle": "Compromiso Amable de Fin de Semana",
    "stepsTitle": "3 Reglas Realistas Que Hacen Sostenible un Reinicio de 48 h",
    "stickyTitle": "¿Curiosidad por cómo afecta la sobreestimulación digital a tu estrés?",
    "stickySub": "Haz después el Test gratuito de Estrés (2 min)",
    "stickyBtn": "Test Estrés →"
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
    "title": "Planejador Realista de Detox de Dopamina de 48h | DopaBrain",
    "heroTitle": "Planejador Realista de Detox de Dopamina no Fim de Semana (48h)",
    "heroLead": "Cansado de promessas extremas que desabam no sábado de manhã? Avalie 5 loops de estímulo rápido localmente e monte um fim de semana leve que realmente funcione.",
    "metaDesc": "Cansado de desafios radicais que falham já no sábado ao meio-dia? Audite 5 ciclos de hiperestímulo localmente e monte um reset sustentável de 48 horas no fim de semana.",
    "kicker": "RESET DIGITAL • DETOX DE DOPAMINA REALISTA 48H",
    "chip1": "5 Ciclos de Estímulo",
    "chip2": "Trocas 48h",
    "chip3": "100 % Privado (Local)",
    "step1Badge": "PASSO 1 • AVALIE SEUS LOOPS SEMANAIS DE ESTÍMULO (1 = CALMO, 5 = COMPULSIVO)",
    "step1Title": "Quais hábitos de recompensa rápida sequestram mais sua atenção?",
    "step1Sub": "Suas respostas ficam 100 % privadas no navegador; nada pessoal é enviado.",
    "inputLabel": "Opcional: Uma atividade offline que realmente quero aproveitar no fim de semana (100 % local):",
    "ctaBtn": "Montar Meu Reset de Dopamina de 48h",
    "resultBadge": "PASSO 2 • SEU PROTOCOLO REALISTA DE DETOX EM 48 HORAS",
    "noteTitle": "Minha Âncora Offline do Fim de Semana",
    "meterLabel": "Calma Basal da Atenção",
    "scriptTitle": "Combinado de Fim de Semana Consigo Mesmo",
    "stepsTitle": "3 Regras Realistas Para o Reset de 48 Horas Funcionar",
    "stickyTitle": "Quer ver como o excesso de telas impacta seu estresse geral?",
    "stickySub": "Faça grátis o Check-up de Estresse em 2 minutos",
    "stickyBtn": "Check Estresse →"
  },
  "de": {
    "title": "48h Realistischer Dopamin-Detox-Wochenendplaner | DopaBrain",
    "heroTitle": "48h Realistischer Dopamin-Detox-Wochenendplaner",
    "heroLead": "Schluss mit endlosem Scrollen ohne asketische Extreme: Bewerte 5 Reizüberflutungs-Treiber lokal und baue deinen umsetzbaren 48-Stunden-Erholungsplan.",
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
    "metaDesc": "Nach dem Wochenende erschöpfter als davor? Analysiere 5 Überstimulations-Fallen lokal für einen realistischen 48h-Reset mit analogen Alternativen.",
    "kicker": "AUFMERKSAMKEIT • 48H DOPAMIN-RESET",
    "chip1": "5 Reiz-Trigger",
    "chip2": "48h-Reset-Plan",
    "step1Badge": "SCHRITT 1 • ÜBERSTIMULATION BEWERTEN (1 = SELTEN, 5 = HÄUFIG)",
    "step1Title": "Welche Dopamin-Schleife kostet dich am Wochenende echte Erholung?",
    "step1Sub": "Alle Eingaben bleiben zu 100 % privat und lokal in deinem Browser.",
    "inputLabel": "Optional: Meine liebste analoge Ersatz-Aktivität für dieses Wochenende (100 % lokal):",
    "ctaBtn": "Meinen 48h-Wochenend-Reset bauen",
    "resultBadge": "SCHRITT 2 • DEIN NIEDRIGSCHWELLIGER ERHOLUNGSPLAN",
    "noteTitle": "Meine geplante Offline-Alternative",
    "meterLabel": "Dopamin-Baseline-Stabilität",
    "scriptTitle": "Start-Anker für Freitagabend 21:00 Uhr",
    "stepsTitle": "3 praktische Schritte für ein echtes Reset ohne Jo-Jo-Effekt",
    "stickyTitle": "Sanftes Brown Noise für 30 Minuten Lesen ohne Bildschirm gewünscht?",
    "stickySub": "Kostenlosen White-Noise-Mixer öffnen",
    "stickyBtn": "Fokus-Klang →"
  },
  "fr": {
    "title": "Planificateur Détox Dopamine Réaliste Week-end 48h | DopaBrain",
    "heroTitle": "Planificateur Détox Dopamine Week-end 48h",
    "heroLead": "Cassez le scroll infini sans austérité extrême : auditez 5 réflexes d’hyperstimulation en local pour retrouver un vrai repos en 48 heures.",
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
    "metaDesc": "Plus épuisé après le week-end qu’avant ? Évaluez 5 boucles d’hyperstimulation en local pour bâtir un protocole 48h réaliste avec alternatives analogiques.",
    "kicker": "RESET ATTENTIONNEL • DÉTOX DOPAMINE 48H",
    "chip1": "5 déclencheurs",
    "chip2": "Plan 48h concret",
    "step1Badge": "ÉTAPE 1 • ÉVALUER L’HYPERSTIMULATION (1 = RARE, 5 = FRÉQUENT)",
    "step1Title": "Quelle boucle de dopamine rapide sabote votre repos du week-end ?",
    "step1Sub": "Vos réponses restent 100 % locales dans votre navigateur.",
    "inputLabel": "Optionnel : Mon activité analogique gratifiante pour ce week-end (100 % local) :",
    "ctaBtn": "Générer mon plan week-end 48h",
    "resultBadge": "ÉTAPE 2 • VOTRE PROTOCOLE DE RÉCUPÉRATION DOUX",
    "noteTitle": "Mon alternative hors ligne choisie",
    "meterLabel": "Stabilité de base dopaminergique",
    "scriptTitle": "Règle d’ouverture vendredi 21h00",
    "stepsTitle": "3 gestes réalistes pour réussir votre week-end sans craquage",
    "stickyTitle": "Un bruit brun apaisant pour 30 min de lecture hors écran ?",
    "stickySub": "Ouvrir notre Mixeur Bruit Blanc gratuit",
    "stickyBtn": "Son calme →"
  },
  "ru": {
    "title": "Реалистичный план 48-часового дофаминового детокса | DopaBrain",
    "heroTitle": "Реалистичный план 48-часового дофаминового детокса",
    "heroLead": "Проверьте циклы перестимуляции и составьте комфортный план цифрового отдыха.",
    "back": "← Wellness Lab"
  },
  "hi": {
    "title": "48-घंटे का वास्तविक डोपामाइन डिटॉक्स प्लानर | DopaBrain",
    "heroTitle": "48-घंटे का वास्तविक डोपामाइन डिटॉक्स प्लानर",
    "heroLead": "अति-उत्तेजना की आदतों को जांचें और संतुलित ऑफलाइन सप्ताहांत योजना बनाएं।",
    "back": "← Wellness Lab"
  },
  "id": {
    "title": "Perencana Dopamine Detox Akhir Pekan 48 Jam | DopaBrain",
    "heroTitle": "Perencana Dopamine Detox Akhir Pekan 48 Jam",
    "heroLead": "Audit kebiasaan layar berlebih dan susun rencana reset akhir pekan yang realistis.",
    "back": "← Wellness Lab"
  },
  "tr": {
    "title": "48 Saatlik Gerçekçi Dopamin Detoksu Planlayıcı | DopaBrain",
    "heroTitle": "48 Saatlik Gerçekçi Dopamin Detoksu Planlayıcı",
    "heroLead": "Aşırı uyaran döngülerini inceleyin ve sürdürülebilir hafta sonu sıfırlaması kurun.",
    "back": "← Wellness Lab"
  }
};

  var AXES = [
  {
    "id": "short_video_loop",
    "en": "Infinite Short-Video Loop — Opening Shorts/Reels/TikTok for \"2 minutes\" and losing an hour",
    "ko": "쇼츠·릴스 무한 루프 — \"2분만\" 보려다 1시간이 훌쩍 사라짐",
    "zh": "“就再刷一条”变成连续1小时以上的短视频",
    "ja": "「あと1本だけ」でショート動画が1時間以上続く",
    "de": "„Nur noch ein Video“ wird zu über 1 Std. Shorts/Reels",
    "fr": "« Encore une vidéo » dérive en plus d’1h de formats courts",
    "es": "Bucle infinito de vídeo corto — Abrir Shorts/Reels/TikTok «2 minutos» y perder una hora",
    "pt": "Loop infinito de vídeo curto — Abrir Shorts/Reels/TikTok por «2 min» e perder 1 hora"
  },
  {
    "id": "morning_bed_scroll",
    "en": "First-5-Minute Bed Scroll — Checking feeds before getting out of bed",
    "ko": "기상 직후 침대 스크롤 — 눈 뜨자마자 피드부터 확인함",
    "zh": "起床后还在床上就直接滑手机15分钟以上",
    "ja": "朝起きてベッドの中で15分以上スマホを見る",
    "de": "Morgens im Bett vor dem Aufstehen >15 Min. scrollen",
    "fr": "Scroller au lit plus de 15 min avant même de se lever",
    "es": "Scroll en los primeros 5 min — Mirar redes antes siquiera de levantarte de la cama",
    "pt": "Scroll nos primeiros 5 min — Olhar redes na cama antes mesmo de pisar no chão"
  },
  {
    "id": "double_screen_habit",
    "en": "Second-Screen Restlessness — Scrolling phone while watching TV or eating",
    "ko": "멀티스크린 습관 — 밥 먹거나 영상 볼 때도 손에서 폰을 못 놓음",
    "zh": "看剧或听歌时必须同时刷手机“双屏刺激”",
    "ja": "動画を見ながらスマホも触る「ダブル画面」習慣",
    "de": "Zweitbildschirm-Gewohnheit (Serie schauen + Handy checken)",
    "fr": "Réflexe double écran (regarder une série en scrollant)",
    "es": "Inquietud de doble pantalla — Deslizar el móvil mientras ves series o comes",
    "pt": "Inquietação de duas telas — Rolar o celular enquanto assiste TV ou faz refeições"
  },
  {
    "id": "boredom_allergy",
    "en": "Zero Tolerance for Boredom — Reaching for a screen during every 30-second wait",
    "ko": "지루함 불내성 — 엘리베이터·신호 대기 30초도 화면 없이 못 견딤",
    "zh": "哪怕排队30秒无聊也要立刻掏出手机填满",
    "ja": "30秒の待ち時間・退屈にも耐えられずスマホを出す",
    "de": "Langeweile-Allergie (bei jeder 30-Sek.-Pause ans Handy)",
    "fr": "Intolérance à l’ennui (sortir le téléphone au moindre creux de 30s)",
    "es": "Cero tolerancia al aburrimiento — Agarrar la pantalla en cada espera de 30 segundos",
    "pt": "Zero tolerância ao tédio — Pegar a tela em qualquer fila ou pausa de 30 segundos"
  },
  {
    "id": "late_night_revenge",
    "en": "Revenge Bedtime Scrolling — Delaying sleep for mindless novelty",
    "ko": "보복성 취침 지연 — 피곤한데도 자극을 찾느라 잠을 미룸",
    "zh": "为了报复性熬夜补偿，睡前越困越继续刷屏幕",
    "ja": "リベンジ夜更かしで眠くても就寝前に見続ける",
    "de": "Revenge-Bedtime-Prokrastination trotz Müdigkeit spätabends",
    "fr": "Procrastination du coucher par vengeance tardive devant l’écran",
    "es": "Scroll nocturno de revancha — Retrasar el sueño buscando novedad sin sentido",
    "pt": "Scroll de vingança noturno — Atrasar o sono buscando novidade sem fim"
  }
];

  var TIERS = {
  "low": {
    "en": {
      "T": "High Stimulation Debt — Run a Structured 48-Hour Friction Reset",
      "D": "Behavioral neuroscience (Lembke, 2021) shows supernormal digital stimuli temporarily raise your pleasure threshold so ordinary reading, walks, and quiet hobbies feel flat. A 48-hour low-friction reset—paired with enjoyable analog swaps—restores calm curiosity fast.",
      "S": "\"I’m not punishing myself—I’m clearing noisy feeds for 48 hours so quiet life feels vivid again.\"",
      "L": [
        "Log out of short-video apps Friday 9 PM and switch phone display to Grayscale.",
        "Charge your phone outside the bedroom and use a cheap alarm clock.",
        "Fill Saturday morning with one enjoyable analog swap (walk, cafe paperback, cooking, or music)."
      ]
    },
    "ko": {
      "T": "과자극 부채 높음 — 물리적 마찰을 넣은 48시간 리셋이 딱 맞습니다",
      "D": "행동신경과학(Lembke, 2021)에 따르면 초정상 디지털 자극은 쾌락 역치를 높여 독서·산책 같은 평범한 즐거움을 밋밋하게 만듭니다. 극단적 단식 대신 즐거운 아날로그 대안을 채운 48시간 리셋이 감각을 빠르게 회복시킵니다.",
      "S": "\"나를 벌주는 게 아니라 48시간 소음을 비워 평범한 주말의 감각을 되찾는 중이다.\"",
      "L": [
        "금요일 밤 9시에 숏폼 앱 로그아웃 후 화면을 흑백(그레이스케일) 모드로 전환하세요.",
        "스마트폰은 침실 밖에서 충전하고 아침 기상은 별도 알람을 쓰세요.",
        "토요일 오전에 산책·종이책·요리·음악 등 즐거운 아날로그 일정을 먼저 채우세요."
      ]
    },
    "zh": {
      "T": "急需48小时低摩擦Reset模式",
      "D": "Lembke(2021)指出，连续超常刺激会短暂拉低基准满足感。别硬扛“完全断网”，先替换掉触发点。",
      "S": "“周五晚9点我开启屏幕灰度模式，周六上午先做90分钟纯线下享受，不碰信息流。”",
      "L": [
        "给高成瘾App设桌面隐藏文件夹并调灰度显示",
        "预先写好3个不用动脑就能开始的线下替代动作",
        "周六与周日上午各自保留2小时飞行模式散步或动手时间"
      ]
    },
    "ja": {
      "T": "今週末は48時間・低摩擦リセットが必須",
      "D": "レンブケ(2021)が示す通り、連続した過剰刺激は快感のベースラインを一時的に下げます。",
      "S": "「金曜21時にスマホをグレースケールにし、土曜朝は通知なしで90分のアナログ時間から始める。」",
      "L": [
        "金曜21時にグレースケール＋SNS一時ログアウトを設定",
        "考えずに始められるオフライン代替行動を3つ準備",
        "土曜・日曜の午前中に各2時間のオフライン散策や趣味枠を確保"
      ]
    },
    "de": {
      "T": "48h-Low-Friction-Reset empfohlen",
      "D": "Nach Lembke (2021) senken Dauerreize kurzfristig deine Grundzufriedenheit. Ersetze Reize statt asketisch zu leiden.",
      "S": "„Ab Freitag 21 Uhr geht mein Handy auf Graustufen; Samstagmorgen starte ich 90 Minuten komplett analog.“",
      "L": [
        "Handy ab Fr 21 Uhr auf Graustufen & Benachrichtigungen stumm",
        "3 einfache Offline-Alternativen griffbereit auf dem Tisch legen",
        "Sa & So vormittags je 2 Stunden bewusst ohne Feed einplanen"
      ]
    },
    "fr": {
      "T": "Reset 48h à faible friction recommandé",
      "D": "Selon Lembke (2021), la surstimulation continue abaisse le plaisir de base. Remplacez les réflexes plutôt que de tout interdire.",
      "S": "« Vendredi 21h, je passe le téléphone en niveaux de gris et je démarre samedi matin par 90 min hors ligne. »",
      "L": [
        "Activer les niveaux de gris dès vendredi 21h",
        "Préparer 3 activités analogiques prêtes sur la table",
        "Sanctuariser 2h sans flux samedi et dimanche matin"
      ]
    },
    "es": {
      "T": "Deuda alta de estímulos — Haz un reinicio de fricción estructurado de 48 horas",
      "D": "La neurociencia conductual (Lembke, 2021) muestra que estímulos digitales intensos suben temporalmente tu umbral de placer, volviendo planos paseos o lectura. 48 horas con fricción y sustitutos analógicos devuelven la curiosidad rápido.",
      "S": "«No me estoy castigando — solo limpio el ruido 48 horas para que la vida tranquila vuelva a sentirse vívida.»",
      "L": [
        "Cierra sesión en apps de vídeo corto el viernes a las 9 PM y pon la pantalla en Escala de Grises.",
        "Carga el teléfono fuera del dormitorio y usa un despertador simple.",
        "Llena el sábado por la mañana con un plan analógico grato (caminata, café con libro en papel, cocina o música)."
      ]
    },
    "pt": {
      "T": "Dívida alta de estímulos — Rode um reset estruturado de atrito por 48 horas",
      "D": "A neurociência comportamental (Lembke, 2021) mostra que estímulos digitais intensos elevam seu limiar de prazer, deixando passeios e leitura sem graça. Reduzir por 48h com trocas offline agradáveis restaura o prazer simples depressa.",
      "S": "«Não estou me punindo — estou silenciando feeds por 48 horas para a vida calma voltar a ter cor e gosto.»",
      "L": [
        "Saia da conta nos apps de vídeo curto na sexta às 21h e mude a tela para Escala de Cinza.",
        "Carregue o celular fora do quarto e use um despertador simples.",
        "Preencha a manhã de sábado com 1 atividade analógica gostosa (caminhada, café com livro, cozinhar ou música)."
      ]
    }
  },
  "mid": {
    "en": {
      "T": "Moderate Feed Creep — Apply Two Protected Screen-Free Windows",
      "D": "Your reward loops are manageable; carving out screen-free mornings and evenings resets focus without needing full abstinence.",
      "S": "\"No feeds before breakfast, no feeds after 10 PM.\"",
      "L": [
        "Keep phone in another room during Saturday & Sunday morning coffee.",
        "Delete infinite-scroll shortcuts from your home screen.",
        "Leave phone in your bag during walks so your mind can wander freely."
      ]
    },
    "ko": {
      "T": "중간 피드 침식 — 오전 2시간 + 취침 전 1시간 보호 구역부터 시작하세요",
      "D": "습관이 크게 무너지진 않았습니다. 주말 아침 첫 2시간과 잠들기 전 1시간만 화면 없이 지켜도 집중력이 뚜렷하게 살아납니다.",
      "S": "\"아침 식사 전 피드 금지, 밤 10시 이후 피드 금지.\"",
      "L": [
        "주말 아침 커피·식사 시간에는 폰을 다른 방에 두세요.",
        "홈 화면 첫 페이지에서 무한 스크롤 앱 아이콘을 치우세요.",
        "산책할 때는 폰을 가방 속에 넣어 두고 생각의 여백을 즐기세요."
      ]
    },
    "zh": {
      "T": "局部刺激习惯需要加装离线缓冲区",
      "D": "你平时自控不错，但特定时段（早醒、睡前、无聊等待）仍会被算法吸走精力。",
      "S": "“每天睡前1小时和周六日早晨前2小时，我只留物理书和茶水在手边。”",
      "L": [
        "手机固定停在卧室门外充电，换回普通闹钟",
        "把周末早晨第1小时设为“先出门/喝水再看屏”",
        "每周挑1个半天做纯无耳机散步练习耐受安静"
      ]
    },
    "ja": {
      "T": "特定時間帯の刺激トラップを遮断する段階",
      "D": "全体的には制御できていますが、起床直後や就寝前の隙間時間に刺激へ流れやすい状態です。",
      "S": "「就寝1時間前と週末の朝2時間はスマホを寝室の外に置き、本と飲み物だけを手元に置く。」",
      "L": [
        "充電場所を寝室の外に固定し目覚まし時計を使う",
        "週末の最初の90分を「画面ゼロ」で過ごす",
        "週1回はイヤホンなしの散歩で静けさを回復させる"
      ]
    },
    "de": {
      "T": "Gezielte Offline-Puffer für kritische Zeitfenster",
      "D": "Insgesamt stabil, aber Morgen- und Abendfenster ziehen dich noch in automatische Scroll-Schleifen.",
      "S": "„1 Stunde vor dem Schlafen und 2 Stunden am Wochenende morgens bleibt mein Handy im Flur.“",
      "L": [
        "Ladestation dauerhaft außerhalb des Schlafzimmers einrichten",
        "Erste 90 Minuten am Wochenende strikt ohne Feed starten",
        "Einmal pro Woche 20 Minuten ohne Kopfhörer spazieren"
      ]
    },
    "fr": {
      "T": "Fenêtres vulnérables à protéger par un tampon hors ligne",
      "D": "Bonne base globale, mais le réveil et la fin de soirée restent vulnérables aux algorithmes.",
      "S": "« 1h avant de dormir et 2h le week-end matin, le téléphone reste hors de la chambre. »",
      "L": [
        "Charger le téléphone hors de la chambre dès ce soir",
        "Passer les 90 premières minutes du samedi sans écran",
        "Faire une marche hebdomadaire de 20 min sans écouteurs"
      ]
    },
    "es": {
      "T": "Deriva moderada de pantallas — Protege dos ventanas fijas sin móvil",
      "D": "Tus hábitos son manejables; blindar mañanas y noches sin redes reinicia tu atención sin abstinencia rígida.",
      "S": "«Cero feeds antes del desayuno, cero feeds después de las 10 PM.»",
      "L": [
        "Deja el teléfono en otro cuarto durante el café de sábado y domingo.",
        "Quita accesos directos de scroll infinito de tu pantalla principal.",
        "Guarda el móvil en el bolso al caminar para dejar vagar la mente."
      ]
    },
    "pt": {
      "T": "Desvio moderado — Blinde duas janelas fixas livres de feed",
      "D": "Seus hábitos são controláveis; proteger manhãs e noites sem tela reinicia a atenção sem radicalismo.",
      "S": "«Zero feed antes do café da manhã, zero feed depois das 22h.»",
      "L": [
        "Deixe o celular em outro cômodo durante o café de sábado e domingo.",
        "Remova atalhos de rolagem infinita da primeira tela do aparelho.",
        "Guarde o telefone na bolsa durante caminhadas para a mente descansar."
      ]
    }
  },
  "high": {
    "en": {
      "T": "Healthy Digital Balance — Maintain Light Weekly Guardrails",
      "D": "Your baseline attention is steady. Keep one weekly offline morning to stay grounded and creative.",
      "S": "\"Protect one quiet offline morning every week.\"",
      "L": [
        "Keep notifications muted for non-human apps.",
        "Continue prioritizing real-world movement and conversations.",
        "Use short intentional timers whenever browsing social feeds."
      ]
    },
    "ko": {
      "T": "건강한 디지털 균형 — 가벼운 주말 아날로그 루틴만 유지하세요",
      "D": "주의력 기저선이 매우 안정적입니다. 주 1회 오프라인 오전 루틴만 유지해도 맑은 컨디션이 이어집니다.",
      "S": "\"매주 한 번, 조용한 오프라인 오전을 선물한다.\"",
      "L": [
        "사람이 보낸 메시지가 아닌 앱 알림은 계속 꺼 두세요.",
        "야외 움직임과 오프라인 대화를 우선순위로 유지하세요.",
        "피드를 볼 때는 짧은 의도적 타이머로 깔끔하게 마무리하세요."
      ]
    },
    "zh": {
      "T": "高自主注意力——保持温和的离线节律",
      "D": "你很少被被动信息流牵着走，大脑前额叶与多巴胺基线保持着健康的静息弹性。",
      "S": "“我按自己的节奏选择专注与休息，不被无限下拉菜单决定我的周末。”",
      "L": [
        "维持每周固定1个无日程离线上午",
        "把节省下来的时间投入到有明确完成感的手作或阅读",
        "遇到工作压力增大时优先恢复睡眠而非刷屏"
      ]
    },
    "ja": {
      "T": "高い注意自己決定力——安定したオフラインリズム",
      "D": "受動的なフィードに振り回されにくく、前頭前野の自己制御と報酬系が健やかに保たれています。",
      "S": "「アルゴリズムではなく、自分の意思で週末の過ごし方と休息を選べている。」",
      "L": [
        "週1回の「無予定・低画面モーニング」を維持する",
        "完了感が残る読書や趣味にオフライン時間を投資する",
        "忙しい週ほどスクリーン休息ではなく睡眠優先を守る"
      ]
    },
    "de": {
      "T": "Starke Aufmerksamkeits-Balance — ruhige Offline-Routine halten",
      "D": "Du lässt dich kaum von passiven Feeds treiben; dein Belohnungssystem reagiert gesund auf natürliche Reize.",
      "S": "„Ich wähle meine Erholung bewusst selbst statt endlos weiterzuscrollen.“",
      "L": [
        "Einen festen Offline-Vormittag pro Woche als Anker beibehalten",
        "Freie Zeit in greifbare Projekte mit echtem Abschluss stecken",
        "Bei Stresswochen zuerst Schlaf vor zusätzlicher Bildschirmzeit schützen"
      ]
    },
    "fr": {
      "T": "Attention souveraine — préservez votre rythme hors ligne",
      "D": "Vous résistez bien aux flux passifs et gardez une belle élasticité attentionnelle le week-end.",
      "S": "« Je choisis consciemment mes loisirs au lieu de subir un fil infini. »",
      "L": [
        "Conserver une matinée hebdomadaire sans écran ni programme",
        "Investir ce temps calme dans des activités à vraie satisfaction finale",
        "En semaine chargée, privilégier le sommeil à la compensation par écran"
      ]
    },
    "es": {
      "T": "Equilibrio digital sano — Mantén límites semanales ligeros",
      "D": "Tu atención basal es firme. Conserva una mañana offline cada semana para mantener claridad y creatividad.",
      "S": "«Protejo una mañana tranquila sin pantallas cada semana.»",
      "L": [
        "Mantén silenciadas notificaciones de apps no humanas.",
        "Sigue priorizando movimiento y charlas cara a cara.",
        "Usa temporizadores cortos cuando entres en redes con propósito."
      ]
    },
    "pt": {
      "T": "Equilíbrio digital saudável — Mantenha cercas leves semanais",
      "D": "Sua atenção basal está firme. Preserve uma manhã offline toda semana para criatividade e calma.",
      "S": "«Protejo uma manhã calma sem telas toda semana.»",
      "L": [
        "Mantenha silenciados os alertas de aplicativos não humanos.",
        "Continue priorizando movimento ao ar livre e conversas reais.",
        "Use timers curtos e conscientes ao abrir redes sociais."
      ]
    }
  }
};

  var STORAGE_KEY = "dopabrain_dopamine_detox_weekend_v1";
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
      window.gtag('event', "dopamine_detox_weekend_complete", {
        tool_slug: "dopamine-detox-weekend-planner",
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
      var shareUrl = "https://dopabrain.com/portal/tools/dopamine-detox-weekend-planner.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
      }
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute();
      var tObj = pickTier(res.tier);
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "dopamine-detox-weekend-planner",
        filename: "dopabrain-dopamine-detox-weekend-planner-card.png",
        badge: t('kicker'),
        headline: tObj.T,
        subtitle: t('meterLabel') + ': ' + res.pct + '%',
        metrics: [
          { label: t('cardIdxLabel') || 'Index', value: res.pct + '%' },
          { label: t('cardModeLabel') || 'Mode', value: res.band.toUpperCase() }
        ],
        quote: tObj.S,
        accent: "#8b5cf6",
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
