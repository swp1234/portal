/* Toxic Positivity & Emotional Validation Reframer
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "Toxic Positivity & Emotional Validation Reframer | DopaBrain",
    "metaDesc": "Free 12-language Toxic Positivity & Emotional Validation Reframer. Replace dismissive \"good vibes only\" phrases with grounded, honest emotional validation and self-acceptance locally.",
    "keywords": "toxic positivity reframer, emotional validation tool, how to validate emotions, stop suppressing feelings, emotional agility exercise, dopabrain",
    "kicker": "EMOTIONAL AGILITY & HONEST VALIDATION",
    "heroTitle": "Toxic Positivity & Emotional Validation Reframer",
    "heroLead": "Forcing \"good vibes only\" or telling yourself \"others have it worse\" actually amplifies shame and emotional numbness. Rate 5 self-dismissal habits locally to replace toxic positivity with grounded emotional validation.",
    "chip1": "5 Dismissal Traps",
    "chip2": "Honest Validation",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • CHECK SELF-INVALIDATION PATTERNS (1 = RARELY, 5 = OFTEN)",
    "step1Title": "How often do you pressure yourself to \"stay positive\" over real feelings?",
    "step1Sub": "Honest reflection stays 100% private in your browser.",
    "inputLabel": "Optional: 1 difficult feeling I give myself permission to name honestly today (100% local):",
    "inputPlaceholder": "Example: I am genuinely disappointed about how that project ended, and that is allowed",
    "ctaBtn": "Generate Grounded Validation Reframe",
    "resultBadge": "STEP 2 • YOUR EMOTIONAL VALIDATION ANCHOR",
    "noteTitle": "The Honest Feeling I Am Allowing Today",
    "meterLabel": "Emotional Permission Score",
    "scriptTitle": "Grounded Validation Statement (No Forced Positivity)",
    "stepsTitle": "3 Emotional Agility Shifts Today",
    "stickyTitle": "Harsh inner voice judging your emotions?",
    "stickySub": "Reframe self-criticism in our Inner Critic Compassion Lab",
    "stickyBtn": "Compassion Lab →",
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
    "title": "독성 긍정 차단 & 감정 타당화 리프레이머 | DopaBrain",
    "metaDesc": "\"긍정적으로 생각해\", \"남들은 더 힘들어\" 같은 독성 긍정 습관을 점검하고, 억압된 감정을 있는 그대로 인정하는 건강한 감정 타당화 문장을 생성하세요.",
    "kicker": "감정 유연성 & 정직한 감정 타당화 랩",
    "heroTitle": "독성 긍정 & 감정 타당화 리프레이머",
    "heroLead": "억지로 밝은 척하거나 \"이 정도는 별거 아니야\"라며 감정을 누를수록 마음은 더 무감각해지고 지칩니다. 5가지 감정 억압 습관을 점검해 현실적이고 따뜻한 감정 타당화 문장으로 바꿔보세요.",
    "chip1": "5가지 감정 억압 함정",
    "chip2": "정직한 타당화 문장",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 감정 억압·독성 긍정 습관 점검 (1 = 거의 없음, 5 = 자주)",
    "step1Title": "힘든 감정을 억지로 긍정으로 덮으려는 습관이 얼마나 잦나요?",
    "step1Sub": "입력 내용은 100% 브라우저 로컬에만 남습니다.",
    "inputLabel": "선택: 오늘 억지로 숨기지 않고 솔직하게 인정할 감정 1가지 (100% 로컬):",
    "ctaBtn": "감정 타당화 리프레임 생성",
    "resultBadge": "2단계 • 나의 정직한 감정 타당화 앵커",
    "noteTitle": "오늘 있는 그대로 허락하는 나의 감정",
    "meterLabel": "감정 허용·타당화 지수",
    "scriptTitle": "억지 긍정 없는 건강한 감정 타당화 문장",
    "stepsTitle": "감정을 억누르지 않는 3가지 실천 전환",
    "stickyTitle": "내 감정을 스스로 비난하는 목소리가 큰가요?",
    "stickySub": "내면 비판가 → 자기연민 전환 랩에서 부드럽게 풀어보세요",
    "stickyBtn": "자기연민 랩 →",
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
    "title": "有毒积极思维与情绪接纳重构器 | DopaBrain",
    "heroTitle": "有毒积极与情绪接纳重构",
    "ctaBtn": "生成扎实的自我确认重塑语",
    "back": "← 心理健康实验室",
    "skip": "跳至工具",
    "langLabel": "语言：",
    "chip3": "100% 本地隐私",
    "step1Sub": "所有输入与评分 100% 仅保存在本地浏览器中。",
    "resetBtn": "重置",
    "storyBtn": "保存 1080×1920 总结卡 (PNG)",
    "copyBtn": "复制内容",
    "shareBtn": "分享工具",
    "faqTitle": "常见问题",
    "refTitle": "心理学框架与参考文献",
    "discTitle": "自我觉察说明：",
    "discText": "本互动工具仅供日常自我觉察与科普参考，不构成临床诊断或医疗建议。",
    "privacy": "隐私政策",
    "terms": "使用条款",
    "kicker": "情绪灵活度 • 诚实接纳与自我确认",
    "chip1": "5 大自我否定陷阱",
    "chip2": "诚实情绪确认",
    "step1Badge": "第 1 步 • 检视“强迫正能量/否定感受”习惯（1 = 极少，5 = 经常）",
    "step1Title": "你有多常强迫自己用“保持积极”去盖住真实感受？",
    "inputLabel": "可选：今天我允许自己如实命名的一种困难情绪（100% 本地）：",
    "resultBadge": "第 2 步 • 你的诚实情绪锚点",
    "noteTitle": "今天我允许自己感受的真实情绪",
    "meterLabel": "情绪允许度评分",
    "scriptTitle": "不强行鸡汤的自我确认陈述",
    "stepsTitle": "今天就能练习的 3 个情绪灵活性转变",
    "stickyTitle": "内心批评的声音一直在评判你的情绪吗？",
    "stickySub": "去“内心批评家转化实验室”温柔重塑对话",
    "stickyBtn": "自我关怀 →",
    "copied": "已复制确认语！",
    "shared": "已复制链接！",
    "savedCard": "已保存 1080×1920 总结卡 (PNG)！"
  },
  "ja": {
    "title": "トキシック・ポジティビティ解除＆感情受容ツール | DopaBrain",
    "heroTitle": "無理なポジティブ解除・感情受容",
    "ctaBtn": "地に足のついた承認フレーズを作成",
    "back": "← ウェルネスラボ",
    "skip": "ツールへ移動",
    "langLabel": "言語：",
    "chip3": "100% ローカル完結",
    "step1Sub": "入力内容と評価は 100% ブラウザ内にのみ保存されます。",
    "resetBtn": "リセット",
    "storyBtn": "1080×1920 要約カードを保存 (PNG)",
    "copyBtn": "コピー",
    "shareBtn": "ツールを共有",
    "faqTitle": "よくある質問",
    "refTitle": "心理学的フレームワークと参考文献",
    "discTitle": "セルフケアに関するご案内：",
    "discText": "本ツールは日常のセルフチェック用であり、医学的診断や治療に代わるものではありません。",
    "privacy": "プライバシーポリシー",
    "terms": "利用規約",
    "kicker": "感情のしなやかさ • 誠実な自己承認リフレーマー",
    "chip1": "5つの感情否定ワナ",
    "chip2": "誠実な承認フレーズ",
    "step1Badge": "ステップ 1 • 感情の抑圧パターンを確認（1 = まれ、5 = よくある）",
    "step1Title": "本音を隠して「前向きでいなきゃ」と自分を急かすことはどれくらいありますか？",
    "inputLabel": "任意：今日そのまま認めてあげたいしんどい感情を1つ（100%ローカル）：",
    "resultBadge": "ステップ 2 • あなたのための誠実な感情アンカー",
    "noteTitle": "今日そのまま許可する素直な感情",
    "meterLabel": "感情の許可スコア",
    "scriptTitle": "無理なポジティブ押し付けのない承認文",
    "stepsTitle": "今日できる3つの感情アジリティ・シフト",
    "stickyTitle": "内なる厳しい声があなたの感情を責めていませんか？",
    "stickySub": "インナー・クリティック思いやりラボを試す",
    "stickyBtn": "思いやりラボ →",
    "copied": "承認文をコピーしました！",
    "shared": "URLをコピーしました！",
    "savedCard": "1080×1920 要約カードを保存しました！"
  },
  "es": {
    "title": "Reencuadre de Positividad Tóxica y Validación Emocional | DopaBrain",
    "metaDesc": "Reemplaza frases como \"solo buenas vibras\" o \"otros están peor\" por validación emocional honesta y aceptación práctica en tu navegador.",
    "keywords": "positividad toxica, validacion emocional, aceptar emociones dificiles, agilidad emocional, dopabrain",
    "kicker": "AGILIDAD EMOCIONAL Y VALIDACIÓN HONESTA",
    "heroTitle": "Reencuadre contra Positividad Tóxica y Validación Emocional",
    "heroLead": "Forzar \"buena cara\" o repetir \"otros la pasan peor\" amplifica la vergüenza y el bloqueo. Evalúa 5 hábitos de invalidación para practicar aceptación honesta.",
    "chip1": "5 Trampas de invalidación",
    "chip2": "Validación honesta",
    "chip3": "100% Privado (local)",
    "step1Badge": "PASO 1 • REVISA PATRONES DE AUTOINVALIDACIÓN (1 = RARO, 5 = FRECUENTE)",
    "step1Title": "¿Con qué frecuencia te presionas para \"estar positivo\" sobre emociones reales?",
    "step1Sub": "Tu reflexión queda 100% privada en tu navegador.",
    "inputLabel": "Opcional: 1 emoción difícil que me doy permiso de nombrar con honestidad hoy (100% local):",
    "inputPlaceholder": "Ejemplo: Estoy realmente decepcionado por cómo terminó ese proyecto, y tengo derecho",
    "ctaBtn": "Generar mi ancla de validación honesta",
    "resultBadge": "PASO 2 • TU ANCLA DE VALIDACIÓN EMOCIONAL",
    "noteTitle": "La emoción honesta que me permito hoy",
    "meterLabel": "Permiso emocional sano",
    "scriptTitle": "Frase de validación realista (sin positividad forzada)",
    "stepsTitle": "3 cambios de agilidad emocional para hoy",
    "stickyTitle": "¿Una voz interna dura juzga lo que sientes?",
    "stickySub": "Reencuadra la autocrítica en el Laboratorio de Autocompasión",
    "stickyBtn": "Ir al laboratorio →",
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
    "title": "Reenquadramento de Positividade Tóxica e Validação Emocional | DopaBrain",
    "metaDesc": "Troque frases como \"só boas vibrações\" ou \"outros estão piores\" por validação emocional honesta e acolhimento realista no seu navegador.",
    "keywords": "positividade toxica, validacao emocional, acolher emocoes dificeis, agilidade emocional, dopabrain",
    "kicker": "AGILIDADE EMOCIONAL E VALIDAÇÃO HONESTA",
    "heroTitle": "Reenquadramento de Positividade Tóxica e Validação Emocional",
    "heroLead": "Forçar otimismo ou dizer a si mesmo \"não devia reclamar\" aumenta culpa e anestesia. Avalie 5 hábitos de autoinvalidação e adote falas reais.",
    "chip1": "5 Armadilhas de negação",
    "chip2": "Validação honesta",
    "chip3": "100% Privado (local)",
    "step1Badge": "PASSO 1 • OBSERVE SINAIS DE AUTOINVALIDAÇÃO (1 = RARO, 5 = FREQUENTE)",
    "step1Title": "Com que frequência você se cobra \"pensar positivo\" por cima de sentimentos reais?",
    "step1Sub": "Sua reflexão fica 100% privada no navegador.",
    "inputLabel": "Opcional: 1 sentimento difícil que me dou permissão de nomear com verdade hoje:",
    "inputPlaceholder": "Exemplo: Estou realmente frustrado com o fim daquele projeto, e tudo bem sentir isso",
    "ctaBtn": "Gerar meu reframe de validação realista",
    "resultBadge": "PASSO 2 • SUA ÂNCORA DE VALIDAÇÃO EMOCIONAL",
    "noteTitle": "O sentimento honesto que acolho hoje",
    "meterLabel": "Permissão emocional saudável",
    "scriptTitle": "Declaração realista de validação (sem otimismo forçado)",
    "stepsTitle": "3 movimentos de agilidade emocional hoje",
    "stickyTitle": "Uma voz interna severa julgando o que você sente?",
    "stickySub": "Transforme autocrítica no Laboratório de Autocompaixão",
    "stickyBtn": "Ir ao laboratório →",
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
    "title": "Toxische Positivität & Emotionale Validierung | DopaBrain",
    "heroTitle": "Toxische Positivität Reframer",
    "ctaBtn": "Geerdete Validierung erstellen",
    "back": "← Mental-Wellness-Labor",
    "skip": "Zum Tool springen",
    "langLabel": "Sprache:",
    "chip3": "100% Privat (Lokal)",
    "step1Sub": "Deine Angaben bleiben zu 100% lokal in deinem Browser.",
    "resetBtn": "Zurücksetzen",
    "storyBtn": "1080×1920 Karte speichern (PNG)",
    "copyBtn": "Kopieren",
    "shareBtn": "Tool teilen",
    "faqTitle": "Häufig gestellte Fragen",
    "refTitle": "Psychologische Grundlagen & Quellen",
    "discTitle": "Hinweis zur Selbstreflexion:",
    "discText": "Dieses interaktive Tool dient der eigenen Reflexion im Alltag und ersetzt keine klinische Diagnose oder Therapie.",
    "privacy": "Datenschutz",
    "terms": "Nutzungsbedingungen",
    "kicker": "EMOTIONALE AGILITÄT & EHRLICHE VALIDIERUNG",
    "chip1": "5 Abwertungs-Fallen",
    "chip2": "Ehrliche Validierung",
    "step1Badge": "SCHRITT 1 • SELBST-ABWERTUNG PRÜFEN (1 = SELTEN, 5 = OFT)",
    "step1Title": "Wie oft setzt du dich unter Druck, trotz echter Gefühle „positiv zu bleiben“?",
    "inputLabel": "Optional: Ein schwieriges Gefühl, das ich heute ehrlich benennen darf (100% lokal):",
    "resultBadge": "SCHRITT 2 • DEIN EHRLICHER EMOTIONS-ANKER",
    "noteTitle": "Das ehrliche Gefühl, das ich heute zulasse",
    "meterLabel": "Emotionale Erlaubnis-Punktzahl",
    "scriptTitle": "Geerdeter Validierungssatz (ohne Zwangs-Positivität)",
    "stepsTitle": "3 Schritte zu mehr emotionaler Agilität heute",
    "stickyTitle": "Urteilt eine harte innere Stimme über deine Gefühle?",
    "stickySub": "Im Inner-Critic-Mitgefühlslabor sanft umformulieren",
    "stickyBtn": "Mitgefühlslabor →",
    "copied": "Validierung kopiert!",
    "shared": "Link kopiert!",
    "savedCard": "1080×1920 PNG-Karte gespeichert!"
  },
  "fr": {
    "title": "Recadrage Positivité Toxique & Validation | DopaBrain",
    "heroTitle": "Positivité Toxique & Validation",
    "ctaBtn": "Générer ma validation sincère",
    "back": "← Labo Bien-Être Mental",
    "skip": "Aller à l’outil",
    "langLabel": "Langue :",
    "chip3": "100% Privé (Local)",
    "step1Sub": "Vos réponses restent 100% locales dans votre navigateur.",
    "resetBtn": "Réinitialiser",
    "storyBtn": "Enregistrer la carte 1080×1920 (PNG)",
    "copyBtn": "Copier",
    "shareBtn": "Partager",
    "faqTitle": "Questions Fréquentes",
    "refTitle": "Cadres Psychologiques et Références",
    "discTitle": "Note d’auto-réflexion :",
    "discText": "Cet espace interactif est un outil éducatif de réflexion personnelle, et non un diagnostic clinique ou traitement médical.",
    "privacy": "Confidentialité",
    "terms": "Conditions",
    "kicker": "AGILITÉ ÉMOTIONNELLE & VALIDATION SINCÈRE",
    "chip1": "5 pièges de déni",
    "chip2": "Validation honnête",
    "step1Badge": "ÉTAPE 1 • REPÉRER L’AUTO-INVALIDATION (1 = RARE, 5 = SOUVENT)",
    "step1Title": "À quelle fréquence vous forcez-vous à « rester positif » sur une vraie peine ?",
    "inputLabel": "Optionnel : 1 émotion difficile que je m’autorise à nommer aujourd’hui (100% local) :",
    "resultBadge": "ÉTAPE 2 • VOTRE ANCRE DE VALIDATION ÉMOTIONNELLE",
    "noteTitle": "L’émotion honnête que j’accueille aujourd’hui",
    "meterLabel": "Indice de permission émotionnelle",
    "scriptTitle": "Phrase de validation sans positivité forcée",
    "stepsTitle": "3 ajustements d’agilité émotionnelle pour aujourd’hui",
    "stickyTitle": "Une voix intérieure sévère juge vos émotions ?",
    "stickySub": "Transformez l’autocritique dans notre Labo Compassion",
    "stickyBtn": "Labo Compassion →",
    "copied": "Phrase copiée !",
    "shared": "Lien copié !",
    "savedCard": "Carte PNG 1080×1920 enregistrée !"
  },
  "ru": {
    "title": "Рефреймер токсичного позитива и валидации | DopaBrain",
    "heroTitle": "Токсичный позитив и валидация",
    "ctaBtn": "Создать честную поддержку",
    "back": "← Wellness Lab"
  },
  "hi": {
    "title": "टॉक्सिक पॉज़िटिविटी और इमोशनल वैलिडेशन टूल | DopaBrain",
    "heroTitle": "इमोशनल वैलिडेशन रिफ्रेमर",
    "ctaBtn": "ईमानदार रिफ्रेम बनाएँ",
    "back": "← Wellness Lab"
  },
  "id": {
    "title": "Reframer Toxic Positivity & Validasi Emosi | DopaBrain",
    "heroTitle": "Validasi Emosi & Toxic Positivity",
    "ctaBtn": "Buat Validasi Jujur",
    "back": "← Wellness Lab"
  },
  "tr": {
    "title": "Toksik Pozitiflik ve Duygusal Onaylama Aracı | DopaBrain",
    "heroTitle": "Toksik Pozitiflik Çözücü",
    "ctaBtn": "Dürüst Onaylama Oluştur",
    "back": "← Wellness Lab"
  }
};

  var AXES = [
  {
    "id": "minimize",
    "en": "Comparative Minimizing — \"Other people have it worse, I should not complain\"",
    "ko": "비교 축소 — \"나보다 힘든 사람도 많은데 투정 부리면 안 돼\"",
    "zh": "比较式贬低 — “别人比我惨多了，我没资格抱怨”",
    "ja": "比較による過小評価 — 「もっと大変な人もいるのに弱音を吐いてはいけない」",
    "de": "Vergleichendes Kleinreden — „Anderen geht es schlechter, ich darf nicht klagen“",
    "fr": "Minimisation par comparaison — « D’autres ont pire, je ne devrais pas me plaindre »",
    "es": "Minimización comparativa — \"Hay gente mucho peor, no debería quejarme\"",
    "pt": "Minimização comparativa — \"Tem gente muito pior, não posso reclamar\""
  },
  {
    "id": "silver_lining",
    "en": "Premature Silver Lining — Rushing to find a \"lesson\" before feeling hurt",
    "ko": "성급한 교훈 찾기 — 아픔을 느끼기도 전에 \"다 배움이야\"로 덮음",
    "zh": "过早找意义 — 还没来得及难过，就急着强迫自己“从中吸取教训”",
    "ja": "早すぎるポジティブ変換 — 傷つきを感じる前に無理やり「学び」を探してしまう",
    "de": "Voreiliger Silberstreif — Sofort eine „Lektion“ suchen, bevor man Schmerz fühlen darf",
    "fr": "Positivité précipitée — Chercher vite « la leçon » avant même de ressentir la peine",
    "es": "Lección apresurada — Correr a buscar \"el lado bueno\" antes de sentir la pena",
    "pt": "Lição apressada — Correr para achar \"lado positivo\" antes mesmo de sentir a dor"
  },
  {
    "id": "hide_mask",
    "en": "Smiling Mask — Saying \"I am fine!\" automatically even when overwhelmed",
    "ko": "괜찮은 척 가면 — 무너질 것 같아도 습관적으로 \"나 괜찮아\"라고 말함",
    "zh": "微笑面具 — 明明快崩溃了，嘴上还是脱口而出“我没事！”",
    "ja": "笑顔の仮面 — 限界に近いときでも反射的に「大丈夫！」と答えてしまう",
    "de": "Lächel-Maske — Automatisch „Mir geht’s gut!“ sagen, obwohl alles zu viel ist",
    "fr": "Masque souriant — Répondre « Ça va ! » par automatisme alors qu’on est submergé",
    "es": "Máscara sonriente — Responder \"¡todo bien!\" en automático estando desbordado",
    "pt": "Máscara sorridente — Dizer \"tudo ótimo!\" no automático mesmo sobrecarregado"
  },
  {
    "id": "guilt_sad",
    "en": "Guilt Over Negative Moods — Treating sadness or anger as personal weakness",
    "ko": "부정 감정 죄책감 — 슬픔·분노를 나약함이나 실패로 취급함",
    "zh": "因负面情绪愧疚 — 把难过、生气或疲惫当成个人软弱",
    "ja": "ネガティブ感情への罪悪感 — 悲しみや怒りを自分の弱さ・欠点のように感じる",
    "de": "Schuld bei schweren Gefühlen — Traurigkeit oder Wut als persönliche Schwäche werten",
    "fr": "Culpabilité d’émotions négatives — Voir la tristesse ou la colère comme une faiblesse",
    "es": "Culpa por sentir malestar — Tratar tristeza o enojo como debilidad personal",
    "pt": "Culpa por sentir dor — Tratar tristeza ou raiva como fraqueza pessoal"
  },
  {
    "id": "numb_out",
    "en": "Emotional Numbing — Pushing feelings down until everything feels flat",
    "ko": "감정 마비 — 불편한 감정을 계속 누르다 결국 기쁨까지 무뎌짐",
    "zh": "情绪麻木 — 反复把真实感受压下去，直到整个人变得空洞麻木",
    "ja": "感情の麻痺 — 気持ちを押し込め続けた結果、何も感じにくくなっている",
    "de": "Gefühlstaubheit — Gefühle so lange wegdrücken, bis alles nur noch flach wirkt",
    "fr": "Engourdissement — Refouler ses ressentis jusqu’à ne plus rien sentir de net",
    "es": "Entumecimiento emocional — Tapar lo incómodo hasta sentir todo apagado",
    "pt": "Anestesia emocional — Engolir emoções até tudo parecer cinza e sem graça"
  }
];

  var TIERS = {
  "low": {
    "enT": "High Toxic-Positivity Pressure — Drop the Mask Safely",
    "koT": "강한 독성 긍정 압박 — 억지 미소 가면을 내려놓으세요",
    "enD": "Suppressing difficult emotions takes enormous energy and fuels numbness. Naming pain honestly is not pessimism—it is how emotions actually metabolize.",
    "koD": "불편한 감정을 억누르는 데 막대한 에너지가 새고 있습니다. 힘듦을 인정하는 것은 비관이 아니라 감정이 지나가도록 여는 유일한 통로입니다.",
    "enS": "\"This genuinely hurts right now, and I do not need to spin it into a silver lining today. Both grief and hope can coexist.\"",
    "koS": "\"지금 이건 진짜 속상하고 힘든 일이야. 오늘 억지로 긍정적인 교훈을 찾지 않아도 괜찮아. 힘듦과 희망은 함께 있을 수 있어.\"",
    "enL": [
      "Replace \"At least...\" with \"This is genuinely hard right now, and it makes sense that I feel this way.\"",
      "Name the exact emotion with granularity (disappointed, lonely, drained—not just \"bad\").",
      "Allow 5 minutes of honest feeling without fixing, debating, or cheering yourself up."
    ],
    "koL": [
      "\"그래도 다행히...\" 대신 \"지금 이건 진짜 버겁고, 이렇게 느끼는 게 당연해\"로 바꿔 말하세요.",
      "\"기분 별로\" 대신 구체적 감정 이름(서운함·허탈함·외로움)을 붙여 주세요.",
      "5분 동안 감정을 고치려 들지 말고 그대로 느껴지도록 두세요."
    ],
    "zhT": "强迫正能量压力较高 — 先安全地摘下面具",
    "jaT": "強いポジティブ強制のプレッシャー — 安心して仮面を下ろそう",
    "deT": "Hoher Druck zur Zwangs-Positivität — Maske sicher abnehmen",
    "frT": "Forte pression à la positivité — Déposer le masque en sécurité",
    "zhD": "压抑痛苦情绪需要耗费巨大心理能量，反而更容易走向麻木。如实说出“这里很痛”不是悲观，而是情绪真正得以消化的方式。",
    "jaD": "つらい感情を抑え込むには膨大なエネルギーが必要で、無感覚につながります。痛みを言葉にすることは後ろ向きではなく、感情が自然に消化されるプロセスです。",
    "deD": "Schwierige Gefühle zu unterdrücken kostet enorm viel Kraft. Schmerz ehrlich zu benennen ist kein Pessimismus – so verstoffwechselt sich Emotion.",
    "frD": "Réprimer les émotions difficiles épuise et mène à l’engourdissement. Nommer la peine honnêtement n’est pas du pessimisme : c’est ainsi qu’elle se digère.",
    "zhS": "“这件事现在真的很让人难受，我今天不需要硬把它包装成好事。悲伤和希望可以同时存在。”",
    "jaS": "「今は本当にしんどい。今日のうちに無理やり『良いこと』に言い換えなくていい。悲しみと希望は同居していい。」",
    "deS": "„Das tut gerade wirklich weh, und ich muss heute keinen Silberstreif daraus drehen. Trauer und Hoffnung dürfen nebeneinander stehen.“",
    "frS": "« Cela fait vraiment mal en ce moment, et je n’ai pas besoin d’en tirer du positif aujourd’hui. Peine et espoir peuvent coexister. »",
    "zhL": [
      "把“至少……”换成“这件事此刻确实很难，我有这种感觉很正常”。",
      "用更精准的词汇命名感受（失落、委屈、精疲力竭——不只是“心情差”）。",
      "给自己 5 分钟只如实感受，不急着解决、辩论或哄自己开心。"
    ],
    "jaL": [
      "「少なくとも…」を「今は本当につらい、そう感じるのは自然だ」に言い換える。",
      "「嫌だ」だけでなく「がっかり・孤独・消耗している」など感情に正確な名前をつける。",
      "解決や励ましを急がず、ただ5分間そのままの感情に寄り添う。"
    ],
    "deL": [
      "„Wenigstens…“ ersetzen durch „Das ist gerade echt schwer, und mein Gefühl ergibt Sinn.“",
      "Das genaue Gefühl benennen (enttäuscht, einsam, ausgelaugt – nicht nur „schlecht“).",
      "5 Minuten ehrlich fühlen lassen, ohne sofort zu reparieren oder schönzureden."
    ],
    "frL": [
      "Remplacez « Au moins… » par « C’est vraiment dur ici, et mon ressenti a du sens. »",
      "Nommez l’émotion précisément (déçu, seul, vidé — pas juste « mal »).",
      "Accordez 5 minutes d’accueil honnête sans chercher à réparer ni consoler de force."
    ],
    "esT": "Fuerte presión de positividad tóxica — Baja la máscara con seguridad",
    "esD": "Reprimir emociones difíciles consume enorme energía y genera bloqueo. Nombrar el dolor con honestidad no es pesimismo: es la forma en que las emociones se procesan.",
    "esS": "\"Esto duele de verdad ahora mismo y no necesito forzarle una moraleja hoy. Duelo y esperanza pueden convivir.\"",
    "esL": [
      "Cambia \"Al menos...\" por \"Esto es realmente difícil ahora y tiene sentido que me sienta así\".",
      "Nombra la emoción exacta (decepción, soledad, agotamiento — no solo \"mal\").",
      "Permítete sentir 5 minutos sin corregirte, debatir ni animarte a la fuerza."
    ],
    "ptT": "Alta cobrança de positividade tóxica — Tire a máscara com segurança",
    "ptD": "Reprimir emoções difíceis consome energia imensa e leva à dormência. Nomear a dor com verdade não é pessimismo — é como o sistema nervoso metaboliza vivências.",
    "ptS": "\"Isso dói de verdade agora e não preciso inventar um lado bom hoje. Tristeza e esperança cabem juntas.\"",
    "ptL": [
      "Troque \"Pelo menos...\" por \"Isso está difícil de verdade agora, e faz sentido eu me sentir assim\".",
      "Nomeie a emoção específica (frustração, solidão, exaustão — em vez de apenas \"mal\").",
      "Permita 5 minutos de sentimento honesto sem se corrigir nem forçar ânimo."
    ]
  },
  "mid": {
    "enT": "Mixed Validation Habit — Practice \"Both-And\" Honesty",
    "koT": "혼합형 감정 수용 — \"둘 다 맞다(Both-And)\" 연습 구간",
    "enD": "You accept emotions in theory, yet pressure yourself to bounce back quickly when stressed. Replacing \"but\" with \"and\" unlocks emotional agility.",
    "koD": "감정 존중의 중요성을 알지만 스트레스가 오면 빨리 털어내야 한다는 압박이 올라옵니다. \"하지만\"을 \"그리고\"로 바꾸는 연습이 효과적입니다.",
    "enS": "\"I am grateful for what works AND I am exhausted by what is hard right now. Both are completely true.\"",
    "koS": "\"감사한 점도 있지만, 지금 이 부분은 정말 지치고 힘들어. 두 마음 다 내 진짜 감정이야.\"",
    "enL": [
      "Catch yourself before saying \"I shouldn’t feel this way\"—swap it for \"I notice I am feeling...\"",
      "Tell one safe friend the unedited truth instead of \"I am fine.\"",
      "Treat emotions as useful weather data, never commands or character flaws."
    ],
    "koL": [
      "\"이러면 안 되는데\"가 나올 때 \"지금 내 안에 이런 감정이 올라왔구나\"로 관찰자 시점을 쓰세요.",
      "신뢰하는 사람 1명에게 \"괜찮아\" 대신 오늘의 솔직한 1줄을 전해 보세요.",
      "감정을 고쳐야 할 결함이 아니라 상태를 알려주는 날씨 데이터로 대하세요."
    ],
    "zhT": "情绪接纳摇摆期 — 练习“既……又……”的双重诚实",
    "jaT": "感情受容のゆらぎ — 「〜であり、かつ〜でもある」誠実さを練習",
    "deT": "Gemischte Gewohnheit — „Sowohl-als-auch“-Ehrlichkeit üben",
    "frT": "Habitude mixte — Pratiquer l’honnêteté du « et en même temps »",
    "zhD": "你在理智上接纳情绪，但压力大时仍催促自己赶快好起来。把“但是”换成“而且”，能立刻打开情绪弹性。",
    "jaD": "頭では感情を受け入れつつも、忙しいと早く立ち直るよう自分を急かしがちです。「でも」を「そして」に変えると心が柔軟になります。",
    "deD": "Theoretisch akzeptieren Sie Gefühle, drängen sich bei Stress aber zur schnellen Besserung. „Und“ statt „Aber“ öffnet emotionale Agilität.",
    "frD": "Vous acceptez vos émotions en théorie, tout en vous pressant d’aller mieux. Remplacer « mais » par « et » libère l’agilité émotionnelle.",
    "zhS": "“我感谢生活里顺遂的部分，同时也对眼下艰难的部分感到疲惫——这两件事都是真的。”",
    "jaS": "「うまくいっていることへの感謝と、今のしんどさへの疲れは、両方とも本当で同時に存在していい。」",
    "deS": "„Ich bin dankbar für das, was läuft, UND erschöpft von dem, was gerade schwer ist. Beides stimmt.“",
    "frS": "« Je suis reconnaissant pour ce qui va ET épuisé par ce qui pèse en ce moment. Les deux sont vrais. »",
    "zhL": [
      "一旦冒出“我不该这么想”，立刻改口为“我注意到自己正在感到……”。",
      "向一位值得信任的朋友说出不加滤镜的真话，而不是敷衍“我挺好”。",
      "把情绪当成有用的天气数据，而不是命令或人格缺陷。"
    ],
    "jaL": [
      "「こう感じるべきじゃない」と浮かんだら「今こう感じているな」と言い換える。",
      "信頼できる友人1人に「大丈夫」ではなく飾らない本音を話してみる。",
      "感情を命令や欠陥ではなく、今の天気予報データとして受け止める。"
    ],
    "deL": [
      "„Ich sollte nicht so fühlen“ umwandeln in „Ich merke, dass ich gerade … fühle.“",
      "Einer vertrauten Person einmal ehrlich antworten statt automatisch „Alles gut“.",
      "Gefühle als nützliche Wetterdaten betrachten, nie als Befehl oder Charakterfehler."
    ],
    "frL": [
      "Remplacez « Je ne devrais pas ressentir ça » par « Je remarque que je ressens… »",
      "Confiez la vraie réponse à un proche de confiance au lieu de « Ça va ».",
      "Traitez les émotions comme une météo utile, jamais comme un ordre ou un défaut."
    ],
    "esT": "Validación mixta — Practica la honestidad del \"Y además\"",
    "esD": "Aceptas tus emociones en teoría, pero bajo estrés te apuras por estar bien rápido. Cambiar \"pero\" por \"y\" abre flexibilidad real.",
    "esS": "\"Agradezco lo que sí funciona Y estoy agotado por lo que cuesta hoy. Ambas cosas son ciertas.\"",
    "esL": [
      "Frena antes de decir \"No debería sentir esto\"; cámbialo por \"Noto que siento...\".",
      "Cuéntale la verdad sin filtros a una amistad de confianza en lugar de \"¡todo bien!\".",
      "Lee las emociones como datos del clima interno, nunca como fallas morales."
    ],
    "ptT": "Validação mista — Pratique a sinceridade do \"E também\"",
    "ptD": "Você entende emoções na teoria, mas no estresse se cobra virar a página depressa. Trocar \"mas\" por \"e\" destrava leveza.",
    "ptS": "\"Sou grato pelo que funciona E estou exausto pelo que pesa hoje. As duas verdades existem.\"",
    "ptL": [
      "Note quando pensar \"Não devia sentir isso\" e troque para \"Percebo que estou sentindo...\".",
      "Conte a verdade sem filtro a um amigo seguro em vez do automático \"tudo bem!\".",
      "Trate emoções como dados climáticos internos, nunca como defeito de caráter."
    ]
  },
  "high": {
    "enT": "Strong Emotional Agility — Honest, Grounded Self-Validation",
    "koT": "건강한 감정 유연성 — 정직하고 단단한 자기 타당화 유지 중",
    "enD": "You let difficult emotions exist without forcing fake optimism. Keep holding that honest space for yourself and others.",
    "koD": "억지 긍정 없이 감정을 있는 그대로 바라보는 건강한 태도를 갖추고 있습니다. 이 정직한 여유를 계속 지켜가세요.",
    "enS": "\"Every emotion carries information without defining my whole future. I can feel this honestly and still move forward.\"",
    "koS": "\"모든 감정은 나를 무너뜨리는 적이 아니라 중요한 신호다. 솔직히 느끼면서도 내 길을 걸어갈 수 있다.\"",
    "enL": [
      "Continue using \"and\" statements to hold complex feelings calmly.",
      "Model honest validation for friends (\"That really stinks—I am here with you\").",
      "Check in briefly when big life changes stir unexpected grief or relief."
    ],
    "koL": [
      "복합적인 감정을 \"그리고\" 문장으로 부드럽게 품는 습관을 유지하세요.",
      "주변이 힘들 때도 조언 대신 \"정말 속상했겠다\"로 먼저 타당화해 주세요.",
      "큰 변화가 올 때 예상치 못한 감정도 반갑게 맞아 주세요."
    ],
    "zhT": "强大的情绪灵活度 — 诚实而稳固的自我接纳",
    "jaT": "高い感情アジリティ — 誠実で地に足のついた自己肯定ができています",
    "deT": "Starke emotionale Agilität — Ehrliche, geerdete Selbstvalidierung",
    "frT": "Belle agilité émotionnelle — Auto-validation sincère et posée",
    "zhD": "你允许困难情绪自然存在，不靠强颜欢笑掩饰。请继续为自己和身边人保留这份真实的空间。",
    "jaD": "つらい感情にも無理に笑顔をかぶせず、そのまま存在を認められています。ご自身と周囲へのその誠実な空間を大切にしてください。",
    "deD": "Sie lassen schwere Gefühle da sein, ohne künstlichen Optimismus zu erzwingen. Bewahren Sie diesen ehrlichen Raum.",
    "frD": "Vous laissez les émotions difficiles exister sans optimisme forcé. Gardez cet espace sincère.",
    "zhS": "“每一种情绪都带着信息，但不会决定我的全部未来。我可以诚实感受并继续前行。”",
    "jaS": "「どの感情も大切な情報を持っているだけで、私の未来すべてを決めはしない。正直に感じながら前へ進める。」",
    "deS": "„Jedes Gefühl trägt eine Information, ohne meine ganze Zukunft festzulegen. Ich kann es ehrlich spüren und weitergehen.“",
    "frS": "« Chaque émotion porte une information sans définir tout mon avenir. Je peux la ressentir honnêtement et avancer. »",
    "zhL": [
      "继续用“既……又……”语句平稳容纳复杂感受。",
      "为朋友示范真诚倾听（“这真的很难受，我陪着你”）。",
      "生活发生重大变化时，给意外涌出的悲喜留出一点消化时间。"
    ],
    "jaL": [
      "複雑な気持ちを「〜かつ〜」の言葉で落ち着いて抱える習慣を続ける。",
      "友人にも「それは本当につらかったね」と誠実な共感を示す。",
      "大きな転機のときに湧く意外な寂しさや安堵にも少し時間を用意する。"
    ],
    "deL": [
      "Weiterhin „Und“-Aussagen nutzen, um komplexe Gefühle ruhig zu halten.",
      "Ehrliche Validierung im Freundeskreis vorleben („Das klingt echt schwer – ich bin da“).",
      "Bei großen Lebensänderungen gemischten Gefühlen bewusst Raum geben."
    ],
    "frL": [
      "Continuez les formulations « et » pour accueillir les émotions complexes.",
      "Offrez cette écoute honnête à vos proches (« C’est vraiment dur, je suis là »).",
      "Accordez un court temps d’accueil lors des grands changements de vie."
    ],
    "esT": "Buena agilidad emocional — Autovalidación honesta y firme",
    "esD": "Dejas espacio a emociones difíciles sin fingir optimismo falso. Sigue sosteniendo esa honestidad serena.",
    "esS": "\"Cada emoción trae información sin definir todo mi futuro. Puedo sentir esto con honestidad y seguir adelante.\"",
    "esL": [
      "Sigue usando frases con \"y\" para sostener sentimientos complejos con calma.",
      "Modela validación real con amigos (\"Qué duro suena eso — aquí estoy contigo\").",
      "Haz chequeos breves cuando grandes cambios mezclen alivio y pena."
    ],
    "ptT": "Agilidade emocional sólida — Autovalidação lúcida e gentil",
    "ptD": "Você acolhe emoções difíceis sem falsos discursos otimistas.",
    "ptS": "\"Toda emoção traz informação sem ditar todo o meu futuro. Posso sentir isso com verdade e seguir em paz.\"",
    "ptL": [
      "Mantenha declarações de \"e\" para sustentar sentimentos mistos.",
      "Pratique validação genuína com pessoas queridas (\"Isso pesa mesmo — estou aqui com você\").",
      "Faça pausas breves de escuta sempre que mudanças grandes trouxerem emoções mistas."
    ]
  }
};

  var STORAGE_KEY = "dopabrain_emo_val_v1";
  var state = { lang: 'en', vals: {}, note: '' };
  AXES.forEach(function (a) { state.vals[a.id] = 3; });

  function detectLang() {
    var p = new URLSearchParams(window.location.search).get('lang');
    if (p && SUPPORTED.indexOf(p.toLowerCase()) !== -1) return p.toLowerCase();
    var nav = (navigator.language || 'en').slice(0, 2).toLowerCase();
    return SUPPORTED.indexOf(nav) !== -1 ? nav : 'en';
  }

  function pickTier(tier, suffix) {
    return (tier && (tier[state.lang + suffix] || tier['en' + suffix])) || '';
  }

  function t(key) {
    return (UI[state.lang] && UI[state.lang][key]) || UI.en[key] || '';
  }

  function sendSafeEvent(band) {
    if (typeof window.gtag === 'function') {
      window.gtag('event', "emotional_validation_complete", {
        tool_slug: "emotional-validation-reframer",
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
      lbl.textContent = ax[state.lang] || ax.en;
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
      var shareUrl = "https://dopabrain.com/portal/tools/emotional-validation-reframer.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
      }
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute();
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "emotional-validation-reframer",
        filename: 'dopabrain-emotional-validation-reframer-card.png',
        badge: "EMOTIONAL AGILITY & HONEST VALIDATION",
        headline: pickTier(res.tier, 'T'),
        subtitle: t('meterLabel') + ': ' + res.pct + '%',
        metrics: [
          { label: 'Index', value: res.pct + '%' },
          { label: 'Mode', value: res.band.toUpperCase() }
        ],
        quote: pickTier(res.tier, 'S'),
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
