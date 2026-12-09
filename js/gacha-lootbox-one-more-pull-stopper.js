/* Gacha & Lootbox "One More Pull" Sunk-Cost Stopper — 100% Browser-Local, 6-Lang Native Interactive + 12-Lang Chrome, XSS-safe (textContent only) */
(function () {
  'use strict';
  var STORAGE_KEY = "dopabrain_gacha_stopper_v1";
  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var AXES = [
    {
      "id": "pity_sunk_cost",
      "en": "Pity-Counter Sunk Cost — Thinking \"I already spent 60 pulls, stopping now wastes all of them\"",
      "ko": "천장 스택 매몰비용 — \"이미 60번 돌렸는데 지금 멈추면 다 버리는 기분\"",
      "zh": "保底进度沉没成本 — 觉得“都垫了 60 抽了，现在停手前面全白费”",
      "ja": "天井カウントのサンクコスト — 「もう60連したから今やめたら全部無駄」と感じる",
      "es": "Costo hundido de \"pity\" — Pensar \"ya gasté 60 tiradas, parar ahora desperdicia todo lo anterior\"",
      "pt": "Custo afundado do \"pity\" — Pensar \"já gastei 60 giros, parar agora joga tudo fora\"",
      "de": "Pity-Counter-Sunk-Cost — „Ich bin schon bei 60 Pulls, jetzt aufzuhören wäre Verschwendung“",
      "fr": "Coût irrécupérable du compteur — « J’ai déjà fait 60 tirages, arrêter serait tout gâcher »"
    },
    {
      "id": "banner_fomo",
      "en": "Limited-Banner FOMO — Artificial countdown timers creating panic that the item is gone forever",
      "ko": "한정 배너 FOMO — 마감 카운트다운 때문에 놓치면 영영 못 얻을 것 같은 조급함",
      "zh": "限定卡池倒计时 FOMO — 人工限时倒计时制造“错过再无”的紧迫焦虑",
      "ja": "限定バナーFOMO — 終了カウントダウンで今引かないと永遠に手に入らないと焦る",
      "es": "FOMO de banner limitado — Cuentas regresivas artificiales creando pánico de que no volverá jamás",
      "pt": "FOMO de banner limitado — Contagens regressivas artificiais gerando pânico de perder para sempre",
      "de": "Limitierter-Banner-FOMO — Künstliche Countdowns erzeugen Panik, etwas für immer zu verpassen",
      "fr": "FOMO de bannière limitée — Compte à rebours artificiel donnant peur de tout rater"
    },
    {
      "id": "currency_obfuscation",
      "en": "Virtual-Gem Abstraction — Gems/tickets hiding how much real money is leaving your bank card",
      "ko": "가상 재화 착시 — 보석·티켓 단위가 실제 현금 지출 감각을 무디게 만듦",
      "zh": "虚拟代币麻痹 — 钻石和抽卡券模糊了银行卡真实扣款的痛感",
      "ja": "仮想通貨による金銭感覚麻痺 — 石やチケット表記で実際の出費額が見えにくい",
      "es": "Cortina de gemas virtuales — Gemas y boletos ocultando cuánto dinero real sale de tu tarjeta",
      "pt": "Cortina de gemas virtuais — Gemas e tickets escondendo quanto dinheiro real sai do cartão",
      "de": "Virtuelle-Währungs-Nebel — Kristalle/Tickets verschleiern den echten Euro-Betrag",
      "fr": "Brouillard des gemmes virtuelles — Les gemmes masquent le vrai montant en euros"
    },
    {
      "id": "near_miss_rush",
      "en": "Near-Miss Animation Rush — Flashing gold animations making you feel a win is \"due next\"",
      "ko": "근접 실패 연출 흥분 — 화려한 뽑기 연출과 아슬아슬한 빗나감에 다음엔 꼭 뜰 것 같음",
      "zh": "差一点动画刺激 — 闪光特效和擦肩而过让你觉得“下一发肯定出金”",
      "ja": "ニアミス演出の興奮 — 派手な演出であと一歩の感覚が「次こそ出る」と錯覚させる",
      "es": "Subidón de \"casi premio\" — Destellos dorados haciéndote sentir que el premio \"ya toca\"",
      "pt": "Adrenalina do \"quase\" — Animações douradas fazendo parecer que a vitória \"está logo ali\"",
      "de": "Near-Miss-Effekt — Glitzer-Animationen suggerieren, der Treffer sei „jetzt fällig“",
      "fr": "Effet presque-gagné — Les animations donnent l’illusion que le gros lot arrive au prochain"
    },
    {
      "id": "post_pull_emptiness",
      "en": "5-Minute Post-Pull Crash — Knowing the thrill fades minutes after getting the digital item",
      "ko": "획득 5분 뒤 현타 — 막상 뽑고 나면 5분 만에 흥분이 식고 결제 내역만 남는 걸 앎",
      "zh": "出货五分钟空虚 — 清楚抽到虚拟物品五分钟后兴奋就会消退，只剩账单",
      "ja": "獲得5分後の虚無感 — 当てても数分で興奮が冷め、明細だけが残ると知っている",
      "es": "Bajón a los 5 minutos — Saber que la emoción se esfuma minutos después de obtener el ítem digital",
      "pt": "Vazio em 5 minutos — Saber que a empolgação evapora minutos depois de ganhar o item digital",
      "de": "5-Minuten-Leere danach — Wissen, dass der Kick Minuten nach dem Item verfliegt",
      "fr": "Vide après 5 minutes — Savoir que l’euphorie retombe vite en laissant la facture"
    }
  ];
  var TIERS = {
    "low": {
      "enT": "Strong Near-Miss Trap — Close the Store & Convert Gems Back Into Real Money",
      "enD": "Gacha systems combine variable-ratio rewards, artificial scarcity, and virtual currency abstraction—precisely engineered to override calm spending limits.",
      "enS": "\"The banner will rerun, and my real-world money buys real-world freedom. I am closing the shop right now.\"",
      "enL": [
        "Force-close the game and start the 5-minute cool-off lock above.",
        "Remove saved one-tap payment cards from your app store settings.",
        "Translate the top-up cost into something real (a great dinner, book, or savings transfer)."
      ],
      "koT": "강한 근접실패·천장 함정 — 상점을 닫고 가상 재화를 실제 현금으로 환산해 보세요",
      "koD": "가챠 시스템은 불규칙 보상, 인위적 마감 타이머, 가상 재화 단위를 결합해 이성적 예산 감각을 흐리도록 설계되어 있습니다. 지금 멈추는 것이 가장 현명한 승리입니다.",
      "koS": "\"배너는 언젠가 복각하지만 내 현실의 돈은 내 자유를 산다. 지금 당장 상점 창을 닫는다.\"",
      "koL": [
        "게임을 종료하고 위 5분 쿨다운 타이머를 켜세요.",
        "앱스토어에서 원탭 자동결제 카드 등록을 해제해 마찰을 만드세요.",
        "추가 결제 금액으로 현실에서 살 수 있는 멋진 식사나 저축을 떠올려 보세요."
      ],
      "zhT": "强保底与差一点陷阱 — 立刻关闭商城，把钻石换算回真实账单",
      "zhD": "抽卡机制结合了随机奖励、人工稀缺倒计时与虚拟货币抽象，专门用来削弱冷静预算感。现在关掉页面就是真正的赢。",
      "zhS": "“卡池总会复刻，而我的真金白银买的是现实自由。我现在就关掉充值页。”",
      "zhL": [
        "立刻关闭游戏并启动上方 5 分钟冷静锁。",
        "在应用商店移除免密一键支付，增加理性缓冲。",
        "把这笔充值金额换算成一顿大餐、好书或真实储蓄。"
      ],
      "jaT": "強い天井・ニアミスの罠 — ショップを閉じ、石を現実の金額へ換算する",
      "jaD": "ガチャ設計はランダム報酬・人工的希少性・仮想通貨表記を組み合わせて予算感覚を鈍らせます。今画面を閉じるのが一番賢い勝利です。",
      "jaS": "「限定はいつか復刻するが、現実のお金は自分の自由を守る。今すぐショップを閉じる。」",
      "jaL": [
        "ゲームを落とし上の5分クールダウンを開始する。",
        "ストアのワンタップ決済を外して物理的なクッションを作る。",
        "課金額で買える現実の美味しい食事や貯金へ換算してみる。"
      ],
      "esT": "Trampa fuerte del \"casi premio\" — Cierra la tienda y convierte gemas en dinero real",
      "esD": "Los sistemas gacha combinan recompensas variables, escasez artificial y moneda virtual, diseñados exactamente para saltar límites tranquilos de gasto.",
      "esS": "\"El banner volverá, y mi dinero real compra libertad en el mundo real. Cierro la tienda ahora mismo.\"",
      "esL": [
        "Fuerza el cierre del juego e inicia el bloqueo de enfriamiento de 5 minutos arriba.",
        "Elimina tarjetas guardadas con pago en un toque en tu tienda de aplicaciones.",
        "Traduce el costo de la recarga en algo real (una buena cena, libro o ahorro)."
      ],
      "ptT": "Armadilha forte do \"quase ganho\" — Feche a loja e reconverta gemas em dinheiro real",
      "ptD": "Sistemas gacha combinam recompensas variáveis, escassez artificial e abstração por moeda virtual — desenhados para atropelar limites calmos de gasto.",
      "ptS": "\"O banner volta depois, e meu dinheiro real compra liberdade no mundo real. Estou fechando a loja agora.\"",
      "ptL": [
        "Force o fechamento do jogo e ative a trava de 5 minutos acima.",
        "Remova cartões salvos de pagamento em 1 toque na loja de aplicativos.",
        "Converta o valor da recarga em algo real (um bom jantar, livro ou reserva financeira)."
      ],
      "deT": "Starke Near-Miss-Falle — Shop schließen & Gems sofort in echte Euro umrechnen",
      "deD": "Gacha-Systeme kombinieren Zufallsbelohnungen, künstliche Verknappung und Spielwährung gezielt gegen ruhige Budgets. Jetzt schließen ist ein echter Sieg.",
      "deS": "„Der Banner kommt wieder – mein echtes Geld kauft mir echte Freiheit. Ich schließe den Shop jetzt.“",
      "deL": [
        "Spiel schließen und den 5-Minuten-Cooldown oben starten.",
        "One-Tap-Zahlungskarten aus dem App-Store entfernen.",
        "Den Betrag in etwas Echtes umrechnen (gutes Essen, Buch, Rücklage)."
      ],
      "frT": "Piège fort du presque-gagné — Fermez la boutique et reconvertissez les gemmes en euros réels",
      "frD": "Les mécaniques gacha combinent hasard, rareté artificielle et monnaie virtuelle pour contourner votre budget. Fermer maintenant est votre meilleure victoire.",
      "frS": "« La bannière reviendra ; mon argent réel achète ma liberté réelle. Je ferme la boutique maintenant. »",
      "frL": [
        "Fermez le jeu et lancez le verrou de 5 minutes ci-dessus.",
        "Supprimez le paiement en un clic dans le store.",
        "Traduisez ce montant en plaisir réel (bon restaurant, livre ou épargne)."
      ]
    },
    "mid": {
      "enT": "Rising Banner Pull — Apply a Hard 24-Hour Rule Before Any Top-Up",
      "enD": "Enjoy the free game loop without letting FOMO timers speed up your wallet.",
      "enS": "\"Free-to-play patience beats impulse top-ups every month.\"",
      "enL": [
        "Mute pull-bragging Discord/Reddit channels during banner week.",
        "Set a strict $0 or fixed monthly cap written down offline.",
        "Play for 15 minutes with zero visits to the store tab."
      ],
      "koT": "배너 유혹 상승 — 어떤 추가 결제든 24시간 보류 룰을 거세요",
      "koD": "무료로 즐길 수 있는 재미만 누리고, 마감 타이머가 지갑 속도를 조종하지 못하게 하세요.",
      "koS": "\"무과금의 여유가 매달 충동 결제를 이긴다.\"",
      "koL": [
        "신규 배너 주간에는 뽑기 인증 게시판을 멀리하세요.",
        "이번 달 게임 예산 상한(0원 또는 고정액)을 종이에 적어 두세요.",
        "상점 탭을 열지 않고 순수 플레이만 15분 즐겨 보세요."
      ],
      "zhT": "卡池诱惑上升 — 任何充值一律执行 24 小时冷静期",
      "zhD": "享受免费游玩本身的乐趣，不让倒计时接管你的钱包。",
      "zhS": "“佛系耐心每个月都能赢过冲动氪金。”",
      "zhL": [
        "新池子期间远离晒欧气社群与论坛。",
        "离线写死本月零氪或固定低预算上限。",
        "不点开商城页，纯粹体验 15 分钟游戏内容。"
      ],
      "jaT": "バナー誘惑やや上昇 — 課金前に24時間保留ルールを適用",
      "jaD": "無料範囲の楽しさだけ味わい、タイマーに財布を急かされないようにしましょう。",
      "jaS": "「マイペースな楽しみ方が毎月の衝動課金に勝つ。」",
      "jaL": [
        "新バナー週はガチャ自慢SNSから距離を置く。",
        "今月の予算上限（0円または固定額）を紙に明記する。",
        "ショップを開かず純粋に15分だけ遊ぶ。"
      ],
      "esT": "Atracción creciente del banner — Aplica regla estricta de 24 h antes de recargar",
      "esD": "Disfruta la parte gratuita del juego sin dejar que relojes FOMO aceleren tu cartera.",
      "esS": "\"La paciencia gratuita supera las recargas impulsivas cada mes.\"",
      "esL": [
        "Silencia canales de Discord/Reddit con capturas de tiradas durante semanas de banner.",
        "Define un tope estricto de $0 o fijo mensual anotado fuera del juego.",
        "Juega 15 minutos sin abrir la pestaña de tienda."
      ],
      "ptT": "Puxão crescente de banner — Aplique regra rígida de 24h antes de recarregar",
      "ptD": "Curta o ciclo gratuito do jogo sem deixar contadores de FOMO apressarem sua carteira.",
      "ptS": "\"Paciência gratuita vence recargas por impulso todo mês.\"",
      "ptL": [
        "Silencie canais de Discord/Reddit exibindo giros na semana do banner.",
        "Anote no papel um teto mensal fixo ou R$ 0 estrito.",
        "Jogue 15 minutos sem abrir a aba da loja."
      ],
      "deT": "Steigender Banner-Zug — Strikte 24-Stunden-Regel vor jedem Kauf",
      "deD": "Genieße den kostenlosen Teil, ohne dass Countdowns deine Geldbörse steuern.",
      "deS": "„Entspannte Geduld schlägt jeden Impuls-Kauf.“",
      "deL": [
        "Pull-Angeber-Foren in Banner-Wochen meiden.",
        "Ein festes Monatslimit (oder 0 €) offline notieren.",
        "15 Minuten spielen ohne den Shop-Tab zu öffnen."
      ],
      "frT": "Attraction de bannière en hausse — Appliquez la règle des 24 heures",
      "frD": "Profitez du jeu gratuit sans laisser les comptes à rebours dicter vos dépenses.",
      "frS": "« La patience sereine bat toujours les recharges impulsives. »",
      "frL": [
        "Évitez les fils de tirages chanceux cette semaine.",
        "Fixez hors ligne un plafond mensuel strict (ou 0 €).",
        "Jouez 15 minutes sans jamais ouvrir l’onglet boutique."
      ]
    },
    "high": {
      "enT": "Budget-Safe Player — Enjoying Games Without Monetization Traps",
      "enD": "You see right through dark-pattern timers and keep games purely fun.",
      "enS": "\"I play the game—the monetization loop never plays me.\"",
      "enL": [
        "Keep one-tap billing disabled.",
        "Celebrate saving money for real-life experiences.",
        "Stay mindful when new limited events launch."
      ],
      "koT": "예산 수호 게이머 — 과금 함정 없이 게임을 건강하게 즐기는 중",
      "koD": "다크패턴 타이머를 정확히 인식하며 게임을 순수한 여가로 지키고 있습니다.",
      "koS": "\"내가 게임을 즐길 뿐, 과금 설계가 나를 조종하지 못한다.\"",
      "koL": [
        "원탭 결제 해제를 계속 유지하세요.",
        "아낀 예산으로 현실의 즐거운 경험을 선물하세요.",
        "새 한정 이벤트 때도 지금의 평정심을 유지하세요."
      ],
      "zhT": "预算稳健玩家 — 享受游戏乐趣而不掉入诱导陷阱",
      "zhD": "你能一眼看穿诱导设计，把游戏牢牢留在轻松娱乐范围内。",
      "zhS": "“是我在玩游戏，绝不让付费机制玩弄我。”",
      "zhL": [
        "保持关闭一键免密扣款。",
        "把省下的预算奖励给现实生活体验。",
        "下次限定活动开启时继续保持清醒。"
      ],
      "jaT": "予算安全プレイヤー — 課金トラップに乗らず健やかに楽しめています",
      "jaD": "ダークパターンを見抜き、ゲームを純粋な娯楽として保てています。",
      "jaS": "「自分がゲームを楽しむのであって、課金設計に遊ばれない。」",
      "jaL": [
        "ワンタップ決済オフを維持する。",
        "浮いたお金をリアルな楽しみへ回す。",
        "次の限定イベントでも今の冷静さを保つ。"
      ],
      "esT": "Jugador con presupuesto seguro — Disfrutando juegos sin trampas",
      "esD": "Ves a través de los contadores de patrón oscuro y mantienes el juego como puro ocio.",
      "esS": "\"Yo juego el juego; el bucle de monetización jamás juega conmigo.\"",
      "esL": [
        "Mantén desactivada la facturación en un toque.",
        "Celebra ahorrar dinero para vivencias reales.",
        "Mantente atento cuando salgan eventos limitados nuevos."
      ],
      "ptT": "Jogador com orçamento protegido — Curtindo jogos sem armadilhas",
      "ptD": "Você enxerga através dos contadores de design manipulativo e mantém o jogo só por diversão.",
      "ptS": "\"Eu jogo o jogo — o ciclo de monetização nunca me joga.\"",
      "ptL": [
        "Mantenha compras em 1 toque desativadas.",
        "Comemore guardar dinheiro para experiências da vida real.",
        "Fique atento quando lançarem novos eventos limitados."
      ],
      "deT": "Budget-sicherer Spieler — Spielspaß ohne Monetarisierungs-Falle",
      "deD": "Du durchschaust Dark-Pattern-Timer und hältst Gaming entspannt.",
      "deS": "„Ich spiele das Spiel – die Monetarisierung spielt nicht mich.“",
      "deL": [
        "One-Tap-Abrechnung ausgeschaltet lassen.",
        "Gespartes Geld in echte Erlebnisse investieren.",
        "Bei neuen Events genauso klar bleiben."
      ],
      "frT": "Joueur maître de son budget — Plaisir sans piège monétaire",
      "frD": "Vous déjouez les pièges psychologiques et gardez le jeu léger.",
      "frS": "« Je joue au jeu, sa monétisation ne joue jamais avec moi. »",
      "frL": [
        "Gardez le paiement en un clic désactivé.",
        "Réinvestissez l’argent économisé dans la vraie vie.",
        "Restez aussi lucide lors du prochain événement limité."
      ]
    }
  };
  var UI = {
  "en": {
    "title": "Gacha & Lootbox \"One More Pull\" Sunk-Cost Stopper | DopaBrain",
    "metaDesc": "Chasing pity timers, limited banners, or \"just one more pull\" top-ups? Decode near-miss variable-ratio design traps and lock your budget boundary in 60 seconds locally.",
    "kicker": "BEHAVIORAL DESIGN PSYCHOLOGY • GACHA & NEAR-MISS IMPULSE STOPPER",
    "heroTitle": "Gacha & Lootbox \"One More Pull\" Sunk-Cost Stopper",
    "heroLead": "Chasing pity timers, limited banners, or \"just one more pull\" top-ups? Decode near-miss variable-ratio design traps and lock your budget boundary in 60 seconds locally.",
    "chip1": "5 Impulse Signals",
    "chip2": "90s–15m Cool-Off Lock",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • SPOT GACHA & PITY-TIMER HOOKS BEFORE TOPPING UP (1 = FREE, 5 = HOOKED)",
    "step1Title": "How strongly are limited-time countdowns and pity counters pulling you toward \"just one more top-up\"?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: My 1-line calm boundary note (100% local, never uploaded):",
    "ctaBtn": "Break Near-Miss Loop & Lock Budget",
    "resultBadge": "STEP 2 • YOUR BEHAVIORAL COOL-OFF PROTOCOL",
    "noteTitle": "My Calm Boundary Note",
    "meterLabel": "Rational Composure Index",
    "scriptTitle": "1-Sentence Grounding Script",
    "stepsTitle": "3 Immediate Calm Moves",
    "stickyTitle": "Are near-miss reward loops draining your budget?",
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
    "title": "가챠·뽑기 ‘한 번만 더’ 충동 브레이커 | DopaBrain",
    "metaDesc": "한정 배너 카운트다운과 천장 스택이 유발하는 매몰비용·근접실패 심리를 해독하고 추가 결제를 멈춥니다.",
    "kicker": "행동설계 심리 · 가챠·뽑기 천장·한 번만 더 과금 충동 브레이커",
    "heroTitle": "가챠·뽑기 ‘한 번만 더’ 충동 브레이커",
    "heroLead": "한정 배너 카운트다운과 천장 스택이 유발하는 매몰비용·근접실패 심리를 해독하고 추가 결제를 멈춥니다.",
    "chip1": "5가지 충동 신호",
    "chip2": "90초~15분 쿨다운 락",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 추가 결제 전 뽑기·천장 심리 점검 (1 = 여유, 5 = 몰입)",
    "step1Title": "한정 배너 마감과 천장 스택이 지금 \"딱 한 번만 더 결제\"를 얼마나 밀어붙이고 있나요?",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
    "inputLabel": "선택: 나만의 냉각 원칙 메모 1줄 (100% 로컬 비공개):",
    "ctaBtn": "천장·한 번만 더 충동 끊기",
    "resultBadge": "2단계 • 행동심리 기반 쿨오프 프로토콜",
    "noteTitle": "나의 냉각 원칙 메모",
    "meterLabel": "이성적 평정심 지수",
    "scriptTitle": "충동을 끊는 1문장 스크립트",
    "stepsTitle": "지금 바로 실행할 3가지 행동",
    "stickyTitle": "가챠·뽑기 ‘한 번만 더’ 천장 심리가 지갑과 평온을 흔드나요?",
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
    "title": "抽卡盲盒“再抽一发”保底冲动刹车器 | DopaBrain",
    "metaDesc": "拆解限时卡池、保底进度条与差一点机制的沉没成本陷阱，60秒锁住预算边界。",
    "heroTitle": "抽卡盲盒“再抽一发”保底冲动刹车器",
    "heroLead": "拆解限时卡池、保底进度条与差一点机制的沉没成本陷阱，60秒锁住预算边界。",
    "step1Title": "抽卡盲盒“再抽一发”保底冲动刹车器",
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
    "title": "ガチャ「あと1回だけ」天井衝動ストッパー | DopaBrain",
    "metaDesc": "限定バナーや天井カウントが引き起こすサンクコストとニアミス心理を解読し追加課金を止めます。",
    "heroTitle": "ガチャ「あと1回だけ」天井衝動ストッパー",
    "heroLead": "限定バナーや天井カウントが引き起こすサンクコストとニアミス心理を解読し追加課金を止めます。",
    "step1Title": "ガチャ「あと1回だけ」天井衝動ストッパー",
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
    "title": "Freno de Impulso Gacha \"Solo un Tiro Más\" | DopaBrain",
    "metaDesc": "Desarma el sesgo de costo hundido de banners limitados y protege tu presupuesto.",
    "heroTitle": "Freno de Impulso Gacha \"Solo un Tiro Más\"",
    "heroLead": "Desarma el sesgo de costo hundido de banners limitados y protege tu presupuesto.",
    "step1Title": "Freno de Impulso Gacha \"Solo un Tiro Más\"",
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
    "title": "Freio de Impulso Gacha \"Só Mais Uma Tentativa\" | DopaBrain",
    "metaDesc": "Desarme armadilhas de banners limitados e proteja seu orçamento em 60 segundos.",
    "heroTitle": "Freio de Impulso Gacha \"Só Mais Uma Tentativa\"",
    "heroLead": "Desarme armadilhas de banners limitados e proteja seu orçamento em 60 segundos.",
    "step1Title": "Freio de Impulso Gacha \"Só Mais Uma Tentativa\"",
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
    "title": "Gacha- & Lootbox-„Noch ein Pull“-Stopper | DopaBrain",
    "metaDesc": "Entlarve Pity-Timer- und Near-Miss-Fallen, bevor du erneut auflädst.",
    "heroTitle": "Gacha- & Lootbox-„Noch ein Pull“-Stopper",
    "heroLead": "Entlarve Pity-Timer- und Near-Miss-Fallen, bevor du erneut auflädst.",
    "step1Title": "Gacha- & Lootbox-„Noch ein Pull“-Stopper",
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
    "title": "Coupe-Circuit Gacha & Lootbox « Un dernier tirage » | DopaBrain",
    "metaDesc": "Décodez les pièges de bannières limitées et de compteur de pitié avant de recharger.",
    "heroTitle": "Coupe-Circuit Gacha & Lootbox « Un dernier tirage »",
    "heroLead": "Décodez les pièges de bannières limitées et de compteur de pitié avant de recharger.",
    "step1Title": "Coupe-Circuit Gacha & Lootbox « Un dernier tirage »",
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
    "title": "Стоп-кран гача-импульса «Ещё одна крутка» | DopaBrain",
    "metaDesc": "Разберите ловушку гаранта и лимитированных баннеров до нового доната.",
    "heroTitle": "Стоп-кран гача-импульса «Ещё одна крутка»",
    "heroLead": "Разберите ловушку гаранта и лимитированных баннеров до нового доната.",
    "step1Title": "Стоп-кран гача-импульса «Ещё одна крутка»",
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
    "title": "गैचा व लूटबॉक्स \"वन मोर पुल\" स्टॉपर | DopaBrain",
    "metaDesc": "सीमित बैनर और पिटी-टाइमर जाल समझें और अपना बजट सुरक्षित रखें।",
    "heroTitle": "गैचा व लूटबॉक्स \"वन मोर पुल\" स्टॉपर",
    "heroLead": "सीमित बैनर और पिटी-टाइमर जाल समझें और अपना बजट सुरक्षित रखें।",
    "step1Title": "गैचा व लूटबॉक्स \"वन मोर पुल\" स्टॉपर",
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
    "title": "Penghenti Impuls Gacha \"Sekali Lagi\" | DopaBrain",
    "metaDesc": "Bongkar jebakan banner terbatas dan pity timer sebelum top-up impulsif.",
    "heroTitle": "Penghenti Impuls Gacha \"Sekali Lagi\"",
    "heroLead": "Bongkar jebakan banner terbatas dan pity timer sebelum top-up impulsif.",
    "step1Title": "Penghenti Impuls Gacha \"Sekali Lagi\"",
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
    "title": "Gacha ve Kutu \"Bir Çekiliş Daha\" Durdurucu | DopaBrain",
    "metaDesc": "Süreli afiş ve sayaç tuzaklarını fark edip bütçe sınırınızı koruyun.",
    "heroTitle": "Gacha ve Kutu \"Bir Çekiliş Daha\" Durdurucu",
    "heroLead": "Süreli afiş ve sayaç tuzaklarını fark edip bütçe sınırınızı koruyun.",
    "step1Title": "Gacha ve Kutu \"Bir Çekiliş Daha\" Durdurucu",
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
      window.gtag('event', "gacha_stopper_complete", { tool_slug: "gacha-lootbox-one-more-pull-stopper", result_band: band, locale: state.lang });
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
      var shareUrl = "https://dopabrain.com/portal/tools/gacha-lootbox-one-more-pull-stopper.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute(); var lk = locKey();
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "gacha-lootbox-one-more-pull-stopper", filename: "dopabrain-gacha-lootbox-one-more-pull-stopper-card.png",
        badge: "BEHAVIORAL DESIGN PSYCHOLOGY • GACHA & NEAR-MISS IMPULSE STOPPER", headline: res.tier[lk + 'T'] || res.tier.enT,
        subtitle: t('meterLabel') + ': ' + res.pct + '%',
        metrics: [{ label: 'Index', value: res.pct + '%' }, { label: 'Mode', value: res.band.toUpperCase() }],
        quote: res.tier[lk + 'S'] || res.tier.enS, accent: "#8b5cf6", accent2: "#f59e0b"
      });
      showToast(t('savedCard'));
    });
    window.i18n = { getLanguage: function () { return state.lang; }, setLanguage: function (l) { if (SUPPORTED.indexOf(l) !== -1) { state.lang = l; applyI18n(); } }, t: t };
    applyI18n();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();