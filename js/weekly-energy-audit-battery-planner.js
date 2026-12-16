/* Weekly Energy Drain vs. Recharge Battery Audit */
(function () {
  'use strict';
  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "Weekly Energy Drain vs. Recharge Battery Audit | DopaBrain",
    "skip": "Skip to Tool",
    "back": "← Mental Wellness Lab",
    "langLabel": "Language:",
    "kicker": "ENERGY PORTFOLIO AUDIT • DRAIN VS RECHARGE",
    "heroTitle": "Weekly Energy Drain vs. Recharge Battery Audit",
    "heroLead": "Burnout is rarely fixed by a random spa day when every weekday quietly leaks battery. Quantify drain hours vs recovery inputs cleanly in 60 seconds locally.",
    "chip1": "Battery Balance %",
    "chip2": "1080×1920 Energy Card",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • ENTER WEEKLY DRAINING VS RESTORING HOURS",
    "step1Title": "Is your weekly recovery truly paying back your daily energy cost?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "f1Label": "Draining Calls / Chores / Stress Hours (wk)",
    "f2Label": "True Screen-Free / Restorative Hours (wk)",
    "f3Label": "Late-Night Doomscroll / Passive Drain (wk)",
    "f4Label": "Deep Sleep & Outdoors Nourishment Hrs (wk)",
    "inputLabel": "Optional: Name 1 weekly drain you can halve without guilt:",
    "ctaBtn": "Audit Weekly Energy Battery",
    "resetBtn": "Reset",
    "resultBadge": "STEP 2 • WEEKLY ENERGY PORTFOLIO VERDICT",
    "kpi1Label": "Net Battery Balance",
    "kpi2Label": "Weekly Drain Hours",
    "kpi3Label": "Restorative Hours",
    "noteTitle": "Your Private Local Note",
    "meterLabel": "Weekly Energy Sustainability %",
    "scriptTitle": "This Week’s Energy Guardrail",
    "stepsTitle": "3 Battery-Protecting Upgrades",
    "storyBtn": "Save 1080×1920 Battery Card (PNG)",
    "copyBtn": "Copy Guardrail",
    "shareBtn": "Challenge a Friend",
    "faqTitle": "Frequently Asked Questions",
    "refTitle": "Psychological Frameworks & References",
    "discTitle": "Editorial Self-Reflection Disclaimer:",
    "discText": "This interactive workspace is an educational self-reflection tool, not clinical diagnosis or medical treatment.",
    "privacy": "Privacy Policy",
    "terms": "Terms",
    "stickyTitle": "Want to map stress symptoms across mind, body & burnout axes?",
    "stickySub": "Run the free 60-second Stress Level Check",
    "stickyBtn": "Stress Check →",
    "metaDesc": "Compare weekly draining hours vs restorative hours locally—pinpoint your top battery leak and save a 1080×1920 Energy Map PNG.",
    "copied": "Energy guardrail copied!",
    "shared": "Audit link copied!",
    "savedCard": "Battery Card saved!"
  },
  "ko": {
    "chip3": "100% 로컬 비공개",
    "skip": "도구 본문으로 이동",
    "back": "← 멘탈 웰니스 랩",
    "langLabel": "언어:",
    "resetBtn": "초기화",
    "copyBtn": "가드레일 복사",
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
    "title": "주간 에너지 방전 vs 충전 배터리 감사 계산기 | DopaBrain",
    "heroTitle": "내 에너지 배터리 주간 수지타산 — 방전 시간 vs 진짜 충전 시간",
    "f1Label": "지치는 업무·회의·가사 시간 (주간)",
    "f2Label": "폰 끄고 온전히 쉬는 회복 시간 (주간)",
    "f3Label": "습관적 야간 쇼츠·스크롤 소모 (주간)",
    "f4Label": "깊은 수면·햇빛 산책 등 체력 충전 (주간)",
    "ctaBtn": "내 주간 에너지 잔량 계산하기",
    "kpi1Label": "에너지 순잔고",
    "kpi2Label": "주간 소모 시간",
    "kpi3Label": "주간 충전 시간",
    "meterLabel": "주간 에너지 지속가능성 %",
    "storyBtn": "1080×1920 배터리 카드 (PNG)",
    "metaDesc": "일주일 에너지 방전 시간과 실제 회복 시간을 로컬에서 비교해 가장 큰 누수 지점을 찾고 1080×1920 에너지 지도를 저장하세요.",
    "kicker": "주간 에너지 포트폴리오 • 방전 vs 충전",
    "heroLead": "평일 내내 배터리가 새고 있다면 주말 하루 휴식만으로는 회복되지 않습니다. 60초 만에 주간 소모와 회복의 순잔고를 계산해 보세요.",
    "chip1": "배터리 수지 균형 %",
    "chip2": "1080×1920 에너지 카드",
    "step1Badge": "1단계 • 주간 방전 시간 vs 회복 시간 입력",
    "step1Title": "이번 주의 휴식은 매일 빠져나가는 에너지를 충분히 메우고 있나요?",
    "inputLabel": "선택: 죄책감 없이 절반으로 줄일 수 있는 주간 에너지 누수 1가지:",
    "resultBadge": "2단계 • 주간 에너지 포트폴리오 진단 결과",
    "scriptTitle": "이번 주 내 에너지를 지키는 가드레일",
    "stepsTitle": "배터리를 지키는 3가지 실전 업그레이드",
    "stickyTitle": "생각·신체·번아웃 전반의 스트레스 신호도 함께 확인해 볼까요?",
    "stickySub": "무료 60초 스트레스 수준 자가 체크 실행",
    "stickyBtn": "스트레스 체크 →"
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
    "title": "週間エネルギー消費 vs 充電バッテリー診断 | DopaBrain",
    "heroTitle": "週間エネルギーバッテリー監査（消耗 vs 回復時間）",
    "ctaBtn": "バッテリー残量を計算",
    "storyBtn": "1080×1920 バッテリーカード保存 (PNG)",
    "metaDesc": "1週間の消耗時間と回復・休息時間をローカル比較し、見落としがちなバッテリー漏れを特定して 1080×1920 エネルギーマップを保存。",
    "kicker": "週間エネルギー配分 • 消耗 vs 充電監査",
    "heroLead": "平日に毎日エネルギーが漏れていては週末のケアだけで追いつきません。消耗時間と回復時間の収支を60秒でローカル可視化しましょう。",
    "chip1": "バッテリー収支 %",
    "chip2": "1080×1920 エネルギー図",
    "step1Badge": "STEP 1 • 週の消耗時間と回復時間を入力",
    "step1Title": "1週間の休息は、毎日の消耗をしっかり回収できていますか？",
    "f1Label": "消耗する会議・家事・ストレス時間 (週)",
    "f2Label": "画面オフの完全な休息・回復時間 (週)",
    "f3Label": "夜のながら見・受け身スクロール時間 (週)",
    "f4Label": "深い睡眠・屋外リセット充電時間 (週)",
    "inputLabel": "任意：罪悪感なく半分に減らせそうな週1の消耗源：",
    "resultBadge": "STEP 2 • 週間エネルギー収支判定",
    "kpi1Label": "正味バッテリー収支",
    "kpi2Label": "週間消耗時間",
    "kpi3Label": "実質回復時間",
    "meterLabel": "週間エネルギー持続可能率 %",
    "scriptTitle": "今週のエネルギー防衛ガードレール",
    "stepsTitle": "バッテリーを守る3つの改善アクション",
    "stickyTitle": "思考・身体・燃え尽き全体のストレス症状も可視化しますか？",
    "stickySub": "無料の60秒ストレスレベル診断を開く",
    "stickyBtn": "ストレス診断 →"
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
    "title": "每周精力消耗 vs 真正回血电量审计 | DopaBrain",
    "heroTitle": "每周精力电池审计 — 耗电与回血小时对比",
    "ctaBtn": "审计本周电量平衡",
    "storyBtn": "保存 1080×1920 电量卡 (PNG)",
    "metaDesc": "本地对比每周「耗电小时数」与「真正回血小时数」，揪出隐形能量黑洞，保存你的 1080×1920 周度电量图卡。",
    "kicker": "每周精力收支审计 • 消耗 vs 充能",
    "heroLead": "如果工作日每天都在漏电，周末偶尔休息根本补不回来。60秒本地量化一周的能量进出账，堵住最大漏点。",
    "chip1": "电量结余 %",
    "chip2": "1080×1920 电量图",
    "step1Badge": "STEP 1 • 填写每周消耗工时与恢复小时数",
    "step1Title": "你每周的真实充电量，真的覆盖掉日常耗电了吗？",
    "f1Label": "高耗能会议/琐事/压力时长 (周)",
    "f2Label": "彻底离屏的深度恢复时长 (周)",
    "f3Label": "睡前被动刷屏/无效内耗时长 (周)",
    "f4Label": "优质睡眠与户外阳光充能时长 (周)",
    "inputLabel": "选填：1件可以无愧减少一半的每周消耗事：",
    "resultBadge": "STEP 2 • 每周能量组合结余诊断",
    "kpi1Label": "净电量结余",
    "kpi2Label": "周消耗工时",
    "kpi3Label": "净充能工时",
    "meterLabel": "每周精力可持续指数 %",
    "scriptTitle": "本周电量守护护栏规则",
    "stepsTitle": "保护精力的 3 项实际调整",
    "stickyTitle": "想同时从思维、躯体和倦怠三个维度盘点压力症状吗？",
    "stickySub": "运行免费 60 秒压力水平自测",
    "stickyBtn": "压力测试 →"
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
    "title": "Auditoría Semanal de Batería y Energía | DopaBrain",
    "heroTitle": "Auditoría Semanal de Batería: Desgaste vs. Recarga Real",
    "ctaBtn": "Calcular Batería Semanal",
    "storyBtn": "Guardar Tarjeta Batería 1080×1920 (PNG)",
    "metaDesc": "Compara en local tus horas semanales de desgaste frente a descanso real, detecta tu mayor fuga y guarda tu tarjeta 1080×1920.",
    "kicker": "PORTAFOLIO DE ENERGÍA • DESGASTE VS RECARGA",
    "heroLead": "Un descanso aislado no compensa fugas diarias de lunes a viernes. Compara horas de desgaste contra horas restauradoras en 60 segundos.",
    "chip1": "% Balance de Batería",
    "chip2": "Tarjeta Energía 1080×1920",
    "step1Badge": "PASO 1 • INGRESA HORAS SEMANALES DE DESGASTE VS DESCANSO",
    "step1Title": "¿Tu recarga semanal realmente paga el costo diario?",
    "f1Label": "Reuniones, recados o estrés (h/sem)",
    "f2Label": "Descanso real sin pantallas (h/sem)",
    "f3Label": "Scroll nocturno pasivo (h/sem)",
    "f4Label": "Sueño profundo y aire libre (h/sem)",
    "inputLabel": "Opcional: 1 desgaste semanal que puedes reducir sin culpa:",
    "resultBadge": "PASO 2 • VEREDICTO SEMANAL DE TU BATERÍA",
    "kpi1Label": "Balance Neto",
    "kpi2Label": "Horas de Desgaste",
    "kpi3Label": "Horas de Recarga",
    "meterLabel": "Sostenibilidad Semanal %",
    "scriptTitle": "Tu límite protector de energía esta semana",
    "stepsTitle": "3 mejoras para blindar tu batería",
    "stickyTitle": "¿Quieres mapear síntomas en mente, cuerpo y desgaste?",
    "stickySub": "Haz la evaluación rápida de Nivel de Estrés (60s)",
    "stickyBtn": "Test Estrés →"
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
    "title": "Auditoria Semanal de Bateria Pessoal | DopaBrain",
    "heroTitle": "Auditoria Semanal de Bateria: Dreno vs. Recarga",
    "ctaBtn": "Auditar Minha Bateria",
    "storyBtn": "Salvar Card Bateria 1080×1920 (PNG)",
    "metaDesc": "Compare horas semanais de drenagem versus descanso real localmente, ache seu maior vazamento e salve seu card 1080×1920.",
    "kicker": "AUDITORIA DE ENERGIA • DRENO VS RECARGA",
    "heroLead": "Um dia de spa não conserta uma semana inteira vazando bateria. Compare horas drenantes e restauradoras localmente em 60 segundos.",
    "chip1": "Saldo da Bateria %",
    "chip2": "Card Energia 1080×1920",
    "step1Badge": "PASSO 1 • INFORME HORAS SEMANAIS DE DRENO VS RECARGA",
    "step1Title": "Sua recuperação semanal realmente paga o gasto dos seus dias?",
    "f1Label": "Reuniões, tarefas e estresse (h/sem)",
    "f2Label": "Descanso real sem telas (h/sem)",
    "f3Label": "Rolagem passiva à noite (h/sem)",
    "f4Label": "Sono profundo e ar livre (h/sem)",
    "inputLabel": "Opcional: 1 dreno semanal que dá para cortar pela metade sem culpa:",
    "resultBadge": "PASSO 2 • VEREDITO DA SUA BATERIA SEMANAL",
    "kpi1Label": "Saldo Líquido",
    "kpi2Label": "Horas de Dreno",
    "kpi3Label": "Horas Restauradoras",
    "meterLabel": "Sustentabilidade Semanal %",
    "scriptTitle": "Regra de proteção de energia para esta semana",
    "stepsTitle": "3 ajustes para preservar sua bateria",
    "stickyTitle": "Quer mapear estresse na mente, no corpo e desgaste?",
    "stickySub": "Faça o Teste rápido de Estresse (60 segundos, grátis)",
    "stickyBtn": "Teste Estresse →"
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
    "title": "Wöchentlicher Energie-Leck & Akku-Audit | DopaBrain",
    "heroTitle": "Wöchentliches Energie-Batterie-Audit (Raub vs. Tanken)",
    "ctaBtn": "Wochen-Akku berechnen",
    "storyBtn": "1080×1920 Batterie-Karte speichern (PNG)",
    "metaDesc": "Vergleiche wöchentliche Energieräuber mit echter Erholungszeit lokal, erkenne dein größtes Leck und sichere dir deine 1080×1920 Energie-Karte.",
    "kicker": "ENERGIE-PORTFOLIO • VERBRAUCH VS ERHOLUNG",
    "heroLead": "Ein Wellness-Tag gleicht keine fünf Arbeitstage voller Lecks aus. Vergleiche Stress- mit Erholungsstunden lokal in 60 Sekunden.",
    "chip1": "Batterie-Bilanz %",
    "chip2": "1080×1920 Energie-Karte",
    "step1Badge": "SCHRITT 1 • WOCHENSTUNDEN VERBRAUCH VS ERHOLUNG ANGEBEN",
    "step1Title": "Deckt deine Erholung den echten täglichen Energieverlust ab?",
    "f1Label": "Stress-Calls & Pflichten (Std./Woche)",
    "f2Label": "Echte bildschirmfreie Erholung (Std./Wo.)",
    "f3Label": "Spätes Doomscrolling (Std./Woche)",
    "f4Label": "Tiefschlaf & Zeit im Freien (Std./Wo.)",
    "inputLabel": "Optional: 1 wöchentlicher Energieräuber, den du schuldlos halbieren kannst:",
    "resultBadge": "SCHRITT 2 • DEIN WOCHEN-BATTERIE-URTEIL",
    "kpi1Label": "Netto-Akkustatus",
    "kpi2Label": "Abfluss-Stunden",
    "kpi3Label": "Erholungsstunden",
    "meterLabel": "Wochen-Nachhaltigkeit %",
    "scriptTitle": "Deine Energie-Leitplanke für diese Woche",
    "stepsTitle": "3 Upgrades für vollen Akku",
    "stickyTitle": "Stresssignale über Körper, Geist und Erschöpfung prüfen?",
    "stickySub": "Kostenlosen 60-Sekunden-Stresstest starten",
    "stickyBtn": "Stresstest →"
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
    "title": "Audit Batterie Énergie Hebdomadaire (Fuites vs Recharge) | DopaBrain",
    "heroTitle": "Audit Batterie Hebdomadaire : Dépense vs. Recharge Réelle",
    "ctaBtn": "Auditer Ma Batterie",
    "storyBtn": "Enregistrer Carte Batterie 1080×1920 (PNG)",
    "metaDesc": "Comparez vos heures hebdomadaires de fuite et de vrai repos en local, repérez votre principale perte et sauvez votre carte 1080×1920.",
    "kicker": "BILAN ÉNERGÉTIQUE • DRAIN VS RECHARGE",
    "heroLead": "Une journée de détente ne compense pas cinq jours de fuites silencieuses. Comparez vos heures de charge et de repos en 60 secondes.",
    "chip1": "Solde Batterie %",
    "chip2": "Carte Énergie 1080×1920",
    "step1Badge": "ÉTAPE 1 • HEURES DE DRAIN VS RÉCUPÉRATION PAR SEMAINE",
    "step1Title": "Votre récupération hebdomadaire couvre-t-elle vraiment vos journées ?",
    "f1Label": "Appels stressants & corvées (h/sem)",
    "f2Label": "Vrai repos sans écran (h/sem)",
    "f3Label": "Scroll tardif passif (h/sem)",
    "f4Label": "Sommeil profond & plein air (h/sem)",
    "inputLabel": "Optionnel : 1 fuite hebdomadaire à réduire sans culpabilité :",
    "resultBadge": "ÉTAPE 2 • BILAN DE VOTRE BATTERIE HEBDO",
    "kpi1Label": "Solde Batterie Net",
    "kpi2Label": "Heures de Drain",
    "kpi3Label": "Heures Ressource",
    "meterLabel": "Durabilité Hebdo %",
    "scriptTitle": "Votre garde-fou énergétique cette semaine",
    "stepsTitle": "3 gestes pour protéger votre batterie",
    "stickyTitle": "Cartographier aussi vos signaux de stress corps et esprit ?",
    "stickySub": "Lancez le bilan gratuit Niveau de Stress (60 s)",
    "stickyBtn": "Test Stress →"
  }
};
  var AXES = [
  {
    "id": "calm",
    "en": "Mental quiet after finishing work vs lingering mental tabs (1-5)",
    "ko": "퇴근 후 머릿속 업무 생각 스위치를 끄는 정도 (1-5)",
    "ja": "仕事後の切り替えやすさ",
    "zh": "下班后能否顺畅抽离工作思考",
    "es": "Desconexión mental post-trabajo",
    "pt": "Desconexão pós-trabalho",
    "de": "Mentales Abschalten nach Feierabend",
    "fr": "Déconnexion mentale après le travail"
  },
  {
    "id": "play",
    "en": "Guilt-free hobbies or joy with zero productivity goal (1-5)",
    "ko": "성과·자기계발 목적이 전혀 없는 순수한 취미/놀이 비율 (1-5)",
    "ja": "目的のない純粋な遊び・趣味の充実度",
    "zh": "不带KPI目标的纯玩乐时间",
    "es": "Ocio genuino sin culpa",
    "pt": "Lazer genuíno sem culpa",
    "de": "Zweckfreie Freude & Hobbys",
    "fr": "Loisirs purs sans culpabilité"
  },
  {
    "id": "sayingno",
    "en": "Saying \"not this week\" to low-value requests smoothly (1-5)",
    "ko": "덜 중요한 부탁이나 모임에 부드럽게 거절하는 빈도 (1-5)",
    "ja": "優先度の低い依頼を断れる度合い",
    "zh": "婉拒低价值消耗请求的果断度",
    "es": "Capacidad de poner límites",
    "pt": "Capacidade de dizer não",
    "de": "Klar Nein sagen zu Energie-Fressern",
    "fr": "Savoir dire non sans culpabiliser"
  }
];
  var TIERS = {
  "high": {
    "enT": "Green Surplus — Resilient Weekly Battery",
    "enD": "Restoration exceeds or cleanly balances stressors. Maintain non-negotiable off-screen recovery blocks.",
    "enS": "\"Protect Sunday evening and morning walk like non-negotiable client appointments.\"",
    "enL": [
      "Keep evening screens out 45m before bed.",
      "Defend low-priority declines calmly.",
      "Channel surplus clarity into creative flagship goals."
    ],
    "koT": "그린 흑자 배터리 — 회복력이 탄탄한 주간",
    "koD": "소모 대비 진짜 충전 비율이 건강합니다. 현재의 오프라인 회복 루틴을 그대로 유지하세요.",
    "koS": "“일요일 저녁과 평일 산책 블록을 가장 중요한 VIP 약속처럼 사수하기.”",
    "koL": [
      "잠들기 45분 전 스마트폰 침대 밖 거치 유지",
      "덜 급한 약속 거절 습관 꾸준히 유지",
      "남는 여유 에너지를 내가 정말 원하는 목표 1개에 집중"
    ],
    "deT": "Grün — Gesunder Energie-Überschuss",
    "deD": "Erholung trägt deine Wochenlast zuverlässig.",
    "deS": "„Regenerations-Blöcke wie VIP-Termine schützen.“",
    "deL": [
      "Weiterhin abends 45 Min. bildschirmfrei bleiben."
    ],
    "frT": "Vert — Batterie Énergétique Excédentaire",
    "frD": "Votre récupération compense solidement vos efforts.",
    "frS": "« Protéger les plages sans écran comme des rendez-vous sacrés. »",
    "frL": [
      "Conservez vos vraies pauses hors-écran du soir."
    ],
    "jaT": "黒字バッテリー（健全バランス）",
    "jaD": "回復時間が消費をしっかり補えています。",
    "jaS": "「オフラインの回復枠をVIP予定として死守。」",
    "jaL": [
      "今の休息リズムを維持する。"
    ],
    "zhT": "绿灯正电量盈余",
    "zhD": "充能节奏足以平衡本周消耗。",
    "zhS": "“把离线修复时段当成不可取消的重要日程。”",
    "zhL": [
      "睡前保持45分钟无屏缓冲。"
    ],
    "esT": "Superávit Saludable",
    "esD": "Buen balance de recuperación.",
    "esS": "\"Protege tus bloques sin pantalla.\"",
    "esL": [
      "Mantén tus límites semanales."
    ],
    "ptT": "Superávit Saudável",
    "ptD": "Recarga cobre bem o desgaste.",
    "ptS": "\"Proteja horários offline na agenda.\"",
    "ptL": [
      "Preserve pausas reais de fim de semana."
    ]
  },
  "mid": {
    "enT": "Yellow Break-Even — Swap Passive Scroll For Real Rest",
    "enD": "You spend lots of \"rest\" hours on feeds that actually keep draining prefrontal focus.",
    "enS": "\"Cut just 30m of late-night feed drain tonight -> net gain doubles immediately.\"",
    "enL": [
      "Trade 30 min passive feed for music, stretch, or hot shower.",
      "Bundle 1 batch chore night instead of daily decision drip.",
      "Build 1 personal Starter inside Dopamine Menu Builder."
    ],
    "koT": "황색 손익분기 — 가짜 휴식(쇼츠)을 진짜 휴식으로 30분만 바꾸세요",
    "koD": "쉬는 시간은 있는 것 같은데 스마트폰 피드로 오히려 머리가 더 피곤해지고 있습니다.",
    "koS": "“야간 쇼츠·릴스 30분만 진짜 오프라인 쉼으로 바꾸면 배터리 흑자 전환!”",
    "koL": [
      "오늘 밤 스크롤 30분을 따뜻한 샤워·음악 15분으로 대체",
      "자잘한 집안일·장보기를 한 번에 몰아 처리해 피로 줄이기",
      "도파민 메뉴판 빌더로 무비용 기분전환 고르기"
    ],
    "deT": "Gelb — Nullsummen-Woche (Echtes Ausruhen fehlt)",
    "deD": "Passives Scrollen wirkt wie Pause, leert aber heimlich den Akku.",
    "deS": "„30 Min. Handy-Scrollen durch echte Offline-Ruhe ersetzen.“",
    "deL": [
      "Heute 30 Min. Social-Feed gegen Spaziergang oder Dusche tauschen."
    ],
    "frT": "Orange — Équilibre Fragile (Faux Repos)",
    "frD": "Les écrans du soir donnent l’illusion du repos mais vident encore la batterie.",
    "frS": "« Remplacer 30 min de scroll nocturne par du vrai repos hors écran. »",
    "frL": [
      "Piochez une activité douce dans le Menu Dopamine."
    ],
    "jaT": "損益分岐ゾーン — 偽の休息に注意",
    "jaD": "スマホ視聴を本当の休息に30分置き換えるだけで大きく改善します。",
    "jaS": "「夜のスクロール30分をオフライン休息へ置換。」",
    "jaL": [
      "ドーパミンメニューで代替案を作る。"
    ],
    "zhT": "黄灯紧平衡 — 警惕“假休息真耗电”",
    "zhD": "表面在躺着刷手机，实则大脑还在高频消耗。",
    "zhS": "“今晚少刷30分钟手机，立刻转正净电量。”",
    "zhL": [
      "用热水澡或纯音乐代替睡前信息流。"
    ],
    "esT": "Equilibrio Frágil",
    "esD": "Cambia scroll por descanso real.",
    "esS": "\"Reemplaza 30 min de feed hoy.\"",
    "esL": [
      "Menos pantalla tras la cena."
    ],
    "ptT": "Empate Frágil",
    "ptD": "Troque scroll por descanso real.",
    "ptS": "\"Substitua 30 min de tela à noite.\"",
    "ptL": [
      "Use o Menu de Dopamina hoje."
    ]
  },
  "low": {
    "enT": "Red Battery Deficit — Immediate Drain Cut Needed",
    "enD": "Cumulative weekly drains far outpace recovery. Trying harder right now deepens fatigue; trim 2 obligations immediately.",
    "enS": "\"Battery deficit active: cancel or postpone 2 optional commitments this week guilt-free.\"",
    "enL": [
      "Cancel 1 non-urgent social/chore drain before Friday.",
      "Drop late-night feed drain using a phone-across-the-room rule.",
      "Start Workplace Burnout 14d Roadmap for structured recovery."
    ],
    "koT": "적색 만성 적자 배터리 — 즉시 소모 2개 감축 필요",
    "koD": "충전량보다 방전 속도가 훨씬 빠릅니다. 더 열심히 노력할수록 소진이 심해지니 이번 주 일정 2개를 덜어내세요.",
    "koS": "“배터리 적자 경보: 이번 주 급하지 않은 모임·과업 2개만 죄책감 없이 다음 주로 미루기.”",
    "koL": [
      "이번 주 내로 안 급한 외부 약속·부탁 1~2개 정중히 연기하기",
      "잠들기 전 폰을 손 닿지 않는 충전기에 꽂아두기",
      "직장 번아웃 14일 회복 로드맵으로 경계 재설계"
    ],
    "deT": "Rot — Chronisches Akku-Defizit",
    "deD": "Ohne echte Streichliste wächst Erschöpfung jede Woche weiter.",
    "deS": "„Diese Woche schuldlos 2 optionale Termine streichen.“",
    "deL": [
      "Handy abends außerhalb des Betts laden & Burnout-Plan öffnen."
    ],
    "frT": "Rouge — Déficit Énergétique Net",
    "frD": "Coupez 2 obligations facultatives cette semaine pour stopper l’érosion.",
    "frS": "« Déficit actif : reporter 2 engagements non vitaux cette semaine sans culpabilité. »",
    "frL": [
      "Posez le téléphone hors de portée la nuit et ouvrez le Plan Burn-out 14j."
    ],
    "jaT": "赤字バッテリー — 負荷削減が急務",
    "jaD": "今週中に不要な予定を1〜2件減らして回復枠を作りましょう。",
    "jaS": "「今週の不要な予定を2つ来週へ先送りする。」",
    "jaL": [
      "バーンアウト14日計画も確認。"
    ],
    "zhT": "红灯严重透支 — 必须立刻减负",
    "zhD": "消耗远超回血，本周需果断砍掉两件低价值消耗。",
    "zhS": "“电量透支：本周至少推掉两件非必要消耗事。”",
    "zhL": [
      "开启14天倦怠恢复路线图重新定界。"
    ],
    "esT": "Déficit Crítico",
    "esD": "Cancela 2 compromisos no urgentes.",
    "esS": "\"Pospón 2 tareas opcionales esta semana.\"",
    "esL": [
      "Abre el plan Burnout 14 días."
    ],
    "ptT": "Déficit Energético Crítico",
    "ptD": "Corte 2 drains opcionais esta semana.",
    "ptS": "\"Cancele ou adie 2 compromissos opcionais.\"",
    "ptL": [
      "Abra o Plano Burnout 14d agora."
    ]
  }
};
  var STORAGE_KEY = "dopabrain_weekly_battery_v1";
  var state = { lang: 'en', f1: 34, f2: 8, f3: 10, f4: 12, vals: {}, note: '' };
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
    
      var drain = Math.max(1, (state.f1 || 0) + (state.f3 || 0));
      var charge = Math.max(0, (state.f2 || 0) + (state.f4 || 0));
      var sum = 0; AXES.forEach(function (x) { sum += Number(state.vals[x.id]) || 3; });
      var rawRatio = charge / (drain + charge);
      var pct = Math.min(98, Math.max(8, Math.round(rawRatio * 110 + ((sum - 3) / 12) * 18)));
      var bal = pct >= 55 ? '+' + (pct - 50) + '%' : '-' + (50 - pct) + '%';
      var band = pct >= 62 ? 'high' : pct >= 38 ? 'mid' : 'low';
      return { k1: bal, k2: drain + ' h', k3: charge + ' h', pct: pct, band: band, tier: TIERS[band] };
    
  }
  function renderResult(emit) {
    ['f1', 'f2', 'f3', 'f4'].forEach(function (k) { var el = document.getElementById(k); if (el) state[k] = Number(el.value); });
    var inp = document.getElementById('noteInput'); state.note = inp ? inp.value.trim() : '';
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
    if (emit && typeof window.gtag === 'function') window.gtag('event', "weekly_battery_complete", { tool_slug: "weekly-energy-audit-battery-planner", result_band: res.band, locale: state.lang });
  }
  function saveLocal() { try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (_) {} }
  function loadLocal() { try { var raw = localStorage.getItem(STORAGE_KEY); if (!raw) return; var p = JSON.parse(raw); if (p && typeof p === 'object') { if (p.vals) state.vals = Object.assign(state.vals, p.vals); ['f1','f2','f3','f4'].forEach(function(k){ if (p[k] !== undefined) state[k] = Number(p[k]); }); if (typeof p.note === 'string') state.note = p.note; } } catch (_) {} }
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
    ['f1','f2','f3','f4'].forEach(function(k){ var el = document.getElementById(k); if (el) el.value = String(state[k]); });
    var ni = document.getElementById('noteInput'); if (ni && state.note) ni.value = state.note;
    document.getElementById('runBtn').addEventListener('click', function () { renderResult(true); });
    document.getElementById('resetBtn').addEventListener('click', function () { AXES.forEach(function (ax) { state.vals[ax.id] = 3; }); state.f1 = 34; state.f2 = 8; state.f3 = 10; state.f4 = 12; state.note = ''; ['f1','f2','f3','f4'].forEach(function(k){ var el = document.getElementById(k); if (el) el.value = String(state[k]); }); if (ni) ni.value = ''; try { localStorage.removeItem(STORAGE_KEY); } catch (_) {} document.getElementById('resultCard').hidden = true; buildAxes(); });
    document.getElementById('copyBtn').addEventListener('click', function () { var txt = document.getElementById('scriptOut').textContent; if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(function () { showToast(t('copied')); }).catch(function () {}); });
    document.getElementById('shareBtn').addEventListener('click', function () { var shareUrl = "https://dopabrain.com/portal/tools/weekly-energy-audit-battery-planner.html" + (state.lang === 'en' ? '#friend' : '?lang=' + state.lang + '#friend'); if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {}); });
    var storyBtn = document.getElementById('storyCardBtn');
    if (storyBtn) {
      storyBtn.dataset.storyBound = '1';
      storyBtn.addEventListener('click', function () {
        if (!window.DopaBrainStoryCard) return;
        var res = compute(); var lk = locKey();
        window.DopaBrainStoryCard.downloadStoryCard({
          slug: "weekly-energy-audit-battery-planner", filename: "dopabrain-weekly-energy-audit-battery-planner-card.png",
          footerUrl: "dopabrain.com/portal/tools/weekly-energy-audit-battery-planner.html",
          emoji: "🔋", badge: "ENERGY PORTFOLIO AUDIT • DRAIN VS RECHARGE",
          headline: res.tier[lk + 'T'] || res.tier.enT, subtitle: res.k1 + ' · ' + res.k2,
          metrics: [{ label: "Weekly Recovery Ratio", pct: res.pct, valueText: res.pct + '%', color: "#10b981" }],
          takeawayLabel: t('scriptTitle'), takeaway: res.tier[lk + 'S'] || res.tier.enS,
          accent: "#10b981", accent2: "#38bdf8"
        });
        showToast(t('savedCard'));
      });
    }
    window.i18n = { getLanguage: function () { return state.lang; }, setLanguage: function (l) { if (SUPPORTED.indexOf(l) !== -1) { state.lang = l; applyI18n(); } }, t: t };
    applyI18n();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
