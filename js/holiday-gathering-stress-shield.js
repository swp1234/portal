/* Holiday Gathering Stress Shield — Calm Deflection & Exit Scripts
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 8+ languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "chip3": "100% Private (Local)",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "skip": "Skip to Tool",
    "back": "← Mental Wellness Lab",
    "langLabel": "Language:",
    "resetBtn": "Reset",
    "storyBtn": "Save 1080×1920 Shield Card (PNG)",
    "copyBtn": "Copy Deflection Line",
    "shareBtn": "Share With a Friend",
    "faqTitle": "Frequently Asked Questions",
    "refTitle": "Psychological Frameworks & References",
    "discTitle": "Editorial Self-Reflection Disclaimer:",
    "discText": "This interactive workspace is an educational self-reflection tool, not clinical diagnosis or medical treatment.",
    "privacy": "Privacy Policy",
    "terms": "Terms",
    "copied": "Deflection script copied!",
    "shared": "Friend link copied!",
    "savedCard": "Holiday Shield PNG card saved!",
    "title": "Holiday Gathering Stress Shield — Calm Deflection & Exit Scripts | DopaBrain",
    "metaDesc": "Check 5 year-end gathering stressors locally (intrusive questions, noise, travel, money, schedule overload) and get polite 1-sentence boundary scripts.",
    "kicker": "SOCIAL BOUNDARIES • HOLIDAY STRESS SHIELD",
    "heroTitle": "Holiday Gathering Stress Shield — Calm Deflection & Exit Scripts",
    "heroLead": "Dreading intrusive career/marriage questions, noisy rooms, or gift pressure at year-end gatherings? Rate 5 stressors locally and copy calm deflection lines.",
    "chip1": "5 Holiday Stressors",
    "chip2": "Polite Deflection Lines",
    "step1Badge": "STEP 1 • RATE THIS WEEK’S GATHERING LOAD (1 = EASY BREEZE, 5 = HIGH PRESSURE)",
    "step1Title": "How heavy do these 5 year-end gathering stressors feel?",
    "inputLabel": "Optional: 1 intrusive question or topic you want to deflect gracefully (100% local):",
    "ctaBtn": "Build My Holiday Stress Shield",
    "resultBadge": "STEP 2 • YOUR CALM SHIELD LEVEL & 1-SENTENCE DEFLECTION LINE",
    "noteTitle": "Topic To Deflect Gracefully",
    "meterLabel": "Pre-Gathering Calm Reserve",
    "scriptTitle": "Polite Gray-Rock Deflection Line (Warm, Short & Debate-Proof)",
    "stepsTitle": "3 Decompression Moves Before & During the Gathering",
    "stickyTitle": "Feeling chronic tension even outside holiday gatherings?",
    "stickySub": "Measure your baseline load with our free 3-min Stress Check",
    "stickyBtn": "Stress Check →"
  },
  "ko": {
    "chip3": "100% 로컬 비공개",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
    "skip": "도구 본문으로 이동",
    "back": "← 멘탈 웰니스 랩",
    "langLabel": "언어:",
    "resetBtn": "초기화",
    "storyBtn": "1080×1920 마음 방패 카드 (PNG)",
    "copyBtn": "대응 멘트 복사",
    "shareBtn": "친구와 공유",
    "faqTitle": "자주 묻는 질문",
    "refTitle": "심리학적 프레임워크 및 참고문헌",
    "discTitle": "편집 및 자기성찰 안내:",
    "discText": "본 인터랙티브 도구는 교육용 자기성찰 도구이며 임상 진단이나 의학적 치료가 아닙니다.",
    "privacy": "개인정보처리방침",
    "terms": "이용약관",
    "copied": "우아한 대응 멘트를 복사했습니다!",
    "shared": "친구 공유 링크를 복사했습니다!",
    "savedCard": "마음 방패 PNG 카드를 저장했습니다!",
    "title": "연말 모임 스트레스 실드 — 눈치·오지랖 1줄 방어 멘트 | DopaBrain",
    "metaDesc": "연말 가족·송년회 모임 전 눈치 주는 질문, 소음, 예산, 일정 피로를 30초 점검하고 기분 상하지 않는 1줄 전환 멘트를 복사하세요.",
    "kicker": "관계 경계 심리학 • 연말 모임 스트레스 실드",
    "heroTitle": "연말 모임 스트레스 실드 — 눈치·오지랖 1줄 방어 멘트",
    "heroLead": "결혼·연봉·진로 등 불편한 질문이나 소란스러운 모임이 부담되나요? 5가지 모임 압박을 점검하고 부드러운 화제 전환 멘트를 준비하세요.",
    "chip1": "5대 모임 스트레스",
    "chip2": "부드러운 전환 멘트",
    "step1Badge": "1단계 • 이번 연말 모임 부담감 체크 (1 = 가벼움, 5 = 매우 버거움)",
    "step1Title": "다가오는 연말 모임에서 가장 부담되는 5가지는 얼마나 되나요?",
    "inputLabel": "선택: 모임에서 피하고 싶은 불편한 질문 주제 1가지 (100% 로컬):",
    "ctaBtn": "내 연말 스트레스 실드 만들기",
    "resultBadge": "2단계 • 내 모임 여유 잔량 & 부드러운 1줄 전환 멘트",
    "noteTitle": "미리 대비할 대화 주제",
    "meterLabel": "모임 전 마음 여유 잔량",
    "scriptTitle": "감정 상하지 않는 그레이락 전환 멘트 (복사해서 바로 활용)",
    "stepsTitle": "모임 전후 내 에너지를 지키는 3가지 행동",
    "stickyTitle": "연말 모임이 아니어도 평소 스트레스가 계속 쌓여 있나요?",
    "stickySub": "3분 무료 스트레스 지수 테스트로 현재 상태 점검하기",
    "stickyBtn": "스트레스 테스트 →"
  },
  "ja": {
    "title": "年末年始の集まりストレスシールド — 受け流しフレーズ生成 | DopaBrain",
    "metaDesc": "忘年会・親戚の集まりでの詮索や騒音、出費ストレスを30秒チェックし、角が立たない会話そらしフレーズを作成。",
    "kicker": "対人バウンダリー • 年末年始ストレス対策",
    "heroTitle": "年末年始の集まりストレスシールド",
    "heroLead": "結婚や仕事への詮索質問や人混みの疲れに備えて、角を立てずに会話を切り替える一言を準備しましょう。",
    "step1Title": "年末年始の集まりで重く感じる5つの要素は？",
    "ctaBtn": "ストレスシールドを作成する",
    "meterLabel": "集まり前の心の余裕度",
    "scriptTitle": "角の立たない切り返しフレーズ",
    "stepsTitle": "当日と前後に心を守る3つの動き",
    "storyBtn": "1080×1920 カード保存 (PNG)",
    "copyBtn": "フレーズをコピー",
    "shareBtn": "友達とシェア"
  },
  "zh": {
    "title": "年末聚会压力护盾 — 催问高情商挡箭牌生成器 | DopaBrain",
    "metaDesc": "30秒评估亲友盘问、噪音社交、人情预算与赶场疲劳，生成温和不尴尬的一句话转移话题话术。",
    "kicker": "社交边界 • 年末聚会护盾",
    "heroTitle": "年末聚会压力护盾 — 高情商脱身话术",
    "heroLead": "担心被问工资、婚恋或连轴赶场透支？本地测一测聚会耗电项，提前备好礼貌又稳妥的转场回复。",
    "step1Title": "以下 5 项年末聚会压力源，目前有多沉重？",
    "ctaBtn": "生成我的聚会压力护盾",
    "meterLabel": "聚会前情绪储备",
    "scriptTitle": "礼貌且防杠的一句话转场回复",
    "stepsTitle": "聚会前后保护电量的 3 个减压动作",
    "storyBtn": "保存 1080×1920 护盾卡 (PNG)",
    "copyBtn": "复制回复话术",
    "shareBtn": "分享给同频好友"
  },
  "es": {
    "title": "Escudo Anti-Estrés de Fiestas — Frases Calmadas | DopaBrain",
    "metaDesc": "Evalúa 5 estresores de reuniones navideñas y copia frases amables de 1 línea para desviar preguntas incómodas.",
    "kicker": "LÍMITES SOCIALES • ESCUDO FESTIVO",
    "heroTitle": "Escudo Anti-Estrés para Reuniones de Fin de Año",
    "heroLead": "¿Temes preguntas indiscretas o cenas ruidosas? Mide tu carga en 30s y lleva respuestas serenas.",
    "step1Title": "¿Qué tanto pesan estos 5 focos de estrés festivo?",
    "ctaBtn": "Crear mi Escudo Festivo",
    "meterLabel": "Reserva de Calma Previa",
    "scriptTitle": "Frase amable para cambiar de tema",
    "stepsTitle": "3 pausas para proteger tu energía",
    "storyBtn": "Guardar tarjeta 1080×1920 (PNG)",
    "copyBtn": "Copiar frase",
    "shareBtn": "Compartir"
  },
  "pt": {
    "title": "Escudo Anti-Estresse de Festas — Respostas Calmas | DopaBrain",
    "metaDesc": "Avalie 5 gatilhos de confraternizações de fim de ano e copie respostas educadas para perguntas invasivas.",
    "kicker": "LIMITES SOCIAIS • ESCUDO DE FESTAS",
    "heroTitle": "Escudo de Estresse para Festas de Fim de Ano",
    "heroLead": "Receoso com perguntas indiscretas ou excesso de eventos? Meça sua carga e leve respostas serenas.",
    "step1Title": "Quanto pesam esses 5 gatilhos nas festas deste ano?",
    "ctaBtn": "Montar meu Escudo de Festas",
    "meterLabel": "Reserva de Calma Atual",
    "scriptTitle": "Frase educada para mudar de assunto",
    "stepsTitle": "3 movimentos para proteger sua bateria",
    "storyBtn": "Salvar Card 1080×1920 (PNG)",
    "copyBtn": "Copiar frase",
    "shareBtn": "Compartilhar"
  },
  "de": {
    "title": "Feiertags-Stress-Schutzschild — Ruhige Antworten | DopaBrain",
    "metaDesc": "Bewerte 5 typische Feiertags-Stressoren und kopiere höfliche Abwehr-Sätze gegen indiskrete Fragen.",
    "kicker": "GRENZEN SCHÜTZEN • FEIERTAGS-SCHILD",
    "heroTitle": "Feiertags- & Familien-Stress-Schutzschild",
    "heroLead": "Unangenehme Fragen, Lärm oder Terminflut? Prüfe deine Belastung lokal und nimm ruhige Sätze mit.",
    "step1Title": "Wie stark belasten dich diese 5 Feiertags-Faktoren?",
    "ctaBtn": "Schutzschild aktivieren",
    "meterLabel": "Ruhe-Reserve vor dem Treffen",
    "scriptTitle": "Höflicher Themenwechsel-Satz",
    "stepsTitle": "3 Schutzmaßnahmen vor & nach der Feier",
    "storyBtn": "1080×1920 Karte speichern (PNG)",
    "copyBtn": "Satz kopieren",
    "shareBtn": "Teilen"
  },
  "fr": {
    "title": "Bouclier Anti-Stress des Fêtes — Phrases Calmes | DopaBrain",
    "metaDesc": "Évaluez 5 sources de stress des repas de fin d’année et copiez des phrases calmes face aux questions indiscrètes.",
    "kicker": "LIMITES DOUCES • BOUCLIER DES FÊTES",
    "heroTitle": "Bouclier Anti-Stress des Fêtes de Fin d’Année",
    "heroLead": "Questions indiscrètes, bruit ou agenda saturé ? Mesurez votre charge et préparez une réponse apaisée.",
    "step1Title": "Quel poids ont ces 5 facteurs de stress pour vous ?",
    "ctaBtn": "Créer mon Bouclier des Fêtes",
    "meterLabel": "Réserve de Calme Actuelle",
    "scriptTitle": "Phrase douce pour dévier sans conflit",
    "stepsTitle": "3 gestes pour préserver votre batterie",
    "storyBtn": "Enregistrer la carte 1080×1920 (PNG)",
    "copyBtn": "Copier la phrase",
    "shareBtn": "Partager"
  }
};
  var AXES = [
  {
    "id": "questions",
    "en": "Intrusive personal questions (career, dating, body, salary)",
    "ko": "결혼·취업·연봉·외모 등 사생활을 파고드는 질문 부담",
    "ja": "仕事・結婚・収入など踏み込んだ質問への負担",
    "zh": "被催婚、问薪资或比较近况的语言压力",
    "es": "Preguntas indiscretas sobre trabajo, pareja o dinero",
    "pt": "Perguntas invasivas sobre carreira, relacionamentos ou dinheiro",
    "de": "Indiskrete Fragen zu Job, Beziehung oder Gehalt",
    "fr": "Questions indiscrètes sur le travail, le couple ou le salaire"
  },
  {
    "id": "noise",
    "en": "Crowded rooms, loud chatter & overlapping sensory stimulation",
    "ko": "시끄러운 공간과 여러 대화가 겹치는 감각 피로",
    "ja": "賑やかな空間や重なる会話による感覚疲労",
    "zh": "嘈杂环境与多人同时说话带来的感官耗电",
    "es": "Salas ruidosas y exceso de estímulos sensoriales",
    "pt": "Ambientes barulhentos e excesso de estímulos",
    "de": "Laute Räume und gleichzeitige Reizüberflutung",
    "fr": "Salles bruyantes et surcharge sensorielle"
  },
  {
    "id": "budget",
    "en": "Gift spending, travel costs, or obligation pressure",
    "ko": "선물·회비·이동 비용에서 오는 재정적 압박",
    "ja": "プレゼントや交通費・交際費のプレッシャー",
    "zh": "年节送礼、人情随礼与交通花销压力",
    "es": "Presión económica por regalos, viajes o cenas",
    "pt": "Pressão financeira com presentes, viagens e ceias",
    "de": "Kostendruck durch Geschenke, Reisen und Einladungen",
    "fr": "Pression financière des cadeaux et déplacements"
  },
  {
    "id": "travel",
    "en": "Transit exhaustion, disrupted sleep & lack of private space",
    "ko": "장거리 이동, 불규칙한 수면, 나만의 공간 부족",
    "ja": "移動疲れ・睡眠の乱れ・一人の空間不足",
    "zh": "长途奔波、作息被打乱且缺少独处空间",
    "es": "Cansancio de viajes, poco sueño y cero espacio propio",
    "pt": "Cansaço de viagem, sono irregular e falta de privacidade",
    "de": "Reisemüdigkeit, Schlafmangel & fehlender Rückzugsort",
    "fr": "Fatigue des trajets, sommeil perturbé et manque d’intimité"
  },
  {
    "id": "overbook",
    "en": "Back-to-back events with zero recovery buffer between them",
    "ko": "쉴 틈 없이 연달아 잡힌 송년 모임 일정",
    "ja": "回復の余白がない連続した集まりの予定",
    "zh": "连轴转的聚会日程、中间毫无喘息缓冲",
    "es": "Eventos seguidos sin tiempo de recuperación en medio",
    "pt": "Eventos seguidos sem tempo de descanso entre eles",
    "de": "Termine Schlag auf Schlag ohne Erholungspuffer",
    "fr": "Événements enchaînés sans pause de récupération"
  }
];
  var TIERS = {
  "high": {
    "enT": "Green Calm Shield (High Gathering Buffer)",
    "enD": "Your calm reserve is sturdy right now. Keep a gentle time limit in mind so you leave feeling warm rather than drained.",
    "enS": "\"Still figuring all the details out for next year—enough about me, how has your favorite hobby been going lately?\"",
    "enL": [
      "Step outside for 2 minutes of cool air halfway through.",
      "Drive yourself or set a clear 2-hour exit window.",
      "Savor the genuine moments without trying to entertain everyone."
    ],
    "koT": "안정 그린 실드 (모임 여유 충분)",
    "koD": "현재 정서적 완충 여력이 넉넉합니다. 끝나는 시간만 미리 정해두면 기분 좋은 여운만 남기고 귀가할 수 있습니다.",
    "koS": "“아직 내년 계획은 천천히 정리 중이에요~ 요즘 어르신(혹은 님)은 제일 재밌게 하시는 일이 뭐예요?”",
    "koL": [
      "모임 중간에 화장실·테라스에서 2분만 혼자 숨을 고르세요.",
      "미리 정해둔 귀가 시간(“저 내일 일정 있어서 OO시에 일어나야 해요”)을 초반에 가볍게 알리세요.",
      "모든 사람을 즐겁게 해줘야 한다는 부담을 내려놓으세요."
    ],
    "jaT": "グリーン・シールド（余裕あり）",
    "jaD": "今のところ心の余裕は十分です。終了時刻を先に決めておけば心地よく終われます。",
    "jaS": "「来年のことはゆっくり調整中なんです。そういえば最近のマイブームは何ですか？」",
    "jaL": [
      "途中で2分だけ外気やお手洗いで深呼吸する。",
      "帰る時間を最初に軽く伝えておく。",
      "全員を盛り上げようと気負わない。"
    ],
    "zhT": "绿灯稳态护盾（社交储备充足）",
    "zhD": "目前心态比较平稳，只需预先设定好散场时间，就能体面又轻松地享受聚会好氛围。",
    "zhS": "“明年还在慢慢规划呢～对了，您最近身体/新学的那个爱好怎么样了？”",
    "zhL": [
      "聚会中途借口去阳台/洗手间透气 2 分钟。",
      "入座时自然提一句大概几点要离开。",
      "只顾着照顾自己吃好喝好，不用全程暖场。"
    ],
    "esT": "Escudo Verde (Alta Reserva de Calma)",
    "esD": "Llegas con buena reserva. Fija una hora de salida amable para irte aún con buena energía.",
    "esS": "\"Aún estoy definiendo planes para 2027—pero cuéntame, ¿cómo va tu proyecto últimamente?\"",
    "esL": [
      "Toma 2 minutos de aire fresco a mitad del evento.",
      "Fija de inicio una ventana clara de 2 horas.",
      "Disfruta sin sentirte responsable del ánimo general."
    ],
    "ptT": "Escudo Verde (Boa Reserva Social)",
    "ptD": "Sua bateria está firme. Combine um horário de saída tranquilo para voltar para casa ainda bem.",
    "ptS": "\"Ainda estou organizando 2027 aos poucos—e você, como anda aquele seu hobby?\"",
    "ptL": [
      "Respire ar fresco por 2 minutos na metade do evento.",
      "Avise logo cedo o horário em que precisa sair.",
      "Curta sem carregar a conversa sozinho."
    ],
    "deT": "Grüner Schutzschild (Hohe Ruhe-Reserve)",
    "deD": "Deine Nerven sind stabil. Setze dir nur eine klare Abschiedszeit, bevor die Müdigkeit kippt.",
    "deS": "„Für 2027 sortiere ich gerade noch in Ruhe – wie läuft es denn bei deinem Projekt?“",
    "deL": [
      "Schnappe zwischendurch 2 Minuten frische Luft.",
      "Kündige vorab ein klares 2-Stunden-Fenster an.",
      "Du musst niemanden dauerbespaßen."
    ],
    "frT": "Bouclier Vert (Belle Réserve)",
    "frD": "Votre marge est bonne. Fixez simplement une heure de départ claire pour repartir serein.",
    "frS": "« Je prends le temps d’affiner 2027 — et de votre côté, comment avance votre projet ? »",
    "frL": [
      "Sortez prendre l’air 2 minutes à mi-parcours.",
      "Annoncez dès le début votre heure de départ.",
      "Profitez sans vous sentir animateur de soirée."
    ]
  },
  "mid": {
    "enT": "Amber Boundary Shield (Protect Your Edges)",
    "enD": "Moderate social friction ahead—especially around uninvited advice or sensory noise. Bring a pre-planned pivot question and an exit window.",
    "enS": "\"Thanks for asking! Still keeping things simple right now. Hey, pass the snacks—have you tried that new spot yet?\"",
    "enL": [
      "Arrive 15 minutes after start or cap total stay at 90–120 minutes.",
      "Keep a calm non-alcoholic drink in hand to anchor conversations.",
      "Book a quiet zero-plan morning after the gathering."
    ],
    "koT": "주의 앰버 실드 (대화 전환·시간 제한 필수)",
    "koD": "감각 피로나 선 넘는 조언에 금방 지칠 수 있는 구간입니다. 가벼운 화제 전환 문장과 ‘90분 타이머’ 귀가 전략을 꼭 챙기세요.",
    "koS": "“신경 써주셔서 감사해요! 요즘은 단순하게 지내고 있어요. 어, 저기 음식 진짜 맛있겠다—이거 드셔 보셨어요?”",
    "koL": [
      "전체 체류 시간을 90분~2시간으로 미리 못 박고 참석하세요.",
      "대화 중 손에 따뜻한 차나 음료를 들고 있으면 심리적 안정감이 커집니다.",
      "모임 다음 날 오전은 무조건 ‘아무 약속 없는 회복 시간’으로 비워두세요."
    ],
    "jaT": "アンバー・シールド（境界線＆時間制限モード）",
    "jaD": "詮索や騒音で消耗しやすい状態です。話題をそらす一言と「90〜120分で帰る」枠を持っていきましょう。",
    "jaS": "「気にかけてくれてありがとう！今はシンプルに整えているところです。あ、このお料理すごく美味しいですね！」",
    "jaL": [
      "滞在上限を90〜120分に決めて参加する。",
      "温かい飲み物を手に持ち心のアンカーにする。",
      "翌朝は予定ゼロの回復ブロックを確保する。"
    ],
    "zhT": "琥珀警戒护盾（限时+转场策略）",
    "zhD": "噪音或长辈试探容易在 1 小时后快速消耗你的电量，务必带着“限时撤退窗口”赴约。",
    "zhS": "“谢谢关心呀，我现在一切从简！哎这盘菜看着好香，您快尝尝看！”",
    "zhL": [
      "把单场聚会时间控制在 90–120 分钟以内。",
      "手里拿一杯热茶或饮料增加安全边界感。",
      "聚会次日上午严格不排任何新社交。"
    ],
    "esT": "Escudo Ámbar (Límite de Tiempo Activo)",
    "esD": "Hay roce moderado con ruidos o preguntas pesadas. Lleva un límite de 90–120 minutos y frase puente.",
    "esS": "\"¡Gracias por preguntar! Todo tranquilo por ahora. Oye, ¿ya probaste este plato?\"",
    "esL": [
      "Limita tu estancia a 90–120 minutos.",
      "Sostén una bebida tranquila como ancla.",
      "Deja libre la mañana siguiente."
    ],
    "ptT": "Escudo Âmbar (Limite de Tempo Ativo)",
    "ptD": "Pressão moderada à vista. Vá com horário fechado de 90–120 min e pergunta-desvio pronta.",
    "ptS": "\"Obrigado por perguntar! Por aqui tudo em paz. Aliás, você já experimentou essa receita?\"",
    "ptL": [
      "Fique no máximo 90 a 120 minutos.",
      "Segure uma bebida para ancorar a postura.",
      "Reserve a manhã seguinte para descanso total."
    ],
    "deT": "Gelber Schutzschild (Zeitlimit & Thema wechseln)",
    "deD": "Mittlere Reibung absehbar: Nimm ein klares 90–120-Minuten-Limit und eine ruhige Gegenfrage mit.",
    "deS": "„Danke der Nachfrage! Läuft ruhig bei mir. Sag mal, hast du schon den Nachtisch probiert?“",
    "deL": [
      "Begrenze den Besuch auf 90–120 Minuten.",
      "Halte ein Getränk als ruhigen Anker.",
      "Plane am nächsten Morgen nichts ein."
    ],
    "frT": "Bouclier Ambre (Durée Limitée)",
    "frD": "Des frictions modérées sont probables. Venez avec une fenêtre de 90–120 minutes et un pivot prêt.",
    "frS": "« Merci de demander ! C’est tout calme côté projets. Tiens, as-tu goûté ce plat ? »",
    "frL": [
      "Limitez votre présence à 90–120 minutes.",
      "Gardez une tasse ou verre en main.",
      "Bloquez la matinée suivante pour souffler."
    ]
  },
  "low": {
    "enT": "Red Deep-Shield Protocol (Minimum Exposure)",
    "enD": "Your battery is already running close to empty before stepping into the room. You have full permission to protect your mental health with a brief cameo—or send a warm gift/note instead.",
    "enS": "\"I’m keeping holiday visits brief this year to recharge from a big work stretch—so glad to hug and say hello before I head out at 7!\"",
    "enL": [
      "Switch one high-stress event to a 45-minute stop-by or warm text check-in.",
      "Pre-commit your safe friend as an \"exit text\" accountability buddy.",
      "Schedule 30 minutes of complete darkness & quiet immediately after returning home."
    ],
    "koT": "레드 긴급 보호 실드 (최소 노출·짧은 인사 모드)",
    "koD": "모임 문을 열기 전부터 이미 배터리가 간당간당한 상태입니다. 무리하게 버티기보다 ‘45분 얼굴 비추기’나 따뜻한 안부 카드로 대체해도 충분합니다.",
    "koS": "“요즘 체력을 회복해야 해서 이번 연말엔 오래 못 있고 얼굴만 잠깐 뵈러 왔어요! 7시쯤엔 먼저 일어나 볼게요.”",
    "koL": [
      "가장 부담 큰 모임 1개는 45분 짧은 방문 또는 안부 선물/메시지로 축소하세요.",
      "중간에 먼저 나올 수 있도록 믿을 수 있는 친구와 미리 신호를 정해두세요.",
      "귀가 직후 30분은 휴대폰도 끄고 어두운 방에서 조용히 신경계를 식히세요."
    ],
    "jaT": "レッド・緊急ガード（最短滞在・セルフケア優先）",
    "jaD": "会場に入る前から心がかなり消耗しています。無理に長時間いず「45分だけ顔を出す」やギフト配送への変更も立派な選択です。",
    "jaS": "「今年は体調を整えたくて短時間だけご挨拶に来ました！7時には失礼しますね。」",
    "jaL": [
      "負担の重い予定を45分滞在かメッセージ挨拶に縮小する。",
      "安心できる友人に「退室コール」を頼んでおく。",
      "帰宅後すぐ30分はスマホを置いて静かな部屋で休む。"
    ],
    "zhT": "红色深度保护盾（极简露面·电量急救）",
    "zhD": "还没出门电量就已在红线附近。你完全有权优先保护心理健康：露面 45 分钟或改送暖心礼物问候即可。",
    "zhS": "“最近年底想把身体休息回来，今天专门抽空来打个照面，7 点我就要先撤啦！”",
    "zhL": [
      "把最窒息的局压缩到 45 分钟露面，或改成礼貌寄礼问候。",
      "提前和信任的闺蜜/好友约定好“救援脱身电话”。",
      "回家后立刻关屏在安静微光里独处 30 分钟。"
    ],
    "esT": "Escudo Rojo (Exposición Mínima)",
    "esD": "Tu batería ya roza cero. Tienes permiso para hacer una visita breve de 45 min o enviar un mensaje cálido.",
    "esS": "\"Este año hago visitas cortitas para descansar bien—qué alegría saludar antes de irme a las 7.\"",
    "esL": [
      "Reduce el evento pesado a 45 min.",
      "Acuerda un mensaje de salida con un amigo.",
      "Toma 30 min de silencio total al volver."
    ],
    "ptT": "Escudo Vermelho (Presença Mínima)",
    "ptD": "Sua energia já está baixa antes de sair. Tudo bem fazer uma visita rápida de 45 min ou mandar mensagem.",
    "ptS": "\"Este ano estou fazendo visitas rapidinhas para descansar—que bom dar um oi antes de sair às 19h!\"",
    "ptL": [
      "Encurte o evento pesado para 45 min.",
      "Combine um sinal de saída com um amigo.",
      "Fique 30 min em silêncio ao voltar."
    ],
    "deT": "Roter Tiefschutz (Kurz-Stippvisite)",
    "deD": "Dein Akku ist bereits fast leer. Ein kurzer 45-Minuten-Besuch oder ein Gruß aus der Ferne reicht völlig.",
    "deS": "„Ich mache dieses Jahr nur kurze Besuche zum Auftanken – schön, kurz Hallo zu sagen bevor ich um 19 Uhr losmuss!“",
    "deL": [
      "Kürze den Stress-Termin auf 45 Minuten.",
      "Verabrede ein Ausstiegs-Signal mit einem Freund.",
      "Gönn dir danach 30 Minuten völlige Stille."
    ],
    "frT": "Bouclier Rouge (Passage Éclair)",
    "frD": "Votre batterie frôle déjà le rouge. Une visite éclair de 45 min ou un mot chaleureux suffit amplement.",
    "frS": "« Je fais des passages courts cette année pour récupérer — ravi de vous embrasser avant de filer à 19h ! »",
    "frL": [
      "Réduisez la visite pesante à 45 minutes.",
      "Préparez un SMS de sortie avec un ami.",
      "Accordez-vous 30 minutes de silence au retour."
    ]
  }
};

  var STORAGE_KEY = "dopabrain_holiday_stress_shield_v1";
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
      window.gtag('event', "holiday_stress_shield_complete", {
        tool_slug: "holiday-gathering-stress-shield",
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
    var pct = Math.round(((25 - sum) / 20) * 100);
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
      var shareUrl = "https://dopabrain.com/portal/tools/holiday-gathering-stress-shield.html" + (state.lang === 'en' ? '#friend' : '?lang=' + state.lang + '#friend');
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
          slug: "holiday-gathering-stress-shield",
          filename: "dopabrain-holiday-gathering-stress-shield-card.png",
          footerUrl: "dopabrain.com/portal/tools/holiday-gathering-stress-shield.html",
          emoji: "🛡️",
          badge: "SOCIAL BOUNDARIES • HOLIDAY STRESS SHIELD",
          headline: res.tier[lk + 'T'] || res.tier.enT,
          subtitle: t('meterLabel') + ': ' + res.pct + '%',
          metrics: [
            { label: "Calm Reserve", pct: res.pct, valueText: res.pct + '%', color: "#14b8a6" },
            { label: 'Tier', pct: res.band === 'high' ? 92 : res.band === 'mid' ? 64 : 38, valueText: res.band.toUpperCase(), color: "#f59e0b" }
          ],
          takeawayLabel: t('scriptTitle'),
          takeaway: res.tier[lk + 'S'] || res.tier.enS,
          accent: "#14b8a6",
          accent2: "#f59e0b"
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
