/* Social Comparison & Status-Envy Perspective Reset
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "Social Comparison & Status-Envy Perspective Reset | DopaBrain",
    "metaDesc": "Closing Instagram or LinkedIn feeling strangely behind on your own life? Audit 5 upward-comparison traps locally and convert envy into one concrete, self-chosen next step.",
    "kicker": "EMOTIONAL CLARITY • SOCIAL COMPARISON & STATUS-ENVY RESET",
    "heroTitle": "Social Comparison & Status-Envy Perspective Reset",
    "heroLead": "Closing Instagram or LinkedIn feeling strangely behind on your own life? Audit 5 upward-comparison traps locally and convert envy into one concrete, self-chosen next step.",
    "chip1": "5 Comparison Traps",
    "chip2": "Envy-to-Clarity",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • CHECK YOUR COMPARISON TRIGGERS (1 = GROUNDED, 5 = DRAINED)",
    "step1Title": "Which curated highlight reels steal your peace fastest?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: One real win or quiet blessing in my own life right now (100% local):",
    "ctaBtn": "Reset My Comparison Lens",
    "resultBadge": "STEP 2 • YOUR COMPARISON DETOX & OWN-LANE ANCHOR",
    "noteTitle": "My Real-Life Grounding Anchor",
    "meterLabel": "Internal Self-Anchor",
    "scriptTitle": "Highlight-Reel Reality Reminder",
    "stepsTitle": "3 Fast Ways to Step Out of Upward-Comparison Spirals",
    "stickyTitle": "Notice comparison tension sitting in your chest or shoulders?",
    "stickySub": "Check your overall stress load in 2 minutes",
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
    "discText": "This interactive workspace is an educational self-reflection tool, not clinical diagnosis or medical treatment.",
    "privacy": "Privacy Policy",
    "terms": "Terms",
    "copied": "Plan script copied!",
    "shared": "Tool link copied!",
    "savedCard": "1080×1920 PNG Summary Card saved!",
    "cardIdxLabel": "Index",
    "cardModeLabel": "Mode"
  },
  "ko": {
    "title": "SNS 비교·상대적 박탈감 시선 리셋 & 나만의 기준 회복기 | DopaBrain",
    "metaDesc": "인스타나 링크드인을 닫고 나면 괜히 나만 뒤처진 기분이 드나요? 5가지 상향 비교 함정을 점검하고 씁쓸한 박탈감을 나만의 차분한 기준과 다음 행동으로 전환하세요.",
    "kicker": "감정 명료도 · SNS 비교·박탈감 시선 리셋 랩",
    "heroTitle": "SNS 비교·상대적 박탈감 시선 리셋 & 나만의 기준 회복기",
    "heroLead": "인스타나 링크드인을 닫고 나면 괜히 나만 뒤처진 기분이 드나요? 5가지 상향 비교 함정을 점검하고 씁쓸한 박탈감을 나만의 차분한 기준과 다음 행동으로 전환하세요.",
    "chip1": "5가지 비교 함정",
    "chip2": "기준 회복 리셋",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 비교와 박탈감이 올라오는 순간 점검 (1 = 담담, 5 = 크게 위축)",
    "step1Title": "남의 하이라이트를 볼 때 내 평온을 가장 빠르게 뺏어가는 영역은?",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
    "inputLabel": "선택: 지금 내 삶에 분명히 존재하는 감사하거나 잘 해낸 점 1가지 (100% 로컬):",
    "ctaBtn": "내 비교 시선 리셋 & 기준 회복 보기",
    "resultBadge": "2단계 • 비교 디톡스 & 나만의 레인 복귀 프로토콜",
    "noteTitle": "내 현실의 단단한 중심 1가지",
    "meterLabel": "내면 기준 안정도",
    "scriptTitle": "하이라이트 왜곡 해제 1줄",
    "stepsTitle": "상향 비교 소용돌이에서 빠져나오는 3단계",
    "stickyTitle": "비교 스트레스가 가슴 답답함이나 긴장으로 쌓여 있나요?",
    "stickySub": "무료 2분 스트레스 체크로 긴장도 확인",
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
    "discText": "본 인터랙티브 도구는 교육용 자기성찰 도구이며 임상 진단이나 의학적 치료가 아닙니다.",
    "privacy": "개인정보처리방침",
    "terms": "이용약관",
    "copied": "맞춤 문장을 복사했습니다!",
    "shared": "도구 링크를 복사했습니다!",
    "savedCard": "1080×1920 요약 카드를 저장했습니다!",
    "cardIdxLabel": "지수",
    "cardModeLabel": "단계"
  },
  "zh": {
    "title": "朋友圈与社交动态向上比较嫉妒重置器 | DopaBrain",
    "heroTitle": "朋友圈与社交动态向上比较嫉妒重置器",
    "heroLead": "看别人升职、买房、环游世界，关掉手机莫名觉得自己生活灰头土脸？本地识别5大滤镜错觉，一键把被动羡慕扭回专注自己赛道的稳健笃定。",
    "back": "← 心理健康实验室",
    "chip3": "100% 本地隐私",
    "skip": "跳至工具正文",
    "langLabel": "语言：",
    "resetBtn": "重置",
    "storyBtn": "保存 1080×1920 总结卡片 (PNG)",
    "copyBtn": "复制脚本",
    "shareBtn": "分享工具",
    "faqTitle": "常见问题解答",
    "refTitle": "心理学框架与参考文献",
    "discTitle": "编辑与自我反思声明：",
    "discText": "本交互工作区为教育性自我反思工具，不构成临床诊断或医疗治疗。",
    "privacy": "隐私政策",
    "terms": "使用条款",
    "copied": "已复制定制方案脚本！",
    "shared": "已复制工具链接！",
    "savedCard": "已保存 1080×1920 PNG 卡片！",
    "cardIdxLabel": "指数",
    "cardModeLabel": "模式",
    "metaDesc": "每次刷完朋友圈、小红书或领英，关掉屏幕却莫名觉得自己落后别人一大截？本地拆解5大向上社会比较陷阱，把刺痛的嫉妒转成1个属于你自己的清醒小行动。",
    "kicker": "情绪清明 • 社交比较与地位嫉妒视角重置",
    "chip1": "5大比较陷阱",
    "chip2": "嫉妒化清明",
    "step1Badge": "第 1 步 • 评估引发心塞比较的信息流场景（1 = 平静，5 = 落差耗竭）",
    "step1Title": "哪种精修高光动态最容易瞬间偷走你此刻的内心平静？",
    "step1Sub": "全部感想和个人现实立足点100%存本地，绝不外泄。",
    "inputLabel": "选填：我当下自己生活里实打实拥有的1份稳健收获或小确幸（100%本地）：",
    "ctaBtn": "校准我的社交比较滤镜",
    "resultBadge": "第 2 步 • 你的比较戒毒与回归自身赛道锚点方案",
    "noteTitle": "我真实生活的稳固锚点",
    "meterLabel": "内在自我锚定稳度",
    "scriptTitle": "看穿“精修高光集锦”幻觉的清醒提醒句",
    "stepsTitle": "瞬间跳出向上比较负面内耗旋涡的3个快招",
    "stickyTitle": "感觉比较带来的紧绷感已经顶到胸口或肩膀发僵了吗？",
    "stickySub": "用2分钟测一测当前总体身心压力水平",
    "stickyBtn": "压力检查 →"
  },
  "ja": {
    "title": "SNS比較・相対的劣等感視点リセット＆マイ軸回復ツール | DopaBrain",
    "heroTitle": "SNS比較・劣等感視点リセット＆自分の軸回復",
    "heroLead": "他人の完璧な切り取りを見るたびに心がすり減っていませんか？5つの比較ワナをローカルで点検し、アルゴリズムの土俵から降りて自分のレーンに戻る処方箋を作成。",
    "back": "← メンタルウェルネス・ラボ",
    "chip3": "100% ローカル非公開",
    "skip": "ツール本文へ",
    "langLabel": "言語:",
    "resetBtn": "リセット",
    "storyBtn": "1080×1920 要約カード保存 (PNG)",
    "copyBtn": "文面をコピー",
    "shareBtn": "ツールを共有",
    "faqTitle": "よくある質問",
    "refTitle": "心理学フレームワーク・参考文献",
    "discTitle": "編集および自己省察に関する注記:",
    "discText": "本ツールは教育目的の自己省察ワークスペースであり、臨床診断や医療行為ではありません。",
    "privacy": "プライバシーポリシー",
    "terms": "利用規約",
    "copied": "カスタム文面をコピーしました！",
    "shared": "ツールリンクをコピーしました！",
    "savedCard": "1080×1920 PNG カードを保存しました！",
    "cardIdxLabel": "指数",
    "cardModeLabel": "モード",
    "metaDesc": "SNSやLinkedInを閉じたあと理由もなく自分だけ遅れている気分になりませんか？5つの上方比較トラップをローカル点検し、モヤモヤを自分主導の小さな一歩へ変換します。",
    "kicker": "感情の明晰さ • SNS比較＆ステータス嫉妬リセット",
    "chip1": "5つの比較罠",
    "chip2": "軸回復リセット",
    "step1Badge": "STEP 1 • 比較モヤモヤが起きるトリガーを評価（1 = 穏やか、5 = 消耗）",
    "step1Title": "どの「切り取られたハイライト投稿」が最も早く心の平穏を奪いますか？",
    "step1Sub": "回答や自分の現実の良さメモはブラウザ内のみに保存され外部送信されません。",
    "inputLabel": "任意：今この瞬間、私の現実生活の中に確かに存在する良いこと1つ（100% ローカル）：",
    "ctaBtn": "比較レンズをリセットする",
    "resultBadge": "STEP 2 • 比較デトックス＆自分のレーン復帰プロトコル",
    "noteTitle": "現実生活にある私の確かな軸",
    "meterLabel": "内的自己軸の安定度",
    "scriptTitle": "ハイライト演出の錯覚をほどく1行リマインダー",
    "stepsTitle": "上方比較スパイラルから抜け出す3つの素早い方法",
    "stickyTitle": "比較ストレスが胸のつかえや肩の張りとして溜まっている感覚はありますか？",
    "stickySub": "無料の2分ストレスチェックで負担度を確認",
    "stickyBtn": "ストレス診断 →"
  },
  "es": {
    "title": "Reinicio de Comparación Social y Envidia en Redes | DopaBrain",
    "metaDesc": "¿Cierras Instagram o LinkedIn sintiendo que vas atrasado en tu propia vida? Audita 5 trampas de comparación ascendente en local y convierte la envidia en un paso propio.",
    "kicker": "CLARIDAD EMOCIONAL • REINICIO DE COMPARACIÓN SOCIAL",
    "heroTitle": "Reinicio de Comparación Social y Envidia en Redes",
    "heroLead": "¿Sales de redes profesionales o sociales sintiendo que todos avanzan menos tú? Audita 5 disparadores en tu navegador y vuelve con claridad a tu propio carril.",
    "chip1": "5 Trampas de Comparación",
    "chip2": "Envidia a Claridad",
    "chip3": "100% Privado (Local)",
    "step1Badge": "PASO 1 • REVISA TUS DISPARADORES DE COMPARACIÓN (1 = SERENO, 5 = DRENADO)",
    "step1Title": "¿Qué escaparates digitales editados te roban la paz más rápido?",
    "step1Sub": "Todas tus respuestas permanecen 100% privadas en tu navegador local; ningún dato personal sale del dispositivo.",
    "inputLabel": "Opcional: Un logro real o bien sencillo en mi vida actual (100% local):",
    "ctaBtn": "Reiniciar Mi Lente de Comparación",
    "resultBadge": "PASO 2 • TU ANCLA DE PROPIO CARRIL Y DETOX DE COMPARACIÓN",
    "noteTitle": "Mi Ancla Real en Tierra Firme",
    "meterLabel": "Anclaje Interno Propio",
    "scriptTitle": "Recordatorio Sobre los Escaparates Editados",
    "stepsTitle": "3 Formas Rápidas de Salir de Espirales de Comparación",
    "stickyTitle": "¿Notas esa tensión de comparación en el pecho o los hombros?",
    "stickySub": "Revisa tu carga global de estrés en 2 min",
    "stickyBtn": "Test de Estrés →",
    "skip": "Ir a la herramienta",
    "back": "← Laboratorio de Bienestar Mental",
    "langLabel": "Idioma:",
    "resetBtn": "Reiniciar",
    "storyBtn": "Guardar Tarjeta Resumen 1080×1920 (PNG)",
    "copyBtn": "Copiar Guion",
    "shareBtn": "Compartir Herramienta",
    "faqTitle": "Preguntas Frecuentes",
    "refTitle": "Marcos Psicológicos y Referencias",
    "discTitle": "Aviso Editorial de Autorreflexión:",
    "discText": "Este espacio interactivo es una herramienta educativa de autorreflexión y no sustituye diagnóstico clínico ni tratamiento médico.",
    "privacy": "Política de Privacidad",
    "terms": "Términos",
    "copied": "¡Guion del plan copiado!",
    "shared": "¡Enlace de la herramienta copiado!",
    "savedCard": "¡Tarjeta PNG 1080×1920 guardada!",
    "cardIdxLabel": "Índice",
    "cardModeLabel": "Modo"
  },
  "pt": {
    "title": "Reset de Comparação Social e Inveja nas Redes | DopaBrain",
    "metaDesc": "Fechando Instagram ou LinkedIn com a sensação de estar atrasado na vida? Audite 5 armadilhas de comparação no navegador e transforme o incômodo em um passo seu.",
    "kicker": "CLAREZA EMOCIONAL • RESET DE COMPARAÇÃO SOCIAL",
    "heroTitle": "Reset de Comparação Social e Inveja nas Redes",
    "heroLead": "Sai dos feeds sentindo que todo mundo avança menos você? Avalie 5 gatilhos de comparação no navegador e retorne com calma para a sua própria trilha.",
    "chip1": "5 Armadilhas de Feed",
    "chip2": "Inveja em Clareza",
    "chip3": "100% Privado (Local)",
    "step1Badge": "PASSO 1 • VERIFIQUE GATILHOS DE COMPARAÇÃO (1 = FIRME, 5 = DRENADO)",
    "step1Title": "Quais vitrines editadas roubam sua paz mais depressa?",
    "step1Sub": "Todas as suas respostas ficam 100% privadas no navegador local; nenhum dado pessoal sai do dispositivo.",
    "inputLabel": "Opcional: Uma conquista real ou bênção discreta na minha vida hoje (100% local):",
    "ctaBtn": "Reiniciar Minha Lente de Comparação",
    "resultBadge": "PASSO 2 • SUA ÂNCORA DE TRILHA PRÓPRIA E DETOX",
    "noteTitle": "Minha Âncora Real Fora das Telas",
    "meterLabel": "Ancoragem Interna Própria",
    "scriptTitle": "Lembrete Sobre Bastidores vs. Palco Editado",
    "stepsTitle": "3 Jeitos Rápidos de Sair da Espiral de Comparação",
    "stickyTitle": "Sentindo o aperto da comparação no peito ou nos ombros?",
    "stickySub": "Cheque sua carga geral de estresse em 2 min",
    "stickyBtn": "Teste de Estresse →",
    "skip": "Ir para a ferramenta",
    "back": "← Laboratório de Bem-Estar Mental",
    "langLabel": "Idioma:",
    "resetBtn": "Reiniciar",
    "storyBtn": "Salvar Cartão Resumo 1080×1920 (PNG)",
    "copyBtn": "Copiar Roteiro",
    "shareBtn": "Compartilhar Ferramenta",
    "faqTitle": "Perguntas Frequentes",
    "refTitle": "Modelos Psicológicos e Referências",
    "discTitle": "Nota Editorial de Autorreflexão:",
    "discText": "Este espaço interativo é uma ferramenta educativa de autorreflexão e não substitui diagnóstico clínico ou tratamento médico.",
    "privacy": "Política de Privacidade",
    "terms": "Termos",
    "copied": "Roteiro do plano copiado!",
    "shared": "Link da ferramenta copiado!",
    "savedCard": "Cartão PNG 1080×1920 salvo!",
    "cardIdxLabel": "Índice",
    "cardModeLabel": "Modo"
  },
  "de": {
    "title": "Social-Media-Vergleich & Status-Neid Perspektiven-Reset | DopaBrain",
    "heroTitle": "Social-Vergleichs- & Status-Neid Perspektiven-Reset",
    "heroLead": "Warum fühlt man sich nach 50 fremden Highlights oft klein? Analysiere 5 typische Vergleichsfallen lokal und verankere dich zurück in deiner eigenen Lebensspur.",
    "back": "← Mental-Wellness-Labor",
    "chip3": "100 % Privat (Lokal)",
    "skip": "Zum Tool springen",
    "langLabel": "Sprache:",
    "resetBtn": "Zurücksetzen",
    "storyBtn": "1080×1920 Infokarte speichern (PNG)",
    "copyBtn": "Text kopieren",
    "shareBtn": "Tool teilen",
    "faqTitle": "Häufig gestellte Fragen",
    "refTitle": "Psychologische Modelle & Referenzen",
    "discTitle": "Hinweis zur Selbstreflexion:",
    "discText": "Dieser interaktive Bereich dient der edukativen Selbstreflexion und ersetzt keine klinische Diagnose oder Behandlung.",
    "privacy": "Datenschutz",
    "terms": "Nutzungsbedingungen",
    "copied": "Plan-Text kopiert!",
    "shared": "Tool-Link kopiert!",
    "savedCard": "1080×1920 PNG-Karte gespeichert!",
    "cardIdxLabel": "Index",
    "cardModeLabel": "Modus",
    "metaDesc": "Nach Instagram oder LinkedIn das diffuse Gefühl, im eigenen Leben hinterherzuhängen? Prüfe 5 Aufwärtsvergleichs-Fallen lokal & mach aus Neid deinen nächsten Schritt.",
    "kicker": "EMOTIONALE KLARHEIT • VERGLEICHS- & NEID-RESET",
    "chip1": "5 Vergleichs-Fallen",
    "chip2": "Neid-zu-Klarheit",
    "step1Badge": "SCHRITT 1 • VERGLEICHSTRIGGER PRÜFEN (1 = GEERDET, 5 = AUSGELAUFT)",
    "step1Title": "Welche polierten Highlight-Reels rauben dir am schnellsten den inneren Frieden?",
    "step1Sub": "Alle Eingaben bleiben zu 100 % privat und lokal in deinem Browser.",
    "inputLabel": "Optional: Ein echter eigener Gewinn oder stiller Lichtblick in meinem Leben gerade (100 % lokal):",
    "ctaBtn": "Meine Vergleichslinse resetten",
    "resultBadge": "SCHRITT 2 • DEIN VERGLEICHS-DETOX & EIGENSPUR-ANKER",
    "noteTitle": "Mein echter Lebens-Anker",
    "meterLabel": "Innere Selbst-Verankerung",
    "scriptTitle": "Realitäts-Erinnerung bei Highlight-Reels",
    "stepsTitle": "3 schnelle Wege aus der Aufwärtsvergleichs-Spirale",
    "stickyTitle": "Spürst du Vergleichs-Anspannung bereits in Brust oder Schultern sitzen?",
    "stickySub": "Gesamt-Stresslast in 2 Min. kostenlos prüfen",
    "stickyBtn": "Stress-Check →"
  },
  "fr": {
    "title": "Comparaison Sociale & Jalousie sur les Réseaux : Reset | DopaBrain",
    "heroTitle": "Reset Comparaison Sociale & Envie de Statut",
    "heroLead": "Comparer vos coulisses brutes aux meilleurs extraits de 500 personnes fausse le moral. Identifiez 5 réflexes en local pour transformer l’envie diffuse en boussole personnelle.",
    "back": "← Labo Bien-Être Mental",
    "chip3": "100 % Privé (Local)",
    "skip": "Aller à l’outil",
    "langLabel": "Langue :",
    "resetBtn": "Réinitialiser",
    "storyBtn": "Enregistrer carte Résumé 1080×1920 (PNG)",
    "copyBtn": "Copier le script",
    "shareBtn": "Partager l’outil",
    "faqTitle": "Questions fréquentes",
    "refTitle": "Cadres psychologiques & références",
    "discTitle": "Avertissement éditorial d’autoréflexion :",
    "discText": "Cet espace interactif est un outil pédagogique d’autoréflexion, non un diagnostic clinique ni un traitement médical.",
    "privacy": "Confidentialité",
    "terms": "Conditions",
    "copied": "Script copié !",
    "shared": "Lien de l’outil copié !",
    "savedCard": "Carte PNG 1080×1920 enregistrée !",
    "cardIdxLabel": "Indice",
    "cardModeLabel": "Mode",
    "metaDesc": "Refermer Instagram ou LinkedIn avec l’étrange sensation d’être en retard sur votre vie ? Auditez 5 pièges de comparaison en local et reprenez votre propre voie.",
    "kicker": "CLARTÉ ÉMOTIONNELLE • RESET COMPARAISON SOCIALE",
    "chip1": "5 pièges de comparaison",
    "chip2": "Clarté personnelle",
    "step1Badge": "ÉTAPE 1 • REPÉRER VOS DÉCLENCHEURS (1 = ANCRÉ, 5 = VIDÉ)",
    "step1Title": "Quelles vitrines lissées entament le plus vite votre sérénité ?",
    "step1Sub": "Vos réflexions restent 100 % privées et locales dans votre navigateur.",
    "inputLabel": "Optionnel : Une vraie avancée ou joie discrète dans ma vie actuelle (100 % local) :",
    "ctaBtn": "Réinitialiser mon regard comparatif",
    "resultBadge": "ÉTAPE 2 • VOTRE DÉTOX COMPARATIVE & ANCRAGE PERSO",
    "noteTitle": "Mon ancrage réel du moment",
    "meterLabel": "Solidité de votre repère interne",
    "scriptTitle": "Rappel de réalité face aux vitrines choisies",
    "stepsTitle": "3 gestes rapides pour sortir des spirales de comparaison",
    "stickyTitle": "Sentez-vous cette tension comparative crispée dans la poitrine ou les épaules ?",
    "stickySub": "Évaluer votre stress global en 2 minutes",
    "stickyBtn": "Test Stress →"
  },
  "ru": {
    "title": "Сброс социального сравнения и зависти в соцсетях | DopaBrain",
    "heroTitle": "Сброс социального сравнения и зависти в соцсетях",
    "heroLead": "Выйдите из ловушки чужих «витрин» и вернитесь к своим ориентирам.",
    "back": "← Wellness Lab"
  },
  "hi": {
    "title": "सोशल मीडिया तुलना और ईर्ष्या रीसेट लैब | DopaBrain",
    "heroTitle": "सोशल मीडिया तुलना और ईर्ष्या रीसेट लैब",
    "heroLead": "दूसरों की हाईलाइट रील से तुलना छोड़ें और अपने रास्ते पर शांत फोकस पाएं।",
    "back": "← Wellness Lab"
  },
  "id": {
    "title": "Reset Perbandingan Sosial & Iri Media Sosial | DopaBrain",
    "heroTitle": "Reset Perbandingan Sosial & Iri Media Sosial",
    "heroLead": "Lepaskan diri dari jebakan sorotan media sosial dan kembali ke jalur Anda.",
    "back": "← Wellness Lab"
  },
  "tr": {
    "title": "Sosyal Medya Kıyaslama ve Haset Perspektif Sıfırlama | DopaBrain",
    "heroTitle": "Sosyal Medya Kıyaslama ve Haset Perspektif Sıfırlama",
    "heroLead": "Filtreli hayatlarla kıyaslamayı bırakıp kendi hızınıza ve değerlerinize dönün.",
    "back": "← Wellness Lab"
  }
};

  var AXES = [
  {
    "id": "highlight_vs_behind_scenes",
    "en": "Highlight-vs-Messy-Middle — Comparing my raw Tuesday to 50 people’s best annual milestones",
    "ko": "하이라이트 대 일상 비교 — 내 평범한 화요일과 남의 1년 중 최고 순간을 비교함",
    "zh": "高光成片对比我的一地鸡毛——拿自己没剪辑的平凡周二去比50个人的年度最高光时刻",
    "ja": "切り抜き対生日常——自分の何気ない火曜日の裏側を50人の年間ベスト瞬間と比べてしまう",
    "de": "Highlight gegen rohen Alltag: meinen ungeschminkten Dienstag mit 50 Jahres-Tops vergleichen",
    "fr": "Vitrine contre coulisses : comparer mon mardi banal aux meilleurs moments annuels de 50 personnes",
    "es": "Escaparate vs. Martes Crudo — Comparar tu día normal con los mejores hitos de 50 personas",
    "pt": "Vitrine vs. Terça Comum — Comparar sua rotina crua ao melhor momento anual de 50 pessoas"
  },
  {
    "id": "linkedin_career_dread",
    "en": "Career-Ladder Panic — Scrolling promotions and feeling behind on an imaginary timeline",
    "ko": "커리어 조급함 — 승진·이직 소식을 보며 정해지지 않은 시간표에 쫓김",
    "zh": "职场晋升时间线恐慌——刷到满屏升职加薪喜报，立刻焦虑自己在无形表上落后了",
    "ja": "キャリア競争焦燥——昇進や転職報告を見て決まってもいない競争表に焦る",
    "de": "Karriere-Panik: Beförderungen scrollen & meinen, einem imaginären Zeitplan hinterherzulaufen",
    "fr": "Panique de carrière : voir des promotions et se croire en retard sur un calendrier imaginaire",
    "es": "Pánico de Escalera Profesional — Ver ascensos en el feed y sentirte tarde en un reloj imaginario",
    "pt": "Pânico de Carreira — Rolar promoções alheias e sentir atraso em um relógio imaginário"
  },
  {
    "id": "lifestyle_spending_pull",
    "en": "Curated Lifestyle Drift — Wanting purchases I didn’t even care about 10 minutes earlier",
    "ko": "취향 전염 — 10분 전엔 관심도 없던 소비·여행이 갑자기 부족하게 느껴짐",
    "zh": "精修生活方式传染病——刷出10分钟前根本没想买的东西，突然觉得自己寒酸短缺",
    "ja": "ライフスタイル消費伝染——10分前まで欲しくもなかったモノや旅を突然欠乏感として感じる",
    "de": "Kuratierter Konsum-Sog: Dinge begehren, die mir vor 10 Minuten noch völlig egal waren",
    "fr": "Contagion de style de vie : désirer soudain des achats indifférents 10 minutes plus tôt",
    "es": "Deseo Inducido por Estilo de Vida — Querer compras que ni te importaban 10 minutos antes",
    "pt": "Desejo Induzido — Querer compras com as quais você nem se importava há 10 minutos"
  },
  {
    "id": "muted_accounts_missing",
    "en": "Unfiltered Feed — Still following accounts that consistently trigger inadequacy",
    "ko": "피드 미정리 — 볼 때마다 기분이 가라앉는 계정을 그대로 팔로우 중임",
    "zh": "信息流没净化过滤——明明每次点开某个账号都心里发堵却还一直保留关注",
    "ja": "フィード未整理——見るたびに落ち込むアカウントのミュートをせずフォローし続けている",
    "de": "Ungefilterter Feed: weiterhin Accounts abonnieren, die verlässlich Mangelgefühl auslösen",
    "fr": "Fil non trié : continuer à suivre des comptes qui vous laissent chaque fois diminué",
    "es": "Feed Sin Filtrar — Seguir cuentas que te dejan sistemáticamente sintiendo insuficiencia",
    "pt": "Feed Sem Filtro — Seguir perfis que deixam você sistematicamente menor após ver"
  },
  {
    "id": "forgetting_hidden_tradeoffs",
    "en": "Invisible Trade-Offs — Envying one visible slice without seeing the unseen costs behind it",
    "ko": "보이지 않는 대가 망각 — 겉의 결과만 부러워하고 그 뒤의 대가·고민은 보지 못함",
    "zh": "选择性忽略隐形代价——只羡慕光鲜那一格切面，彻底看不见背后沉重代价与牺牲",
    "ja": "見えない代償の忘却——華やかな一側面だけ羨み、その裏にある苦労やトレードオフを見落とす",
    "de": "Unsichtbare Preise vergessen: nur das sichtbare Ergebnis beneiden ohne die Kosten dahinter",
    "fr": "Oublier le coût caché : envier une vitrine visible sans voir les sacrifices derrière",
    "es": "Costos Invisibles — Envidiar una foto brillante sin ver el precio oculto detrás",
    "pt": "Custos Invisíveis — Invejar uma fatia bonita sem enxergar o preço pago nos bastidores"
  }
];

  var TIERS = {
  "low": {
    "en": {
      "T": "High Comparison Drain — Mute 5 Trigger Accounts & Extract 1 Honest Desire",
      "D": "Social comparison theory (Festinger; Verduyn et al.) shows passive feed browsing spikes inadequacy because algorithms compress 500 people’s peak wins into one 60-second scroll. Muting triggers and turning benign envy into curiosity restores agency fast.",
      "S": "\"I am comparing my uncut behind-the-scenes to an edited highlight reel. Mute the noise, focus on my own next step.\"",
      "L": [
        "Silently mute (not even dramatic unfollow) 5 accounts that leave you feeling smaller after viewing.",
        "Ask: \"What specific value does this envy point to—freedom, creativity, rest?\" and take 1 tiny action toward it.",
        "Switch from passive scrolling to active creating or messaging 1 real friend today."
      ]
    },
    "ko": {
      "T": "비교 소진 높음 — 마음을 깎는 계정 5개를 뮤트하고, 부러움 속 내 진짜 욕구 1개만 꺼내세요",
      "D": "사회비교 이론 연구에 따르면 수동적 피드 탐색은 수백 명의 최고 순간을 1분 안에 압축해 보여주기 때문에 뇌가 정상 기준을 왜곡합니다. 자극 계정을 조용히 뮤트하고 내 레인으로 돌아오세요.",
      "S": "\"나는 편집 없는 내 일상과 남의 편집된 하이라이트를 비교하고 있었다. 소음을 끄고 내 다음 한 걸음에 집중한다.\"",
      "L": [
        "볼 때마다 기분이 가라앉는 계정 5개만 오늘 조용히 숨기기(뮤트) 처리하세요.",
        "부러움 뒤에 숨은 내 진짜 가치(여유·창작·안정)를 1단어로 적고 내 일상에 작게 적용하세요.",
        "수동적 피드 구경 대신 직접 무언가 만들거나 진짜 친구 1명에게 안부를 보내세요."
      ]
    },
    "zh": {
      "T": "重度比较内耗——悄悄静音5个触发源账号 + 提取1个诚实向往线索",
      "D": "社会比较心理学(Festinger; Verduyn等)证实：被动刷信息流之所以可靠地打压自信，是因为算法把500个人的高光压进了你60秒的滑屏里。先无痛“静音/不看”并转好奇为行动，主体感立刻回来。",
      "S": "“我是在拿自己未剪辑的日常幕后，去比别人精挑细选剪辑出来的几秒高光大片。静音杂音，专注脚下这一小步。”",
      "L": [
        "默默给5个看完就觉得自己很渺小低落的账号点“静音/不看TA动态”（甚至无需大动干戈取关）",
        "问自己一句诚实的问题：“这份羡慕其实指向我想要什么价值——自由、创造力还是好好休息？”随后朝它走一小步",
        "把被动刷屏立刻切换成主动产出，或给1位真正喜欢的老朋友发条微信语音"
      ]
    },
    "ja": {
      "T": "比較ストレスが高い状態——引き金5アカウントをミュート＆正直な願いを1つ抽出",
      "D": "社会比較研究(Festinger; Verduynら)では、受動的なSNS閲覧は500人の最高瞬間を60秒に圧縮して見せるため確実に劣等感を刺激すると分かっています。静かにミュートして自分の望みへ変換しましょう。",
      "S": "「私は自分の未編集の舞台裏を、他人の編集済みハイライトと比べてしまっている。ノイズを黙らせ、自分の次の一歩を見る。」",
      "L": [
        "見るたびに自己肯定感が下がる5アカウントを静かに「ミュート」する（リムーブ不要）",
        "「この羨ましさが教えてくれる自分の価値観は何か（自由・創作・休息）？」と問い小さな行動を1つする",
        "受動スクロールを止め、自分で何か少し作るか本当に好きな友人1人にメッセージを送る"
      ]
    },
    "de": {
      "T": "Hoher Vergleichs-Drain — 5 Trigger stummschalten & 1 ehrlichen Wunsch ableiten",
      "D": "Soziale Vergleichsforschung (Festinger; Verduyn) zeigt: Passives Scrollen komprimiert 500 fremde Höchstleistungen in 60 Sekunden und senkt die Stimmung messbar.",
      "S": "„Ich vergleiche mein ungeschnittenes Hinter-den-Kulissen mit einem geschnittenen Highlight-Reel. Rauschen stummschalten, eigener Schritt zählt.“",
      "L": [
        "Leise (ohne Drama!) 5 Accounts stummschalten, nach denen du dich kleiner fühlst",
        "Fragen: „Auf welchen Wert zeigt dieser Neid hin — Freiheit, Kreativität, Ruhe?“ und 1 Mini-Schritt gehen",
        "Vom passiven Scrollen auf aktives Tun oder eine echte Nachricht an 1 guten Freund wechseln"
      ]
    },
    "fr": {
      "T": "Forte usure comparative — Mettez 5 comptes en sourdine & isolez 1 désir sincère",
      "D": "La psychologie sociale (Festinger ; Verduyn) montre que scroller passivement comprime les pics de 500 personnes en 60 s et abaisse l’estime. Passer en sourdine et traduire l’envie en cap concret rend le pouvoir d’agir.",
      "S": "« Je compare mes coulisses brutes à une bande-annonce montée. Je coupe le bruit et j’avance sur mon propre pas. »",
      "L": [
        "Passer discrètement en sourdine 5 comptes après lesquels vous vous sentez diminué",
        "Demander : « Quelle vraie valeur cette envie révèle-t-elle (liberté, création, repos) ? » et poser 1 micro-geste",
        "Quitter le défilement passif pour créer quelque chose ou écrire à 1 ami réel"
      ]
    },
    "es": {
      "T": "Desgaste Alto por Comparación — Silencia 5 Cuentas y Extrae 1 Deseo Honesto",
      "D": "La teoría de comparación social (Festinger; Verduyn et al.) demuestra que navegar pasivamente dispara insuficiencia porque el algoritmo comprime 500 triunfos en 60 segundos. Silenciar disparadores y convertir envidia en pista propia devuelve agencia rápido.",
      "S": "\"Estoy comparando mi detrás de cámaras sin cortes con un resumen editado ajeno. Silencio el ruido y doy mi propio paso.\"",
      "L": [
        "Silencia en secreto (sin dramas de dejar de seguir) 5 cuentas que te dejan sintiéndote menor.",
        "Pregúntate: \"¿Qué valor mío señala esta envidia —libertad, oficio, descanso?\" y haz 1 micro-acción real.",
        "Cambia consumo pasivo por crear algo tuyo o escribir hoy a 1 amistad cercana."
      ]
    },
    "pt": {
      "T": "Dreno Alto de Comparação — Silencie 5 Perfis e Extraia 1 Desejo Honesto",
      "D": "Estudos de comparação social (Festinger; Verduyn et al.) mostram que rolar feeds passivamente eleva inadequação porque o algoritmo junta 500 auges em 60 segundos. Silenciar gatilhos devolve controle rápido.",
      "S": "\"Estou comparando meus bastidores sem corte a um compilado editado alheio. Silencio o ruído e sigo meu próximo passo.\"",
      "L": [
        "Silencie em sigilo (sem drama de unfollow) 5 contas que deixam seu humor menor após o uso.",
        "Pergunte: \"Que valor meu esse incômodo aponta — liberdade, criação, descanso?\" e dê 1 micro-passo.",
        "Troque rolagem passiva por criar algo seu ou mandar mensagem a 1 amigo real hoje."
      ]
    }
  },
  "mid": {
    "en": {
      "T": "Moderate Comparison Pull — Curate Your Feed & Protect Post-Work Energy",
      "D": "You notice comparison fairly quickly; keeping feeds closed when tired prevents unnecessary self-doubt.",
      "S": "\"Run my own race at my own season.\"",
      "L": [
        "Avoid opening status-heavy feeds right before sleep or when exhausted.",
        "Follow educators, nature, and craft accounts that leave you inspired rather than lacking.",
        "Compare yourself only to yourself 6 months ago."
      ]
    },
    "ko": {
      "T": "중간 수준 비교 피로 — 피곤한 저녁 시간 피드 차단만으로도 마음이 훨씬 편안해집니다",
      "D": "비교 심리를 비교적 잘 알아차리고 있습니다. 지친 밤 시간만 피드를 닫아 두어도 흔들림이 크게 줄어듭니다.",
      "S": "\"남의 속도가 아니라 지금 내 계절의 속도로 달린다.\"",
      "L": [
        "피곤하거나 잠들기 직전에는 과시성 피드를 열지 마세요.",
        "부족함 대신 배움과 영감을 주는 계정 위주로 피드를 정돈하세요.",
        "유일한 비교 대상을 6개월 전의 나 자신으로 고정하세요."
      ]
    },
    "zh": {
      "T": "轻中度比较摆动——刻意调教内容关注清单，护好下班精力",
      "D": "你很快就能察觉自己在拿别人衡量自己；只须牢记疲惫时不刷炫耀类信息流即可大幅减轻疑虑。",
      "S": "“按我自己的季节节奏，跑好属于我自己的这一条赛道。”",
      "L": [
        "精疲力竭时或临睡前坚决不打开看重头衔地位的动态流",
        "刻意多关注自然风景、手艺科普和真正让你受启发而不是匮乏的创作者",
        "真要比，只和半年前的自己对比微小的进步"
      ]
    },
    "ja": {
      "T": "中程度の比較ゆらぎ——フォロー内容を整え、疲れた夜の閲覧を避ける",
      "D": "比較し始めたサインに気づく力があります。疲れている時間帯にSNSを開かないだけで十分防げます。",
      "S": "「私自身の季節に合わせて、私だけのレーンを走る。」",
      "L": [
        "疲労時や就寝直前はステータス色・成功報告の強いSNSを開かない",
        "不足感ではなく学びや癒やしをくれる自然・技術・知識系アカウントを増やす",
        "比べる相手を半年前の自分だけに絞る"
      ]
    },
    "de": {
      "T": "Leichter Vergleichs-Sog — Feed kuratieren & Feierabend schützen",
      "D": "Du merkst Vergleiche zügig; abends bei Müdigkeit den Feed zu lassen hält Selbstzweifel fern.",
      "S": "„Ich laufe mein eigenes Rennen in meiner eigenen Jahreszeit.“",
      "L": [
        "Status-lastige Feeds nicht direkt vor dem Schlafen oder bei Erschöpfung öffnen",
        "Accounts aus Natur, Handwerk & Lehre abonnieren statt Mangel-Trigger",
        "Dich höchstens mit deinem Ich vor 6 Monaten vergleichen"
      ]
    },
    "fr": {
      "T": "Attraction modérée — Assainissez vos abonnements & protégez vos soirées",
      "D": "Vous repérez vite le mécanisme ; couper ces flux quand vous êtes fatigué bloque le doute.",
      "S": "« Courir ma propre course à mon propre rythme de saison. »",
      "L": [
        "Éviter d’ouvrir les flux statutaires juste avant de dormir ou à plat",
        "Suivre des comptes de nature, savoir-faire ou pédagogie plutôt que de vitrine",
        "Ne vous comparer qu’à vous-même d’il y a 6 mois"
      ]
    },
    "es": {
      "T": "Tirón Moderado — Depura tu Feed y Cuida la Energía Post-Trabajo",
      "D": "Notas la comparación bastante rápido; evitar abrir feeds cuando estás cansado previene dudas innecesarias.",
      "S": "\"Corro mi propia carrera en mi propia temporada.\"",
      "L": [
        "Evita redes de estatus justo antes de dormir o con agotamiento.",
        "Sigue cuentas de oficios, naturaleza o aprendizaje que inspiren sin carencia.",
        "Compárate solo contigo mismo hace 6 meses."
      ]
    },
    "pt": {
      "T": "Puxão Moderado — Cure seu Feed e Proteja a Energia Pós-Trabalho",
      "D": "Você percebe a comparação rápido; evitar feeds cansado previne dúvidas gratuitas.",
      "S": "\"Corro a minha prova na minha própria estação.\"",
      "L": [
        "Evite feeds de status perto da hora de dormir ou exausto.",
        "Siga perfis de ofício, natureza e estudo que inspirem em vez de gerar falta.",
        "Compare-se apenas a quem você era há 6 meses."
      ]
    }
  },
  "high": {
    "en": {
      "T": "Grounded Internal Compass — Calm & Self-Directed",
      "D": "Your sense of worth stays anchored in your own values and relationships rather than curated feeds.",
      "S": "\"Other people’s wins don’t shrink my path.\"",
      "L": [
        "Keep celebrating others genuinely while honoring your own pace.",
        "Maintain clean digital boundaries.",
        "Invest time in real-world joy that needs no posting."
      ]
    },
    "ko": {
      "T": "단단한 내면 기준 — 타인의 속도에 흔들리지 않는 건강한 중심입니다",
      "D": "외부의 편집된 기준보다 내 가치관과 관계에 중심이 잘 잡혀 있습니다.",
      "S": "\"남의 성취가 내 길의 가치를 조금도 줄이지 않는다.\"",
      "L": [
        "남의 기쁨을 진심으로 축하하면서도 내 페이스를 지켜 나가세요.",
        "깔끔한 디지털 경계를 계속 유지하세요.",
        "사진으로 증명하지 않아도 행복한 오프라인 순간들을 아끼세요."
      ]
    },
    "zh": {
      "T": "扎实的内置价值罗盘——从容、自主且不被带偏",
      "D": "你的自我价值稳稳立于真实价值观与身边人际连接，极少被精心剪辑的动态摇撼。",
      "S": "“别人绽放光芒，从来不会缩减我自己的前路空间。”",
      "L": [
        "继续真诚地为他人喝彩，同时从容尊重自己的配速",
        "维持干净利落的数字屏幕使用边界",
        "把宝贵时间多投进不需要拍发社交网却真切快乐的线下时光"
      ]
    },
    "ja": {
      "T": "揺るがない内的コンパス——穏やかで自分主導の心",
      "D": "自己価値がフィードではなく自分の価値観と実生活の人間関係にしっかり根付いています。",
      "S": "「誰かの成功は、私の道の輝きを少しも奪わない。」",
      "L": [
        "自分のペースを大切にしながら他人の喜びも素直に祝える余裕を保つ",
        "潔いデジタル境界線をこれからも守る",
        "SNS投稿を必要としない実生活の小さな喜びへ時間を注ぐ"
      ]
    },
    "de": {
      "T": "Starker innerer Kompass — ruhig & selbstbestimmt",
      "D": "Dein Selbstwert wurzelt fest in deinen eigenen Werten und echten Beziehungen statt in Feeds.",
      "S": "„Die Erfolge anderer Menschen schmälern meinen eigenen Weg kein Stück.“",
      "L": [
        "Sich weiter ehrlich für andere freuen und doch im eigenen Takt bleiben",
        "Saubere digitale Grenzen beibehalten",
        "Zeit in analoge Freude stecken, die kein Foto braucht"
      ]
    },
    "fr": {
      "T": "Boussole intérieure solide — calme et autonome",
      "D": "Votre valeur s’ancre dans vos valeurs vécues et vos vrais liens plutôt que dans les fils virtuels.",
      "S": "« Les réussites d’autrui ne réduisent en rien mon propre chemin. »",
      "L": [
        "Continuer de vous réjouir pour les autres tout en respectant votre cadence",
        "Préserver vos limites numériques saines",
        "Investir votre temps dans des joies réelles qui n’ont besoin d’aucun post"
      ]
    },
    "es": {
      "T": "Brújula Interna Firme — Sereno y Autodirigido",
      "D": "Tu valía se apoya en tus valores y vínculos reales más que en feeds editados.",
      "S": "\"Los logros ajenos no encogen mi propio camino.\"",
      "L": [
        "Sigue celebrando genuinamente a otros mientras honras tu ritmo.",
        "Mantén límites digitales limpios.",
        "Invierte tiempo en alegrías reales que no necesitan publicarse."
      ]
    },
    "pt": {
      "T": "Bússola Interna Firme — Calmo e Autoguiado",
      "D": "Seu valor próprio segue ancorado em valores e vínculos reais, não em algoritmos.",
      "S": "\"Vitórias dos outros não encolhem o meu caminho.\"",
      "L": [
        "Continue celebrando outros de verdade enquanto honra seu ritmo.",
        "Mantenha fronteiras digitais limpas.",
        "Invista em alegrias reais que dispensam postagem."
      ]
    }
  }
};

  var STORAGE_KEY = "dopabrain_social_envy_detox_v1";
  var state = { lang: 'en', vals: {}, note: '' };
  AXES.forEach(function (a) { state.vals[a.id] = 3; });

  function detectLang() {
    var p = new URLSearchParams(window.location.search).get('lang');
    if (p && SUPPORTED.indexOf(p.toLowerCase()) !== -1) return p.toLowerCase();
    var nav = (navigator.language || 'en').slice(0, 2).toLowerCase();
    return SUPPORTED.indexOf(nav) !== -1 ? nav : 'en';
  }

  function t(key) {
    return (UI[state.lang] && UI[state.lang][key]) || UI.en[key] || '';
  }

  function loc(o) {
    if (!o) return '';
    return o[state.lang] || o.en || '';
  }

  function pickTier(tierObj) {
    return tierObj[state.lang] || tierObj.en;
  }

  function sendSafeEvent(band) {
    if (typeof window.gtag === 'function') {
      window.gtag('event', "social_envy_detox_complete", {
        tool_slug: "social-media-envy-detox",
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
    var tObj = pickTier(res.tier);

    document.getElementById('verdictTitle').textContent = tObj.T;
    document.getElementById('verdictDesc').textContent = tObj.D;
    document.getElementById('pctOut').textContent = res.pct + '%';
    document.getElementById('pctBar').style.width = res.pct + '%';
    document.getElementById('scriptOut').textContent = tObj.S;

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
    tObj.L.forEach(function (item) {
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
      var shareUrl = "https://dopabrain.com/portal/tools/social-media-envy-detox.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
      }
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute();
      var tObj = pickTier(res.tier);
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "social-media-envy-detox",
        filename: "dopabrain-social-media-envy-detox-card.png",
        badge: t('kicker'),
        headline: tObj.T,
        subtitle: t('meterLabel') + ': ' + res.pct + '%',
        metrics: [
          { label: t('cardIdxLabel') || 'Index', value: res.pct + '%' },
          { label: t('cardModeLabel') || 'Mode', value: res.band.toUpperCase() }
        ],
        quote: tObj.S,
        accent: "#ec4899",
        accent2: "#8b5cf6"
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
