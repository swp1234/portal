/* Impulse Purchase Hours-Worked & 72h Cooling-Off Calculator */
(function () {
  'use strict';
  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "Impulse Purchase Hours-Worked & 72h Cooling-Off Calculator | DopaBrain",
    "skip": "Skip to Tool",
    "back": "← Mental Wellness Lab",
    "langLabel": "Language:",
    "kicker": "BEHAVIORAL MONEY CALM • LIFE-HOURS TRANSLATOR",
    "heroTitle": "Impulse Purchase Hours-Worked & 72h Cooling-Off Calculator",
    "heroLead": "Online checkouts hide pain-of-paying behind 1-click buttons. Translate a tempting price tag into real work hours plus 72-hour cooling-off odds locally.",
    "chip1": "Real Hours Worked",
    "chip2": "72h Pause Verdict",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • ENTER PRICE, NET HOURLY WAGE & EMOTIONAL TRIGGERS",
    "step1Title": "What does this item truly cost in life hours?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "numALabel": "Item Price ($ / € / unit)",
    "numBLabel": "Net Take-Home Hourly Wage",
    "inputLabel": "Optional: Name what you want to buy so your 72h note is specific:",
    "ctaBtn": "Calculate Life-Hours & Cooling Verdict",
    "resetBtn": "Reset",
    "resultBadge": "STEP 2 • LIFE-ENERGY & 72-HOUR PAUSE AUDIT",
    "kpi1Label": "Real Hours Worked",
    "kpi2Label": "Workdays Traded (8h)",
    "kpi3Label": "5-Yr @7% Illustration",
    "noteTitle": "Your Private Local Note",
    "meterLabel": "Emotional Impulse Trigger Score",
    "scriptTitle": "72-Hour Cart Exit Rule",
    "stepsTitle": "Calm Pause Action Checklist",
    "storyBtn": "Save 1080×1920 Pause Card (PNG)",
    "copyBtn": "Copy Cooling Rule",
    "shareBtn": "Challenge a Friend",
    "faqTitle": "Frequently Asked Questions",
    "refTitle": "Psychological Frameworks & References",
    "discTitle": "Editorial Self-Reflection Disclaimer:",
    "discText": "This interactive workspace is an educational self-reflection tool, not clinical diagnosis or medical treatment.",
    "privacy": "Privacy Policy",
    "terms": "Terms",
    "stickyTitle": "Checking unit prices & real discount math while shopping?",
    "stickySub": "Open DopaBrain Smart Shopping Discount Calculator",
    "stickyBtn": "Shopping Calc →",
    "metaDesc": "Convert any price tag into real life-hours worked and 5-year compounding opportunity cost (7% illustrative) before tapping Buy Now.",
    "copied": "Copied cooling rule!",
    "shared": "Tool link copied!",
    "savedCard": "Pause Card saved!"
  },
  "ko": {
    "chip3": "100% 로컬 비공개",
    "skip": "도구 본문으로 이동",
    "back": "← 멘탈 웰니스 랩",
    "langLabel": "언어:",
    "resetBtn": "초기화",
    "copyBtn": "보류 원칙 복사",
    "shareBtn": "친구와 공유",
    "copied": "결과 문장을 복사했습니다!",
    "shared": "공유 링크를 복사했습니다!",
    "savedCard": "1080×1920 카드를 저장했습니다!",
    "faqTitle": "자주 묻는 질문",
    "refTitle": "심리학적 프레임워크 및 참고문헌",
    "discTitle": "편집 및 자기성찰 안내:",
    "discText": "본 인터랙티브 도구는 교육용 자기성찰 도구이며 임상 진단이나 의학적 치료가 아닙니다.",
    "privacy": "개인정보처리방침",
    "terms": "이용약관",
    "step1Sub": "모든 입력값은 내 브라우저 안에만 저장되며 외부 서버로 절대 전송되지 않습니다.",
    "noteTitle": "내 비공개 메모",
    "title": "충동구매 노동시간 환산 & 72시간 쿨링 계산기 | DopaBrain",
    "heroTitle": "충동구매 진짜 가격 — 내 노동시간·5년 복리 기회비용 계산기",
    "numALabel": "구매하려는 물건 가격 (만원 또는 단위)",
    "numBLabel": "세후 실수령 시급 (동일 단위)",
    "ctaBtn": "내 노동시간과 72시간 보류 판정 보기",
    "kpi1Label": "일해야 하는 시간",
    "kpi2Label": "8시간 근무일 기준",
    "kpi3Label": "5년 연7% 단순 예시",
    "meterLabel": "감정적 충동 결제 위험도",
    "storyBtn": "1080×1920 절제 카드 저장 (PNG)",
    "metaDesc": "결제 버튼을 누르기 전 상품 가격이 내 실제 노동시간 몇 시간과 5년 연 7%(예시) 기회비용에 해당하는지 로컬에서 환산하세요.",
    "kicker": "행동 금융 안정 • 노동시간 환산기",
    "heroLead": "온라인 원클릭 결제는 돈 쓰는 고통을 숨깁니다. 사고 싶은 물건 가격을 실제 일해야 하는 시간과 72시간 보류 판정으로 바로 바꿔보세요.",
    "chip1": "실제 노동시간",
    "chip2": "72시간 보류 판정",
    "step1Badge": "1단계 • 물건 가격, 세후 시급, 감정적 구매 유발 요인 입력",
    "step1Title": "이 물건은 내 삶의 시간으로 진짜 얼마를 치러야 할까요?",
    "inputLabel": "선택: 사고 싶은 물건 이름을 적으면 72시간 메모가 더 구체화됩니다:",
    "resultBadge": "2단계 • 삶의 에너지 환산 & 72시간 장바구니 보류 점검",
    "scriptTitle": "72시간 장바구니 비우기 규칙",
    "stepsTitle": "결제 전 차분한 보류 체크리스트",
    "stickyTitle": "쇼핑할 때 단위 가격과 실제 할인율도 함께 비교하고 있나요?",
    "stickySub": "DopaBrain 스마트 쇼핑 할인율 계산기 열기",
    "stickyBtn": "할인 계산기 →"
  },
  "ja": {
    "chip3": "100% ローカル非公開",
    "skip": "ツール本文へ移動",
    "back": "← メンタル・ウェルネスラボ",
    "langLabel": "言語:",
    "resetBtn": "リセット",
    "copyBtn": "要点をコピー",
    "shareBtn": "友達にシェア",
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
    "title": "衝動買い 労働時間換算＆72時間冷却計算機 | DopaBrain",
    "heroTitle": "その買い物、何時間働いた分？労働時間・衝動クールダウン計算",
    "numALabel": "商品価格",
    "numBLabel": "手取り時給",
    "ctaBtn": "労働時間と72時間判定を計算",
    "kpi1Label": "必要な労働時間",
    "kpi2Label": "8時間労働日換算",
    "kpi3Label": "5年年利7%例示",
    "meterLabel": "感情買いリスク度",
    "metaDesc": "ワンクリック決済の前に、商品価格が「何時間分の労働」と「5年後7%複利(例示)」に相当するかをローカル換算して72時間冷却判定。",
    "kicker": "行動マネー習慣 • 労働時間換算ツール",
    "heroLead": "ネット決済は支払いの痛みをワンクリックの裏に隠します。買いたい価格を「実際の労働時間」と「72時間クールダウン判定」に変換しましょう。",
    "chip1": "実質労働時間換算",
    "chip2": "72時間冷却判定",
    "step1Badge": "STEP 1 • 価格・手取り時給・感情トリガーを入力",
    "step1Title": "その買い物はあなたの人生時間「何時間分」ですか？",
    "inputLabel": "任意：買おうとしている商品名（72時間メモ用）：",
    "resultBadge": "STEP 2 • 人生時間コスト & 72時間カート保留判定",
    "scriptTitle": "72時間カート保留ルール",
    "stepsTitle": "衝動決済を防ぐクールダウン手順",
    "storyBtn": "1080×1920 保留カード保存 (PNG)",
    "stickyTitle": "買い物中の単価や実質割引率もチェックしますか？",
    "stickySub": "DopaBrain スマート買い物割引計算機を開く",
    "stickyBtn": "割引計算機 →"
  },
  "zh": {
    "chip3": "100% 本地隐私安全",
    "skip": "跳至工具正文",
    "back": "← 心理健康实验室",
    "langLabel": "语言:",
    "resetBtn": "重置",
    "copyBtn": "复制结果句",
    "shareBtn": "分享给好友",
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
    "title": "冲动消费工时换算与 72 小时冷静期计算器 | DopaBrain",
    "heroTitle": "冲动买单前先算算：这件东西值你多少工作小时？",
    "numALabel": "商品价格",
    "numBLabel": "税后时薪",
    "ctaBtn": "计算工时与冷静期建议",
    "kpi1Label": "需要工作工时",
    "kpi2Label": "折合工作日",
    "kpi3Label": "5年7%示例",
    "meterLabel": "情绪消费指数",
    "metaDesc": "在点下单前，把任何标价本地折算成真实「工作工时」与5年7%复利机会成本（示例），生成72小时冷静期建议。",
    "kicker": "行为消费冷静 • 生命工时换算器",
    "heroLead": "一键付款会隐藏支付痛感。把心动商品价格立刻换算成你的真实工作小时数，并测算72小时冷静期胜率。",
    "chip1": "真实工时换算",
    "chip2": "72小时冷静判定",
    "step1Badge": "STEP 1 • 输入价格、税后时薪与情绪诱因",
    "step1Title": "这件商品真正消耗了你多少小时的生命工作时间？",
    "inputLabel": "选填：写下你想买的东西，让 72 小时备忘更具体：",
    "resultBadge": "STEP 2 • 生命时间成本与 72 小时购物车暂停审核",
    "scriptTitle": "72小时购物车冷静规则",
    "stepsTitle": "冷静暂停行动清单",
    "storyBtn": "保存 1080×1920 冷静卡 (PNG)",
    "stickyTitle": "顺便核算真实折后单价和折扣率吗？",
    "stickySub": "打开 DopaBrain 智能购物折扣计算器",
    "stickyBtn": "购物计算器 →"
  },
  "es": {
    "chip3": "100% Privado (Local)",
    "skip": "Ir a la herramienta",
    "back": "← Laboratorio de Bienestar",
    "langLabel": "Idioma:",
    "resetBtn": "Reiniciar",
    "copyBtn": "Copiar resumen",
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
    "title": "Calculadora de Compras Impulsivas en Horas Trabajadas | DopaBrain",
    "heroTitle": "¿Cuántas Horas de Trabajo Cuesta Esta Compra?",
    "numALabel": "Precio",
    "numBLabel": "Salario neto por hora",
    "ctaBtn": "Calcular Horas Reales",
    "kpi1Label": "Horas trabajadas",
    "kpi2Label": "Días (8h)",
    "kpi3Label": "Ejemplo 5 años 7%",
    "meterLabel": "Nivel de Impulso",
    "metaDesc": "Convierte cualquier precio en horas reales trabajadas y coste de oportunidad a 5 años (7% ilustrativo) antes de comprar.",
    "kicker": "PSICOLOGÍA DEL GASTO • CONVERSOR EN HORAS DE VIDA",
    "heroLead": "El pago en 1 clic oculta el dolor de gastar. Traduce el precio a tus horas reales de trabajo y evalúa una pausa de 72 horas.",
    "chip1": "Horas Reales de Vida",
    "chip2": "Veredicto 72 Horas",
    "step1Badge": "PASO 1 • INGRESA PRECIO, SALARIO POR HORA Y DETONANTES",
    "step1Title": "¿Cuántas horas reales de trabajo cuesta este artículo?",
    "inputLabel": "Opcional: Nombra lo que quieres comprar para tu regla de 72h:",
    "resultBadge": "PASO 2 • ENERGÍA DE VIDA Y AUDITORÍA DE PAUSA 72H",
    "scriptTitle": "Regla de salida del carrito por 72 horas",
    "stepsTitle": "Pasos rápidos antes de pagar",
    "storyBtn": "Guardar Tarjeta Pausa 1080×1920 (PNG)",
    "stickyTitle": "¿Comparando precios por unidad y descuentos reales?",
    "stickySub": "Abre la Calculadora Inteligente de Descuentos de DopaBrain",
    "stickyBtn": "Calc Compras →"
  },
  "pt": {
    "chip3": "100% Privado (Local)",
    "skip": "Ir para a ferramenta",
    "back": "← Laboratório de Bem-Estar",
    "langLabel": "Idioma:",
    "resetBtn": "Redefinir",
    "copyBtn": "Copiar resumo",
    "shareBtn": "Convidar amigo",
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
    "title": "Calculadora de Compra por Impulso em Horas Trabalhadas | DopaBrain",
    "heroTitle": "Calculadora de Compra por Impulso em Horas Trabalhadas",
    "numALabel": "Preço do item",
    "numBLabel": "Salário líquido por hora",
    "ctaBtn": "Calcular Horas & Regra 72h",
    "kpi1Label": "Horas Trabalhadas",
    "kpi2Label": "Dias (8h)",
    "kpi3Label": "Exemplo 5 anos 7%",
    "meterLabel": "Índice de Impulso Emocional",
    "metaDesc": "Converta qualquer preço em horas reais de trabalho e custo em 5 anos (7% ilustrativo) antes de finalizar a compra.",
    "kicker": "CALMA FINANCEIRA • TRADUTOR EM HORAS DE VIDA",
    "heroLead": "O checkout em 1 clique esconde o peso de gastar. Converta o preço em horas reais de trabalho e cheque a regra das 72 horas.",
    "chip1": "Horas Reais de Vida",
    "chip2": "Regra das 72 Horas",
    "step1Badge": "PASSO 1 • DIGITE PREÇO, VALOR/HORA LÍQUIDO E GATILHOS",
    "step1Title": "Quanto este item realmente custa em horas da sua vida?",
    "inputLabel": "Opcional: Nome do item desejado para sua nota de 72h:",
    "resultBadge": "PASSO 2 • CUSTO DE ENERGIA & PAUSA DE 72 HORAS",
    "scriptTitle": "Regra de saída do carrinho por 72 horas",
    "stepsTitle": "Checklist de pausa consciente",
    "storyBtn": "Salvar Card Pausa 1080×1920 (PNG)",
    "stickyTitle": "Conferindo preço por unidade e desconto real antes de pagar?",
    "stickySub": "Abra a Calculadora Inteligente de Compras DopaBrain",
    "stickyBtn": "Calc Compras →"
  },
  "de": {
    "chip3": "100% Lokal & Privat",
    "skip": "Direkt zum Tool",
    "back": "← Mental-Wellness-Labor",
    "langLabel": "Sprache:",
    "resetBtn": "Zurücksetzen",
    "copyBtn": "Text kopieren",
    "shareBtn": "Freunde einladen",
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
    "title": "Impulskauf-Arbeitsstunden-Rechner & 72h-Regel | DopaBrain",
    "heroTitle": "Wie viele Lebens-Arbeitsstunden kostet dieser Kauf?",
    "numALabel": "Kaufpreis (€)",
    "numBLabel": "Netto-Stundenlohn (€)",
    "ctaBtn": "Lebenszeit & 72h-Test berechnen",
    "kpi1Label": "Arbeitsstunden",
    "kpi2Label": "Arbeitstage (8h)",
    "kpi3Label": "5-Jahre @7% Beispiel",
    "meterLabel": "Impuls-Trigger-Score",
    "storyBtn": "1080×1920 Karte speichern",
    "metaDesc": "Rechne jeden Kaufpreis vor dem Bestellen in echte Netto-Arbeitsstunden & 5-Jahres-Opportunität (7 % Modell) um.",
    "kicker": "VERHALTENSFINANZEN • LEBENSZEIT-UMRECHNER",
    "heroLead": "1-Klick-Kassen verstecken den Schmerz des Zahlens. Rechne jeden Wunschpreis lokal in Arbeitsstunden plus 72h-Abkühltest um.",
    "chip1": "Echte Arbeitsstunden",
    "chip2": "72h-Abkühl-Urteil",
    "step1Badge": "SCHRITT 1 • PREIS, STUNDENLOHN & IMPULS-AUSLÖSER ANGEBEN",
    "step1Title": "Wie viel echte Lebensarbeitszeit kostet dieser Artikel wirklich?",
    "inputLabel": "Optional: Nenne den Wunschartikel für deine 72h-Notiz:",
    "resultBadge": "SCHRITT 2 • LEBENSZEIT-BILANZ & 72h-CHECK",
    "scriptTitle": "72-Stunden-Warenkorb-Regel",
    "stepsTitle": "Checkliste für ruhige Kauf-Pausen",
    "stickyTitle": "Auch Grundpreise & echte Rabatte beim Einkauf prüfen?",
    "stickySub": "DopaBrain Smart Shopping-Rabatt-Rechner öffnen",
    "stickyBtn": "Rabatt-Rechner →"
  },
  "fr": {
    "chip3": "100% Privé (Local)",
    "skip": "Aller à l’outil",
    "back": "← Labo Bien-Être Mental",
    "langLabel": "Langue :",
    "resetBtn": "Réinitialiser",
    "copyBtn": "Copier le résumé",
    "shareBtn": "Partager avec un ami",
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
    "title": "Calculateur Achat Impulsif en Heures de Travail (Règle 72h) | DopaBrain",
    "heroTitle": "Combien d’Heures de Travail Coûte Cet Achat ?",
    "numALabel": "Prix de l’article (€)",
    "numBLabel": "Salaire horaire net (€)",
    "ctaBtn": "Calculer Heures & Règle des 72h",
    "kpi1Label": "Heures de vie",
    "kpi2Label": "Journées (8h)",
    "kpi3Label": "Exemple 5 ans @7%",
    "meterLabel": "Score d’Impulsion",
    "storyBtn": "Enregistrer la carte PNG",
    "metaDesc": "Convertissez tout prix en heures réelles travaillées et coût d’opportunité à 5 ans (7 % indicatif) avant d’acheter.",
    "kicker": "FINANCES COMPORTEMENTALES • TRADUCTEUR EN HEURES DE VIE",
    "heroLead": "Le paiement en 1 clic masque l’effort réel d’achat. Convertissez le prix en heures travaillées et testez la règle des 72 heures.",
    "chip1": "Heures Réelles de Vie",
    "chip2": "Verdict Règle 72h",
    "step1Badge": "ÉTAPE 1 • PRIX, TAUX HORAIRE NET & DÉCLENCHEURS",
    "step1Title": "Combien d’heures de votre temps de vie coûte cet achat ?",
    "inputLabel": "Optionnel : Nommez l’article souhaité pour votre note 72h :",
    "resultBadge": "ÉTAPE 2 • ÉNERGIE DE VIE & PAUSE 72 HEURES",
    "scriptTitle": "Règle de sortie du panier pendant 72 heures",
    "stepsTitle": "Actions de pause sereine avant paiement",
    "stickyTitle": "Comparer prix au kilo et vraies remises pendant vos achats ?",
    "stickySub": "Ouvrir le Calculateur de Remises Shopping DopaBrain",
    "stickyBtn": "Calc Shopping →"
  }
};
  var AXES = [
  {
    "id": "fomo",
    "en": "Countdown timers, \"Only 2 left!\", or influencer scarcity push (1-5)",
    "ko": "마감 임박 카운트다운, 한정판, 인플루언서 공구 압박감 (1-5)",
    "ja": "「残りわずか」やセール終了の焦り",
    "zh": "限时秒杀或“仅剩最后两件”的紧迫感",
    "es": "Urgencia por oferta limitada",
    "pt": "Pressão de oferta limitada",
    "de": "Countdown-Druck / „Nur noch 2 Stück“",
    "fr": "Pression de compte à rebours ou rareté"
  },
  {
    "id": "mood",
    "en": "Buying after stressful day to \"deserve a quick dopamine lift\" (1-5)",
    "ko": "스트레스·열받는 일 겪고 “나한테 주는 보상” 심리가 강함 (1-5)",
    "ja": "ストレス解消の自分へのご褒美買い",
    "zh": "累了一天想买点东西补偿自己",
    "es": "Compra emocional tras un mal día",
    "pt": "Compra emocional para aliviar estresse",
    "de": "Frustkauf nach anstrengendem Tag",
    "fr": "Achat réconfort après journée stressante"
  },
  {
    "id": "keep",
    "en": "Hidden extra costs: storage clutter, upkeep, subscriptions, regret (1-5)",
    "ko": "사놓고 자리만 차지하거나 유지비·관리 귀찮음이 예상됨 (1-5)",
    "ja": "保管場所や維持費・手間の負担感",
    "zh": "后续收纳占地方或维护成本隐忧",
    "es": "Costes ocultos / desorden en casa",
    "pt": "Custos ocultos e bagunça extra",
    "de": "Folgekosten, Platzbedarf & Aufräumen",
    "fr": "Coûts cachés ou encombrement futur"
  }
];
  var TIERS = {
  "low": {
    "enT": "Green Utility Buy — Low Regret Likelihood",
    "enD": "Emotional pressure is low relative to work-hours traded. Check one last time tomorrow only if expensive.",
    "enS": "\"Wait 24h for high-ticket items; proceed calmly if pre-budgeted.\"",
    "enL": [
      "Verify it fits your existing home space cleanly.",
      "Skip express upsells & extended warranties.",
      "Track total monthly fun budget cleanly."
    ],
    "koT": "그린 판정 — 후회 가능성 낮음 (실용 소비)",
    "koD": "감정적 충동보다 필요성이 앞선 상태입니다. 예산 범위 내라면 차분히 결정하세요.",
    "koS": "“고액이라면 24시간만 한 번 더 확인 후 예산 내에서 깔끔하게 결제.”",
    "koL": [
      "집 안에 보관할 자리가 확실한지 체크",
      "추가 옵션·유료 연장보증 건너뛰기",
      "이번 달 여가 예산 내 지출 확인"
    ],
    "deT": "Grün — Sachlicher Kauf",
    "deD": "Wenig Impulsdruck im Verhältnis zu den Arbeitsstunden.",
    "deS": "„Bei höheren Beträgen 24h prüfen, dann ruhig entscheiden.“",
    "deL": [
      "Passt es in dein vorhandenes Monatsbudget?"
    ],
    "frT": "Feu Vert — Achat Utile",
    "frD": "Faible biais émotionnel face aux heures travaillées.",
    "frS": "« Attendre 24h si montant élevé, puis décider sereinement. »",
    "frL": [
      "Vérifiez l’espace et le budget mensuel."
    ],
    "jaT": "低リスク判定",
    "jaD": "感情買い度は低めです。",
    "jaS": "「予算内なら落ち着いて判断。」",
    "jaL": [
      "保管場所を確認してから購入。"
    ],
    "zhT": "绿灯理性消费",
    "zhD": "情绪冲动较低，符合预算可稳妥安排。",
    "zhS": "“预算内理性下单，跳过冗余加价包。”",
    "zhL": [
      "确认家中收纳空间。"
    ],
    "esT": "Compra Racional",
    "esD": "Bajo impulso emocional.",
    "esS": "\"Verifica tu presupuesto mensual.\"",
    "esL": [
      "Sin extras innecesarios."
    ],
    "ptT": "Compra Racional",
    "ptD": "Baixa pressão emocional.",
    "ptS": "\"Confirme espaço e orçamento.\"",
    "ptL": [
      "Evite garantias estendidas."
    ]
  },
  "mid": {
    "enT": "Yellow Caution — Sleep On It for 48 Hours",
    "enD": "Part of the pull is stress-relief or sale framing rather than lasting need. Put it in a notes list instead of the cart.",
    "enS": "\"Move to 48-hour wishlist note; close checkout tab right now.\"",
    "enL": [
      "Screenshot or paste name into Notes and exit the store app.",
      "Compare hours worked against something meaningful (flight, rest day).",
      "Wait 48 hours—70% of flash urgency fades completely."
    ],
    "koT": "황색 주의 — 장바구니 비우고 48시간 숙려하기",
    "koD": "필요 반 + 스트레스·할인 자극 반 상태입니다. 지금 결제창을 닫고 메모장에 적어두기만 하세요.",
    "koS": "“결제창 즉시 닫고 메모장 위시리스트로 이동 — 48시간 뒤에도 꼭 사고 싶을 때만 열기.”",
    "koL": [
      "장바구니 대신 메모장에 품명·금액만 적어두고 앱 끄기",
      "방금 나온 노동시간만큼 주말 휴식·여행 가치와 비교하기",
      "48시간 지나면 세일 조급증 70% 이상 자연 소멸"
    ],
    "deT": "Gelb — 48 Stunden abwarten",
    "deD": "Rabatt-Reiz oder Stress-Ausgleich treibt den Klick. Tab schließen und parken.",
    "deS": "„Tab zu, Wunsch auf 48h-Liste setzen.“",
    "deL": [
      "48h später nüchtern prüfen, ob du lieber die freien Stunden behältst."
    ],
    "frT": "Attention — Pause de 48 Heures",
    "frD": "L’envie mélange stress et marketing d’urgence. Fermez l’onglet.",
    "frS": "« Noter l’article et fermer le panier pendant 48h. »",
    "frL": [
      "Comparez les heures travaillées au vrai plaisir attendu."
    ],
    "jaT": "注意 — 48時間寝かせる",
    "jaD": "セール感やストレスの影響が混ざっています。",
    "jaS": "「決済タブを閉じて48時間メモに保管。」",
    "jaL": [
      "2日後にまだ欲しければ再検討。"
    ],
    "zhT": "黄灯观望 — 先晾 48 小时",
    "zhD": "买单冲动里掺了营销倒计时与压力代偿。",
    "zhS": "“关掉结账页，移入 48 小时冷静清单。”",
    "zhL": [
      "把对应工时换算成休息时间再对比。"
    ],
    "esT": "Pausa de 48 Horas",
    "esD": "Cierra el carrito ahora.",
    "esS": "\"Guárdalo 48h fuera de la tienda.\"",
    "esL": [
      "Espera dos días completos."
    ],
    "ptT": "Pausa de 48 Horas",
    "ptD": "Feche o checkout agora.",
    "ptS": "\"Espere 48h antes de decidir.\"",
    "ptL": [
      "Compare com suas horas reais."
    ]
  },
  "high": {
    "enT": "Red 72-Hour Cooling Lock Triggered",
    "enD": "High scarcity/stress impulse + steep life-hour trade-off. Protecting these work-hours buys freedom instead.",
    "enS": "\"Strict 72-hour lock ON. Delete saved card from browser and walk away.\"",
    "enL": [
      "Close tab immediately + unsubscribe from the promo sender.",
      "Notice that buying rarely solves tiredness or a bad workday.",
      "Reward yourself free tonight via our Healthy Dopamine Menu."
    ],
    "koT": "적색 72시간 강제 쿨링 락(Cooling Lock) 발동",
    "koD": "스트레스·마감 조급증 + 높은 노동시간 지출이 겹쳤습니다. 지금 결제는 거의 확실히 며칠 뒤 후회로 돌아옵니다.",
    "koS": "“72시간 무조건 결제 정지! 브라우저 저장 카드 지우고 3일 뒤에 다시 계산기 돌리기.”",
    "koL": [
      "지금 즉시 쇼핑앱·브라우저 탭 닫고 광고 알림 끄기",
      "오늘 힘들었던 기분은 물건이 아니라 휴식으로 달래기",
      "무료 도파민 메뉴판 빌더로 돈 안 드는 기분전환 고르기"
    ],
    "deT": "Rot — 72-Stunden-Kaufsperre aktiv",
    "deD": "Hoher Stress- oder Knappheits-Trigger frisst wertvolle Lebenszeit.",
    "deS": "„72h-Sperre aktivieren: Tab zu, Promo-Mail abbestellen.“",
    "deL": [
      "Kein Frustkauf heute — zuerst 90s Reset oder Dopamin-Menü nutzen."
    ],
    "frT": "Alerte Rouge — Verrou 72 Heures",
    "frD": "Forte impulsion émotionnelle face à un coût élevé en heures de vie.",
    "frS": "« Verrou 72h activé : fermez tout panier et supprimez la carte enregistrée. »",
    "frL": [
      "Remplacez l’achat réflexe par une entrée saine du Menu Dopamine."
    ],
    "jaT": "赤信号 — 72時間ロック推奨",
    "jaD": "ストレス衝動と高い労働時間コストが重なっています。",
    "jaS": "「72時間購入禁止。カートを閉じて今夜は休む。」",
    "jaL": [
      "無料ドーパミンメニューで気分転換。"
    ],
    "zhT": "红灯警示 — 开启 72 小时锁单",
    "zhD": "高压情绪加上高昂工时成本，现在下单极易后悔。",
    "zhS": "“强制锁单 72 小时，立刻退出促销页面。”",
    "zhL": [
      "去免费多巴胺菜单找零成本替代。"
    ],
    "esT": "Bloqueo 72 Horas",
    "esD": "Impulso muy alto.",
    "esS": "\"Cierra la tienda 72 horas completas.\"",
    "esL": [
      "Usa menú de dopamina gratis hoy."
    ],
    "ptT": "Trava de 72 Horas",
    "ptD": "Impulso muito alto.",
    "ptS": "\"Trave por 72 horas antes de gastar.\"",
    "ptL": [
      "Busque recompensa sem gasto."
    ]
  }
};
  var STORAGE_KEY = "dopabrain_impulse_hours_v1";
  var state = { lang: 'en', a: 180, b: 25, vals: {}, note: '' };
  AXES.forEach(function (ax) { state.vals[ax.id] = 3; });
  function detectLang() { var p = new URLSearchParams(window.location.search).get('lang'); if (p && SUPPORTED.indexOf(p.toLowerCase()) !== -1) return p.toLowerCase(); var nav = (navigator.language || 'en').slice(0, 2).toLowerCase(); return SUPPORTED.indexOf(nav) !== -1 ? nav : 'en'; }
  function locKey() { return ['ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr'].indexOf(state.lang) !== -1 ? state.lang : 'en'; }
  function t(key) { var lk = locKey(); return (UI[lk] && UI[lk][key]) || UI.en[key] || ''; }
  function buildAxes() {
    var wrap = document.getElementById('axisList'); if (!wrap) return; wrap.textContent = ''; var lk = locKey();
    AXES.forEach(function (ax) {
      var row = document.createElement('div'); row.className = 'axis-row';
      var head = document.createElement('div'); head.className = 'axis-head';
      var lbl = document.createElement('label'); lbl.setAttribute('for', 'ax-' + ax.id); lbl.textContent = ax[lk] || ax.en;
      var val = document.createElement('span'); val.className = 'axis-val'; val.textContent = state.vals[ax.id] + ' / 5';
      head.appendChild(lbl); head.appendChild(val);
      var inp = document.createElement('input'); inp.type = 'range'; inp.min = '1'; inp.max = '5'; inp.value = String(state.vals[ax.id]); inp.id = 'ax-' + ax.id; inp.className = 'axis-range';
      inp.addEventListener('input', function () { state.vals[ax.id] = Number(inp.value); val.textContent = inp.value + ' / 5'; saveLocal(); });
      row.appendChild(head); row.appendChild(inp); wrap.appendChild(row);
    });
  }
  function compute() {
    
      var hours = state.a / state.b;
      var days = hours / 8;
      var fv5 = Math.round(state.a * Math.pow(1.07, 5));
      var sum = 0; AXES.forEach(function (x) { sum += Number(state.vals[x.id]) || 3; });
      var urge = Math.min(100, Math.round(((sum - 3) / 12) * 100));
      var pct = Math.max(12, Math.min(100, Math.round(urge * 0.65 + Math.min(35, hours * 2))));
      var band = pct < 42 ? 'low' : pct < 72 ? 'mid' : 'high';
      return { k1: hours.toFixed(1) + ' h', k2: days.toFixed(1) + ' d', k3: String(fv5), pct: pct, band: band, tier: TIERS[band] };
    
  }
  function renderResult(emit) {
    var ea = document.getElementById('numA'), eb = document.getElementById('numB'), inp = document.getElementById('noteInput');
    if (ea) state.a = Math.max(0.1, Number(ea.value) || 180);
    if (eb) state.b = Math.max(0.1, Number(eb.value) || 25);
    state.note = inp ? inp.value.trim() : '';
    var res = compute(); var lk = locKey();
    document.getElementById('verdictTitle').textContent = res.tier[lk + 'T'] || res.tier.enT;
    document.getElementById('verdictDesc').textContent = res.tier[lk + 'D'] || res.tier.enD;
    document.getElementById('kpi1Out').textContent = res.k1;
    document.getElementById('kpi2Out').textContent = res.k2;
    document.getElementById('kpi3Out').textContent = res.k3;
    document.getElementById('pctOut').textContent = res.pct + '%';
    document.getElementById('pctBar').style.width = res.pct + '%';
    document.getElementById('scriptOut').textContent = res.tier[lk + 'S'] || res.tier.enS;
    var nb = document.getElementById('noteBox'), no = document.getElementById('noteOut');
    if (state.note) { no.textContent = state.note; nb.hidden = false; } else { no.textContent = ''; nb.hidden = true; }
    var ul = document.getElementById('actionList'); ul.textContent = '';
    (res.tier[lk + 'L'] || res.tier.enL).forEach(function (item) { var li = document.createElement('li'); li.textContent = item; ul.appendChild(li); });
    document.getElementById('resultCard').hidden = false; saveLocal();
    if (emit && typeof window.gtag === 'function') window.gtag('event', "impulse_hours_calc_complete", { tool_slug: "impulse-purchase-hours-worked-calculator", result_band: res.band, locale: state.lang });
  }
  function saveLocal() { try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (_) {} }
  function loadLocal() { try { var raw = localStorage.getItem(STORAGE_KEY); if (!raw) return; var p = JSON.parse(raw); if (p && typeof p === 'object') { if (p.vals) state.vals = Object.assign(state.vals, p.vals); if (Number(p.a) > 0) state.a = Number(p.a); if (Number(p.b) > 0) state.b = Number(p.b); if (typeof p.note === 'string') state.note = p.note; } } catch (_) {} }
  function applyI18n() {
    document.documentElement.lang = state.lang; document.title = t('title');
    document.querySelectorAll('[data-i18n]').forEach(function (el) { var val = t(el.getAttribute('data-i18n')); if (!val) return; if (el.tagName === 'META') el.setAttribute('content', val); else el.textContent = val; });
    var back = document.getElementById('backLink'); if (back) back.href = state.lang === 'en' ? '/portal/tools/wellness-lab.html' : '/portal/tools/wellness-lab.html?lang=' + state.lang;
    document.querySelectorAll('.bridge-card[href], .revenue-sticky-cta[href]').forEach(function (a) { try { var u = new URL(a.getAttribute('href'), window.location.origin); if (state.lang === 'en') u.searchParams.delete('lang'); else u.searchParams.set('lang', state.lang); a.setAttribute('href', u.pathname + u.search + u.hash); } catch (_) {} });
    buildAxes(); if (!document.getElementById('resultCard').hidden) renderResult(false);
  }
  function showToast(msg) { var toast = document.getElementById('statusToast'); if (toast) toast.textContent = msg; }
  function init() {
    state.lang = detectLang(); loadLocal();
    var select = document.getElementById('langSelect');
    if (select) { select.value = state.lang; select.addEventListener('change', function () { state.lang = select.value; var u = new URL(window.location.href); u.searchParams.set('lang', state.lang); window.history.replaceState({}, '', u.toString()); applyI18n(); }); }
    var ea = document.getElementById('numA'), eb = document.getElementById('numB'), ni = document.getElementById('noteInput');
    if (ea) ea.value = String(state.a); if (eb) eb.value = String(state.b); if (ni && state.note) ni.value = state.note;
    document.getElementById('runBtn').addEventListener('click', function () { renderResult(true); });
    document.getElementById('resetBtn').addEventListener('click', function () { AXES.forEach(function (ax) { state.vals[ax.id] = 3; }); state.a = 180; state.b = 25; state.note = ''; if (ea) ea.value = String(state.a); if (eb) eb.value = String(state.b); if (ni) ni.value = ''; try { localStorage.removeItem(STORAGE_KEY); } catch (_) {} document.getElementById('resultCard').hidden = true; buildAxes(); });
    document.getElementById('copyBtn').addEventListener('click', function () { var txt = document.getElementById('scriptOut').textContent; if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(function () { showToast(t('copied')); }).catch(function () {}); });
    document.getElementById('shareBtn').addEventListener('click', function () { var shareUrl = "https://dopabrain.com/portal/tools/impulse-purchase-hours-worked-calculator.html" + (state.lang === 'en' ? '#friend' : '?lang=' + state.lang + '#friend'); if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {}); });
    var storyBtn = document.getElementById('storyCardBtn');
    if (storyBtn) {
      storyBtn.dataset.storyBound = '1';
      storyBtn.addEventListener('click', function () {
        if (!window.DopaBrainStoryCard) return;
        var res = compute(); var lk = locKey();
        window.DopaBrainStoryCard.downloadStoryCard({
          slug: "impulse-purchase-hours-worked-calculator", filename: "dopabrain-impulse-purchase-hours-worked-calculator-card.png",
          footerUrl: "dopabrain.com/portal/tools/impulse-purchase-hours-worked-calculator.html",
          emoji: "⏳", badge: "BEHAVIORAL MONEY CALM • LIFE-HOURS TRANSLATOR",
          headline: res.tier[lk + 'T'] || res.tier.enT, subtitle: t('kpi1Label') + ': ' + res.k1 + ' · ' + res.k2,
          metrics: [{ label: "Impulse Urge Risk", pct: res.pct, valueText: res.pct + '%', color: "#f59e0b" }],
          takeawayLabel: t('scriptTitle'), takeaway: res.tier[lk + 'S'] || res.tier.enS,
          accent: "#f59e0b", accent2: "#ef4444"
        });
        showToast(t('savedCard'));
      });
    }
    window.i18n = { getLanguage: function () { return state.lang; }, setLanguage: function (l) { if (SUPPORTED.indexOf(l) !== -1) { state.lang = l; applyI18n(); } }, t: t };
    applyI18n();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
