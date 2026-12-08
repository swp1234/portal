/* Sleep Debt & 7-Day Circadian Recovery Planner
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "Sleep Debt & 7-Day Circadian Recovery Planner | DopaBrain",
    "metaDesc": "Running on 5–6 hours all week and crashing hard on weekends without feeling rested? Audit 5 sleep-debt drivers locally and get a realistic 7-day circadian catch-up plan.",
    "kicker": "CIRCADIAN RECOVERY • 7-DAY SLEEP RESET",
    "heroTitle": "Sleep Debt & 7-Day Circadian Recovery Planner",
    "heroLead": "Running on 5–6 hours all week and crashing hard on weekends without feeling rested? Audit 5 sleep-debt drivers locally and get a realistic 7-day circadian catch-up plan.",
    "chip1": "5 Sleep Debt Drivers",
    "chip2": "7-Day Catch-Up Plan",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • CHECK SLEEP DEBT SIGNALS (1 = RESTED, 5 = SEVERE DEBT)",
    "step1Title": "What is quietly compounding your sleep debt this week?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: My realistic lights-out target time tonight (100% local):",
    "ctaBtn": "Build 7-Day Sleep Catch-Up",
    "resultBadge": "STEP 2 • YOUR 7-DAY CIRCADIAN RECOVERY PLAN",
    "noteTitle": "Tonight’s Realistic Sleep Anchor",
    "meterLabel": "Sleep Restoration Index",
    "scriptTitle": "Evening Wind-Down Permission Cue",
    "stepsTitle": "3 Evidence-Informed Moves to Repay Sleep Debt Gently",
    "stickyTitle": "Need calm rain, brown noise, or ocean audio tonight?",
    "stickySub": "Open the free White Noise & Ambient Sound Mixer",
    "stickyBtn": "White Noise →",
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
    "title": "수면 부채·7일 생체리듬 회복 플래너 | DopaBrain",
    "metaDesc": "평일엔 5~6시간 자고 주말에 몰아 자도 계속 피곤한가요? 5가지 수면 부채 원인을 점검하고 생체시계를 망가뜨리지 않는 7일 회복 플랜을 받으세요.",
    "kicker": "수면 부채 해소 · 7일 생체리듬 회복",
    "heroTitle": "수면 부채·7일 생체리듬 회복 플래너",
    "heroLead": "평일엔 5~6시간 자고 주말에 몰아 자도 계속 피곤한가요? 5가지 수면 부채 원인을 점검하고 생체시계를 망가뜨리지 않는 7일 회복 플랜을 받으세요.",
    "chip1": "5가지 수면 부채 원인",
    "chip2": "7일 회복 스케줄",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 현재 수면 부채 신호 점검 (1 = 충분함, 5 = 누적 심함)",
    "step1Title": "이번 주 내 수면 부채를 가장 크게 쌓고 있는 습관은?",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
    "inputLabel": "선택: 오늘 밤 현실적인 취침 목표 시각 (100% 로컬):",
    "ctaBtn": "7일 수면 회복 플랜 만들기",
    "resultBadge": "2단계 • 7일 생체리듬 수면 회복 프로토콜",
    "noteTitle": "오늘 밤 현실적인 취침 앵커",
    "meterLabel": "수면 회복 균형 지수",
    "scriptTitle": "밤의 휴식을 허락하는 문장",
    "stepsTitle": "생체시계를 지키며 수면 부채를 갚는 3단계",
    "stickyTitle": "오늘 밤 숙면을 돕는 빗소리·브라운 노이즈가 필요하신가요?",
    "stickySub": "무료 화이트 노이즈·자연 백색소음 믹서 바로 열기",
    "stickyBtn": "백색소음 →",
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
    "title": "睡眠负债与7天节律恢复计划 | DopaBrain",
    "heroTitle": "睡眠负债与7天节律恢复计划",
    "heroLead": "排查5大熬夜与睡眠债诱因，定制不打乱生物钟的7天温和补觉方案。",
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
    "kicker": "昼夜节律修复 • 7 天睡眠债清零计划",
    "chip1": "5 大睡眠债推手",
    "chip2": "7 天温和补觉计划",
    "step1Badge": "第 1 步 • 评估本周睡眠债信号（1 = 精力充沛，5 = 严重透支）",
    "step1Title": "本周是什么在悄悄累积你的睡眠债？",
    "inputLabel": "可选：今晚我给自己设定的现实熄灯时间（100% 本地）：",
    "ctaBtn": "生成 7 天睡眠修复计划",
    "resultBadge": "第 2 步 • 你的 7 天昼夜节律修复方案",
    "noteTitle": "今晚现实可行的入睡锚点",
    "meterLabel": "睡眠恢复指数",
    "scriptTitle": "晚间关机许可提醒语",
    "stepsTitle": "温和偿还睡眠债的 3 个科学动作",
    "stickyTitle": "今晚需要雨声、粉噪或海浪助眠音频吗？",
    "stickySub": "打开免费白噪音与环境音混音器",
    "stickyBtn": "白噪音工具 →",
    "copied": "已复制计划！",
    "shared": "已复制链接！",
    "savedCard": "已保存 1080×1920 总结卡 (PNG)！"
  },
  "ja": {
    "title": "睡眠負債・7日間リズム回復プラン | DopaBrain",
    "heroTitle": "睡眠負債・7日間リズム回復プラン",
    "heroLead": "睡眠不足の5要因を整理し、体内時計を崩さず7日間で回復する計画を作成。",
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
    "kicker": "体内時計リカバリー • 7日間睡眠負債リセット",
    "chip1": "5つの負債要因",
    "chip2": "7日間回復プラン",
    "step1Badge": "ステップ 1 • 睡眠負債のサインを確認（1 = 十分、5 = 深刻な不足）",
    "step1Title": "今週、あなたの睡眠負債を静かに増やしている要因は？",
    "inputLabel": "任意：今夜の現実的な消灯目標時刻（100%ローカル）：",
    "ctaBtn": "7日間の睡眠回復プランを作成",
    "resultBadge": "ステップ 2 • 7日間サーカディアン回復プラン",
    "noteTitle": "今夜の現実的な就寝アンカー",
    "meterLabel": "睡眠回復インデックス",
    "scriptTitle": "夜の休息へ切り替える許可フレーズ",
    "stepsTitle": "睡眠負債を穏やかに返す3つの実践",
    "stickyTitle": "今夜、雨音やブラウンノイズでリラックスしませんか？",
    "stickySub": "無料のホワイトノイズ・環境音ミキサーを開く",
    "stickyBtn": "ホワイトノイズ →",
    "copied": "プランをコピーしました！",
    "shared": "URLをコピーしました！",
    "savedCard": "1080×1920 要約カードを保存しました！"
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
    "title": "Deuda de Sueño y Plan Circadiano de 7 Días | DopaBrain",
    "metaDesc": "¿Duermes 5–6h entre semana y te desplomas el finde sin sentirte descansado/a? Audita 5 causas en local y recibe un plan realista de 7 días.",
    "kicker": "RECUPERACIÓN CIRCADIANA • RESET DE SUEÑO 7 DÍAS",
    "heroTitle": "Plan Circadiano para Deuda de Sueño (7 Días)",
    "heroLead": "¿Vives con 5–6 horas entre semana y el fin de semana sigues agotado/a? Revisa 5 fugas de sueño en privado y obtén un plan circadiano realista de 7 días.",
    "chip1": "5 fugas de sueño",
    "chip2": "Plan gradual 7 días",
    "step1Badge": "PASO 1 • MIDE TU DEUDA DE SUEÑO (1 = DESCANSADO, 5 = DEUDA ALTA)",
    "step1Title": "¿Qué está acumulando silenciosamente deuda de sueño esta semana?",
    "step1Sub": "Tus respuestas quedan 100% privadas en tu navegador; nada se envía fuera.",
    "inputLabel": "Opcional: hora realista para apagar luces esta noche (100% local):",
    "ctaBtn": "Crear Plan de Sueño 7 Días",
    "resultBadge": "PASO 2 • TU PLAN DE RECUPERACIÓN CIRCADIANA 7 DÍAS",
    "noteTitle": "Mi Meta Realista de Luces Apagadas Hoy",
    "meterLabel": "Índice de Restauración del Sueño",
    "scriptTitle": "Permiso Mental para Desconectar de Noche",
    "stepsTitle": "3 Pasos Basados en Evidencia para Pagar Deuda Sin Rebote",
    "stickyTitle": "¿Necesitas lluvia suave, ruido marrón u olas esta noche?",
    "stickySub": "Abre gratis el Mezclador de Ruido Blanco y Ambiente",
    "stickyBtn": "Ruido Blanco →"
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
    "title": "Dívida de Sono e Planejador Circadiano 7 Dias | DopaBrain",
    "metaDesc": "Dormindo 5–6h na semana e capotando no fim de semana sem descansar? Audite 5 causas no navegador e receba um plano circadiano realista de 7 dias.",
    "kicker": "RECUPERAÇÃO CIRCADIANA • RESET DO SONO 7 DIAS",
    "heroTitle": "Planejador de Dívida de Sono (7 Dias)",
    "heroLead": "Vivendo com 5–6 horas durante a semana e ainda cansado(a) no domingo? Audite 5 drenos do sono no navegador para montar um plano gradual de 7 dias.",
    "chip1": "5 drenos do sono",
    "chip2": "Plano gradual 7 dias",
    "step1Badge": "PASSO 1 • CHEQUE SINAIS DE DÍVIDA DE SONO (1 = DESCANSADO, 5 = DÍVIDA ALTA)",
    "step1Title": "O que está aumentando sua dívida de sono em silêncio esta semana?",
    "step1Sub": "Suas respostas ficam 100% privadas neste navegador — nada é enviado.",
    "inputLabel": "Opcional: meu horário realista para apagar as luzes hoje (100% local):",
    "ctaBtn": "Gerar Plano de Sono 7 Dias",
    "resultBadge": "PASSO 2 • SEU PLANO DE RECUPERAÇÃO CIRCADIANA 7 DIAS",
    "noteTitle": "Minha Meta Realista de Luzes Apagadas Hoje",
    "meterLabel": "Índice de Restauração do Sono",
    "scriptTitle": "Permissão Mental Para Desligar à Noite",
    "stepsTitle": "3 Ações Baseadas em Evidência Para Quitar a Dívida",
    "stickyTitle": "Precisa de chuva calma, ruído marrom ou mar hoje à noite?",
    "stickySub": "Abra grátis o Mixer de Ruído Branco e Sons Ambientes",
    "stickyBtn": "Ruído Branco →"
  },
  "de": {
    "title": "Schlafschuld- & 7-Tage-Rhythmus-Planer | DopaBrain",
    "heroTitle": "Schlafschuld- & 7-Tage-Rhythmus-Planer",
    "heroLead": "Prüfe 5 Schlafdefizit-Treiber und erstelle einen sanften 7-Tage-Erholungsplan.",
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
    "kicker": "ZIRKADIANE ERHOLUNG • 7-TAGE-SCHLAF-RESET",
    "chip1": "5 Schlafschuld-Treiber",
    "chip2": "7-Tage-Aufholplan",
    "step1Badge": "SCHRITT 1 • SCHLAFSCHULD-SIGNALE PRÜFEN (1 = AUSGERUHT, 5 = STARK)",
    "step1Title": "Was baut diese Woche still deine Schlafschuld auf?",
    "inputLabel": "Optional: Meine realistische Licht-aus-Zeit heute Abend (100% lokal):",
    "ctaBtn": "7-Tage-Schlafplan erstellen",
    "resultBadge": "SCHRITT 2 • DEIN 7-TAGE-ERHOLUNGSPLAN",
    "noteTitle": "Mein realistischer Schlaf-Anker heute",
    "meterLabel": "Schlaf-Erholungsindex",
    "scriptTitle": "Abend-Abschalt-Erlaubnis",
    "stepsTitle": "3 evidenzbasierte Schritte gegen Schlafschuld",
    "stickyTitle": "Ruhiger Regen, Brown Noise oder Meeresrauschen für heute Nacht?",
    "stickySub": "Kostenlosen White-Noise-Mixer öffnen",
    "stickyBtn": "White Noise →",
    "copied": "Plan kopiert!",
    "shared": "Tool-Link kopiert!",
    "savedCard": "1080×1920 PNG-Karte gespeichert!"
  },
  "fr": {
    "title": "Planificateur Dette de Sommeil (7 Jours) | DopaBrain",
    "heroTitle": "Planificateur Dette de Sommeil (7 Jours)",
    "heroLead": "Repérez 5 causes de manque de sommeil et créez un rattrapage circadien doux sur 7 jours.",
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
    "kicker": "RÉCUPÉRATION CIRCADIENNE • RESET SOMMEIL 7 JOURS",
    "chip1": "5 facteurs de dette",
    "chip2": "Plan doux sur 7 jours",
    "step1Badge": "ÉTAPE 1 • REPÉRER VOTRE DETTE DE SOMMEIL (1 = REPOSÉ, 5 = FORTE DETTE)",
    "step1Title": "Qu’est-ce qui creuse discrètement votre dette de sommeil cette semaine ?",
    "inputLabel": "Optionnel : mon heure réaliste d’extinction ce soir (100% local) :",
    "ctaBtn": "Créer mon plan sommeil 7 jours",
    "resultBadge": "ÉTAPE 2 • VOTRE PLAN DE RÉCUPÉRATION EN 7 JOURS",
    "noteTitle": "Mon ancre de coucher réaliste ce soir",
    "meterLabel": "Indice de récupération",
    "scriptTitle": "Phrase de permission pour clore la soirée",
    "stepsTitle": "3 gestes doux pour rembourser sa dette de sommeil",
    "stickyTitle": "Besoin de pluie douce ou bruit brun pour dormir ce soir ?",
    "stickySub": "Ouvrir le mixeur Bruit Blanc gratuit",
    "stickyBtn": "Bruit Blanc →",
    "copied": "Plan copié !",
    "shared": "Lien copié !",
    "savedCard": "Carte PNG 1080×1920 enregistrée !"
  },
  "ru": {
    "title": "План восстановления после недосыпа (7 дней) | DopaBrain",
    "heroTitle": "План восстановления после недосыпа (7 дней)",
    "heroLead": "Проверьте 5 причин нехватки сна и соберите мягкий 7-дневный план без сбоя режима.",
    "back": "← Wellness Lab"
  },
  "hi": {
    "title": "स्लीप डेब्ट व 7-दिन सर्कैडियन प्लानर | DopaBrain",
    "heroTitle": "स्लीप डेब्ट व 7-दिन सर्कैडियन प्लानर",
    "heroLead": "नींद की कमी के 5 कारण जांचें और 7-दिन का संतुलित रिकवरी प्लान बनाएं।",
    "back": "← Wellness Lab"
  },
  "id": {
    "title": "Perencana Pemulihan Utang Tidur 7 Hari | DopaBrain",
    "heroTitle": "Perencana Pemulihan Utang Tidur 7 Hari",
    "heroLead": "Audit 5 pemicu kurang tidur dan buat jadwal pemulihan ritme sirkadian 7 hari.",
    "back": "← Wellness Lab"
  },
  "tr": {
    "title": "Uyku Borcu ve 7 Günlük Ritim Planlayıcı | DopaBrain",
    "heroTitle": "Uyku Borcu ve 7 Günlük Ritim Planlayıcı",
    "heroLead": "5 uyku borcu nedenini ölçün ve biyolojik saati bozmadan 7 günlük toparlanma planı kurun.",
    "back": "← Wellness Lab"
  }
};
  var AXES = [
  {
    "id": "revenge_bedtime",
    "en": "Revenge Bedtime Scrolling — Staying up past tiredness to reclaim quiet personal time",
    "ko": "보복성 취침 미루기 — 피곤한데도 내 시간을 보상받으려 늦게까지 스마트폰 시청",
    "zh": "报复性熬夜刷屏 — 已经很困却为了夺回安静独处时间硬撑不睡",
    "ja": "リベンジ夜更かし — 眠いのに静かな自分時間を取り戻したくて起き続けてしまう",
    "de": "Revenge Bedtime Scrolling — Trotz Müdigkeit wach bleiben für ruhige Ich-Zeit",
    "fr": "Procrastination du coucher — Rester éveillé par fatigue pour garder un moment à soi",
    "es": "Venganza nocturna con pantallas — Quedarse despierto/a robando tiempo propio",
    "pt": "Procrastinação noturna de telas — Ficar acordado(a) além do cansaço buscando tempo livre"
  },
  {
    "id": "wake_drift",
    "en": "Weekend Social Jetlag — Waking 2+ hours later on weekends than weekdays",
    "ko": "주말 수면 시차 — 평일보다 주말 기상 시각이 2시간 이상 뒤로 밀림",
    "zh": "周末社交时差 — 周末起床时间比工作日推迟 2 小时以上",
    "ja": "週末の社会的時差ボケ — 休日の起床時刻が平日より2時間以上遅くなる",
    "de": "Wochenend-Jetlag — Am Wochenende 2+ Stunden später aufstehen als werktags",
    "fr": "Décalage du week-end — Se lever 2 h+ plus tard le week-end qu’en semaine",
    "es": "Jetlag social de finde — Despertar 2+ horas más tarde sábado y domingo",
    "pt": "Jetlag social de fim de semana — Acordar 2+ horas mais tarde sábado e domingo"
  },
  {
    "id": "late_caffeine",
    "en": "Late Stimulants — Caffeine, heavy meals, or intense work within 6 hours of bed",
    "ko": "늦은 각성 자극 — 취침 6시간 이내 카페인·야식·고강도 업무",
    "zh": "睡前晚间刺激 — 睡前 6 小时内摄入咖啡因、大餐或高强度工作",
    "ja": "就寝前の刺激物 — 就寝6時間以内のカフェイン・重い食事・強い集中作業",
    "de": "Späte Stimulanzien — Koffein, schweres Essen oder intensive Arbeit unter 6 Std. vor Schlaf",
    "fr": "Stimulants tardifs — Caféine, repas lourd ou travail intense moins de 6 h avant le coucher",
    "es": "Estimulantes tardíos — Cafeína, cena pesada o trabajo intenso <6h antes de dormir",
    "pt": "Estímulos tardios — Cafeína, refeição pesada ou trabalho intenso <6h antes de dormir"
  },
  {
    "id": "racing_pillow",
    "en": "Pillow Rumination — Mind suddenly replaying to-do lists the moment lights go out",
    "ko": "베개 위 생각 폭주 — 불만 끄면 내일 할 일과 걱정이 쏟아짐",
    "zh": "枕头反刍思维 — 一关灯躺下，大脑就开始回放待办清单与担忧",
    "ja": "布団での反芻思考 — 電気を消した瞬間に頭の中でToDoや心配事が再生される",
    "de": "Kissen-Grübeln — Sobald das Licht ausgeht, spult der Kopf To-do-Listen ab",
    "fr": "Rumination sur l’oreiller — Le cerveau rejoue les tâches dès que la lumière s’éteint",
    "es": "Rumiación en la almohada — La mente repasa listas justo al apagar la luz",
    "pt": "Ruminação no travesseiro — A cabeça repassa listas assim que a luz apaga"
  },
  {
    "id": "morning_dim",
    "en": "Dim Morning Start — Skipping natural daylight in the first hour after waking",
    "ko": "어두운 아침 시작 — 기상 후 1시간 이내 자연 채광 노출 부족",
    "zh": "早晨光线不足 — 醒后第一小时几乎没有接触自然户外阳光",
    "ja": "朝の光不足 — 起床後1時間以内に屋外の自然光をほとんど浴びない",
    "de": "Dunkler Morgenstart — In der ersten Stunde nach dem Aufwachen kein Tageslicht",
    "fr": "Matin sans lumière — Pas de lumière naturelle extérieure dans l’heure suivant le réveil",
    "es": "Mañanas sin luz — Saltarse la luz natural exterior la primera hora tras despertar",
    "pt": "Manhã sem luz natural — Ficar longe da claridade externa na primeira hora acordado"
  }
];
  var TIERS = {
  "low": {
    "enT": "Accumulated Sleep Debt — Repay Gently Over 5–7 Nights (No 4-Hour Weekend Crash)",
    "koT": "수면 부채 누적 상태 — 주말 몰아자기 대신 5~7일간 30분씩 앞당겨 회복하세요",
    "enD": "Extreme weekend oversleeping creates Monday social jetlag. Adding 30–45 minutes earlier bedtime across 5 nights plus bright morning light restores energy far more smoothly.",
    "koD": "주말에 3~4시간 몰아 자면 월요일 시차가 심해집니다. 5일간 취침을 30~45분씩 앞당기고 아침 햇볕을 쬐는 편이 훨씬 안정적으로 회복됩니다.",
    "enS": "\"Rest is not lost time—going to bed 30 minutes earlier tonight buys back tomorrow’s mood, focus, and patience.\"",
    "koS": "\"잠은 버리는 시간이 아니야—오늘 밤 30분만 일찍 자면 내일의 집중력과 평온함을 되찾을 수 있어.\"",
    "enL": [
      "Move bedtime earlier by just 30 minutes tonight rather than aiming for an unrealistic 2-hour jump.",
      "Get 10 minutes of outdoor morning daylight within 60 minutes of waking to anchor your clock.",
      "Park your phone charger outside arm’s reach and swap the last 20 minutes for audio or paper reading."
    ],
    "koL": [
      "무리하게 2시간 당기기보다 오늘 밤 딱 30분만 일찍 눕는 것을 목표로 하세요.",
      "기상 후 1시간 안에 10분간 자연 채광을 쬐어 생체시계를 고정하세요.",
      "충전기를 침대에서 멀리 두고 마지막 20분은 백색소음이나 종이책으로 전환하세요."
    ],
    "zhT": "累积型睡眠债 — 用 5–7 晚温和偿还（避免周末一口气补觉 4 小时）",
    "jaT": "蓄積した睡眠負債 — 週末の寝だめではなく5〜7晩で穏やかに返済を",
    "deT": "Aufgelaufene Schlafschuld — Sanft über 5–7 Nächte abbauen (kein 4h-Crash)",
    "frT": "Dette de sommeil accumulée — Rembourser en douceur sur 5–7 nuits",
    "zhD": "周末猛睡 4 小时只会制造周一“社交时差”。连续 5 晚提前 30–45 分钟入睡配合晨光，恢复精力更稳。",
    "jaD": "休日の極端な寝だめは月曜の時差ボケを招きます。5晩連続で30〜45分だけ早く寝て朝の光を浴びる方が確実に回復します。",
    "deD": "Extremes Ausschlafen am Wochenende erzeugt Montags-Jetlag. 30–45 Minuten früher ins Bett über 5 Nächte plus Morgenlicht wirkt viel sanfter.",
    "frD": "Les grasses matinées extrêmes créent un décalage le lundi. Se coucher 30–45 min plus tôt sur 5 nuits avec lumière matinale rééquilibre bien mieux.",
    "zhS": "“休息不是浪费时间——今晚提前 30 分钟入睡，是在为明天的情绪、专注和耐心买单。”",
    "jaS": "「休息は失われる時間ではない。今夜30分早く眠ることは、明日の機嫌と集中力への先行投資だ。」",
    "deS": "„Erholung ist keine verlorene Zeit – 30 Minuten früher schlafen kauft morgen Ruhe, Fokus und Geduld zurück.“",
    "frS": "« Le repos n’est pas du temps perdu : me coucher 30 minutes plus tôt achète ma clarté et ma patience de demain. »",
    "zhL": [
      "今晚只把目标入睡时间提前 30 分钟，不要强求一下子提前 2 小时。",
      "醒后 60 分钟内到户外晒 10 分钟自然光，重新校准生物钟。",
      "把充电器放到床边伸手够不到的位置，睡前 20 分钟改听音频或看纸质书。"
    ],
    "jaL": [
      "今夜はいきなり2時間早めず、まず30分だけ就寝を前倒しする。",
      "起床後60分以内に10分間だけ屋外の光を浴びて体内時計を合わせる。",
      "スマホの充電器をベッドから離れた場所に置き、最後の20分は音声か紙の本にする。"
    ],
    "deL": [
      "Schlafenszeit heute nur um 30 Minuten vorziehen statt unrealistischer 2 Stunden.",
      "Innerhalb von 60 Min. nach dem Aufwachen 10 Min. Tageslicht draußen tanken.",
      "Handy-Ladegerät außer Reichweite legen und die letzten 20 Min. Audio oder Papier lesen."
    ],
    "frL": [
      "Avancez le coucher de 30 minutes seulement ce soir, sans viser 2 heures d’un coup.",
      "Prenez 10 minutes de lumière extérieure dans l’heure qui suit le réveil.",
      "Placez le chargeur hors de portée du lit et terminez par 20 minutes d’audio ou de lecture papier."
    ],
    "esT": "Deuda de sueño acumulada — Recupérala en 5–7 noches (sin atracón de 4h)",
    "esD": "Dormir de más de golpe el finde crea jetlag social el lunes. Adelantar 30–45 min el sueño durante 5 noches más luz solar matinal restaura mucho mejor.",
    "esS": "«Descansar no es perder tiempo: acostarme 30 minutos antes hoy me devuelve ánimo, foco y paciencia mañana.»",
    "esL": [
      "Adelanta hoy la hora de dormir solo 30 minutos en lugar de intentar un salto irreal de 2h.",
      "Toma 10 minutos de luz natural exterior en los primeros 60 min tras despertar.",
      "Deja el cargador fuera del alcance de la cama y cambia los últimos 20 min por audio o lectura."
    ],
    "ptT": "Dívida de sono acumulada — Pague aos poucos em 5–7 noites (sem exagerar 4h extras)",
    "ptD": "Dormir demais de uma vez no fim de semana causa jetlag social na segunda. Deitar 30–45 min mais cedo por 5 noites + luz natural de manhã restaura muito melhor.",
    "ptS": "“Descansar não é perder tempo — deitar 30 minutos mais cedo hoje compra humor, foco e paciência amanhã.”",
    "ptL": [
      "Antecipe o sono hoje em apenas 30 minutos em vez de tentar pular 2 horas de vez.",
      "Pegue 10 minutos de luz natural lá fora nos primeiros 60 min após acordar.",
      "Carregue o celular longe da cama e troque os últimos 20 min por áudio ou livro físico."
    ]
  },
  "mid": {
    "enT": "Mild Sleep Drift — Tighten Your Morning Light & 30-Min Dim-Down",
    "koT": "경미한 수면 밀림 — 아침 채광과 취침 30분 전 조도 낮추기만 챙기세요",
    "enD": "Your sleep foundation is close to steady; dimming overhead lights 30 minutes before bed and keeping wake time within 60 minutes will sharpen daytime alertness.",
    "koD": "수면 리듬이 거의 안정적입니다. 취침 30분 전 조명 낮추기와 기상 시각 1시간 이내 유지 만으로도 낮 컨디션이 확 올라갑니다.",
    "enS": "\"Dimming lights 30 minutes earlier tells my brain the workday is officially done.\"",
    "koS": "\"취침 30분 전 조명을 낮추면 내 뇌가 오늘 하루가 끝났음을 자연스럽게 알아차린다.\"",
    "enL": [
      "Set a gentle \"dim screens & lights\" alarm 30 minutes before your target bedtime.",
      "Keep caffeine before 2 PM to protect deep slow-wave sleep.",
      "Keep weekend wake time within 60 minutes of weekdays; use a 20-min early-afternoon nap if needed."
    ],
    "koL": [
      "목표 취침 30분 전에 화면·조명 낮추기 알림을 설정하세요.",
      "깊은 수면을 지키기 위해 카페인은 오후 2시 이전으로 제한해 보세요.",
      "주말 기상도 평일 대비 1시간 이내로 유지하고 피곤하면 이른 오후 20분 낮잠을 활용하세요."
    ],
    "zhT": "轻度作息漂移 — 巩固晨光与睡前 30 分钟暗光缓冲区",
    "jaT": "軽度の睡眠リズムずれ — 朝の光と就寝30分前の減光を習慣に",
    "deT": "Leichter Schlaf-Drift — Morgenlicht & 30 Min. Abdimmen festigen",
    "frT": "Légère dérive — Renforcer la lumière du matin et la baisse des écrans",
    "zhD": "你的作息基础很接近稳定；睡前 30 分钟调暗室内灯光，并将周末起床差控制在 60 分钟内即可明显提神。",
    "jaD": "土台はかなり安定しています。寝る30分前に照明を落とし、週末の起床差を60分以内に抑えると日中の冴えが戻ります。",
    "deD": "Ihre Schlafbasis ist fast stabil; gedimmtes Licht 30 Min. vor dem Schlaf und max. 60 Min. Wochenend-Shift schärfen den Tag.",
    "frD": "Votre base est presque stable : tamiser 30 min avant de dormir et limiter l’écart du week-end à 60 min suffit.",
    "zhS": "“提前 30 分钟调暗灯光，是在明确告诉大脑：今天的工作已经正式结束。”",
    "jaS": "「30分早く照明を落とすことは、脳に『今日の仕事は正式に終わった』と伝える優しい合図になる。」",
    "deS": "„Licht 30 Minuten früher zu dimmen sagt meinem Gehirn klar: Der Arbeitstag ist beendet.“",
    "frS": "« Tamiser les lumières 30 minutes plus tôt signale clairement à mon cerveau que la journée est terminée. »",
    "zhL": [
      "在目标睡前 30 分钟设一个温和的“调暗屏幕与灯光”闹钟。",
      "下午 2 点前饮用含咖啡因饮品，保护深睡眠比例。",
      "周末起床与工作日相差不超过 60 分钟，需要时午后小睡 20 分钟即可。"
    ],
    "jaL": [
      "目標就寝の30分前に「画面と照明を落とす」穏やかなアラームを設定する。",
      "深い徐波睡眠を守るためカフェインは14時までにする。",
      "休日の起床差を平日の60分以内に保ち、眠気は午後の20分仮眠で補う。"
    ],
    "deL": [
      "30 Min. vor dem Ziel-Schlaf einen ruhigen „Licht & Display dimmen“-Wecker stellen.",
      "Koffein vor 14 Uhr beenden, um den Tiefschlaf zu schützen.",
      "Wochenend-Aufstehzeit maximal 60 Min. verschieben; bei Bedarf 20 Min. Powernap."
    ],
    "frL": [
      "Programmez un rappel doux « tamiser lumières et écrans » 30 min avant le coucher.",
      "Évitez la caféine après 14 h pour protéger votre sommeil profond.",
      "Gardez l’heure de lever du week-end à 60 min max de la semaine (sieste de 20 min si besoin)."
    ],
    "esT": "Desajuste leve — Ajusta luz matinal y atenuación 30 min antes",
    "esD": "Tu base es buena; bajar luces del techo 30 min antes y mantener el despertar dentro de 60 min afina tu energía diurna.",
    "esS": "«Bajar luces 30 minutos antes avisa a mi cerebro de que la jornada terminó.»",
    "esL": [
      "Pon una alarma suave «bajar luces y pantallas» 30 min antes de dormir.",
      "Corta la cafeína antes de las 14:00 para cuidar sueño profundo.",
      "Mantén la hora de despertar del finde a menos de 60 min respecto a entre semana."
    ],
    "ptT": "Desajuste leve — Ajuste luz matinal e penumbra 30 min antes",
    "ptD": "Sua base está boa; reduzir luzes fortes 30 min antes e manter horário de despertar em 60 min melhora muito o alerta diurno.",
    "ptS": "“Abaixar as luzes 30 minutos antes avisa ao cérebro que o expediente acabou.”",
    "ptL": [
      "Coloque um alarme leve de “baixar telas e luzes” 30 min antes da hora alvo.",
      "Evite cafeína após 14h para proteger sono profundo.",
      "Mantenha o despertar do fim de semana dentro de 60 min da rotina útil."
    ]
  },
  "high": {
    "enT": "Aligned Sleep Rhythm — Protect Your Consistent Circadian Anchor",
    "koT": "건강한 생체리듬 유지 중 — 일정한 기상·취침 앵커를 계속 지키세요",
    "enD": "Your sleep timing and recovery habits are working in sync. Keep honoring steady wake times and low-stimulation wind-downs.",
    "koD": "수면 리듬과 회복 습관이 조화롭게 유지되고 있습니다. 일정한 기상 시각과 저자극 취침 루틴을 꾸준히 이어가세요.",
    "enS": "\"Consistent sleep is my quiet superpower for calm mood and sharp thinking.\"",
    "koS": "\"규칙적인 수면은 흔들리지 않는 기분과 맑은 사고력을 지키는 가장 확실한 기반이다.\"",
    "enL": [
      "Keep morning daylight and consistent wake time as your primary anchors.",
      "Protect your bedroom as a cool, dark, low-stress space.",
      "Use calm ambient sound whenever travel or noise disrupts your routine."
    ],
    "koL": [
      "아침 자연광과 일정한 기상 시각을 핵심 앵커로 유지하세요.",
      "침실을 시원하고 어두우며 자극이 적은 휴식 공간으로 지키세요.",
      "여행이나 소음이 있는 날엔 백색소음으로 익숙한 수면 신호를 만들어 주세요."
    ],
    "zhT": "节律高度同步 — 守护稳定的昼夜节律锚点",
    "jaT": "整った睡眠リズム — 安定した体内時計のアンカーをそのまま維持",
    "deT": "Stimmiger Schlafrhythmus — Konstanten zirkadianen Anker schützen",
    "frT": "Rythme aligné — Préserver votre ancre circadienne régulière",
    "zhD": "你的入睡节律与恢复习惯配合良好，请继续保持固定起床时间与低刺激睡前过渡。",
    "jaD": "睡眠タイミングと回復習慣がよく噛み合っています。一定の起床時刻と穏やかな夜の習慣を保ちましょう。",
    "deD": "Ihr Schlafrhythmus und Ihre Erholung greifen sauber ineinander. Schützen Sie feste Aufstehzeiten und ruhige Abende.",
    "frD": "Votre rythme et votre récupération fonctionnent de concert. Continuez à protéger votre heure de lever et vos soirées calmes.",
    "zhS": "“规律睡眠是我保持情绪平稳与思维敏锐的隐形超能力。”",
    "jaS": "「規則正しい睡眠は、穏やかな気分とクリアな思考を保つ私の静かな強みだ。」",
    "deS": "„Konstanter Schlaf ist meine stille Superkraft für ruhige Stimmung und klaren Geist.“",
    "frS": "« Un sommeil régulier est ma ressource discrète pour une humeur calme et un esprit clair. »",
    "zhL": [
      "继续把早晨自然光与固定起床时间作为核心锚点。",
      "保持卧室凉爽、偏暗、低压力的休息氛围。",
      "出差或环境嘈杂时善用白噪音保持入睡条件反射。"
    ],
    "jaL": [
      "朝の自然光と一定の起床時刻を生活の一番の軸として維持する。",
      "寝室を涼しく暗く落ち着いた空間に保つ。",
      "旅行や騒音でリズムが乱れそうな時は穏やかな環境音を活用する。"
    ],
    "deL": [
      "Morgenlicht und konstante Aufstehzeit als Hauptanker behalten.",
      "Schlafzimmer kühl, dunkel und reizarm halten.",
      "Auf Reisen ruhigen Ambient-Sound als verlässliches Einschlafsignal nutzen."
    ],
    "frL": [
      "Conservez lumière matinale et heure de lever fixe comme repères centraux.",
      "Gardez la chambre fraîche, sombre et sans tension.",
      "Utilisez un fond sonore calme lors des déplacements ou nuits bruyantes."
    ],
    "esT": "Ritmo de sueño alineado — Protege tu ancla circadiana estable",
    "esD": "Tus horarios y hábitos de descanso trabajan en sintonía. Sigue cuidando despertar estable y cierre tranquilo.",
    "esS": "«Dormir con regularidad es mi superpoder silencioso para calma emocional y mente ágil.»",
    "esL": [
      "Mantén luz solar matinal y hora constante al despertar como anclas base.",
      "Cuida el dormitorio fresco, oscuro y libre de trabajo.",
      "Apóyate en sonido ambiente suave si ruidos o viajes alteran tu noche."
    ],
    "ptT": "Ritmo de sono alinhado — Proteja sua âncora circadiana estável",
    "ptD": "Seus horários e hábitos noturnos estão em sintonia. Siga valorizando horário regular ao acordar e desaceleração leve.",
    "ptS": "“Sono regular é meu superpoder silencioso para mente clara e humor estável.”",
    "ptL": [
      "Mantenha luz natural pela manhã e hora estável ao acordar como âncoras.",
      "Proteja o quarto fresco, escuro e sem trabalho.",
      "Use som ambiente suave se viagens ou barulho atrapalharem a noite."
    ]
  }
};
  var STORAGE_KEY = "dopabrain_sleep_debt_v1";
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
      window.gtag('event', "sleep_debt_plan_complete", {
        tool_slug: "sleep-debt-recovery-planner",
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
      var shareUrl = "https://dopabrain.com/portal/tools/sleep-debt-recovery-planner.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
      }
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute();
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "sleep-debt-recovery-planner",
        filename: 'dopabrain-sleep-debt-recovery-planner-card.png',
        badge: "CIRCADIAN RECOVERY • 7-DAY SLEEP RESET",
        headline: pickTier(res.tier, 'T'),
        subtitle: t('meterLabel') + ': ' + res.pct + '%',
        metrics: [
          { label: 'Index', value: res.pct + '%' },
          { label: 'Mode', value: res.band.toUpperCase() }
        ],
        quote: pickTier(res.tier, 'S'),
        accent: "#6366f1",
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
