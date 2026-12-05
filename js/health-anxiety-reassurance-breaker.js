/* Health Anxiety & Symptom-Search Loop Breaker
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "Health Anxiety & Symptom-Search Loop Breaker | DopaBrain",
    "metaDesc": "Stuck in late-night symptom Googling and body-checking that spikes panic instead of bringing relief? Audit 5 reassurance-loop triggers locally and practice a calm, bounded check-in plan.",
    "kicker": "SYMPTOM-SEARCH LOOP • CALM UNCERTAINTY",
    "heroTitle": "Health Anxiety & Symptom-Search Loop Breaker",
    "heroLead": "Stuck in late-night symptom Googling and body-checking that spikes panic instead of bringing relief? Audit 5 reassurance-loop triggers locally and practice a calm, bounded check-in plan.",
    "chip1": "5 Reassurance Traps",
    "chip2": "Calm Pause Plan",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • CHECK REASSURANCE LOOP SIGNALS (1 = CALM, 5 = COMPULSIVE)",
    "step1Title": "Which patterns are feeding the health-worry spiral right now?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: One grounded, non-search activity I will do for the next 20 minutes (100% local):",
    "ctaBtn": "Break the Search Loop",
    "resultBadge": "STEP 2 • YOUR CALM UNCERTAINTY & ACTION PLAN",
    "noteTitle": "My 20-Minute Off-Search Anchor",
    "meterLabel": "Calm Perspective Margin",
    "scriptTitle": "Grounded CBT Perspective Cue",
    "stepsTitle": "3 Evidence-Informed Steps to Step Out of Cyberchondria",
    "stickyTitle": "Understand how your anxiety patterns operate overall",
    "stickySub": "Free 2-min Anxiety Type Reflection • Private & instant",
    "stickyBtn": "Anxiety Type →",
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
    "title": "건강염려·증상 검색 루프 브레이커 | DopaBrain",
    "metaDesc": "밤마다 증상을 검색하고 몸을 반복 확인하다 안심되기는커녕 불안만 더 커지나요? 5가지 재확인 루프 신호를 점검하고 차분한 현실 기준을 세우세요.",
    "kicker": "건강염려 검색 루프 멈춤 · 불확실성 안정화",
    "heroTitle": "건강염려·증상 검색 루프 브레이커",
    "heroLead": "밤마다 증상을 검색하고 몸을 반복 확인하다 안심되기는커녕 불안만 더 커지나요? 5가지 재확인 루프 신호를 점검하고 차분한 현실 기준을 세우세요.",
    "chip1": "5가지 검색 함정",
    "chip2": "차분한 멈춤 플랜",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 증상 검색·재확인 루프 점검 (1 = 차분함, 5 = 멈추기 어려움)",
    "step1Title": "지금 건강 걱정 루프를 가장 크게 키우고 있는 행동은?",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
    "inputLabel": "선택: 검색 대신 다음 20분간 할 차분한 현실 활동 1가지 (100% 로컬):",
    "ctaBtn": "검색 루프 멈춤 플랜 만들기",
    "resultBadge": "2단계 • 건강 불안 안정화 & 현실 대응 플랜",
    "noteTitle": "나의 20분 검색 중단 앵커",
    "meterLabel": "차분한 관점 여유도",
    "scriptTitle": "불안을 진정시키는 CBT 현실 문장",
    "stepsTitle": "증상 검색 루프에서 빠져나오는 3단계",
    "stickyTitle": "나의 전반적인 불안 유형 패턴 알아보기",
    "stickySub": "무료 2분 불안 유형 성찰 테스트 · 즉시 결과 확인",
    "stickyBtn": "불안 유형 →",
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
    "title": "健康焦虑与症状搜索循环终结器 | DopaBrain",
    "heroTitle": "健康焦虑与症状搜索循环终结器",
    "heroLead": "识别5大熬夜搜症状陷阱，用温和CBT不确定性练习打破越查越慌的循环。",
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
    "kicker": "症状搜索循环 • 温和不确定性练习",
    "chip1": "5 大求安心陷阱",
    "chip2": "温和暂停方案",
    "step1Badge": "第 1 步 • 评估近期搜索与反复求证频率（1 = 平静，5 = 难以停下）",
    "step1Title": "此刻哪些习惯正在放大你的健康担忧螺旋？",
    "inputLabel": "可选：接下来 20 分钟用什么现实活动替代搜症状（100% 本地保存）：",
    "ctaBtn": "生成停止搜索方案",
    "resultBadge": "第 2 步 • 你的健康焦虑降温与现实行动方案",
    "noteTitle": "我的 20 分钟远离搜索锚点",
    "meterLabel": "冷静视角余量",
    "scriptTitle": "CBT 现实稳定提醒语",
    "stepsTitle": "走出“越搜越慌”循环的 3 个实用步骤",
    "stickyTitle": "想了解你的整体焦虑应对模式吗？",
    "stickySub": "免费 2 分钟焦虑类型自测 • 私密即时",
    "stickyBtn": "焦虑类型 →",
    "copied": "已复制脚本！",
    "shared": "已复制工具链接！",
    "savedCard": "已保存 1080×1920 总结卡 (PNG)！"
  },
  "ja": {
    "title": "健康不安・症状検索ループ解消 | DopaBrain",
    "heroTitle": "健康不安・症状検索ループ解消",
    "heroLead": "夜の症状検索や過剰な確認癖を落ち着かせ、穏やかな対処基準を整えます。",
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
    "kicker": "症状検索ループ • 穏やかな現実視点",
    "chip1": "5つの再確認ワナ",
    "chip2": "検索ストップ計画",
    "step1Badge": "ステップ 1 • 検索・再確認サインを確認（1 = 穏やか，5 = 止まらない）",
    "step1Title": "今、健康への不安スパイラルを強めている習慣はどれですか？",
    "inputLabel": "任意：検索の代わりに次の20分間行う現実の行動 1つ（100%ローカル）：",
    "ctaBtn": "検索ループ解消プランを作成",
    "resultBadge": "ステップ 2 • あなた専用の安心バランスプラン",
    "noteTitle": "私の20分間オフ検索アンカー",
    "meterLabel": "穏やかな現実視点の余裕度",
    "scriptTitle": "不安を落ち着かせる CBT 現実フレーズ",
    "stepsTitle": "症状検索ループを抜ける3つの実践ステップ",
    "stickyTitle": "ご自身の全体的な不安パターンも確認しませんか？",
    "stickySub": "無料2分・不安タイプ診断 • 登録不要",
    "stickyBtn": "不安タイプへ →",
    "copied": "フレーズをコピーしました！",
    "shared": "ツールURLをコピーしました！",
    "savedCard": "1080×1920 要約カードを保存しました！"
  },
  "es": {
    "title": "Freno de Ansiedad por Salud y Búsquedas | DopaBrain",
    "heroTitle": "Freno de Ansiedad por Salud y Búsquedas",
    "heroLead": "Detén las búsquedas nocturnas de síntomas con un plan sereno basado en TCC.",
    "back": "← Wellness Lab"
  },
  "pt": {
    "title": "Freio de Ansiedade de Saúde e Buscas | DopaBrain",
    "heroTitle": "Freio de Ansiedade de Saúde e Buscas",
    "heroLead": "Interrompa buscas noturnas de sintomas com um plano calmo baseado em TCC.",
    "back": "← Wellness Lab"
  },
  "de": {
    "title": "Gesundheitsangst- & Such-Loop-Stopper | DopaBrain",
    "heroTitle": "Gesundheitsangst- & Such-Loop-Stopper",
    "heroLead": "Beende nächtliches Symptom-Googeln mit einem ruhigen, klaren KVT-Plan.",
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
    "kicker": "SYMPTOM-SUCHSCHLEIFE • RUHIGER REALITÄTSCHECK",
    "chip1": "5 Rückversicherungs-Fallen",
    "chip2": "Such-Stopp-Plan",
    "step1Badge": "SCHRITT 1 • RÜCKVERSICHERUNGSSIGNALE PRÜFEN (1 = RUHIG, 5 = ZWANGHAFT)",
    "step1Title": "Welche Muster nähren deine Gesundheitssorgen gerade am stärksten?",
    "inputLabel": "Optional: Eine konkrete Aktivität ohne Suche für die nächsten 20 Min. (100% lokal):",
    "ctaBtn": "Suchschleife durchbrechen",
    "resultBadge": "SCHRITT 2 • DEIN RUHIGER UNSICHERHEITS- & AKTIONSPLAN",
    "noteTitle": "Mein 20-Minuten-Anker ohne Suche",
    "meterLabel": "Ruhiger Perspektiv-Spielraum",
    "scriptTitle": "Geerdeter CBT-Perspektivsatz",
    "stepsTitle": "3 bewährte Schritte raus aus der Cyberchondrie",
    "stickyTitle": "Wie arbeitet dein allgemeines Angst-Muster?",
    "stickySub": "Kostenloser 2-Min.-Angsttyp-Check • Privat & sofort",
    "stickyBtn": "Angsttyp-Test →",
    "copied": "Plan-Skript kopiert!",
    "shared": "Tool-Link kopiert!",
    "savedCard": "1080×1920 PNG-Karte gespeichert!"
  },
  "fr": {
    "title": "Coupe-Circuit Anxiété Santé & Recherche | DopaBrain",
    "heroTitle": "Coupe-Circuit Anxiété Santé & Recherche",
    "heroLead": "Stoppez les recherches nocturnes de symptômes grâce à un plan TCC apaisé.",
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
    "kicker": "BOUCLE DE RECHERCHE • CALME FACE À L’INCERTITUDE",
    "chip1": "5 pièges de réassurance",
    "chip2": "Plan pause calme",
    "step1Badge": "ÉTAPE 1 • ÉVALUER VOS RÉFLEXES DE RECHERCHE (1 = CALME, 5 = COMPULSIF)",
    "step1Title": "Quels réflexes alimentent la spirale d’inquiétude en ce moment ?",
    "inputLabel": "Optionnel : 1 activité concrète sans recherche pour les 20 prochaines minutes (100% local) :",
    "ctaBtn": "Couper la boucle de recherche",
    "resultBadge": "ÉTAPE 2 • VOTRE PLAN CALME ET RÉALISTE",
    "noteTitle": "Mon ancre de 20 minutes hors-ligne",
    "meterLabel": "Marge de recul apaisée",
    "scriptTitle": "Phrase d’ancrage TCC réaliste",
    "stepsTitle": "3 gestes concrets pour sortir de la cybercondrie",
    "stickyTitle": "Comprendre votre profil global face à l’anxiété ?",
    "stickySub": "Réflexion Type d’Anxiété 2 min • Gratuit & privé",
    "stickyBtn": "Type d’anxiété →",
    "copied": "Script copié !",
    "shared": "Lien de l’outil copié !",
    "savedCard": "Carte PNG 1080×1920 enregistrée !"
  },
  "ru": {
    "title": "Стоп-кран для ипохондрии и поиска симптомов | DopaBrain",
    "heroTitle": "Стоп-кран для ипохондрии и поиска симптомов",
    "heroLead": "Остановите ночной поиск симптомов в сети с помощью спокойного КПТ-плана.",
    "back": "← Wellness Lab"
  },
  "hi": {
    "title": "हेल्थ एंग्ज़ायटी व सिम्पटम-सर्च ब्रेकर | DopaBrain",
    "heroTitle": "हेल्थ एंग्ज़ायटी व सिम्पटम-सर्च ब्रेकर",
    "heroLead": "देर रात लक्षण खोजने की चिंता-लूप को शांत CBT योजना से रोकें।",
    "back": "← Wellness Lab"
  },
  "id": {
    "title": "Pemutus Loop Cemas Kesehatan & Cari Gejala | DopaBrain",
    "heroTitle": "Pemutus Loop Cemas Kesehatan & Cari Gejala",
    "heroLead": "Hentikan kebiasaan mencari gejala tengah malam dengan rencana CBT yang tenang.",
    "back": "← Wellness Lab"
  },
  "tr": {
    "title": "Sağlık Kaygısı ve Belirti Arama Kırıcı | DopaBrain",
    "heroTitle": "Sağlık Kaygısı ve Belirti Arama Kırıcı",
    "heroLead": "Gece belirti arama döngüsünü sakin bir BDT belirsizlik planıyla durdurun.",
    "back": "← Wellness Lab"
  }
};
  var AXES = [
  {
    "id": "symptom_search",
    "en": "Worst-Case Searching — Typing normal body sensations into search engines and reading rare outcomes",
    "ko": "최악 검색 습관 — 사소한 신체 감각을 검색해 희귀·중증 사례까지 읽음",
    "zh": "最坏情况搜索 — 把普通身体感觉输入搜索引擎并反复浏览罕见重症案例",
    "ja": "最悪ケース検索 — 些細な体調変化を検索し、稀な重い病気の記事ばかり読んでしまう",
    "de": "Worst-Case-Googeln — Normale Körperempfindungen googeln und bei seltenen Extremfällen hängen bleiben",
    "fr": "Recherche du pire scénario — Taper une sensation banale en ligne et lire les cas graves rares"
  },
  {
    "id": "body_scanning",
    "en": "Hyper-Scanning — Repeatedly checking pulse, symmetry, or sensations every few minutes",
    "ko": "반복 신체 스캔 — 맥박·통증·느낌을 몇 분 간격으로 계속 확인",
    "zh": "高频身体扫描 — 每隔几分钟就反复检查脉搏、左右对称或细微不适",
    "ja": "過剰ボディスキャン — 数分おきに脈拍や違和感、左右差を何度も確かめてしまう",
    "de": "Dauer-Body-Scanning — Puls, Symmetrie oder kleinste Missempfindungen alle paar Minuten prüfen",
    "fr": "Surveillance corporelle — Vérifier pouls, symétrie ou tensions toutes les quelques minutes"
  },
  {
    "id": "reassurance_ask",
    "en": "Reassurance Seeking — Asking friends or AI the same question hoping for 100% certainty",
    "ko": "반복 안심 요청 — 100% 확신을 얻으려 주변이나 AI에 같은 질문을 반복",
    "zh": "反复求证安心 — 不断向亲友或 AI 追问同一个问题以求 100% 确定",
    "ja": "繰り返しの安心確認 — 100%の保証を求めて家族やAIに同じ質問を何度もしてしまう",
    "de": "Rückversicherungs-Drang — Freunde oder KI immer wieder dasselbe fragen für 100% Sicherheit",
    "fr": "Quête de réassurance — Poser la même question à ses proches ou à une IA pour 100% de certitude"
  },
  {
    "id": "sensations_equal_danger",
    "en": "Sensation = Danger Reflex — Interpreting benign stress cues (tension, heart rate) as catastrophe",
    "ko": "감각=위험 자동 해석 — 피로·긴장으로 생긴 흔한 신체 반응을 심각한 이상으로 해석",
    "zh": "感觉=危险反射 — 把压力导致的正常心跳加快或紧绷解读成重大隐患",
    "ja": "感覚＝危険の即断 — ストレスや疲労による一般的な反応を重大な危機と解釈してしまう",
    "de": "Empfindung = Gefahr — Harmlose Stresssignale (Anspannung, Puls) sofort als Katastrophe deuten",
    "fr": "Sensation = danger — Interpréter une tension ou un pouls lié au stress comme une catastrophe"
  },
  {
    "id": "night_amplification",
    "en": "Late-Night Spiral — Worry escalating when tired and alone in quiet rooms",
    "ko": "심야 증폭 — 피곤하고 조용한 밤 시간대에 걱정이 눈덩이처럼 불어남",
    "zh": "深夜担忧放大 — 疲劳且独处安静房间时，担忧瞬间呈滚雪球式扩大",
    "ja": "深夜の不安増幅 — 疲れて静かな夜にひとりになると心配が一気に膨らむ",
    "de": "Nacht-Verstärkung — Sorgen eskalieren, sobald man abends müde und allein im ruhigen Zimmer ist",
    "fr": "Spirale nocturne — L’inquiétude s’amplifie le soir quand la fatigue et le silence arrivent"
  }
];
  var TIERS = {
  "low": {
    "enT": "Active Symptom-Search Spiral — Close the Tabs & Use a Rational Check-In Window",
    "koT": "증상 검색 루프 활성 — 검색창을 닫고 현실적인 확인 기준을 세우세요",
    "enD": "Search engines rank dramatic worst-case pages higher than benign explanations, creating a short relief-then-spike panic cycle. Note: this is a self-reflection tool—always consult a qualified clinician for new, severe, or urgent symptoms.",
    "koD": "검색 결과는 흔한 정상 반응보다 자극적인 최악 사례를 먼저 보여줘 오히려 불안을 키웁니다. (※ 본 도구는 자기성찰용이며, 새롭거나 심하거나 응급한 신체 증상은 반드시 전문 의료진의 진료를 받으세요.)",
    "enS": "\"Searching ten more tabs won’t give me medical certainty—it only spikes adrenaline. If a symptom persists or worries me reasonably, I will book a calm check with a real doctor instead of Dr. Search.\"",
    "koS": "\"검색 탭을 10개 더 연다고 의학적 확신이 생기지 않고 아드레날린만 치솟아. 진짜 확인이 필요한 증상이라면 밤새 검색하는 대신 낮에 전문 의료진과 차분히 상담할게.\"",
    "enL": [
      "Close all symptom-search tabs right now and delay any searching for at least 24 hours.",
      "Write the concern on paper once: if it still matters in 3 days (or is urgent), schedule a real clinical check instead of Googling.",
      "Run 60 seconds of slow exhales below—stress adrenaline itself causes real, benign chest tightness and dizziness."
    ],
    "koL": [
      "지금 열린 증상 검색 탭을 모두 닫고 최소 24시간 검색을 보류하세요.",
      "걱정되는 증상은 메모지에 1번만 적고, 며칠 지속되거나 급하면 검색 대신 실제 병원 진료를 예약하세요.",
      "아래 60초 호흡 페이서로 긴장을 낮추세요—불안 아드레날린 자체도 가슴 답답함이나 어지럼을 유발합니다."
    ],
    "zhT": "症状搜索螺旋激活 — 先关掉标签页，改用理性观察窗口",
    "jaT": "症状検索スパイラル活性中 — タブを閉じて現実的な確認枠に切り替えを",
    "deT": "Aktive Suchschleife — Tabs schließen & ruhiges Check-in-Fenster nutzen",
    "frT": "Spirale de recherche active — Fermer les onglets et cadrer l’observation",
    "zhD": "搜索引擎会把耸动的最坏案例排在常见良性解释之前，制造“短暂安心→更恐慌”循环。（注：本工具仅供自我觉察，若出现新发、剧烈或紧急症状，请及时就医。）",
    "jaD": "検索エンジンは穏やかな説明より衝撃的な最悪例を上位表示しやすく、不安を強めます。（※本ツールは自己整理用です。新規・強い・緊急の症状は必ず医療機関へご相談ください。）",
    "deD": "Suchmaschinen ranken dramatische Extremfälle höher als harmlose Erklärungen. Hinweis: Dieses Tool dient der Selbstreflexion – klären Sie neue oder starke Beschwerden ärztlich ab.",
    "frD": "Les moteurs classent les scénarios dramatiques avant les explications bénignes. Note : outil d’auto-réflexion uniquement ; consultez un médecin pour tout symptôme nouveau ou intense.",
    "zhS": "“再多开十个搜索页也不会给我医学确定性，只会飙升肾上腺素。如果某个症状持续存在，我会在白天预约专业医生，而不是深夜问搜索框。”",
    "jaS": "「検索タブを10個増やしても医学的確信は得られず、不安だけが増えます。本当に気になる症状なら深夜に検索せず、日中に専門医へ相談します。」",
    "deS": "„Zehn weitere Tabs geben mir keine medizinische Gewissheit – sie treiben nur Adrenalin hoch. Bei anhaltenden Beschwerden frage ich ruhig eine Ärztin statt die Suchmaschine.“",
    "frS": "« Ouvrir dix onglets de plus n’apporte aucune certitude médicale, seulement plus d’adrénaline. Si un symptôme persiste, je consulterai calmement un professionnel de santé. »",
    "zhL": [
      "现在就关闭所有症状搜索标签页，并约定至少 24 小时内不再搜索。",
      "把担心在纸上只写 1 遍：若 3 天后仍在意（或属急症），改约线下门诊而非继续搜。",
      "先用下方呼吸节拍器做 60 秒慢呼气——焦虑肾上腺素本身也会造成胸闷和头晕。"
    ],
    "jaL": [
      "開いている症状検索タブをすべて閉じ、最低24時間は検索を控えてみましょう。",
      "気になる点だけ紙に1度書き、3日後も続く場合や急を要する場合は検索ではなく受診を予約。",
      "下の呼吸ペーサーで60秒ゆっくり吐く。不安のアドレナリン自体も胸の重さやめまいを起こします。"
    ],
    "deL": [
      "Alle Symptom-Tabs sofort schließen und mindestens 24 Stunden Suchpause einlegen.",
      "Sorge einmal auf Papier notieren: Wenn sie in 3 Tagen noch relevant ist, Arzttermin vereinbaren.",
      "Unten 60 Sekunden ruhig ausatmen – Stress-Adrenalin selbst löst oft harmloses Engegefühl aus."
    ],
    "frL": [
      "Fermez tous les onglets de recherche maintenant et reportez toute recherche de 24 heures.",
      "Notez l’inquiétude une fois sur papier : si elle persiste à 3 jours, prenez un vrai avis médical.",
      "Suivez 60 secondes d’expiration lente ci-dessous : l’adrénaline de stress mime souvent les tensions."
    ]
  },
  "mid": {
    "enT": "Moderate Reassurance Pull — Set a Clean \"No Late-Night Search\" Boundary",
    "koT": "중간 재확인 충동 — \"심야 증상 검색 금지\" 규칙을 정해보세요",
    "enD": "You can spot when checking stops being helpful. Keeping health questions for daytime clinical guidance prevents midnight spirals.",
    "koD": "반복 확인이 도움이 안 되는 시점을 알고 계십니다. 건강 질문은 밤 검색이 아니라 낮 시간 전문 상담으로만 제한해 보세요.",
    "enS": "\"A passing body sensation is normal human noise, not an automatic emergency.\"",
    "koS": "\"스쳐 가는 사소한 신체 감각은 살아있는 몸의 자연스러운 신호이지 자동 응급 상황이 아니야.\"",
    "enL": [
      "Create a firm \"no symptom searching after 8 PM\" rule.",
      "Wait 15 minutes before checking a sensation a second time; notice if it fades when distracted.",
      "Shift focus outward to a pleasant conversation, walk, or book."
    ],
    "koL": [
      "\"오후 8시 이후 증상 검색 금지\" 원칙을 세워보세요.",
      "신체 감각을 다시 확인하기 전 15분만 기다리며 다른 일에 집중해 보세요.",
      "시선을 몸 안쪽에서 바깥의 기분 좋은 활동·대화·산책으로 옮기세요."
    ],
    "zhT": "中度求证冲动 — 设定清晰的“夜间不搜症状”边界",
    "jaT": "中程度の再確認サイン — 「夜の症状検索オフ」ルールを決めましょう",
    "deT": "Mittlerer Rückversicherungs-Sog — Klare „Keine Nachtsuche“-Grenze setzen",
    "frT": "Attrait modéré de réassurance — Fixer une règle « pas de recherche le soir »",
    "zhD": "你能察觉何时重复检查已无益处。把健康疑问留到白天专业咨询，就能有效阻断午夜焦虑螺旋。",
    "jaD": "確認が逆効果になる境目に気づけています。健康の疑問は日中の専門相談のみに限定すると深夜の不安を防げます。",
    "deD": "Sie merken bereits, wann Prüfen nicht mehr hilft. Gesundheitsfragen auf den Tag zu legen verhindert nächtliche Spiralen.",
    "frD": "Vous repérez quand la vérification n’aide plus. Réserver les questions de santé à la journée évite les spirales nocturnes.",
    "zhS": "“一过性的身体细微感觉只是正常生理杂音，不是自动警报。”",
    "jaS": "「一時的な体の違和感の多くは生きている身体の自然なノイズであり、自動的な緊急事態ではない。」",
    "deS": "„Ein vorübergehendes Körpergefühl ist normales Grundrauschen, kein automatischer Notfall.“",
    "frS": "« Une sensation corporelle passagère est un bruit physiologique normal, pas une urgence automatique. »",
    "zhL": [
      "建立明确规则：晚上 8 点后不再搜索任何身体症状。",
      "想二次确认某处感觉前先等 15 分钟，观察分散注意力后是否自然减弱。",
      "把注意力转向轻松对话、散步或阅读。"
    ],
    "jaL": [
      "「夜20時以降は症状を検索しない」という明確なルールを決める。",
      "もう一度確認したくなったら15分待ち、他のことをして薄れるか観察する。",
      "会話・散歩・読書など意識を外へ向ける行動に切り替える。"
    ],
    "deL": [
      "Klare Regel setzen: Nach 20 Uhr keine Symptome mehr googeln.",
      "15 Minuten warten, bevor eine Empfindung erneut geprüft wird – oft verblasst sie bei Ablenkung.",
      "Aufmerksamkeit nach außen lenken: Gespräch, Spaziergang oder Buch."
    ],
    "frL": [
      "Instaurez une règle claire : aucune recherche de symptômes après 20 h.",
      "Attendez 15 minutes avant de revérifier une sensation ; observez si elle diminue ailleurs.",
      "Tournez l’attention vers l’extérieur : marche, discussion ou lecture apaisante."
    ]
  },
  "high": {
    "enT": "Grounded Health Perspective — Balanced Care Without Spiraling",
    "koT": "균형 잡힌 건강 관점 — 불필요한 검색 없이 차분하게 관리 중입니다",
    "enD": "You are balancing sensible self-care and medical follow-up without letting search loops steal your peace.",
    "koD": "필요한 건강 관리와 마음의 평온을 균형 있게 잘 지키고 계십니다.",
    "enS": "\"I care for my body calmly through routine checkups, rest, and steady habits.\"",
    "koS": "\"나는 불안에 휘둘리기보다 정기 검진과 꾸준한 휴식으로 내 몸을 차분하게 돌본다.\"",
    "enL": [
      "Stick to trusted routine checkups instead of ad-hoc online searching.",
      "Keep daily stress-reduction and sleep habits strong.",
      "Remember that bodies naturally produce harmless quirks every day."
    ],
    "koL": [
      "즉흥적인 인터넷 검색 대신 정기적인 건강 검진 리듬을 유지하세요.",
      "충분한 수면과 일상 스트레스 관리 습관을 이어가세요.",
      "사람의 몸은 매일 무해한 작은 신호들을 자연스럽게 낸다는 점을 기억하세요."
    ],
    "zhT": "理性平衡的健康视角 — 稳健照护而不陷入搜索内耗",
    "jaT": "安定した健康観 — 検索に振り回されず落ち着いてケアできています",
    "deT": "Geerdete Gesundheitsperspektive — Ausgewogene Fürsorge ohne Suchspirale",
    "frT": "Regard posé sur la santé — Soin équilibré sans spirale de recherche",
    "zhD": "你正在把理性健康管理与日常内心平静很好地结合在一起，不被网络搜索循环消耗精力。",
    "jaD": "必要な受診と心の平穏のバランスを保ち、検索ループに時間を奪われずに過ごせています。",
    "deD": "Sie verbinden sinnvolle Gesundheitsvorsorge mit innerer Ruhe, ohne in Suchschleifen abzurutschen.",
    "frD": "Vous équilibrez suivi médical raisonnable et sérénité sans laisser les recherches dicter votre journée.",
    "zhS": "“我通过规律体检、充足休息与稳定习惯，从容照护自己的身体。”",
    "jaS": "「私は不安に振り回されず、定期的なケアと休息、安定した習慣で体を大切にする。」",
    "deS": "„Ich sorge ruhig für meinen Körper – durch Routine-Checks, Erholung und verlässliche Gewohnheiten.“",
    "frS": "« Je prends soin de mon corps calmement par des bilans réguliers, du repos et des habitudes stables. »",
    "zhL": [
      "坚持信赖的常规体检节奏，而非临时起意的网络搜索。",
      "继续保持稳定的睡眠与日常减压习惯。",
      "记住人体每天都会自然产生各种无害的小信号。"
    ],
    "jaL": [
      "思いつきのネット検索ではなく、定期健診や信頼できる相談先を基準にする。",
      "日々の睡眠とストレスケアのリズムを継続する。",
      "身体は毎日さまざまな無害な揺らぎを自然に起こすことを心に留める。"
    ],
    "deL": [
      "Bei verlässlichen Routine-Checks bleiben statt spontaner Online-Suche.",
      "Täglichen Schlaf- und Stressausgleich weiter pflegen.",
      "Sich erinnern: Körper erzeugen täglich harmlose kleine Signale."
    ],
    "frL": [
      "Appuyez-vous sur des bilans réguliers plutôt que sur des recherches impulsives.",
      "Maintenez vos habitudes de sommeil et de gestion du stress.",
      "Gardez en tête que le corps produit chaque jour de petits signaux sans gravité."
    ]
  }
};
  var STORAGE_KEY = "dopabrain_health_worry_v1";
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
      window.gtag('event', "health_worry_breaker_complete", {
        tool_slug: "health-anxiety-reassurance-breaker",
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
      var shareUrl = "https://dopabrain.com/portal/tools/health-anxiety-reassurance-breaker.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
      }
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute();
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "health-anxiety-reassurance-breaker",
        filename: 'dopabrain-health-anxiety-reassurance-breaker-card.png',
        badge: "SYMPTOM-SEARCH LOOP • CALM UNCERTAINTY",
        headline: pickTier(res.tier, 'T'),
        subtitle: t('meterLabel') + ': ' + res.pct + '%',
        metrics: [
          { label: 'Index', value: res.pct + '%' },
          { label: 'Mode', value: res.band.toUpperCase() }
        ],
        quote: pickTier(res.tier, 'S'),
        accent: "#10b981",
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
