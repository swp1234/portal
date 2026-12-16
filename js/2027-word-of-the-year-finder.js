/* 2027 Word of the Year Finder — Anti-Resolution Compass
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 8+ languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "2027 Word of the Year Finder — Anti-Resolution Compass | DopaBrain",
    "skip": "Skip to Tool",
    "back": "← Mental Wellness Lab",
    "langLabel": "Language:",
    "kicker": "IDENTITY PSYCHOLOGY • 2027 WORD COMPASS",
    "heroTitle": "2027 Word of the Year Finder — Anti-Resolution Compass",
    "heroLead": "80% of rigid resolutions collapse by February. Dial in your 5 true needs for 2027 to receive a memorable guiding Word, anti-burnout rule, and Story Card.",
    "chip1": "1 Compass Word",
    "chip2": "1080×1920 Word Card",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • DIAL YOUR 2027 HUNGER LEVEL (1 = HAVE PLENTY, 5 = CRAVE DEEPLY IN 2027)",
    "step1Title": "What is your nervous system most hungry for in 2027?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: 1 rigid habit from 2026 you are leaving behind (100% local):",
    "ctaBtn": "Reveal My 2027 Word of the Year",
    "resetBtn": "Reset",
    "resultBadge": "STEP 2 • YOUR 2027 COMPASS WORD & ANTI-BURNOUT ANCHOR",
    "noteTitle": "2026 Habit I Am Leaving Behind",
    "meterLabel": "2027 Shift Readiness Index",
    "scriptTitle": "Your 2027 Guiding Mantra & Anti-Word (Copy & Pin)",
    "stepsTitle": "3 Micro-Rituals That Keep This Word Alive Past February",
    "storyBtn": "Save 1080×1920 Word Card (PNG)",
    "copyBtn": "Copy Word Mantra",
    "shareBtn": "Challenge a Friend",
    "faqTitle": "Frequently Asked Questions",
    "refTitle": "Psychological Frameworks & References",
    "discTitle": "Editorial Self-Reflection Disclaimer:",
    "discText": "This interactive workspace is an educational self-reflection tool, not clinical diagnosis or medical treatment.",
    "privacy": "Privacy Policy",
    "terms": "Terms",
    "stickyTitle": "Want to align your 2027 Word with your 10-year self?",
    "stickySub": "Explore the free Future Self Continuity Test",
    "stickyBtn": "Future Self →",
    "metaDesc": "Skip brittle 10-item New Year resolutions. Rate 5 nervous-system needs locally to uncover your 2027 Word of the Year & 1080×1920 Card.",
    "copied": "2027 Word mantra copied!",
    "shared": "Friend challenge link copied!",
    "savedCard": "2027 Word Card PNG saved!"
  },
  "ko": {
    "chip3": "100% 로컬 비공개",
    "skip": "도구 본문으로 이동",
    "back": "← 멘탈 웰니스 랩",
    "langLabel": "언어:",
    "resetBtn": "초기화",
    "copyBtn": "문장 복사",
    "shareBtn": "친구에게 공유",
    "copied": "2027 키워드 문장을 복사했습니다!",
    "shared": "친구 챌린지 링크를 복사했습니다!",
    "savedCard": "2027 올해의 단어 PNG 카드를 저장했습니다!",
    "faqTitle": "자주 묻는 질문",
    "refTitle": "심리학적 프레임워크 및 참고문헌",
    "discTitle": "편집 및 자기성찰 안내:",
    "discText": "본 인터랙티브 도구는 교육용 자기성찰 도구이며 임상 진단이나 의학적 치료가 아닙니다.",
    "privacy": "개인정보처리방침",
    "terms": "이용약관",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
    "noteTitle": "2026년에 두고 갈 습관",
    "storyBtn": "1080×1920 올해의 단어 카드 (PNG)",
    "title": "2027 올해의 단어 찾기 — 작심삼일 없는 새해 나침반 | DopaBrain",
    "metaDesc": "2월이면 무너지는 10가지 새해 결심 대신, 5가지 심리 욕구로 나만의 2027 올해의 단어와 모바일 배경화면 카드를 만들어 보세요.",
    "kicker": "정체성 심리학 • 2027 올해의 단어",
    "heroTitle": "2027 올해의 단어 찾기 — 작심삼일 없는 새해 나침반",
    "heroLead": "거창한 계획표 10개보다 나를 지켜주는 단어 1개가 더 오래갑니다. 지금 내 신경계가 가장 갈망하는 가치를 골라보세요.",
    "chip1": "나침반 단어 1개",
    "chip2": "1080×1920 배경 카드",
    "step1Badge": "1단계 • 2027년에 내가 가장 고픈 욕구 (1 = 이미 충분함, 5 = 절실히 원함)",
    "step1Title": "지금 내 마음과 신경계가 2027년에 가장 바라는 것은?",
    "inputLabel": "선택: 2026년에 두고 갈 피곤한 습관 1가지 (100% 로컬):",
    "ctaBtn": "내 2027 올해의 단어 확인하기",
    "resultBadge": "2단계 • 나의 2027 올해의 단어 & 버릴 키워드",
    "meterLabel": "2027 전환 에너지 지수",
    "scriptTitle": "2027 나침반 문장 & 버릴 단어 (복사·고정)",
    "stepsTitle": "2월 이후에도 이 단어가 살아있게 하는 3가지 습관",
    "stickyTitle": "이 단어가 10년 뒤 나와 어떻게 이어질까요?",
    "stickySub": "무료 미래의 나 연속성 테스트 (3분)",
    "stickyBtn": "미래의 나 →"
  },
  "ja": {
    "chip3": "100% ローカル非公開",
    "skip": "ツール本文へ移動",
    "back": "← メンタル・ウェルネスラボ",
    "langLabel": "言語:",
    "resetBtn": "リセット",
    "copyBtn": "コピー",
    "shareBtn": "友達とシェア",
    "copied": "クリップボードにコピーしました！",
    "shared": "共有リンクをコピーしました！",
    "savedCard": "1080×1920 カードを保存しました！",
    "faqTitle": "よくある質問",
    "refTitle": "心理学フレームワーク・参考文献",
    "discTitle": "セルフチェックに関するご注意:",
    "discText": "本ツールは教育・自己理解を目的としたセルフチェックであり、医師による臨床診断や治療の代替ではありません。",
    "privacy": "プライバシーポリシー",
    "terms": "利用規約",
    "step1Sub": "入力内容はすべてブラウザ内で完結し、外部サーバーへ送信されることはありません。",
    "noteTitle": "ローカル記録メモ",
    "title": "2027年 今年の漢字・テーマ診断（Word Finder）| DopaBrain",
    "metaDesc": "2月に挫折しがちな抱負の代わりに、今の心が本当に求める2027年のテーマ語・脱バーンアウトルール・1080×1920カードを提案。",
    "kicker": "アイデンティティ心理学 • 2027 テーマ語コンパス",
    "heroTitle": "2027年 今年のテーマ語診断",
    "heroLead": "ガチガチの抱負の80%は2月に崩れます。2027年に本当に必要な5つの渇望を調整して、迷ったときに戻れる「今年の1語」を見つけましょう。",
    "step1Title": "2027年、あなたの心が最も求めているものは？",
    "ctaBtn": "2027年のテーマ語を見る",
    "meterLabel": "2027 シフト準備度",
    "scriptTitle": "2027年ガイドフレーズ（コピー＆保存）",
    "stepsTitle": "2月以降も続く3つのマイクロ習慣",
    "storyBtn": "1080×1920 カード保存 (PNG)",
    "chip1": "コンパスとなる1語",
    "chip2": "1080×1920 テーマカード",
    "step1Badge": "STEP 1 • 2027年に求める度合いを調整（1 = 十分ある, 5 = 強く求める）",
    "inputLabel": "任意：2027年に手放したい無理な習慣 1つ（100%ローカル）：",
    "resultBadge": "STEP 2 • 2027年の導きの1語 & 脱バーンアウト基準",
    "stickyTitle": "プレッシャーより自分の価値観に合う方向性を確かめませんか？",
    "stickySub": "無料の「未来の自分」連続性テストを見る",
    "stickyBtn": "未来の自分 →"
  },
  "zh": {
    "chip3": "100% 本地隐私安全",
    "skip": "跳至工具正文",
    "back": "← 心理健康实验室",
    "langLabel": "语言:",
    "resetBtn": "重置",
    "copyBtn": "复制宣言",
    "shareBtn": "邀请好友一起测",
    "copied": "已复制到剪贴板！",
    "shared": "分享链接已复制！",
    "savedCard": "1080×1920 图片已保存！",
    "faqTitle": "常见问题",
    "refTitle": "心理学依据与参考文献",
    "discTitle": "自我觉察免责声明:",
    "discText": "本交互工具仅用于日常自我觉察与心理科普，不构成临床诊断或医疗建议。",
    "privacy": "隐私政策",
    "terms": "使用条款",
    "step1Sub": "所有作答仅保存在你的本地浏览器中，不会上传任何个人数据。",
    "noteTitle": "我的本地私密笔记",
    "title": "2027 年度关键词生成器 — 反内耗新年指南针 | DopaBrain",
    "metaDesc": "用1个指导性的「2027年度关键词」替代2月就会放弃的死板清单，解锁反内耗规则与 1080×1920 卡片。",
    "kicker": "认同心理学 • 2027 年度关键词罗盘",
    "heroTitle": "2027 年度关键词生成器",
    "heroLead": "80% 的死板新年计划都在二月夭折。调节你在2027年最渴望的5种内在需求，收获一句能伴随全年的罗盘关键词。",
    "step1Title": "迈向 2027，你的内心此刻最渴望什么？",
    "ctaBtn": "揭晓我的 2027 年度关键词",
    "meterLabel": "2027 蜕变就绪度",
    "scriptTitle": "你的 2027 行动宣言与“反内耗词”",
    "stepsTitle": "让关键词撑过 2 月份的 3 个微习惯",
    "storyBtn": "保存 1080×1920 关键词卡 (PNG)",
    "chip1": "1个核心关键词",
    "chip2": "1080×1920 主题卡",
    "step1Badge": "STEP 1 • 调节你的 2027 内在渴望（1 = 已充足，5 = 迫切渴望）",
    "inputLabel": "选填：2027 年你准备放下的一条强迫规则（仅本地）：",
    "resultBadge": "STEP 2 • 你的 2027 年度罗盘词 & 反倦怠原则",
    "stickyTitle": "想围绕真实价值观规划更清晰的 10 年视角吗？",
    "stickySub": "探索免费「未来的自己」连续性测试",
    "stickyBtn": "未来的自己 →"
  },
  "es": {
    "chip3": "100% Privado (Local)",
    "skip": "Ir a la herramienta",
    "back": "← Laboratorio de Bienestar",
    "langLabel": "Idioma:",
    "resetBtn": "Reiniciar",
    "copyBtn": "Copiar",
    "shareBtn": "Retar a un amigo",
    "copied": "¡Copiado al portapapeles!",
    "shared": "¡Enlace compartido copiado!",
    "savedCard": "¡Tarjeta 1080×1920 guardada!",
    "faqTitle": "Preguntas frecuentes",
    "refTitle": "Marcos Psicológicos y Referencias",
    "discTitle": "Aviso editorial de autorreflexión:",
    "discText": "Esta herramienta interactiva es educativa para la autorreflexión; no sustituye un diagnóstico clínico ni tratamiento médico.",
    "privacy": "Política de privacidad",
    "terms": "Términos",
    "step1Sub": "Tus respuestas permanecen 100% privadas en tu navegador local y nunca se envían a servidores externos.",
    "noteTitle": "Tu nota privada local",
    "title": "Buscador de Palabra del Año 2027 | DopaBrain",
    "metaDesc": "El 80% de propósitos rígidos cae en febrero. Encuentra tu Palabra Guía 2027 según lo que tu mente más necesita hoy.",
    "kicker": "PSICOLOGÍA DE IDENTIDAD • BRÚJULA 2027",
    "heroTitle": "Buscador de tu Palabra del Año 2027",
    "heroLead": "El 80% de los propósitos rígidos fallan antes de marzo. Ajusta tus 5 necesidades reales y descubre tu Palabra Guía para 2027.",
    "step1Title": "¿Qué necesita más tu sistema nervioso en 2027?",
    "ctaBtn": "Revelar mi Palabra 2027",
    "meterLabel": "Índice de Cambio 2027",
    "scriptTitle": "Tu mantra guía 2027",
    "stepsTitle": "3 microrrituales para sostenerla todo el año",
    "storyBtn": "Guardar tarjeta 1080×1920 (PNG)",
    "chip1": "1 Palabra Brújula",
    "chip2": "Tarjeta 1080×1920",
    "step1Badge": "PASO 1 • MIDE TU NECESIDAD PARA 2027 (1 = SATISFECHO, 5 = URGENTE)",
    "inputLabel": "Opcional: 1 hábito rígido que vas a soltar en 2027 (100% local):",
    "resultBadge": "PASO 2 • TU PALABRA GUÍA 2027 Y REGLA ANTIDESGASTE",
    "stickyTitle": "¿Quieres alinear tus decisiones alrededor de tus valores reales?",
    "stickySub": "Explora el Test gratuito del Yo Futuro",
    "stickyBtn": "Yo Futuro →"
  },
  "pt": {
    "chip3": "100% Privado (Local)",
    "skip": "Ir para a ferramenta",
    "back": "← Laboratório de Bem-Estar",
    "langLabel": "Idioma:",
    "resetBtn": "Redefinir",
    "copyBtn": "Copiar",
    "shareBtn": "Compartilhar",
    "copied": "Copiado para a área de transferência!",
    "shared": "Link compartilhado copiado!",
    "savedCard": "Card 1080×1920 salvo!",
    "faqTitle": "Perguntas frequentes",
    "refTitle": "Modelos Psicológicos e Referências",
    "discTitle": "Aviso editorial de autorreflexão:",
    "discText": "Esta ferramenta interativa é educacional para autorreflexão e não substitui diagnóstico clínico ou tratamento médico.",
    "privacy": "Privacidade",
    "terms": "Termos",
    "step1Sub": "Suas respostas permanecem 100% privadas no navegador local e nunca são enviadas a servidores.",
    "noteTitle": "Sua nota privada local",
    "title": "Descobridor da Palavra de 2027 — Bússola Antimetas | DopaBrain",
    "metaDesc": "80% das metas rígidas caem em fevereiro. Encontre sua Palavra-Guia de 2027 + regra antiburnout e card 1080×1920.",
    "kicker": "PSICOLOGIA DE IDENTIDADE • BÚSSOLA 2027",
    "heroTitle": "Qual é a Sua Palavra do Ano 2027?",
    "heroLead": "Metas rígidas costumam desabar em fevereiro. Ajuste suas 5 necessidades reais e receba uma Palavra-Guia marcante para 2027.",
    "step1Title": "Do que sua mente tem mais sede para 2027?",
    "ctaBtn": "Descobrir minha Palavra 2027",
    "meterLabel": "Índice de Virada 2027",
    "scriptTitle": "Seu lema guia de 2027",
    "stepsTitle": "3 micro-hábitos para manter essa palavra viva",
    "storyBtn": "Salvar Card 1080×1920 (PNG)",
    "chip1": "1 Palavra-Bússola",
    "chip2": "Card 1080×1920",
    "step1Badge": "PASSO 1 • AJUSTE SEU DESEJO PARA 2027 (1 = JÁ TENHO, 5 = PRECISO MUITO)",
    "inputLabel": "Opcional: 1 cobrança rígida para abandonar em 2027 (local):",
    "resultBadge": "PASSO 2 • SUA PALAVRA-GUIA 2027 & REGRA DE EQUILÍBRIO",
    "stickyTitle": "Quer alinhar seus planos aos seus valores pelos próximos 10 anos?",
    "stickySub": "Faça o Teste gratuito do Eu Futuro",
    "stickyBtn": "Eu Futuro →"
  },
  "de": {
    "chip3": "100% Lokal & Privat",
    "skip": "Direkt zum Tool",
    "back": "← Mental-Wellness-Labor",
    "langLabel": "Sprache:",
    "resetBtn": "Zurücksetzen",
    "copyBtn": "Kopieren",
    "shareBtn": "Teilen",
    "copied": "In die Zwischenablage kopiert!",
    "shared": "Teilen-Link kopiert!",
    "savedCard": "1080×1920 Karte gespeichert!",
    "faqTitle": "Häufige Fragen",
    "refTitle": "Psychologische Grundlagen & Quellen",
    "discTitle": "Hinweis zur Selbstreflexion:",
    "discText": "Dieses interaktive Tool dient der Bildung und Selbstreflexion und ersetzt keine klinische Diagnose oder Therapie.",
    "privacy": "Datenschutz",
    "terms": "Nutzungsbedingungen",
    "step1Sub": "Alle Angaben bleiben 100 % privat in deinem lokalen Browser und werden nirgendwohin übertragen.",
    "noteTitle": "Deine lokale Notiz",
    "title": "2027 Jahreswort-Finder — Anti-Vorsatz-Kompass | DopaBrain",
    "metaDesc": "80 % starrer Vorsätze scheitern im Februar. Finde dein persönliches Leitwort 2027 nach deinen echten Bedürfnissen + 1080×1920 Karte.",
    "kicker": "IDENTITÄTSPSYCHOLOGIE • 2027 KOMPASS-WORT",
    "heroTitle": "Dein Wort des Jahres 2027 finden",
    "heroLead": "Strenge Vorsätze brechen meist im Februar. Stelle deine 5 echten Bedürfnisse für 2027 ein und erhalte ein klares Leitwort statt Druck.",
    "step1Title": "Wonach sehnt sich dein Nervensystem 2027 am meisten?",
    "ctaBtn": "Mein 2027-Jahreswort zeigen",
    "meterLabel": "2027 Wechsel-Bereitschaft",
    "scriptTitle": "Dein 2027-Leitsatz",
    "stepsTitle": "3 Mikro-Rituale für nachhaltige Umsetzung",
    "storyBtn": "1080×1920 Karte speichern (PNG)",
    "chip1": "1 Kompass-Wort",
    "chip2": "1080×1920 Karte",
    "step1Badge": "SCHRITT 1 • DEIN BEDÜRFNIS FÜR 2027 (1 = GENUG DA, 5 = SEHR WICHTIG)",
    "inputLabel": "Optional: 1 strenge Gewohnheit, die du 2027 loslässt (lokal):",
    "resultBadge": "SCHRITT 2 • DEIN 2027 LEITWORT & ANTI-BURNOUT-REGEL",
    "stickyTitle": "Möchtest du Ziele ruhiger nach deinen echten Werten ausrichten?",
    "stickySub": "Kostenlosen Zukunfts-Ich-Test entdecken",
    "stickyBtn": "Zukunfts-Ich →"
  },
  "fr": {
    "chip3": "100% Privé (Local)",
    "skip": "Aller à l’outil",
    "back": "← Labo Bien-Être Mental",
    "langLabel": "Langue :",
    "resetBtn": "Réinitialiser",
    "copyBtn": "Copier",
    "shareBtn": "Défier un ami",
    "copied": "Copié dans le presse-papiers !",
    "shared": "Lien de partage copié !",
    "savedCard": "Carte 1080×1920 enregistrée !",
    "faqTitle": "Questions fréquentes",
    "refTitle": "Cadres Psychologiques & Références",
    "discTitle": "Note éditoriale d’auto-réflexion :",
    "discText": "Cet espace interactif est un outil éducatif d’auto-réflexion et ne constitue ni un diagnostic clinique ni un avis médical.",
    "privacy": "Confidentialité",
    "terms": "Conditions",
    "step1Sub": "Vos réponses restent 100 % privées dans votre navigateur local et ne sont jamais transmises.",
    "noteTitle": "Votre note locale privée",
    "title": "Trouvez votre Mot de l’Année 2027 | DopaBrain",
    "metaDesc": "80 % des résolutions rigides cèdent en février. Trouvez votre Mot-Boussole 2027 sur mesure et enregistrez votre carte 1080×1920.",
    "kicker": "PSYCHOLOGIE D’IDENTITÉ • BOUSSOLE 2027",
    "heroTitle": "Votre Mot de l’Année 2027",
    "heroLead": "80 % des résolutions rigides s’effondrent en février. Ajustez vos 5 besoins profonds pour 2027 et recevez votre Mot-Boussole apaisant.",
    "step1Title": "De quoi votre système nerveux a-t-il le plus soif en 2027 ?",
    "ctaBtn": "Révéler mon Mot 2027",
    "meterLabel": "Indice d’Élan 2027",
    "scriptTitle": "Votre phrase-guide 2027",
    "stepsTitle": "3 micro-rituels pour garder le cap",
    "storyBtn": "Enregistrer la carte 1080×1920 (PNG)",
    "chip1": "1 Mot-Boussole",
    "chip2": "Carte Mot 1080×1920",
    "step1Badge": "ÉTAPE 1 • MESUREZ VOTRE BESOIN POUR 2027 (1 = COMBLÉ, 5 = ESSENTIEL)",
    "inputLabel": "Optionnel : 1 pression rigide à laisser partir en 2027 (local) :",
    "resultBadge": "ÉTAPE 2 • VOTRE MOT-BOUSSOLE 2027 & RÈGLE ANTI-SURMENAGE",
    "stickyTitle": "Envie d’aligner vos projets sur vos valeurs sur 10 ans ?",
    "stickySub": "Découvrir le test gratuit du Futur Soi",
    "stickyBtn": "Futur Soi →"
  }
};
  var AXES = [
  {
    "id": "slow",
    "en": "Desire to slow down & reclaim unhurried mornings",
    "ko": "속도를 늦추고 여유로운 아침을 되찾고 싶은 마음",
    "ja": "ペースを落とし穏やかな朝を取り戻したい気持ち",
    "zh": "放慢节奏、夺回从容清晨的渴望",
    "es": "Deseo de bajar el ritmo y recuperar mañanas tranquilas",
    "pt": "Vontade de desacelerar e ter manhãs tranquilas",
    "de": "Wunsch nach Tempo-Reduktion & ruhigen Morgen",
    "fr": "Envie de ralentir et retrouver des matins calmes"
  },
  {
    "id": "focus",
    "en": "Craving deep single-tasking over constant notifications",
    "ko": "알림 지옥에서 벗어나 한 가지에 깊이 몰입하고 싶은 욕구",
    "ja": "通知の嵐を離れ、一つのことに深く集中したい欲求",
    "zh": "摆脱碎片通知、渴望深度专注的程度",
    "es": "Hambre de foco profundo sin notificaciones constantes",
    "pt": "Vontade de foco profundo longe das notificações",
    "de": "Sehnsucht nach tiefem Fokus ohne Dauer-Alarme",
    "fr": "Besoin de concentration profonde loin des alertes"
  },
  {
    "id": "courage",
    "en": "Readiness for clean boundaries & saying no guilt-free",
    "ko": "죄책감 없이 거절하고 선을 긋고 싶은 결심",
    "ja": "罪悪感なく断り、健全な境界線を引く覚悟",
    "zh": "准备毫无负罪感地说“不”并立下边界",
    "es": "Disposición a poner límites claros sin culpa",
    "pt": "Disposição para dizer não sem culpa",
    "de": "Bereitschaft für klare Grenzen ohne Schuldgefühle",
    "fr": "Envie de poser des limites nettes sans culpabilité"
  },
  {
    "id": "play",
    "en": "Hungry for offline play, curiosity, or guilt-free hobbies",
    "ko": "생산성 강박 없는 순수한 취미·놀이에 대한 갈망",
    "ja": "生産性を忘れた遊び心と趣味への渇望",
    "zh": "渴望不求变现的线下玩乐与纯粹兴趣",
    "es": "Ganas de juego offline y hobbies sin exigencia",
    "pt": "Vontade de lazer offline e hobbies sem cobrança",
    "de": "Lust auf zweckfreies Spiel & Offline-Hobbys",
    "fr": "Soif de jeu hors ligne et de loisirs sans pression"
  },
  {
    "id": "clarity",
    "en": "Wanting decisive clarity instead of endless overthinking",
    "ko": "끝없는 고민 대신 가벼운 결단과 실행을 원하는 정도",
    "ja": "考えすぎを手放し、軽やかに決断したい気持ち",
    "zh": "希望减少反复内耗、果断行动的程度",
    "es": "Deseo de claridad decisiva frente al exceso de análisis",
    "pt": "Vontade de clareza prática no lugar da ruminação",
    "de": "Wunsch nach Klarheit statt Grübelschleifen",
    "fr": "Besoin de clarté décisive face aux ruminations"
  }
];
  var TIERS = {
  "low": {
    "enT": "2027 Word: \"ANCHOR\" (Grounding & Quiet Protection)",
    "enD": "You aren’t behind—you already carry healthy rhythm! Your 2027 edge is protecting what works cleanly against noise.",
    "enS": "2027 Word: ANCHOR | Anti-Word: Over-promising. \"I protect my quiet base before adding anything new.\"",
    "enL": [
      "Keep your simplest morning habit at 2 minutes minimum.",
      "Do a Sunday 5-minute calendar trim before Monday starts.",
      "Set your PNG Word Card as your January lockscreen."
    ],
    "koT": "2027 올해의 단어: 「닻(ANCHOR)」 — 고요한 중심 잡기",
    "koD": "이미 좋은 리듬을 갖고 계시네요! 2027년에는 새로운 것을 억지로 늘리기보다, 지금의 평온한 기준점을 단단히 지키는 것이 핵심입니다.",
    "koS": "2027 단어: 닻(ANCHOR) | 버릴 단어: 과잉 약속 — “새로운 일을 들이기 전에 내 고요한 중심부터 지킨다.”",
    "koL": [
      "가장 쉬운 아침 루틴 1가지를 2분 최소 기준으로 유지하기.",
      "일요일 밤 5분만 써서 다음 주 불필요한 일정 비우기.",
      "저장한 PNG 카드를 1월 휴대폰 잠금화면으로 두기."
    ],
    "jaT": "2027年の1語：「錨（ANCHOR）」— 静かな軸を守る",
    "jaD": "すでに良いリズムを持っています。2027年は増やすことより、心地よい基準点を静かに守り抜く年です。",
    "jaS": "2027年の1語：ANCHOR | 手放す語：抱え込み — 「足す前に、自分の静かな軸を守る。」",
    "jaL": [
      "朝の習慣を最低2分ルールで軽く保つ。",
      "日曜夜に5分だけ今週の予定を間引く。",
      "保存カードを1月の待ち受けにする。"
    ],
    "zhT": "2027 年度一词：「锚点 (ANCHOR)」— 守住内在定力",
    "zhD": "你目前节奏稳健！2027年不用盲目求多，守住已有的平静节律就是最大赢面。",
    "zhS": "2027 关键词：锚点 | 反内耗词：过度承诺 — “添新事之前，先守住我安静的节奏。”",
    "zhL": [
      "把晨间习惯维持在 2 分钟最低门槛。",
      "每周日晚花 5 分钟删减冗余日程。",
      "把 PNG 卡片设为 1 月手机锁屏。"
    ],
    "esT": "Palabra 2027: \"ANCLA\" (Calma y Protección)",
    "esD": "Ya tienes buen ritmo; en 2027 tu ventaja será proteger tu centro frente al ruido externo.",
    "esS": "Palabra 2027: ANCLA | Anti-palabra: Sobrecomprometerse.",
    "esL": [
      "Mantén un hábito mínimo de 2 minutos.",
      "Recorta 1 evento innecesario cada domingo.",
      "Usa la tarjeta como fondo en enero."
    ],
    "ptT": "Palavra 2027: \"ÂNCORA\" (Base Serena)",
    "ptD": "Você já tem bom ritmo; em 2027 o segredo é blindar sua paz contra ruídos externos.",
    "ptS": "Palavra 2027: ÂNCORA | Antipalavra: Excesso de sim.",
    "ptL": [
      "Mantenha 1 micro-hábito de 2 minutos.",
      "Faça uma limpa de 5 minutos na agenda aos domingos.",
      "Use o card como papel de parede em janeiro."
    ],
    "deT": "2027-Wort: „ANKER“ (Ruhige Stabilität)",
    "deD": "Du hast bereits einen guten Rhythmus—2027 geht es darum, diese ruhige Basis klug zu schützen.",
    "deS": "2027-Wort: ANKER | Anti-Wort: Überbuchung.",
    "deL": [
      "Halte ein 2-Minuten-Minimum bei.",
      "Kürze sonntags 5 Minuten deinen Kalender.",
      "Nutze die Karte als Januar-Sperrbildschirm."
    ],
    "frT": "Mot 2027 : « ANCRE » (Protection Sereine)",
    "frD": "Vous avez déjà un bon équilibre : en 2027, votre force sera de préserver ce socle calme.",
    "frS": "Mot 2027 : ANCRE | Anti-mot : Surenchère.",
    "frL": [
      "Gardez 1 rituel de 2 minutes minimum.",
      "Allégez votre agenda chaque dimanche soir.",
      "Mettez la carte en fond d’écran en janvier."
    ]
  },
  "mid": {
    "enT": "2027 Word: \"PRISM\" (Selective Depth & Joy)",
    "enD": "You want fewer shallow obligations and sharper focus on what truly lights you up. PRISM filters out scattered static so real energy shines cleanly.",
    "enS": "2027 Word: PRISM | Anti-Word: Busywork. \"Fewer tabs open, deeper joy in what remains.\"",
    "enL": [
      "Choose 1 main creative focus each quarter instead of 5.",
      "Batch shallow errands into one 20-minute daily window.",
      "Leave one weekend afternoon completely unscheduled."
    ],
    "koT": "2027 올해의 단어: 「프리즘(PRISM)」 — 선명한 몰입과 기쁨",
    "koD": "산만한 의무감을 줄이고 내 마음을 진짜로 밝히는 일에 빛을 모으고 싶은 시기입니다. 2027년에는 덜 바쁘고 더 선명해집니다.",
    "koS": "2027 단어: 프리즘(PRISM) | 버릴 단어: 가짜 바쁨 — “열어둔 탭은 줄이고, 남긴 한 가지에 깊이 기뻐한다.”",
    "koL": [
      "분기마다 핵심 프로젝트 5개 대신 딱 1개만 메인으로 정하기.",
      "자잘한 연락·잡무는 하루 20분 한 타임으로 몰아 처리하기.",
      "주말 반나절은 아무 계획 없는 ‘빈 시간’으로 비워두기."
    ],
    "jaT": "2027年の1語：「プリズム（PRISM）」— 澄んだ集中と喜び",
    "jaD": "散らばった雑務を減らし、本当に心躍ることに光を一点集中させたい年です。",
    "jaS": "2027年の1語：PRISM | 手放す語：意味のない忙しさ — 「開くタブを減らし、残したものに深く楽しむ。」",
    "jaL": [
      "四半期ごとに主役プロジェクトを1つだけ選ぶ。",
      "細かい連絡は1日20分の枠にまとめる。",
      "週末の半日は完全な予定ゼロにする。"
    ],
    "zhT": "2027 年度一词：「棱镜 (PRISM)」— 清晰聚焦与纯粹喜悦",
    "zhD": "你渴望砍掉琐碎消耗，把能量聚光到真正热爱与重要的人事上。",
    "zhS": "2027 关键词：棱镜 | 反内耗词：假忙 — “少开几个无用标签页，只把光芒留在热爱的领域。”",
    "zhL": [
      "每个季度只设定 1 个核心主题。",
      "把零散回复集中到每天固定的 20 分钟窗口。",
      "每周留出半天彻底无日程的自由时间。"
    ],
    "esT": "Palabra 2027: \"PRISMA\" (Enfoque Selectivo)",
    "esD": "Buscas menos ruido y más claridad para invertir tu atención en lo que de verdad ilusiona.",
    "esS": "Palabra 2027: PRISMA | Anti-palabra: Prisa vacía.",
    "esL": [
      "Elige 1 foco principal por trimestre.",
      "Agrupa recados en un bloque diario de 20 min.",
      "Deja una tarde del finde totalmente libre."
    ],
    "ptT": "Palavra 2027: \"PRISMA\" (Foco e Leveza)",
    "ptD": "Você quer cortar obrigações vazias e iluminar o que realmente traz alegria e sentido.",
    "ptS": "Palavra 2027: PRISMA | Antipalavra: Pressa sem rumo.",
    "ptL": [
      "Escolha 1 foco criativo por trimestre.",
      "Agrupe tarefas menores em 20 min por dia.",
      "Deixe uma tarde do fim de semana sem agenda."
    ],
    "deT": "2027-Wort: „PRISMA“ (Klarer Fokus & Freude)",
    "deD": "Weniger Zerstreuung, mehr Tiefe: Du möchtest deine Energie 2027 gezielt bündeln.",
    "deS": "2027-Wort: PRISMA | Anti-Wort: Dauer-Hektik.",
    "deL": [
      "Setze pro Quartal nur 1 Hauptprojekt.",
      "Bündle Kleinkram in einem 20-Minuten-Block.",
      "Halte einen Wochenend-Nachmittag komplett terminfrei."
    ],
    "frT": "Mot 2027 : « PRISME » (Clarté & Joie)",
    "frD": "Vous souhaitez filtrer le superflu pour concentrer votre énergie sur l’essentiel vibrant.",
    "frS": "Mot 2027 : PRISME | Anti-mot : Dispersion.",
    "frL": [
      "Choisissez 1 seul grand cap par trimestre.",
      "Groupez les petites tâches en 20 minutes par jour.",
      "Gardez un après-midi du week-end sans programme."
    ]
  },
  "high": {
    "enT": "2027 Word: \"EXHALE\" (Unburdened Reset & Sovereignty)",
    "enD": "Your nervous system has been running in overdrive for months. Your boldest 2027 move isn’t pushing harder—it’s exhaling perfectionism and reclaiming space.",
    "enS": "2027 Word: EXHALE | Anti-Word: Guilt. \"I release proving mode and build from deep rest.\"",
    "enL": [
      "Cancel or delegate 1 recurring obligation in Week 1 of January.",
      "Take a 10-minute outdoor walk before opening social feeds.",
      "Use a gentle \"2-minute floor\" on low-energy days instead of quitting."
    ],
    "koT": "2027 올해의 단어: 「숨고르기(EXHALE)」 — 내려놓음과 내면의 주권",
    "koD": "최근 몇 달간 과부하 상태로 버텨왔습니다. 2027년 가장 용기 있는 변화는 더 몰아붙이는 것이 아니라, 완벽주의의 숨을 훅 내뱉고 내 공간을 되찾는 것입니다.",
    "koS": "2027 단어: 숨고르기(EXHALE) | 버릴 단어: 죄책감 — “증명하려는 노력을 내려놓고, 깊은 쉼 위에서 다시 쌓아 올린다.”",
    "koL": [
      "1월 첫째 주에 나를 지치게 하던 고정 일정 1가지 정리하기.",
      "SNS를 열기 전 단 10분이라도 바깥 공기 쐬기.",
      "컨디션이 바닥인 날엔 포기 대신 딱 ‘2분 최소 버전’만 하고 쉬기."
    ],
    "jaT": "2027年の1語：「深呼吸（EXHALE）」— 肩の荷を下ろす再起動",
    "jaD": "心と体がフル回転を続けてきました。2027年の最大の一歩は「頑張ること」ではなく「余白を取り戻すこと」です。",
    "jaS": "2027年の1語：EXHALE | 手放す語：罪悪感 — 「証明し続けるのをやめ、深い休息から始める。」",
    "jaL": [
      "1月第1週に負担の重い予定を1つ見直す。",
      "SNSを開く前に10分だけ外の空気を吸う。",
      "疲れた日はゼロにせず「2分だけ」で自分を許す。"
    ],
    "zhT": "2027 年度一词：「呼气 (EXHALE)」— 松绑重启与身心主权",
    "zhD": "你的神经系统已经超负荷运转太久。2027年最勇敢的改变不是再加压，而是放下证明欲、深呼吸腾出空白。",
    "zhS": "2027 关键词：呼气 | 反内耗词：愧疚感 — “不再靠透支证明自己，我从真正的休息里生长。”",
    "zhL": [
      "1 月第一周先主动砍掉 1 项反复消耗的义务。",
      "看手机前先出门或窗边呼吸 10 分钟新鲜空气。",
      "状态低迷日绝不自责，只完成 2 分钟最低动作即可。"
    ],
    "esT": "Palabra 2027: \"EXHALAR\" (Alivio y Soberanía)",
    "esD": "Llevas meses en modo hiperalerta. Tu gran giro en 2027 es soltar la autoexigencia y recuperar aire.",
    "esS": "Palabra 2027: EXHALAR | Anti-palabra: Culpa.",
    "esL": [
      "Suelta 1 obligación repetitiva en enero.",
      "Camina 10 minutos antes de abrir redes.",
      "Usa un mínimo de 2 minutos en días cansados."
    ],
    "ptT": "Palavra 2027: \"EXPIRAR\" (Alívio e Espaço)",
    "ptD": "Você vem operando no limite há meses. Seu salto em 2027 é soltar a cobrança e respirar de verdade.",
    "ptS": "Palavra 2027: EXPIRAR | Antipalavra: Culpa.",
    "ptL": [
      "Elimine 1 obrigação drenante logo em janeiro.",
      "Pegue 10 minutos de sol antes das redes sociais.",
      "Nos dias baixos, faça apenas o mínimo de 2 minutos."
    ],
    "deT": "2027-Wort: „AUSATMEN“ (Entlastung & Freiheit)",
    "deD": "Dein System lief monatelang auf Hochtouren. 2027 heißt dein mutigster Schritt: Druck ablassen und Raum gewinnen.",
    "deS": "2027-Wort: AUSATMEN | Anti-Wort: Schuldgefühl.",
    "deL": [
      "Streiche im Januar 1 dauerhafte Pflicht.",
      "Geh 10 Minuten raus vor dem ersten Feed-Check.",
      "Nutze die 2-Minuten-Untergrenze an müden Tagen."
    ],
    "frT": "Mot 2027 : « EXPIRER » (Allègement Total)",
    "frD": "Votre système tourne en surrégime depuis des mois. En 2027, l’audace est de relâcher la pression.",
    "frS": "Mot 2027 : EXPIRER | Anti-mot : Culpabilité.",
    "frL": [
      "Allégez 1 contrainte récurrente dès janvier.",
      "Sortez respirer 10 minutes avant les réseaux.",
      "Acceptez un minimum de 2 minutes les jours de fatigue."
    ]
  }
};

  var STORAGE_KEY = "dopabrain_2027_word_finder_v1";
  var state = { lang: 'en', vals: {}, note: '' };
  AXES.forEach(function (a) { state.vals[a.id] = 3; });

  function detectLang() {
    var p = new URLSearchParams(window.location.search).get('lang');
    if (p && SUPPORTED.indexOf(p.toLowerCase()) !== -1) return p.toLowerCase();
    var nav = (navigator.language || 'en').slice(0, 2).toLowerCase();
    return SUPPORTED.indexOf(nav) !== -1 ? nav : 'en';
  }

  function locKey() {
    return ['ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr'].indexOf(state.lang) !== -1 ? state.lang : 'en';
  }

  function t(key) {
    var lk = locKey();
    return (UI[lk] && UI[lk][key]) || UI.en[key] || '';
  }

  function sendSafeEvent(band) {
    if (typeof window.gtag === 'function') {
      window.gtag('event', "word_2027_finder_complete", {
        tool_slug: "2027-word-of-the-year-finder",
        result_band: band,
        locale: state.lang
      });
    }
  }

  function buildAxes() {
    var wrap = document.getElementById('axisList');
    if (!wrap) return;
    wrap.textContent = '';
    var lk = locKey();
    AXES.forEach(function (ax) {
      var row = document.createElement('div');
      row.className = 'axis-row';
      var head = document.createElement('div');
      head.className = 'axis-head';
      var lbl = document.createElement('label');
      lbl.setAttribute('for', 'ax-' + ax.id);
      lbl.textContent = ax[lk] || ax.en;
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
    var pct = Math.round((sum / 25) * 100);
    var band = pct < 42 ? 'low' : pct < 74 ? 'mid' : 'high';
    return { pct: pct, band: band, tier: TIERS[band] };
  }

  function renderResult(emit) {
    var inp = document.getElementById('noteInput');
    state.note = inp ? inp.value.trim() : '';
    var res = compute();
    var lk = locKey();

    document.getElementById('verdictTitle').textContent = res.tier[lk + 'T'] || res.tier.enT;
    document.getElementById('verdictDesc').textContent = res.tier[lk + 'D'] || res.tier.enD;
    document.getElementById('pctOut').textContent = res.pct + '%';
    document.getElementById('pctBar').style.width = res.pct + '%';
    document.getElementById('scriptOut').textContent = res.tier[lk + 'S'] || res.tier.enS;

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
    (res.tier[lk + 'L'] || res.tier.enL).forEach(function (item) {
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
    document.querySelectorAll('.bridge-card[href], .revenue-sticky-cta[href]').forEach(function (a) { try { var u = new URL(a.getAttribute('href'), window.location.origin); if (state.lang === 'en') u.searchParams.delete('lang'); else u.searchParams.set('lang', state.lang); a.setAttribute('href', u.pathname + u.search + u.hash); } catch (_) {} });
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
      var shareUrl = "https://dopabrain.com/portal/tools/2027-word-of-the-year-finder.html" + (state.lang === 'en' ? '#friend' : '?lang=' + state.lang + '#friend');
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
      }
    });
    var storyBtn = document.getElementById('storyCardBtn');
    if (storyBtn) {
      storyBtn.dataset.storyBound = '1';
      storyBtn.addEventListener('click', function () {
        if (!window.DopaBrainStoryCard) return;
        var res = compute();
        var lk = locKey();
        window.DopaBrainStoryCard.downloadStoryCard({
          slug: "2027-word-of-the-year-finder",
          filename: "dopabrain-2027-word-of-the-year-finder-card.png",
          footerUrl: "dopabrain.com/portal/tools/2027-word-of-the-year-finder.html",
          emoji: "✨",
          badge: "IDENTITY PSYCHOLOGY • 2027 WORD COMPASS",
          headline: res.tier[lk + 'T'] || res.tier.enT,
          subtitle: t('meterLabel') + ': ' + res.pct + '%',
          metrics: [
            { label: "Intentionality", pct: res.pct, valueText: res.pct + '%', color: "#6366f1" },
            { label: 'Tier', pct: res.band === 'high' ? 92 : res.band === 'mid' ? 64 : 38, valueText: res.band.toUpperCase(), color: "#2dd4bf" }
          ],
          takeawayLabel: t('scriptTitle'),
          takeaway: res.tier[lk + 'S'] || res.tier.enS,
          accent: "#6366f1",
          accent2: "#2dd4bf"
        });
        showToast(t('savedCard'));
      });
    }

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
