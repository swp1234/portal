/* Calm Conflict Repair & Accountability Builder
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "Calm Conflict Repair & Accountability Builder | DopaBrain",
    "metaDesc": "Want to repair tension with a partner, friend, or teammate without slipping into defensiveness or over-apologizing? Audit 5 friction points locally and draft a clear 3-part repair message.",
    "kicker": "RELATIONSHIP REPAIR • CALM ACCOUNTABILITY",
    "heroTitle": "Calm Conflict Repair & Accountability Builder",
    "heroLead": "Want to repair tension with a partner, friend, or teammate without slipping into defensiveness or over-apologizing? Audit 5 friction points locally and draft a clear 3-part repair message.",
    "chip1": "5 Repair Checks",
    "chip2": "Non-Defensive Script",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • CHECK CURRENT CONFLICT TENSION SIGNALS (1 = CALM, 5 = HEATED)",
    "step1Title": "What is making this conversation hard to repair smoothly?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: The ONE specific impact I want to acknowledge cleanly (100% local):",
    "ctaBtn": "Draft My Calm Repair Script",
    "resultBadge": "STEP 2 • YOUR 3-PART REPAIR & DE-ESCALATION PLAN",
    "noteTitle": "Specific Impact I Am Owning",
    "meterLabel": "Repair Readiness Calm",
    "scriptTitle": "Ready-to-Adapt Non-Defensive Repair Script",
    "stepsTitle": "3 Evidence-Informed Steps for Clean Repair",
    "stickyTitle": "Curious how you and others feel most understood?",
    "stickySub": "Explore the free Love Language & Connection Style Test",
    "stickyBtn": "Love Language →",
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
    "title": "갈등 회복·방어 없는 사과 & 대화 빌더 | DopaBrain",
    "metaDesc": "연인·친구·동료와의 갈등을 변명이나 과도한 자책 없이 건강하게 풀고 싶나요? 5가지 대화 마찰을 비공개로 점검하고 진심 어린 3단계 회복 문장을 완성하세요.",
    "kicker": "갈등 회복 · 방어 없는 진심 사과 빌더",
    "heroTitle": "갈등 회복·방어 없는 사과 & 대화 빌더",
    "heroLead": "연인·친구·동료와의 갈등을 변명이나 과도한 자책 없이 건강하게 풀고 싶나요? 5가지 대화 마찰을 비공개로 점검하고 진심 어린 3단계 회복 문장을 완성하세요.",
    "chip1": "5가지 회복 점검",
    "chip2": "방어 없는 대화문",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 현재 갈등 긴장 신호 점검 (1 = 차분함, 5 = 격앙됨)",
    "step1Title": "이번 갈등 대화를 매끄럽게 풀기 어렵게 만드는 요소는?",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
    "inputLabel": "선택: 변명 없이 담백하게 인정하고 싶은 상대의 입장/영향 1가지 (100% 로컬):",
    "ctaBtn": "차분한 갈등 회복 스크립트 만들기",
    "resultBadge": "2단계 • 3단계 갈등 회복·대화 플랜",
    "noteTitle": "담백하게 인정할 구체적 지점",
    "meterLabel": "대화 회복 준비도",
    "scriptTitle": "바로 활용하는 방어 없는 회복 문장",
    "stepsTitle": "신뢰를 회복하는 3단계 대화 원칙",
    "stickyTitle": "나와 상대가 가장 존중받는 소통 방식을 알아볼까요?",
    "stickySub": "무료 사랑의 언어·소통 스타일 테스트 해보기",
    "stickyBtn": "소통 스타일 →",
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
    "title": "温和冲突修复与真诚道歉生成器 | DopaBrain",
    "heroTitle": "温和冲突修复与真诚道歉生成器",
    "heroLead": "排查5大沟通摩擦，避开防御性辩解，生成清晰真诚的三步修复话术。",
    "metaDesc": "想和伴侣、朋友或同事修复关系紧张，又不滑向防御反驳或过度揽责讨好？本地排查5个沟通摩擦点，起草清晰的3段式关系修复消息。",
    "kicker": "关系修复 • 冷静坦诚负责",
    "chip1": "5项修复检查",
    "chip2": "非防御话术",
    "step1Badge": "第1步 • 检查当前冲突紧张信号（1 = 平静，5 = 激化）",
    "step1Title": "是什么让这场对话迟迟难以顺畅破冰？",
    "inputLabel": "可选：我想不找借口、干脆承认的那 1 项具体影响（100% 本地）：",
    "ctaBtn": "起草我的冷静修复消息",
    "resultBadge": "第2步 • 你的 3 段式关系修复与降温方案",
    "noteTitle": "我主动承担的具体影响",
    "meterLabel": "对话修复平静度",
    "scriptTitle": "可直接调整使用的非防御修复话术",
    "stepsTitle": "促进有效修复的 3 个循证步骤",
    "stickyTitle": "好奇你和对方各自最能感受到被理解的方式吗？",
    "stickySub": "体验免费爱的语言与连接风格测验",
    "stickyBtn": "爱的语言 →"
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
    "title": "穏やかな関係修復＆謝罪スクリプト作成 | DopaBrain",
    "heroTitle": "穏やかな関係修復＆謝罪スクリプト作成",
    "heroLead": "防衛的な言い訳を避け、信頼を取り戻す3ステップの対話文を作成します。",
    "metaDesc": "パートナーや友人・同僚との気まずさを言い訳や過度な自己卑下なしに修復したい方へ。5つの摩擦点を点検し誠実な3段階修復文を作ります。",
    "kicker": "関係修復 • 冷静なアカウンタビリティ",
    "chip1": "5つの修復チェック",
    "chip2": "非防衛スクリプト",
    "step1Badge": "ステップ1 • 現在の葛藤の緊張度を確認（1 = 穏やか、5 = 過熱）",
    "step1Title": "今回のすれ違いをスムーズに修復しにくくしている要因は？",
    "inputLabel": "任意：言い訳せずに素直に認めたい相手への具体的な影響1つ（100%ローカル）：",
    "ctaBtn": "落ち着いた関係修復文を作成",
    "resultBadge": "ステップ2 • 3ステップ修復・クールダウンプラン",
    "noteTitle": "私が素直に引き受ける具体的影響",
    "meterLabel": "対話修復の落ち着き度",
    "scriptTitle": "すぐ調整して使える非防衛的な修復文",
    "stepsTitle": "信頼を取り戻す3つの対話ステップ",
    "stickyTitle": "自分と相手がいちばん大切にされていると感じる表現スタイルを知りませんか？",
    "stickySub": "無料の愛の言語・コミュニケーション診断へ",
    "stickyBtn": "愛の言語診断 →"
  },
  "es": {
    "title": "Constructor de Reparación y Disculpa Serena | DopaBrain",
    "heroTitle": "Constructor de Reparación y Disculpa Serena",
    "heroLead": "Audita 5 fricciones y redacta un mensaje de reparación claro y sin actitud defensiva.",
    "back": "← Wellness Lab"
  },
  "pt": {
    "title": "Construtor de Reparo de Conflito e Desculpa | DopaBrain",
    "heroTitle": "Construtor de Reparo de Conflito e Desculpa",
    "heroLead": "Audite 5 pontos de atrito e crie uma mensagem de reparo clara e sem defensiva.",
    "back": "← Wellness Lab"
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
    "title": "Konfliktreparatur- & Entschuldigungs-Builder | DopaBrain",
    "heroTitle": "Konfliktreparatur- & Entschuldigungs-Builder",
    "heroLead": "Prüfe 5 Reibungspunkte und formuliere eine klare, nicht-defensive Reparaturnachricht.",
    "metaDesc": "Spannungen mit Partner, Freunden oder Kollegen klären, ohne in Ausreden oder Über-Entschuldigen zu kippen? Prüfe 5 Reibungspunkte lokal für eine klare 3-Teil-Reparatur.",
    "kicker": "KONFLIKTREPARATUR • RUHIGE VERANTWORTUNG",
    "chip1": "5 Reparatur-Checks",
    "chip2": "Nicht-defensiv",
    "step1Badge": "SCHRITT 1 • AKTUELLE SPANNUNGSSIGNALE PRÜFEN (1 = RUHIG, 5 = ERHITZT)",
    "step1Title": "Was erschwert gerade eine konstruktive Reparatur dieses Gesprächs?",
    "inputLabel": "Optional: Die EINE konkrete Auswirkung, die ich klar anerkenne (100 % lokal):",
    "ctaBtn": "Mein ruhiges Reparaturskript entwerfen",
    "resultBadge": "SCHRITT 2 • DEIN 3-TEIL-REPARATUR- & DEESKALATIONSPLAN",
    "noteTitle": "Konkrete Auswirkung, für die ich einstehe",
    "meterLabel": "Gesprächsbereitschafts-Ruhe",
    "scriptTitle": "Anpassbares, nicht-defensives Reparaturskript",
    "stepsTitle": "3 bewährte Schritte für saubere Konfliktreparatur",
    "stickyTitle": "Neugierig, wie ihr euch gegenseitig am besten verstanden fühlt?",
    "stickySub": "Kostenlosen Test zu Liebessprachen & Verbindung machen",
    "stickyBtn": "Liebessprachen →"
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
    "title": "Atelier Réparation de Conflit & Excuse Calme | DopaBrain",
    "heroTitle": "Atelier Réparation de Conflit & Excuse Calme",
    "heroLead": "Repérez 5 frictions et rédigez un message de réparation clair, sans posture défensive.",
    "metaDesc": "Réparer une tension avec un proche ou collègue sans basculer dans la défensive ni la sur-culpabilité ? Auditez 5 points de friction pour rédiger un message clair en 3 temps.",
    "kicker": "RÉPARATION DE CONFLIT • RESPONSABILITÉ CALME",
    "chip1": "5 Points Réparation",
    "chip2": "Script Non Défensif",
    "step1Badge": "ÉTAPE 1 • SIGNAUX DE TENSION ACTUELS (1 = CALME, 5 = CHAUD)",
    "step1Title": "Qu’est-ce qui rend cet échange difficile à réparer calmement ?",
    "inputLabel": "Optionnel : L’unique impact précis que je souhaite reconnaître (100 % local) :",
    "ctaBtn": "Rédiger mon script de réparation calme",
    "resultBadge": "ÉTAPE 2 • VOTRE PLAN DE RÉPARATION EN 3 TEMPS",
    "noteTitle": "L’impact précis que je reconnais",
    "meterLabel": "Calme de préparation",
    "scriptTitle": "Script prêt à adapter sans posture défensive",
    "stepsTitle": "3 étapes pour une vraie réparation relationnelle",
    "stickyTitle": "Envie de savoir comment vous et vos proches vous sentez le mieux compris ?",
    "stickySub": "Découvrez le test gratuit Langages de l’Amour",
    "stickyBtn": "Langages →"
  },
  "ru": {
    "title": "Конструктор примирения и честных извинений | DopaBrain",
    "heroTitle": "Конструктор примирения и честных извинений",
    "heroLead": "Разберите 5 точек трения и составьте спокойное сообщение без оправданий.",
    "back": "← Wellness Lab"
  },
  "hi": {
    "title": "कॉन्फ्लिक्ट रिपेयर व शांत संवाद बिल्डर | DopaBrain",
    "heroTitle": "कॉन्फ्लिक्ट रिपेयर व शांत संवाद बिल्डर",
    "heroLead": "5 संवाद बाधाएं जांचें और बिना बहाने का स्पष्ट 3-चरणीय समाधान संदेश तैयार करें।",
    "back": "← Wellness Lab"
  },
  "id": {
    "title": "Pembuat Skrip Perbaikan Konflik & Maaf | DopaBrain",
    "heroTitle": "Pembuat Skrip Perbaikan Konflik & Maaf",
    "heroLead": "Audit 5 pemicu gesekan dan susun pesan perbaikan hubungan 3 langkah tanpa defensif.",
    "back": "← Wellness Lab"
  },
  "tr": {
    "title": "Sakin Çatışma Onarımı ve Özür Oluşturucu | DopaBrain",
    "heroTitle": "Sakin Çatışma Onarımı ve Özür Oluşturucu",
    "heroLead": "5 iletişim sürtüşmesini analiz edin ve savunmasız, net bir onarım mesajı hazırlayın.",
    "back": "← Wellness Lab"
  }
};
  var AXES = [
  {
    "id": "flooding_heat",
    "en": "Emotional Flooding — Heart racing, defensive urge to explain intent immediately",
    "ko": "감정 과열 — 심장이 뛰고 내 의도를 당장 해명·변명하고 싶음",
    "zh": "情绪淹没感 — 心跳加快，迫切想立刻辩白“我其实不是那个意思”",
    "ja": "感情の洪水 — 鼓動が速く「そういうつもりじゃなかった」と即座に弁解したくなる",
    "de": "Emotionale Überflutung — Herzrasen, sofortiger Impuls die eigene Absicht zu verteidigen",
    "fr": "Débordement émotionnel — Cœur rapide, besoin pressant de justifier votre intention"
  },
  {
    "id": "but_reflex",
    "en": "The \"Sorry, But...\" Reflex — Adding excuses that undo the acknowledgment",
    "ko": "\"미안한데…\" 반사 — 사과 뒤에 변명을 덧붙여 진심을 희석함",
    "zh": "“不好意思，但是……”反射 — 刚道歉完立刻接转折借口，把诚意抵消掉",
    "ja": "「ごめん、でも…」反射 — 謝罪の直後に言い訳を添えて誠意を打ち消してしまう",
    "de": "Der „Sorry, aber…“-Reflex — Nachgeschobene Ausreden entkräften die Anerkennung",
    "fr": "Réflexe du « désolé, mais… » — Ajouter une excuse qui annule la reconnaissance"
  },
  {
    "id": "shame_collapse",
    "en": "Over-Apologizing Collapse — Spiraling into \"I’m the worst\" so the other person has to comfort you",
    "ko": "과잉 자책 붕괴 — \"다 내 탓이야\"로 무너져 오히려 상대에게 위로를 요구하게 됨",
    "zh": "过度自责崩溃 — 滑向“我真是个糟糕透顶的人”，反逼着对方来安慰你",
    "ja": "過剰自責の崩壊 — 「全部自分が悪いダメ人間」と崩れ相手に慰めを求めてしまう",
    "de": "Scham-Kollaps — In „Ich bin furchtbar“ kippen, sodass das Gegenüber trösten muss",
    "fr": "Effondrement culpabilisant — « Je suis nul » au point que l’autre doive vous consoler"
  },
  {
    "id": "mind_reading",
    "en": "Assuming Worst Intent — Treating one tense moment as proof they don’t care",
    "ko": "최악의 의도 추측 — 한 번의 마찰을 관계 전체의 거절로 확대 해석함",
    "zh": "最坏意图读心 — 把一次紧张摩擦当成“对方根本不在乎”的铁证",
    "ja": "最悪の意図推測 — 一度の摩擦を「相手はもう大切にしていない証拠」と拡大解釈する",
    "de": "Unterstellung böser Absicht — Einen angespannten Moment als Beweis für Gleichgültigkeit sehen",
    "fr": "Prêter la pire intention — Prendre un désaccord pour la preuve d’un désintérêt total"
  },
  {
    "id": "vague_fix",
    "en": "Missing Next-Time Action — Saying sorry without naming what will look different next time",
    "ko": "재발 방지 누락 — 사과만 하고 다음에 다르게 할 구체적 행동이 빠짐",
    "zh": "缺少“下次改变动作” — 光说了对不起却没说明下次遇到同样事会怎么做",
    "ja": "再発防止の欠如 — 謝るだけで「次回具体的にどう変えるか」が抜けている",
    "de": "Fehlender nächster Schritt — Entschuldigen ohne zu benennen, was künftig anders läuft",
    "fr": "Absence d’action future — S’excuser sans préciser ce qui changera la prochaine fois"
  }
];
  var TIERS = {
  "low": {
    "enT": "High Emotional Heat — Take a 20-Minute Physiological Cool-Down First",
    "koT": "감정 온도 높음 — 대화 전 20분 생리적 진정 시간부터 가지세요",
    "enD": "Gottman’s research shows repair attempts rarely land while flooded. A clear, time-bounded 20-minute pause protects both people and makes accountability far easier.",
    "koD": "감정이 과열된 상태에서는 어떤 진심 어린 사과도 방어로 흐르기 쉽습니다. 돌아올 시간을 명확히 알리는 20분 휴식이 가장 효과적인 첫걸음입니다.",
    "enS": "\"I care about us and want to hear you properly, not react defensively. I need 20 minutes to cool down, and I will come back at [time] ready to listen.\"",
    "koS": "\"우리 관계가 소중해서 방어적으로 반응하지 않고 제대로 듣고 싶어. 20분만 숨을 고르고 [시간]에 돌아와서 차분히 이야기할게.\"",
    "enL": [
      "Pause for 20 minutes without rehearsing arguments—walk, splash cool water, or breathe out slowly.",
      "Open with ownership minus \"but\": name the specific impact and validate their feeling.",
      "Propose one concrete next-time behavior and ask what feels supportive to them."
    ],
    "koL": [
      "20분간 반박 시나리오를 멈추고 산책·찬물 세수·긴 호흡으로 심박을 낮추세요.",
      "\"~했지만\"을 뺀 담백한 인정으로 구체적 영향과 상대 감정을 먼저 짚어주세요.",
      "다음에 다르게 행동할 구체적 1가지를 제안하고 상대의 의견을 물어보세요."
    ],
    "zhT": "情绪温度过高 — 对话前先进行 20 分钟生理降温",
    "jaT": "感情温度が高め — 話し合いの前に20分間のクールダウンを先に取りましょう",
    "deT": "Hohe emotionale Hitze — Erst 20 Minuten körperlich abkühlen",
    "frT": "Pression émotionnelle élevée — Prenez d’abord 20 min pour refroidir",
    "zhD": "戈特曼关系研究表明，当双方处于生理淹没期时，修复尝试极难有效接收。约定一个清晰“20 分钟后回来”的暂停时间能保护彼此并让诚恳表达更容易。",
    "jaD": "ゴットマンの研究でも感情過熱中の修復は届きにくいとされます。「何時に戻るか」を明示した20分の小休止がいちばん誠実な第一歩です。",
    "deD": "Gottman-Studien zeigen: In akuter Überflutung scheitern Reparaturversuche oft. Eine klar terminierte 20-Minuten-Pause schützt beide Seiten.",
    "frD": "Les travaux de Gottman montrent qu’en pleine submersion, les tentatives de réparation passent mal. Une pause claire de 20 min protège le lien.",
    "zhS": "“我在乎我们，也想认真听你说话而不是防卫顶嘴。我需要 20 分钟冷静一下，我会在[时间]回来好好沟通。”",
    "jaS": "「二人の関係を大切にしているからこそ防衛的にならずきちんと話を聞きたいです。20分だけ落ち着かせて、［時刻］に戻って話します。」",
    "deS": "„Du bist mir wichtig und ich möchte dir richtig zuhören statt abzublocken. Ich brauche 20 Minuten zum Abkühlen und bin um [Uhrzeit] wieder gesprächsbereit.“",
    "frS": "« Je tiens à nous et je veux t’écouter vraiment sans être sur la défensive. J’ai besoin de 20 min pour redescendre et je reviens à [heure] pour en parler. »",
    "zhL": [
      "暂停 20 分钟且脑中不要预演吵架台词——去走走、用凉水洗脸或放慢呼气。",
      "开场去掉所有“但是”：点出具体影响并认可对方的感受。",
      "提出 1 项下次具体不同的做法，并询问对方怎样会让 TA 觉得被支持。"
    ],
    "jaL": [
      "20分間は頭の中の反論リハーサルを止め、散歩・冷水洗顔・長い呼気で落ち着きます。",
      "「でも」を抜いた言葉で、与えた影響と相手の感情をまず受け止めます。",
      "次回変える具体的な行動1つを提案し、相手にとって何が助けになるか尋ねます。"
    ],
    "deL": [
      "20 Minuten Pause ohne Streit-Proben im Kopf – gehen, kühles Wasser, langsam atmen.",
      "Mit Verantwortung ohne „aber“ starten: Auswirkung benennen und Gefühl anerkennen.",
      "Eine konkrete Verhaltensänderung vorschlagen und nach dem Bedarf des anderen fragen."
    ],
    "frL": [
      "Faites une pause de 20 min sans répéter de contre-arguments : marchez ou respirez lentement.",
      "Commencez sans « mais » : nommez l’impact concret et validez le ressenti de l’autre.",
      "Proposez 1 ajustement précis pour la suite et demandez ce qui l’aiderait."
    ]
  },
  "mid": {
    "enT": "Ready for Clean Repair — Use Impact + Ownership + Next-Time Action",
    "koT": "회복 대화 준비 완료 — 영향 인정 + 책임 + 다음 행동 3박자로 말하세요",
    "enD": "You are calm enough to repair constructively. Keeping your message concise and free of defensive footnotes builds trust fastest.",
    "koD": "건설적인 회복 대화가 가능한 차분한 상태입니다. 길게 해명하기보다 핵심 3가지를 짧고 명확하게 전할 때 신뢰가 가장 빠르게 회복됩니다.",
    "enS": "\"I’m sorry for how my reaction landed earlier—I can see why that felt frustrating. Next time I feel overwhelmed, I’ll ask for a brief pause instead of snapping. Are you open to talking it through?\"",
    "koS": "\"아까 내 반응 때문에 속상했을 것 같아 미안해. 다음엔 내가 여유가 없을 때 날카롭게 말하지 않고 잠깐 멈추겠다고 먼저 말할게. 지금 이야기 나눠볼 수 있을까?\"",
    "enL": [
      "State what you own in 1–2 calm sentences without adding \"but you also...\"",
      "Leave space for the other person’s perspective without jumping in to fix immediately.",
      "Close by agreeing on one simple signal you can both use if tension rises again."
    ],
    "koL": [
      "\"근데 너도...\" 없이 내가 책임질 지점을 1~2문장으로 담백하게 전하세요.",
      "상대가 마음을 말할 때 즉각 해결하려 들지 말고 끝까지 들어주세요.",
      "비슷한 긴장이 생길 때 둘이 함께 쓸 짧은 멈춤 신호 1가지를 정해보세요."
    ],
    "zhT": "具备干净修复的条件 — 使用“影响 + 承担 + 下一步行动”三段式",
    "jaT": "修復対話の準備OK — 「影響の理解＋引き受け＋次回行動」の3拍子で伝えましょう",
    "deT": "Bereit für saubere Reparatur — Wirkung + Verantwortung + Nächster Schritt",
    "frT": "Prêt pour une réparation saine — Impact + Responsabilité + Prochain geste",
    "zhD": "你现在已足够平静来建设性修复关系。把消息控制在简明、不含辩护脚注的三段话，最能迅速重建信任。",
    "jaD": "建設的な話し合いができる落ち着いた状態です。長い言い訳より核心の3点を短く真っすぐ伝えるほど信頼が早く戻ります。",
    "deD": "Sie sind ruhig genug für konstruktive Klärung. Eine knappe Nachricht ohne defensive Fußnoten baut Vertrauen am schnellsten wieder auf.",
    "frD": "Vous êtes assez posé pour réparer utilement. Un message bref sans notes justificatives restaure la confiance le plus vite.",
    "zhS": "“抱歉我刚才那样的反应让你很不好受——我能理解为什么会让你失望。下次如果我感到紧绷，我会先提出暂停一下而不是直接冲你发火。你现在方便聊聊吗？”",
    "jaS": "「さっきの私の反応で嫌な思いをさせてごめんなさい。次に余裕がない時はきつく返す前に少し間を置くと先に伝えるね。今少し話せる？」",
    "deS": "„Es tut mir leid, wie meine Reaktion vorhin angekommen ist – ich verstehe, warum das frustrierend war. Wenn ich überfordert bin, bitte ich künftig um eine kurze Pause statt aufzubrausen. Magst du darüber sprechen?“",
    "frS": "« Je suis désolé de la façon dont j’ai réagi tout à l’heure — je comprends pourquoi cela a été pénible. La prochaine fois que je me sens dépassé, je demanderai une pause au lieu de m’emporter. Es-tu ouvert à en discuter ? »",
    "zhL": [
      "用 1–2 句平静话陈述自己负责的部分，不要附带“不过你当时也……”。",
      "给足对方表达视角的时间和空间，不要急着立刻修好堵住对话。",
      "最后一起约定 1 个以后紧张升级时两人都能叫停的简单暗号。"
    ],
    "jaL": [
      "「でも君だって…」を付けず、自分が引き受ける点を1〜2文で素直に伝えます。",
      "すぐ解決へ急がず、相手の視点が語られる余白をしっかり確保します。",
      "今後また緊張した時に2人で使える短い合図を1つ決めておきます。"
    ],
    "deL": [
      "Eigenen Anteil in 1–2 ruhigen Sätzen nennen, ohne „aber du auch…“ anzufügen.",
      "Raum für die Sicht des anderen lassen, ohne sofort reparieren zu wollen.",
      "Ein einfaches gemeinsames Signal für künftige Spannungsmomente vereinbaren."
    ],
    "frL": [
      "Énoncez votre part en 1–2 phrases calmes sans ajouter « mais toi aussi… ».",
      "Laissez de l’espace au point de vue de l’autre sans précipiter la solution.",
      "Convenez ensemble d’un petit signal simple si la tension remonte plus tard."
    ]
  },
  "high": {
    "enT": "Grounded & Receptive — Lead With Curiosity and Shared Problem-Solving",
    "koT": "차분하고 열린 상태 — 호기심과 공동 해결 태도로 대화를 여세요",
    "enD": "Your nervous system is steady and non-defensive. This is the ideal state for collaborative repair that leaves the relationship stronger than before.",
    "koD": "방어심 없이 매우 안정된 상태입니다. 서로를 탓하기보다 함께 문제를 푸는 대화로 관계를 한 단계 더 단단하게 만들 수 있습니다.",
    "enS": "\"I value our trust and want to make sure we’re on the same team—how did that moment feel from your side?\"",
    "koS": "\"나는 우리 신뢰를 소중하게 생각하고 같은 편으로 풀고 싶어. 그 순간 네 입장에서는 어땠는지 편하게 들려줄래?\"",
    "enL": [
      "Open with appreciation for the relationship before reviewing the rough moment.",
      "Reflect back the core concern in your own words to confirm understanding.",
      "Agree on one small tweak for next time and move forward cleanly."
    ],
    "koL": [
      "아쉬웠던 순간을 짚기 전 관계에 대한 존중과 감사를 먼저 표현하세요.",
      "상대의 핵심 우려를 내 말로 한 번 되짚어 정확히 이해했음을 확인하세요.",
      "다음에 바꿀 작은 약속 1가지만 합의하고 가볍게 마무리하세요."
    ],
    "zhT": "平稳且开放的沟通状态 — 以好奇心和共同解决问题开启对话",
    "jaT": "落ち着いて開かれた状態 — 好奇心と共同解決の姿勢で向き合いましょう",
    "deT": "Geerdet & empfänglich — Mit Neugier und gemeinsamem Lösen vorangehen",
    "frT": "Posé et réceptif — Ouvrez l’échange avec curiosité et coopération",
    "zhD": "你的情绪十分稳定且没有防御墙。现在非常合适展开协作式修复，让关系比冲突前更稳固。",
    "jaD": "防衛心のない非常に安定した状態です。責任の押し付け合いではなく「一緒に整える」対話で関係をより強くできます。",
    "deD": "Ihr Nervensystem ist ruhig und offen. Ein idealer Moment für kooperative Klärung, die die Verbindung stärkt.",
    "frD": "Votre calme est propice à une discussion collaborative qui laisse la relation plus solide qu’avant.",
    "zhS": "“我很看重我们之间的信任，也希望我们站在同一队把这件事顺好——当时那一刻从你那边看是什么感觉？”",
    "jaS": "「お互いの信頼を大切にしたいし同じチームとして整えたいです。あの場面、そちらからはどう見えていたか聞かせてくれる？」",
    "deS": "„Mir ist unser Vertrauen wichtig und ich möchte, dass wir an einem Strang ziehen – wie hat sich dieser Moment aus deiner Sicht angefühlt?“",
    "frS": "« Je tiens à notre confiance et je veux qu’on fasse équipe : comment as-tu vécu ce moment de ton côté ? »",
    "zhL": [
      "在切入不愉快之前，先表达对这段关系的珍惜与感谢。",
      "用自己的话复述一遍对方的核心担忧，确认没有听岔。",
      "敲定 1 个下次微调小约定，然后清爽翻篇向前看。"
    ],
    "jaL": [
      "本題に入る前に関係性への感謝や敬意をまず一言伝えます。",
      "相手の核となる懸念を自分の言葉で言い換え、認識のズレを防ぎます。",
      "次に工夫する小さな約束を1つだけ決め、さっぱり前に進みましょう。"
    ],
    "deL": [
      "Das Gespräch mit Wertschätzung für die Verbindung beginnen.",
      "Das Kernanliegen in eigenen Worten spiegeln, um Verstehen zu sichern.",
      "Eine kleine Anpassung fürs nächste Mal vereinbaren und sauber abschließen."
    ],
    "frL": [
      "Ouvrez en exprimant ce que vous appréciez dans votre lien.",
      "Reformulez la préoccupation principale avec vos mots pour vérifier la compréhension.",
      "Validez un petit ajustement pour la prochaine fois et avancez sereinement."
    ]
  }
};
  var STORAGE_KEY = "dopabrain_conflict_repair_v1";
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
      window.gtag('event', "conflict_repair_complete", {
        tool_slug: "conflict-repair-apology-builder",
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
      var shareUrl = "https://dopabrain.com/portal/tools/conflict-repair-apology-builder.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
      }
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute();
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "conflict-repair-apology-builder",
        filename: 'dopabrain-conflict-repair-apology-builder-card.png',
        badge: "RELATIONSHIP REPAIR • CALM ACCOUNTABILITY",
        headline: pickTier(res.tier, 'T'),
        subtitle: t('meterLabel') + ': ' + res.pct + '%',
        metrics: [
          { label: 'Index', value: res.pct + '%' },
          { label: 'Mode', value: res.band.toUpperCase() }
        ],
        quote: pickTier(res.tier, 'S'),
        accent: "#ec4899",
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
