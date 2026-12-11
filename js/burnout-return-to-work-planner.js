/* Post-Burnout Sustainable Work Re-Entry Planner
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "Post-Burnout Sustainable Work Re-Entry Planner | DopaBrain",
    "metaDesc": "Returning to work after burnout, leave, or a heavy stretch and terrified of relapsing? Audit 5 relapse traps locally and build a sustainable 4-week pacing ramp.",
    "kicker": "SUSTAINABLE RE-ENTRY • PACED WORK PLAN",
    "heroTitle": "Post-Burnout Sustainable Work Re-Entry Planner",
    "heroLead": "Returning to work after burnout, leave, or a heavy stretch and terrified of relapsing? Audit 5 relapse traps locally and build a sustainable 4-week pacing ramp.",
    "chip1": "5 Relapse Traps",
    "chip2": "4-Week Pacing Ramp",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • CHECK RE-ENTRY RELAPSE RISKS (1 = PROTECTED, 5 = HIGH RISK)",
    "step1Title": "Which old overwork patterns are trying to sneak back in?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: My non-negotiable daily shutdown boundary during re-entry (100% local):",
    "ctaBtn": "Build My Sustainable Re-Entry Plan",
    "resultBadge": "STEP 2 • YOUR POST-BURNOUT PACING RAMP",
    "noteTitle": "My Non-Negotiable Re-Entry Guardrail",
    "meterLabel": "Relapse Protection Index",
    "scriptTitle": "Calm Workload-Pacing Script for Managers/Clients",
    "stepsTitle": "3 Pacing Guardrails for Your First 4 Weeks Back",
    "stickyTitle": "Want to check your current burnout stage?",
    "stickySub": "Take the free Burnout Stage Check next",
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
    "title": "번아웃 이후 지속가능한 업무 복귀 플래너 | DopaBrain",
    "metaDesc": "번아웃이나 휴식 후 다시 업무에 복귀하며 재발이 걱정되나요? 5가지 재발 함정을 비공개로 점검하고 무리 없는 4주 페이스 복귀 플랜을 세우세요.",
    "kicker": "번아웃 후 복귀 · 지속가능한 업무 재진입 플래너",
    "heroTitle": "번아웃 이후 지속가능한 업무 복귀 플래너",
    "heroLead": "번아웃이나 휴식 후 다시 업무에 복귀하며 재발이 걱정되나요? 5가지 재발 함정을 비공개로 점검하고 무리 없는 4주 페이스 복귀 플랜을 세우세요.",
    "chip1": "5가지 재발 함정",
    "chip2": "4주 페이스 복귀",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 업무 복귀 재발 위험 점검 (1 = 안전, 5 = 위험 높음)",
    "step1Title": "복귀 과정에서 다시 고개를 들기 쉬운 옛 과로 습관은?",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
    "inputLabel": "선택: 복귀 기간 동안 절대 양보하지 않을 일일 퇴근·휴식 기준 (100% 로컬):",
    "ctaBtn": "지속가능한 업무 복귀 플랜 생성",
    "resultBadge": "2단계 • 번아웃 재발 방지 복귀 플랜",
    "noteTitle": "나의 복귀 기간 핵심 가드레일",
    "meterLabel": "번아웃 재발 방어 지수",
    "scriptTitle": "동료·매니저에게 쓰는 차분한 업무 조율 문구",
    "stepsTitle": "복귀 첫 4주를 지키는 3가지 가드레일",
    "stickyTitle": "현재 나의 번아웃 단계와 회복 상태를 확인해 볼까요?",
    "stickySub": "무료 번아웃 테스트로 에너지 소진 정도 점검",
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
    "title": "倦怠后可持续返岗节奏规划器 | DopaBrain",
    "heroTitle": "倦怠后可持续返岗节奏规划器",
    "heroLead": "排查5大复发陷阱，制定循序渐进、守住边界的4周稳健返岗计划。",
    "metaDesc": "倦怠或休整后重新回到岗位，害怕再次陷入循环？本地排查5大复发陷阱，制定循序渐进的4周稳健返岗节奏表。",
    "kicker": "稳健返岗 • 分阶段复工节奏规划",
    "chip1": "5大复发陷阱",
    "chip2": "4周稳健坡道",
    "step1Badge": "第1步 • 检查返岗复发风险（1 = 受保护，5 = 高风险）",
    "step1Title": "返岗期间，哪些旧有过度劳累习惯正想悄悄卷土重来？",
    "inputLabel": "可选：返岗期每日绝不妥协的下班关机红线（100% 本地）：",
    "ctaBtn": "生成我的稳健返岗节奏方案",
    "resultBadge": "第2步 • 你的倦怠后稳健返岗坡道",
    "noteTitle": "我的返岗核心红线",
    "meterLabel": "防复发保护指数",
    "scriptTitle": "向主管/客户同步节奏的平和话术",
    "stepsTitle": "前 4 周护航的 3 条节律护栏",
    "stickyTitle": "想先确认自己当前的倦怠阶段吗？",
    "stickySub": "体验免费倦怠阶段自测",
    "stickyBtn": "倦怠测试 →"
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
    "title": "バーンアウト後の職場復帰ペース設計 | DopaBrain",
    "heroTitle": "バーンアウト後の職場復帰ペース設計",
    "heroLead": "再発を招く5つの過労習慣を整理し、持続可能な4週間の復帰プランを作成。",
    "metaDesc": "バーンアウトや休養からの職場復帰で再発が不安な方へ。5つの再発トラップを整理し、無理のない4週間ペーシング計画を設計します。",
    "kicker": "持続可能な復帰 • ペース配分プラン",
    "chip1": "5つの再発罠",
    "chip2": "4週間ペース",
    "step1Badge": "ステップ1 • 復帰時の再発リスクを確認（1 = 保護済み、5 = 高リスク）",
    "step1Title": "復帰の流れで顔を出しかけている以前の過労パターンはどれですか？",
    "inputLabel": "任意：復帰期間中に絶対譲らない1日の業務終了ライン（100%ローカル）：",
    "ctaBtn": "持続可能な復帰プランを作成",
    "resultBadge": "ステップ2 • バーンアウト再発防止ペーシング案",
    "noteTitle": "復帰期の絶対ガードレール",
    "meterLabel": "再発プロテクション指数",
    "scriptTitle": "上司・取引先への落ち着いた調整フレーズ",
    "stepsTitle": "復帰後4週間を守る3つのガードレール",
    "stickyTitle": "現在のバーンアウト段階を確認しておきますか？",
    "stickySub": "無料のバーンアウト段階チェックへ",
    "stickyBtn": "バーンアウト診断 →"
  },
  "es": {
    "title": "Plan de Regreso Sostenible al Trabajo tras Burnout | DopaBrain",
    "metaDesc": "¿Volviendo al trabajo tras agotamiento o baja con miedo a recaer? Audita 5 trampas de sobrecarga localmente y arma una rampa gradual de 4 semanas.",
    "kicker": "REINCORPORACIÓN SOSTENIBLE • RITMO POS-BURNOUT",
    "heroTitle": "Planificador de Regreso al Trabajo tras el Burnout",
    "heroLead": "¿Volviendo al trabajo tras agotamiento o descanso con temor a recaer en el exceso? Evalúa 5 trampas de recaída y diseña una rampa sostenible de 4 semanas.",
    "chip1": "5 Trampas de recaída",
    "chip2": "Rampa de 4 semanas",
    "chip3": "100% Privado (local)",
    "step1Badge": "PASO 1 • MIDE TUS RIESGOS DE RECAÍDA AL REGRESAR (1 = PROTEGIDO, 5 = ALTO)",
    "step1Title": "¿Qué viejos hábitos de sobrecarga intentan volver a colarse ahora?",
    "step1Sub": "Tus respuestas permanecen 100% privadas en tu navegador.",
    "inputLabel": "Opcional: Mi hora límite innegociable de cierre laboral diario (100% local):",
    "ctaBtn": "Construir mi plan de regreso sostenible",
    "resultBadge": "PASO 2 • TU RAMPA DE RITMO SOSTENIBLE POS-BURNOUT",
    "noteTitle": "Mi límite innegociable de reincorporación",
    "meterLabel": "Índice de protección frente a recaídas",
    "scriptTitle": "Guion sereno de ritmo para jefes o clientes",
    "stepsTitle": "3 barreras prácticas para tus primeras 4 semanas de regreso",
    "stickyTitle": "¿Quieres revisar en qué etapa de burnout estás hoy?",
    "stickySub": "Haz gratis el Test de Etapa de Burnout",
    "stickyBtn": "Test de Burnout →",
    "skip": "Ir a la herramienta",
    "back": "← Los 220 Laboratorios",
    "langLabel": "Idioma:",
    "resetBtn": "Reiniciar",
    "storyBtn": "Guardar tarjeta resumen 1080×1920 (PNG)",
    "copyBtn": "Copiar guion",
    "shareBtn": "Compartir herramienta",
    "faqTitle": "Preguntas frecuentes",
    "refTitle": "Marcos psicológicos y referencias",
    "discTitle": "Aviso editorial de autorreflexión:",
    "discText": "Este espacio interactivo es una herramienta educativa de autorreflexión, no diagnóstico clínico ni tratamiento médico.",
    "privacy": "Privacidad",
    "terms": "Términos",
    "copied": "¡Guion copiado!",
    "shared": "¡Enlace copiado!",
    "savedCard": "¡Tarjeta PNG 1080×1920 guardada!"
  },
  "pt": {
    "title": "Plano de Retorno Sustentável ao Trabalho pós-Burnout | DopaBrain",
    "metaDesc": "Voltando ao trabalho após esgotamento com medo de recair? Audite 5 armadilhas de sobrecarga localmente e monte uma retomada gradual de 4 semanas.",
    "kicker": "RETORNO SUSTENTÁVEL • RITMO PÓS-BURNOUT",
    "heroTitle": "Planejador de Retorno Sustentável pós-Burnout",
    "heroLead": "Voltando ao trabalho após exaustão ou pausa com receio de recair no excesso? Avalie 5 armadilhas localmente e monte uma rampa segura de 4 semanas.",
    "chip1": "5 Armadilhas de recaída",
    "chip2": "Rampa de 4 semanas",
    "chip3": "100% Privado (local)",
    "step1Badge": "PASSO 1 • AVALIE RISCOS DE RECAÍDA NO RETORNO (1 = PROTEGIDO, 5 = ALTO)",
    "step1Title": "Quais velhos hábitos de excesso tentam voltar nessa retomada?",
    "step1Sub": "Suas respostas ficam 100% locais no navegador — nada é enviado.",
    "inputLabel": "Opcional: Meu limite inegociável de encerramento diário nesta retomada (100% local):",
    "ctaBtn": "Montar meu plano de retorno sustentável",
    "resultBadge": "PASSO 2 • SUA RAMPA DE RITMO PÓS-BURNOUT",
    "noteTitle": "Minha barreira inegociável de retorno",
    "meterLabel": "Índice de proteção contra recaída",
    "scriptTitle": "Roteiro calmo de ritmo para gestão ou clientes",
    "stepsTitle": "3 barreiras de proteção nas primeiras 4 semanas",
    "stickyTitle": "Quer checar seu nível atual de exaustão ocupacional?",
    "stickySub": "Faça gratuitamente o Teste de Burnout",
    "stickyBtn": "Teste de Burnout →",
    "skip": "Ir para a ferramenta",
    "back": "← Todos os 220 Laboratórios",
    "langLabel": "Idioma:",
    "resetBtn": "Redefinir",
    "storyBtn": "Salvar card resumo 1080×1920 (PNG)",
    "copyBtn": "Copiar roteiro",
    "shareBtn": "Compartilhar",
    "faqTitle": "Perguntas frequentes",
    "refTitle": "Marcos psicológicos e referências",
    "discTitle": "Aviso editorial de autorreflexão:",
    "discText": "Este espaço interativo é uma ferramenta educativa de autorreflexão, não diagnóstico clínico ou tratamento médico.",
    "privacy": "Privacidade",
    "terms": "Termos",
    "copied": "Roteiro copiado!",
    "shared": "Link copiado!",
    "savedCard": "Card PNG 1080×1920 salvo!"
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
    "title": "Nachhaltiger Wiedereinstiegs-Planer | DopaBrain",
    "heroTitle": "Nachhaltiger Wiedereinstiegs-Planer",
    "heroLead": "Prüfe 5 Burnout-Rückfallfallen und plane deinen gesunden 4-Wochen-Wiedereinstieg.",
    "metaDesc": "Nach Burnout oder Auszeit zurück im Job – und Angst vor dem Rückfall? Prüfe 5 alte Überlastungsfallen lokal und baue einen gesunden 4-Wochen-Einstieg.",
    "kicker": "NACHHALTIGER WIEDEREINSTIEG • 4-WOCHEN-RAMP",
    "chip1": "5 Rückfallfallen",
    "chip2": "4-Wochen-Plan",
    "step1Badge": "SCHRITT 1 • RÜCKFALLRISIKEN PRÜFEN (1 = GESCHÜTZT, 5 = HOHES RISIKO)",
    "step1Title": "Welche alten Überarbeitsmuster schleichen sich gerade wieder ein?",
    "inputLabel": "Optional: Meine unantastbare Feierabend-Grenze beim Wiedereinstieg (100 % lokal):",
    "ctaBtn": "Meinen nachhaltigen Wiedereinstiegsplan bauen",
    "resultBadge": "SCHRITT 2 • DEIN TEMPOPOLSTER NACH DEM BURNOUT",
    "noteTitle": "Meine feste Wiedereinstiegs-Leitplanke",
    "meterLabel": "Rückfallschutz-Index",
    "scriptTitle": "Ruhiges Abstimmungs-Skript für Führungskräfte/Kunden",
    "stepsTitle": "3 Leitplanken für die ersten 4 Wochen zurück",
    "stickyTitle": "Möchtest du deine aktuelle Burnout-Phase einordnen?",
    "stickySub": "Kostenlosen Burnout-Check starten",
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
    "title": "Plan Reprise Durable Post-Burnout | DopaBrain",
    "heroTitle": "Plan Reprise Durable Post-Burnout",
    "heroLead": "Repérez 5 pièges de rechute et bâtissez une reprise progressive sur 4 semaines.",
    "metaDesc": "Reprendre le travail après un burn-out ou une pause tout en redoutant la rechute ? Auditez 5 pièges localement pour bâtir une reprise progressive sur 4 semaines.",
    "kicker": "REPRISE DURABLE • PLAN DE RYTHME 4 SEMAINES",
    "chip1": "5 Pièges Rechute",
    "chip2": "Palier 4 Semaines",
    "step1Badge": "ÉTAPE 1 • RISQUES DE RECHUTE À LA REPRISE (1 = PROTÉGÉ, 5 = ÉLEVÉ)",
    "step1Title": "Quelles anciennes habitudes de surcharge tentent de revenir ?",
    "inputLabel": "Optionnel : Ma limite horaire non négociable durant la reprise (100 % local) :",
    "ctaBtn": "Bâtir mon plan de reprise durable",
    "resultBadge": "ÉTAPE 2 • VOTRE PALIER POST-BURN-OUT",
    "noteTitle": "Mon garde-fou de reprise",
    "meterLabel": "Indice de protection rechute",
    "scriptTitle": "Script serein de cadrage avec manager ou clients",
    "stepsTitle": "3 garde-fous pour vos 4 premières semaines",
    "stickyTitle": "Souhaitez-vous situer votre niveau actuel d’épuisement ?",
    "stickySub": "Passez le bilan gratuit Burn-out",
    "stickyBtn": "Test Burn-out →"
  },
  "ru": {
    "title": "План мягкого возвращения после выгорания | DopaBrain",
    "heroTitle": "План мягкого возвращения после выгорания",
    "heroLead": "Проверьте 5 ловушек рецидива и выстройте устойчивый 4-недельный темп работы.",
    "back": "← Wellness Lab"
  },
  "hi": {
    "title": "पोस्ट-बर्नआउट वर्क री-एंट्री प्लानर | DopaBrain",
    "heroTitle": "पोस्ट-बर्नआउट वर्क री-एंट्री प्लानर",
    "heroLead": "5 थकान-वापसी जाल पहचानें और 4-सप्ताह की संतुलित वापसी योजना बनाएं।",
    "back": "← Wellness Lab"
  },
  "id": {
    "title": "Perencana Kembali Kerja Pasca-Burnout | DopaBrain",
    "heroTitle": "Perencana Kembali Kerja Pasca-Burnout",
    "heroLead": "Audit 5 jebakan kambuh burnout dan susun ritme kerja 4 minggu yang berkelanjutan.",
    "back": "← Wellness Lab"
  },
  "tr": {
    "title": "Tükenmişlik Sonrası İşe Dönüş Planlayıcı | DopaBrain",
    "heroTitle": "Tükenmişlik Sonrası İşe Dönüş Planlayıcı",
    "heroLead": "5 nüksetme tuzağını tespit edin ve sürdürülebilir 4 haftalık dönüş temposu kurun.",
    "back": "← Wellness Lab"
  }
};

  var AXES = [
  {
    "id": "guilt_overcompensate",
    "en": "Guilt Overcompensation — Trying to work 120% to \"make up for\" time spent resting",
    "ko": "죄책감 과잉 보상 — 쉬었던 시간을 만회하려 120% 무리해서 일함",
    "zh": "内疚式加倍补偿 — 觉得自己曾休息过而试图用 120% 的强度去“补回”",
    "ja": "罪悪感による過剰挽回 — 休んだ分を取り返そうと120%の力で働いてしまう",
    "de": "Schuld-Überkompensation — 120 % geben wollen, um Auszeit „wettzumachen“",
    "fr": "Surcompensation par culpabilité — Travailler à 120 % pour « rattraper » l’arrêt",
    "es": "Sobrecompensación por culpa — Intentar rendir al 120% para \"compensar\" el descanso",
    "pt": "Supercompensação por culpa — Tentar render 120% para \"compensar\" o tempo parado"
  },
  {
    "id": "instant_yes",
    "en": "Instant-Yes Reflex — Accepting new requests on the spot before checking capacity",
    "ko": "즉각 수락 반사 — 여력을 확인하기도 전에 새 업무를 바로 떠안음",
    "zh": "瞬间答应反射 — 连可用余量都没看清就当场接下新请求",
    "ja": "即答イエス反射 — 余力を確認しないまま新しい依頼をその場で引き受ける",
    "de": "Sofort-Ja-Reflex — Neue Aufgaben direkt zusagen ohne Kapazitätsprüfung",
    "fr": "Réflexe du oui immédiat — Accepter de nouvelles demandes sans vérifier sa marge",
    "es": "Reflejo de \"sí\" inmediato — Aceptar tareas nuevas sin revisar tu capacidad real",
    "pt": "Reflexo do \"sim\" imediato — Aceitar demandas na hora sem checar sua carga real"
  },
  {
    "id": "zero_lunch_break",
    "en": "Skipping Real Breaks — Eating at the desk and skipping midday mental resets",
    "ko": "점심·휴식 생략 — 자리에서 식사하며 낮 시간 회복 틈을 없앰",
    "zh": "跳过真实午休 — 边看屏幕边吃饭，剥夺日中大脑喘息窗",
    "ja": "昼休憩の省略 — デスクで食べながら働き日中の回復タイムをなくす",
    "de": "Pausen weglassen — Am Schreibtisch essen und Mittags-Reset streichen",
    "fr": "Sauter les vraies pauses — Déjeuner devant l’écran sans coupure à la mi-journée",
    "es": "Saltarse pausas reales — Comer frente a la pantalla sin descanso de mediodía",
    "pt": "Pular pausas reais — Almoçar na mesa sem respiro mental no meio do dia"
  },
  {
    "id": "after_hours_leak",
    "en": "Evening Scope Creep — Checking emails or mentally rehearsing work late at night",
    "ko": "퇴근 후 업무 침투 — 밤늦게 메일을 확인하거나 업무 걱정을 이어감",
    "zh": "夜间工作潜入 — 深夜继续刷邮件或在脑海演练工作",
    "ja": "夜間の仕事侵入 — 夜遅くにメールを見たり仕事のことを考え続ける",
    "de": "Abendliches Ausfransen — Spätabends Mails checken oder Arbeit grübeln",
    "fr": "Débordement tardif — Consulter ses e-mails ou ruminer le travail tard le soir",
    "es": "Fuga al horario nocturno — Revisar mensajes o repasar trabajo mentalmente de noche",
    "pt": "Invasão noturna — Checar e-mails ou ensaiar trabalho na cabeça tarde da noite"
  },
  {
    "id": "silent_overload",
    "en": "Hiding Early Strain — Waiting until exhaustion returns before flagging priorities",
    "ko": "초기 과부하 침묵 — 다시 방전될 때까지 우선순위 조정을 요청하지 않음",
    "zh": "隐瞒早期疲惫 — 等到再次彻底耗尽才开口协商优先级",
    "ja": "初期負担の沈黙 — 再び燃え尽きるまで優先順位の調整を言い出さない",
    "de": "Frühbelastung verschweigen — Warten bis zur nächsten Erschöpfung statt früh zu melden",
    "fr": "Taire la fatigue précoce — Attendre l’épuisement avant de renégocier les priorités",
    "es": "Ocultar saturación temprana — Callar el exceso hasta volver a quedarte sin reserva",
    "pt": "Esconder sobrecarga cedo — Esperar o esgotamento voltar antes de negociar prazos"
  }
];

  var TIERS = {
  "low": {
    "enT": "High Relapse Exposure — Lock Two Hard Guardrails Before Scaling Up",
    "koT": "재발 위험 높음 — 업무량을 늘리기 전 2가지 경계부터 단단히 잠그세요",
    "enD": "Guilt-driven overcompensation is the #1 cause of post-burnout relapse. Sustainable reliability at 75–80% pace outperforms short bursts followed by another crash.",
    "koD": "죄책감에서 비롯된 과잉 몰입이 번아웃 재발의 가장 흔한 원인입니다. 75~80%의 꾸준한 페이스가 단기 과로 후 재방전보다 훨씬 신뢰를 지킵니다.",
    "enS": "\"To keep quality consistent this month, I’m focusing on priorities A and B first—which item should move to next week if we add C?\"",
    "koS": "\"이번 달 업무 완성도를 꾸준히 유지하기 위해 A와 B를 우선 진행 중입니다. C를 추가한다면 어떤 항목을 다음 주로 조정하면 좋을까요?\"",
    "enL": [
      "Pause 2 hours before saying yes to any new commitment (\"Let me check my bandwidth and confirm by 3 PM\").",
      "Protect a hard device-off shutdown time and one 20-minute away-from-desk lunch break daily.",
      "Run a Friday 5-minute energy audit: if fatigue hits 4/5, proactively trim next week’s scope by 15%."
    ],
    "koL": [
      "새 요청에는 최소 2시간 여유를 두고 답하세요(\"일정 확인 후 오후 3시까지 회신드릴게요\").",
      "매일 정해진 마감 시간과 자리를 떠나는 20분 점심 휴식을 고정하세요.",
      "금요일마다 5분 에너지 점검을 하고 피로도가 높으면 다음 주 범위를 15% 선제 조정하세요."
    ],
    "zhT": "复发暴露风险偏高 — 扩量前先锁死两条硬边界",
    "jaT": "再発リスク高め — 業務量を増やす前に2つの絶対境界を固定しましょう",
    "deT": "Hohes Rückfallrisiko — Erst zwei feste Leitplanken verankern, dann steigern",
    "frT": "Exposition élevée à la rechute — Verrouillez 2 garde-fous avant d’accélérer",
    "zhD": "内疚驱动的过量补偿是倦怠复发的头号推手。长期稳定的 75–80% 输出节奏，远比短期爆发后再次崩盘更值得信赖。",
    "jaD": "罪悪感からの過剰努力がバーンアウト再発の最大要因です。短期の無理より、75〜80%ペースで長く安定して走れることの方が信頼を生みます。",
    "deD": "Schuldgetriebene Überkompensation ist Ursache Nr. 1 für Burnout-Rückfälle. Verlässliche 75–80 % leisten langfristig weit mehr als kurze Sprints mit Absturz.",
    "frD": "La surcompensation par culpabilité est la cause n° 1 de rechute. Tenir durablement à 75–80 % reste bien plus fiable que des sprints suivis d’un crash.",
    "zhS": "“为了保持本月交付稳定，我目前先聚焦推进 A 和 B；如果必须加入 C，哪一项调整到下周更合适？”",
    "jaS": "「今月の品質を安定させるため現在AとBに集中しています。Cを加える場合、どの項目を来週へ調整しましょうか？」",
    "deS": "„Für konstante Qualität konzentriere ich mich diesen Monat zuerst auf A und B – welchen Punkt verschieben wir in die nächste Woche, falls C dazukommt?“",
    "frS": "« Pour garder une qualité constante ce mois-ci, je me concentre sur A et B : quel dossier décale-t-on à la semaine prochaine si on ajoute C ? »",
    "zhL": [
      "对任何新委托先留出 2 小时缓冲后再回答（“我确认排期后下午 3 点前答复你”）。",
      "每天守住固定关机下班时间与离开工位的 20 分钟午休。",
      "每周五花 5 分钟评估能量：若疲劳达到 4/5，下周主动削减 15% 排期范围。"
    ],
    "jaL": [
      "新しい依頼には即答せず2時間置いて回答（「予定を確認し15時までに返答します」）。",
      "毎日の完全終了時刻と、席を離れる20分間の昼休憩を固定します。",
      "金曜日に5分チェックを行い、疲れが強ければ翌週の予定を15%前倒し調整します。"
    ],
    "deL": [
      "Vor jeder neuen Zusage 2 Stunden pausieren („Ich prüfe meine Kapazität bis 15 Uhr“).",
      "Harte Feierabend-Zeit und 20 Min Mittagspause abseits vom Schreibtisch schützen.",
      "Freitags 5 Min Energie-Check: ab 4/5 Müdigkeit nächste Woche um 15 % entlasten."
    ],
    "frL": [
      "Prenez 2 heures avant d’accepter toute demande (« Je vérifie ma charge et confirme à 15 h »).",
      "Verrouillez une heure d’arrêt net et 20 min de déjeuner loin de l’écran chaque jour.",
      "Faites un audit de 5 min le vendredi : si la fatigue atteint 4/5, allégez de 15 %."
    ],
    "esT": "Alto riesgo de recaída — Bloquea dos límites firmes antes de acelerar",
    "esD": "La sobrecompensación por culpa es la causa #1 de recaída tras burnout. Rendir constante al 75–80% supera con creces un sprint seguido de otra caída.",
    "esS": "\"Para mantener buena calidad este mes me enfoco primero en A y B; si sumamos C, ¿qué pasamos a la próxima semana?\"",
    "esL": [
      "Espera 2 horas antes de aceptar cualquier pedido nuevo (\"Reviso mi carga y te confirmo a las 15:00\").",
      "Protege una hora fija de cierre sin notificaciones y 20 minutos de almuerzo lejos de pantallas.",
      "Haz un chequeo de energía cada viernes de 5 minutos: si llega a 4/5, recorta un 15% la siguiente semana."
    ],
    "ptT": "Alto risco de recaída — Trave duas barreiras firmes antes de acelerar",
    "ptD": "Supercompensar por culpa é a causa nº 1 de recaída pós-burnout. Consistência a 75–80% entrega muito mais que um tiro curto seguido de novo colapso.",
    "ptS": "\"Para manter a qualidade neste mês, vou focar em A e B primeiro — se incluirmos C, o que fica para a semana que vem?\"",
    "ptL": [
      "Adote pausa de 2 horas antes de dizer sim a qualquer demanda nova (\"Vou checar minha agenda e confirmo às 15h\").",
      "Proteja horário fixo para desligar e 20 minutos diários de almoço longe da tela.",
      "Faça revisão de 5 min toda sexta: se a fadiga bater 4/5, reduza 15% do escopo seguinte."
    ]
  },
  "mid": {
    "enT": "Steady Re-Entry — Keep Capacity Trade-Offs Visible Early",
    "koT": "안정적 복귀 구간 — 업무 우선순위 교환 원칙을 꾸준히 유지하세요",
    "enD": "You have solid recovery awareness. Making trade-offs explicit whenever new tasks arrive will protect your momentum through month two.",
    "koD": "회복 감각이 잘 잡혀 있습니다. 새 업무가 들어올 때 우선순위 조정을 자연스럽게 공유하면 2개월 차에도 안정적으로 유지됩니다.",
    "enS": "\"I have room for two core deliverables this week; happy to slot this in first thing Monday.\"",
    "koS": "\"이번 주 핵심 산출물 2건에 집중하고 있어, 해당 건은 월요일 오전에 우선 배치하겠습니다.\"",
    "enL": [
      "Keep 25% of weekly calendar unbooked for unexpected work and recovery.",
      "Take a 5-minute screen-free break after every 90-minute focus block.",
      "Celebrate steady, repeatable weeks rather than heroic sprints."
    ],
    "koL": [
      "주간 일정의 25%는 돌발 업무와 회복 여유로 비워두세요.",
      "90분 집중 후에는 화면 없는 5분 휴식을 습관화하세요.",
      "무리한 단기 스퍼트보다 안정적으로 완주한 한 주를 칭찬하세요."
    ],
    "zhT": "平稳复工区间 — 尽早把优先级取舍摊开在桌面",
    "jaT": "安定復帰ゾーン — キャパシティの優先順位交換を早めに見える化しましょう",
    "deT": "Stabiler Wiedereinstieg — Kapazitäts-Abwägungen früh sichtbar machen",
    "frT": "Reprise régulière — Rendez les arbitrages de charge visibles tôt",
    "zhD": "你的恢复边界意识已经很不错。当新任务到来时坦诚同步取舍，就能稳稳走过复工第二个月。",
    "jaD": "回復への意識がしっかり育っています。新しい依頼が来た時に優先度の調整を自然に共有すれば2か月目も安定します。",
    "deD": "Ihr Gespür für Erholung ist stark. Wenn Sie Zielkonflikte bei neuen Aufgaben früh ansprechen, bleibt Monat zwei stabil.",
    "frD": "Votre vigilance est bonne. Formuler tôt les arbitrages dès qu’une nouvelle tâche arrive sécurise les mois suivants.",
    "zhS": "“我本周还有空间承接两项核心交付，这一项排在下周一上午最顺畅。”",
    "jaS": "「今週はコア成果物2件に枠を絞っています。こちらは月曜午前の先頭枠に組み込めます。」",
    "deS": "„Ich habe diese Woche Raum für zwei Kernaufgaben; dieses Thema plane ich gern direkt für Montagmorgen ein.“",
    "frS": "« J’ai la capacité pour deux livrables clés cette semaine ; je peux placer celui-ci dès lundi matin. »",
    "zhL": [
      "每周日程保留 25% 不排满，用于承接突发工作与恢复缓冲。",
      "每专注 90 分钟离开屏幕休息 5 分钟。",
      "学会肯定稳步走完的普通一周，而不追求透支式的英雄冲刺。"
    ],
    "jaL": [
      "週間スケジュールの25%は突発対応と回復バッファとして空けておきます。",
      "90分集中のたびに画面から離れた5分休憩を取ります。",
      "無理なスパートより安定して走り切った1週間を評価しましょう。"
    ],
    "deL": [
      "25 % des Wochenkalenders ungeplant lassen für Unerwartetes und Erholung.",
      "Nach jedem 90-Min-Fokusblock 5 Minuten bildschirmfreie Pause.",
      "Konstante, wiederholbare Wochen statt heroischer Sprints würdigen."
    ],
    "frL": [
      "Gardez 25 % de votre agenda hebdomadaire libre pour les imprévus et la récupération.",
      "Prenez 5 min sans écran après chaque bloc de 90 minutes.",
      "Célébrez la régularité plutôt que les sprints épuisants."
    ],
    "esT": "Reincorporación estable — Haz visibles los intercambios de capacidad",
    "esD": "Tienes buena conciencia de recuperación. Aclarar prioridades cada vez que entran tareas nuevas sostendrá tu ritmo en el segundo mes.",
    "esS": "\"Tengo margen para dos entregables principales esta semana; puedo programar esto el lunes a primera hora.\"",
    "esL": [
      "Deja libre el 25% de tu agenda semanal para imprevistos y respiro.",
      "Toma 5 minutos sin pantalla tras cada bloque de 90 minutos.",
      "Valora semanas constantes y estables por encima de maratones heroicas."
    ],
    "ptT": "Retomada firme — Deixe trocas de capacidade visíveis desde cedo",
    "ptD": "Você já tem boa percepção de ritmo. Negociar prioridades na entrada de novas tarefas garante estabilidade no segundo mês.",
    "ptS": "\"Tenho fôlego para duas entregas principais nesta semana; consigo encaixar essa na segunda cedo.\"",
    "ptL": [
      "Mantenha 25% da agenda semanal aberta para imprevistos e descanso.",
      "Faça pausa de 5 minutos sem tela após cada bloco de 90 minutos.",
      "Comemore semanas consistentes no lugar de arrancadas exaustivas."
    ]
  },
  "high": {
    "enT": "Resilient Sustainable Rhythm — Maintain Your Early-Warning Check-Ins",
    "koT": "탄탄한 지속가능 리듬 — 주간 점검 습관을 계속 이어가세요",
    "enD": "Your boundaries and pacing habits are protecting your long-term stamina well. Keep reviewing workload monthly so gradual scope creep never builds silently.",
    "koD": "건강한 경계와 페이스 조절이 장기 체력을 잘 지켜주고 있습니다. 월 1회 업무량 점검으로 서서히 쌓이는 과부하만 예방하세요.",
    "enS": "\"Sustainable pacing is how I deliver my best work all year.\"",
    "koS": "\"지속가능한 페이스가 일 년 내내 최고의 결과를 내는 나의 방식이야.\"",
    "enL": [
      "Keep work notifications off during evenings and weekends.",
      "Review your top 3 priorities every Monday before opening inbox.",
      "Protect one restorative non-work activity mid-week."
    ],
    "koL": [
      "저녁과 주말에는 업무 알림을 꺼 둔 상태를 유지하세요.",
      "매주 월요일 메일함을 열기 전 핵심 우선순위 3가지를 먼저 확정하세요.",
      "주중에도 업무와 무관한 회복 활동 1가지를 꼭 지켜가세요."
    ],
    "zhT": "韧性十足的稳健节律 — 维持每月轻度自检习惯",
    "jaT": "しなやかな持続リズム — 早期警戒チェックの習慣を継続しましょう",
    "deT": "Belastbarer Rhythmus — Frühwarnsignale weiter regelmäßig prüfen",
    "frT": "Rythme résilient et durable — Maintenez vos points de vigilance",
    "zhD": "你现在的边界与配速正有效保护长期精力。只需每月回看一次总体负荷，就能避免日积月累的过载。",
    "jaD": "健全な境界とペース配分が長期的な体力をしっかり守っています。月1回の仕事量見直しで静かな過負荷だけ予防しましょう。",
    "deD": "Ihre Grenzen und Ihr Tempo schützen Ihre langfristige Energie gut. Ein monatlicher Workload-Check verhindert schleichende Überlastung.",
    "frD": "Vos limites et votre rythme protègent efficacement votre endurance. Une revue mensuelle évitera tout glissement progressif.",
    "zhS": "“稳健可持续的节奏，才是我在全年持续做出好作品的方式。”",
    "jaS": "「持続可能なペーシングこそ、一年を通して最高の成果を出す私のやり方。」",
    "deS": "„Nachhaltiges Tempo ist der Weg, wie ich das ganze Jahr über meine beste Arbeit liefere.“",
    "frS": "« Un rythme durable est ce qui me permet de donner le meilleur toute l’année. »",
    "zhL": [
      "保持傍晚与周末关闭工作通知的习惯。",
      "每周一打开收件箱前，先确定当周前 3 大重点。",
      "每周中保留一项与工作无关的修复性休闲活动。"
    ],
    "jaL": [
      "夜間と週末の業務通知オフ習慣を維持しましょう。",
      "毎週月曜にメールを開く前、最重要3項目を先に決めます。",
      "週の半ばにも仕事と無関係なリフレッシュ活動を1つ守ります。"
    ],
    "deL": [
      "Arbeitsbenachrichtigungen abends und am Wochenende stumm lassen.",
      "Montags vor dem Posteingang die Top-3-Prioritäten festlegen.",
      "Mitten in der Woche eine erholsame arbeitsfreie Aktivität schützen."
    ],
    "frL": [
      "Laissez les alertes pro désactivées le soir et le week-end.",
      "Chaque lundi, fixez vos 3 priorités avant d’ouvrir votre messagerie.",
      "Protégez une activité ressourçante sans lien avec le travail en milieu de semaine."
    ],
    "esT": "Ritmo sostenible sólido — Mantén tus alertas preventivas",
    "esD": "Tus límites cuidan bien tu energía a largo plazo. Revisa tu carga cada mes para que no crezca en silencio.",
    "esS": "\"El ritmo sostenible es como entrego mi mejor trabajo todo el año.\"",
    "esL": [
      "Mantén notificaciones laborales silenciadas por la noche y fines de semana.",
      "Revisa tus 3 prioridades cada lunes antes de abrir la bandeja de entrada.",
      "Protege una actividad placentera no laboral a mitad de semana."
    ],
    "ptT": "Ritmo resiliente e sustentável — Mantenha checagens mensais",
    "ptD": "Seus limites estão protegendo sua energia em longo prazo. Revise a carga todo mês para evitar acúmulo silencioso.",
    "ptS": "\"Ritmo sustentável é como entrego meu melhor trabalho o ano todo.\"",
    "ptL": [
      "Mantenha alertas do trabalho silenciados à noite e nos fins de semana.",
      "Revise suas 3 prioridades toda segunda antes de abrir a caixa de entrada.",
      "Proteja uma atividade restauradora fora do trabalho no meio da semana."
    ]
  }
};

  var STORAGE_KEY = "dopabrain_burnout_reentry_v1";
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
      window.gtag('event', "burnout_reentry_complete", {
        tool_slug: "burnout-return-to-work-planner",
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
      var shareUrl = "https://dopabrain.com/portal/tools/burnout-return-to-work-planner.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
      }
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute();
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "burnout-return-to-work-planner",
        filename: 'dopabrain-burnout-return-to-work-planner-card.png',
        badge: "SUSTAINABLE RE-ENTRY • PACED WORK PLAN",
        headline: pickTier(res.tier, 'T'),
        subtitle: t('meterLabel') + ': ' + res.pct + '%',
        metrics: [
          { label: 'Index', value: res.pct + '%' },
          { label: 'Mode', value: res.band.toUpperCase() }
        ],
        quote: pickTier(res.tier, 'S'),
        accent: "#22c55e",
        accent2: "#14b8a6"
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
