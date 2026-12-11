/* Grief, Loss & Heavy Wave Gentle Companion
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "Grief, Loss & Heavy Wave Gentle Companion | DopaBrain",
    "metaDesc": "Free 12-language Grief & Loss Wave Companion. Gently check today’s emotional capacity using the Dual-Process Model of coping locally—without rigid timelines or toxic positivity.",
    "keywords": "grief wave companion, coping with loss worksheet, dual process model grief, gentle grief check in, non linear grief support, dopabrain",
    "kicker": "GENTLE DUAL-PROCESS GRIEF CARE",
    "heroTitle": "Grief, Loss & Heavy Wave Gentle Companion",
    "heroLead": "Grief does not follow neat linear stages—it arrives in unpredictable waves. Gently check your energy and tenderness today privately to choose one kind, zero-pressure anchor.",
    "chip1": "Dual-Process Pacing",
    "chip2": "Zero Forced Timelines",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • CHECK TODAY’S WAVE WEIGHT (1 = SOFT, 5 = VERY HEAVY)",
    "step1Title": "How heavy does today’s wave of loss or transition feel?",
    "step1Sub": "Move at your own pace. Everything stays strictly private on your device.",
    "inputLabel": "Optional: 1 gentle permission or remembrance I want to hold today (100% local):",
    "inputPlaceholder": "Example: Today it is enough to drink water, rest early, and miss them without rushing",
    "ctaBtn": "Build Today’s Gentle Care Plan",
    "resultBadge": "STEP 2 • YOUR GENTLE TODAY-ONLY CARE ANCHOR",
    "noteTitle": "My Gentle Permission for Today",
    "meterLabel": "Today’s Available Emotional Capacity",
    "scriptTitle": "Kind Boundary When You Do Not Have Energy to Explain",
    "stepsTitle": "3 Low-Pressure Care Anchors for Today",
    "stickyTitle": "Tired of people rushing you with \"everything happens for a reason\"?",
    "stickySub": "Replace dismissive platitudes with honest self-validation",
    "stickyBtn": "Validation Lab →",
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
    "savedCard": "1080×1920 PNG Summary Card saved!"
  },
  "ko": {
    "title": "상실·애도 파도 동반자 & 부드러운 하루 돌봄 | DopaBrain",
    "metaDesc": "상실과 이별의 슬픔은 순서대로 끝나지 않고 파도처럼 찾아옵니다. 이중 과정(Dual-Process) 관점으로 오늘 감당 가능한 부드러운 하루 돌봄과 경계 문장을 로컬에서 받아보세요.",
    "kicker": "부드러운 상실 돌봄 · 강요 없는 애도",
    "heroTitle": "상실·애도 파도 동반자",
    "heroLead": "슬픔은 정해진 5단계대로 깔끔하게 끝나지 않고 불현듯 파도처럼 밀려옵니다. 오늘 나의 마음 무게를 비공개로 살피고, 억지 극복 없이 지금 감당할 수 있는 따뜻한 돌봄 1가지를 골라보세요.",
    "chip1": "이중 과정 페이싱",
    "chip2": "억지 극복 없음",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 오늘의 파도 무게 살피기 (1 = 잔잔함, 5 = 매우 무거움)",
    "step1Title": "오늘 마음속 상실감과 피로의 무게는 어느 정도인가요?",
    "step1Sub": "서두를 필요 없습니다. 모든 기록은 내 기기 안에만 안전하게 남습니다.",
    "inputLabel": "선택: 오늘 나에게 허락하고 싶은 따뜻한 문장 1가지 (100% 로컬):",
    "ctaBtn": "오늘만을 위한 부드러운 돌봄 플랜 보기",
    "resultBadge": "2단계 • 오늘 하루를 위한 부드러운 돌봄 앵커",
    "noteTitle": "오늘 나에게 건네는 허락의 문장",
    "meterLabel": "오늘 감당 가능한 마음 여력",
    "scriptTitle": "설명할 기운이 없을 때 쓰는 부드러운 경계 문장",
    "stepsTitle": "오늘 하루를 무리 없이 건너는 3가지 돌봄",
    "stickyTitle": "\"다 잘 될 거야\" 같은 억지 위로가 더 힘들게 느껴지나요?",
    "stickySub": "감정을 있는 그대로 인정하는 현실 타당화 문장을 만나보세요",
    "stickyBtn": "감정 타당화 →",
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
    "savedCard": "1080×1920 요약 카드를 저장했습니다!"
  },
  "zh": {
    "chip3": "100% 本地隐私",
    "step1Sub": "所有作答与备注仅保存在你的本地浏览器中，绝不上传至任何服务器。",
    "skip": "跳至工具正文",
    "back": "← Wellness Lab",
    "langLabel": "语言：",
    "resetBtn": "重置",
    "storyBtn": "保存 1080×1920 总结卡片 (PNG)",
    "copyBtn": "复制话术",
    "shareBtn": "分享工具",
    "faqTitle": "常见问题",
    "refTitle": "心理学框架与参考文献",
    "discTitle": "编辑与自我觉察声明：",
    "discText": "本交互工作区仅为自我觉察与教育参考工具，不替代临床诊断或医疗治疗。",
    "privacy": "隐私政策",
    "terms": "服务条款",
    "copied": "已复制定制话术！",
    "shared": "已复制工具链接！",
    "savedCard": "已保存 1080×1920 PNG 总结卡片！",
    "title": "哀伤与失落海浪温和陪伴器 | DopaBrain",
    "heroTitle": "哀伤与失落陪伴器",
    "ctaBtn": "生成今日温和照护方案",
    "metaDesc": "哀伤并不按线性阶段走，而是像海浪一样涌来。借助双过程应对模型在本地温柔察觉今日承受力，不强迫积极，只选一个不费力的照护锚点。",
    "kicker": "温柔双过程哀伤陪伴",
    "chip1": "双过程节律",
    "chip2": "无强制时间表",
    "step1Badge": "第1步 • 温柔察觉今日哀伤海浪的重量（1 = 轻缓，5 = 很沉重）",
    "step1Title": "今天的失落与疲惫感，有多沉重？",
    "inputLabel": "可选：今天我想允许自己的 1 句温柔许可或怀念（100% 本地）：",
    "resultBadge": "第2步 • 仅限今天的温柔照护锚点",
    "noteTitle": "今天我允许自己的一句话",
    "meterLabel": "今日可用情绪余量",
    "scriptTitle": "没有力气解释时可用的温和边界语",
    "stepsTitle": "今天无压力度过的 3 个小锚点",
    "stickyTitle": "觉得“一切都会好的”这类安慰反而让你更累吗？",
    "stickySub": "用诚实而不勉强的自我接纳话语替代空洞安慰",
    "stickyBtn": "情绪验证 →"
  },
  "ja": {
    "chip3": "100% ローカル非公開",
    "step1Sub": "回答やメモはお使いのブラウザ内のみに保存され、外部サーバーへ送信されません。",
    "skip": "ツール本文へ",
    "back": "← Wellness Lab",
    "langLabel": "言語：",
    "resetBtn": "リセット",
    "storyBtn": "1080×1920 まとめカードを保存 (PNG)",
    "copyBtn": "文面をコピー",
    "shareBtn": "ツールを共有",
    "faqTitle": "よくある質問",
    "refTitle": "心理学的フレームワーク・参考文献",
    "discTitle": "編集および自己理解に関するご案内：",
    "discText": "本ツールは教育・自己理解のためのセルフケアツールであり、臨床診断や医療行為ではありません。",
    "privacy": "プライバシーポリシー",
    "terms": "利用規約",
    "copied": "文面をコピーしました！",
    "shared": "ツールリンクをコピーしました！",
    "savedCard": "1080×1920 まとめカードを保存しました！",
    "title": "グリーフ＆喪失の波コンパニオン | DopaBrain",
    "heroTitle": "喪失の波コンパニオン",
    "ctaBtn": "今日だけの優しいケア計画を作る",
    "metaDesc": "悲しみは一直線に進まず波のように訪れます。二重過程モデルに基づき今日の心の余力をローカルで確かめ、無理のない優しいケアを選びます。",
    "kicker": "優しいグリーフ＆喪失ケア",
    "chip1": "二重過程ペーシング",
    "chip2": "無理な期限なし",
    "step1Badge": "ステップ1 • 今日の波の重さを静かに確かめる（1 = 穏やか、5 = とても重い）",
    "step1Title": "今日感じている喪失感や疲労の重さはどのくらいですか？",
    "inputLabel": "任意：今日自分に許してあげたい優しい言葉や想い 1つ（100%ローカル）：",
    "resultBadge": "ステップ2 • 今日一日の穏やかなケアアンカー",
    "noteTitle": "今日自分に贈る許可の言葉",
    "meterLabel": "今日残っている心の余力",
    "scriptTitle": "説明する元気がない時の穏やかな境界フレーズ",
    "stepsTitle": "今日を無理なく過ごす3つの小さなケア",
    "stickyTitle": "「きっと意味があるよ」という励ましに疲れていませんか？",
    "stickySub": "無理なポジティブさではなく素直な自己承認へ",
    "stickyBtn": "感情承認ラボ →"
  },
  "es": {
    "title": "Acompañante Sereno para Duelo, Pérdida y Olas Pesadas | DopaBrain",
    "metaDesc": "Evalúa con delicadeza tu capacidad emocional de hoy con el Modelo Dual del Duelo en tu navegador, sin plazos rígidos ni positividad forzada.",
    "keywords": "duelo y perdida, acompanamiento duelo, modelo dual del duelo, olas de duelo, dopabrain",
    "kicker": "CUIDADO AMABLE EN EL DUELO • MODELO DUAL",
    "heroTitle": "Acompañante Sereno para Duelo y Olas de Pérdida",
    "heroLead": "El duelo no sigue etapas ordenadas: llega en olas impredecibles. Revisa con suavidad tu energía de hoy en tu navegador y elige un cuidado sin presión.",
    "chip1": "Ritmo Dual-Process",
    "chip2": "Cero plazos forzados",
    "chip3": "100% Privado (local)",
    "step1Badge": "PASO 1 • MIDE EL PESO DE LA OLA HOY (1 = SUAVE, 5 = MUY PESADA)",
    "step1Title": "¿Qué tan pesada se siente hoy la ola de pérdida o cambio?",
    "step1Sub": "Ve a tu propio ritmo. Todo permanece privado en tu dispositivo.",
    "inputLabel": "Opcional: 1 permiso amable o recuerdo que quiero honrar hoy (100% local):",
    "inputPlaceholder": "Ejemplo: Hoy basta con tomar agua, descansar temprano y recordar sin apuro",
    "ctaBtn": "Crear mi plan amable de cuidado para hoy",
    "resultBadge": "PASO 2 • TU ANCLA SERENA DE CUIDADO PARA HOY",
    "noteTitle": "Mi permiso amable para el día de hoy",
    "meterLabel": "Capacidad emocional disponible hoy",
    "scriptTitle": "Límite amable cuando no hay energía para dar explicaciones",
    "stepsTitle": "3 apoyos suaves y sin exigencias para hoy",
    "stickyTitle": "¿Cansado de frases hechas como \"todo pasa por algo\"?",
    "stickySub": "Cambia lugares comunes por validación emocional honesta",
    "stickyBtn": "Validación honesta →",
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
    "savedCard": "¡Tarjeta PNG 1080×1920 guardada!"
  },
  "pt": {
    "title": "Companheiro Gentil para Luto, Perda e Ondas Pesadas | DopaBrain",
    "metaDesc": "Cheque com delicadeza sua capacidade emocional hoje usando o Modelo Dual do Luto localmente — sem prazos rígidos ou otimismo forçado.",
    "keywords": "luto e perda, acompanhamento luto, modelo dual do luto, ondas de luto, dopabrain",
    "kicker": "CUIDADO GENTIL NO LUTO • MODELO DUAL",
    "heroTitle": "Companheiro Gentil para Luto e Ondas de Perda",
    "heroLead": "O luto não segue fases lineares — chega em ondas imprevisíveis. Cheque com calma sua energia hoje no navegador e escolha uma âncora sem cobrança.",
    "chip1": "Ritmo Dual-Process",
    "chip2": "Zero prazos rígidos",
    "chip3": "100% Privado (local)",
    "step1Badge": "PASSO 1 • MEÇA O PESO DA ONDA HOJE (1 = SUAVE, 5 = MUITO PESADA)",
    "step1Title": "O quanto a onda de perda ou mudança está pesando hoje?",
    "step1Sub": "Siga no seu tempo. Tudo fica apenas no seu aparelho.",
    "inputLabel": "Opcional: 1 permissão gentil ou lembrança que quero guardar hoje (100% local):",
    "inputPlaceholder": "Exemplo: Hoje já basta beber água, deitar cedo e sentir saudade sem pressa",
    "ctaBtn": "Montar meu cuidado leve para hoje",
    "resultBadge": "PASSO 2 • SUA ÂNCORA SUAVE DE CUIDADO HOJE",
    "noteTitle": "Minha permissão gentil para hoje",
    "meterLabel": "Capacidade emocional disponível hoje",
    "scriptTitle": "Limite gentil quando faltar fôlego para explicar tudo",
    "stepsTitle": "3 apoios sem pressão para o dia de hoje",
    "stickyTitle": "Cansado de ouvirem dizer \"tudo acontece por um motivo\"?",
    "stickySub": "Troque frases prontas por validação emocional sincera",
    "stickyBtn": "Ir para Validação →",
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
    "savedCard": "Card PNG 1080×1920 salvo!"
  },
  "de": {
    "chip3": "100% Lokal & Privat",
    "step1Sub": "Alle Antworten und Notizen bleiben zu 100 % lokal in deinem Browser – nichts wird übertragen.",
    "skip": "Zum Tool springen",
    "back": "← Wellness Lab",
    "langLabel": "Sprache:",
    "resetBtn": "Zurücksetzen",
    "storyBtn": "1080×1920 Karte speichern (PNG)",
    "copyBtn": "Skript kopieren",
    "shareBtn": "Tool teilen",
    "faqTitle": "Häufig gestellte Fragen",
    "refTitle": "Psychologische Modelle & Quellen",
    "discTitle": "Hinweis zur Selbstreflexion:",
    "discText": "Dieses interaktive Angebot dient der Selbstreflexion und ersetzt keine ärztliche oder psychotherapeutische Diagnose.",
    "privacy": "Datenschutz",
    "terms": "Nutzungsbedingungen",
    "copied": "Skript kopiert!",
    "shared": "Tool-Link kopiert!",
    "savedCard": "1080×1920 PNG-Karte gespeichert!",
    "title": "Sanfter Trauer- & Verlust-Begleiter | DopaBrain",
    "heroTitle": "Sanfter Trauer-Begleiter",
    "ctaBtn": "Meinen sanften Tagesplan erstellen",
    "metaDesc": "Trauer verläuft nicht linear, sondern in unberechenbaren Wellen. Prüfe heute behutsam deine Kapazität nach dem Dual-Prozess-Modell – ohne Zeitdruck.",
    "kicker": "BEHUTSAME TRAUERBEGLEITUNG",
    "chip1": "Dual-Prozess-Tempo",
    "chip2": "Kein Zeitdruck",
    "step1Badge": "SCHRITT 1 • HEUTIGES WELLENGEWICHT PRÜFEN (1 = SANFT, 5 = SEHR SCHWER)",
    "step1Title": "Wie schwer fühlt sich die Welle von Verlust oder Übergang heute an?",
    "inputLabel": "Optional: Eine sanfte Erlaubnis für mich heute (100 % lokal):",
    "resultBadge": "SCHRITT 2 • DEIN BEHUTSAMER ANKER FÜR HEUTE",
    "noteTitle": "Meine sanfte Erlaubnis heute",
    "meterLabel": "Heutige emotionale Kapazität",
    "scriptTitle": "Freundliche Grenze, wenn Kraft zum Erklären fehlt",
    "stepsTitle": "3 druckfreie Fürsorge-Anker für heute",
    "stickyTitle": "Müde von Sprüchen wie „Alles hat einen Grund“?",
    "stickySub": "Floskeln durch ehrliche Selbst-Validierung ersetzen",
    "stickyBtn": "Validierungs-Lab →"
  },
  "fr": {
    "chip3": "100% Local & Privé",
    "step1Sub": "Toutes vos réponses et notes restent strictement privées dans votre navigateur.",
    "skip": "Aller à l’outil",
    "back": "← Wellness Lab",
    "langLabel": "Langue :",
    "resetBtn": "Réinitialiser",
    "storyBtn": "Enregistrer la carte 1080×1920 (PNG)",
    "copyBtn": "Copier le script",
    "shareBtn": "Partager l’outil",
    "faqTitle": "Questions fréquentes",
    "refTitle": "Cadres psychologiques et références",
    "discTitle": "Avertissement d’auto-réflexion :",
    "discText": "Cet espace interactif est un outil éducatif d’auto-réflexion et ne remplace ni un diagnostic clinique ni un avis médical.",
    "privacy": "Confidentialité",
    "terms": "Conditions",
    "copied": "Script copié !",
    "shared": "Lien de l’outil copié !",
    "savedCard": "Carte résumé 1080×1920 PNG enregistrée !",
    "title": "Compagnon Doux pour les Vagues de Deuil | DopaBrain",
    "heroTitle": "Compagnon de Deuil",
    "ctaBtn": "Créer mon plan doux du jour",
    "metaDesc": "Le deuil n’est pas linéaire : il arrive par vagues. Évaluez doucement votre énergie du jour selon le modèle du double processus, sans injonction de positivité.",
    "kicker": "SOIN DOUX DU DEUIL • DOUBLE PROCESSUS",
    "chip1": "Rythme Double Processus",
    "chip2": "Zéro Pression",
    "step1Badge": "ÉTAPE 1 • POIDS DE LA VAGUE AUJOURD’HUI (1 = DOUCE, 5 = TRÈS LOURDE)",
    "step1Title": "Quel poids a la vague de perte ou de transition aujourd’hui ?",
    "inputLabel": "Optionnel : Une permission douce pour aujourd’hui (100 % local) :",
    "resultBadge": "ÉTAPE 2 • VOTRE ANCRAGE BIENVEILLANT DU JOUR",
    "noteTitle": "Ma permission douce aujourd’hui",
    "meterLabel": "Capacité émotionnelle du jour",
    "scriptTitle": "Phrase limite douce quand parler épuise",
    "stepsTitle": "3 ancrages sans pression pour traverser aujourd’hui",
    "stickyTitle": "Fatigué des phrases toutes faites « il faut tourner la page » ?",
    "stickySub": "Remplacez la positivité forcée par une validation sincère",
    "stickyBtn": "Labo Validation →"
  },
  "ru": {
    "title": "Бережный помощник при волнах горя | DopaBrain",
    "heroTitle": "Бережный помощник горя",
    "ctaBtn": "Создать бережный план",
    "back": "← Wellness Lab"
  },
  "hi": {
    "title": "दुख और हानि के लिए कोमल साथी | DopaBrain",
    "heroTitle": "कोमल शोक साथी",
    "ctaBtn": "आज की देखभाल योजना",
    "back": "← Wellness Lab"
  },
  "id": {
    "title": "Pendamping Lembut Gelombang Duka | DopaBrain",
    "heroTitle": "Pendamping Gelombang Duka",
    "ctaBtn": "Buat Rencana Lembut",
    "back": "← Wellness Lab"
  },
  "tr": {
    "title": "Yas ve Kayıp Dalgaları İçin Nazik Rehber | DopaBrain",
    "heroTitle": "Yas Dalgaları Rehberi",
    "ctaBtn": "Nazik Bakım Planı",
    "back": "← Wellness Lab"
  }
};

  var AXES = [
  {
    "id": "wave_heaviness",
    "en": "Sudden Grief Waves — Unexpected memories, songs, or dates bringing sharp ache",
    "ko": "갑작스런 슬픔 파도 — 예상치 못한 기억·장소·날짜에 울컥 무거워짐",
    "zh": "突如其来的悲伤浪潮 — 某段记忆、旋律或日期突然带来阵痛",
    "ja": "突然の悲しみの波 — ふとした記憶や曲、日付で胸がぎゅっと痛む",
    "de": "Plötzliche Trauerwellen — Erinnerungen, Lieder oder Daten schmerzen plötzlich",
    "fr": "Vagues soudaines — Un souvenir, une chanson ou une date ravive la douleur",
    "es": "Olas repentinas — Recuerdos, canciones o fechas que traen dolor agudo de pronto",
    "pt": "Ondas repentinas — Lembranças, músicas ou datas trazendo aperto súbito"
  },
  {
    "id": "grief_fog",
    "en": "Grief Brain & Fog — Forgetting small things, feeling slow or detached",
    "ko": "애도 브레인포그 — 사소한 일을 잊거나 머리가 멍하고 현실감이 떨어짐",
    "zh": "哀伤迷雾与健忘 — 容易忘掉小事，感觉迟钝或抽离",
    "ja": "グリーフ・ブレイン — 小さなことを忘れ、頭がぼんやりして現実感が薄い",
    "de": "Trauer-Nebel — Kleine Dinge vergessen, sich langsam oder abgetrennt fühlen",
    "fr": "Brouillard du deuil — Oublis du quotidien, impression de lenteur ou de détachement",
    "es": "Niebla del duelo — Olvidos pequeños, lentitud mental o sensación de desconexión",
    "pt": "Névoa do luto — Esquecimentos leves, lentidão ou sensação de distância"
  },
  {
    "id": "social_mask",
    "en": "Exhaustion From \"Being Strong\" — Drained by updating people or pretending you are fine",
    "ko": "괜찮은 척하는 피로 — 주변 안부에 답하고 씩씩한 척하느라 기운이 빠짐",
    "zh": "“假装坚强”的疲惫 — 反复向人报平安或硬撑笑容耗尽心力",
    "ja": "「気丈に振る舞う」疲れ — 近況報告や大丈夫なふりで気力が削られる",
    "de": "Erschöpfung vom „Starksein“ — Updates geben und Lächeln kostet alle Kraft",
    "fr": "Fatigue de « tenir bon » — Donner des nouvelles et faire bonne figure vous épuise",
    "es": "Agotamiento de \"ser fuerte\" — Cansancio de dar partes diarios o fingir normalidad",
    "pt": "Cansaço de \"ser forte\" — Exaustão por atualizar pessoas ou fingir que está bem"
  },
  {
    "id": "body_ache",
    "en": "Physical Heaviness — Tight chest, restless sleep, or appetite changes",
    "ko": "신체적 무거움 — 가슴 답답함, 얕은 수면, 식욕 변화 같은 몸의 피로",
    "zh": "身体沉重感 — 胸闷、睡眠浅或食欲明显改变",
    "ja": "身体の重だるさ — 胸の締め付け、浅い眠り、食欲の変化",
    "de": "Körperliche Schwere — Enge in der Brust, unruhiger Schlaf oder Appetitwandel",
    "fr": "Lourdeur physique — Poitrine serrée, sommeil agité ou appétit perturbé",
    "es": "Peso físico — Opresión en el pecho, sueño inquieto o cambios de apetito",
    "pt": "Peso físico — Aperto no peito, sono agitado ou mudança de apetite"
  },
  {
    "id": "guilt_timeline",
    "en": "Pressure to \"Move On\" — Feeling behind or judged for still grieving",
    "ko": "빨리 털어내야 한다는 압박 — 아직 힘든 나를 자책하거나 눈치 보게 됨",
    "zh": "被催促“走出来”的压力 — 因仍在难过而自责或感到被评判",
    "ja": "「もう乗り越えるべき」という圧力 — まだ辛い自分を責めてしまう",
    "de": "Druck zum „Weitermachen“ — Sich rückständig fühlen, weil Trauer noch da ist",
    "fr": "Pression de « passer à autre chose » — Se sentir jugé ou coupable d’avoir encore mal",
    "es": "Presión por \"superarlo\" — Sentir prisa externa o juicio por seguir en duelo",
    "pt": "Pressão para \"seguir em frente\" — Sentir cobrança por ainda viver o luto"
  }
];

  var TIERS = {
  "low": {
    "enT": "Heavy Loss Wave — Bare-Minimum Shelter Mode Today",
    "koT": "깊은 상실의 파도 — 오늘은 최소한의 보호 모드면 충분합니다",
    "enD": "When a heavy wave hits, your only job is basic physical shelter—not productivity, not explaining yourself, and not forcing silver linings. Waves always rise and eventually soften.",
    "koD": "무거운 파도가 밀려오는 날에는 생산성이나 긍정적 의미 찾기가 필요 없습니다. 오늘의 유일한 목표는 기본적인 몸의 안전과 휴식입니다. 파도는 반드시 잦아듭니다.",
    "enS": "\"Thank you for thinking of me. Today is a heavier wave day, so I am staying offline and resting—I will reach out when I have more capacity.\"",
    "koS": "\"마음 써줘서 고마워요. 오늘은 파도가 조금 무거운 날이라 조용히 쉬면서 보내려고 해요. 기운이 조금 돌아오면 먼저 연락할게요.\"",
    "enL": [
      "Lower today’s checklist to 3 basics: water, one warm meal, and early rest.",
      "Let yourself feel the wave for 10 minutes without judging it—then wrap in a warm blanket or shower.",
      "Skip social obligations that require smiling through pain today."
    ],
    "koL": [
      "오늘 할 일은 딱 3가지로 줄이세요: 물 마시기, 따뜻한 한 끼, 일찍 눕기.",
      "슬픔을 억누르지 말고 10분만 그대로 허용한 뒤 따뜻한 샤워나 담요로 몸을 감싸세요.",
      "억지로 웃어야 하는 연락이나 자리는 오늘 하루 정중히 미루세요."
    ],
    "zhT": "沉重巨浪日 — 今天进入极简庇护模式就已足够",
    "jaT": "重い波の日 — 今日は最低限のシェルターモードで十分です",
    "deT": "Schwere Verlustwelle — Heute zählt nur der Basis-Schutzmodus",
    "frT": "Vague très lourde — Aujourd’hui, passez en mode refuge minimal",
    "zhD": "当大浪袭来时，今天唯一的任务是基本的身心庇护——不是效率，不是向别人解释，也不是强找“积极意义”。海浪会涨也会退。",
    "jaD": "重い波が来ている日は生産性も前向きな意味付けも要りません。今日やるべきことは身体を温め安全に休ませることだけ。波は必ず静まっていきます。",
    "deD": "Bei starkem Wellengang zählt heute allein körperliche Geborgenheit – keine Leistung, keine Erklärungen, kein erzwungener Trost. Wellen ebben wieder ab.",
    "frD": "Quand la vague est lourde, votre seule tâche est l’abri de base : ni productivité, ni justifications, ni positivité forcée. Les vagues finissent toujours par redescendre.",
    "zhS": "“谢谢你的关心。今天对我来说是浪头比较重的一天，我想安静离线休息一下，等缓过来我再主动联系你。”",
    "jaS": "「気にかけてくれてありがとう。今日は少し波が重い日なので静かに休んで、余力が戻ったらまた連絡します。」",
    "deS": "„Danke, dass du an mich denkst. Heute ist ein schwerer Wellentag, ich bleibe offline und ruhe mich aus – ich melde mich wieder, wenn Kraft da ist.“",
    "frS": "« Merci pour ton message. C’est une journée plus lourde aujourd’hui, je reste au calme hors ligne et je te réécrirai quand j’aurai un peu plus d’élan. »",
    "zhL": [
      "把今日清单缩减到最基础 3 件事：喝水、吃一顿热饭、早早休息。",
      "允许自己不带评判地感受 10 分钟情绪浪潮，然后裹上暖毯或洗个热水澡。",
      "今天礼貌推迟所有需要“强颜欢笑”的社交安排。"
    ],
    "jaL": [
      "今日の予定を「水・温かい食事・早めの休息」の3つだけに減らします。",
      "10分だけ感情を否定せずに受け止めた後、温かい飲み物やシャワーで体を包みます。",
      "笑顔を作らなければならない連絡や予定は今日だけ丁寧に延期します。"
    ],
    "deL": [
      "Heutige Liste auf 3 Basics kürzen: Wasser, eine warme Mahlzeit, früh ruhen.",
      "Die Welle 10 Minuten ohne Bewertung zulassen – dann warme Decke oder Dusche.",
      "Verpflichtungen absagen, bei denen Sie Schmerz weglächeln müssten."
    ],
    "frL": [
      "Réduisez la journée à 3 essentiels : boire, manger chaud, dormir tôt.",
      "Laissez la vague passer 10 min sans jugement, puis enveloppez-vous de chaleur.",
      "Reportez toute obligation demandant de faire semblant d’aller bien."
    ],
    "esT": "Ola pesada hoy — Activa modo refugio mínimo y sin exigencias",
    "esD": "Cuando golpea una ola fuerte, tu única tarea es resguardo físico básico: no rendir, no dar explicaciones ni forzar lecciones positivas. Las olas siempre suben y luego ceden.",
    "esS": "\"Gracias por acordarte de mí. Hoy es un día de ola pesada, así que descanso desconectado — te escribo cuando tenga más energía.\"",
    "esL": [
      "Reduce la lista de hoy a 3 básicos: agua, una comida tibia y descanso temprano.",
      "Permítete sentir la ola 10 minutos sin juzgarla y luego abrígate o toma una ducha tibia.",
      "Declina compromisos sociales que te obliguen a sonreír por encima del dolor."
    ],
    "ptT": "Onda pesada hoje — Ative modo abrigo mínimo e descanso",
    "ptD": "Quando bate uma onda intensa, seu único trabalho é cuidado físico básico — não produtividade, explicações ou positividade forçada. Ondas sempre sobem e depois baixam.",
    "ptS": "\"Obrigado pelo carinho. Hoje está mais pesado por aqui, então estou descansando offline — retorno assim que tiver mais fôlego.\"",
    "ptL": [
      "Reduza o dia a 3 básicos: água, uma refeição morna e dormir cedo.",
      "Sinta a onda por 10 minutos sem se julgar e depois busque um cobertor ou banho quente.",
      "Cancele encontros sociais em que precisaria forçar sorrisos hoje."
    ]
  },
  "mid": {
    "enT": "Oscillating Day — Alternate Brief Remembrance With Restorative Breaks",
    "koT": "오가는 파도의 날 — 짧은 애도와 일상 회복을 부드럽게 번갈아 주세요",
    "enD": "Research on the Dual-Process Model shows healthy grief naturally oscillates between feeling loss and taking small restorative breaks in ordinary life. Neither side erases the other.",
    "koD": "이중 과정(Dual-Process) 연구에 따르면 건강한 애도는 슬픔을 느끼는 시간과 평범한 일상으로 잠시 숨 돌리는 시간을 자연스럽게 오갑니다. 잠깐 웃어도 사랑이 줄어들지 않습니다.",
    "enS": "\"I am taking things one day at a time—I would love a quiet walk or tea together without needing to talk about heavy things the whole time.\"",
    "koS": "\"하루하루 천천히 지나가고 있어요. 무거운 얘기만 하기보다 잠깐 조용히 산책하거나 차 한 잔 함께하면 좋을 것 같아요.\"",
    "enL": [
      "Set aside 10 intentional minutes to remember or journal, then gently transition to one ordinary comfort.",
      "Accept 1 small practical favor from someone safe instead of carrying everything solo.",
      "Release guilt whenever a brief moment of lightness or laughter appears."
    ],
    "koL": [
      "10분 정도 마음을 적어 내려간 뒤, 자연스럽게 좋아하는 음악이나 산책 같은 일상으로 전환해 보세요.",
      "모든 걸 혼자 감당하지 말고 믿을 수 있는 사람의 작은 도움 1가지를 받아보세요.",
      "잠깐 숨이 트이거나 웃음이 난 순간에 죄책감을 갖지 마세요."
    ],
    "zhT": "摇摆交替日 — 在短暂怀念与日常小休之间轻柔切换",
    "jaT": "揺れ動く日 — 短い追悼と日常の小休止を交互に過ごして大丈夫です",
    "deT": "Wechselhafter Tag — Behutsames Pendeln zwischen Gedenken und Alltagspause",
    "frT": "Journée oscillante — Alternez courts instants de lien et pauses ordinaires",
    "zhD": "双过程哀伤模型研究表明，健康的哀伤本来就会在“感受失去”与“回到普通生活喘口气”之间来回摆动，两者互不背叛。",
    "jaD": "二重過程モデルの研究では、健やかなグリーフは「喪失と向き合う時間」と「日常の息抜き」を自然に行き来するとされます。少し笑っても愛は減りません。",
    "deD": "Das Dual-Prozess-Modell zeigt: Gesunde Trauer pendelt natürlich zwischen Verlustgefühl und kleinen Alltags-Erholungspausen. Keine Seite löscht die andere aus.",
    "frD": "Le modèle du double processus montre qu’un deuil sain oscille naturellement entre le chagrin et de petites pauses ordinaires, sans jamais trahir le lien.",
    "zhS": "“我在一天天慢慢适应。今天很想一起安静走走或喝杯茶，不一定要一直聊沉重的话题。”",
    "jaS": "「一日ずつゆっくり過ごしています。重い話ばかりではなく、少し散歩かお茶を静かにできたら嬉しいです。」",
    "deS": "„Ich nehme mir Tag für Tag. Ein ruhiger Spaziergang oder Tee ohne ständig über Schwere zu sprechen täte mir gut.“",
    "frS": "« Je prends les jours un par un. J’aimerais beaucoup une marche tranquille ou un thé sans parler tout le temps de choses lourdes. »",
    "zhL": [
      "留出 10 分钟专注怀念或书写，随后温和切回一件日常小慰藉（音乐/散步）。",
      "接受可靠亲友提供的一点实际帮忙，不必事事硬撑。",
      "偶尔露出笑容或觉得轻松时，请放下不必要的内疚感。"
    ],
    "jaL": [
      "10分だけ想いを綴ったら、好きな音楽や散歩など普通の日常へそっと切り替えます。",
      "すべて一人で抱えず、信頼できる人からの小さな手助けを1つ受け入れます。",
      "ふっと気が緩んだり笑えた瞬間に罪悪感を抱かないであげてください。"
    ],
    "deL": [
      "10 bewusste Minuten zum Erinnern nehmen, dann sanft zu einem Alltagstrost wechseln.",
      "Einen kleinen praktischen Gefallen von einer vertrauten Person annehmen.",
      "Schuldgefühle loslassen, falls kurz Leichtigkeit oder Lachen auftaucht."
    ],
    "frL": [
      "Accordez 10 min à l’écriture ou au souvenir, puis revenez à un petit réconfort simple.",
      "Acceptez un petit coup de main pratique d’une personne de confiance.",
      "Relâchez toute culpabilité si un instant de légèreté ou de rire apparaît."
    ],
    "esT": "Día oscilante — Alterna recuerdo breve con pausas cotidianas reparadoras",
    "esD": "El Modelo Dual muestra que un duelo sano oscila naturalmente entre contactar la pérdida y tomar descansos en la vida diaria; ninguno borra al otro.",
    "esS": "\"Voy día a día: me haría bien caminar tranquilo o tomar un té juntos sin tener que hablar solo de temas pesados.\"",
    "esL": [
      "Dedica 10 minutos conscientes a recordar o escribir y pasa luego a un gesto cotidiano amable.",
      "Acepta 1 favor práctico pequeño de alguien seguro en lugar de cargar todo solo.",
      "Suelta la culpa si hoy aparece un breve momento de calma o sonrisa."
    ],
    "ptT": "Dia oscilante — Alterne lembrança breve com pausas comuns restauradoras",
    "ptD": "Estudos do Modelo Dual mostram que o luto saudável oscila entre sentir a perda e respirar na vida cotidiana; um lado não apaga o outro.",
    "ptS": "\"Estou indo um dia de cada vez — aceitaria muito uma caminhada calma ou chá sem precisar falar só do assunto pesado.\"",
    "ptL": [
      "Separe 10 minutos intencionais para lembrar ou escrever, depois volte a um conforto simples.",
      "Aceite 1 ajuda prática pequena de alguém seguro em vez de carregar tudo sozinho.",
      "Solte a culpa caso surja um instante leve ou de riso hoje."
    ]
  },
  "high": {
    "enT": "Gentler Tide — Carrying Love Forward With Steady Ground",
    "koT": "잔잔해진 물결 — 소중한 기억을 품고 차분히 오늘을 걷는 날",
    "enD": "Today’s tide feels steadier. Grief shrinks not because love disappears, but because life slowly grows around it. Enjoy today’s steadiness without fearing future waves.",
    "koD": "오늘은 물결이 조금 잔잔한 날입니다. 슬픔이 사라져서가 아니라, 그 기억을 품은 채 삶이 천천히 넓어지고 있기 때문입니다. 오늘의 평온을 그대로 누리세요.",
    "enS": "\"Today feels a bit steadier, and I am grateful for the quiet moments that help me carry forward.\"",
    "koS": "\"오늘은 마음이 한결 차분하네요. 이 기억을 소중히 품은 채 오늘의 평온한 시간을 감사히 보내려고 해요.\"",
    "enL": [
      "Do one small life-giving thing you enjoy without guilt.",
      "Honor a meaningful memory in a quiet personal ritual if it feels warm.",
      "Remember that if a heavier wave returns next month, it is normal—not a setback."
    ],
    "koL": [
      "죄책감 없이 오늘 나를 살리는 소소한 즐거움 1가지를 선택하세요.",
      "마음이 편안하다면 따뜻한 기억을 조용히 기리는 작은 의식을 가져보세요.",
      "훗날 다시 큰 파도가 와도 후퇴가 아니라 자연스러운 흐름임을 기억하세요."
    ],
    "zhT": "较平稳的潮汐 — 带着爱与回忆稳稳走好今天",
    "jaT": "穏やかな凪の日 — 大切な記憶を抱きつつ落ち着いて歩める日",
    "deT": "Ruhigere Gezeiten — Mit Liebe und Bodenhaftung weitergehen",
    "frT": "Marée plus calme — Avancer doucement avec ancrage et tendresse",
    "zhD": "今天的浪潮显得稳当许多。哀伤变轻不是因为爱消失了，而是生命在记忆周围慢慢重新生长出空间。",
    "jaD": "今日の波は少し落ち着いています。悲しみが薄れるのは愛が消えたからではなく、その想いごと人生が少しずつ広がっているからです。",
    "deD": "Heute wirkt die Strömung ruhiger. Trauer wird nicht kleiner, weil Liebe schwindet, sondern weil das Leben langsam wieder um sie herum wächst.",
    "frD": "La marée est plus posée aujourd’hui. Le chagrin s’apaise non parce que l’amour diminue, mais parce que la vie reprend doucement de la place autour.",
    "zhS": "“今天心里感觉踏实了一些，我很感恩这些帮我稳稳向前的安静时刻。”",
    "jaS": "「今日は少し心が落ち着いています。大切な記憶を抱えて穏やかな今日を大切に過ごそうと思います。」",
    "deS": "„Heute fühlt es sich etwas ruhiger an, und ich bin dankbar für kleine Momente, die Kraft geben.“",
    "frS": "« Aujourd’hui semble un peu plus serein, et je savoure les instants calmes qui m’aident à avancer. »",
    "zhL": [
      "不带愧疚地做一件能给自己补充生机的小乐趣。",
      "若内心温暖，可用一个小巧安静的仪式纪念珍贵的记忆。",
      "记住：即便下个月大浪再回来，这也是自然起伏，不是退步。"
    ],
    "jaL": [
      "罪悪感なく、自分の心を潤す小さな楽しみを1つ選びます。",
      "気持ちが落ち着いていれば、静かに思い出を偲ぶ小さな時間を持ちます。",
      "後日また大きな波が来ても後退ではなく自然な流れだと覚えておきましょう。"
    ],
    "deL": [
      "Ohne Schuldgefühle eine kleine, lebensbejahende Freude tun.",
      "Eine wertvolle Erinnerung in einem stillen Ritual ehren, wenn es guttut.",
      "Wissen: Kehrt nächste Woche wieder eine starke Welle zurück, ist das normal."
    ],
    "frL": [
      "Offrez-vous sans culpabilité une petite activité qui vous ressource.",
      "Honorez un souvenir précieux par un geste calme si cela vous réchauffe.",
      "Rappelez-vous que si une vague plus forte revient plus tard, c’est normal."
    ],
    "esT": "Marea más serena — Llevas el afecto adelante con suelo firme",
    "esD": "La marea de hoy se siente más estable. El duelo no encoge porque falte amor, sino porque la vida vuelve a crecer alrededor.",
    "esS": "\"Hoy se siente un poco más estable y agradezco los momentos serenos para seguir caminando.\"",
    "esL": [
      "Haz una cosa pequeña que disfrutes sin sentir culpa.",
      "Honra un recuerdo valioso en un gesto íntimo si te reconforta.",
      "Recuerda que si otro mes regresa una ola pesada es natural, nunca un retroceso."
    ],
    "ptT": "Maré mais tranquila — Carregando o afeto com chão firme",
    "ptD": "Hoje parece um pouco mais sereno. O luto alivia não por falta de amor, mas porque a vida aos poucos cresce em volta.",
    "ptS": "\"Hoje está um pouco mais estável e agradeço os instantes calmos que me sustentam.\"",
    "ptL": [
      "Faça algo pequeno e gostoso para você sem culpa.",
      "Homenageie uma lembrança querida num gesto sereno se aquecer o coração.",
      "Lembre que se voltar uma onda forte mês que vem é normal — não é retrocesso."
    ]
  }
};

  var STORAGE_KEY = "dopabrain_grief_wave_v1";
  var state = { lang: 'en', vals: {}, note: '' };
  AXES.forEach(function (a) { state.vals[a.id] = 3; });

  function detectLang() {
    var p = new URLSearchParams(window.location.search).get('lang');
    if (p && SUPPORTED.indexOf(p.toLowerCase()) !== -1) return p.toLowerCase();
    var nav = (navigator.language || 'en').slice(0, 2).toLowerCase();
    return SUPPORTED.indexOf(nav) !== -1 ? nav : 'en';
  }

  function loc(o) {
    return (o && (o[state.lang] || o.en)) || '';
  }

  function pickTier(tier, suffix) {
    return (tier && (tier[state.lang + suffix] || tier['en' + suffix])) || '';
  }

  function t(key) {
    return (UI[state.lang] && UI[state.lang][key]) || UI.en[key] || '';
  }

  function sendSafeEvent(band) {
    if (typeof window.gtag === 'function') {
      window.gtag('event', "grief_companion_complete", {
        tool_slug: "grief-loss-wave-companion",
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

    document.getElementById('verdictTitle').textContent = pickTier(res.tier, 'T');
    document.getElementById('verdictDesc').textContent = pickTier(res.tier, 'D');
    document.getElementById('pctOut').textContent = res.pct + '%';
    document.getElementById('pctBar').style.width = res.pct + '%';
    document.getElementById('scriptOut').textContent = pickTier(res.tier, 'S');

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
    (pickTier(res.tier, 'L') || []).forEach(function (item) {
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
      var shareUrl = "https://dopabrain.com/portal/tools/grief-loss-wave-companion.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
      }
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute();
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "grief-loss-wave-companion",
        filename: 'dopabrain-grief-loss-wave-companion-card.png',
        badge: "GENTLE DUAL-PROCESS GRIEF CARE",
        headline: pickTier(res.tier, 'T'),
        subtitle: t('meterLabel') + ': ' + res.pct + '%',
        metrics: [
          { label: 'Index', value: res.pct + '%' },
          { label: 'Mode', value: res.band.toUpperCase() }
        ],
        quote: pickTier(res.tier, 'S'),
        accent: "#a855f7",
        accent2: "#38bdf8"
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
