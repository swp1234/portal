/* Revenge Bedtime Procrastination Reclamation Planner
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "Revenge Bedtime Procrastination Reclamation Planner | DopaBrain",
    "metaDesc": "Staying up way too late scrolling even when exhausted because nighttime is the only quiet hour that belongs to you? Audit 5 daytime-autonomy gaps locally and reclaim real leisure earlier.",
    "kicker": "REVENGE BEDTIME PROCRASTINATION • AUTONOMY RESET",
    "heroTitle": "Revenge Bedtime Procrastination Reclamation Planner",
    "heroLead": "Staying up way too late scrolling even when exhausted because nighttime is the only quiet hour that belongs to you? Audit 5 daytime-autonomy gaps locally and reclaim real leisure earlier.",
    "chip1": "5 Autonomy Gaps",
    "chip2": "Daytime Leisure Swap",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • SPOT WHY YOU GUARD LATE-NIGHT HOURS (1 = RARE, 5 = EVERY NIGHT)",
    "step1Title": "What makes staying up past exhaustion feel strangely rewarding right now?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: One guilt-free 25-minute \"just-for-me\" pocket I will move BEFORE 10 PM tomorrow (100% local):",
    "ctaBtn": "Build My Night-Reclamation Plan",
    "resultBadge": "STEP 2 • YOUR AUTONOMY-FIRST BEDTIME RECOVERY PLAN",
    "noteTitle": "My Protected Pre-10 PM \"Just-For-Me\" Pocket",
    "meterLabel": "Daytime Autonomy & Sleep Harmony",
    "scriptTitle": "Gentle Night-Closure Permission Line",
    "stepsTitle": "3 Compassionate Moves to End Revenge Bedtime Procrastination",
    "stickyTitle": "Ready for a cozy 15-minute wind-down soundtrack instead of endless clips?",
    "stickySub": "Open the free White Noise & Sleep Sound Mixer",
    "stickyBtn": "Sleep Mixer →",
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
    "title": "보복성 취침 미루기(밤샘 스크롤) 탈출·자유시간 회복 플래너 | DopaBrain",
    "metaDesc": "너무 피곤한데도 \"이 시간만큼은 온전히 내 것\"이라며 새벽까지 폰을 못 놓나요? 낮 동안 빼앗긴 5가지 자율성 공백을 점검하고 잠을 깎지 않는 진짜 자유시간을 되찾으세요.",
    "kicker": "취침 미루기(보복성 밤샘) · 나만의 자유시간 회복 툴",
    "heroTitle": "보복성 취침 미루기(밤샘 스크롤) 탈출·자유시간 회복 플래너",
    "heroLead": "너무 피곤한데도 \"이 시간만큼은 온전히 내 것\"이라며 새벽까지 폰을 못 놓나요? 낮 동안 빼앗긴 5가지 자율성 공백을 점검하고 잠을 깎지 않는 진짜 자유시간을 되찾으세요.",
    "chip1": "5가지 자율성 공백",
    "chip2": "낮 자유시간 확보",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 늦은 밤을 놓지 못하는 진짜 이유 점검 (1 = 드묾, 5 = 매일 밤)",
    "step1Title": "피곤한데도 자꾸 잠을 미루며 밤 시간을 붙잡게 만드는 진짜 이유는?",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
    "inputLabel": "선택: 내일 밤 10시 이전으로 미리 옮겨둘 25분짜리 온전한 나만의 자유시간 (100% 로컬):",
    "ctaBtn": "내 취침 미루기 탈출 플랜 만들기",
    "resultBadge": "2단계 • 자율성 회복 중심 취침 미루기 탈출 플랜",
    "noteTitle": "밤 10시 전 확보한 온전한 내 자유시간",
    "meterLabel": "낮 자율성·수면 조화 지수",
    "scriptTitle": "미련 없이 하루를 닫는 자기 배려 문장",
    "stepsTitle": "의지력 탓 없이 보복성 밤샘을 끝내는 3단계",
    "stickyTitle": "끝없는 숏폼 대신 포근한 15분 수면 사운드로 하루를 마무리해 볼까요?",
    "stickySub": "무료 화이트노이즈 믹서로 편안한 취침 전환 만들기",
    "stickyBtn": "수면 믹서 →",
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
    "title": "报复性熬夜与自由时间找回计划 | DopaBrain",
    "heroTitle": "报复性熬夜与自由时间找回计划",
    "heroLead": "排查白天5大自主感缺失，在晚10点前夺回无负罪感的专属放松时间。",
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
    "kicker": "报复性熬夜 • 自主感夺回重塑",
    "chip1": "5 大自主缺口",
    "chip2": "白天闲暇置换",
    "step1Badge": "第 1 步 • 觉察为什么深夜让人舍不得睡（1 = 很少，5 = 每晚如此）",
    "step1Title": "是什么让你即使困倦也觉得熬夜格外“解压”？",
    "inputLabel": "可选：明天晚上 10 点前我优先预留的 25 分钟“只属于我”时光（100% 本地）：",
    "ctaBtn": "生成熬夜夺回计划",
    "resultBadge": "第 2 步 • 自主感优先的睡前恢复方案",
    "noteTitle": "我受保护的 22:00 前专属 25 分钟",
    "meterLabel": "白天自主感与睡眠和谐度",
    "scriptTitle": "温柔收尾许可语",
    "stepsTitle": "温和告别报复性熬夜的 3 个动作",
    "stickyTitle": "想用 15 分钟舒缓助眠音替代无限短视频吗？",
    "stickySub": "打开免费白噪音与睡眠混音器",
    "stickyBtn": "助眠混音 →",
    "copied": "已复制计划！",
    "shared": "已复制链接！",
    "savedCard": "已保存 1080×1920 总结卡 (PNG)！"
  },
  "ja": {
    "title": "リベンジ夜更かし＆自由時間リカバリー | DopaBrain",
    "heroTitle": "リベンジ夜更かし＆自由時間リカバリー",
    "heroLead": "日中の5つの自律性不足を整理し、睡眠を削らず22時前に自由時間を取り戻します。",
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
    "kicker": "リベンジ夜更かし • 自律感リセット",
    "chip1": "5つの自分時間不足",
    "chip2": "日中の余白シフト",
    "step1Badge": "ステップ 1 • 深夜を手放せない理由を確認（1 = まれ，5 = 毎晩）",
    "step1Title": "眠くても夜更かしを手放しにくくしている感覚は何ですか？",
    "inputLabel": "任意：明日22時より前に確保する「私だけの25分」（100%ローカル）：",
    "ctaBtn": "夜の自分時間リセットを作成",
    "resultBadge": "ステップ 2 • 自律感を守る就寝リカバリープラン",
    "noteTitle": "22時前の確保済み「私だけの25分」",
    "meterLabel": "日中の自律感と睡眠バランス",
    "scriptTitle": "一日を優しく閉じる許可フレーズ",
    "stepsTitle": "リベンジ夜更かしを手放す3つの優しい行動",
    "stickyTitle": "無限ショートの代わりに15分の穏やかな環境音を試しませんか？",
    "stickySub": "無料の睡眠サウンドミキサーを開く",
    "stickyBtn": "睡眠サウンド →",
    "copied": "プランをコピーしました！",
    "shared": "URLをコピーしました！",
    "savedCard": "1080×1920 要約カードを保存しました！"
  },
  "es": {
    "title": "Planificador contra la Procrastinación Nocturna de Venganza | DopaBrain",
    "metaDesc": "¿Te quedas hasta tarde mirando el móvil pese al cansancio porque la noche es tu única hora tranquila? Mapea 5 brechas diurnas y recupera ocio real más temprano.",
    "kicker": "PROCRASTINACIÓN NOCTURNA DE VENGANZA • RESET DE AUTONOMÍA",
    "heroTitle": "Plan para Revertir la Procrastinación Nocturna de Venganza",
    "heroLead": "¿Te quedas hasta tarde haciendo scroll agotado porque la noche es tu única hora propia? Detecta 5 déficits de autonomía diurna y recupera ocio sin culpa antes de dormir.",
    "chip1": "5 Brechas de autonomía",
    "chip2": "Canje de ocio diurno",
    "chip3": "100% Privado (local)",
    "step1Badge": "PASO 1 • DETECTA POR QUÉ PROTEGES LAS HORAS DE MADRUGADA (1 = RARO, 5 = CADA NOCHE)",
    "step1Title": "¿Qué hace que trasnochar agotado se sienta extrañamente reparador hoy?",
    "step1Sub": "Tus respuestas quedan 100% privadas en tu navegador — nunca se envía nada.",
    "inputLabel": "Opcional: Un bloque de 25 minutos \"solo para mí\" sin culpa que moveré ANTES de las 22:00:",
    "ctaBtn": "Crear mi plan de descanso y autonomía",
    "resultBadge": "PASO 2 • TU PLAN DE DESCANSO CON AUTONOMÍA DIURNA",
    "noteTitle": "Mi bloque protegido \"solo para mí\" antes de las 22:00",
    "meterLabel": "Armonía entre autonomía diurna y sueño",
    "scriptTitle": "Frase amable de permiso para cerrar el día",
    "stepsTitle": "3 pasos compasivos para frenar la procrastinación nocturna",
    "stickyTitle": "¿Prefieres un sonido envolvente de 15 minutos en lugar de clips infinitos?",
    "stickySub": "Abre gratis el mezclador de Ruido Blanco y Lluvia",
    "stickyBtn": "Sonidos →",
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
    "title": "Plano contra a Procrastinação de Vingança na Hora de Dormir | DopaBrain",
    "metaDesc": "Fica acordado no celular mesmo exausto porque a madrugada parece sua única hora livre? Mapeie 5 lacunas diurnas e recupere lazer real mais cedo.",
    "kicker": "PROCRASTINAÇÃO NOTURNA • RESET DE AUTONOMIA",
    "heroTitle": "Plano para Reverter a Procrastinação Noturna de Vingança",
    "heroLead": "Virando a noite no celular mesmo exausto porque a madrugada é a única hora só sua? Identifique 5 lacunas de autonomia diurna e resgate lazer sem culpa antes das 22h.",
    "chip1": "5 Lacunas de autonomia",
    "chip2": "Troca por lazer diurno",
    "chip3": "100% Privado (local)",
    "step1Badge": "PASSO 1 • VEJA POR QUE VOCÊ DEFENDE A MADRUGADA (1 = RARO, 5 = TODA NOITE)",
    "step1Title": "O que torna ficar acordado além do cansaço tão tentador neste momento?",
    "step1Sub": "Suas respostas ficam 100% no navegador local — nada sai do aparelho.",
    "inputLabel": "Opcional: Um bloco de 25 min \"só meu\" sem culpa para mover para ANTES das 22h amanhã:",
    "ctaBtn": "Criar meu plano de noite e autonomia",
    "resultBadge": "PASSO 2 • SEU PLANO DE RECUPERAÇÃO COM AUTONOMIA PRIMEIRO",
    "noteTitle": "Meu bloco protegido \"só meu\" antes das 22h",
    "meterLabel": "Equilíbrio entre autonomia diurna e sono",
    "scriptTitle": "Frase gentil de permissão para encerrar o dia",
    "stepsTitle": "3 atitudes gentis contra a procrastinação noturna",
    "stickyTitle": "Quer trocar feeds infinitos por uma trilha aconchegante de 15 minutos?",
    "stickySub": "Abra o mixer gratuito de Ruído Branco e Sons de Sono",
    "stickyBtn": "Sons para dormir →",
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
    "title": "Revenge-Bedtime-Procrastination-Reset | DopaBrain",
    "heroTitle": "Revenge-Bedtime-Procrastination-Reset",
    "heroLead": "Erkenne 5 Autonomie-Lücken am Tag und hole dir echte Freizeit vor 22 Uhr zurück.",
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
    "kicker": "REVENGE BEDTIME PROCRASTINATION • AUTONOMIE-RESET",
    "chip1": "5 Autonomie-Lücken",
    "chip2": "Freizeit vorverlegen",
    "step1Badge": "SCHRITT 1 • WARUM DU SPÄTE STUNDEN HÜTEST (1 = SELTEN, 5 = JEDE NACHT)",
    "step1Title": "Was macht das Wachbleiben trotz Müdigkeit gerade so verlockend?",
    "inputLabel": "Optional: Ein schuldfreier 25-Min-Block „nur für mich“ VOR 22 Uhr morgen (100% lokal):",
    "ctaBtn": "Meinen Nacht-Plan erstellen",
    "resultBadge": "SCHRITT 2 • DEIN AUTONOMIE-ZUERST SCHLAFPLAN",
    "noteTitle": "Mein geschützter 25-Min-Block vor 22 Uhr",
    "meterLabel": "Tages-Autonomie & Schlafbalance",
    "scriptTitle": "Sanfte Nacht-Abschluss-Erlaubnis",
    "stepsTitle": "3 mitfühlende Schritte gegen Revenge Bedtime Procrastination",
    "stickyTitle": "Lieber 15 Min. ruhiger Klangteppich statt endloser Clips?",
    "stickySub": "Kostenlosen White-Noise-Mixer öffnen",
    "stickyBtn": "Schlaf-Mixer →",
    "copied": "Plan kopiert!",
    "shared": "Link kopiert!",
    "savedCard": "1080×1920 PNG-Karte gespeichert!"
  },
  "fr": {
    "title": "Reset Procrastination du Coucher | DopaBrain",
    "heroTitle": "Reset Procrastination du Coucher",
    "heroLead": "Repérez 5 manques d’autonomie diurne et récupérez un vrai temps libre avant 22h.",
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
    "kicker": "PROCRASTINATION DU COUCHER • RESET D’AUTONOMIE",
    "chip1": "5 manques d’autonomie",
    "chip2": "Loisir en journée",
    "step1Badge": "ÉTAPE 1 • COMPRENDRE VOS VEILLÉES TARDIVES (1 = RARE, 5 = CHAQUE SOIR)",
    "step1Title": "Qu’est-ce qui rend ces heures tardives si précieuses malgré la fatigue ?",
    "inputLabel": "Optionnel : 25 min rien que pour moi AVANT 22 h demain (100% local) :",
    "ctaBtn": "Créer mon plan de récupération",
    "resultBadge": "ÉTAPE 2 • VOTRE PLAN SOMMEIL AXÉ AUTONOMIE",
    "noteTitle": "Mon créneau protégé avant 22 h",
    "meterLabel": "Harmonie autonomie & sommeil",
    "scriptTitle": "Phrase douce de fin de journée",
    "stepsTitle": "3 gestes bienveillants pour arrêter de repousser le sommeil",
    "stickyTitle": "Envie d’une ambiance sonore de 15 min au lieu des vidéos infinies ?",
    "stickySub": "Ouvrir le mixeur sonore gratuit",
    "stickyBtn": "Mixeur dodo →",
    "copied": "Plan copié !",
    "shared": "Lien copié !",
    "savedCard": "Carte PNG 1080×1920 enregistrée !"
  },
  "ru": {
    "title": "Сброс отложенного сна и возврат досуга | DopaBrain",
    "heroTitle": "Сброс отложенного сна и возврат досуга",
    "heroLead": "Найдите 5 пробелов дневной автономии и верните личное время до 22:00 без ущерба сну.",
    "back": "← Wellness Lab"
  },
  "hi": {
    "title": "रिवेंज बेडटाइम प्रोक्रैस्टिनेशन रीसेट | DopaBrain",
    "heroTitle": "रिवेंज बेडटाइम प्रोक्रैस्टिनेशन रीसेट",
    "heroLead": "दिन की 5 स्वायत्तता कमियां पहचानें और रात 10 बजे से पहले अपना सुकून समय वापस पाएं।",
    "back": "← Wellness Lab"
  },
  "id": {
    "title": "Reset Revenge Bedtime Procrastination | DopaBrain",
    "heroTitle": "Reset Revenge Bedtime Procrastination",
    "heroLead": "Audit 5 celah otonomi siang hari dan ambil kembali waktu santai bebas rasa bersalah sebelum jam 10 malam.",
    "back": "← Wellness Lab"
  },
  "tr": {
    "title": "İntikam Uyku Erteleme Sıfırlayıcı | DopaBrain",
    "heroTitle": "İntikam Uyku Erteleme Sıfırlayıcı",
    "heroLead": "Gündüz 5 özerklik boşluğunu bulun ve saat 22’den önce suçsuz serbest zaman kazanın.",
    "back": "← Wellness Lab"
  }
};

  var AXES = [
  {
    "id": "zero_day_leisure",
    "en": "Zero Daytime Ownership — Every waking hour belongs to work, chores, or other people’s needs",
    "ko": "낮 자유시간 0분 — 깨어 있는 모든 시간이 일·집안일·타인의 요구로만 채워짐",
    "zh": "白天零自主时间 — 清醒时段全被工作、家务或他人需求占满",
    "ja": "日中の自分時間ゼロ — 起きている時間が仕事・家事・他人の用事で埋まっている",
    "de": "Null Tages-Autonomie — Jede wache Stunde gehört Arbeit, Haushalt oder anderen",
    "fr": "Zéro temps à soi le jour — Toute la journée appartient au travail ou aux autres",
    "es": "Cero tiempo propio de día — Cada hora despierta pertenece al trabajo, casa u otras personas",
    "pt": "Zero tempo próprio de dia — Todas as horas acordadas servem ao trabalho ou aos outros"
  },
  {
    "id": "transition_friction",
    "en": "Bedtime Chore Wall — Avoiding sleep because brushing teeth, skincare, or tidying feels exhausting",
    "ko": "취침 준비 장벽 — 세안·양치·정리 과정이 귀찮아 소파나 침대 위에서 폰만 붙잡음",
    "zh": "睡前洗漱阻力 — 一想到刷牙、护肤、收拾就觉得累而故意拖着不去睡",
    "ja": "就寝準備のハードル — 歯磨きや片付けが億劫でベッドに行くのを先延ばしにする",
    "de": "Abend-Routine-Hürde — Zähneputzen und Aufräumen fühlen sich abends zu mühsam an",
    "fr": "Friction du rituel — Repousser le coucher parce que se brosser les dents ou ranger pèse",
    "es": "Muro de rutina nocturna — Postergar ir a la cama porque cepillarse o recoger da pereza",
    "pt": "Fricção do ritual noturno — Adiar a cama porque escovar os dentes e arrumar dá canseira"
  },
  {
    "id": "dread_tomorrow",
    "en": "Delaying Tomorrow — Staying awake so tomorrow morning’s obligations arrive later",
    "ko": "내일 도착 미루기 — 잠들면 바로 내일 출근·할 일이 시작될 것 같아 오늘을 늘림",
    "zh": "推迟明天到来 — 潜意识里不想太快迎来明天早上的压力与待办",
    "ja": "明日を先延ばし — 寝てしまうと明日の朝と予定がすぐ来る気がして起きてしまう",
    "de": "Morgen hinauszögern — Wach bleiben, damit die Pflichten von morgen später beginnen",
    "fr": "Retarder demain — Rester éveillé pour repousser l’arrivée des obligations du matin",
    "es": "Aplazar el mañana — Quedarte despierto para retrasar las obligaciones de la mañana",
    "pt": "Adiar o dia seguinte — Ficar acordado para atrasar a chegada das obrigações de amanhã"
  },
  {
    "id": "low_energy_scroll",
    "en": "Passive Dopamine Drift — Too tired for real hobbies, so you default to endless short videos",
    "ko": "저에너지 수동 스크롤 — 진짜 취미를 할 힘은 없어 숏폼만 무의식적으로 넘김",
    "zh": "低耗能被动刷屏 — 太累了无力做真实爱好，只能机械划短视频消磨时间",
    "ja": "低エネルギーの受動スクロール — 本来の趣味をする気力がなく短い動画を見続けてしまう",
    "de": "Passives Scrollen — Zu erschöpft für echte Hobbys, also endlos kurze Videos schauen",
    "fr": "Scroll passif par fatigue — Trop épuisé pour un vrai loisir, défilement sans fin",
    "es": "Desfile pasivo de dopamina — Demasiado cansado para hobbies reales, caes en videos cortos",
    "pt": "Deriva passiva de dopamina — Cansado para hobbies reais, você cai em vídeos curtos infinitos"
  },
  {
    "id": "guilty_enjoyment",
    "en": "Guilty Daytime Rest — Feeling you only \"earn\" relaxation once everyone else is asleep",
    "ko": "낮 휴식 죄책감 — 모두가 잠든 밤이 되어서야 비로소 쉴 자격이 생긴다고 느낌",
    "zh": "白天休息负罪感 — 总觉得只有等别人都睡了才“有资格”彻底放松",
    "ja": "日中の休息への罪悪感 — 周りが寝静まってからでないと休む資格がないと感じる",
    "de": "Schuldgefühl bei Tagespause — Gefühl, erst entspannen zu dürfen, wenn alle schlafen",
    "fr": "Culpabilité de se poser le jour — Impression de ne mériter la détente qu’une fois tout le monde couché",
    "es": "Culpa al descansar de día — Sentir que solo \"mereces\" ocio cuando los demás ya duermen",
    "pt": "Culpa no descanso diurno — Sentir que só \"merece\" relaxar quando todo mundo dormiu"
  }
];

  var TIERS = {
  "low": {
    "enT": "Strong Autonomy Hunger — Stop Fighting Bedtime & Move Leisure Earlier",
    "koT": "자유시간 갈증 심함 — 밤의 의지력을 탓하지 말고 낮·저녁에 내 시간을 먼저 떼어 두세요",
    "enD": "Sleep researcher Floor Kroese showed bedtime procrastination is rarely laziness—it is a self-regulation drain after a day with zero personal autonomy. Moving just 25 minutes of guilt-free leisure before 10 PM solves the root cause.",
    "koD": "수면 심리 연구에 따르면 취침 미루기는 게으름이 아니라 낮 동안 자율성을 뺏긴 뇌가 밤에 보상받으려는 현상입니다. 밤 10시 이전에 죄책감 없는 25분 자유시간을 먼저 챙겨주면 밤샘 욕구가 자연히 줄어듭니다.",
    "enS": "\"I deserve real, unhurried free time while I am awake enough to enjoy it—not stolen from tomorrow’s sleep.\"",
    "koS": "\"나는 내일 잠을 깎아 먹으며 몰래 쉴 게 아니라, 깨어 있을 때 당당하게 즐거운 나만의 시간을 누릴 자격이 있어.\"",
    "enL": [
      "Claim a non-negotiable 25-minute \"off-duty\" leisure block between 8–10 PM where chores stop completely.",
      "Do your bathroom/bedtime prep 45 minutes BEFORE you want to sleep so transition friction drops to zero.",
      "Replace infinite short-form feeds in bed with a finite treat (1 podcast episode, 1 comic chapter, or cozy audio)."
    ],
    "koL": [
      "오후 8~10시 사이에 집안일과 업무를 완전히 멈추는 25분 \"무조건 내 자유시간\"을 먼저 확보하세요.",
      "자고 싶은 시간보다 45분 먼저 양치·세안을 끝내두어 잠자리 전환 장벽을 0으로 낮추세요.",
      "침대 위 무한 숏폼 대신 끝이 있는 즐거움(에피소드 1편·책 1챕터·오디오북 타이머)으로 바꾸세요."
    ],
    "zhT": "高自主感饥渴 — 别再和入睡时间硬碰硬，把闲暇往前挪",
    "jaT": "強い自律感の渇き — 睡眠と戦うのをやめ、自分時間を前倒しにしよう",
    "deT": "Starker Autonomie-Hunger — Nicht gegen den Schlaf kämpfen, Freizeit vorverlegen",
    "frT": "Fort besoin d’autonomie — Avancer son temps libre plutôt que lutter contre le sommeil",
    "zhD": "睡眠学者 Floor Kroese 指出，睡前拖延很少是因为懒惰，而是白天毫无自主权后的心理补偿。晚上 10 点前腾出 25 分钟无愧疚闲暇就能直击根源。",
    "jaD": "睡眠研究（Floor Kroese）によると、就寝先延ばしは怠惰ではなく日中の自律感不足の反動です。22時前に25分だけ罪悪感のない自分時間を作ると根本から変わります。",
    "deD": "Schlafforscherin Floor Kroese zeigt: Bedtime Procrastination ist keine Faulheit, sondern Reaktion auf fehlende Tages-Autonomie. 25 Min. freie Zeit vor 22 Uhr lösen die Ursache.",
    "frD": "Selon Floor Kroese, repousser le coucher n’est pas de la paresse mais un manque d’autonomie diurne. Déplacer 25 min de loisir sans culpabilité avant 22 h règle la cause.",
    "zhS": "“我值得在清醒、能享受的时候拥有真正属于自己的休闲，而不是从明天的睡眠里透支。”",
    "jaS": "「私は明日の睡眠から時間を盗むのではなく、ちゃんと楽しめる起きている時間に自分時間を持つ資格がある。」",
    "deS": "„Ich verdiene echte, entspannte Freizeit im Wachzustand – nicht gestohlen vom Schlaf von morgen.“",
    "frS": "« Je mérite du vrai temps libre tant que je suis éveillé pour en profiter, sans le voler au sommeil de demain. »",
    "zhL": [
      "在晚上 8–10 点之间划出不可挪用的 25 分钟“彻底下班”闲暇，家务立刻停手。",
      "在想睡前 45 分钟就提前完成刷牙洗漱，把睡前切换阻力降到零。",
      "把床上无限短视频换成“有终点”的小享受（1 集播客、1 章漫画或舒缓音频）。"
    ],
    "jaL": [
      "20〜22時の間に家事や用事を完全に止める「25分のオフ時間」を先に確保する。",
      "寝たい時刻の45分前に歯磨き・洗顔を済ませ、布団に入る摩擦をゼロにする。",
      "ベッドでの無限動画を「終わりがある楽しみ（音声1本・漫画1話）」に置き換える。"
    ],
    "deL": [
      "Zwischen 20 und 22 Uhr einen festen 25-Minuten-Block ohne Pflichten beanspruchen.",
      "Bad-Routine 45 Min. vor dem Schlaf erledigen, damit der Übergang mühelos wird.",
      "Endlose Feeds im Bett durch ein begrenztes Ritual ersetzen (1 Podcast-Folge, 1 Kapitel)."
    ],
    "frL": [
      "Bloquez 25 minutes non négociables sans corvées entre 20 h et 22 h.",
      "Faites la routine salle de bain 45 min avant de dormir pour annuler la friction.",
      "Remplacez les flux infinis au lit par un plaisir fini (1 épisode audio ou 1 chapitre)."
    ],
    "esT": "Fuerte hambre de autonomía — Adelanta el ocio en lugar de luchar con la almohada",
    "esD": "La investigadora Floor Kroese mostró que esta procrastinación nocturna casi nunca es pereza: es falta de autonomía diurna. Mover 25 minutos de ocio sin culpa antes de las 22:00 ataca la raíz.",
    "esS": "\"Merezco tiempo libre real estando despierto para disfrutarlo — no robado al sueño de mañana.\"",
    "esL": [
      "Reserva un bloque innegociable de 25 minutos \"fuera de servicio\" entre 20:00 y 22:00 sin tareas domésticas.",
      "Haz tu higiene nocturna 45 minutos ANTES de querer dormir para eliminar la fricción final.",
      "Cambia el scroll infinito en la cama por algo con fin claro (1 episodio de pódcast, 1 capítulo o audio suave)."
    ],
    "ptT": "Fome alta de autonomia — Traga o lazer para mais cedo em vez de brigar com o sono",
    "ptD": "A pesquisadora Floor Kroese mostrou que adiar a hora de dormir raramente é preguiça — é esgotamento após um dia sem autonomia. Garantir 25 minutos de lazer sem culpa antes das 22h resolve a raiz.",
    "ptS": "\"Eu mereço tempo livre real acordado para aproveitar — não roubado do sono de amanhã.\"",
    "ptL": [
      "Separe um bloco inegociável de 25 minutos sem obrigações entre 20h e 22h.",
      "Faça escovação e rotina noturna 45 minutos ANTES da hora de deitar para zerar a fricção.",
      "Troque feeds infinitos na cama por algo com fim definido (1 episódio de podcast ou 1 capítulo)."
    ]
  },
  "mid": {
    "enT": "Evening Drift — Add a Cozy Finite Wind-Down Ritual",
    "koT": "저녁 관성 지연 — 끝이 있는 포근한 취침 의식을 하나 심어 두세요",
    "enD": "You have some personal space, yet passive scrolling blurs the finish line of your day. A pleasant, finite closing ritual makes going to bed feel like a reward instead of a chore.",
    "koD": "어느 정도 여유는 있지만 수동적인 스크롤이 하루의 마침표를 흐리고 있습니다. 끝이 정해진 기분 좋은 취침 의식을 넣으면 자러 가는 시간이 보상으로 바뀝니다.",
    "enS": "\"Closing my day at a cozy hour is a gift to tomorrow-me, not a punishment.\"",
    "koS": "\"포근한 시간에 하루를 닫는 건 통제가 아니라 내일의 나에게 주는 선물이야.\"",
    "enL": [
      "Set a gentle \"wind-down chime\" 30 minutes before target lights-out.",
      "Plug your phone charger 6 feet away from the bed and switch to warm lamp light.",
      "Move bedtime earlier by just 15 minutes this week instead of trying a huge jump overnight."
    ],
    "koL": [
      "목표 취침 30분 전에 부드러운 \"마무리 알림\"을 설정해 하루 종료 신호를 주세요.",
      "충전기를 침대에서 두 걸음 떨어진 곳에 두고 은은한 무드등으로 조명을 낮추세요.",
      "한 번에 2시간 당기려 하지 말고 이번 주는 딱 15분만 일찍 눕는 것으로 시작하세요."
    ],
    "zhT": "轻度夜间拖延 — 建立温暖且“有终点”的收尾仪式",
    "jaT": "軽度の夜更かし傾向 — 心地よく終わる夜の締めくくり儀式を",
    "deT": "Abend-Drift — Ein gemütliches, begrenztes Abschlussritual setzen",
    "frT": "Dérive du soir — Installer un rituel de clôture doux et limité",
    "zhD": "你白天有一定个人空间，但睡前被动刷屏模糊了一天的终点。一个愉悦且有明确结束点的仪式会让上床变成奖励而非任务。",
    "jaD": "ある程度の自由時間はありますが、受動的なスクロールが一日の区切りを曖昧にしています。終わりのある心地よい儀式を作ると眠りやすくなります。",
    "deD": "Sie haben etwas Freiraum, aber passives Scrollen verwischt den Tagesabschluss. Ein schönes, endliches Abendritual macht Schlaf zur Belohnung.",
    "frD": "Vous avez déjà un peu d’espace, mais le scroll floute la fin de journée. Un rituel plaisant et fini rend le coucher accueillant.",
    "zhS": "“在舒适的时间结束今天，是送给明天自己的礼物，而不是惩罚。”",
    "jaS": "「心地よい時間に一日を閉じることは、明日の自分へのご褒美であって我慢ではない。」",
    "deS": "„Den Tag zu einer guten Stunde zu schließen ist ein Geschenk an mein Morgen-Ich, keine Strafe.“",
    "frS": "« Clore ma journée à une heure douce est un cadeau pour moi demain, pas une punition. »",
    "zhL": [
      "在目标熄灯前 30 分钟设定一个温柔的“收尾提示音”。",
      "把手机充到离床两米外，改开暖色床头灯。",
      "本周只需把入睡时间比平时提前 15 分钟，稳步调整即可。"
    ],
    "jaL": [
      "目標就寝の30分前に優しい「クールダウン通知」を鳴らす。",
      "スマホをベッドから2m離して充電し、暖色の間接照明に切り替える。",
      "今週は一気に早めず、まず15分だけ前倒しして定着させる。"
    ],
    "deL": [
      "30 Min. vor dem Licht-aus einen sanften „Runterfahren“-Ton setzen.",
      "Handy 2 Meter vom Bett laden und auf warmes Lampenlicht wechseln.",
      "Diese Woche die Schlafenszeit nur um 15 Minuten vorverlegen."
    ],
    "frL": [
      "Programmez un carillon doux 30 min avant l’extinction visée.",
      "Branchez le téléphone à 2 mètres du lit et passez à une lampe chaude.",
      "Avancez le coucher de 15 minutes seulement cette semaine."
    ],
    "esT": "Desvío vespertino — Añade un ritual finito y agradable de cierre",
    "esD": "Tienes algo de espacio propio, pero el scroll pasivo borra la línea de cierre del día. Un ritual corto convierte acostarse en recompensa.",
    "esS": "\"Cerrar el día a buena hora es un regalo para mi yo de mañana, no un castigo.\"",
    "esL": [
      "Pon una alarma amable de cierre 30 minutos antes de apagar la luz.",
      "Carga el teléfono a dos metros de la cama y pasa a luz cálida.",
      "Adelanta la hora de dormir solo 15 minutos esta semana en lugar de buscar cambios bruscos."
    ],
    "ptT": "Deriva noturna — Crie um ritual curto e acolhedor de fechamento",
    "ptD": "Você até tem espaço pessoal, mas a rolagem passiva apaga a linha de chegada do dia.",
    "ptS": "\"Encerrar meu dia numa hora acolhedora é um presente para o meu eu de amanhã.\"",
    "ptL": [
      "Coloque um aviso gentil 30 minutos antes da meta de apagar as luzes.",
      "Deixe o carregador do celular longe da cama e use abajur morno.",
      "Adiante o sono em apenas 15 minutos nesta semana sem tentar saltos bruscos."
    ]
  },
  "high": {
    "enT": "Healthy Autonomy-Sleep Balance — Keep Protecting Daytime Breathing Room",
    "koT": "건강한 자율성·수면 균형 — 낮의 작은 자유 포켓을 계속 지켜 나가세요",
    "enD": "Your waking hours include enough personal ownership that sleep feels restorative rather than restrictive. Keep honoring your evening boundary.",
    "koD": "낮 동안 나만의 자율성이 충분히 충족되어 밤잠을 빼앗지 않고도 만족감을 얻고 있습니다. 지금의 좋은 저녁 경계를 꾸준히 지키세요.",
    "enS": "\"Because I claim small joys in daylight, I can greet sleep peacefully at night.\"",
    "koS": "\"낮에 작은 즐거움을 충분히 챙기기에 밤에는 미련 없이 편안히 잠들 수 있어.\"",
    "enL": [
      "Keep defending at least one small daily joy pocket during daylight hours.",
      "Notice how much sharper and kinder tomorrow feels after a full night’s rest.",
      "Enjoy your screen-free closing 20 minutes tonight."
    ],
    "koL": [
      "낮 시간 속 작은 나만의 즐거움 포켓을 계속 우선순위로 지켜 두세요.",
      "충분히 잔 다음 날의 맑은 기분과 여유를 자주 떠올려 보세요.",
      "오늘 밤도 화면 없는 편안한 20분 마무리를 즐기세요."
    ],
    "zhT": "自主与睡眠平衡良好 — 继续守护白天的呼吸空间",
    "jaT": "自律感と睡眠の好バランス — 日中の余白をこれからも大切に",
    "deT": "Gesunde Autonomie-Schlaf-Balance — Tagesfreiraum weiter schützen",
    "frT": "Bel équilibre autonomie-sommeil — Protégez votre respiration diurne",
    "zhD": "你的清醒时段拥有足够自主掌控感，让睡眠回归修复本身而非剥夺。继续守护晚间边界即可。",
    "jaD": "日中の時間に十分な主体性があるため、睡眠が「奪われるもの」ではなく心地よい回復になっています。",
    "deD": "Ihre wachen Stunden bieten genug Eigenzeit, sodass Schlaf sich erholsam anfühlt. Halten Sie Ihre Abendgrenze.",
    "frD": "Votre journée offre assez d’autonomie pour que le sommeil reste un plaisir réparateur.",
    "zhS": "“因为我在白天留住了小确幸，夜晚就能安心迎接睡眠。”",
    "jaS": "「昼の間に小さな楽しみを味わえているから、夜は安心して眠りを迎えられる。」",
    "deS": "„Weil ich mir tagsüber kleine Freuden nehme, kann ich nachts friedlich schlafen.“",
    "frS": "« Parce que je prends de petits plaisirs le jour, j’accueille la nuit sereinement. »",
    "zhL": [
      "继续在白天保护至少一段属于自己的轻松空白时间。",
      "留意睡足一整晚后第二天更清晰的思考与好脾气。",
      "今晚放心享受无屏幕的最后 20 分钟。"
    ],
    "jaL": [
      "日中にも1日1回は自分のための小さな余白を守る。",
      "しっかり眠れた翌朝の頭の冴えと穏やかさを味わう。",
      "今夜も寝る前20分のスクリーンオフを心地よく過ごす。"
    ],
    "deL": [
      "Tagsüber weiterhin mindestens eine kleine persönliche Ruheinsel schützen.",
      "Wahrnehmen, wie viel klarer und gelassener der nächste Tag nach gutem Schlaf ist.",
      "Heute Abend die bildschirmfreien 20 Minuten genießen."
    ],
    "frL": [
      "Continuez à préserver au moins une bulle personnelle en journée.",
      "Observez la clarté mentale gagnée après une vraie nuit complète.",
      "Savourez vos 20 minutes sans écran ce soir."
    ],
    "esT": "Equilibrio sano entre autonomía y sueño — Sigue cuidando tu respiro diurno",
    "esD": "Tu día incluye suficiente espacio personal para que dormir se sienta reparador y no una obligación.",
    "esS": "\"Como disfruto pequeños espacios de día, recibo la noche con paz.\"",
    "esL": [
      "Sigue protegiendo al menos una pausa pequeña de disfrute durante la jornada.",
      "Observa cuánta claridad ganas tras dormir completo.",
      "Disfruta tus últimos 20 minutos sin pantallas esta noche."
    ],
    "ptT": "Bom equilíbrio entre autonomia e sono — Continue protegendo respiros diurnos",
    "ptD": "Suas horas acordadas têm autonomia suficiente para que dormir pareça alívio e não perda.",
    "ptS": "\"Como garanto pequenas alegrias de dia, recebo o sono em paz à noite.\"",
    "ptL": [
      "Continue protegendo um pequeno momento seu durante o dia.",
      "Perceba como a clareza do dia seguinte melhora com uma noite inteira.",
      "Aproveite 20 minutos sem telas antes de apagar a luz."
    ]
  }
};

  var STORAGE_KEY = "dopabrain_bedtime_revenge_v1";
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
      window.gtag('event', "bedtime_revenge_complete", {
        tool_slug: "bedtime-revenge-procrastination-reset",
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
      var shareUrl = "https://dopabrain.com/portal/tools/bedtime-revenge-procrastination-reset.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
      }
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute();
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "bedtime-revenge-procrastination-reset",
        filename: 'dopabrain-bedtime-revenge-procrastination-reset-card.png',
        badge: "REVENGE BEDTIME PROCRASTINATION • AUTONOMY RESET",
        headline: pickTier(res.tier, 'T'),
        subtitle: t('meterLabel') + ': ' + res.pct + '%',
        metrics: [
          { label: 'Index', value: res.pct + '%' },
          { label: 'Mode', value: res.band.toUpperCase() }
        ],
        quote: pickTier(res.tier, 'S'),
        accent: "#a855f7",
        accent2: "#38bdf8"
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
