/* Attention Switching & Context-Shift Lab
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "Attention Switching & Context-Shift Lab | DopaBrain",
    "metaDesc": "Feeling mentally wiped out after jumping between meetings, chats, and deep tasks? Audit 5 context-switching traps locally and install a 60-second clean transition ritual.",
    "kicker": "EXECUTIVE AGILITY • CUT ATTENTION RESIDUE",
    "heroTitle": "Attention Switching & Context-Shift Lab",
    "heroLead": "Feeling mentally wiped out after jumping between meetings, chats, and deep tasks? Audit 5 context-switching traps locally and install a 60-second clean transition ritual.",
    "chip1": "5 Switching Traps",
    "chip2": "60s Transition Reset",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • AUDIT YOUR TASK-SWITCHING FRICTION (1 = SMOOTH, 5 = SEVERE)",
    "step1Title": "Where is attention residue costing you the most energy today?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: The clean \"parking note\" I will write before my next switch (100% local):",
    "ctaBtn": "Build Clean Transition Protocol",
    "resultBadge": "STEP 2 • YOUR CONTEXT-SWITCH RECOVERY PLAN",
    "noteTitle": "My Next Clean Parking Note",
    "meterLabel": "Attention Continuity Score",
    "scriptTitle": "Boundary Line for Protecting Focus Blocks",
    "stepsTitle": "3 Steps to Clear Attention Residue Fast",
    "stickyTitle": "Want a 5-minute cognitive agility warm-up?",
    "stickySub": "Build a tailored memory, logic & reaction drill plan",
    "stickyBtn": "Brain Workout →",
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
    "title": "주의 전환·컨텍스트 스위칭 회복 랩 | DopaBrain",
    "metaDesc": "회의·메신저·실무를 오가다 하루가 금방 방전되나요? 5가지 컨텍스트 스위칭 피로 원인을 점검하고 60초 깔끔한 전환 루틴을 만드세요.",
    "kicker": "전환 피로 해소 · 주의력 민첩성 랩",
    "heroTitle": "주의 전환·컨텍스트 스위칭 회복 랩",
    "heroLead": "회의·메신저·실무를 오가다 하루가 금방 방전되나요? 5가지 컨텍스트 스위칭 피로 원인을 점검하고 60초 깔끔한 전환 루틴을 만드세요.",
    "chip1": "5가지 전환 함정",
    "chip2": "60초 전환 리셋",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 작업 전환 마찰 점검 (1 = 원활함, 5 = 매우 심함)",
    "step1Title": "오늘 주의 잔여물(Attention Residue)이 가장 크게 쌓이는 지점은?",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
    "inputLabel": "선택: 다음 작업 전환 직전에 남길 1줄 마무리 메모 (100% 로컬):",
    "ctaBtn": "깔끔한 작업 전환 프로토콜 생성",
    "resultBadge": "2단계 • 컨텍스트 스위칭 회복 플랜",
    "noteTitle": "나의 다음 작업 전환 1줄 메모",
    "meterLabel": "주의력 연속성 지수",
    "scriptTitle": "집중 블록을 지키는 안내 문구",
    "stepsTitle": "전환 피로를 빠르게 비우는 3단계",
    "stickyTitle": "5분 두뇌 민첩성 워밍업 루틴을 만들어 볼까요?",
    "stickySub": "현재 컨디션에 맞는 기억·논리·반응 조합 추천",
    "stickyBtn": "두뇌 루틴 →",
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
    "title": "注意力切换与上下文转换恢复室 | DopaBrain",
    "heroTitle": "注意力切换与上下文转换恢复室",
    "heroLead": "在会议、群聊和重点工作之间不停切换，忙了一天却头昏脑胀？本地排查 5 大切换消耗点，建立 60 秒“关闭与停泊”换挡习惯。",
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
    "metaDesc": "在会议、聊天和实务间来回切换后精疲力竭？本地排查 5 大上下文切换陷阱，安装一套 60 秒干净收尾与换挡仪式。",
    "kicker": "执行灵活性 • 清除注意力残留",
    "chip1": "5 大切换陷阱",
    "chip2": "60 秒换挡重启",
    "step1Badge": "第 1 步 • 评估任务切换摩擦（1 = 顺畅，5 = 严重）",
    "step1Title": "今天你的注意力残留（Attention Residue）最常积压在哪里？",
    "step1Sub": "所有评分与备注均保存在本地浏览器，不上传至任何服务器。",
    "inputLabel": "选填：下次切换任务前我准备写下的一句“收尾停泊便签”（100% 本地）：",
    "ctaBtn": "生成干净切换协议",
    "resultBadge": "第 2 步 • 你的上下文切换恢复计划",
    "noteTitle": "我的下一句“停泊”收尾便签",
    "meterLabel": "注意力连续性指数",
    "scriptTitle": "保护专注时段的工作沟通话术",
    "stepsTitle": "3 步快速清零注意力残留",
    "stickyTitle": "想做一套 5 分钟大脑敏捷热身吗？",
    "stickySub": "定制记忆、逻辑与反应组合的轻量训练计划",
    "stickyBtn": "脑力热身 →"
  },
  "ja": {
    "title": "注意切替・タスクスイッチ回復ラボ | DopaBrain",
    "heroTitle": "注意切替・タスクスイッチ回復ラボ",
    "heroLead": "会議やチャットの合間に実務をこなして頭がクタクタですか？5つの切り替え摩擦を点検し、60秒で頭をリセットする「停止＆メモ」儀式を導入しましょう。",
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
    "metaDesc": "会議・チャット・実務を行き来して夕方ぐったりしていませんか？コンテキストスイッチの5つの罠を点検し、60秒の綺麗な切り替え習慣を作ります。",
    "kicker": "実行柔軟性 • 注意残留をカット",
    "chip1": "5つの切替トラップ",
    "chip2": "60秒リセット儀式",
    "step1Badge": "STEP 1 • タスク切替の摩擦を点検（1 = スムーズ、5 = 重い）",
    "step1Title": "今日、注意の残留（Attention Residue）が最も溜まっている場面は？",
    "step1Sub": "回答とメモはブラウザ内のみに保存され、外部には送信されません。",
    "inputLabel": "任意：次の切替直前に書く1行の再開メモ（100% ローカル）：",
    "ctaBtn": "クリーン切替プロトコル作成",
    "resultBadge": "STEP 2 • コンテキスト切替リカバリー計画",
    "noteTitle": "次の切替前の1行再開メモ",
    "meterLabel": "注意の連続性スコア",
    "scriptTitle": "集中ブロックを守る丁寧な境界メッセージ",
    "stepsTitle": "注意残留を素早く手放す 3 ステップ",
    "stickyTitle": "5分の認知アジリティ・ウォームアップを試しますか？",
    "stickySub": "記憶・論理・反応を組み合わせた脳トレーニング計画を作成",
    "stickyBtn": "脳トレ設計 →"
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
    "title": "Laboratorio de Cambio de Atención y Transición Limpia | DopaBrain",
    "heroTitle": "Laboratorio de Cambio de Atención y Contexto",
    "heroLead": "¿Agotado mentalmente después de saltar entre reuniones, chats y trabajo profundo? Audita 5 fugas por cambio de contexto en local e instala un cierre limpio de 60 segundos.",
    "metaDesc": "¿Agotado tras saltar entre reuniones, chats y tareas profundas? Audita 5 trampas de cambio de contexto en local e instala un ritual de transición de 60 segundos.",
    "kicker": "AGILIDAD EJECUTIVA • REDUCE EL RESIDUO ATENCIONAL",
    "chip1": "5 Fugas de Contexto",
    "chip2": "Pausa de 60s",
    "chip3": "100 % Privado (Local)",
    "step1Badge": "PASO 1 • EVALÚA TU FRICCIÓN AL CAMBIAR DE TAREA (1 = FLUIDO, 5 = SEVERO)",
    "step1Title": "¿Dónde te está costando más energía el residuo atencional hoy?",
    "step1Sub": "Tus respuestas permanecen 100 % privadas en tu navegador; nada sale de tu equipo.",
    "inputLabel": "Opcional: La nota breve de \"estacionamiento\" que escribiré antes de mi próximo cambio (100 % local):",
    "ctaBtn": "Crear Protocolo de Transición Limpia",
    "resultBadge": "PASO 2 • TU PLAN ANTI-FATIGA POR CAMBIO DE CONTEXTO",
    "noteTitle": "Mi Nota de Estacionamiento Limpio",
    "meterLabel": "Índice de Continuidad Atencional",
    "scriptTitle": "Límite para Proteger tus Bloques de Enfoque",
    "stepsTitle": "3 Pasos para Limpiar el Residuo Mental Rápido",
    "stickyTitle": "¿Quieres un calentamiento cognitivo de 5 minutos?",
    "stickySub": "Crea una rutina rápida de memoria, lógica y agilidad mental",
    "stickyBtn": "Entreno Mental →"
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
    "title": "Laboratório de Troca de Atenção e Contexto | DopaBrain",
    "heroTitle": "Laboratório de Troca de Atenção e Mudança de Contexto",
    "heroLead": "Sentindo exaustão mental após alternar entre reuniões, mensagens e foco profundo? Audite 5 armadilhas localmente e crie um ritual de transição de 60 segundos.",
    "metaDesc": "Esgotado depois de pular entre reuniões, chats e tarefas profundas? Audite 5 armadilhas de troca de contexto localmente e instale uma transição limpa de 60 segundos.",
    "kicker": "AGILIDADE EXECUTIVA • CORTE O RESÍDUO DE ATENÇÃO",
    "chip1": "5 Armadilhas de Troca",
    "chip2": "Transição de 60s",
    "chip3": "100 % Privado (Local)",
    "step1Badge": "PASSO 1 • AVALIE O ATRITO AO TROCAR DE TAREFA (1 = SUAVE, 5 = SEVERO)",
    "step1Title": "Onde o resíduo de atenção está consumindo mais energia hoje?",
    "step1Sub": "Suas respostas ficam 100 % privadas no navegador; nenhum dado pessoal sai daqui.",
    "inputLabel": "Opcional: A nota curta de \"estacionamento\" que escreverei antes da próxima troca (100 % local):",
    "ctaBtn": "Montar Protocolo de Transição Limpa",
    "resultBadge": "PASSO 2 • SEU PLANO DE RECUPERAÇÃO ENTRE CONTEXTOS",
    "noteTitle": "Minha Próxima Nota de Estacionamento Limpo",
    "meterLabel": "Índice de Continuidade da Atenção",
    "scriptTitle": "Frase de Limite para Proteger Blocos de Foco",
    "stepsTitle": "3 Passos para Limpar o Resíduo Mental Rapidamente",
    "stickyTitle": "Quer um aquecimento cognitivo de 5 minutos?",
    "stickySub": "Monte um treino sob medida de memória, lógica e atenção",
    "stickyBtn": "Treino Cerebral →"
  },
  "de": {
    "title": "Aufmerksamkeits- & Kontextwechsel-Labor | DopaBrain",
    "heroTitle": "Aufmerksamkeits- & Kontextwechsel-Labor",
    "heroLead": "Geistig erschöpft vom ständigen Springen zwischen Calls, Chats und Detailarbeit? Bewerte 5 Kontextwechsel-Fallen lokal und installiere einen 60-Sekunden-Übergang.",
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
    "metaDesc": "Ausgebrannt vom Hin- und Herspringen zwischen Meetings, Chats und Aufgaben? Prüfe 5 Wechsel-Fallen lokal und installiere ein klares 60-Sekunden-Übergangsritual.",
    "kicker": "EXEKUTIVE AGILITÄT • FOKUSRÜCKSTAND SENKEN",
    "chip1": "5 Wechsel-Fallen",
    "chip2": "60-Sek-Übergang",
    "step1Badge": "SCHRITT 1 • WECHSELREIBUNG PRÜFEN (1 = GLATT, 5 = STARK)",
    "step1Title": "Wo kostet dich „Attention Residue“ heute am meisten Energie?",
    "step1Sub": "Alle Antworten bleiben zu 100 % lokal in deinem Browser.",
    "inputLabel": "Optional: Meine kurze „Parknotiz“ vor dem nächsten Aufgabenwechsel (100 % lokal):",
    "ctaBtn": "Sauberes Wechselprotokoll erstellen",
    "resultBadge": "SCHRITT 2 • DEIN KONTEXTWECHSEL-ERHOLUNGSPLAN",
    "noteTitle": "Meine nächste klare Parknotiz",
    "meterLabel": "Kontinuitäts-Score der Aufmerksamkeit",
    "scriptTitle": "Klare Ansage zum Schutz von Fokusblöcken",
    "stepsTitle": "3 Schritte gegen gedanklichen Rückstand beim Wechsel",
    "stickyTitle": "Lust auf ein 5-Minuten-Warm-up für geistige Wendigkeit?",
    "stickySub": "Erstelle deinen maßgeschneiderten Gedächtnis-, Logik- & Reaktionsplan",
    "stickyBtn": "Gehirn-Workout →"
  },
  "fr": {
    "title": "Labo Agilité Attentionnelle & Changement de Tâche | DopaBrain",
    "heroTitle": "Labo Agilité Attentionnelle & Contexte",
    "heroLead": "Vidé(e) à force de sauter entre appels, messages et tâches de fond ? Repérez 5 pièges de bascule en local et installez un rituel de transition net de 60 secondes.",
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
    "metaDesc": "Épuisé(e) par les allers-retours entre réunions, chats et dossiers ? Identifiez 5 pièges du multitâche en local et installez un sas de transition net de 60 s.",
    "kicker": "AGILITÉ EXÉCUTIVE • ZÉRO RÉSIDU",
    "chip1": "5 pièges évalués",
    "chip2": "Sas de 60 secondes",
    "step1Badge": "ÉTAPE 1 • ÉVALUER LA FRICTION DE BASCULE (1 = FLUIDE, 5 = FORTE)",
    "step1Title": "Où le résidu d’attention vous coûte-t-il le plus d’énergie aujourd’hui ?",
    "step1Sub": "Vos réponses restent 100 % locales dans votre navigateur, sans aucun envoi.",
    "inputLabel": "Optionnel : La note de reprise en 1 ligne avant ma prochaine bascule (100 % local) :",
    "ctaBtn": "Créer mon protocole de transition",
    "resultBadge": "ÉTAPE 2 • VOTRE PLAN DE RÉCUPÉRATION ENTRE TÂCHES",
    "noteTitle": "Ma prochaine note claire de mise en pause",
    "meterLabel": "Score de continuité attentionnelle",
    "scriptTitle": "Formule de limite pour protéger vos blocs focus",
    "stepsTitle": "3 étapes pour effacer vite le résidu attentionnel",
    "stickyTitle": "Envie d’un échauffement cognitif de 5 minutes ?",
    "stickySub": "Créez une routine sur mesure mémoire, logique et réactivité",
    "stickyBtn": "Brain Workout →"
  },
  "ru": {
    "title": "Лаборатория переключения внимания | DopaBrain",
    "heroTitle": "Лаборатория переключения внимания",
    "heroLead": "Найдите 5 ловушек многозадачности и настройте 60-секундный чистый переход между делами.",
    "back": "← Wellness Lab"
  },
  "hi": {
    "title": "अटेंशन स्विचिंग व कॉन्टेक्स्ट-शिफ्ट लैब | DopaBrain",
    "heroTitle": "अटेंशन स्विचिंग व कॉन्टेक्स्ट-शिफ्ट लैब",
    "heroLead": "5 मल्टीटास्किंग बाधाएं पहचानें और 60-सेकंड का साफ ट्रांजिशन रिचुअल बनाएं।",
    "back": "← Wellness Lab"
  },
  "id": {
    "title": "Lab Pemulihan Perpindahan Fokus | DopaBrain",
    "heroTitle": "Lab Pemulihan Perpindahan Fokus",
    "heroLead": "Audit 5 jebakan multitasking dan pasang ritual transisi fokus 60 detik yang bersih.",
    "back": "← Wellness Lab"
  },
  "tr": {
    "title": "Dikkat Geçişi ve Bağlam Değişimi Labı | DopaBrain",
    "heroTitle": "Dikkat Geçişi ve Bağlam Değişimi Labı",
    "heroLead": "5 çoklu görev tuzağını analiz edin ve 60 saniyelik temiz geçiş rutini kurun.",
    "back": "← Wellness Lab"
  }
};

  var AXES = [
  {
    "id": "chat_ping_loop",
    "en": "Instant-Reply Reflex — Dropping deep work every time a message badge appears",
    "ko": "즉각 답장 반사 — 메신저 배지가 뜰 때마다 하던 일을 멈추고 확인",
    "zh": "秒回消息反射 — 一看到聊天红点就立刻放下深度工作去点开",
    "ja": "即レス反射 — 通知バッジが出るたびに深い作業を止めて返信してしまう",
    "de": "Sofort-Antwort-Reflex — Deep Work für jede neue Chat-Meldung abbrechen",
    "fr": "Réflexe de réponse instantanée — Lâcher le travail profond à chaque notification",
    "es": "Reflejo de respuesta inmediata — Soltar trabajo profundo cada vez que suena un mensaje",
    "pt": "Reflexo de resposta imediata — Largar foco profundo sempre que surge uma notificação"
  },
  {
    "id": "back_to_back",
    "en": "Zero-Buffer Meetings — Jumping straight from one call into another task with no pause",
    "ko": "완충 없는 연속 회의 — 숨 돌릴 틈 없이 회의 직후 바로 다음 업무 투입",
    "zh": "零缓冲连续会议 — 一场会议结束零间隔直接切入下一项工作",
    "ja": "バッファなしの連続会議 — 通話直後に一息つかず次のタスクへ飛び込む",
    "de": "Pausenlose Meetings — Ohne Luft zu holen von Call zu Aufgabe springen",
    "fr": "Réunions enchaînées sans sas — Passer d’un appel au dossier suivant sans souffler",
    "es": "Reuniones sin respiro — Saltar directo de una llamada a otra tarea sin pausa de transición",
    "pt": "Reuniões coladas sem pausa — Pular de uma chamada direto para outra tarefa sem respiro"
  },
  {
    "id": "unfinished_exit",
    "en": "Abrupt Task Exits — Leaving tasks mid-sentence without writing a 1-line resume note",
    "ko": "미완성 이탈 — 다음 재개 지점을 적지 않고 급하게 다른 일로 이동",
    "zh": "仓促半途离开 — 做一半被叫走，却没写 1 句话记录“接下来做到哪”",
    "ja": "未完了のまま離脱 — 再開用1行メモを残さず別の仕事へ急いで移る",
    "de": "Abrupter Aufgabenausstieg — Mitten im Satz wechseln ohne 1-Zeilen-Notiz",
    "fr": "Sortie de tâche brutale — Quitter en plein milieu sans noter la prochaine étape",
    "es": "Salidas abruptas — Dejar una tarea a mitad de frase sin anotar una línea de reanudación",
    "pt": "Saídas abruptas — Largar tarefas no meio sem deixar uma linha de retomada"
  },
  {
    "id": "dual_screen",
    "en": "Split-Screen Multitasking — Keeping video, feed, or inbox open beside primary work",
    "ko": "분할 화면 멀티태스킹 — 메인 작업 옆에 영상·피드·받은편지함 상시 노출",
    "zh": "分屏多线程 — 主工作窗口旁边一直开着视频、资讯或邮箱",
    "ja": "マルチ画面並行 — メイン作業の横に動画・SNS・受信箱を開きっぱなし",
    "de": "Split-Screen-Multitasking — Video, Feed oder Postfach dauerhaft neben der Arbeit offen",
    "fr": "Multitâche multi-fenêtres — Vidéo, fil ou boîte mail ouverts à côté du travail",
    "es": "Multitarea en pantalla dividida — Tener vídeo, feed o bandeja abiertos junto al trabajo",
    "pt": "Multitarefa em tela dividida — Manter vídeo, feed ou caixa de entrada abertos ao lado"
  },
  {
    "id": "micro_checks",
    "en": "Boredom Micro-Switches — Reflexively opening a new tab whenever a task feels hard",
    "ko": "지루함 탭 전환 — 조금 막힐 때마다 무의식적으로 새 탭이나 폰을 엶",
    "zh": "遇阻微切换 — 刚觉得有点难或无聊就下意识切标签页/拿手机",
    "ja": "退屈タブ切替 — 少し詰まるたび無意識に別タブやスマホを開いてしまう",
    "de": "Langeweile-Mikrowechsel — Reflexhaft einen neuen Tab öffnen, sobald es zäh wird",
    "fr": "Micro-fuites d’ennui — Ouvrir un autre onglet dès qu’une tâche demande un effort",
    "es": "Micro-cambios por tedio — Abrir una pestaña nueva en cuanto una tarea cuesta un poco",
    "pt": "Microtrocas por tédio — Abrir nova aba por reflexo sempre que uma tarefa fica difícil"
  }
];

  var TIERS = {
  "low": {
    "en": {
      "T": "High Switching Tax — Install a 60-Second \"Close & Park\" Buffer",
      "D": "Frequent micro-switches force your prefrontal cortex to reload rules repeatedly. A 60-second parking note cuts residual mental drag before entering the next block.",
      "S": "\"I am stepping into a 45-minute focus block and will batch replies at the top of the hour.\"",
      "L": [
        "Before switching, write 1 sentence: \"Next tiny action when I return is ___.\"",
        "Physically stand or exhale slowly for 30 seconds to mark a clean mental boundary.",
        "Group similar small tasks (emails, approvals, admin) into two fixed batch windows today."
      ]
    },
    "ko": {
      "T": "전환 비용 과다 — 60초 \"닫고 주차하기\" 완충 루틴이 필요합니다",
      "D": "잦은 미세 전환은 전전두엽이 규칙을 반복해서 다시 불러오게 만들어 피로를 키웁니다. 60초 마무리 메모만으로도 다음 몰입 진입 속도가 빨라집니다.",
      "S": "\"45분 집중 작업 중입니다. 정각에 메시지 확인 후 차례로 답변드릴게요.\"",
      "L": [
        "작업을 바꾸기 직전 \"돌아와서 할 첫 1단계\"를 한 문장으로 적어두세요.",
        "30초간 자리에서 일어나거나 길게 내쉬며 뇌에 전환 신호를 주세요.",
        "메일·승인·단순 업무는 오늘 고정된 2개 배치 시간대에 몰아서 처리하세요."
      ]
    },
    "zh": {
      "T": "切换税过重 — 安装一个 60 秒“闭合与停泊”缓冲动作",
      "D": "高频微切换会迫使前额叶反复重新加载规则与上下文。哪怕只花 60 秒写一句“停泊便签”，也能大幅减少进入下一件事时的卡顿感。",
      "S": "“我现在进入 45 分钟专注时段，会在整点统一查看并依次回复消息。”",
      "L": [
        "切换前写一句：“我回来后的最小第一步是 ___。”",
        "起身站立或缓慢呼气 30 秒，给大脑一个清晰的换挡边界。",
        "把同类小事务（邮件、审批、杂项）打包到今天固定的两个时段统一处理。"
      ]
    },
    "ja": {
      "T": "切替コスト過大 — 60秒の「閉じて預ける」緩衝ルーティンを入れよう",
      "D": "細かな往復は前頭葉に毎回ルールの再読み込みを強います。次の仕事へ移る前に60秒で再開メモを残すだけで、次の集中への立ち上がりが格段に速くなります。",
      "S": "「45分の集中作業に入ります。毎時00分にメッセージを確認して順次お返事します。」",
      "L": [
        "切り替える前に1文だけ書く：「戻ったときの最初の一歩は ___」。",
        "30秒立ち上がるか長く息を吐き、脳に明確な区切りを知らせる。",
        "メール・承認・雑務は今日決めた2回のバッチ時間帯にまとめて処理する。"
      ]
    },
    "de": {
      "T": "Hohe Wechsel-Steuer — 60-Sekunden-„Schließen & Parken“-Puffer installieren",
      "D": "Ständige Mikrowechsel zwingen den präfrontalen Kortex, Regeln immer wieder neu zu laden. Eine 60-Sekunden-Parknotiz reduziert diese mentale Trägheit spürbar.",
      "S": "„Ich bin jetzt 45 Minuten im Fokusblock und beantworte Nachrichten gebündelt zur vollen Stunde.“",
      "L": [
        "Notiere vor jedem Wechsel einen Satz: „Mein erster Mini-Schritt bei Rückkehr ist ___.“",
        "Stehe 30 Sekunden kurz auf oder atme tief aus, um mental einen sauberen Cut zu setzen.",
        "Bündele ähnliche Kleinaufgaben heute in zwei festen Sammelblöcken."
      ]
    },
    "fr": {
      "T": "Taxe de bascule élevée — Installez un sas « Fermer & Garer » de 60 s",
      "D": "Les micro-basculements forcent le cortex préfrontal à recharger sans cesse les règles. Poser une note de 60 secondes coupe nettement la traînée mentale.",
      "S": "« Je passe en bloc de concentration de 45 min ; je traiterai les messages groupés à l’heure pile. »",
      "L": [
        "Avant de changer, écrivez 1 phrase : « Au retour, ma toute petite étape est ___. »",
        "Levez-vous ou expirez lentement 30 s pour marquer une frontière mentale nette.",
        "Regroupez petites tâches et mails dans deux plages dédiées aujourd’hui."
      ]
    },
    "es": {
      "T": "Alto impuesto por cambios — Instala un margen de 60s \"Cerrar y Estacionar\"",
      "D": "Los micro-cambios obligan a tu corteza prefrontal a recargar reglas una y otra vez. Una nota de estacionamiento de 60 segundos reduce el arrastre residual antes del siguiente bloque.",
      "S": "«Entro a un bloque de enfoque de 45 minutos y responderé mensajes en bloque al terminar la hora.»",
      "L": [
        "Antes de cambiar, escribe 1 frase: \"Mi siguiente micro-acción al volver es ___.\"",
        "Ponte de pie o exhala lento durante 30 segundos para marcar un límite mental limpio.",
        "Agrupa tareas breves similares (correos, aprobaciones, trámites) en dos ventanas fijas hoy."
      ]
    },
    "pt": {
      "T": "Alta taxa por troca de contexto — Instale 60s de \"Fechar e Estacionar\"",
      "D": "Microtrocas frequentes forçam o córtex pré-frontal a recarregar regras repetidamente. Uma nota de estacionamento de 60 segundos reduz o arrasto mental antes do próximo bloco.",
      "S": "«Vou entrar em um bloco focado de 45 minutos e responder mensagens em lote na virada da hora.»",
      "L": [
        "Antes de trocar, escreva 1 frase: \"Minha próxima microação ao voltar é ___.\"",
        "Levante-se ou solte o ar devagar por 30 segundos para criar um marco claro entre tarefas.",
        "Agrupe tarefas leves semelhantes (e-mails, aprovações, admin) em duas janelas fixas hoje."
      ]
    }
  },
  "mid": {
    "en": {
      "T": "Moderate Switching Friction — Batch Reactive Checks Twice Daily",
      "D": "Your focus base is workable, and batching reactive communications will recover noticeable mental stamina by late afternoon.",
      "S": "\"Batching my messages lets me respond more thoughtfully while protecting deep work.\"",
      "L": [
        "Mute non-urgent chat channels during your next 30-minute work sprint.",
        "Keep only one active task visible on screen at a time.",
        "Use a 2-minute buffer after every meeting to capture decisions before switching."
      ]
    },
    "ko": {
      "T": "중간 전환 마찰 — 알림 확인을 하루 2~3회로 묶어보세요",
      "D": "기본 집중력은 양호합니다. 수동적인 알림 확인만 묶어두어도 오후 피로가 눈에 띄게 줄어듭니다.",
      "S": "\"메시지를 모아서 확인하면 집중도 지키고 더 성실하게 답변할 수 있어.\"",
      "L": [
        "다음 30분 스프린트 동안 비긴급 채팅 알림을 잠시 음소거하세요.",
        "화면에는 현재 진행 중인 작업 창 하나만 띄워두세요.",
        "회의 직후 2분만 투자해 결정 사항을 정리한 뒤 다음 업무로 넘어가세요."
      ]
    },
    "zh": {
      "T": "中度切换摩擦 — 每天把被动消息回复合并成 2 次批处理",
      "D": "你的专注底座尚可，只要把碎片化的消息查看打包集中，到下午精力就能明显多留一大截。",
      "S": "“集中成批看消息既能保护深度学习工作，又能让我回复得更周全。”",
      "L": [
        "在下一个 30 分钟工作冲刺里先把非紧急群聊静音。",
        "屏幕上同一时刻只保留当前正在做的那一个任务窗口。",
        "每场会议后留 2 分钟快速整理结论，再进入下一项。"
      ]
    },
    "ja": {
      "T": "中程度の切替摩擦 — 返信確認を1日2〜3回にまとめよう",
      "D": "基礎集中力は安定しています。受け身の通知確認をバッチ化するだけで夕方の余裕が大きく回復します。",
      "S": "「メッセージをまとめて確認することで、集中も守りつつより丁寧に返信できます。」",
      "L": [
        "次の30分スプリント中は緊急でないチャット通知を一時ミュートする。",
        "画面上には今取り組んでいる作業ウィンドウ1つだけを表示する。",
        "会議直後の2分で決定事項をメモしてから次の業務へ移る。"
      ]
    },
    "de": {
      "T": "Mittlere Wechselreibung — Reaktive Checks zweimal täglich bündeln",
      "D": "Deine Basis ist gut – durch das Bündeln reaktiver Nachrichten gewinnst du am späten Nachmittag spürbar Ausdauer zurück.",
      "S": "„Wenn ich Nachrichten bündele, antworte ich durchdachter und schütze echte Arbeitsblöcke.“",
      "L": [
        "Schalte unkritische Chats für deinen nächsten 30-Minuten-Sprint stumm.",
        "Halte jeweils nur eine aktive Aufgabe sichtbar auf dem Bildschirm.",
        "Nutze nach jedem Meeting 2 Minuten Puffer für Ergebnisse vor dem Wechsel."
      ]
    },
    "fr": {
      "T": "Friction modérée — Groupez vos réponses deux fois par jour",
      "D": "Votre base est solide ; regrouper les communications réactives vous rendra vite une vraie endurance en fin d’après-midi.",
      "S": "« Traiter mes messages par lots me permet de répondre avec plus de soin tout en protégeant mon travail de fond. »",
      "L": [
        "Coupez les canaux non urgents pendant votre prochain sprint de 30 minutes.",
        "N’affichez qu’une seule tâche active à la fois à l’écran.",
        "Prenez 2 minutes après chaque réunion pour noter les décisions avant de basculer."
      ]
    },
    "es": {
      "T": "Fricción moderada — Agrupa revisiones reactivas dos veces al día",
      "D": "Tu base de enfoque es sólida; agrupar mensajes reactivos recuperará notable claridad mental hacia la tarde.",
      "S": "«Agrupar mis mensajes me permite responder mejor y proteger el trabajo profundo.»",
      "L": [
        "Silencia canales de chat no urgentes en tu próximo sprint de 30 minutos.",
        "Deja visible en pantalla una sola tarea activa a la vez.",
        "Usa 2 minutos tras cada reunión para capturar decisiones antes de pasar a otra cosa."
      ]
    },
    "pt": {
      "T": "Atrito moderado de transição — Agrupe checagens reativas duas vezes ao dia",
      "D": "Sua base de foco é funcional; concentrar respostas em horários fixos vai devolver fôlego visível no fim da tarde.",
      "S": "«Responder em blocos me ajuda a dar retornos melhores sem quebrar meu foco profundo.»",
      "L": [
        "Silencie canais não urgentes durante seu próximo bloco de trabalho de 30 minutos.",
        "Deixe visível na tela apenas uma tarefa ativa por vez.",
        "Reserve 2 minutos após cada reunião para registrar decisões antes de trocar de assunto."
      ]
    }
  },
  "high": {
    "en": {
      "T": "Strong Executive Continuity — Sustain Your Clean Focus Cadence",
      "D": "You are minimizing attention residue effectively. Keep protecting clean starts and intentional recovery pauses between cognitive modes.",
      "S": "\"Clear transitions keep my focus sharp and my evenings lighter.\"",
      "L": [
        "Reserve your cleanest focus window for strategic work.",
        "Keep a brief end-of-day shutdown note so tomorrow opens smoothly.",
        "Take a 5-minute eyes-off-screen reset every 60–90 minutes."
      ]
    },
    "ko": {
      "T": "우수한 주의력 연속성 — 깔끔한 작업 전환 리듬을 유지하세요",
      "D": "주의 잔여물을 잘 관리하고 계십니다. 작업 간 깔끔한 시작과 의도적인 짧은 휴식 리듬을 계속 지켜나가세요.",
      "S": "\"깔끔한 작업 전환 덕분에 낮의 몰입은 깊어지고 저녁은 더 가벼워진다.\"",
      "L": [
        "가장 맑은 집중 시간대를 핵심 전략 업무에 우선 배정하세요.",
        "퇴근 전 1줄 마감 메모로 내일 시작을 가볍게 만드세요.",
        "60~90분마다 화면에서 눈을 떼는 5분 휴식을 유지하세요."
      ]
    },
    "zh": {
      "T": "高执行连续性 — 继续守住清爽的任务切换节奏",
      "D": "你把注意力残留控制得很好。继续坚持干净开局与模式之间短暂停顿的节律。",
      "S": "“清晰的切换边界让白天更专注、夜晚也更轻松。”",
      "L": [
        "把每天最清醒的窗口留给战略型高价值工作。",
        "下班前留一句收尾便签，让明天开局丝滑无缝。",
        "每 60～90 分钟坚持 5 分钟离开屏幕的休整。"
      ]
    },
    "ja": {
      "T": "高い実行連続性 — クリーンな切替リズムを維持しよう",
      "D": "注意残留をとても上手に抑えられています。潔いスタートとモード間の短い回復休止を続けましょう。",
      "S": "「きれいな切り替えが昼の深い集中と夜の軽やかさを守ってくれる。」",
      "L": [
        "一番頭が冴えている時間帯を最重要の戦略タスクへ配分する。",
        "終業前に1行ストップメモを残して翌朝の立ち上がりを軽くする。",
        "60〜90分ごとに5分間画面から目を離すリセットを続ける。"
      ]
    },
    "de": {
      "T": "Starke exekutive Kontinuität — Deinen klaren Fokus-Takt halten",
      "D": "Du hältst Aufmerksamkeitsrückstände effektiv gering. Schütze weiterhin klare Starts und kurze Pausen zwischen Arbeitsmodi.",
      "S": "„Saubere Übergänge halten meinen Fokus scharf und meine Abende frei.“",
      "L": [
        "Reserviere dein klarstes Zeitfenster für strategische Kernarbeit.",
        "Schreibe abends eine kurze Stopp-Notiz für einen reibungslosen Start morgen.",
        "Gönne den Augen alle 60–90 Minuten 5 Minuten Bildschirmpause."
      ]
    },
    "fr": {
      "T": "Excellente continuité exécutive — Maintenez cette belle cadence",
      "D": "Vous maîtrisez déjà très bien le résidu d’attention. Continuez de protéger des démarrages nets et de vraies pauses entre vos modes de travail.",
      "S": "« Des transitions nettes gardent ma concentration affûtée et mes soirées légères. »",
      "L": [
        "Réservez votre meilleur créneau lucide à vos chantiers stratégiques.",
        "Notez un court mémo de fin de journée pour faciliter la reprise demain.",
        "Accordez-vous 5 minutes sans écran toutes les 60 à 90 minutes."
      ]
    },
    "es": {
      "T": "Fuerte continuidad ejecutiva — Sostén tu cadencia limpia de enfoque",
      "D": "Estás minimizando bien el residuo atencional. Sigue cuidando inicios limpios y pausas breves intencionales entre modos cognitivos.",
      "S": "«Las transiciones claras mantienen mi enfoque nítido y mis tardes más ligeras.»",
      "L": [
        "Reserva tu franja más despejada para trabajo estratégico.",
        "Anota un breve cierre al final del día para arrancar sin fricción mañana.",
        "Descansa la vista 5 minutos lejos de la pantalla cada 60–90 minutos."
      ]
    },
    "pt": {
      "T": "Boa continuidade executiva — Mantenha sua cadência limpa de foco",
      "D": "Você já minimiza bem o resíduo atencional. Continue protegendo inícios claros e pausas breves intencionais entre modos mentais.",
      "S": "«Transições limpas mantêm meu foco afiado e minhas noites mais leves.»",
      "L": [
        "Reserve seu período mais claro do dia para trabalho estratégico.",
        "Anote um breve fechamento no fim do expediente para abrir amanhã sem atrito.",
        "Faça uma pausa de 5 minutos longe da tela a cada 60–90 minutos."
      ]
    }
  }
};

  var STORAGE_KEY = "dopabrain_attention_switch_v1";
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
      window.gtag('event', "attention_switch_complete", {
        tool_slug: "attention-switching-agility-lab",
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
      var shareUrl = "https://dopabrain.com/portal/tools/attention-switching-agility-lab.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
      }
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute();
      var tObj = pickTier(res.tier);
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "attention-switching-agility-lab",
        filename: "dopabrain-attention-switching-agility-lab-card.png",
        badge: t('kicker'),
        headline: tObj.T,
        subtitle: t('meterLabel') + ': ' + res.pct + '%',
        metrics: [
          { label: t('cardIdxLabel') || 'Index', value: res.pct + '%' },
          { label: t('cardModeLabel') || 'Mode', value: res.band.toUpperCase() }
        ],
        quote: tObj.S,
        accent: "#eab308",
        accent2: "#3b82f6"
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
