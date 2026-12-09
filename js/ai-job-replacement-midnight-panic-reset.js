/* AI Job-Replacement Midnight Panic Grounding Reset — 100% Browser-Local, 6-Lang Native Interactive + 12-Lang Chrome, XSS-safe (textContent only) */
(function () {
  'use strict';
  var STORAGE_KEY = "dopabrain_ai_panic_v1";
  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var AXES = [
    {
      "id": "demo_catastrophe",
      "en": "Viral-Demo Catastrophizing — Assuming one cherry-picked 30s AI clip eliminates whole careers next month",
      "ko": "30초 데모 파국화 — 잘 편집된 30초 AI 시연 하나로 내 직무가 다음 달 사라질 거라 상상함",
      "zh": "30 秒演示灾难化 — 看到精剪的 30 秒 AI 演示就觉得全行业下个月立刻消失",
      "ja": "30秒デモの破滅視 — 編集された30秒AIデモを見て来月仕事が消えると思い込む",
      "es": "Catastrofismo por demos virales — Asumir que un clip de 30 s elimina profesiones enteras el próximo mes",
      "pt": "Catastrofismo por demo viral — Assumir que um clipe editado de 30s acaba com carreiras mês que vem",
      "de": "Viral-Demo-Katastrophe — Aus einem 30s-Clip sofort das Ende ganzer Berufe ableiten",
      "fr": "Catastrophisme de démo — Croire qu’un clip monté de 30s supprime tout un métier le mois prochain"
    },
    {
      "id": "tool_fomo_burnout",
      "en": "Tool-Churn Exhaustion — Feeling frantic because 15 new AI tools launched this week alone",
      "ko": "신규 툴 FOMO 피로 — 매주 쏟아지는 AI 신기능 15개를 다 못 따라가서 뒤처진 기분",
      "zh": "新工具追赶疲惫 — 每周冒出十几个新 AI 工具，生怕漏学一个就被淘汰",
      "ja": "新ツール追従疲れ — 毎週出る多数のAIツールを追い切れず取り残された気分になる",
      "es": "Agotamiento por avalancha de herramientas — Angustiarte porque salieron 15 herramientas nuevas esta semana",
      "pt": "Exaustão por excesso de ferramentas — Ficar frenético porque saíram 15 ferramentas de IA só nesta semana",
      "de": "Tool-Flut-Erschöpfung — Panik, weil diese Woche schon wieder 15 neue KI-Tools erschienen",
      "fr": "Épuisement des nouveaux outils — Paniquer face aux 15 nouveaux outils IA de la semaine"
    },
    {
      "id": "human_value_blindness",
      "en": "Forgetting Human Leverage — Overlooking judgment, accountability, trust, and messy context-solving",
      "ko": "인간 강점 망각 — 책임·신뢰·현장 맥락 조율 같은 진짜 인간 역량을 과소평가함",
      "zh": "忽略人类稀缺价值 — 忘了责任担当、复杂沟通、信任关系与真实场景判断有多难替代",
      "ja": "人間の強み見落とし — 責任・信頼・複雑な文脈調整という人間ならではの価値を忘れる",
      "es": "Olvidar el peso humano — Subestimar criterio, responsabilidad, confianza y resolución de contexto real",
      "pt": "Esquecer a vantagem humana — Ignorar julgamento, responsabilidade, confiança e contexto real complexo",
      "de": "Blinder Fleck für Menschenstärke — Urteilskraft, Verantwortung und Vertrauen unterschätzen",
      "fr": "Oubli de la valeur humaine — Sous-estimer jugement, responsabilité, confiance et contexte réel"
    },
    {
      "id": "midnight_rumination",
      "en": "Late-Night Career Doom — Spiraling about 2028 at 1 AM instead of sleeping and adapting calmly",
      "ko": "새벽 1시 미래 반추 — 숙면 대신 새벽 1시에 2028년 실직 시나리오만 무한 시뮬레이션함",
      "zh": "凌晨焦虑反刍 — 凌晨 1 点不睡觉，脑内反复预演 2028 年失业最坏剧本",
      "ja": "深夜のキャリア反芻 — 眠らずに午前1時に数年後の最悪シナリオを想像し続ける",
      "es": "Pesimismo laboral nocturno — Dar vueltas a 2028 a la 1 AM en vez de dormir y adaptarte con calma",
      "pt": "Ruminação de carreira à noite — Ficar em pânico com 2028 à 1h da manhã em vez de dormir e se adaptar com calma",
      "de": "Mitternachts-Grübeln — Um 1 Uhr nachts über 2028 grübeln statt ruhig zu schlafen",
      "fr": "Rumination nocturne — Simuler les pires scénarios de 2028 à 1h au lieu de dormir"
    },
    {
      "id": "paralysis_over_play",
      "en": "Fear Paralysis — So anxious about AI that you avoid calmly testing even 1 helpful workflow",
      "ko": "공포 마비 — AI가 두려워 오히려 내 업무를 돕는 실용 도구 1개조차 편하게 써 보지 못함",
      "zh": "恐惧拖延麻痹 — 因为太焦虑反而排斥轻松上手哪怕 1 个真正省力的实用流程",
      "ja": "恐怖によるフリーズ — 不安が強すぎて役立つワークフロー1つ試す気力さえ失っている",
      "es": "Parálisis por miedo — Estar tan tenso con la IA que evitas probar con calma 1 flujo útil",
      "pt": "Paralisia pelo medo — Ficar tão ansioso com IA que evita testar com calma 1 fluxo prático",
      "de": "Angst-Starre — So viel Sorge vor KI, dass selbst ein simples Praxis-Experiment blockiert",
      "fr": "Paralysie par la peur — Trop anxieux pour tester sereinement ne serait-ce qu’un seul usage utile"
    }
  ];
  var TIERS = {
    "low": {
      "enT": "High AI-Hype Panic — Close Tech Feeds Tonight & Focus on 1 Durable Human Edge",
      "enD": "Viral social threads sell clicks with extreme claims (\"X is dead!\"). Real workplace change happens gradually through workflows where humans own taste, trust, accountability, and messy real-world tradeoffs.",
      "enS": "\"Viral 30-second demos do not erase human judgment, trust, or adaptability. Tonight I sleep; tomorrow I learn one practical step calmly.\"",
      "enL": [
        "Close AI-hype X/LinkedIn/YouTube threads tonight and get 7+ hours of sleep.",
        "Ignore 95% of daily tool launches; pick ONLY 1 real repetitive task to experiment with next week.",
        "Write down 2 human strengths you bring (relationships, domain nuance, ownership)."
      ],
      "koT": "강한 AI 하이프 공포 — 오늘 밤 테크 피드를 닫고 흔들리지 않는 인간 역량 1개에 집중하세요",
      "koD": "바이럴 스레드는 \"OO 직군 완전 소멸!\" 같은 극단적 문구로 조회수를 팝니다. 실제 현장의 변화는 점진적이며, 취향·신뢰·책임·복잡한 이해관계 조율을 쥔 사람이 도구를 지휘합니다.",
      "koS": "\"30초 바이럴 데모가 인간의 판단력·신뢰·적응력을 지우지 못한다. 오늘 밤은 자고, 내일 낮에 실용적인 한 걸음만 차분히 익힌다.\"",
      "koL": [
        "오늘 밤 AI 종말·공포를 파는 SNS·유튜브 피드를 닫고 7시간 숙면을 챙기세요.",
        "쏟아지는 신기능 95%는 무시하고, 다음 주 내 반복 업무 딱 1개에만 가볍게 적용해 보세요.",
        "내가 가진 인간 고유의 강점 2가지(신뢰 관계·현장 맥락·책임감)를 적어 보세요."
      ],
      "zhT": "强 AI 炒作恐慌 — 今晚关掉科技焦虑流，聚焦 1 项稀缺人类优势",
      "zhD": "爆款帖靠“某行业彻底完蛋”赚流量。真实职场演变是渐进的，握有品味、信任、责任与复杂权衡能力的人永远是驾驭工具的主角。",
      "zhS": "“30 秒爆款演示抹不掉人类的判断、信任与适应力。今晚安稳睡觉，明天白天从容学一个实用步骤。”",
      "zhL": [
        "今晚关闭贩卖 AI 失业焦虑的社交动态，保证 7 小时好觉。",
        "忽略 95% 的日常新工具噪音，下周只挑 1 个真实重复任务轻松试用。",
        "写下你的 2 项人类核心壁垒（信任关系、行业直觉、拍板担当）。"
      ],
      "jaT": "強いAI煽りパニック — 今夜はテックSNSを閉じ揺るがない人間の強み1つへ集中",
      "jaD": "SNSのバズ投稿は極端な言葉で閲覧を稼ぎます。実際の現場変化は段階的であり、信頼・責任・文脈判断を持つ人がツールを使いこなします。",
      "jaS": "「30秒のバズデモは人間の判断力も信頼も消さない。今夜は眠り、明日実用的な一歩を落ち着いて学ぼう。」",
      "jaL": [
        "今夜はAI恐怖を煽るSNSを閉じ7時間以上眠る。",
        "日々の新ツール95%は無視し、来週自分の反復作業1つだけ軽く試す。",
        "自分の人間ならではの強み2つ（信頼関係・現場勘・責任感）を書き出す。"
      ],
      "esT": "Pánico alto por ruido de IA — Cierra redes tech hoy y enfócate en 1 ventaja humana",
      "esD": "Los hilos virales venden clics con titulares extremos (\"¡X murió!\"). El cambio real ocurre gradualmente en flujos donde las personas aportan criterio, confianza, responsabilidad y matices.",
      "esS": "\"Las demos virales de 30 segundos no borran el criterio humano, la confianza ni la adaptabilidad. Hoy duermo; mañana pruebo un paso práctico con calma.\"",
      "esL": [
        "Cierra esta noche hilos alarmistas en X/LinkedIn/YouTube y duerme más de 7 horas.",
        "Ignora el 95% de los lanzamientos diarios; elige SOLO 1 tarea repetitiva real para experimentar la próxima semana.",
        "Anota 2 fortalezas humanas que aportas (vínculos, matiz de dominio, responsabilidad)."
      ],
      "ptT": "Pânico alto com hype de IA — Feche feeds de tecnologia hoje e foque em 1 força humana",
      "ptD": "Threads virais vendem cliques com afirmações extremas (\"X acabou!\"). Mudanças reais no trabalho acontecem gradualmente onde humanos detêm critério, confiança e responsabilidade.",
      "ptS": "\"Demos virais de 30 segundos não apagam julgamento humano, confiança ou adaptação. Hoje eu durmo; amanhã aprendo um passo prático com calma.\"",
      "ptL": [
        "Feche threads sensacionalistas de IA no X/LinkedIn/YouTube hoje e durma 7+ horas.",
        "Ignore 95% dos lançamentos diários; escolha APENAS 1 tarefa repetitiva real para testar semana que vem.",
        "Anote 2 forças humanas suas (relacionamentos, leitura de contexto, responsabilidade)."
      ],
      "deT": "Starke KI-Hype-Panik — Tech-Feeds heute schließen & auf 1 echte Stärke fokussieren",
      "deD": "Virale Threads leben von Extremen („Job X ist tot!“). Echter Wandel verläuft schrittweise – Menschen mit Urteilskraft, Vertrauen und Verantwortung führen die Tools.",
      "deS": "„Virale 30-Sekunden-Demos löschen weder Urteilskraft noch Vertrauen. Heute schlafe ich; morgen lerne ich ruhig einen praktischen Schritt.“",
      "deL": [
        "KI-Panik-Feeds heute Abend schließen und 7+ Stunden schlafen.",
        "95 % der täglichen Tool-Launches ignorieren; nächste Woche nur 1 echte Routine testen.",
        "2 menschliche Stärken notieren (Vertrauen, Fachkontext, Verantwortung)."
      ],
      "frT": "Forte panique hype IA — Coupez les fils tech ce soir et misez sur 1 atout humain durable",
      "frD": "Les fils viraux vendent du clic avec des annonces extrêmes. Sur le terrain, les humains garants du jugement, de la confiance et de la responsabilité pilotent les outils.",
      "frS": "« Une démo virale de 30s n’efface ni le jugement ni la confiance humaine. Ce soir je dors ; demain j’apprends un pas concret calmement. »",
      "frL": [
        "Fermez les fils anxiogènes IA ce soir et dormez 7h+.",
        "Ignorez 95 % des lancements quotidiens ; testez juste 1 tâche répétitive la semaine prochaine.",
        "Notez 2 forces humaines durables que vous apportez (confiance, nuance, responsabilité)."
      ]
    },
    "mid": {
      "enT": "Manageable Career Tension — Shift From Passive Scrolling to 20-Min Weekly Practice",
      "enD": "Twenty calm minutes of hands-on curiosity cures ten hours of passive anxiety.",
      "enS": "\"Curiosity shrinks fear; steady practice builds confidence.\"",
      "enL": [
        "Mute hype influencers who profit from panic.",
        "Spend 20 calm minutes on Friday testing one practical shortcut.",
        "Invest equally in human communication and rest."
      ],
      "koT": "관리 가능한 커리어 긴장 — 수동 뉴스 소비를 주 20분 실전 실험으로 바꾸세요",
      "koD": "직접 20분 가볍게 써 보는 경험이 10시간의 막연한 뉴스 불안을 단번에 없애 줍니다.",
      "koS": "\"호기심은 두려움을 줄이고, 가벼운 실전이 자신감을 키운다.\"",
      "koL": [
        "공포를 조장하는 하이프 계정을 정리하세요.",
        "금요일 20분만 투자해 실무에 도움 되는 작은 팁 1개를 시험해 보세요.",
        "기술 학습만큼 인간관계와 휴식에도 균형 있게 투자하세요."
      ],
      "zhT": "可控职业紧迫感 — 把焦虑刷新闻换成每周 20 分钟实操",
      "zhD": "亲手轻松体验 20 分钟，胜过焦虑刷 10 小时科技头条。",
      "zhS": "“好奇心消解恐惧，温和实操建立底气。”",
      "zhL": [
        "取关靠制造危机感盈利的博主。",
        "周五花 20 分钟轻松测试 1 个真实提效技巧。",
        "把同样精力投入人际信任与深度休息。"
      ],
      "jaT": "扱いやすいキャリア緊張 — ニュース閲覧を週20分の実践へ切り替える",
      "jaD": "20分の気軽な実験が、10時間の受け身なニュース不安を消してくれます。",
      "jaS": "「好奇心が恐れを小さくし、小さな実践が自信をつくる。」",
      "jaL": [
        "恐怖で稼ぐインフルエンサーをミュートする。",
        "金曜に20分だけ実務に役立つ小さな時短を試す。",
        "技術だけでなく人との信頼や休養にも同じだけ投資する。"
      ],
      "esT": "Tensión laboral manejable — Pasa del scroll pasivo a 20 min semanales de práctica",
      "esD": "Veinte minutos serenos de curiosidad práctica curan diez horas de ansiedad pasiva.",
      "esS": "\"La curiosidad encoge el miedo; la práctica constante construye confianza.\"",
      "esL": [
        "Silencia influencers alarmistas que lucran con el pánico.",
        "Dedica 20 minutos tranquilos el viernes a probar un atajo útil real.",
        "Invierte por igual en comunicación humana y descanso."
      ],
      "ptT": "Tensão profissional gerenciável — Troque scroll passivo por 20 min semanais de prática",
      "ptD": "Vinte minutos calmos de curiosidade prática curam dez horas de ansiedade passiva.",
      "ptS": "\"Curiosidade encolhe o medo; prática constante constrói segurança.\"",
      "ptL": [
        "Silencie influenciadores sensacionalistas que lucram com o medo.",
        "Separe 20 minutos calmos na sexta para testar um atalho útil real.",
        "Invista na mesma medida em comunicação humana e descanso."
      ],
      "deT": "Steuerbare Spannung — Von News-Scrollen auf 20 Min. Praxis pro Woche",
      "deD": "20 entspannte Minuten Ausprobieren heilen 10 Stunden passives Grübeln.",
      "deS": "„Neugier schrumpft Angst; ruhige Praxis baut Sicherheit.“",
      "deL": [
        "Panik-Influencer stummschalten.",
        "Freitags 20 ruhige Minuten eine echte Arbeitserleichterung testen.",
        "Genauso in menschliche Beziehungen und Erholung investieren."
      ],
      "frT": "Tension gérable — Remplacez le scroll passif par 20 min de pratique/semaine",
      "frD": "Vingt minutes de curiosité pratique guérissent dix heures d’anxiété passive.",
      "frS": "« La curiosité réduit la peur ; la pratique douce bâtit la confiance. »",
      "frL": [
        "Coupez les influenceurs qui vendent la panique.",
        "Testez 20 minutes vendredi un petit gain pratique concret.",
        "Investissez autant dans vos liens humains et votre repos."
      ]
    },
    "high": {
      "enT": "Calm Adaptive Confidence — Steady Human Craft + Selective Tools",
      "enD": "You treat new tech as a calm lever rather than an existential threat.",
      "enS": "\"Tools evolve every decade; calm judgment and human trust stay timeless.\"",
      "enL": [
        "Keep filtering out 95% of daily tech noise.",
        "Mentor or collaborate warmly with peers.",
        "Protect sustainable energy all year."
      ],
      "koT": "차분한 적응 자신감 — 탄탄한 본업 역량 + 선택적 도구 활용",
      "koD": "신기술을 생존 위협이 아니라 나를 돕는 차분한 지렛대로 건강하게 다루고 있습니다.",
      "koS": "\"도구는 매 10년마다 바뀌지만, 차분한 판단력과 인간의 신뢰는 변하지 않는다.\"",
      "koL": [
        "일일 테크 소음 95% 필터링을 계속 유지하세요.",
        "동료들과 따뜻하게 협업하며 인간적 신뢰를 쌓으세요.",
        "연중 지속 가능한 에너지 페이스를 지켜 나가세요."
      ],
      "zhT": "沉稳适应力在线 — 人类核心本领 + 理性选工具",
      "zhD": "你把新技术视作从容杠杆而非生存威胁。",
      "zhS": "“工具每隔几年迭代，而清醒判断与人与人的信任历久弥新。”",
      "zhL": [
        "继续屏蔽 95% 的日常科技噪音。",
        "与同行温暖协作，积累长久口碑。",
        "全年保持可持续的精力节奏。"
      ],
      "jaT": "落ち着いた適応自信 — 人間の本質力と選択的ツール活用",
      "jaD": "新技術を脅威ではなく自分を助ける落ち着いた道具として扱えています。",
      "jaS": "「ツールは時代で変わるが、冷静な判断力と信頼は普遍の価値を持つ。」",
      "jaL": [
        "日々のテックノイズ95%を遮断し続ける。",
        "仲間との温かい協働と信頼を深める。",
        "年間を通じて持続可能なペースを守る。"
      ],
      "esT": "Confianza adaptativa serena — Oficio humano sólido + herramientas selectivas",
      "esD": "Tratas las nuevas tecnologías como una palanca tranquila y no como una amenaza existencial.",
      "esS": "\"Las herramientas cambian cada década; el buen juicio y la confianza humana permanecen.\"",
      "esL": [
        "Sigue filtrando el 95% del ruido tecnológico diario.",
        "Colabora o acompaña con calidez a tus colegas.",
        "Protege una energía sostenible todo el año."
      ],
      "ptT": "Confiança adaptativa calma — Ofício humano firme + ferramentas seletivas",
      "ptD": "Você trata novas tecnologias como alavanca tranquila em vez de ameaça existencial.",
      "ptS": "\"Ferramentas mudam toda década; bom senso e confiança humana permanecem atemporais.\"",
      "ptL": [
        "Continue filtrando 95% do barulho diário sobre novidades.",
        "Troque aprendizados e apoie colegas com calma.",
        "Proteja sua energia sustentável ao longo do ano."
      ],
      "deT": "Ruhige Anpassungsstärke — Solides Handwerk + gezielte Tools",
      "deD": "Du nutzt neue Technik als ruhigen Hebel statt als Bedrohung.",
      "deS": "„Tools wechseln alle paar Jahre – klares Urteil und Vertrauen bleiben zeitlos.“",
      "deL": [
        "Weiter 95 % des täglichen Tech-Lärms ausblenden.",
        "Warm mit Kollegen kooperieren und Wissen teilen.",
        "Nachhaltige Energie das ganze Jahr schützen."
      ],
      "frT": "Confiance adaptative sereine — Savoir-faire humain + outils choisis",
      "frD": "Vous voyez la technologie comme un levier calme, jamais comme une menace.",
      "frS": "« Les outils changent ; le jugement juste et la confiance humaine restent intemporels. »",
      "frL": [
        "Continuez à filtrer 95 % du bruit tech quotidien.",
        "Collaborez chaleureusement avec vos pairs.",
        "Protégez votre énergie durablement toute l’année."
      ]
    }
  };
  var UI = {
  "en": {
    "title": "AI Job-Replacement Midnight Panic Grounding Reset | DopaBrain",
    "metaDesc": "Staring at viral AI demo threads at 1 AM worrying your skills are obsolete overnight? Separate sensational tech hype from durable human leverage and calm action locally.",
    "kicker": "CAREER & UNCERTAINTY PSYCHOLOGY • AI JOB-PANIC GROUNDING RESET",
    "heroTitle": "AI Job-Replacement Midnight Panic Grounding Reset",
    "heroLead": "Staring at viral AI demo threads at 1 AM worrying your skills are obsolete overnight? Separate sensational tech hype from durable human leverage and calm action locally.",
    "chip1": "5 Impulse Signals",
    "chip2": "90s–15m Cool-Off Lock",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • CHECK AI HYPE ANXIETY SIGNALS (1 = GROUNDED, 5 = PANICKED)",
    "step1Title": "How strongly are viral AI demos making you feel obsolete or frantic tonight?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: My 1-line calm boundary note (100% local, never uploaded):",
    "ctaBtn": "Ground AI Anxiety & Build Calm Plan",
    "resultBadge": "STEP 2 • YOUR BEHAVIORAL COOL-OFF PROTOCOL",
    "noteTitle": "My Calm Boundary Note",
    "meterLabel": "Rational Composure Index",
    "scriptTitle": "1-Sentence Grounding Script",
    "stepsTitle": "3 Immediate Calm Moves",
    "stickyTitle": "Feeling midnight dread about AI replacing your career?",
    "stickySub": "Free Future Self Archetype Test",
    "stickyBtn": "Future Self →",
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
    "discText": "This interactive workspace is an educational behavioral-psychology self-reflection tool, not financial advice, clinical diagnosis, or medical treatment.",
    "privacy": "Privacy Policy",
    "terms": "Terms",
    "copied": "Plan script copied!",
    "shared": "Tool link copied!",
    "savedCard": "1080×1920 PNG Summary Card saved!"
  },
  "ko": {
    "title": "AI 대체·실직 공포 새벽 불안 진정기 | DopaBrain",
    "metaDesc": "밤마다 쏟아지는 AI 데모와 공포 기사를 현실적 인간 역량 관점으로 재정렬하고 차분한 1주일 적응 루틴을 만듭니다.",
    "kicker": "커리어·불확실성 심리 · AI 대체·실직 공포 새벽 불안 5분 진정기",
    "heroTitle": "AI 대체·실직 공포 새벽 불안 진정기",
    "heroLead": "밤마다 쏟아지는 AI 데모와 공포 기사를 현실적 인간 역량 관점으로 재정렬하고 차분한 1주일 적응 루틴을 만듭니다.",
    "chip1": "5가지 충동 신호",
    "chip2": "90초~15분 쿨다운 락",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • AI 대체 불안·하이프 과부하 점검 (1 = 차분, 5 = 공포)",
    "step1Title": "바이럴 AI 데모 영상과 뉴스가 오늘 밤 내 커리어가 끝날 것 같은 공포를 얼마나 키우고 있나요?",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
    "inputLabel": "선택: 나만의 냉각 원칙 메모 1줄 (100% 로컬 비공개):",
    "ctaBtn": "AI 불안 진정 & 현실 대응 플랜 받기",
    "resultBadge": "2단계 • 행동심리 기반 쿨오프 프로토콜",
    "noteTitle": "나의 냉각 원칙 메모",
    "meterLabel": "이성적 평정심 지수",
    "scriptTitle": "충동을 끊는 1문장 스크립트",
    "stepsTitle": "지금 바로 실행할 3가지 행동",
    "stickyTitle": "새벽마다 ‘AI가 내 일자리를 대체하면 어쩌지’ 불안한가요?",
    "stickySub": "무료 미래의 나 원형 테스트",
    "stickyBtn": "미래의 나 →",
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
    "discText": "본 인터랙티브 도구는 교육용 행동심리 자기성찰 도구이며 투자 자문, 임상 진단 또는 의학적 치료가 아닙니다.",
    "privacy": "개인정보처리방침",
    "terms": "이용약관",
    "copied": "맞춤 문장을 복사했습니다!",
    "shared": "도구 링크를 복사했습니다!",
    "savedCard": "1080×1920 요약 카드를 저장했습니다!"
  },
  "zh": {
    "title": "AI 替代失业深夜恐慌平复器 | DopaBrain",
    "metaDesc": "凌晨刷 AI 演示帖担心技能一夜作废？剥离流量渲染焦虑，聚焦真正稀缺的人类判断与行动。",
    "heroTitle": "AI 替代失业深夜恐慌平复器",
    "heroLead": "凌晨刷 AI 演示帖担心技能一夜作废？剥离流量渲染焦虑，聚焦真正稀缺的人类判断与行动。",
    "step1Title": "AI 替代失业深夜恐慌平复器",
    "skip": "跳到工具",
    "back": "← 心理健康实验室",
    "langLabel": "语言：",
    "chip1": "5 项冲动信号",
    "chip2": "冷静缓冲锁",
    "chip3": "100% 本地私密",
    "step1Badge": "第 1 步 • 评估当下冲动强度（1 = 平静，5 = 强烈）",
    "step1Sub": "所有评分与笔记仅保存在本地浏览器，绝不上传至任何服务器。",
    "inputLabel": "选填：我给自己的 1 句冷静底线（100% 本地私密）：",
    "ctaBtn": "生成我的冷静行动方案",
    "resetBtn": "重置",
    "resultBadge": "第 2 步 • 你的行为心理冷静方案",
    "noteTitle": "我的个人冷静备忘",
    "meterLabel": "理性稳定指数",
    "scriptTitle": "立即稳住情绪的 1 句自救台词",
    "stepsTitle": "现在就能执行的 3 个稳妥步骤",
    "storyBtn": "保存 1080×1920 摘要卡 (PNG)",
    "copyBtn": "复制台词",
    "shareBtn": "分享工具",
    "faqTitle": "常见问题",
    "refTitle": "心理学框架与参考文献",
    "discTitle": "教育与自我反思说明：",
    "discText": "本交互式工具仅供行为心理科普与自我觉察参考，不构成投资建议、临床诊断或医疗治疗。",
    "privacy": "隐私政策",
    "terms": "服务条款",
    "copied": "台词已复制！",
    "shared": "工具链接已复制！",
    "savedCard": "1080×1920 PNG 摘要卡已保存！"
  },
  "ja": {
    "title": "AI代替・失業パニック深夜リセット | DopaBrain",
    "metaDesc": "深夜のAIデモ動画でキャリア不安が膨らむ心を落ち着かせ、人間に残る強みと1週間の実行計画へ整えます。",
    "heroTitle": "AI代替・失業パニック深夜リセット",
    "heroLead": "深夜のAIデモ動画でキャリア不安が膨らむ心を落ち着かせ、人間に残る強みと1週間の実行計画へ整えます。",
    "step1Title": "AI代替・失業パニック深夜リセット",
    "skip": "ツールへ移動",
    "back": "← メンタルウェルネスラボ",
    "langLabel": "言語:",
    "chip1": "5つの衝動サイン",
    "chip2": "クールダウン設計",
    "chip3": "100%ローカル完結",
    "step1Badge": "STEP 1 • 今の衝動レベルを確認（1 = 穏やか、5 = 強い）",
    "step1Sub": "すべての回答とメモはお使いのブラウザ内のみに保存され、外部送信されません。",
    "inputLabel": "任意：自分用の冷静メモ1行（100%ローカル保存）：",
    "ctaBtn": "冷静リセットプランを作成",
    "resetBtn": "リセット",
    "resultBadge": "STEP 2 • 行動心理に基づく冷静プロトコル",
    "noteTitle": "自分のクールダウンメモ",
    "meterLabel": "理性バランス指数",
    "scriptTitle": "衝動を止める一言スクリプト",
    "stepsTitle": "今すぐ実行できる3つのステップ",
    "storyBtn": "1080×1920 要約カードを保存 (PNG)",
    "copyBtn": "スクリプトをコピー",
    "shareBtn": "ツールを共有",
    "faqTitle": "よくある質問",
    "refTitle": "心理学フレームワーク・参考文献",
    "discTitle": "教育・自己省察に関するご案内:",
    "discText": "本ツールは行動心理学に基づく教育用セルフチェックであり、投資助言・臨床診断・医療行為ではありません。",
    "privacy": "プライバシーポリシー",
    "terms": "利用規約",
    "copied": "スクリプトをコピーしました！",
    "shared": "ツールリンクをコピーしました！",
    "savedCard": "1080×1920 PNGカードを保存しました！"
  },
  "es": {
    "title": "Reset Nocturno de Pánico por Reemplazo Laboral de IA | DopaBrain",
    "metaDesc": "Separa el ruido viral de las demos de tu valor humano real y define un plan tranquilo.",
    "heroTitle": "Reset Nocturno de Pánico por Reemplazo Laboral de IA",
    "heroLead": "Separa el ruido viral de las demos de tu valor humano real y define un plan tranquilo.",
    "step1Title": "Reset Nocturno de Pánico por Reemplazo Laboral de IA",
    "skip": "Ir a la herramienta",
    "back": "← Laboratorio de Bienestar",
    "langLabel": "Idioma:",
    "chip1": "5 señales de impulso",
    "chip2": "Pausa de calma",
    "chip3": "100 % local",
    "step1Badge": "PASO 1 • EVALÚA LA INTENSIDAD DEL IMPULSO (1 = CALMA, 5 = ALTO)",
    "step1Sub": "Tus respuestas permanecen 100 % privadas en tu navegador local.",
    "inputLabel": "Opcional: Tu regla personal de calma (100 % local):",
    "ctaBtn": "Crear mi plan de calma",
    "resetBtn": "Reiniciar",
    "resultBadge": "PASO 2 • TU PROTOCOLO DE CALMA",
    "noteTitle": "Mi nota personal",
    "meterLabel": "Índice de claridad",
    "scriptTitle": "Frase clave de pausa",
    "stepsTitle": "3 pasos inmediatos",
    "storyBtn": "Guardar tarjeta 1080×1920 (PNG)",
    "copyBtn": "Copiar frase",
    "shareBtn": "Compartir herramienta",
    "faqTitle": "Preguntas frecuentes",
    "refTitle": "Referencias psicológicas",
    "discTitle": "Aviso educativo:",
    "discText": "Herramienta educativa de autorreflexión conductual; no es asesoría financiera ni diagnóstico clínico.",
    "privacy": "Privacidad",
    "terms": "Términos",
    "copied": "¡Frase copiada!",
    "shared": "¡Enlace copiado!",
    "savedCard": "¡Tarjeta PNG guardada!"
  },
  "pt": {
    "title": "Reset Noturno de Pânico sobre IA Substituir Seu Trabalho | DopaBrain",
    "metaDesc": "Separe hype viral de demos da sua vantagem humana real com um plano calmo.",
    "heroTitle": "Reset Noturno de Pânico sobre IA Substituir Seu Trabalho",
    "heroLead": "Separe hype viral de demos da sua vantagem humana real com um plano calmo.",
    "step1Title": "Reset Noturno de Pânico sobre IA Substituir Seu Trabalho",
    "skip": "Ir para a ferramenta",
    "back": "← Laboratório de Bem-Estar",
    "langLabel": "Idioma:",
    "chip1": "5 sinais de impulso",
    "chip2": "Pausa de calma",
    "chip3": "100% local",
    "step1Badge": "ETAPA 1 • AVALIE A INTENSIDADE DO IMPULSO (1 = CALMO, 5 = FORTE)",
    "step1Sub": "Suas respostas ficam 100% privadas no seu navegador local.",
    "inputLabel": "Opcional: Sua regra pessoal de calma (100% local):",
    "ctaBtn": "Gerar meu plano de calma",
    "resetBtn": "Redefinir",
    "resultBadge": "ETAPA 2 • SEU PROTOCOLO DE CALMA",
    "noteTitle": "Minha nota pessoal",
    "meterLabel": "Índice de clareza",
    "scriptTitle": "Frase de pausa",
    "stepsTitle": "3 passos imediatos",
    "storyBtn": "Salvar cartão 1080×1920 (PNG)",
    "copyBtn": "Copiar frase",
    "shareBtn": "Compartilhar ferramenta",
    "faqTitle": "Perguntas frequentes",
    "refTitle": "Referências psicológicas",
    "discTitle": "Aviso educativo:",
    "discText": "Ferramenta educativa de autorreflexão comportamental; não é aconselhamento financeiro nem diagnóstico clínico.",
    "privacy": "Privacidade",
    "terms": "Termos",
    "copied": "Frase copiada!",
    "shared": "Link copiado!",
    "savedCard": "Cartão PNG salvo!"
  },
  "de": {
    "title": "KI-Jobangst-Mitternachts-Reset | DopaBrain",
    "metaDesc": "Trenne viralen Demo-Hype von echter menschlicher Stärke und finde einen ruhigen Schritt.",
    "heroTitle": "KI-Jobangst-Mitternachts-Reset",
    "heroLead": "Trenne viralen Demo-Hype von echter menschlicher Stärke und finde einen ruhigen Schritt.",
    "step1Title": "KI-Jobangst-Mitternachts-Reset",
    "skip": "Zum Tool",
    "back": "← Mental Wellness Lab",
    "langLabel": "Sprache:",
    "chip1": "5 Impuls-Signale",
    "chip2": "Abkühl-Puffer",
    "chip3": "100 % Lokal & Privat",
    "step1Badge": "SCHRITT 1 • AKTUELLE IMPULSSTÄRKE PRÜFEN (1 = RUHIG, 5 = STARK)",
    "step1Sub": "Alle Eingaben bleiben zu 100 % lokal in deinem Browser – keine Daten werden gesendet.",
    "inputLabel": "Optional: Mein persönlicher Ruhe-Merksatz (100 % lokal):",
    "ctaBtn": "Meinen Ruhe-Plan erstellen",
    "resetBtn": "Zurücksetzen",
    "resultBadge": "SCHRITT 2 • DEIN VERHALTENSPSYCHOLOGISCHER PLAN",
    "noteTitle": "Mein persönlicher Merksatz",
    "meterLabel": "Gelassenheits-Index",
    "scriptTitle": "Dein 1-Satz-Anker für diesen Moment",
    "stepsTitle": "3 sofort umsetzbare Schritte",
    "storyBtn": "1080×1920 Karte speichern (PNG)",
    "copyBtn": "Text kopieren",
    "shareBtn": "Tool teilen",
    "faqTitle": "Häufige Fragen",
    "refTitle": "Psychologische Grundlagen & Quellen",
    "discTitle": "Redaktioneller Hinweis:",
    "discText": "Dieses interaktive Tool dient der verhaltenspsychologischen Selbstreflexion und ist keine Finanzberatung, klinische Diagnose oder Therapie.",
    "privacy": "Datenschutz",
    "terms": "Nutzungsbedingungen",
    "copied": "Text kopiert!",
    "shared": "Link kopiert!",
    "savedCard": "1080×1920 PNG-Karte gespeichert!"
  },
  "fr": {
    "title": "Reset Panique Nocturne Remplacement par l’IA | DopaBrain",
    "metaDesc": "Séparez le buzz viral des démos de votre vraie valeur humaine et passez à l’action calme.",
    "heroTitle": "Reset Panique Nocturne Remplacement par l’IA",
    "heroLead": "Séparez le buzz viral des démos de votre vraie valeur humaine et passez à l’action calme.",
    "step1Title": "Reset Panique Nocturne Remplacement par l’IA",
    "skip": "Aller à l’outil",
    "back": "← Labo Bien-Être Mental",
    "langLabel": "Langue :",
    "chip1": "5 signaux d’impulsion",
    "chip2": "Verrou de pause",
    "chip3": "100 % local & privé",
    "step1Badge": "ÉTAPE 1 • ÉVALUER L’INTENSITÉ IMPULSIVE (1 = CALME, 5 = FORT)",
    "step1Sub": "Toutes vos réponses restent 100 % privées dans votre navigateur, sans aucun envoi serveur.",
    "inputLabel": "Facultatif : Ma phrase personnelle de recul (100 % local) :",
    "ctaBtn": "Générer mon protocole calme",
    "resetBtn": "Réinitialiser",
    "resultBadge": "ÉTAPE 2 • VOTRE PROTOCOLE COMPORTEMENTAL",
    "noteTitle": "Ma note personnelle de recul",
    "meterLabel": "Indice de sérénité",
    "scriptTitle": "Phrase d’ancrage à garder en tête",
    "stepsTitle": "3 actions concrètes immédiates",
    "storyBtn": "Enregistrer la carte 1080×1920 (PNG)",
    "copyBtn": "Copier la phrase",
    "shareBtn": "Partager l’outil",
    "faqTitle": "Questions fréquentes",
    "refTitle": "Cadres psychologiques et références",
    "discTitle": "Note éducative d’autoréflexion :",
    "discText": "Cet espace interactif est un outil éducatif de psychologie comportementale, et non un conseil financier, un diagnostic clinique ou un soin médical.",
    "privacy": "Confidentialité",
    "terms": "Conditions",
    "copied": "Phrase copiée !",
    "shared": "Lien copié !",
    "savedCard": "Carte PNG 1080×1920 enregistrée !"
  },
  "ru": {
    "title": "Ночной сброс паники из-за замены работы ИИ | DopaBrain",
    "metaDesc": "Отделите вирусный хайп демо-роликов от вашей реальной ценности и спокойного плана.",
    "heroTitle": "Ночной сброс паники из-за замены работы ИИ",
    "heroLead": "Отделите вирусный хайп демо-роликов от вашей реальной ценности и спокойного плана.",
    "step1Title": "Ночной сброс паники из-за замены работы ИИ",
    "skip": "К инструменту",
    "back": "← Лаборатория благополучия",
    "langLabel": "Язык:",
    "chip1": "5 сигналов импульса",
    "chip2": "Пауза охлаждения",
    "chip3": "100% локально",
    "step1Badge": "ШАГ 1 • ОЦЕНИТЕ СИЛУ ИМПУЛЬСА (1 = СПОКОЙНО, 5 = ОСТРО)",
    "step1Sub": "Все ответы остаются на 100% в вашем браузере и никуда не отправляются.",
    "inputLabel": "Необязательно: Ваше правило паузы (100% локально):",
    "ctaBtn": "Получить план спокойствия",
    "resetBtn": "Сбросить",
    "resultBadge": "ШАГ 2 • ВАШ ПРОТОКОЛ ПАУЗЫ",
    "noteTitle": "Моя заметка",
    "meterLabel": "Индекс ясности",
    "scriptTitle": "Фраза-якорь",
    "stepsTitle": "3 немедленных шага",
    "storyBtn": "Сохранить карточку 1080×1920 (PNG)",
    "copyBtn": "Копировать фразу",
    "shareBtn": "Поделиться",
    "faqTitle": "Частые вопросы",
    "refTitle": "Психологические источники",
    "discTitle": "Образовательное примечание:",
    "discText": "Инструмент самонаблюдения; не является финансовой рекомендацией или медицинским диагнозом.",
    "privacy": "Конфиденциальность",
    "terms": "Условия",
    "copied": "Скопировано!",
    "shared": "Ссылка скопирована!",
    "savedCard": "Карточка PNG сохранена!"
  },
  "hi": {
    "title": "एआई जॉब-पैनिक मिडनाइट रीसेट | DopaBrain",
    "metaDesc": "वायरल डेमो के डर को शांत कर अपनी असली मानवीय क्षमता पर ध्यान दें।",
    "heroTitle": "एआई जॉब-पैनिक मिडनाइट रीसेट",
    "heroLead": "वायरल डेमो के डर को शांत कर अपनी असली मानवीय क्षमता पर ध्यान दें।",
    "step1Title": "एआई जॉब-पैनिक मिडनाइट रीसेट",
    "skip": "टूल पर जाएं",
    "back": "← वेलनेस लैब",
    "langLabel": "भाषा:",
    "chip1": "5 आवेग संकेत",
    "chip2": "शांत विराम लॉक",
    "chip3": "100% लोकल व निजी",
    "step1Badge": "चरण 1 • अभी के आवेग की तीव्रता जांचें (1 = शांत, 5 = तेज)",
    "step1Sub": "आपके सभी उत्तर 100% आपके ब्राउज़र में निजी रहते हैं।",
    "inputLabel": "वैकल्पिक: मेरा शांत नियम नोट (100% लोकल):",
    "ctaBtn": "मेरा शांत प्लान बनाएं",
    "resetBtn": "रीसेट",
    "resultBadge": "चरण 2 • आपका शांत व्यवहार प्लान",
    "noteTitle": "मेरा निजी नोट",
    "meterLabel": "स्पष्टता सूचकांक",
    "scriptTitle": "शांत रहने का मुख्य वाक्य",
    "stepsTitle": "तुरंत करने योग्य 3 कदम",
    "storyBtn": "1080×1920 कार्ड सहेजें (PNG)",
    "copyBtn": "वाक्य कॉपी करें",
    "shareBtn": "शेयर करें",
    "faqTitle": "अक्सर पूछे जाने वाले प्रश्न",
    "refTitle": "मनोवैज्ञानिक संदर्भ",
    "discTitle": "शैक्षिक सूचना:",
    "discText": "यह शैक्षिक आत्म-चिंतन टूल है; वित्तीय सलाह या चिकित्सकीय निदान नहीं है।",
    "privacy": "गोपनीयता",
    "terms": "शर्तें",
    "copied": "कॉपी हो गया!",
    "shared": "लिंक कॉपी हुआ!",
    "savedCard": "PNG कार्ड सहेजा गया!"
  },
  "id": {
    "title": "Reset Panik Tengah Malam Soal AI Gantikan Pekerjaan | DopaBrain",
    "metaDesc": "Pisahkan sensasi demo viral dari keunggulan manusia nyata Anda.",
    "heroTitle": "Reset Panik Tengah Malam Soal AI Gantikan Pekerjaan",
    "heroLead": "Pisahkan sensasi demo viral dari keunggulan manusia nyata Anda.",
    "step1Title": "Reset Panik Tengah Malam Soal AI Gantikan Pekerjaan",
    "skip": "Ke alat",
    "back": "← Lab Kesehatan Mental",
    "langLabel": "Bahasa:",
    "chip1": "5 sinyal impuls",
    "chip2": "Jeda pendinginan",
    "chip3": "100% lokal & privat",
    "step1Badge": "LANGKAH 1 • CEK INTENSITAS IMPULS (1 = TENANG, 5 = KUAT)",
    "step1Sub": "Semua jawaban tetap 100% privat di browser lokal Anda.",
    "inputLabel": "Opsional: Catatan batas tenang pribadi (100% lokal):",
    "ctaBtn": "Buat Rencana Tenang Saya",
    "resetBtn": "Reset",
    "resultBadge": "LANGKAH 2 • PROTOKOL TENANG ANDA",
    "noteTitle": "Catatan Pribadi Saya",
    "meterLabel": "Indeks Kejernihan",
    "scriptTitle": "Kalimat Penahan Impuls",
    "stepsTitle": "3 Langkah Segera",
    "storyBtn": "Simpan Kartu 1080×1920 (PNG)",
    "copyBtn": "Salin Kalimat",
    "shareBtn": "Bagikan Alat",
    "faqTitle": "Pertanyaan Umum",
    "refTitle": "Referensi Psikologi",
    "discTitle": "Catatan Edukasi:",
    "discText": "Alat refleksi psikologi perilaku edukatif; bukan saran keuangan atau diagnosis medis.",
    "privacy": "Privasi",
    "terms": "Ketentuan",
    "copied": "Disalin!",
    "shared": "Tautan disalin!",
    "savedCard": "Kartu PNG tersimpan!"
  },
  "tr": {
    "title": "Yapay Zeka İş Kaygısı Gece Sıfırlama | DopaBrain",
    "metaDesc": "Viral demo abartısını gerçek insani becerilerinizden ayırıp sakin bir adım planlayın.",
    "heroTitle": "Yapay Zeka İş Kaygısı Gece Sıfırlama",
    "heroLead": "Viral demo abartısını gerçek insani becerilerinizden ayırıp sakin bir adım planlayın.",
    "step1Title": "Yapay Zeka İş Kaygısı Gece Sıfırlama",
    "skip": "Araca geç",
    "back": "← Zihin Sağlığı Labı",
    "langLabel": "Dil:",
    "chip1": "5 dürtü işareti",
    "chip2": "Sakinleşme kilidi",
    "chip3": "%100 yerel & gizli",
    "step1Badge": "ADIM 1 • ANLIK DÜRTÜ ŞİDDETİNİ ÖLÇ (1 = SAKİN, 5 = YOĞUN)",
    "step1Sub": "Tüm yanıtlarınız %100 yerel tarayıcınızda kalır, sunucuya gönderilmez.",
    "inputLabel": "İsteğe bağlı: Kişisel sakinlik notum (%100 yerel):",
    "ctaBtn": "Sakinlik Planımı Oluştur",
    "resetBtn": "Sıfırla",
    "resultBadge": "ADIM 2 • DAVRANIŞSAL SAKİNLİK PROTOKOLÜNÜZ",
    "noteTitle": "Kişisel Notum",
    "meterLabel": "Sakinlik İndeksi",
    "scriptTitle": "Dürtüyü Durduran Cümle",
    "stepsTitle": "Hemen Uygulanacak 3 Adım",
    "storyBtn": "1080×1920 Kartı Kaydet (PNG)",
    "copyBtn": "Cümleyi Kopyala",
    "shareBtn": "Aracı Paylaş",
    "faqTitle": "Sık Sorulan Sorular",
    "refTitle": "Psikolojik Referanslar",
    "discTitle": "Eğitici Uyarı:",
    "discText": "Bu araç davranışsal psikoloji öz-farkındalık aracıdır; finansal tavsiye veya klinik teşhis değildir.",
    "privacy": "Gizlilik",
    "terms": "Koşullar",
    "copied": "Kopyalandı!",
    "shared": "Bağlantı kopyalandı!",
    "savedCard": "PNG kart kaydedildi!"
  }
};
  var state = { lang: 'en', vals: {}, note: '' };
  AXES.forEach(function (a) { state.vals[a.id] = 3; });

  function locKey() { return ['ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr'].indexOf(state.lang) !== -1 ? state.lang : 'en'; }
  function t(key) { return (UI[state.lang] && UI[state.lang][key]) || UI.en[key] || ''; }
  function detectLang() {
    var p = new URLSearchParams(window.location.search).get('lang');
    if (p && SUPPORTED.indexOf(p.toLowerCase()) !== -1) return p.toLowerCase();
    var nav = (navigator.language || 'en').slice(0, 2).toLowerCase();
    return SUPPORTED.indexOf(nav) !== -1 ? nav : 'en';
  }
  function sendSafeEvent(band) {
    if (typeof window.gtag === 'function') {
      window.gtag('event', "ai_job_panic_reset_complete", { tool_slug: "ai-job-replacement-midnight-panic-reset", result_band: band, locale: state.lang });
    }
  }
  function buildAxes() {
    var wrap = document.getElementById('axisList');
    if (!wrap) return;
    wrap.textContent = '';
    var lk = locKey();
    AXES.forEach(function (ax) {
      var row = document.createElement('div'); row.className = 'axis-row';
      var head = document.createElement('div'); head.className = 'axis-head';
      var lbl = document.createElement('label'); lbl.setAttribute('for', 'ax-' + ax.id);
      lbl.textContent = ax[lk] || ax.en;
      var val = document.createElement('span'); val.className = 'axis-val'; val.textContent = state.vals[ax.id] + ' / 5';
      head.appendChild(lbl); head.appendChild(val);
      var inp = document.createElement('input');
      inp.type = 'range'; inp.min = '1'; inp.max = '5'; inp.value = String(state.vals[ax.id]);
      inp.id = 'ax-' + ax.id; inp.className = 'axis-range';
      inp.addEventListener('input', function () { state.vals[ax.id] = Number(inp.value); val.textContent = inp.value + ' / 5'; saveLocal(); });
      row.appendChild(head); row.appendChild(inp); wrap.appendChild(row);
    });
  }
  function compute() {
    var sum = 0; AXES.forEach(function (a) { sum += Number(state.vals[a.id]) || 3; });
    var pct = Math.round(((25 - sum) / 20) * 100);
    var band = pct < 38 ? 'low' : pct < 70 ? 'mid' : 'high';
    return { pct: pct, band: band, tier: TIERS[band] };
  }
  function renderResult(emit) {
    var inp = document.getElementById('noteInput');
    state.note = inp ? inp.value.trim() : '';
    var res = compute(); var lk = locKey();
    document.getElementById('verdictTitle').textContent = res.tier[lk + 'T'] || res.tier.enT;
    document.getElementById('verdictDesc').textContent = res.tier[lk + 'D'] || res.tier.enD;
    document.getElementById('pctOut').textContent = res.pct + '%';
    document.getElementById('pctBar').style.width = res.pct + '%';
    document.getElementById('scriptOut').textContent = res.tier[lk + 'S'] || res.tier.enS;
    var nb = document.getElementById('noteBox'), no = document.getElementById('noteOut');
    if (state.note) { no.textContent = state.note; nb.hidden = false; } else { no.textContent = ''; nb.hidden = true; }
    var ul = document.getElementById('actionList'); ul.textContent = '';
    (res.tier[lk + 'L'] || res.tier.enL).forEach(function (item) { var li = document.createElement('li'); li.textContent = item; ul.appendChild(li); });
    document.getElementById('resultCard').hidden = false;
    saveLocal();
    if (emit) sendSafeEvent(res.band);
  }
  function saveLocal() { try { localStorage.setItem(STORAGE_KEY, JSON.stringify({ vals: state.vals, note: state.note })); } catch (_) {} }
  function loadLocal() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY); if (!raw) return;
      var p = JSON.parse(raw);
      if (p.vals && typeof p.vals === 'object') state.vals = Object.assign(state.vals, p.vals);
      if (typeof p.note === 'string') state.note = p.note;
    } catch (_) {}
  }
  function applyI18n() {
    document.documentElement.lang = state.lang; document.title = t('title');
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var val = t(el.getAttribute('data-i18n')); if (!val) return;
      if (el.tagName === 'META') el.setAttribute('content', val); else el.textContent = val;
    });
    var back = document.getElementById('backLink');
    if (back) back.href = state.lang === 'en' ? '/portal/tools/wellness-lab.html' : '/portal/tools/wellness-lab.html?lang=' + state.lang;
    buildAxes();
    if (!document.getElementById('resultCard').hidden) renderResult(false);
  }
  function showToast(msg) { var toast = document.getElementById('statusToast'); if (toast) toast.textContent = msg; }
  function init() {
    state.lang = detectLang(); loadLocal();
    var select = document.getElementById('langSelect');
    if (select) {
      select.value = state.lang;
      select.addEventListener('change', function () {
        state.lang = select.value;
        var u = new URL(window.location.href); u.searchParams.set('lang', state.lang);
        window.history.replaceState({}, '', u.toString()); applyI18n();
      });
    }
    var ni = document.getElementById('noteInput'); if (ni && state.note) ni.value = state.note;
    document.getElementById('runBtn').addEventListener('click', function () { renderResult(true); });
    document.getElementById('resetBtn').addEventListener('click', function () {
      AXES.forEach(function (a) { state.vals[a.id] = 3; }); state.note = ''; if (ni) ni.value = '';
      try { localStorage.removeItem(STORAGE_KEY); } catch (_) {}
      document.getElementById('resultCard').hidden = true; buildAxes();
    });
    document.getElementById('copyBtn').addEventListener('click', function () {
      var txt = document.getElementById('scriptOut').textContent;
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(function () { showToast(t('copied')); }).catch(function () {});
    });
    document.getElementById('shareBtn').addEventListener('click', function () {
      var shareUrl = "https://dopabrain.com/portal/tools/ai-job-replacement-midnight-panic-reset.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute(); var lk = locKey();
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "ai-job-replacement-midnight-panic-reset", filename: "dopabrain-ai-job-replacement-midnight-panic-reset-card.png",
        badge: "CAREER & UNCERTAINTY PSYCHOLOGY • AI JOB-PANIC GROUNDING RESET", headline: res.tier[lk + 'T'] || res.tier.enT,
        subtitle: t('meterLabel') + ': ' + res.pct + '%',
        metrics: [{ label: 'Index', value: res.pct + '%' }, { label: 'Mode', value: res.band.toUpperCase() }],
        quote: res.tier[lk + 'S'] || res.tier.enS, accent: "#06b6d4", accent2: "#6366f1"
      });
      showToast(t('savedCard'));
    });
    window.i18n = { getLanguage: function () { return state.lang; }, setLanguage: function (l) { if (SUPPORTED.indexOf(l) !== -1) { state.lang = l; applyI18n(); } }, t: t };
    applyI18n();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();