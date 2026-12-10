/* Difficult Family & Holiday Gathering Boundary Planner
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "Difficult Family & Holiday Gathering Boundary Planner | DopaBrain",
    "metaDesc": "Dreading intrusive questions, old family roles, or emotional guilt trips at upcoming gatherings? Map 5 predictable friction points locally and pack ready-to-use polite exits.",
    "kicker": "FAMILY GATHERINGS • BOUNDARY GAME PLAN",
    "heroTitle": "Difficult Family & Holiday Gathering Boundary Planner",
    "heroLead": "Dreading intrusive questions, old family roles, or emotional guilt trips at upcoming gatherings? Map 5 predictable friction points locally and pack ready-to-use polite exits.",
    "chip1": "5 Family Triggers",
    "chip2": "Polite Exit Scripts",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • SPOT LIKELY GATHERING FRICTION POINTS (1 = RARE, 5 = CERTAIN)",
    "step1Title": "Which recurring family dynamics drain your peace most?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: My planned arrival/exit window or solo breather spot (100% local):",
    "ctaBtn": "Build My Gathering Boundary Plan",
    "resultBadge": "STEP 2 • YOUR CALM FAMILY BOUNDARY PLAYBOOK",
    "noteTitle": "My Pre-Committed Exit & Breather Anchor",
    "meterLabel": "Emotional Autonomy Buffer",
    "scriptTitle": "Warm Topic-Pivot Script (No Arguing Needed)",
    "stepsTitle": "3 Calm Moves Before & During Family Gatherings",
    "stickyTitle": "Do crowded family rooms overstimulate your nervous system?",
    "stickySub": "Check your sensitivity profile with the free HSP Test",
    "stickyBtn": "HSP Test →",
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
    "title": "부담스러운 가족 모임·명절 경계선 대응 플래너 | DopaBrain",
    "metaDesc": "다가오는 가족·명절 모임의 선 넘는 질문, 낡은 역할 강요, 감정적 죄책감이 부담스럽나요? 5가지 갈등 지점을 미리 점검하고 정중한 전환 멘트를 준비하세요.",
    "kicker": "가족 모임·명절 경계선 · 평온 대응 플래너",
    "heroTitle": "부담스러운 가족 모임·명절 경계선 대응 플래너",
    "heroLead": "다가오는 가족·명절 모임의 선 넘는 질문, 낡은 역할 강요, 감정적 죄책감이 부담스럽나요? 5가지 갈등 지점을 미리 점검하고 정중한 전환 멘트를 준비하세요.",
    "chip1": "5가지 가족 갈등 요인",
    "chip2": "정중한 전환 멘트",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 예상되는 가족 모임 갈등 지점 점검 (1 = 드묾, 5 = 확실함)",
    "step1Title": "가족·친척 모임에서 마음을 가장 지치게 하는 반복 패턴은 무엇인가요?",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
    "inputLabel": "선택: 내가 정해둘 참석 시간 상한선 또는 잠시 숨 돌릴 혼자만의 공간 (100% 로컬):",
    "ctaBtn": "내 가족 모임 경계선 플랜 만들기",
    "resultBadge": "2단계 • 평온한 가족 모임 경계선 플레이북",
    "noteTitle": "미리 정해둔 귀가·휴식 앵커",
    "meterLabel": "정서적 자율성 방어력",
    "scriptTitle": "싸우지 않고 화제를 돌리는 부드러운 멘트",
    "stepsTitle": "가족 모임 전·중 평정심을 지키는 3단계",
    "stickyTitle": "시끌벅적한 가족 모임에서 감각·감정 과부하를 쉽게 느끼시나요?",
    "stickySub": "무료 HSP 민감도 테스트로 나의 자극 허용치 확인하기",
    "stickyBtn": "HSP 테스트 →",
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
    "title": "高压力家庭聚会与节日边界规划师 | DopaBrain",
    "heroTitle": "家庭聚会与节日边界规划师",
    "heroLead": "害怕走亲访友或家庭聚餐被轮番追问隐私、被迫回到童年旧角色或遭遇情绪勒索？本地预判 5 个高频摩擦点，随身备好温和又不扯皮的转话题脚本。",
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
    "metaDesc": "一想到即将到来的家庭聚会或节假日催婚催生催事业、旧日家庭角色和愧疚绑架就头大？本地排查 5 类固定冲突点，备好礼貌脱身与转话题脚本。",
    "kicker": "家庭聚会应对 • 边界实战方案",
    "chip1": "5 类家族摩擦",
    "chip2": "温和脱身话术",
    "step1Badge": "第 1 步 • 评估最可能遇到的聚会摩擦点（1 = 少见，5 = 几乎必发）",
    "step1Title": "在家族或亲戚聚会中，哪类固定桥段最消耗你的心神？",
    "step1Sub": "回答与计划 100% 仅保存在本地浏览器，没有任何私人家庭信息会上传。",
    "inputLabel": "选填：我提前定好的到场/离场时间窗，或中途独自喘息的地点（100% 本地）：",
    "ctaBtn": "生成我的家庭聚会边界剧本",
    "resultBadge": "第 2 步 • 你的从容家庭聚会防身手册",
    "noteTitle": "我预先承诺的离场与喘息锚点",
    "meterLabel": "情绪独立缓冲力",
    "scriptTitle": "不用争辩的温和转话题脚本",
    "stepsTitle": "聚会前与聚会中稳住心态的 3 个平静动作",
    "stickyTitle": "人声嘈杂的聚会容易让你的神经系统感官过载吗？",
    "stickySub": "用免费 HSP 高敏感测试评估你的刺激承载度",
    "stickyBtn": "HSP 自测 →"
  },
  "ja": {
    "title": "気の重い家族の集まり・帰省バウンダリー設計 | DopaBrain",
    "heroTitle": "家族の集まり・帰省 バウンダリー設計",
    "heroLead": "次の家族・親戚の集まりでプライバシーに踏み込む質問や昔ながらの役割、罪悪感プレッシャーが不安ですか？5つの摩擦要因を整理し、笑顔で流せるフレーズを用意しましょう。",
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
    "metaDesc": "帰省や親族の集まりでの踏み込んだ質問、昔の役割への逆戻り、罪悪感の押し付けが憂鬱ですか？5つの摩擦点を事前に整理し角を立てない回避フレーズを準備します。",
    "kicker": "家族・帰省の集まり • 境界線ゲームプラン",
    "chip1": "5つの家族摩擦",
    "chip2": "角の立たない回避術",
    "step1Badge": "STEP 1 • 起きそうな集まりの摩擦点を予測（1 = 稀、5 = 確実）",
    "step1Title": "家族や親戚の集まりで、最も心の平静を削るお決まりの力学は？",
    "step1Sub": "回答とメモはブラウザ内のみに保存され、家族の情報は一切送信されません。",
    "inputLabel": "任意：事前に決めておく滞在時間枠や、途中で一人になれる息抜き場所（100% ローカル）：",
    "ctaBtn": "家族の集まりバウンダリー設計を作成",
    "resultBadge": "STEP 2 • 穏やかな家族の集まり対策プレイブック",
    "noteTitle": "事前コミットした退席・息抜きアンカー",
    "meterLabel": "感情的自律バッファ",
    "scriptTitle": "言い争わずに話題を変える温かいピボット文",
    "stepsTitle": "集まりの前後・最中に心を守る 3 つの落ち着きステップ",
    "stickyTitle": "賑やかな家族の集まりで感覚や感情がすぐいっぱいになりますか？",
    "stickySub": "無料HSP感覚感受性テストで刺激の許容範囲をチェック",
    "stickyBtn": "HSP診断 →"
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
    "title": "Planificador de Límites en Reuniones Familiares y Fiestas | DopaBrain",
    "heroTitle": "Planificador de Límites para Reuniones Familiares y Fiestas",
    "heroLead": "¿Preocupado por preguntas incómodas, roles antiguos o presiones por culpa en reuniones próximas? Mapea 5 puntos de fricción en local y lleva salidas corteses listas.",
    "metaDesc": "¿Temes preguntas indiscretas, viejos roles familiares o chantaje emocional en reuniones? Mapea 5 fricciones previsibles en local y lleva salidas amables listas.",
    "kicker": "REUNIONES FAMILIARES • PLAN DE LÍMITES",
    "chip1": "5 Fricciones Familiares",
    "chip2": "Salidas Amables",
    "chip3": "100 % Privado (Local)",
    "step1Badge": "PASO 1 • DETECTA FRICCIONES PROBABLES (1 = RARA, 5 = SEGURA)",
    "step1Title": "¿Qué dinámicas familiares recurrentes drenan más tu calma?",
    "step1Sub": "Tus respuestas quedan 100 % privadas en tu navegador; ningún detalle sale de tu equipo.",
    "inputLabel": "Opcional: Mi horario planeado de entrada/salida o espacio breve de respiro (100 % local):",
    "ctaBtn": "Construir mi Plan de Límites Familiares",
    "resultBadge": "PASO 2 • TU GUÍA DE SERENIDAD EN REUNIONES",
    "noteTitle": "Mi Salida Pactada y Ancla de Respiro",
    "meterLabel": "Margen de Autonomía Emocional",
    "scriptTitle": "Guion Amable de Cambio de Tema (Sin Discutir)",
    "stepsTitle": "3 Pasos Serenos Antes y Durante la Reunión",
    "stickyTitle": "¿Las reuniones ruidosas saturan tu sistema nervioso?",
    "stickySub": "Descubre tu perfil en el Test gratuito de Alta Sensibilidad",
    "stickyBtn": "Test PAS →"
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
    "title": "Planejador de Limites em Encontros de Família e Festas | DopaBrain",
    "heroTitle": "Planejador de Limites para Reuniões Familiares e Festas",
    "heroLead": "Receoso com perguntas indiscretas, papéis antigos ou pressão por culpa nos próximos encontros? Mapeie 5 atritos localmente e leve roteiros elegantes de saída.",
    "metaDesc": "Receio de perguntas invasivas, antigos papéis familiares ou chantagem emocional nas festas? Mapeie 5 atritos previsíveis localmente e leve saídas gentis prontas.",
    "kicker": "ENCONTROS EM FAMÍLIA • PLANO DE LIMITES",
    "chip1": "5 Gatilhos Familiares",
    "chip2": "Roteiros Elegantes",
    "chip3": "100 % Privado (Local)",
    "step1Badge": "PASSO 1 • IDENTIFIQUE ATRITOS PROVÁVEIS (1 = RARO, 5 = CERTO)",
    "step1Title": "Quais dinâmicas familiares repetitivas drenam mais sua paz?",
    "step1Sub": "Suas respostas ficam 100 % privadas no navegador; nenhum dado pessoal é enviado.",
    "inputLabel": "Opcional: Meu horário combinado de chegada/saída ou pausa rápida a sós (100 % local):",
    "ctaBtn": "Montar Meu Plano Familiar de Limites",
    "resultBadge": "PASSO 2 • SEU GUIA DE CALMA PARA ENCONTROS EM FAMÍLIA",
    "noteTitle": "Minha Janela Combinada de Saída e Respiro",
    "meterLabel": "Margem de Autonomia Emocional",
    "scriptTitle": "Roteiro Gentil de Troca de Assunto (Sem Brigar)",
    "stepsTitle": "3 Movimentos Calmos Antes e Durante a Reunião",
    "stickyTitle": "Salas cheias de família sobrecarregam seu sistema nervoso?",
    "stickySub": "Veja seu perfil gratuito no Teste de Alta Sensibilidade (PAS)",
    "stickyBtn": "Teste PAS →"
  },
  "de": {
    "title": "Familientreffen- & Feiertags-Grenzen-Planer | DopaBrain",
    "heroTitle": "Familien- & Feiertags-Grenzen-Planer",
    "heroLead": "Bangt dir vor übergriffigen Fragen, alten Kindheitsrollen oder stillem Druck am Familientisch? Plane 5 typische Trigger lokal voraus mit ruhigen Themenwechseln ohne Streit.",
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
    "metaDesc": "Bauchschmerzen vor neugierigen Fragen, alten Familienrollen oder Schuldgefühlen bei Treffen? Erkenne 5 typische Reibungspunkte lokal und packe höfliche Auswege ein.",
    "kicker": "FAMILIENTREFFEN • GRENZEN-SPIELPLAN",
    "chip1": "5 Familientrigger",
    "chip2": "Höfliche Ausstiege",
    "step1Badge": "SCHRITT 1 • ERWARTETE REIBUNGSPUNKTE PRÜFEN (1 = SELTEN, 5 = SICHER)",
    "step1Title": "Welche wiederkehrende Familiendynamik kostet dich am meisten Kraft?",
    "step1Sub": "Alle Antworten bleiben zu 100 % privat und lokal in deinem Browser.",
    "inputLabel": "Optional: Mein geplantes Zeitfenster oder Rückzugsort zwischendurch (100 % lokal):",
    "ctaBtn": "Meinen Familientreffen-Plan bauen",
    "resultBadge": "SCHRITT 2 • DEIN RUHIGES FAMILIEN-GRENZEN-PLAYBOOK",
    "noteTitle": "Mein vorher festgelegter Ausstiegs- & Atemanker",
    "meterLabel": "Emotionaler Autonomie-Puffer",
    "scriptTitle": "Freundlicher Themenwechsel ohne Grundsatzdebatte",
    "stepsTitle": "3 ruhige Züge vor und während Familientreffen",
    "stickyTitle": "Überreizen laute Familienrunden schnell dein Nervensystem?",
    "stickySub": "Prüfe dein Sensibilitätsprofil im kostenlosen HSP-Test",
    "stickyBtn": "HSP-Test →"
  },
  "fr": {
    "title": "Planificateur Limites Réunions de Famille & Fêtes | DopaBrain",
    "heroTitle": "Plan de Limites Réunions de Famille",
    "heroLead": "Appréhendez-vous les questions indiscrètes, anciens rôles familiaux ou petites piques culpabilisantes ? Cartographiez 5 frictions en local et partez armé(e) de transitions douces.",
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
    "metaDesc": "Redoutez-vous les questions intrusives, vieux rôles familiaux ou chantages affectifs ? Anticipez 5 points de friction en local avec des pirouettes polies prêtes à l’emploi.",
    "kicker": "RÉUNIONS FAMILIALES • PLAN DE LIMITES",
    "chip1": "5 déclencheurs",
    "chip2": "Sorties courtoises",
    "step1Badge": "ÉTAPE 1 • REPÉRER LES TENSIONS PROBABLES (1 = RARE, 5 = CERTAIN)",
    "step1Title": "Quelle dynamique familiale récurrente puise le plus dans votre sérénité ?",
    "step1Sub": "Vos réponses restent 100 % locales dans votre navigateur, rien n’est transmis.",
    "inputLabel": "Optionnel : Mon créneau d’arrivée/départ prévu ou sas de respiration solo (100 % local) :",
    "ctaBtn": "Créer mon plan limites familiales",
    "resultBadge": "ÉTAPE 2 • VOTRE GUIDE SEREIN POUR LA RÉUNION",
    "noteTitle": "Mon ancre de sortie et de respiration prévue",
    "meterLabel": "Marge d’autonomie émotionnelle",
    "scriptTitle": "Script doux de changement de sujet (zéro débat)",
    "stepsTitle": "3 réflexes calmes avant et pendant le repas familial",
    "stickyTitle": "Les grandes tablées bruyantes saturent-elles vite vos sens ?",
    "stickySub": "Évaluez votre profil avec le Test gratuit Hypersensibilité HSP",
    "stickyBtn": "Test HSP →"
  },
  "ru": {
    "title": "План границ для семейных встреч | DopaBrain",
    "heroTitle": "План границ для семейных встреч",
    "heroLead": "Разберите 5 триггеров семейных застолий и возьмите мягкие фразы для смены темы.",
    "back": "← Wellness Lab"
  },
  "hi": {
    "title": "फैमिली व हॉलिडे बाउंड्री प्लानर | DopaBrain",
    "heroTitle": "फैमिली व हॉलिडे बाउंड्री प्लानर",
    "heroLead": "पारिवारिक मिलन के 5 तनाव बिंदु पहचानें और विनम्र विषय-बदल स्क्रिप्ट तैयार रखें।",
    "back": "← Wellness Lab"
  },
  "id": {
    "title": "Perencana Batasan Kumpul Keluarga | DopaBrain",
    "heroTitle": "Perencana Batasan Kumpul Keluarga",
    "heroLead": "Petakan 5 pemicu gesekan keluarga dan siapkan kalimat alih topik yang sopan & tenang.",
    "back": "← Wellness Lab"
  },
  "tr": {
    "title": "Aile ve Bayram Sınır Planlayıcısı | DopaBrain",
    "heroTitle": "Aile ve Bayram Sınır Planlayıcısı",
    "heroLead": "5 tipik aile toplantısı tetikleyicisini belirleyin ve nazik konu değiştirme cümleleri hazırlayın.",
    "back": "← Wellness Lab"
  }
};

  var AXES = [
  {
    "id": "intrusive_questions",
    "en": "Intrusive Life Questions — Unsolicited remarks on career, marriage, body, or money",
    "ko": "선 넘는 사생활 질문 — 진로·결혼·외모·연봉에 대한 원치 않는 참견",
    "zh": "越界隐私盘问 — 对事业、婚姻、外貌或收入指手画脚的不请自来点评",
    "ja": "踏み込んだ私生活質問 — 仕事・結婚・体型・年収への頼んでいない口出し",
    "de": "Übergriffige Lebensfragen — Ungefragte Kommentare zu Job, Ehe, Körper oder Geld",
    "fr": "Questions intrusives — Remarques non demandées sur carrière, couple, corps ou salaire",
    "es": "Preguntas intrusivas — Comentarios no pedidos sobre pareja, cuerpo, carrera o dinero",
    "pt": "Perguntas invasivas — Comentários sem filtro sobre trabalho, corpo, casamento ou dinheiro"
  },
  {
    "id": "old_role_pull",
    "en": "Childhood Role Regression — Feeling pulled back into the peacekeeper or scapegoat role",
    "ko": "어린 시절 역할 회귀 — 어느새 중재자나 눈치 보는 역할로 되돌아감",
    "zh": "退回童年旧角色 — 一进门不自觉又被拉回“和事佬”或“受气包”定位",
    "ja": "昔の役割への逆戻り — 実家に入るとつい「聞き分け良い子・調整役」に戻ってしまう",
    "de": "Rückfall in Kindheitsrollen — Automatisch wieder Friedensstifter oder Sündenbock werden",
    "fr": "Régression de rôle d’enfant — Glisser malgré soi dans le rôle de médiateur ou bouc émissaire",
    "es": "Regresión a roles antiguos — Sentir que te empujan otra vez al rol de mediador o chivo expiatorio",
    "pt": "Regressão a papéis antigos — Sentir-se puxado de volta ao papel de apaziguador ou alvo"
  },
  {
    "id": "guilt_leverage",
    "en": "Obligation & Guilt Trips — Subtle pressure to stay longer or overextend to keep peace",
    "ko": "죄책감·의무 압박 — 평화를 지키기 위해 더 머물거나 무리해야 할 것 같은 압박",
    "zh": "亲情愧疚捆绑 — 为了维持表面和气，被迫晚走或勉强自己答应过分要求",
    "ja": "義務・罪悪感プレッシャー — 場を壊さないため無理して長く居たり引き受けすぎる",
    "de": "Pflicht- & Schuldgefühle — Subtiler Druck, länger zu bleiben oder Grenzen zu dehnen",
    "fr": "Pression de culpabilité — Sentiment diffus de devoir rester tard ou tout accepter par paix",
    "es": "Presión por obligación y culpa — Insistencia para quedarte más o ceder «por mantener la paz»",
    "pt": "Culpa e obrigação — Pressão sutil para ficar além do limite ou ceder «para não dar briga»"
  },
  {
    "id": "trapped_logistics",
    "en": "No Independent Exit — Sharing rides or staying overnight with zero private decompression space",
    "ko": "퇴로 없는 동선 — 단독 귀가 수단이나 혼자 숨 돌릴 방이 없음",
    "zh": "交通住宿无退路 — 与亲戚拼车或借宿一室，彻底缺乏自己随时离开的空间",
    "ja": "退路のない移動手段 — 相乗りや宿泊で一人になってクールダウンする場所がない",
    "de": "Keine eigene Abreise — Mitfahrgelegenheit oder Übernachtung ohne Rückzugsraum",
    "fr": "Logistique sans issue — Covoiturage ou nuit sur place sans sas personnel",
    "es": "Sin salida independiente — Compartir coche o quedarte sin espacio privado para respirar",
    "pt": "Sem saída própria — Depender de carona ou hospedagem sem espaço reservado de pausa"
  },
  {
    "id": "unspoken_tension",
    "en": "Walking on Eggshells — Monitoring moods around the table to stop arguments before they start",
    "ko": "눈치 살피기 긴장 — 다툼이 터지지 않도록 식탁 분위기를 계속 감시함",
    "zh": "如履薄冰盯气氛 — 餐桌上一直神经紧绷观察所有人脸色，生怕争吵爆发",
    "ja": "空気監視の緊張 — 喧嘩が起きないよう食卓の機嫌をずっと見張ってしまう",
    "de": "Auf rohen Eiern gehen — Dauernd Stimmungen scannen, um Streit abzufangen",
    "fr": "Marcher sur des œufs — Surveiller chaque humeur à table pour désamorcer les conflits",
    "es": "Caminar sobre cáscaras — Vigilar el humor de la mesa para evitar discusiones",
    "pt": "Pisar em ovos — Monitorar o humor alheio na mesa para evitar conflitos"
  }
];

  var TIERS = {
  "low": {
    "en": {
      "T": "High Gathering Stress — Protect Your Logistics & Use Short, Warm Pivots",
      "D": "Family systems researcher Murray Bowen showed that old emotional triangles reactivate fastest when you are tired and have no exit. Short visits, clear time limits, and boring-friendly answers protect your peace without drama.",
      "S": "\"Thanks for asking! I’m keeping that chapter private for now—tell me how your garden / latest trip has been going!\"",
      "L": [
        "Arrange your own transportation or stay window upfront (\"We can stay from 2 to 5 PM!\").",
        "Use the \"Bean-Dip Pivot\": 1 warm acknowledgment + 1 immediate question about the other person or food.",
        "Schedule a 10-minute solo walk, porch breather, or errand run halfway through the gathering."
      ]
    },
    "ko": {
      "T": "모임 긴장도 높음 — 독립 귀가 동선과 짧은 화제 전환 멘트를 먼저 확보하세요",
      "D": "가족체계 이론에 따르면 피곤하고 퇴로가 없을 때 오래된 가족 갈등 패턴이 가장 빨리 재작동합니다. 방문 시간을 짧게 정하고, 논쟁 없이 부드럽게 넘기는 문장을 미리 준비하면 불필요한 소모를 막을 수 있습니다.",
      "S": "\"신경 써주셔서 감사해요! 그 부분은 아직 제가 조용히 정리 중이라 나중에 좋은 소식 있을 때 말씀드릴게요. 요즘 여행/건강은 어떠세요?\"",
      "L": [
        "도착 전부터 머물 시간(\"2시부터 5시까지 있다가 이동해요\")을 미리 밝히고 독립 귀가 수단을 확보하세요.",
        "\"감자전 피벗\": 1문장으로 부드럽게 받아넘긴 뒤 즉시 상대방 취미나 음식 이야기로 화제를 전환하세요.",
        "모임 중간에 10분 혼자 산책하거나 심부름을 핑계로 감각을 식히는 숨통을 넣으세요."
      ]
    },
    "zh": {
      "T": "聚会压力高 — 先保住独立出行退路，备好简短温和的“挡箭牌+转话题”",
      "D": "家庭系统学家 Murray Bowen 发现：人越疲惫又没有退路，越容易被吸回旧日家庭情绪三角中。主动缩短停留、自备独立交通并准备“无聊且友好”的敷衍答案，零冲突也能守住边界。",
      "S": "“谢谢关心！这块我现在想先悄悄按自己步子来——对了，您最近旅游 / 种花 / 身体怎么样？”",
      "L": [
        "去前就先解决自己来去自由的交通工具，并提前报备时间窗（“我两点到五点得先走啦！”）。",
        "善用“红烧肉转折法”：用 1 句温和回应收住话题 + 立刻反问对方近况或桌上菜品。",
        "聚会中段安排一次 10 分钟独立出门买杯水、阳台透气或小区散步来散压。"
      ]
    },
    "ja": {
      "T": "集まりのストレス高 — 独自の帰路と「短い笑顔の話題転換」をまず確保しよう",
      "D": "家族システム論のM.ボーエンは、疲労と逃げ場のなさが重なると古い家族の感情三角関係が最速で再作動すると示しました。滞在時間を短く区切り、議論せず流す返しを準備しましょう。",
      "S": "「お気遣いありがとうございます！その件は今静かに進めているところなんです。そういえば最近のご旅行やご体調はいかがですか？」",
      "L": [
        "事前に「14時〜17時までで失礼します」と伝え、自分の脚で帰れる移動手段を確保する。",
        "「豆ピボット法」：一言優しく受け止めたら即座に相手の趣味や料理の話題へ質問を切り返す。",
        "集まりの真ん中で10分だけ一人で散歩したり買い出しに出て感覚をリセットする。"
      ]
    },
    "de": {
      "T": "Hoher Treffen-Stress — Eigene Rückfahrt sichern & freundlich umlenken",
      "D": "Familienforscher Murray Bowen zeigte: Alte Beziehungsmuster springen am schnellsten an, wenn man müde ohne Ausweg festsitzt. Kurze Besuche, feste Zeitfenster und langweilig-freundliche Antworten schützen ohne Drama.",
      "S": "„Danke der Nachfrage! Das behalte ich gerade noch für mich – erzähl mal, wie läuft dein Garten oder dein letzter Ausflug?“",
      "L": [
        "Organisiere eigene An- und Abreise samt Zeitrahmen vorab („Wir schaffen es von 14 bis 17 Uhr!“).",
        "Nutze den „Themen-Schwenk“: 1 warmer Satz + sofort 1 Gegenfrage zu Essen oder Hobbys des Gegenübers.",
        "Baue in der Mitte des Treffens 10 Minuten Alleingang, frische Luft oder einen kurzen Botengang ein."
      ]
    },
    "fr": {
      "T": "Forte tension attendue — Verrouillez votre logistique et vos pivots polis",
      "D": "Murray Bowen a montré que les vieux schémas familiaux se réactivent vite quand on est fatigué(e) sans porte de sortie. Visite bornée, trajet autonome et réponses neutres protègent la paix sans conflit.",
      "S": "« Merci de demander ! Je garde ce sujet privé pour l’instant — raconte plutôt comment avance ton projet / jardin ! »",
      "L": [
        "Assurez votre propre transport et annoncez votre créneau dès le départ (« Je suis là de 14h à 17h »).",
        "Utilisez le « pivot poli » : 1 formule chaleureuse + 1 question immédiate sur l’autre ou le repas.",
        "Accordez-vous 10 minutes d’air seul(e) ou une petite course à mi-parcours."
      ]
    },
    "es": {
      "T": "Estrés familiar alto — Asegura tu logística y usa giros breves y amables",
      "D": "Murray Bowen mostró que los viejos triángulos familiares se activan más cuando estás cansado y sin salida. Visitas cortas y respuestas neutras protegen tu paz sin drama.",
      "S": "«¡Gracias por preguntar! Ese tema prefiero dejarlo tranquilo por ahora — cuéntame qué tal va tu jardín / tu último viaje.»",
      "L": [
        "Organiza tu propio transporte o ventana clara desde el inicio («Podemos estar de 2 a 5 PM»).",
        "Usa el «Giro Amable»: 1 reconocimiento breve + 1 pregunta inmediata sobre la otra persona o la comida.",
        "Programa una caminata a solas de 10 minutos o un recado breve a mitad de la reunión."
      ]
    },
    "pt": {
      "T": "Estresse familiar alto — Garanta logística própria e use desvios gentis",
      "D": "Murray Bowen mostrou que velhos triângulos familiares reativam rápido quando você está cansado e sem rota de saída. Visitas curtas e respostas neutras protegem sua paz sem drama.",
      "S": "«Obrigado por perguntar! Estou deixando esse capítulo quieto por enquanto — me conta como anda sua viagem / seu projeto!»",
      "L": [
        "Garanta transporte próprio ou horário combinado desde o início («Ficamos das 14h às 17h!»).",
        "Use o «Desvio Simpático»: 1 resposta curta + 1 pergunta imediata sobre a outra pessoa ou sobre a comida.",
        "Faça uma caminhada a sós de 10 minutos na varanda ou quarteirão no meio do encontro."
      ]
    }
  },
  "mid": {
    "en": {
      "T": "Predictable Friction — Pack Two Scripts & One Decompression Habit",
      "D": "Most of the gathering can feel pleasant if you stop trying to win debates or fix everyone’s mood. Let minor comments pass like background weather.",
      "S": "\"That’s an interesting way to look at it—I’m going to grab some water, can I bring you anything?\"",
      "L": [
        "Decide beforehand which 2 topics are strictly off-limits for debate.",
        "Sit near the relative or friend who feels most grounding to you.",
        "Plan a quiet, zero-obligation evening right after the gathering to decompress."
      ]
    },
    "ko": {
      "T": "예측 가능한 마찰 — 전환 멘트 2개와 귀가 후 회복 루틴을 챙기세요",
      "D": "모든 사람의 기분을 맞추거나 논쟁에서 이기려 애쓰지 않으면 모임 대부분을 무난히 넘길 수 있습니다. 사소한 코멘트는 지나가는 날씨처럼 흘려보내세요.",
      "S": "\"그렇게 보실 수도 있겠네요. 저 물 한 잔 가져올 건데 필요한 거 있으세요?\"",
      "L": [
        "절대 토론하지 않을 민감 주제 2가지를 미리 마음속에 정해 두세요.",
        "식탁에서 가장 편안하고 안정감을 주는 가족·지인 옆자리에 앉으세요.",
        "모임이 끝난 직후 저녁은 아무 일정도 없는 나만의 회복 시간으로 비워 두세요."
      ]
    },
    "zh": {
      "T": "可预见的轻度摩擦 — 备好 2 句挡词 + 聚会后单独恢复仪式",
      "D": "只要不再试图在饭桌上赢过辩论或包揽所有人的好心情，聚会大部分时间其实都能平和度过。把小刺耳评论当成窗外背景天气飘过就行。",
      "S": "“嗯嗯您这么看也挺有道理的——我去倒杯水，顺便给您拿一点吗？”",
      "L": [
        "进门前心里默念绝不下场争论的 2 个敏感雷区话题。",
        "挑餐桌或客厅里最令你感到踏实松弛的那位亲友旁边坐。",
        "提前把聚会结束当晚腾空出来，什么事都不答应，留给自己静静回神。"
      ]
    },
    "ja": {
      "T": "予測できる摩擦 — 受け流しフレーズ2つと帰宅後リセットを持参しよう",
      "D": "言い負かしたり全員の機嫌を取ったりしようとしなければ、集まりの大半は穏やかに乗り切れます。小さな一言は通り過ぎる天気のように受け流しましょう。",
      "S": "「なるほど、そういう見方もありますね。少しお水を取ってきますが、お持ちしましょうか？」",
      "L": [
        "絶対に議論へ踏み込まないNGテーマ2つを事前に心の中で決めておく。",
        "テーブルでは一番落ち着ける、安心感のある家族や親族の隣に座る。",
        "集まりが終わった日の夜は完全に予定なしの自分回復時間として空けておく。"
      ]
    },
    "de": {
      "T": "Vorhersehbare Reibung — Zwei Sätze & eine Erholungs-Abendroutine einpacken",
      "D": "Der Großteil des Treffens läuft entspannt, wenn du keine Debatten gewinnen oder Stimmungen retten willst. Lass kleine Spitzen wie Hintergrundwetter vorbeiziehen.",
      "S": "„Das ist ein interessanter Blickwinkel – ich hole mir kurz ein Wasser, darf ich dir auch etwas mitbringen?“",
      "L": [
        "Lege vorher genau 2 Themen fest, über die du garantiert nicht diskutierst.",
        "Setze dich am Tisch neben den Menschen, der dir am meisten Ruhe gibt.",
        "Halte dir den Abend direkt danach komplett verpflichtungsfrei zum Runterkommen."
      ]
    },
    "fr": {
      "T": "Frictions prévisibles — Emportez deux scripts et une soirée calme après",
      "D": "L’essentiel de la rencontre restera fluide si vous renoncez à convaincre ou réparer l’humeur générale. Laissez glisser les petites remarques comme la météo.",
      "S": "« C’est une façon intéressante de voir les choses — je vais chercher un verre d’eau, je t’en rapporte un ? »",
      "L": [
        "Décidez à l’avance des 2 sujets strictement exclus de tout débat.",
        "Asseyez-vous près de la personne qui vous apaise le plus.",
        "Bloquez votre soirée juste après sans aucune obligation pour récupérer au calme."
      ]
    },
    "es": {
      "T": "Fricción previsible — Lleva dos guiones listos y una rutina posterior",
      "D": "La mayor parte de la reunión puede ir bien si dejas de intentar ganar debates o arreglar ánimos ajenos.",
      "S": "«Es una forma interesante de verlo — voy por un vaso de agua, ¿te traigo algo?»",
      "L": [
        "Decide antes qué 2 temas quedan fuera de debate sin excepción.",
        "Siéntate cerca del familiar o amigo que más serenidad te transmita.",
        "Reserva una noche tranquila sin compromisos justo después para descomprimir."
      ]
    },
    "pt": {
      "T": "Atrito previsível — Leve dois roteiros na manga e um plano pós-evento",
      "D": "Boa parte do encontro pode ser agradável se você parar de tentar vencer debates ou consertar o humor de todos.",
      "S": "«Interessante esse ponto de vista — vou buscar uma água, quer que traga algo para você?»",
      "L": [
        "Decida antes quais 2 assuntos não entram em discussão de jeito nenhum.",
        "Sente-se perto do parente ou amigo com quem você se sente mais seguro.",
        "Deixe a noite seguinte sem obrigações para descansar em paz."
      ]
    }
  },
  "high": {
    "en": {
      "T": "Steady Adult Presence — Enjoy Connection Without Absorbing Tension",
      "D": "You have strong emotional differentiation heading into this gathering. Stay curious, keep your normal pacing, and enjoy the moments that genuinely feel good.",
      "S": "\"I can stay warm and present while remaining completely grounded in my own adult choices.\"",
      "L": [
        "Bring one lighthearted conversation starter or shared activity.",
        "Keep short micro-breaks to stay refreshed throughout the day.",
        "Notice one sincere moment of warmth before you head home."
      ]
    },
    "ko": {
      "T": "단단한 어른의 중심 — 긴장은 흡수하지 않고 따뜻한 연결만 누리세요",
      "D": "정서적 분화가 아주 안정적으로 잡혀 있습니다. 무리하지 않는 페이스를 유지하며 진짜 따뜻한 순간만 가볍게 즐기세요.",
      "S": "\"나는 나만의 어른다운 선택 위에 단단히 서 있으면서도 따뜻하게 함께할 수 있어.\"",
      "L": [
        "분위기를 부드럽게 여는 가벼운 화제나 소소한 놀이를 하나 챙겨 가세요.",
        "하루 중간 짧은 숨 돌리기 루틴으로 에너지를 고르게 유지하세요.",
        "귀가 전 오늘 모임에서 진심으로 좋았던 한 장면을 마음에 담아 두세요."
      ]
    },
    "zh": {
      "T": "沉稳的成年人定力 — 享受温暖相聚而不吸收他人紧绷",
      "D": "面对这次家庭聚会你具备很清晰的情绪分化力。保持好奇心、稳住日常呼吸节律，单纯享受那些真正温暖舒服的片刻即可。",
      "S": "“我能在站稳自己成年人选择的同时，也温柔自在地留在当下陪伴。”",
      "L": [
        "带一个轻松有意思的日常话题或小点心/小活动活跃气氛。",
        "中途依然保留几次短小喘息间隙，保持精力均匀舒适。",
        "散场回家前在心里收藏 1 个今晚真诚暖心的好画面。"
      ]
    },
    "ja": {
      "T": "落ち着いた大人の軸 — 緊張を吸い込まず温かな時間だけ味わおう",
      "D": "感情の境界線がしっかり安定しています。無理のないペースを保ちつつ、心から心地よいと感じられる瞬間だけを楽しんでください。",
      "S": "「自分の大人の選択にしっかり立ちながら、温かく自然体でこの場にいられる。」",
      "L": [
        "場の空気を和ませる気軽な話題や小さなお楽しみを1つ持参する。",
        "1日の中で短い息抜き休憩を挟み、エネルギーを均等に保つ。",
        "帰る前に今日心から温かさを感じた場面を1つ心にとめておく。"
      ]
    },
    "de": {
      "T": "Souveräne Präsenz — Verbindung genießen ohne Stress aufzusaugen",
      "D": "Du bringst eine klare innere Abgrenzung in dieses Treffen mit. Bleib in deinem Tempo und genieße genau die Momente, die sich echt gut anfühlen.",
      "S": "„Ich kann warm und präsent sein und dabei fest in meinen eigenen erwachsenen Entscheidungen bleiben.“",
      "L": [
        "Bringe ein leichtes Gesprächsthema oder eine kleine gemeinsame Aktivität mit.",
        "Halte kleine Mikro-Pausen über den Tag verteilt für konstante Energie.",
        "Nimm vor dem Heimweg bewusst einen aufrichtig warmen Moment mit."
      ]
    },
    "fr": {
      "T": "Présence adulte posée — Profitez des liens sans absorber les tensions",
      "D": "Vous abordez cette réunion avec une belle différenciation émotionnelle. Gardez votre rythme habituel et savourez les vrais moments chaleureux.",
      "S": "« Je peux rester chaleureux(se) et présent(e) tout en demeurant ancré(e) dans mes propres choix d’adulte. »",
      "L": [
        "Apportez un sujet léger ou une petite activité conviviale à partager.",
        "Conservez de brèves micro-pauses au fil de la journée.",
        "Gardez en mémoire avant de repartir un moment sincère de chaleur partagée."
      ]
    },
    "es": {
      "T": "Presencia adulta serena — Disfruta el encuentro sin absorber tensiones",
      "D": "Llegas con buena diferenciación emocional. Mantén tu ritmo propio y disfruta los momentos genuinamente cálidos.",
      "S": "«Puedo estar presente y cercano manteniendo mis propias decisiones de adulto.»",
      "L": [
        "Lleva una anécdota ligera o actividad sencilla compartida.",
        "Haz micro-pausas breves para mantener la energía estable todo el día.",
        "Registra al menos un momento sincero de afecto antes de volver a casa."
      ]
    },
    "pt": {
      "T": "Presença adulta firme — Aproveite o encontro sem absorver tensões",
      "D": "Você chega com ótima diferenciação emocional. Mantenha seu ritmo e curta os momentos verdadeiramente bons.",
      "S": "«Posso ser afetuoso e presente mantendo total firmeza nas minhas escolhas adultas.»",
      "L": [
        "Leve uma pauta leve ou atividade descontraída em grupo.",
        "Faça micropausas curtas ao longo do dia para manter o fôlego.",
        "Perceba um momento genuíno de afeto antes de voltar para casa."
      ]
    }
  }
};

  var STORAGE_KEY = "dopabrain_family_holiday_boundary_v1";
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
      window.gtag('event', "family_holiday_boundary_complete", {
        tool_slug: "family-holiday-boundary-planner",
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
      var shareUrl = "https://dopabrain.com/portal/tools/family-holiday-boundary-planner.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
      }
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute();
      var tObj = pickTier(res.tier);
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "family-holiday-boundary-planner",
        filename: "dopabrain-family-holiday-boundary-planner-card.png",
        badge: t('kicker'),
        headline: tObj.T,
        subtitle: t('meterLabel') + ': ' + res.pct + '%',
        metrics: [
          { label: t('cardIdxLabel') || 'Index', value: res.pct + '%' },
          { label: t('cardModeLabel') || 'Mode', value: res.band.toUpperCase() }
        ],
        quote: tObj.S,
        accent: "#ec4899",
        accent2: "#f59e0b"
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
