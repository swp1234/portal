/* 24/7 Crypto Ticker & Whale-Alert Doomcheck Stopper — 100% Browser-Local, 6-Lang Native Interactive + 12-Lang Chrome, XSS-safe (textContent only) */
(function () {
  'use strict';
  var STORAGE_KEY = "dopabrain_whale_doomcheck_v1";
  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var AXES = [
    {
      "id": "reflex_unlock",
      "en": "Micro-Pause Reflex — Opening the price app automatically at every red light, elevator, or bathroom break",
      "ko": "틈새 반사 확인 — 신호등·엘리베이터·화장실 10초 틈마다 자동으로 시세 앱을 엶",
      "zh": "间隙条件反射 — 等红灯、坐电梯的 10 秒空档手就自动点开行情",
      "ja": "すきま反射チェック — 信号待ちやエレベーターの10秒で無意識に価格アプリを開く",
      "es": "Reflejo en micropausas — Abrir precios automáticamente en cada semáforo, ascensor o baño",
      "pt": "Reflexo em micropausas — Abrir preço no automático a cada semáforo, elevador ou ida ao banheiro",
      "de": "Mikropausen-Reflex — An jeder Ampel und im Aufzug öffnet der Daumen sofort die Kurs-App",
      "fr": "Réflexe des micro-pauses — Ouvrir les cours machinalement à chaque feu rouge ou ascenseur"
    },
    {
      "id": "ping_hijack",
      "en": "Alert-Ping Hijack — Whale-alert, liquidation, and +/-3% push notifications breaking deep work",
      "ko": "알림 핑 납치 — 고래 이동·급등락 푸시 알림이 업무 몰입을 수시로 끊음",
      "zh": "推送劫持专注 — 巨鲸异动和 3% 波动提醒不断打断深度工作",
      "ja": "通知ピンによる分断 — クジラ通知や3%変動アラートが深い集中を何度も断ち切る",
      "es": "Secuestro por alertas — Notificaciones de ballenas, liquidaciones o ±3% rompiendo el trabajo profundo",
      "pt": "Sequestro por alertas — Notificações de baleias, liquidações e ±3% quebrando o foco profundo",
      "de": "Alarm-Unterbrechungen — Whale-Alerts und 3%-Pings zerreißen jede Tiefenarbeit",
      "fr": "Détournement par alertes — Les notifications de baleines et de ±3 % brisent votre focus"
    },
    {
      "id": "wake_sleep_bookend",
      "en": "Pillow Bookend — Checking prices within 60 seconds of waking and right before closing your eyes",
      "ko": "기상·취침 시세 샌드위치 — 눈 뜨자마자 1분 내, 눈 감기 직전 마지막 화면이 차트임",
      "zh": "早晚枕边盯盘 — 睁眼 60 秒内和闭眼前最后一秒看的都是价格",
      "ja": "起床・就寝の価格サンドイッチ — 起きて60秒以内と寝る直前の画面がいつもチャート",
      "es": "Extremos en la almohada — Revisar precios a los 60 s de despertar y justo antes de cerrar los ojos",
      "pt": "Abertura e fechamento na cama — Checar preços 60s após acordar e logo antes de fechar os olhos",
      "de": "Kissen-Buchstützen — Erster Blick binnen 60s nach dem Aufwachen und letzter vor dem Schlaf",
      "fr": "Encadrement au lit — Regarder les prix 60s après le réveil et juste avant de dormir"
    },
    {
      "id": "mood_coupling",
      "en": "Mood Coupling — A tiny +/-2% random wick instantly flipping your tone with friends or family",
      "ko": "기분 실시간 연동 — 의미 없는 ±2% 움직임에도 가족·친구에게 내 말투가 바뀜",
      "zh": "情绪实时绑定 — 随机 ±2% 波动就能瞬间改变你对家人的语气",
      "ja": "気分のリアルタイム連動 — 意味のない±2%の揺れで家族や友人への口調が変わる",
      "es": "Acoplamiento del ánimo — Un movimiento azaroso del ±2% cambia al instante tu tono con familia o amigos",
      "pt": "Humor acoplado — Um pavio aleatório de ±2% muda na hora seu tom com amigos e família",
      "de": "Stimmungs-Kopplung — Ein zufälliger ±2%-Ausschlag kippt sofort deine Laune im Alltag",
      "fr": "Couplage émotionnel — Un bruit de ±2 % change instantanément votre humeur avec vos proches"
    },
    {
      "id": "zero_action_checks",
      "en": "Zero-Action Refreshing — Checking 30+ times a day even when you have zero plan to act",
      "ko": "무행동 새로고침 — 어차피 매매할 계획이 없는데도 하루 30번 넘게 새로고침함",
      "zh": "无操作空刷 — 明明毫无操作计划，一天仍机械刷新 30 次以上",
      "ja": "行動なきリロード — 売買する予定もないのに1日30回以上更新ボタンを押す",
      "es": "Refrescos sin acción — Mirar más de 30 veces al día aun sin ningún plan real de operar",
      "pt": "Atualizações sem ação — Checar 30+ vezes ao dia mesmo sem nenhum plano de agir",
      "de": "Aktionsloses Aktualisieren — 30× täglich nachsehen, obwohl überhaupt kein Handeln geplant ist",
      "fr": "Rafraîchissement à vide — Vérifier 30 fois par jour sans aucun plan d’action"
    }
  ];
  var TIERS = {
    "low": {
      "enT": "High 24/7 Ticker Compulsion — Delete Home-Screen Widgets & Set a 2-Window Rule",
      "enD": "Continuous micro-checking triggers constant context-switching penalties (~15–23 minutes per interruption) while adding zero edge to calm judgment.",
      "enS": "\"Checking the price 40 times does not move the chart—it only taxes my focus and mood. Twice a day is plenty.\"",
      "enL": [
        "Disable all +/-% price and whale-alert push notifications right now.",
        "Remove ticker widgets from your lock screen and move the app to page 3.",
        "Pick two fixed 5-minute check windows (e.g., 12:30 PM and 7:30 PM)."
      ],
      "koT": "강한 24시간 시세 강박 — 홈 화면 위젯을 지우고 하루 2회 창구 룰을 거세요",
      "koD": "수시로 시세를 확인하는 습관은 매번 15~23분의 주의력 전환 비용을 부과하면서도 판단의 질은 전혀 높이지 못합니다.",
      "koS": "\"하루 40번 새로고침해도 차트는 바뀌지 않고 내 집중력과 기분만 깎인다. 하루 두 번이면 충분하다.\"",
      "koL": [
        "지금 즉시 ±% 급등락 및 고래 이동 푸시 알림을 모두 끄세요.",
        "잠금·홈 화면 시세 위젯을 삭제하고 앱을 3페이지 폴더로 옮기세요.",
        "하루 고정 2회(예: 낮 12:30, 저녁 7:30) 5분 확인 창구만 지정하세요."
      ],
      "zhT": "高频 24/7 行情强迫 — 删除主屏组件并启用每日两次查看窗",
      "zhD": "高频微查看每次都会带来 15–23 分钟的注意力切换损耗，却对冷静判断毫无增益。",
      "zhS": "“一天刷新 40 次改变不了行情，只会透支我的专注与心情。一天看两次足够了。”",
      "zhL": [
        "立即关闭所有涨跌幅与巨鲸异动推送通知。",
        "移除锁屏和主屏行情小组件，把应用移到第三屏文件夹。",
        "固定每天两次 5 分钟查看窗（如 12:30 与 19:30）。"
      ],
      "jaT": "強い24時間チャート依存 — ウィジェット削除と1日2回ルールを今すぐ導入",
      "jaD": "頻繁な価格確認は毎回15〜23分の集中ロスを生むだけで、判断の質は一切上がりません。",
      "jaS": "「1日40回更新してもチャートは動かず、自分の集中と機嫌だけが削れる。1日2回で十分だ。」",
      "jaL": [
        "価格変動・クジラ通知のプッシュを今すぐ全オフにする。",
        "ロック画面のウィジェットを外しアプリを3ページ目のフォルダへ移す。",
        "1日2回の5分枠（例：12:30と19:30）だけに固定する。"
      ],
      "esT": "Compulsión alta de ticker 24/7 — Borra widgets y fija regla de 2 ventanas",
      "esD": "Las microrevisiones continuas generan costos constantes de cambio de contexto (~15–23 min por interrupción) sin aportar ventaja real.",
      "esS": "\"Mirar el precio 40 veces no mueve el gráfico; solo cobra impuesto a mi foco y ánimo. Dos veces al día sobra.\"",
      "esL": [
        "Desactiva ya todas las alertas push de porcentaje ±% y ballenas.",
        "Quita los widgets de la pantalla de bloqueo y manda la app a la página 3.",
        "Fija dos ventanas exactas de 5 minutos (ej. 12:30 y 19:30)."
      ],
      "ptT": "Compulsão alta de ticker 24/7 — Apague widgets e defina regra de 2 janelas",
      "ptD": "Microchecagens contínuas cobram pedágio constante de troca de contexto (~15–23 minutos por interrupção) sem melhorar seu julgamento.",
      "ptS": "\"Checar o preço 40 vezes não move o gráfico — só taxa meu foco e humor. Duas vezes ao dia basta.\"",
      "ptL": [
        "Desative agora todos os pushs de variação ±% e alertas de baleias.",
        "Remova widgets da tela de bloqueio e jogue o app para a página 3.",
        "Escolha duas janelas fixas de 5 minutos (ex.: 12h30 e 19h30)."
      ],
      "deT": "Starker 24/7-Ticker-Zwang — Widgets löschen & 2-Fenster-Regel aktivieren",
      "deD": "Dauerhaftes Kurz-Prüfen kostet jedes Mal 15–23 Minuten Fokus-Wechselzeit ohne jeden Mehrwert.",
      "deS": "„40× Aktualisieren bewegt keinen Kurs – es kostet nur Fokus und Laune. Zweimal täglich reicht.“",
      "deL": [
        "Alle Kurs- und Whale-Alert-Push-Nachrichten sofort deaktivieren.",
        "Widgets vom Sperrbildschirm entfernen und die App auf Seite 3 verschieben.",
        "Zwei feste 5-Minuten-Fenster (z. B. 12:30 & 19:30 Uhr) festlegen."
      ],
      "frT": "Compulsion 24/7 forte — Supprimez les widgets et passez à 2 créneaux fixes",
      "frD": "Les micro-vérifications infligent 15 à 23 minutes de perte de focus chacune sans améliorer la lucidité.",
      "frS": "« Rafraîchir 40 fois ne bouge pas le cours, cela taxe seulement mon focus. Deux fois par jour suffisent. »",
      "frL": [
        "Désactivez immédiatement toutes les alertes push de prix et baleines.",
        "Retirez les widgets et déplacez l’application sur la page 3.",
        "Fixez deux créneaux de 5 minutes (ex. 12h30 et 19h30)."
      ]
    },
    "mid": {
      "enT": "Moderate Check Drift — Add a 1-Tap Friction Barrier During Work Hours",
      "enD": "A tiny friction step (logging out on mobile or hiding widgets) breaks 80% of autopilot checks effortlessly.",
      "enS": "\"My deep-work hours belong to my craft, not to random 5-minute candles.\"",
      "enL": [
        "Turn on Focus/Do-Not-Disturb during morning work blocks.",
        "Keep your phone charging out of arm’s reach overnight.",
        "Swap the micro-pause unlock for 2 deep breaths."
      ],
      "koT": "중간 수준 확인 습관 — 업무 시간 1단계 마찰 장벽만 추가하세요",
      "koD": "모바일 위젯 숨기기나 로그아웃 같은 작은 마찰 하나만으로 자동 확인의 80%가 사라집니다.",
      "koS": "\"나의 몰입 시간은 5분봉 소음이 아니라 내 일과 삶에 속한다.\"",
      "koL": [
        "오전 집중 블록 동안 방해금지 모드를 켜 두세요.",
        "밤에는 스마트폰을 침대에서 팔이 닿지 않는 곳에서 충전하세요.",
        "틈새 시간 폰 확인을 깊은 호흡 2회로 바꿔 보세요."
      ],
      "zhT": "中度看盘漂移 — 工作时段加一层轻量阻力即可见效",
      "zhD": "隐藏小组件或退出登录这一步微阻力，就能轻松消掉 80% 的无意识点开。",
      "zhS": "“我的深度工作时间属于我的成长，而不是随机的五分钟K线。”",
      "zhL": [
        "上午专注时段开启勿扰模式。",
        "夜间把手机放在床边够不到的位置充电。",
        "把等电梯时的解锁反射换成两次深呼吸。"
      ],
      "jaT": "中程度のチェック癖 — 仕事時間帯にひと手間の摩擦を加えるだけで改善",
      "jaD": "ウィジェット非表示やログアウトのひと手間で無意識チェックの8割が止まります。",
      "jaS": "「集中時間はランダムな5分足ではなく、自分の仕事と人生のもの。」",
      "jaL": [
        "午前の集中ブロック中は集中モードをオンにする。",
        "夜はスマホをベッドから離して充電する。",
        "すきま時間の画面確認を深呼吸2回に置き換える。"
      ],
      "esT": "Desvío moderado — Añade 1 barrera de fricción en horas laborales",
      "esD": "Un pequeño paso de fricción (cerrar sesión en el móvil u ocultar widgets) corta 80% de los vistazos automáticos.",
      "esS": "\"Mis horas de concentración pertenecen a mi oficio, no a velas aleatorias de 5 minutos.\"",
      "esL": [
        "Activa Modo Enfoque / No Molestar en tus bloques de trabajo de la mañana.",
        "Deja cargando el móvil fuera del alcance de la mano por la noche.",
        "Cambia el desbloqueo automático por 2 respiraciones profundas."
      ],
      "ptT": "Desvio moderado — Adicione barreira de 1 passo no horário de trabalho",
      "ptD": "Uma pequena fricção (deslogar no celular ou esconder widgets) elimina 80% das checagens automáticas.",
      "ptS": "\"Minhas horas de trabalho profundo pertencem ao meu ofício, não a candles aleatórios de 5 minutos.\"",
      "ptL": [
        "Ligue Modo Foco / Não Perturbe nos blocos da manhã.",
        "Deixe o celular carregando fora do alcance à noite.",
        "Troque a olhadinha na micropausa por 2 respirações fundas."
      ],
      "deT": "Mittlerer Check-Drift — Eine kleine Reibungshürde im Arbeitstag setzen",
      "deD": "Ein kleiner Reibungsschritt (Widget ausblenden) stoppt 80 % der Autopilot-Checks.",
      "deS": "„Meine Fokusstunden gehören meiner Arbeit, nicht zufälligen 5-Minuten-Kerzen.“",
      "deL": [
        "Vormittags den Fokus-/Nicht-stören-Modus einschalten.",
        "Das Handy nachts außer Reichweite laden.",
        "Den Ampel-Reflex durch zwei ruhige Atemzüge ersetzen."
      ],
      "frT": "Dérive modérée — Ajoutez une friction légère durant les heures de travail",
      "frD": "Une micro-friction (masquer le widget) coupe 80 % des consultations automatiques.",
      "frS": "« Mes heures de travail profond m’appartiennent, pas aux bougies de 5 minutes. »",
      "frL": [
        "Activez Ne pas déranger durant vos blocs de travail du matin.",
        "Chargez votre téléphone hors de portée la nuit.",
        "Remplacez le réflexe de déverrouillage par deux respirations lentes."
      ]
    },
    "high": {
      "enT": "Protected Focus — Calm Digital Boundaries Intact",
      "enD": "Your attention stays anchored in real life rather than 24/7 ticker noise.",
      "enS": "\"Attention is my scarcest asset; I spend it intentionally.\"",
      "enL": [
        "Keep non-urgent financial alerts permanently muted.",
        "Maintain your phone-free first 30 minutes each morning.",
        "Share this focus habit during high-volatility weeks."
      ],
      "koT": "탄탄한 주의력 경계 — 24시간 소음에 휘둘리지 않는 상태",
      "koD": "주의력이 24시간 시세 소음이 아니라 현실의 삶과 일에 단단히 놓여 있습니다.",
      "koS": "\"주의력은 나의 가장 귀한 자산이며, 내가 의도한 곳에만 쓴다.\"",
      "koL": [
        "비긴급 시세 알림은 계속 꺼 둔 상태를 유지하세요.",
        "아침 기상 후 첫 30분 무스크린 습관을 이어가세요.",
        "시장 변동성이 큰 주간에도 현재 루틴을 지켜 내세요."
      ],
      "zhT": "专注力保护良好 — 远离 24/7 行情噪音干扰",
      "zhD": "你的注意力稳稳扎根在现实生活而非全天候行情噪音里。",
      "zhS": "“注意力是我最稀缺的资产，我只把它花在值得的事上。”",
      "zhL": [
        "保持非紧急行情推送永久静音。",
        "坚持早晨起床前 30 分钟不看行情。",
        "在高波动周里继续守护这份定力。"
      ],
      "jaT": "守られた集中力 — 24時間ノイズに振り回されない状態",
      "jaD": "注意力が価格ノイズではなく現実の生活と仕事にしっかり根づいています。",
      "jaS": "「注意力は最も希少な資産。意図した場所にだけ使う。」",
      "jaL": [
        "不要な価格アラートはずっとオフのまま維持する。",
        "朝起きて30分間スマホを見ない習慣を続ける。",
        "相場が荒れる週も今のペースを守り抜く。"
      ],
      "esT": "Enfoque protegido — Límites digitales serenos intactos",
      "esD": "Tu atención permanece anclada en la vida real y no en ruido continuo 24/7.",
      "esS": "\"La atención es mi recurso más escaso; la invierto con intención.\"",
      "esL": [
        "Mantén permanentemente silenciadas alertas no urgentes.",
        "Conserva tus primeros 30 minutos matutinos libres de teléfono.",
        "Comparte este hábito en semanas de alta volatilidad."
      ],
      "ptT": "Foco protegido — Limites digitais calmos intactos",
      "ptD": "Sua atenção permanece ancorada na vida real em vez de ruído 24/7.",
      "ptS": "\"Atenção é meu bem mais escasso; eu gasto com intenção.\"",
      "ptL": [
        "Mantenha alertas financeiros não urgentes silenciados.",
        "Preserve seus primeiros 30 minutos da manhã sem celular.",
        "Compartilhe esse hábito em semanas mais turbulentas."
      ],
      "deT": "Geschützter Fokus — Ruhige digitale Grenzen aktiv",
      "deD": "Deine Aufmerksamkeit ruht im echten Leben statt im 24/7-Kursrauschen.",
      "deS": "„Aufmerksamkeit ist mein knappstes Gut – ich setze sie bewusst ein.“",
      "deL": [
        "Unwichtige Kursalarme dauerhaft stumm lassen.",
        "Die ersten 30 Minuten am Morgen bildschirmfrei halten.",
        "Diese Ruhe auch in volatilen Wochen beibehalten."
      ],
      "frT": "Focus protégé — Limites numériques calmes intactes",
      "frD": "Votre attention reste ancrée dans la vraie vie plutôt que dans les cours 24/7.",
      "frS": "« L’attention est ma ressource la plus rare ; je la dépense avec intention. »",
      "frL": [
        "Gardez les alertes non urgentes désactivées.",
        "Préservez vos 30 premières minutes sans écran le matin.",
        "Conservez cette discipline durant les semaines agitées."
      ]
    }
  };
  var UI = {
  "en": {
    "title": "24/7 Crypto Ticker & Whale-Alert Doomcheck Stopper | DopaBrain",
    "metaDesc": "Unlocking your phone every 6 minutes to check 24/7 price tickers, funding rates, and whale alerts? Quantify your attention tax and build a calm check-in schedule locally.",
    "kicker": "ATTENTION PSYCHOLOGY • 24/7 TICKER & ALERT COMPULSION STOPPER",
    "heroTitle": "24/7 Crypto Ticker & Whale-Alert Doomcheck Stopper",
    "heroLead": "Unlocking your phone every 6 minutes to check 24/7 price tickers, funding rates, and whale alerts? Quantify your attention tax and build a calm check-in schedule locally.",
    "chip1": "5 Impulse Signals",
    "chip2": "90s–15m Cool-Off Lock",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • MEASURE YOUR 24/7 TICKER COMPULSION (1 = FREE, 5 = COMPULSIVE)",
    "step1Title": "How tightly are 24/7 price widgets and alert pings fragmenting your day and night?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: My 1-line calm boundary note (100% local, never uploaded):",
    "ctaBtn": "Build My Ticker-Detox Boundary",
    "resultBadge": "STEP 2 • YOUR BEHAVIORAL COOL-OFF PROTOCOL",
    "noteTitle": "My Calm Boundary Note",
    "meterLabel": "Rational Composure Index",
    "scriptTitle": "1-Sentence Grounding Script",
    "stepsTitle": "3 Immediate Calm Moves",
    "stickyTitle": "Is 24/7 price checking draining your focus?",
    "stickySub": "Free 2-min 5-axis Stress Check",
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
    "discText": "This interactive workspace is an educational behavioral-psychology self-reflection tool, not financial advice, clinical diagnosis, or medical treatment.",
    "privacy": "Privacy Policy",
    "terms": "Terms",
    "copied": "Plan script copied!",
    "shared": "Tool link copied!",
    "savedCard": "1080×1920 PNG Summary Card saved!"
  },
  "ko": {
    "title": "24시간 시세·고래 알림 중독 끊기 | DopaBrain",
    "metaDesc": "6분마다 시세 앱과 고래 알림을 열어보는 주의력 분산을 진단하고 하루 1~2회 확인 루틴으로 전환합니다.",
    "kicker": "주의력 심리 · 24시간 시세·고래 알림 무한 확인 습관 브레이커",
    "heroTitle": "24시간 시세·고래 알림 중독 끊기",
    "heroLead": "6분마다 시세 앱과 고래 알림을 열어보는 주의력 분산을 진단하고 하루 1~2회 확인 루틴으로 전환합니다.",
    "chip1": "5가지 충동 신호",
    "chip2": "90초~15분 쿨다운 락",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 24시간 시세·알림 강박 점검 (1 = 여유, 5 = 강박)",
    "step1Title": "24시간 시세 위젯과 알림이 낮의 집중력과 밤의 잠을 얼마나 쪼개고 있나요?",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
    "inputLabel": "선택: 나만의 냉각 원칙 메모 1줄 (100% 로컬 비공개):",
    "ctaBtn": "시세 무한 확인 차단 플랜 생성",
    "resultBadge": "2단계 • 행동심리 기반 쿨오프 프로토콜",
    "noteTitle": "나의 냉각 원칙 메모",
    "meterLabel": "이성적 평정심 지수",
    "scriptTitle": "충동을 끊는 1문장 스크립트",
    "stepsTitle": "지금 바로 실행할 3가지 행동",
    "stickyTitle": "24시간 시세·고래 알림 확인이 집중력을 갉아먹나요?",
    "stickySub": "무료 2분 5영역 스트레스 체크",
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
    "discText": "본 인터랙티브 도구는 교육용 행동심리 자기성찰 도구이며 투자 자문, 임상 진단 또는 의학적 치료가 아닙니다.",
    "privacy": "개인정보처리방침",
    "terms": "이용약관",
    "copied": "맞춤 문장을 복사했습니다!",
    "shared": "도구 링크를 복사했습니다!",
    "savedCard": "1080×1920 요약 카드를 저장했습니다!"
  },
  "zh": {
    "title": "24小时行情与巨鲸提醒刷屏戒断器 | DopaBrain",
    "metaDesc": "量化每隔几分钟刷一次价格与推送的注意力损耗，建立每天固定时段查看边界。",
    "heroTitle": "24小时行情与巨鲸提醒刷屏戒断器",
    "heroLead": "量化每隔几分钟刷一次价格与推送的注意力损耗，建立每天固定时段查看边界。",
    "step1Title": "24小时行情与巨鲸提醒刷屏戒断器",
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
    "title": "24時間チャート・クジラ通知チェック依存ストッパー | DopaBrain",
    "metaDesc": "数分おきに価格アプリを開く注意力コストを可視化し、1日1〜2回の確認習慣へ整えます。",
    "heroTitle": "24時間チャート・クジラ通知チェック依存ストッパー",
    "heroLead": "数分おきに価格アプリを開く注意力コストを可視化し、1日1〜2回の確認習慣へ整えます。",
    "step1Title": "24時間チャート・クジラ通知チェック依存ストッパー",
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
    "title": "Freno de Revisión Compulsiva de Precios 24/7 | DopaBrain",
    "metaDesc": "Cuantifica la pérdida de enfoque por alertas constantes y fija horarios sanos de consulta.",
    "heroTitle": "Freno de Revisión Compulsiva de Precios 24/7",
    "heroLead": "Cuantifica la pérdida de enfoque por alertas constantes y fija horarios sanos de consulta.",
    "step1Title": "Freno de Revisión Compulsiva de Precios 24/7",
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
    "title": "Freio de Checagem Compulsiva de Cotações 24/7 | DopaBrain",
    "metaDesc": "Meça o custo mental de alertas constantes e crie janelas calmas de consulta.",
    "heroTitle": "Freio de Checagem Compulsiva de Cotações 24/7",
    "heroLead": "Meça o custo mental de alertas constantes e crie janelas calmas de consulta.",
    "step1Title": "Freio de Checagem Compulsiva de Cotações 24/7",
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
    "title": "24/7-Ticker- & Whale-Alert-Check-Stopper | DopaBrain",
    "metaDesc": "Messe deinen Fokusverlust durch Dauer-Kurschecks und plane ruhige Prüffenster.",
    "heroTitle": "24/7-Ticker- & Whale-Alert-Check-Stopper",
    "heroLead": "Messe deinen Fokusverlust durch Dauer-Kurschecks und plane ruhige Prüffenster.",
    "step1Title": "24/7-Ticker- & Whale-Alert-Check-Stopper",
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
    "title": "Coupe-Circuit Consultation 24/7 des Cours & Alertes | DopaBrain",
    "metaDesc": "Mesurez la taxe attentionnelle des alertes continues et fixez des créneaux calmes.",
    "heroTitle": "Coupe-Circuit Consultation 24/7 des Cours & Alertes",
    "heroLead": "Mesurez la taxe attentionnelle des alertes continues et fixez des créneaux calmes.",
    "step1Title": "Coupe-Circuit Consultation 24/7 des Cours & Alertes",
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
    "title": "Стоп-кран проверок котировок и алертов 24/7 | DopaBrain",
    "metaDesc": "Оцените потерю фокуса от постоянных уведомлений и задайте спокойное расписание.",
    "heroTitle": "Стоп-кран проверок котировок и алертов 24/7",
    "heroLead": "Оцените потерю фокуса от постоянных уведомлений и задайте спокойное расписание.",
    "step1Title": "Стоп-кран проверок котировок и алертов 24/7",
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
    "title": "24/7 टिकर व व्हेल-अलर्ट चेक स्टॉपर | DopaBrain",
    "metaDesc": "बार-बार भाव देखने की ध्यान-क्षति मापें और शांत समय-सीमा तय करें।",
    "heroTitle": "24/7 टिकर व व्हेल-अलर्ट चेक स्टॉपर",
    "heroLead": "बार-बार भाव देखने की ध्यान-क्षति मापें और शांत समय-सीमा तय करें।",
    "step1Title": "24/7 टिकर व व्हेल-अलर्ट चेक स्टॉपर",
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
    "title": "Penghenti Cek Harga & Alert 24/7 | DopaBrain",
    "metaDesc": "Ukur beban fokus akibat cek grafik terus-menerus dan atur jadwal tenang harian.",
    "heroTitle": "Penghenti Cek Harga & Alert 24/7",
    "heroLead": "Ukur beban fokus akibat cek grafik terus-menerus dan atur jadwal tenang harian.",
    "step1Title": "Penghenti Cek Harga & Alert 24/7",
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
    "title": "7/24 Fiyat ve Balina Uyarısı Kontrol Durdurucu | DopaBrain",
    "metaDesc": "Sürekli grafik bakmanın dikkat maliyetini ölçün ve sakin kontrol saatleri belirleyin.",
    "heroTitle": "7/24 Fiyat ve Balina Uyarısı Kontrol Durdurucu",
    "heroLead": "Sürekli grafik bakmanın dikkat maliyetini ölçün ve sakin kontrol saatleri belirleyin.",
    "step1Title": "7/24 Fiyat ve Balina Uyarısı Kontrol Durdurucu",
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
      window.gtag('event', "whale_doomcheck_stopper_complete", { tool_slug: "crypto-whale-alert-doomcheck-stopper", result_band: band, locale: state.lang });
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
      var shareUrl = "https://dopabrain.com/portal/tools/crypto-whale-alert-doomcheck-stopper.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute(); var lk = locKey();
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "crypto-whale-alert-doomcheck-stopper", filename: "dopabrain-crypto-whale-alert-doomcheck-stopper-card.png",
        badge: "ATTENTION PSYCHOLOGY • 24/7 TICKER & ALERT COMPULSION STOPPER", headline: res.tier[lk + 'T'] || res.tier.enT,
        subtitle: t('meterLabel') + ': ' + res.pct + '%',
        metrics: [{ label: 'Index', value: res.pct + '%' }, { label: 'Mode', value: res.band.toUpperCase() }],
        quote: res.tier[lk + 'S'] || res.tier.enS, accent: "#0ea5e9", accent2: "#6366f1"
      });
      showToast(t('savedCard'));
    });
    window.i18n = { getLanguage: function () { return state.lang; }, setLanguage: function (l) { if (SUPPORTED.indexOf(l) !== -1) { state.lang = l; applyI18n(); } }, t: t };
    applyI18n();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();