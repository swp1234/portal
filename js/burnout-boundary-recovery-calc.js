/* Burnout Load vs. Recovery Capacity Calculator
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "Burnout Load vs. Recovery Capacity Calculator | DopaBrain",
    "metaDesc": "Working harder while feeling emptier every week? Compare 5 weekly depletion drains against your real recovery margin locally and get a concrete 7-day load-trimming plan.",
    "kicker": "LOAD VS. RECOVERY • 7-DAY REBALANCE",
    "heroTitle": "Burnout Load vs. Recovery Capacity Calculator",
    "heroLead": "Working harder while feeling emptier every week? Compare 5 weekly depletion drains against your real recovery margin locally and get a concrete 7-day load-trimming plan.",
    "chip1": "5 Burnout Drains",
    "chip2": "7-Day Trim Plan",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • RATE WEEKLY DEPLETION DRIVERS (1 = SUSTAINABLE, 5 = CRITICAL)",
    "step1Title": "Where is weekly output outrunning your recovery capacity?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: One non-essential obligation I can pause, shrink, or delegate this week (100% local):",
    "ctaBtn": "Calculate Recovery Margin",
    "resultBadge": "STEP 2 • YOUR 7-DAY RECOVERY & BOUNDARY PLAN",
    "noteTitle": "My One Load-Trim Commitment This Week",
    "meterLabel": "Weekly Recovery Margin",
    "scriptTitle": "Clean Capacity-Boundary Script",
    "stepsTitle": "3 Practical Moves to Restore Positive Margin",
    "stickyTitle": "Check your full Burnout Reflection Profile next",
    "stickySub": "Free 12-language burnout reflection • Zero signup",
    "stickyBtn": "Burnout Test →",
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
    "title": "번아웃 부하 vs 회복 용량 계산기 | DopaBrain",
    "metaDesc": "매주 열심히 사는데도 회복은 안 되고 점점 비어가는 느낌인가요? 5가지 주간 소진 요인을 점검해 현실적인 7일 부하 감축 플랜을 만드세요.",
    "kicker": "번아웃 부하 vs 회복 용량 계산기",
    "heroTitle": "번아웃 부하 vs 회복 용량 계산기",
    "heroLead": "매주 열심히 사는데도 회복은 안 되고 점점 비어가는 느낌인가요? 5가지 주간 소진 요인을 점검해 현실적인 7일 부하 감축 플랜을 만드세요.",
    "chip1": "5가지 소진 요인",
    "chip2": "7일 부하 감축",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 주간 소진 요인 점검 (1 = 지속 가능, 5 = 한계 임박)",
    "step1Title": "이번 주 내 회복 용량을 가장 크게 초과하는 소진 요인은?",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
    "inputLabel": "선택: 이번 주 잠시 멈추거나 줄이거나 위임할 비핵심 의무 1가지 (100% 로컬):",
    "ctaBtn": "회복 여유도 & 7일 플랜 계산",
    "resultBadge": "2단계 • 7일 번아웃 회복 & 경계 플랜",
    "noteTitle": "이번 주 내가 덜어낼 1가지",
    "meterLabel": "주간 회복 여유율",
    "scriptTitle": "업무·일정 용량을 지키는 정중한 문장",
    "stepsTitle": "회복 여유를 플러스로 돌리는 3가지 실천",
    "stickyTitle": "나의 전체 번아웃 자가점검 프로필 확인하기",
    "stickySub": "가입 없는 무료 번아웃 다차원 분석",
    "stickyBtn": "번아웃 테스트 →",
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
    "title": "倦怠负荷与恢复容量计算器 | DopaBrain",
    "heroTitle": "倦怠负荷与恢复容量计算器",
    "heroLead": "对比5项每周消耗源与真实恢复余量，生成7天减负与边界计划。",
    "metaDesc": "越忙越觉得心里空虚？在本地将5项每周消耗源与真实恢复容量对比，生成切实可行的7天减负与边界计划。",
    "kicker": "负荷与恢复 • 7天精力再平衡",
    "chip1": "5项倦怠消耗",
    "chip2": "7天减负计划",
    "step1Badge": "第1步 • 评估每周消耗驱动力（1 = 可持续，5 = 临界过载）",
    "step1Title": "本周哪些消耗正明显超出你的恢复容量？",
    "inputLabel": "可选：本周我可以暂停、缩小或委派的 1 项非核心义务（100% 本地）：",
    "ctaBtn": "计算恢复余量与 7 天减负计划",
    "resultBadge": "第2步 • 你的 7 天恢复与边界方案",
    "noteTitle": "本周减负 1 项承诺",
    "meterLabel": "每周恢复余量",
    "scriptTitle": "清晰的容量边界沟通话术",
    "stepsTitle": "恢复正余量的 3 个实用行动",
    "stickyTitle": "想全面了解你的倦怠自我觉察档案吗？",
    "stickySub": "免费 12 语种倦怠多维测验 • 无需注册",
    "stickyBtn": "倦怠测验 →"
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
    "title": "バーンアウト負荷 vs 回復容量計算 | DopaBrain",
    "heroTitle": "バーンアウト負荷 vs 回復容量計算",
    "heroLead": "5つの消耗要因と回復余力を比較し、7日間の負荷軽減プランを作成します。",
    "metaDesc": "毎週頑張るほど空っぽになる感覚はありませんか？5つの消耗要因と回復余力を比較し、具体的な7日間の負荷削減プランを作成します。",
    "kicker": "負荷 vs 回復 • 7日間リバランス",
    "chip1": "5つの消耗要因",
    "chip2": "7日負荷調整",
    "step1Badge": "ステップ1 • 週間消耗要因を評価（1 = 持続可能、5 = 限界に近い）",
    "step1Title": "今週、回復容量を大きく上回っている負担はどこですか？",
    "inputLabel": "任意：今週やめたり縮小・委任できる非コア義務1つ（100%ローカル）：",
    "ctaBtn": "回復余力と7日プランを計算",
    "resultBadge": "ステップ2 • 7日間バーンアウト回復・境界プラン",
    "noteTitle": "今週手放す1つの負荷",
    "meterLabel": "週間回復マージン",
    "scriptTitle": "キャパシティを守る丁寧な境界フレーズ",
    "stepsTitle": "回復余力をプラスに戻す3つの実践",
    "stickyTitle": "現在のバーンアウト傾向を詳しくチェックしてみませんか？",
    "stickySub": "登録不要の無料バーンアウト自己診断",
    "stickyBtn": "バーンアウト診断 →"
  },
  "es": {
    "chip3": "100% privado (local)",
    "skip": "Ir a la herramienta",
    "back": "← Mental Wellness Lab",
    "langLabel": "Idioma:",
    "resetBtn": "Reiniciar",
    "storyBtn": "Guardar Tarjeta Resumen 1080×1920 (PNG)",
    "copyBtn": "Copiar Guion",
    "shareBtn": "Compartir",
    "faqTitle": "Preguntas frecuentes",
    "refTitle": "Marcos Psicológicos y Referencias",
    "discTitle": "Aviso de autorreflexión editorial:",
    "discText": "Este espacio interactivo es una herramienta educativa de autorreflexión; no constituye diagnóstico clínico ni tratamiento médico.",
    "privacy": "Política de Privacidad",
    "terms": "Términos",
    "copied": "¡Plan copiado!",
    "shared": "¡Enlace copiado!",
    "savedCard": "¡Tarjeta resumen 1080×1920 guardada!",
    "title": "Calculadora Carga Burnout vs. Capacidad de Recuperación | DopaBrain",
    "metaDesc": "¿Trabajas más mientras te sientes más vacío/a cada semana? Compara 5 desgastes semanales frente a tu margen real y obtén un plan de recorte de 7 días.",
    "kicker": "CARGA VS. RECUPERACIÓN • REEQUILIBRIO 7 DÍAS",
    "heroTitle": "Calculadora de Burnout vs. Recuperación",
    "heroLead": "¿Sientes más agotamiento cada semana pese al esfuerzo? Compara 5 fugas semanales contra tu capacidad real de recuperación y arma un plan de recorte de 7 días.",
    "chip1": "5 fugas de burnout",
    "chip2": "Plan recorte 7 días",
    "step1Badge": "PASO 1 • MIDE TUS FACTORES DE DESGASTE SEMANAL (1 = SOSTENIBLE, 5 = CRÍTICO)",
    "step1Title": "¿Dónde supera el ritmo semanal a tu capacidad de recuperación?",
    "step1Sub": "Tus respuestas quedan 100% privadas en este navegador; no se guarda nada fuera.",
    "inputLabel": "Opcional: 1 obligación no esencial que puedo pausar, achicar o delegar (100% local):",
    "ctaBtn": "Calcular Margen de Recuperación",
    "resultBadge": "PASO 2 • TU PLAN DE LÍMITES Y RECUPERACIÓN 7 DÍAS",
    "noteTitle": "Mi Compromiso de Recorte de Carga Esta Semana",
    "meterLabel": "Margen Semanal de Recuperación",
    "scriptTitle": "Guion Claro de Límite de Capacidad",
    "stepsTitle": "3 Medidas Prácticas para Volver a Margen Positivo",
    "stickyTitle": "Revisa tu Perfil Completo de Reflexión Burnout",
    "stickySub": "Evaluación privada en 12 idiomas • Sin registro",
    "stickyBtn": "Test Burnout →"
  },
  "pt": {
    "chip3": "100% privado (local)",
    "skip": "Ir para a ferramenta",
    "back": "← Mental Wellness Lab",
    "langLabel": "Idioma:",
    "resetBtn": "Reiniciar",
    "storyBtn": "Salvar Card Resumo 1080×1920 (PNG)",
    "copyBtn": "Copiar Script",
    "shareBtn": "Compartilhar",
    "faqTitle": "Perguntas frequentes",
    "refTitle": "Referências Psicológicas e Científicas",
    "discTitle": "Aviso de autorreflexão editorial:",
    "discText": "Este espaço interativo é uma ferramenta educativa de autorreflexão; não substitui diagnóstico clínico nem tratamento médico.",
    "privacy": "Política de Privacidade",
    "terms": "Termos",
    "copied": "Plano copiado!",
    "shared": "Link copiado!",
    "savedCard": "Card resumo 1080×1920 salvo!",
    "title": "Calculadora Carga de Burnout vs. Recuperação | DopaBrain",
    "metaDesc": "Trabalhando mais e se sentindo mais vazio(a) toda semana? Compare 5 desgastes semanais com sua margem real e gere um plano de corte de 7 dias.",
    "kicker": "CARGA VS. RECUPERAÇÃO • REEQUILÍBRIO 7 DIAS",
    "heroTitle": "Calculadora de Burnout vs. Recuperação",
    "heroLead": "Sentindo o tanque mais vazio a cada semana? Compare 5 drenos semanais com sua capacidade real de recuperação e receba um plano prático de corte de 7 dias.",
    "chip1": "5 drenos de burnout",
    "chip2": "Plano corte 7 dias",
    "step1Badge": "PASSO 1 • AVALIE OS DESGASTES DA SEMANA (1 = SUSTENTÁVEL, 5 = CRÍTICO)",
    "step1Title": "Onde a cobrança semanal está passando da sua margem de recuperação?",
    "step1Sub": "Suas respostas ficam 100% privadas neste navegador — nada é enviado.",
    "inputLabel": "Opcional: 1 obrigação não essencial que posso pausar, reduzir ou delegar (100% local):",
    "ctaBtn": "Calcular Margem de Recuperação",
    "resultBadge": "PASSO 2 • SEU PLANO DE LIMITES E RECUPERAÇÃO 7 DIAS",
    "noteTitle": "Meu Compromisso de Corte Esta Semana",
    "meterLabel": "Margem Semanal de Recuperação",
    "scriptTitle": "Script Limpo de Limite de Capacidade",
    "stepsTitle": "3 Ações Práticas Para Voltar à Margem Positiva",
    "stickyTitle": "Cheque seu Perfil Completo de Burnout em seguida",
    "stickySub": "Reflexão gratuita em 12 idiomas • Sem cadastro",
    "stickyBtn": "Teste Burnout →"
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
    "title": "Burnout-Last vs. Erholungs-Rechner | DopaBrain",
    "heroTitle": "Burnout-Last vs. Erholungs-Rechner",
    "heroLead": "Vergleiche 5 Erschöpfungsfaktoren mit deiner Erholungsreserve für einen 7-Tage-Plan.",
    "metaDesc": "Jede Woche mehr Einsatz, doch innerlich leerer? Vergleiche 5 Erschöpfungstreiber mit deiner realen Erholungsreserve für einen konkreten 7-Tage-Entlastungsplan.",
    "kicker": "LAST VS. ERHOLUNG • 7-TAGE-REBALANCE",
    "chip1": "5 Burnout-Treiber",
    "chip2": "7-Tage-Plan",
    "step1Badge": "SCHRITT 1 • WÖCHENTLICHE BELASTUNGEN BEWERTEN (1 = NACHHALTIG, 5 = KRITISCH)",
    "step1Title": "Wo übersteigt der Wochen-Output deine Erholungskapazität?",
    "inputLabel": "Optional: Eine nicht-essenzielle Pflicht zum Pausieren oder Kürzen (100 % lokal):",
    "ctaBtn": "Erholungsreserve berechnen",
    "resultBadge": "SCHRITT 2 • DEIN 7-TAGE-ERHOLUNGS- UND GRENZENPLAN",
    "noteTitle": "Mein Entlastungs-Versprechen diese Woche",
    "meterLabel": "Wöchentliche Erholungsreserve",
    "scriptTitle": "Klares Kapazitäts-Grenz-Skript",
    "stepsTitle": "3 praktische Schritte zurück in ein positives Polster",
    "stickyTitle": "Möchtest du dein vollständiges Burnout-Profil prüfen?",
    "stickySub": "Kostenloser Burnout-Selbstcheck ohne Anmeldung",
    "stickyBtn": "Burnout-Test →"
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
    "title": "Calculateur Charge Burn-out vs Récupération | DopaBrain",
    "heroTitle": "Calculateur Charge Burn-out vs Récupération",
    "heroLead": "Comparez 5 facteurs d’épuisement à votre marge réelle pour un plan d’allègement 7 jours.",
    "metaDesc": "Travailler plus tout en se sentant plus vide ? Comparez 5 facteurs d’épuisement hebdomadaire à votre marge réelle pour un plan d’allègement sur 7 jours.",
    "kicker": "CHARGE VS RÉCUPÉRATION • RÉÉQUILIBRAGE 7 JOURS",
    "chip1": "5 Fuites Burn-out",
    "chip2": "Plan 7 Jours",
    "step1Badge": "ÉTAPE 1 • ÉVALUEZ VOS FACTEURS D’ÉPUISEMENT (1 = DURABLE, 5 = CRITIQUE)",
    "step1Title": "Où la charge hebdomadaire dépasse-t-elle votre capacité de récupération ?",
    "inputLabel": "Optionnel : Une tâche secondaire à mettre en pause cette semaine (100 % local) :",
    "ctaBtn": "Calculer ma marge de récupération",
    "resultBadge": "ÉTAPE 2 • VOTRE PLAN RÉCUPÉRATION & LIMITES 7 JOURS",
    "noteTitle": "Mon engagement d’allègement",
    "meterLabel": "Marge de récupération hebdo",
    "scriptTitle": "Script clair de limite de capacité",
    "stepsTitle": "3 actions concrètes pour restaurer une marge positive",
    "stickyTitle": "Envie d’évaluer votre profil complet de fatigue ?",
    "stickySub": "Test d’auto-réflexion Burn-out gratuit • Sans inscription",
    "stickyBtn": "Test Burn-out →"
  },
  "ru": {
    "title": "Калькулятор выгорания и запаса восстановления | DopaBrain",
    "heroTitle": "Калькулятор выгорания и запаса восстановления",
    "heroLead": "Сравните 5 источников истощения с вашим ресурсом и составьте план разгрузки на 7 дней.",
    "back": "← Wellness Lab"
  },
  "hi": {
    "title": "बर्नआउट लोड बनाम रिकवरी कैलकुलेटर | DopaBrain",
    "heroTitle": "बर्नआउट लोड बनाम रिकवरी कैलकुलेटर",
    "heroLead": "5 साप्ताहिक थकान कारकों की जांच करें और 7-दिन का व्यावहारिक रिकवरी प्लान बनाएं।",
    "back": "← Wellness Lab"
  },
  "id": {
    "title": "Kalkulator Beban Burnout vs. Pemulihan | DopaBrain",
    "heroTitle": "Kalkulator Beban Burnout vs. Pemulihan",
    "heroLead": "Bandingkan 5 penguras mingguan dengan ruang pulih Anda untuk rencana 7 hari.",
    "back": "← Wellness Lab"
  },
  "tr": {
    "title": "Tükenmişlik Yükü ve Toparlanma Hesaplayıcı | DopaBrain",
    "heroTitle": "Tükenmişlik Yükü ve Toparlanma Hesaplayıcı",
    "heroLead": "5 haftalık yorgunluk kaynağını ölçün ve 7 günlük yük azaltma planı kurun.",
    "back": "← Wellness Lab"
  }
};
  var AXES = [
  {
    "id": "hours_creep",
    "en": "After-Hours Bleed — Work thoughts or messages spilling into evenings and weekends",
    "ko": "퇴근 후 침범 — 저녁·주말에도 업무 메시지와 걱정이 계속 이어짐",
    "zh": "下班后思维渗透 — 晚上和周末仍在反复想工作或收消息",
    "ja": "時間外の侵食 — 夜や週末も仕事の連絡や心配が頭から離れない",
    "de": "Feierabend-Durchbruch — Arbeitsgedanken und Nachrichten abends und am Wochenende",
    "fr": "Débordement hors horaires — Travail et messages envahissent soirées et week-ends",
    "es": "Invasión fuera de horario — Pensamientos o mensajes laborales en tardes y findes",
    "pt": "Invasão fora do expediente — Pensamentos ou mensagens de trabalho à noite e fim de semana"
  },
  {
    "id": "cynicism_drop",
    "en": "Detachment & Cynicism — Feeling numb, irritable, or resentful toward tasks you used to care about",
    "ko": "냉소·거리두기 — 예전엔 보람있던 일에도 무감각하거나 짜증이 앞섬",
    "zh": "抽离与倦怠抵触 — 对原本在意的事情变得麻木、易怒或厌烦",
    "ja": "シニシズム・距離感 — 以前は大切だった仕事にも無感覚や苛立ちを感じる",
    "de": "Zynismus & Distanz — Abstumpfung oder Gereiztheit bei früher geschätzten Aufgaben",
    "fr": "Détachement et cynisme — Sensation de lassitude ou d’irritation face aux tâches habituelles",
    "es": "Desapego y cinismo — Sentir entumecimiento o fastidio hacia tareas que antes importaban",
    "pt": "Distanciamento e cinismo — Sentir dormência ou irritação com tarefas antes importantes"
  },
  {
    "id": "sleep_unrestored",
    "en": "Unrestorative Rest — Waking up tired even after a full night or weekend off",
    "ko": "회복 없는 휴식 — 주말을 쉬거나 잠을 자도 피로가 풀리지 않음",
    "zh": "休息无法解乏 — 睡整晚或放假回来依然醒来浑身沉重",
    "ja": "回復しない休息 — 週末や十分な睡眠の後でも疲れが抜けない",
    "de": "Unerholsame Ruhe — Müde aufwachen selbst nach langer Nacht oder freiem Wochenende",
    "fr": "Repos non réparateur — Se réveiller fatigué même après une nuit complète ou un week-end",
    "es": "Descanso sin recuperación — Despertar cansado/a tras dormir toda la noche o el finde",
    "pt": "Descanso que não repara — Acordar cansado(a) mesmo após noite cheia ou folga"
  },
  {
    "id": "invisible_labor",
    "en": "Unrecognized Invisible Load — Carrying emotional caretaking or uncredited coordination",
    "ko": "보이지 않는 감정노동 — 티 나지 않는 조율·배려·뒷수습을 혼자 떠안음",
    "zh": "隐形情绪与协调负荷 — 默默承担大量不被看见的照顾或收尾工作",
    "ja": "見えない感情・調整労働 — 評価されない配慮や裏方調整を一人で抱えている",
    "de": "Unsichtbare Last — Emotionale Fürsorge oder ungedankte Koordination allein schultern",
    "fr": "Charge invisible — Porter seul la coordination et le soin relationnel non reconnus",
    "es": "Carga invisible no reconocida — Cuidar emociones o coordinar tareas sin crédito",
    "pt": "Carga invisível sem crédito — Cuidado emocional ou coordenações extras não reconhecidas"
  },
  {
    "id": "autonomy_pinch",
    "en": "Low Control / High Demand — Endless urgent requests with little say over priorities",
    "ko": "통제권 부족 — 우선순위 결정권 없이 쏟아지는 긴급 요청만 처리",
    "zh": "低自主权高需求 — 无休止的紧急请求却极少有优先级话语权",
    "ja": "裁量不足・高負荷 — 優先順位を決める裁量がないまま急ぎの依頼だけが続く",
    "de": "Wenig Kontrolle / Hoher Druck — Endlose Eilaufträge ohne Mitsprache bei Prioritäten",
    "fr": "Faible contrôle / Forte demande — Demandes urgentes sans marge sur les priorités",
    "es": "Poco control y alta exigencia — Pedidos urgentes continuos sin voz en prioridades",
    "pt": "Pouco controle e alta pressão — Urgências contínuas sem voz sobre prioridades"
  }
];
  var TIERS = {
  "low": {
    "enT": "Negative Recovery Margin — Cut Load First, Don’t Add More Self-Care Chores",
    "koT": "회복 마진 적자 상태 — 자기계발 추가보다 부하 감축이 최우선입니다",
    "enD": "You cannot bubble-bath your way out of chronic overload. Restoring margin starts by subtracting one recurring drain and locking a hard evening stop time.",
    "koD": "만성 과부하 상태에서는 힐링 숙제를 늘리는 것보다 반복되는 소진 요인 1개를 빼고 퇴근 경계를 세우는 것이 먼저입니다.",
    "enS": "\"To keep quality high on my core priorities, I don’t have bandwidth to add this until next week—which item should we deprioritize if this is urgent?\"",
    "koS": "\"핵심 과제의 완성도를 지키기 위해 이번 주 추가 배정은 어렵습니다. 긴급 건이라면 기존 항목 중 어떤 것을 다음 주로 미룰까요?\"",
    "enL": [
      "Subtract or defer 1 non-critical commitment this week before adding anything new.",
      "Set a non-negotiable evening cutoff for work notifications and honor it for 5 straight nights.",
      "Schedule 20 minutes of passive, zero-goal rest daily (no optimizing, no productivity audio)."
    ],
    "koL": [
      "새 일을 추가하기 전에 이번 주 비핵심 약속·업무 1가지를 반드시 덜어내세요.",
      "5일 연속 업무 알림 완전 종료 시각을 정하고 예외 없이 지키세요.",
      "매일 20분은 아무 목표도 성과도 없는 완전한 수동 휴식으로 비워두세요."
    ],
    "zhT": "恢复余量已呈负值 — 先削减负荷，别再叠加“自我照顾任务”",
    "jaT": "回復マージン赤字 — 新たなセルフケア課題よりまず「負荷を1つ削る」ことが最優先",
    "deT": "Negatives Polster — Erst Last streichen, nicht noch mehr Self-Care-To-dos",
    "frT": "Marge négative — Coupez d’abord la charge avant d’ajouter d’autres tâches",
    "zhD": "处于慢性过载时，靠“多做减压打卡”救不了透支。真正恢复余量的起点，是砍掉一项高频消耗源并锁定夜晚绝对停机时刻。",
    "jaD": "慢性的な過負荷状態では癒やしのタスクを増やすより、反復する消耗を1つ引き算して夜の終了境界を固定することが先決です。",
    "deD": "Chronische Überlastung lässt sich nicht mit extra Self-Care-Pflichten lösen. Streichen Sie eine wiederkehrende Last und legen Sie ein hartes Feierabend-Ende fest.",
    "frD": "On ne sort pas d’une surcharge chronique en ajoutant des corvées de bien-être : retranchez une contrainte récurrente et verrouillez l’heure d’arrêt du soir.",
    "zhS": "“为了保证核心任务的交付质量，我这周确实没有余力新增这项；如果确属紧急，我们可以把现有哪一项顺延到下周？”",
    "jaS": "「主要課題の質を守るため今週の新規追加は難しい状況です。緊急でしたら既存項目のどれを来週へ回しましょうか？」",
    "deS": "„Um die Qualität bei meinen Kernprioritäten zu halten, fehlt mir diese Woche Kapazität – welchen Punkt verschieben wir stattdessen, falls dies dringend ist?“",
    "frS": "« Pour préserver la qualité de mes priorités actuelles, je n’ai pas de bande passante cette semaine : quel dossier décale-t-on si c’est urgent ? »",
    "zhL": [
      "本周在承接任何新事前，先主动删减或延期 1 项非核心义务。",
      "连续 5 晚严格遵守工作消息断联时间，零例外。",
      "每天留出 20 分钟彻底“无目的被动休息”（不听播客、不做优化）。"
    ],
    "jaL": [
      "新しいことを増やす前に、今週の非コア予定・業務を1つ必ず外します。",
      "5日連続で業務通知オフの時刻を決め、例外なく守ります。",
      "毎日20分は目的もインプットもない完全な受動休息に充てます。"
    ],
    "deL": [
      "Diese Woche 1 nicht-kritische Verpflichtung streichen oder vertagen, bevor Neues dazukommt.",
      "5 Abende in Folge ein striktes Benachrichtigungs-Ende für Arbeit einhalten.",
      "Täglich 20 Minuten ziellose, passive Ruhe einplanen (kein Podcast, keine Optimierung)."
    ],
    "frL": [
      "Retirez ou reportez 1 engagement non critique cette semaine avant tout ajout.",
      "Respectez pendant 5 soirs une heure d’arrêt strict des notifications pro.",
      "Bloquez 20 min par jour de repos passif sans aucun objectif ni contenu audio."
    ],
    "esT": "Margen negativo — Recorta carga primero, no sumes tareas de «autocuidado»",
    "esD": "No se sale de la sobrecarga crónica añadiendo más obligaciones. Recuperar margen empieza por restar un drenaje fijo y cerrar una hora límite de trabajo.",
    "esS": "«Para mantener alta calidad en mis prioridades principales, no tengo margen para sumar esto hasta la próxima semana; ¿qué dejamos en pausa si esto es urgente?»",
    "esL": [
      "Resta o pospón esta semana 1 compromiso no crítico antes de aceptar nada nuevo.",
      "Fija una hora límite inamovible para notificaciones laborales durante 5 noches seguidas.",
      "Reserva 20 minutos al día de descanso pasivo sin metas ni podcasts de productividad."
    ],
    "ptT": "Margem negativa — Corte carga primeiro, não some tarefas de “autocuidado”",
    "ptD": "Não se sai da sobrecarga crônica acumulando mais metas. Recuperar fôlego começa cortando um dreno recorrente e travando hora firme para encerrar o dia.",
    "ptS": "“Para manter qualidade nas prioridades principais, não tenho margem para pegar isso até semana que vem — o que tiramos da fila se for urgente?”",
    "ptL": [
      "Corte ou adie esta semana 1 compromisso não crítico antes de aceitar algo novo.",
      "Trave um horário inegociável para silenciar avisos de trabalho por 5 noites seguidas.",
      "Garanta 20 minutos diários de descanso passivo sem metas ou áudio produtivo."
    ]
  },
  "mid": {
    "enT": "Thin Margin — Reclaim Two Protected Recovery Windows This Week",
    "koT": "얇은 회복 여유 — 이번 주 보호된 회복 구간 2곳을 확보하세요",
    "enD": "You are keeping up on the surface, but a single unexpected stressor could tip you into exhaustion. Build small buffers now.",
    "koD": "겉으로는 버티고 있지만 예상치 못한 변수 하나에 쉽게 방전될 수 있는 경계선입니다. 지금 작은 완충 구간을 만드세요.",
    "enS": "\"I can take that on next Tuesday once my current sprint wraps cleanly.\"",
    "koS": "\"현재 진행 중인 마감을 깔끔히 끝낸 뒤 다음 주 화요일부터 진행할 수 있습니다.\"",
    "enL": [
      "Protect two evenings this week with zero chores or catch-up work.",
      "Clarify your top 3 priorities with stakeholders so invisible busywork stops expanding.",
      "Pair one physical stress-cycle outlet (brisk walk, stretching, music) after work."
    ],
    "koL": [
      "이번 주 최소 이틀 저녁은 밀린 집안일·잔업 없는 회복 시간으로 비우세요.",
      "핵심 우선순위 3가지를 명확히 합의해 끝없는 잔업 확장을 막으세요.",
      "퇴근 직후 15분 빠른 걷기·스트레칭으로 신체 스트레스 회로를 마무리하세요."
    ],
    "zhT": "余量偏紧 — 本周抢回两段受保护的恢复窗口",
    "jaT": "薄氷の回復余力 — 今週「守られた回復タイム」を2枠確保しましょう",
    "deT": "Knappe Reserve — Zwei geschützte Erholungsfenster diese Woche sichern",
    "frT": "Marge fine — Protégez deux créneaux de récupération cette semaine",
    "zhD": "你表面上还能撑住，但哪怕再多一个意外压力就可能滑向透支。现在正是建立缓冲垫的最佳时刻。",
    "jaD": "表面上は回せていますが、突発の負担が1つ重なると一気に消耗しがちな境界線です。今のうちに小さな緩衝地帯を作りましょう。",
    "deD": "Oberflächlich läuft alles, doch ein einziger zusätzlicher Stressor könnte kippen. Schaffen Sie jetzt gezielt kleine Puffer.",
    "frD": "En surface tout tient, mais un imprévu suffirait à faire basculer la balance. Créez dès maintenant de petits tampons.",
    "zhS": "“等我把当前这一轮工作稳妥收尾，下周二就可以接手这项。”",
    "jaS": "「現在進行中の区切りを終えた上で、来週火曜日から着手できます。」",
    "deS": "„Das übernehme ich gern ab nächsten Dienstag, sobald mein aktueller Sprint sauber abgeschlossen ist.“",
    "frS": "« Je pourrai reprendre ce point mardi prochain une fois mon cycle actuel clôturé proprement. »",
    "zhL": [
      "本周守护两个晚上完全不做补班也不做繁重家务。",
      "与协作方明确前 3 大核心优先级，防止隐形杂活悄然扩张。",
      "下班后搭配 15 分钟物理减压输出（快走、拉伸或音乐）。"
    ],
    "jaL": [
      "今週は最低2晩、仕事も溜まった家事もしない完全オフ枠を守ります。",
      "関係者と最優先事項トップ3を明確にし、見えない雑務の膨張を止めます。",
      "退勤直後に15分の軽い散歩やストレッチで身体の緊張を抜きます。"
    ],
    "deL": [
      "Zwei Abende diese Woche komplett frei von Nachholen und Pflichten halten.",
      "Top-3-Prioritäten klar abstimmen, damit unsichtbare Nebenarbeit stoppt.",
      "Nach Feierabend 15 Minuten körperlichen Stress-Ausgleich (Gehen, Dehnen) einbauen."
    ],
    "frL": [
      "Protégez deux soirées sans rattrapage ni corvées cette semaine.",
      "Clarifiez vos 3 priorités majeures pour stopper l’inflation de petites tâches.",
      "Ajoutez 15 min de sas corporel après le travail (marche rapide, étirements)."
    ],
    "esT": "Margen estrecho — Recupera dos ventanas protegidas de descanso",
    "esD": "Cumples en la superficie, pero cualquier imprevisto te llevaría al agotamiento. Crea colchones pequeños esta semana.",
    "esS": "«Puedo tomarlo el próximo martes en cuanto cierre limpio el sprint actual.»",
    "esL": [
      "Protege dos tardes esta semana con cero tareas atrasadas ni pendientes.",
      "Aclara tus 3 prioridades principales para frenar trabajo invisible.",
      "Suma una descarga física breve tras trabajar (caminata rápida, estiramiento, música)."
    ],
    "ptT": "Margem fina — Recupere duas janelas protegidas de descanso esta semana",
    "ptD": "Você dá conta na superfície, mas qualquer imprevisto empurra para exaustão. Crie folgas pequenas agora.",
    "ptS": "“Consigo assumir isso na próxima terça-feira assim que concluir o ciclo atual.”",
    "ptL": [
      "Proteja duas noites na semana com zero pendências ou trabalho atrasado.",
      "Alinhe suas 3 prioridades reais com quem cobra para frear demandas soltas.",
      "Faça uma descarga física breve pós-expediente (caminhada leve, alongamento, música)."
    ]
  },
  "high": {
    "enT": "Sustainable Pace — Protect Your Healthy Boundary System",
    "koT": "지속 가능한 페이스 — 지금의 건강한 경계 시스템을 지켜나가세요",
    "enD": "Your workload and recovery capacity are in solid balance. Keep reviewing commitments weekly so scope creep never quietly erodes your buffer.",
    "koD": "업무 부하와 회복 용량이 균형을 이루고 있습니다. 매주 일정을 가볍게 점검해 보이지 않는 과부하가 스며들지 않게 지키세요.",
    "enS": "\"Saying no early protects my best energy for the work and people I value most.\"",
    "koS": "\"미리 정중히 선을 긋는 습관이 내가 소중히 여기는 일과 사람을 지켜준다.\"",
    "enL": [
      "Do a 5-minute Friday check: what energized me vs. what drained me?",
      "Keep your weekend recovery boundary consistent.",
      "Invest surplus energy into one joyful, non-monetized hobby."
    ],
    "koL": [
      "매주 금요일 5분 점검: 나를 채운 일과 소진시킨 일을 간단히 기록하세요.",
      "주말 회복 경계와 수면 리듬을 꾸준히 유지하세요.",
      "남는 에너지는 성과와 무관한 즐거운 취미 1가지에 써 보세요."
    ],
    "zhT": "可持续的节奏 — 继续守护这套健康的边界系统",
    "jaT": "持続可能なペース — 今の健康的な境界システムを守り続けましょう",
    "deT": "Nachhaltiges Tempo — Dein gesundes Grenzsystem weiter pflegen",
    "frT": "Rythme durable — Préservez votre système sain de limites",
    "zhD": "你的工作负荷与恢复能力保持着扎实平衡。继续每周小盘点一次，防止工作范围悄悄蔓延吞噬缓冲空间。",
    "jaD": "負荷と回復容量のバランスが良好です。週1回の軽い見直しで、気づかないうちに余裕が削られるのを防ぎましょう。",
    "deD": "Belastung und Erholung stehen im guten Gleichgewicht. Prüfen Sie wöchentlich kurz Ihre Zusagen, damit kein schleichender Scope Creep entsteht.",
    "frD": "Charge et récupération sont bien équilibrées. Faites une brève revue hebdomadaire pour éviter l’érosion silencieuse de votre marge.",
    "zhS": "“提早温和拒绝，是在为我最看重的工作与人守住最好精力。”",
    "jaS": "「早めに丁寧に線を引くことで、大切な仕事と人へのエネルギーを守れる。」",
    "deS": "„Früh Nein zu sagen schützt meine beste Energie für die Arbeit und Menschen, die mir wichtig sind.“",
    "frS": "« Dire non tôt protège mon énergie pour les projets et les personnes qui comptent vraiment. »",
    "zhL": [
      "每周五花 5 分钟复盘：什么让我充能，什么让我消耗？",
      "持续保持周末恢复边界和规律作息。",
      "把盈余精力投入 1 项不以变现为目的的快乐爱好。"
    ],
    "jaL": [
      "毎週金曜5分チェック：元気が出たこと・消耗したことを振り返ります。",
      "週末の回復境界と睡眠リズムを一貫して保ちます。",
      "余剰エネルギーを成果と無関係な楽しい趣味1つに注ぎます。"
    ],
    "deL": [
      "Jeden Freitag 5 Minuten prüfen: Was gab Energie, was kostete Kraft?",
      "Wochenend-Erholungsgrenzen konstant wahren.",
      "Überschüssige Energie in ein zweckfreies, freudvolles Hobby investieren."
    ],
    "frL": [
      "Chaque vendredi (5 min) : qu’est-ce qui m’a rechargé vs vidé ?",
      "Maintenez vos limites de récupération du week-end.",
      "Investissez le surplus dans un loisir purement gratuit et joyeux."
    ],
    "esT": "Ritmo sostenible — Protege tu sistema sano de límites",
    "esD": "Tu carga y recuperación mantienen buen equilibrio. Revisa compromisos cada semana para que no se cuelen fugas silenciosas.",
    "esS": "«Decir no a tiempo protege mi mejor energía para el trabajo y las personas que más valoro.»",
    "esL": [
      "Haz un chequeo de 5 minutos los viernes: ¿qué me dio energía y qué me drenó?",
      "Mantén constante tu límite de descanso de fin de semana.",
      "Invierte energía extra en un pasatiempo alegre sin monetizar."
    ],
    "ptT": "Ritmo sustentável — Proteja seu sistema saudável de limites",
    "ptD": "Carga e recuperação estão em equilíbrio sólido. Revise compromissos semanalmente para evitar acúmulo invisível.",
    "ptS": "“Dizer não cedo preserva minha melhor energia para o trabalho e pessoas que valorizo.”",
    "ptL": [
      "Faça um check de 5 min às sextas: o que me deu energia vs. o que drenou?",
      "Mantenha seu limite de descanso nos fins de semana consistente.",
      "Invista energia extra em um hobby leve sem foco em desempenho."
    ]
  }
};
  var STORAGE_KEY = "dopabrain_burnout_calc_v1";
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
      window.gtag('event', "burnout_recovery_calc_complete", {
        tool_slug: "burnout-boundary-recovery-calc",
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
      var shareUrl = "https://dopabrain.com/portal/tools/burnout-boundary-recovery-calc.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
      }
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute();
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "burnout-boundary-recovery-calc",
        filename: 'dopabrain-burnout-boundary-recovery-calc-card.png',
        badge: "LOAD VS. RECOVERY • 7-DAY REBALANCE",
        headline: pickTier(res.tier, 'T'),
        subtitle: t('meterLabel') + ': ' + res.pct + '%',
        metrics: [
          { label: 'Index', value: res.pct + '%' },
          { label: 'Mode', value: res.band.toUpperCase() }
        ],
        quote: pickTier(res.tier, 'S'),
        accent: "#f43f5e",
        accent2: "#f59e0b"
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
