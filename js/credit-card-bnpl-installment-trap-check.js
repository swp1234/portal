/* BNPL & Credit-Card Installment Pain-of-Paying Check — 100% Browser-Local, 6-Lang Native Interactive + 12-Lang Chrome, XSS-safe (textContent only) */
(function () {
  'use strict';
  var STORAGE_KEY = "dopabrain_bnpl_trap_v1";
  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var AXES = [
    {
      "id": "small_slice_bias",
      "en": "Monthly-Slice Illusion — Looking only at \"$29/mo\" instead of feeling the full lump-sum price",
      "ko": "월 납입금 착시 — 총액 대신 \"월 2~3만 원\"이라는 쪼개진 숫자만 보고 싸게 느낌",
      "zh": "小额月供错觉 — 只盯着“每期 199”而不去感受全款总价的分量",
      "ja": "月額スライス錯覚 — 総額ではなく「月々数千円」の小さな数字だけを見て安く感じる",
      "es": "Ilusión de cuota mensual — Mirar solo \"$29/mes\" en vez de sentir el precio total de golpe",
      "pt": "Ilusão da parcela pequena — Olhar só \"12x de R$ 29\" em vez de sentir o preço cheio integral",
      "de": "Monatsraten-Illusion — Nur „29 €/Monat“ sehen statt den echten Gesamtpreis zu spüren",
      "fr": "Illusion mensuelle — Ne voir que « 29 €/mois » au lieu du vrai montant total"
    },
    {
      "id": "future_self_tax",
      "en": "Borrowing From Next Month — Assuming \"Future Me next month will easily cover it\"",
      "ko": "미래의 나에게 떠넘기기 — \"다음 달 내가 알아서 갚겠지\"라며 부담을 미룸",
      "zh": "透支下个月的自己 — 总觉得“下个月的我肯定轻松还得起”",
      "ja": "来月の自分への先送り — 「来月の自分が何とか払えるはず」と楽観する",
      "es": "Pedir prestado al mes próximo — Asumir que \"mi yo del próximo mes lo cubrirá fácil\"",
      "pt": "Tomar do próximo mês — Assumir que \"o meu eu do mês que vem resolve fácil\"",
      "de": "Steuer aufs Zukunfts-Ich — Glauben, „nächsten Monat passt das schon irgendwie“",
      "fr": "Taxe sur le moi futur — Croire que « le mois prochain ça passera tout seul »"
    },
    {
      "id": "stacked_plans",
      "en": "Invisible Stacking — Already having 3+ active installment or subscription payments running",
      "ko": "보이지 않는 할부 누적 — 이미 진행 중인 할부·구독이 3개 이상 겹쳐 있음",
      "zh": "隐形分期叠加 — 账单里其实已经叠加了 3 笔以上未结清的分期或订阅",
      "ja": "見えない分割の積み上げ — すでに3件以上の分割払いやサブスクが走っている",
      "es": "Apilamiento invisible — Tener ya 3+ pagos a plazos o suscripciones corriendo a la vez",
      "pt": "Acúmulo invisível — Já ter 3+ parcelamentos ou assinaturas ativas rodando ao mesmo tempo",
      "de": "Unsichtbares Stapeln — Schon 3+ laufende Raten oder Abos gleichzeitig aktiv",
      "fr": "Empilement invisible — Déjà 3 paiements fractionnés ou abonnements actifs"
    },
    {
      "id": "cash_refusal_test",
      "en": "Cash-Today Test — Knowing you would NOT buy this item if you had to pay full cash right now",
      "ko": "현금 일시불 테스트 — 지금 당장 현금 일시불로 내야 한다면 절대 안 살 물건임",
      "zh": "全款现金测试 — 明知如果此刻必须掏全款现金自己根本不会买",
      "ja": "一括現金テスト — 今すぐ現金一括で払うなら絶対買わないと分かっている",
      "es": "Prueba de pago hoy al contado — Saber que NO lo comprarías si tuvieras que pagarlo entero ahora",
      "pt": "Teste do pagamento à vista hoje — Saber que NÃO compraria se tivesse de pagar cheio agora",
      "de": "Barzahlungs-Test — Wissen, dass du es heute bar zum Vollpreis NICHT kaufen würdest",
      "fr": "Test du paiement comptant — Savoir que vous ne l’achèteriez pas en cash aujourd’hui"
    },
    {
      "id": "stress_checkout",
      "en": "Emotional Relief Checkout — Buying after a stressful day purely for a quick mood lift",
      "ko": "스트레스 해소 결제 — 짜증 난 하루를 보상받으려는 기분 전환용 결제임",
      "zh": "情绪疗愈下单 — 劳累烦躁后单纯想靠下单那一刻的爽感回血",
      "ja": "ストレス解消ポチり — 疲れた1日の気分転換として決済ボタンを押そうとしている",
      "es": "Compra de alivio emocional — Pagar tras un mal día solo buscando subir el ánimo rápido",
      "pt": "Compra de alívio emocional — Passar o cartão após dia estressante só para animar rápido",
      "de": "Stress-Trost-Kauf — Nach einem harten Tag rein für den schnellen Stimmungs-Kick",
      "fr": "Achat réconfort — Acheter après une journée pénible juste pour un pic d’humeur"
    }
  ];
  var TIERS = {
    "low": {
      "enT": "Strong Installment Illusion — Close Checkout & Apply the 24-Hour Full-Cash Test",
      "enD": "Behavioral economist Drazen Prelec’s \"Pain of Paying\" research shows splitting a price into small future slices numbs your natural spending brake while quietly stacking next month’s stress.",
      "enS": "\"If I would not happily pay the full price in cash today, a tiny monthly slice does not make it cheaper—I will wait 24 hours.\"",
      "enL": [
        "Close the checkout tab and write the FULL lump-sum price + hours of work it costs on paper.",
        "List your currently active installment plans so next month’s total is visible.",
        "Wait 24 hours—most BNPL urges evaporate once the checkout glow fades."
      ],
      "koT": "강한 할부 착시 구간 — 결제를 닫고 24시간 일시불 테스트를 적용하세요",
      "koD": "행동경제학자 프렐렉의 \"지불의 고통(Pain of Paying)\" 연구에 따르면, 금액을 잘게 쪼개 미래로 미루면 뇌의 과소비 브레이크가 꺼지며 다음 달 고정 부담만 조용히 쌓입니다.",
      "koS": "\"오늘 현금 일시불로 기꺼이 살 물건이 아니라면, 쪼개기 할부도 결코 싼 게 아니다. 24시간 보류한다.\"",
      "koL": [
        "결제 창을 닫고 총액 전체와 이를 벌기 위한 내 근무 시간을 종이에 적어 보세요.",
        "현재 진행 중인 할부·구독 목록을 한 줄로 적어 다음 달 고정 지출을 눈으로 확인하세요.",
        "24시간만 보류하세요—결제 직전 흥분이 식으면 80%는 사지 않게 됩니다."
      ],
      "zhT": "强分期错觉区 — 立即关闭结账页，套用 24 小时全款测试",
      "zhD": "行为经济学“支付痛感”研究表明，把全款拆成小额月供会直接麻痹消费刹车，悄悄把压力堆给下个月的自己。",
      "zhS": "“如果今天让我全款现金我都不愿买，拆成每期一点点也绝不会变便宜——我先冷静 24 小时。”",
      "zhL": [
        "关掉结账页，在纸上写下商品全款总价以及折合你多少小时工作收入。",
        "列出现有全部未结清分期，看清下个月已经预支了多少固定账单。",
        "等待 24 小时——大部分冲动分期在情绪降温后会自动消失。"
      ],
      "jaT": "強い分割錯覚ゾーン — 決済を閉じ24時間一括テストを適用",
      "jaD": "行動経済学の「支払いの痛み」研究では、分割表示が脳の自然なブレーキを麻痺させ翌月の固定負担だけを静かに増やすことが示されています。",
      "jaS": "「今日一括現金で喜んで買わない物は、分割しても安くならない。まず24時間保留しよう。」",
      "jaL": [
        "決済画面を閉じ、総額とそれを稼ぐ労働時間を紙に書く。",
        "現在走っている分割・サブスク合計を一覧化して翌月負担を見える化する。",
        "24時間待つだけで衝動分割の大半は自然に冷める。"
      ],
      "esT": "Fuerte ilusión de cuotas — Cierra el pago y aplica prueba de 24 h al contado",
      "esD": "Drazen Prelec demostró en estudios del \"dolor de pagar\" que dividir un precio en mini cuotas futuras anestesia tu freno natural mientras acumula estrés del próximo mes.",
      "esS": "\"Si no pagaría con gusto el precio completo al contado hoy, dividirlo en cuotas no lo hace barato; esperaré 24 horas.\"",
      "esL": [
        "Cierra la pestaña de pago y anota en papel el precio COMPLETO más las horas de trabajo que cuesta.",
        "Lista tus planes a plazos activos hoy para ver la suma real del próximo mes.",
        "Espera 24 horas; casi todos los impulsos BNPL desaparecen al apagarse el brillo de la tienda."
      ],
      "ptT": "Forte ilusão de parcelas — Feche o checkout e faça o teste de 24h do valor cheio",
      "ptD": "Drazen Prelec mostrou em estudos sobre \"Dor de Pagar\" que fatiar o preço em pequenas parcelas futuras anestesia seu freio natural enquanto empilha estresse para o próximo mês.",
      "ptS": "\"Se eu não pagaria feliz o valor integral à vista hoje, uma parcelinha pequena não deixa mais barato — vou esperar 24 horas.\"",
      "ptL": [
        "Feche o checkout e anote no papel o preço CHEIO + quantas horas de trabalho ele custa.",
        "Liste seus parcelamentos já ativos para enxergar o total do próximo mês.",
        "Espere 24 horas — quase todo impulso parcelado some quando a vitrine esfria."
      ],
      "deT": "Starke Raten-Illusion — Warenkorb schließen & 24h-Vollpreis-Test anwenden",
      "deD": "Verhaltensökonomie zeigt: Kleine Zukunftsraten betäuben die natürliche Kaufbremse und stapeln leise Stress für den nächsten Monat.",
      "deS": "„Wenn ich es heute nicht gern voll bezahle, macht eine kleine Rate es nicht günstiger – ich warte 24 Stunden.“",
      "deL": [
        "Checkout schließen und den echten Gesamtpreis + nötige Arbeitsstunden notieren.",
        "Alle laufenden Raten kurz auflisten, damit die nächste Monatslast sichtbar wird.",
        "24 Stunden warten – die meisten Impulskäufe verfliegen über Nacht."
      ],
      "frT": "Forte illusion du fractionné — Fermez le panier et appliquez le test comptant 24h",
      "frD": "La recherche sur la « douleur de payer » montre que fractionner un prix anesthésie le frein naturel tout en alourdissant le mois suivant.",
      "frS": "« Si je ne l’achèterais pas volontiers comptant aujourd’hui, le fractionner ne le rend pas moins cher : j’attends 24h. »",
      "frL": [
        "Fermez le panier et notez le prix TOTAL + le nombre d’heures travaillées équivalent.",
        "Listez vos mensualités déjà en cours pour voir la charge du mois prochain.",
        "Attendez 24 heures : la majorité des envies fractionnées retombent."
      ]
    },
    "mid": {
      "enT": "Moderate Checkout Pull — Check Your Next-Month Cushion First",
      "enD": "Pausing 10 minutes lets you decide from real utility rather than checkout convenience.",
      "enS": "\"Future Me deserves an uncluttered paycheck.\"",
      "enL": [
        "Compare the full price against 1 thing you value more next month.",
        "Sleep on it one night before committing.",
        "Keep active installment slots capped at 1 or 0."
      ],
      "koT": "중간 구매 충동 — 다음 달 여유 자금을 먼저 확인하고 결정하세요",
      "koD": "10분만 멈춰 서면 결제 편의가 아니라 실제 필요와 활용도 기준으로 선택할 수 있습니다.",
      "koS": "\"다음 달의 나도 가벼운 월급날을 누릴 자격이 있다.\"",
      "koL": [
        "총액으로 다음 달 더 가치 있게 쓸 수 있는 경험 1가지와 비교해 보세요.",
        "하룻밤 자고 내일 다시 확인하세요.",
        "동시 진행 할부 개수를 최대 0~1개로 제한하세요."
      ],
      "zhT": "中度结账冲动 — 先核对下月结余空间再作决定",
      "zhD": "暂停 10 分钟，让你基于真实使用频率而非“免息方便”做选择。",
      "zhS": "“下个月的我也配拥有一张轻松无负担的账单。”",
      "zhL": [
        "把全款金额和下个月你更想体验的 1 件事作对比。",
        "睡一觉明天白天再决定。",
        "给自己设定同时在跑的分期不超过 0–1 笔。"
      ],
      "jaT": "中程度の購入引き — 翌月の余裕枠を先に確認してから判断",
      "jaD": "10分立ち止まることで、決済の手軽さではなく本当の必要度で選べます。",
      "jaS": "「来月の自分にも、身軽で気持ちいい給料日を残そう。」",
      "jaL": [
        "総額を来月もっと嬉しい体験1つと比較してみる。",
        "一晩寝かせて翌朝に判断する。",
        "同時分割の枠を0〜1件までに制限する。"
      ],
      "esT": "Atracción moderada en caja — Revisa primero el colchón del mes próximo",
      "esD": "Pausar 10 minutos te permite decidir por utilidad real y no por facilidad del botón.",
      "esS": "\"Mi yo futuro merece un sueldo despejado de deudas previas.\"",
      "esL": [
        "Compara el precio total frente a 1 cosa que valorarás más el mes que viene.",
        "Consúltalo con la almohada una noche antes de comprometerte.",
        "Limita tus compras a plazos activas a 1 o 0."
      ],
      "ptT": "Puxão moderado no caixa — Cheque primeiro sua folga do próximo mês",
      "ptD": "Pausar 10 minutos permite decidir pela utilidade real em vez da facilidade do botão.",
      "ptS": "\"Meu eu futuro merece um salário livre de prestações acumuladas.\"",
      "ptL": [
        "Compare o valor total com 1 coisa que você valoriza mais no próximo mês.",
        "Durma uma noite antes de assumir a parcela.",
        "Limite parcelamentos ativos a no máximo 1 ou 0."
      ],
      "deT": "Mittlerer Kaufzug — Erst den Puffer für nächsten Monat prüfen",
      "deD": "10 Minuten Pause lassen dich nach echtem Nutzen statt nach Bequemlichkeit entscheiden.",
      "deS": "„Mein Zukunfts-Ich verdient einen freien, leichten Monat.“",
      "deL": [
        "Den Gesamtpreis mit einer Sache vergleichen, die dir nächsten Monat wichtiger ist.",
        "Eine Nacht darüber schlafen.",
        "Laufende Raten dauerhaft auf 0–1 begrenzen."
      ],
      "frT": "Attraction modérée — Vérifiez d’abord votre marge du mois prochain",
      "frD": "Dix minutes de recul permettent de choisir selon l’utilité réelle.",
      "frS": "« Mon moi du mois prochain mérite un budget léger et serein. »",
      "frL": [
        "Comparez le montant total à un projet qui compte plus le mois prochain.",
        "Dormez dessus une nuit avant de valider.",
        "Plafonnez vos paiements fractionnés simultanés à 0 ou 1."
      ]
    },
    "high": {
      "enT": "Clear Full-Price Awareness — Calm Spending Boundaries",
      "enD": "You look past monthly-slice marketing and protect your future freedom.",
      "enS": "\"Clarity at checkout buys peace all month long.\"",
      "enL": [
        "Keep saved cards removed from impulse shopping apps.",
        "Enjoy guilt-free planned purchases.",
        "Review recurring subscriptions once a quarter."
      ],
      "koT": "명료한 총액 감각 — 건강한 소비 경계가 작동 중입니다",
      "koD": "쪼개기 마케팅에 흔들리지 않고 미래의 여유를 건강하게 지키고 있습니다.",
      "koS": "\"결제 전의 명료함이 한 달 내내의 평온을 사 준다.\"",
      "koL": [
        "쇼핑 앱 원클릭 카드 저장을 계속 꺼 두세요.",
        "미리 계획한 소비는 죄책감 없이 즐기세요.",
        "분기마다 정기 구독 목록을 한 번씩 정리하세요."
      ],
      "zhT": "全款体感清晰 — 消费边界稳健在线",
      "zhD": "你能一眼看穿分期营销，稳稳保护未来的财务松弛感。",
      "zhS": "“结账前的清醒，换来一整个月的松弛安稳。”",
      "zhL": [
        "继续保持购物软件关闭免密一键付。",
        "坦然享受提前规划好的消费。",
        "每季度清理一次自动续费订阅。"
      ],
      "jaT": "クリアな総額感覚 — 健全な支出境界が保たれています",
      "jaD": "分割マーケティングに惑わされず未来の余裕を守れています。",
      "jaS": "「レジ前の冷静さが、1か月ずっと続く安心をくれる。」",
      "jaL": [
        "ワンクリック決済オフを継続する。",
        "計画的な買い物は気持ちよく楽しむ。",
        "四半期に一度サブスク一覧を点検する。"
      ],
      "esT": "Conciencia clara del precio real — Límites de gasto serenos",
      "esD": "Miras más allá del marketing en cuotas y proteges tu libertad futura.",
      "esS": "\"Claridad al pagar compra tranquilidad todo el mes.\"",
      "esL": [
        "Mantén quitadas las tarjetas guardadas en apps de compra impulsiva.",
        "Disfruta compras planificadas sin culpa.",
        "Revisa suscripciones fijas una vez por trimestre."
      ],
      "ptT": "Consciência clara do valor cheio — Limites calmos de gasto",
      "ptD": "Você enxerga além do marketing de parcelas e protege sua liberdade futura.",
      "ptS": "\"Clareza no checkout compra paz o mês inteiro.\"",
      "ptL": [
        "Mantenha cartões salvos removidos de apps de compra por impulso.",
        "Aproveite compras planejadas sem culpa.",
        "Revise assinaturas recorrentes uma vez por trimestre."
      ],
      "deT": "Klares Gesamtpreis-Bewusstsein — Gesunde Ausgaben-Grenzen",
      "deD": "Du schaust hinter Raten-Marketing und schützt deine finanzielle Ruhe.",
      "deS": "„Klarheit an der Kasse kauft Ruhe für den ganzen Monat.“",
      "deL": [
        "Gespeicherte Karten aus Impuls-Apps entfernt lassen.",
        "Geplante Käufe entspannt genießen.",
        "Abos einmal pro Quartal kurz prüfen."
      ],
      "frT": "Conscience claire du prix total — Limites d’achat saines",
      "frD": "Vous voyez clair au-delà des mensualités et protégez votre sérénité.",
      "frS": "« La lucidité avant de payer achète la paix pour tout le mois. »",
      "frL": [
        "Gardez les cartes enregistrées supprimées des applis impulsives.",
        "Profitez sereinement de vos achats planifiés.",
        "Passez vos abonnements en revue chaque trimestre."
      ]
    }
  };
  var UI = {
  "en": {
    "title": "BNPL & Credit-Card Installment Pain-of-Paying Check | DopaBrain",
    "metaDesc": "Tempted by \"Only 4 easy payments of $39\"? Restore the real full-price awareness that Buy-Now-Pay-Later buttons deliberately numb before checkout locally.",
    "kicker": "BEHAVIORAL ECONOMICS • BNPL & INSTALLMENT ILLUSION CHECK",
    "heroTitle": "BNPL & Credit-Card Installment Pain-of-Paying Check",
    "heroLead": "Tempted by \"Only 4 easy payments of $39\"? Restore the real full-price awareness that Buy-Now-Pay-Later buttons deliberately numb before checkout locally.",
    "chip1": "5 Impulse Signals",
    "chip2": "90s–15m Cool-Off Lock",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • CHECK INSTALLMENT ILLUSION SIGNALS BEFORE PAYING (1 = CLEAR, 5 = NUMBED)",
    "step1Title": "How much is the tiny monthly number hiding the real full cost from your brain?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: My 1-line calm boundary note (100% local, never uploaded):",
    "ctaBtn": "Restore Full-Price Clarity & Pause",
    "resultBadge": "STEP 2 • YOUR BEHAVIORAL COOL-OFF PROTOCOL",
    "noteTitle": "My Calm Boundary Note",
    "meterLabel": "Rational Composure Index",
    "scriptTitle": "1-Sentence Grounding Script",
    "stepsTitle": "3 Immediate Calm Moves",
    "stickyTitle": "Are stacked monthly installments raising your stress?",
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
    "title": "할부·BNPL 결제 착시 브레이커 | DopaBrain",
    "metaDesc": "“월 3만 원만 내면 된다”는 쪼개기 결제가 뇌의 지출 고통을 마비시키는 착시를 깨고 24시간 쿨다운을 돕습니다.",
    "kicker": "행동경제학 · 무이자 할부·BNPL 결제 고통 마비 착시 브레이커",
    "heroTitle": "할부·BNPL 결제 착시 브레이커",
    "heroLead": "“월 3만 원만 내면 된다”는 쪼개기 결제가 뇌의 지출 고통을 마비시키는 착시를 깨고 24시간 쿨다운을 돕습니다.",
    "chip1": "5가지 충동 신호",
    "chip2": "90초~15분 쿨다운 락",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 할부·쪼개기 결제 착시 신호 점검 (1 = 냉정, 5 = 착시)",
    "step1Title": "월 3만 원대라는 작은 숫자가 실제 총액의 무게를 얼마나 가리고 있나요?",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
    "inputLabel": "선택: 나만의 냉각 원칙 메모 1줄 (100% 로컬 비공개):",
    "ctaBtn": "실제 총액 감각 복구 & 결제 10분 보류",
    "resultBadge": "2단계 • 행동심리 기반 쿨오프 프로토콜",
    "noteTitle": "나의 냉각 원칙 메모",
    "meterLabel": "이성적 평정심 지수",
    "scriptTitle": "충동을 끊는 1문장 스크립트",
    "stepsTitle": "지금 바로 실행할 3가지 행동",
    "stickyTitle": "쪼개기 할부·BNPL 결제가 다음 달 스트레스를 키우고 있나요?",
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
    "title": "分期与先买后付（BNPL）消费错觉刹车 | DopaBrain",
    "metaDesc": "拆穿“每期只需一点点”麻痹支付痛感的行为经济学套路，结账前找回全款体感。",
    "heroTitle": "分期与先买后付（BNPL）消费错觉刹车",
    "heroLead": "拆穿“每期只需一点点”麻痹支付痛感的行为经济学套路，结账前找回全款体感。",
    "step1Title": "分期与先买后付（BNPL）消费错觉刹车",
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
    "title": "分割払い・後払い（BNPL）錯覚ストッパー | DopaBrain",
    "metaDesc": "「月々わずか数千円」が支払いの痛みを麻痺させる心理を解読し、総額感覚を取り戻します。",
    "heroTitle": "分割払い・後払い（BNPL）錯覚ストッパー",
    "heroLead": "「月々わずか数千円」が支払いの痛みを麻痺させる心理を解読し、総額感覚を取り戻します。",
    "step1Title": "分割払い・後払い（BNPL）錯覚ストッパー",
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
    "title": "Chequeo de Ilusión de Pagos en Cuotas y BNPL | DopaBrain",
    "metaDesc": "Recupera la conciencia del precio total antes de sumar otra cuota mensual impulsiva.",
    "heroTitle": "Chequeo de Ilusión de Pagos en Cuotas y BNPL",
    "heroLead": "Recupera la conciencia del precio total antes de sumar otra cuota mensual impulsiva.",
    "step1Title": "Chequeo de Ilusión de Pagos en Cuotas y BNPL",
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
    "title": "Checagem de Armadilha de Parcelamento e BNPL | DopaBrain",
    "metaDesc": "Recupere a noção do valor total antes de empilhar mais parcelas mensais.",
    "heroTitle": "Checagem de Armadilha de Parcelamento e BNPL",
    "heroLead": "Recupere a noção do valor total antes de empilhar mais parcelas mensais.",
    "step1Title": "Checagem de Armadilha de Parcelamento e BNPL",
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
    "title": "Ratenzahlungs- & BNPL-Illusions-Check | DopaBrain",
    "metaDesc": "Hol dir vor dem Klick das echte Gesamtpreis-Gefühl zurück statt „nur 4 kleine Raten“.",
    "heroTitle": "Ratenzahlungs- & BNPL-Illusions-Check",
    "heroLead": "Hol dir vor dem Klick das echte Gesamtpreis-Gefühl zurück statt „nur 4 kleine Raten“.",
    "step1Title": "Ratenzahlungs- & BNPL-Illusions-Check",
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
    "title": "Bilan Piège Paiement Fractionné & BNPL | DopaBrain",
    "metaDesc": "Retrouvez la perception du vrai prix total avant d’empiler un nouveau paiement en 4 fois.",
    "heroTitle": "Bilan Piège Paiement Fractionné & BNPL",
    "heroLead": "Retrouvez la perception du vrai prix total avant d’empiler un nouveau paiement en 4 fois.",
    "step1Title": "Bilan Piège Paiement Fractionné & BNPL",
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
    "title": "Проверка иллюзии рассрочки и BNPL | DopaBrain",
    "metaDesc": "Верните ощущение полной стоимости покупки до оформления очередной рассрочки.",
    "heroTitle": "Проверка иллюзии рассрочки и BNPL",
    "heroLead": "Верните ощущение полной стоимости покупки до оформления очередной рассрочки.",
    "step1Title": "Проверка иллюзии рассрочки и BNPL",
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
    "title": "BNPL व ईएमआई इल्यूजन चेक | DopaBrain",
    "metaDesc": "छोटी किस्त के भ्रम से बाहर निकलकर पूरी कीमत का शांत आकलन करें।",
    "heroTitle": "BNPL व ईएमआई इल्यूजन चेक",
    "heroLead": "छोटी किस्त के भ्रम से बाहर निकलकर पूरी कीमत का शांत आकलन करें।",
    "step1Title": "BNPL व ईएमआई इल्यूजन चेक",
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
    "title": "Cek Ilusi Cicilan PayLater & Kartu Kredit | DopaBrain",
    "metaDesc": "Kembalikan kesadaran harga penuh sebelum menumpuk cicilan bulanan baru.",
    "heroTitle": "Cek Ilusi Cicilan PayLater & Kartu Kredit",
    "heroLead": "Kembalikan kesadaran harga penuh sebelum menumpuk cicilan bulanan baru.",
    "step1Title": "Cek Ilusi Cicilan PayLater & Kartu Kredit",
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
    "title": "Taksit ve Şimdi Al Sonra Öde Yanılsama Kontrolü | DopaBrain",
    "metaDesc": "Ödeme acısını gizleyen küçük taksit yanılsamasını sepetteyken fark edin.",
    "heroTitle": "Taksit ve Şimdi Al Sonra Öde Yanılsama Kontrolü",
    "heroLead": "Ödeme acısını gizleyen küçük taksit yanılsamasını sepetteyken fark edin.",
    "step1Title": "Taksit ve Şimdi Al Sonra Öde Yanılsama Kontrolü",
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
      window.gtag('event', "bnpl_trap_check_complete", { tool_slug: "credit-card-bnpl-installment-trap-check", result_band: band, locale: state.lang });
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
      var shareUrl = "https://dopabrain.com/portal/tools/credit-card-bnpl-installment-trap-check.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute(); var lk = locKey();
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "credit-card-bnpl-installment-trap-check", filename: "dopabrain-credit-card-bnpl-installment-trap-check-card.png",
        badge: "BEHAVIORAL ECONOMICS • BNPL & INSTALLMENT ILLUSION CHECK", headline: res.tier[lk + 'T'] || res.tier.enT,
        subtitle: t('meterLabel') + ': ' + res.pct + '%',
        metrics: [{ label: 'Index', value: res.pct + '%' }, { label: 'Mode', value: res.band.toUpperCase() }],
        quote: res.tier[lk + 'S'] || res.tier.enS, accent: "#10b981", accent2: "#f59e0b"
      });
      showToast(t('savedCard'));
    });
    window.i18n = { getLanguage: function () { return state.lang; }, setLanguage: function (l) { if (SUPPORTED.indexOf(l) !== -1) { state.lang = l; applyI18n(); } }, t: t };
    applyI18n();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();