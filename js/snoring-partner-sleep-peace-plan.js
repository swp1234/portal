/* Sleeping Next to a Snoring Partner Peace Planner
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "Sleeping Next to a Snoring Partner Peace Planner | DopaBrain",
    "metaDesc": "Lying awake at 2 AM staring at the ceiling while quiet resentment builds—without wanting to hurt your partner’s feelings? Build a calm acoustic-masking + non-blaming sleep-divorce/side-sleep plan locally.",
    "kicker": "COUPLE SLEEP • SNORING PARTNER PEACE & SOUND-MASKING PLAN",
    "heroTitle": "Sleeping Next to a Snoring Partner Peace Planner",
    "heroLead": "Lying awake at 2 AM staring at the ceiling while quiet resentment builds—without wanting to hurt your partner’s feelings? Build a calm acoustic-masking + non-blaming sleep-divorce/side-sleep plan locally.",
    "chip1": "5 Sleep Frictions",
    "chip2": "Kind Couple Script",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • CHECK YOUR SHARED-BEDROOM FRICTION (1 = RESTED, 5 = EXHAUSTED)",
    "step1Title": "What makes sharing a bedroom feel hardest right now?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: One practical adjustment we can test together for 7 nights (100% local):",
    "ctaBtn": "Build Our Kind Sleep-Peace Plan",
    "resultBadge": "STEP 2 • YOUR ZERO-BLAME COUPLE SLEEP PROTOCOL",
    "noteTitle": "Our 7-Night Experiment",
    "meterLabel": "Shared-Sleep Harmony",
    "scriptTitle": "Daytime Non-Blaming Couple Talk Script",
    "stepsTitle": "3 Practical Ways Couples Save Both Sleep & Affection",
    "stickyTitle": "Test low-frequency brown noise right now to soften snoring peaks?",
    "stickySub": "Open the free Brown & Pink Noise Player",
    "stickyBtn": "Test Brown Noise →",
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
    "title": "코골이 파트너 옆에서 숙면 지키기 & 다정한 수면 조율 플래너 | DopaBrain",
    "metaDesc": "새벽 2시 코골이 소리에 잠 못 들고 서운함만 쌓이는데, 상대가 상처받을까 봐 말도 못 꺼내고 있나요? 소음 마스킹·취침 시차·비난 없는 다정한 대화 스크립트를 준비하세요.",
    "kicker": "부부·커플 수면 · 코골이 파트너 옆 숙면 지키기 & 다정한 조율 플랜",
    "heroTitle": "코골이 파트너 옆에서 숙면 지키기 & 다정한 수면 조율 플래너",
    "heroLead": "새벽 2시 코골이 소리에 잠 못 들고 서운함만 쌓이는데, 상대가 상처받을까 봐 말도 못 꺼내고 있나요? 소음 마스킹·취침 시차·비난 없는 다정한 대화 스크립트를 준비하세요.",
    "chip1": "5가지 수면 마찰",
    "chip2": "다정한 대화 대본",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 코골이·수면 방해로 인한 피로·갈등 점검 (1 = 쾌적, 5 = 극도 피로)",
    "step1Title": "함께 잠자는 환경에서 가장 힘든 지점은 무엇인가요?",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
    "inputLabel": "선택: 파트너와 7일 동안 가볍게 실험해 볼 수면 조정 1가지 (100% 로컬):",
    "ctaBtn": "우리 커플 숙면 평화 플랜 보기",
    "resultBadge": "2단계 • 사랑과 숙면을 함께 지키는 수면 조율 프로토콜",
    "noteTitle": "7일간 함께 시도할 수면 실험",
    "meterLabel": "커플 수면 조화도",
    "scriptTitle": "낮에 다정하게 꺼내는 비난 없는 대화 멘트",
    "stepsTitle": "숙면과 애정을 동시에 지키는 3가지 현실 해법",
    "stickyTitle": "저주파 코골이 소리를 부드럽게 덮어 주는 브라운 노이즈를 지금 테스트해 볼까요?",
    "stickySub": "무료 브라운·핑크 노이즈 플레이어 열기",
    "stickyBtn": "브라운 노이즈 →",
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
    "title": "伴侣打鼾同床睡眠和平解决与沟通规划器 | DopaBrain",
    "heroTitle": "伴侣打鼾同床睡眠和平规划器",
    "heroLead": "半夜两点听着打鼾睡不着觉、憋了一肚子疲惫委屈又怕说出口让伴侣受伤？在本地测试5大睡房摩擦，准备不责怪的白天咖啡沟通与7夜实验计划。",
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
    "metaDesc": "凌晨两点听着鼾声瞪着天花板默默生闷气、既缺觉又怕开口伤对方自尊？在本地搭起不指责的「声学掩蔽 + 抢先20分钟入睡 + 温柔谈分房试睡」方案。",
    "kicker": "伴侣睡眠 • 应对伴侣打鼾的体谅与隔音方案",
    "chip1": "5大睡眠摩擦",
    "chip2": "温柔伴侣话术",
    "step1Badge": "第 1 步 • 检视近期同房睡眠摩擦信号（1 = 睡得香，5 = 熬到崩溃）",
    "step1Title": "共处一室睡觉时，最让你睡不好又难开口的是什么？",
    "step1Sub": "全部评估与7夜小实验计划只存本地浏览器，绝无泄露。",
    "inputLabel": "选填：我们打算一起温柔试7个晚上的1项小调整（100%本地）：",
    "ctaBtn": "生成我们的体谅双赢睡眠和平计划",
    "resultBadge": "第 2 步 • 你的零指责伴侣睡眠和平协议",
    "noteTitle": "我们的7夜睡眠小实验",
    "meterLabel": "共享睡眠和谐度",
    "scriptTitle": "白天喝咖啡时用的零指责温柔沟通话术",
    "stepsTitle": "既保住好睡眠又不伤感情的3个伴侣实用办法",
    "stickyTitle": "现在就试听用低频褐噪音柔化盖住打鼾声峰吗？",
    "stickySub": "打开免费褐噪音与粉噪音播放器",
    "stickyBtn": "试听褐噪音 →"
  },
  "ja": {
    "title": "パートナーのいびき対策・愛情も睡眠も守る平和プランナー | DopaBrain",
    "heroTitle": "パートナーのいびき対策 睡眠＆愛情キープ計画",
    "heroLead": "夜中2時に天井を見つめながら静かにイライラが募る…でも相手を責めたくない？5つの寝室課題をローカル点検し「ブラウンノイズ＋20分先行就寝＋別室テスト」を優しく提案。",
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
    "metaDesc": "深夜2時にいびきで目が冴え、相手を傷つけたくなくて黙って怒りを溜めていませんか？5つの寝室摩擦をローカル整理し、責めない日中の話し合い＆7日間お試し案を作成。",
    "kicker": "カップルの睡眠 • いびき＆寝室平和プラン",
    "chip1": "5つの寝室摩擦",
    "chip2": "責めない対話台本",
    "step1Badge": "STEP 1 • 共有寝室でのストレス度を確認（1 = 快眠、5 = 限界）",
    "step1Title": "同じ寝室で休むうえで、今一番つらいと感じていることは何ですか？",
    "step1Sub": "回答や計画メモはお使いのブラウザ内のみで処理されます。",
    "inputLabel": "任意：2人で7日間だけ試してみたい実践的な工夫1つ（100%ローカル）：",
    "ctaBtn": "責めない快眠＆愛情キープ計画を作る",
    "resultBadge": "STEP 2 • トラブルゼロのカップル睡眠プロトコル",
    "noteTitle": "7日間の睡眠実験メニュー",
    "meterLabel": "ふたりの睡眠ハーモニー",
    "scriptTitle": "日中の落ち着いた時間に伝える「責めない」切り出し台本",
    "stepsTitle": "睡眠も愛情も両方守るカップル3つの知恵",
    "stickyTitle": "低い周波数でいびきのピークを和らげるブラウンノイズを今すぐ試しますか？",
    "stickySub": "無料のブラウン＆ピンクノイズプレーヤーを開く",
    "stickyBtn": "ブラウンノイズ試聴 →"
  },
  "es": {
    "title": "Plan de Paz para Dormir Junto a Una Pareja Que Ronca | DopaBrain",
    "metaDesc": "¿Despierto a las 2 AM acumulando resentimiento sin querer herir a tu pareja? Crea un plan de enmascaramiento sonoro + charla sin culpas y prueba de sueño en local.",
    "kicker": "SUEÑO EN PAREJA • PLAN DE PAZ ANTE RONQUIDOS",
    "heroTitle": "Plan de Paz al Dormir Con Pareja Que Ronca",
    "heroLead": "¿Te desvelas a las 2 AM entre frustración y miedo a incomodar a tu pareja? Arma en local una estrategia acústica, de turnos al acostarse y diálogo afectuoso.",
    "chip1": "5 Fricciones Nocturnas",
    "chip2": "Diálogo Sin Culpa",
    "chip3": "100% Privado (Local)",
    "step1Badge": "PASO 1 • REVISA LA FRICCIÓN EN EL DORMITORIO (1 = DESCANSADO, 5 = AGOTADO)",
    "step1Title": "¿Qué vuelve más difícil compartir habitación en este momento?",
    "step1Sub": "Todas tus respuestas permanecen 100% privadas en tu navegador local; ningún dato personal sale del dispositivo.",
    "inputLabel": "Opcional: Un ajuste práctico para probar juntos durante 7 noches (100% local):",
    "ctaBtn": "Crear Nuestro Plan de Descanso y Paz",
    "resultBadge": "PASO 2 • TU PROTOCOLO DE SUEÑO EN PAREJA SIN REPROCHES",
    "noteTitle": "Nuestro Experimento de 7 Noches",
    "meterLabel": "Armonía de Sueño Compartido",
    "scriptTitle": "Guion Diurno Sin Culpa para Conversar en Pareja",
    "stepsTitle": "3 Claves que Salvan el Sueño y el Cariño en Pareja",
    "stickyTitle": "¿Quieres probar ruido marrón de baja frecuencia ahora contra ronquidos?",
    "stickySub": "Abre gratis el Reproductor de Ruido Marrón y Rosa",
    "stickyBtn": "Probar Ruido Marrón →",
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
    "title": "Plano de Paz para Dormir com Parceiro Que Ronca | DopaBrain",
    "metaDesc": "Acordado às 2h da manhã com ressentimento silencioso sem querer magoar quem você ama? Crie localmente um plano de som, diálogo sem culpa e sono tranquilo.",
    "kicker": "SONO A DOIS • PAZ DIANTE DO RONCO NO QUARTO",
    "heroTitle": "Plano de Paz ao Dormir Com Parceiro Que Ronca",
    "heroLead": "Rolando às 2h com exaustão e receio de tocar no assunto? Monte no navegador um plano de mascaramento acústico, dianteira no sono e conversa gentil.",
    "chip1": "5 Atritos no Quarto",
    "chip2": "Conversa Sem Culpa",
    "chip3": "100% Privado (Local)",
    "step1Badge": "PASSO 1 • VERIFIQUE ATRITOS DO QUARTO COMPARTILHADO (1 = LEVE, 5 = EXAUSTO)",
    "step1Title": "O que torna dividir o quarto mais pesado neste momento?",
    "step1Sub": "Todas as suas respostas ficam 100% privadas no navegador local; nenhum dado pessoal sai do dispositivo.",
    "inputLabel": "Opcional: Um ajuste prático para testarmos juntos por 7 noites (100% local):",
    "ctaBtn": "Montar Nosso Plano Gentil de Sono",
    "resultBadge": "PASSO 2 • SEU PROTOCOLO DE SONO A DOIS SEM CULPA",
    "noteTitle": "Nosso Experimento de 7 Noites",
    "meterLabel": "Harmonia no Sono Compartilhado",
    "scriptTitle": "Roteiro Diurno Sem Acusações para Conversar",
    "stepsTitle": "3 Passos Práticos para Salvar o Sono e o Carinho",
    "stickyTitle": "Quer testar ruído marrom grave agora para suavizar roncos?",
    "stickySub": "Abra grátis o Player de Ruído Marrom e Rosa",
    "stickyBtn": "Testar Ruído Marrom →",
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
    "title": "Schnarchen beim Partner: Schlaf & Nähe retten | DopaBrain",
    "heroTitle": "Friedensplan bei schnarchendem Partner",
    "heroLead": "Nachts um 2 Uhr entnervt wachliegen, aber Angst vor verletzter Stimmung beim Ansprechen? Prüfe 5 Punkte lokal und starte ein vorwurfsfreies 7-Nächte-Experiment.",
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
    "metaDesc": "Um 2 Uhr nachts wach mit stillem Groll, ohne den Partner verletzen zu wollen? Analysiere 5 Schlafzimmer-Reibungen lokal für Klangmaskierung & ruhige Lösungen.",
    "kicker": "PAARSCHLAF • SCHNARCHEN FRIEDLICH LÖSEN",
    "chip1": "5 Schlaf-Reibungen",
    "chip2": "Liebes Paar-Skript",
    "step1Badge": "SCHRITT 1 • SCHLAFZIMMER-DRUCK PRÜFEN (1 = AUSGERUHT, 5 = ERSCHÖPFT)",
    "step1Title": "Was belastet das gemeinsame Schlafen gerade am stärksten?",
    "step1Sub": "Alle Angaben bleiben zu 100 % privat und lokal in deinem Browser.",
    "inputLabel": "Optional: Eine praktische Änderung für einen 7-Nächte-Test (100 % lokal):",
    "ctaBtn": "Unseren Schlaf-Friedensplan bauen",
    "resultBadge": "SCHRITT 2 • EUER VORWURFSFREIES PAAR-SCHLAF-PROTOKOLL",
    "noteTitle": "Unser 7-Nächte-Test",
    "meterLabel": "Schlaf-Harmonie im Paar",
    "scriptTitle": "Vorwurfsfreies Tagesgespräch beim Kaffee",
    "stepsTitle": "3 Wege, wie Paare zugleich Schlaf und Zuneigung retten",
    "stickyTitle": "Tieffrequentes Braunrauschen zum Abfedern von Schnarchspitzen testen?",
    "stickySub": "Kostenlosen Braun- & Rosa-Rauschen-Player öffnen",
    "stickyBtn": "Rauschen testen →"
  },
  "fr": {
    "title": "Conjoint qui Ronfle : Sauver Sommeil et Tendresse | DopaBrain",
    "heroTitle": "Dormir Près d’un Conjoint qui Ronfle Sans Tension",
    "heroLead": "À cran à 2 heures du matin mais peur de le vexer en abordant le sujet ? Auditez 5 frictions en local et testez un ajustement doux de 7 nuits en équipe.",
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
    "metaDesc": "Réveillé(e) à 2 h du matin en ressassant sans vouloir blesser votre partenaire ? Préparez en local un plan sans reproches : masquage sonore, avance de 20 min ou essai séparé.",
    "kicker": "SOMMEIL EN COUPLE • PLAN PAIX RONFLEMENTS",
    "chip1": "5 frictions de nuit",
    "chip2": "Script tendre",
    "step1Badge": "ÉTAPE 1 • MESURER LES TENSIONS NOCTURNES (1 = REPOSÉ, 5 = ÉPUISÉ)",
    "step1Title": "Qu’est-ce qui rend la chambre partagée la plus difficile en ce moment ?",
    "step1Sub": "Vos réponses restent 100 % locales dans votre navigateur.",
    "inputLabel": "Optionnel : Un petit réglage concret à tester 7 nuits ensemble (100 % local) :",
    "ctaBtn": "Créer notre plan paix du sommeil",
    "resultBadge": "ÉTAPE 2 • VOTRE PROTOCOLE SOMMEIL DE COUPLE SANS BLÂME",
    "noteTitle": "Notre test sur 7 nuits",
    "meterLabel": "Harmonie du sommeil partagé",
    "scriptTitle": "Script doux de jour autour d’un café (zéro reproche)",
    "stepsTitle": "3 leviers pratiques pour préserver à la fois sommeil et tendresse",
    "stickyTitle": "Tester tout de suite le bruit brun grave pour atténuer les ronflements ?",
    "stickySub": "Ouvrir le lecteur gratuit Bruit Brun & Rose",
    "stickyBtn": "Tester bruit brun →"
  },
  "ru": {
    "title": "План спокойного сна рядом с храпящим партнёром | DopaBrain",
    "heroTitle": "План спокойного сна рядом с храпящим партнёром",
    "heroLead": "Защитите сон и отношения: коричневый шум, фора 20 минут и бережный разговор днём.",
    "back": "← Wellness Lab"
  },
  "hi": {
    "title": "खर्राटे लेने वाले पार्टनर के साथ शांत नींद प्लानर | DopaBrain",
    "heroTitle": "खर्राटे लेने वाले पार्टनर के साथ शांत नींद प्लानर",
    "heroLead": "ब्राउन नॉइज़, 20 मिनट पहले सोने और विनम्र संवाद से नींद और रिश्ता दोनों बचाएं।",
    "back": "← Wellness Lab"
  },
  "id": {
    "title": "Perencana Tidur Damai Bersama Pasangan Mendengkur | DopaBrain",
    "heroTitle": "Perencana Tidur Damai Bersama Pasangan Mendengkur",
    "heroLead": "Jaga tidur dan keharmonisan dengan brown noise, tidur 20 menit lebih dulu, dan dialog lembut.",
    "back": "← Wellness Lab"
  },
  "tr": {
    "title": "Horlayan Partnerle Huzurlu Uyku Planlayıcı | DopaBrain",
    "heroTitle": "Horlayan Partnerle Huzurlu Uyku Planlayıcı",
    "heroLead": "Kahverengi gürültü, 20 dk erken uyuma ve suçlayıcı olmayan diyalogla uykunuzu koruyun.",
    "back": "← Wellness Lab"
  }
};

  var AXES = [
  {
    "id": "2am_resentment",
    "en": "2 AM Quiet Resentment — Nudging or glaring at the ceiling while exhausted and frustrated",
    "ko": "새벽 2시 속앓이 — 잠 못 들고 천장만 보며 혼자 서운함과 짜증이 쌓임",
    "zh": "凌晨两点默默生怨——疲惫绝望地推推伴侣或干瞪天花板到天亮",
    "ja": "深夜2時の静かな怒り — 限界の中、相手を突いたり天井を睨んで朝を迎える",
    "de": "2-Uhr-Groll — Völlig erschöpft anstupsen oder wütend an die Decke starren",
    "fr": "Rancœur à 2 h du matin — Pousser l’autre du coude ou fixer le plafond épuisé",
    "es": "Resentimiento Silencioso a las 2 AM — Mirar el techo exhausto acumulando fastidio",
    "pt": "Ressentimento às 2h — Encarar o teto exausto acumulando irritação em silêncio"
  },
  {
    "id": "defensive_talk",
    "en": "Sensitive Topic Avoidance — Worrying bringing up snoring will make my partner feel blamed",
    "ko": "화제 회피 — 말 꺼내면 상대가 상처받거나 방어적으로 나올까 봐 참기만 함",
    "zh": "敏感回避沟通——担心一提打鼾就像在指责对方、伤了伴侣自尊心",
    "ja": "話題のタブー視 — いびきを切り出すと相手を責めて傷つけそうで言えない",
    "de": "Angst vor Verletzung — Sorge, Ansprechen klinge wie ein persönlicher Vorwurf",
    "fr": "Sujet tabou — Peur qu’évoquer les ronflements ne blesse l’amour-propre de l’autre",
    "es": "Evitar el Tema Sensible — Temer que mencionar los ronquidos suene a reclamo personal",
    "pt": "Evitar Assunto Delicado — Temer que falar do ronco pareça ataque pessoal"
  },
  {
    "id": "silent_room_echo",
    "en": "Dead-Silent Room Contrast — Every snore sounds 5x louder with zero low-frequency masking",
    "ko": "완전 무음 실내 — 배경 소음이 없어 코골이 한 번마다 5배 더 크게 들림",
    "zh": "死寂卧室放大反差——房间一点背景白声都没有，每一声鼾都被放大五倍",
    "ja": "無音部屋の反響コントラスト — 低音マスクがなく一音ごとに5倍響いて聞こえる",
    "de": "Totenstille im Zimmer — Ohne Maskierung klingt jedes Schnarchen fünfmal lauter",
    "fr": "Contraste du silence total — Sans bruit de fond, chaque ronflement résonne 5× plus fort",
    "es": "Contraste de Cuarto en Silencio Total — Sin enmascaramiento grave cada ronquido resuena 5x más",
    "pt": "Contraste de Quarto Mudo — Sem som grave de fundo cada ronco ecoa 5x mais alto"
  },
  {
    "id": "same_bedtime_race",
    "en": "Losing the Fall-Asleep Race — Going to bed after the snorer is already in deep back-sleep",
    "ko": "입면 순서 밀림 — 파트너가 이미 똑바로 누워 깊이 든 뒤에 눕느라 못 잠",
    "zh": "抢睡赛跑落败——总是等已经仰睡熟的伴侣打起呼噜了才上床，根本睡不着",
    "ja": "先寝レースの敗北 — すでに仰向けで深く寝ていびきをかいた後に入るので寝られない",
    "de": "Schlafrennen verloren — Später ins Bett gehen, wenn der Schnarcher schon tief schläft",
    "fr": "Course perdue — Se coucher après l’autre alors qu’il dort déjà profondément sur le dos",
    "es": "Perder la Carrera para Dormir — Acostarte después cuando tu pareja ya duerme boca arriba",
    "pt": "Perder a Corrida do Sono — Deitar depois que o parceiro já está de barriga para cima"
  },
  {
    "id": "sleep_apnea_unchecked",
    "en": "Gasping / Pauses Unchecked — Loud choking/pauses that have never been checked by a doctor",
    "ko": "무호흡 의심 방치 — 숨이 멈췄다 몰아쉬는 소리가 나는데 검진을 미룸",
    "zh": "呼吸暂停或呛咳未排查——听见明显憋气停顿或大声喘鸣却一直没去医院查过",
    "ja": "無呼吸・喘ぎの未受診 — 呼吸が止まったり苦しそうな音があるのに受診していない",
    "de": "Atempausen ungeprüft — Lautes Schnappen/Aussetzer noch nie ärztlich abgeklärt",
    "fr": "Pauses respiratoires non vérifiées — Souffle coupé ou sursauts jamais montrés au médecin",
    "es": "Pausas o Jadeos Sin Revisión — Ronquidos fuertes con pausas respiratorias nunca evaluadas por un médico",
    "pt": "Engasgos ou Pausas Sem Exame — Ronco alto com pausas na respiração nunca checadas"
  }
];

  var TIERS = {
  "low": {
    "en": {
      "T": "Severe Sleep Loss — Talk Calmly Over Daytime Coffee + Layer 20-Min Head Start, Brown Noise & Separate-Room Option",
      "D": "Sleep-medicine research shows chronic sleep loss harms relationship warmth far more than separate sleeping (\"sleep divorce\"). Framing it as \"us vs. the noise\" over daytime coffee—and screening loud gasping/apnea with a doctor—protects both health and love.",
      "S": "\"I love cuddling with you before sleep, AND I’ve been waking up exhausted from noise at 2 AM. Can we team up on a 7-night experiment—maybe a 20-min head start, brown noise, or trying separate sleep on work nights so we’re both happier?\"",
      "L": [
        "Layer low-frequency brown noise + comfortable silicone sleep earplugs (masks low-rumble peaks far better than silence).",
        "Take a 20-minute head start into bed so you enter deep sleep BEFORE your partner lies down, and test side-sleeping pillows.",
        "Normalize guilt-free \"cuddle first, sleep separate on work nights\" if needed—and encourage a medical check if you hear breathing pauses or gasping."
      ]
    },
    "ko": {
      "T": "수면 손실 심각 — 낮에 다정히 대화하고 20분 먼저 눕기 + 브라운 노이즈 + 분리 수면 옵션을 열어 두세요",
      "D": "수면 의학 연구에 따르면 만성 수면 부족이 분리 수면보다 부부 관계에 훨씬 더 큰 타격을 줍니다. 새벽 2시가 아닌 낮 커피 타임에 \"너 vs 나\"가 아니라 \"우리 둘 vs 소음\"으로 이야기하고, 숨 멈춤이 동반되면 꼭 수면 검진을 권해 보세요.",
      "S": "\"자기 전에 같이 붙어 있는 시간 너무 좋은데, 내가 새벽에 소음 때문에 너무 지쳐서 낮에도 예민해져. 우리 둘 다 개운하게 7일만 실험해 볼까? 내가 20분 먼저 눕고 브라운 노이즈 틀어 보거나, 평일엔 따로 자고 주말에 같이 자는 건 어때?\"",
      "L": [
        "완전 무음 대신 저주파 브라운 노이즈와 부드러운 수면 귀마개를 함께 써서 소음 대비를 낮추세요.",
        "파트너보다 20분 먼저 누워 깊은 잠에 든 뒤 합류하게 하고, 옆으로 눕기 베개를 시험해 보세요.",
        "필요하다면 \"잠들기 전 20분 포옹 + 평일 분리 수면\"을 죄책감 없이 활용하고, 숨 멈춤이 보이면 수면 검진을 권하세요."
      ]
    },
    "zh": {
      "T": "重度睡眠损失 — 白天温和聊聊 + 叠用「提前20分入睡 + 褐噪音 + 必要时工作日分房安睡」",
      "D": "睡眠医学研究证实：长期极度缺觉对伴侣感情的杀伤力，远大于健康的“分房睡”。白天喝咖啡时把它定性成“我们共同对抗噪音问题”，并且如果发现呼吸暂停/憋气声务必尽快做医学筛查，既保健康也护感情。",
      "S": "“我超喜欢睡前跟你抱一会儿聊会儿天，而且我最近半夜两点经常被吵醒白天实在撑不住了。这7晚我们一起做个小实验好不好——比如我先早20分钟睡、放点褐噪音，或者工作日试着分开踏实睡，让我们两个白天都更开心？”",
      "L": [
        "叠加低频褐噪音 + 舒适软硅胶睡眠耳塞（低频白噪音掩蔽打鼾峰值比死寂卧室有效得多）。",
        "每晚比伴侣提前20分钟先上床进入深睡期，并一起尝试防仰睡侧卧枕（仰卧最易加重打鼾）。",
        "允许毫无愧疚的「睡前先依偎拥抱15分钟 + 工作日各自在安静房间睡整觉」；如听到呼吸停顿或倒吸气，鼓励对方尽早看睡眠门诊检查。"
      ]
    },
    "ja": {
      "T": "睡眠不足が深刻 — 日中に穏やかに話し「20分先行寝＋ブラウンノイズ＋平日別室」を試す",
      "D": "睡眠医学が示す通り、慢性的な寝不足は健康的な「スリープディボース（別室睡眠）」よりずっと夫婦関係にダメージを与えます。日中に「二人の問題 vs 騒音」として話し、無呼吸があれば受診も促しましょう。",
      "S": "「寝る前にくっついて過ごす時間は本当に大好きなんだけど、最近夜中2時に音で起きてしまって昼間すごくきついの。7日間だけ、20分先に寝たりブラウンノイズや平日別室を一緒にテストしてみない？」",
      "L": [
        "低周波のブラウンノイズ＋柔らかいシリコン耳栓を重ねる（無音よりずっと低音いびきを和らげます）。",
        "パートナーより20分早く布団に入って先に深い睡眠へ入り、横向き寝用クッションも試してみる。",
        "罪悪感なしの「寝る前ハグしてから平日は別々の部屋で熟睡」を肯定する。呼吸停止・喘ぎ音がある場合は医療機関の検査を優しく勧める。"
      ]
    },
    "de": {
      "T": "Starker Schlafverlust — Tagsüber reden + 20 Min Vorsprung, Braunrauschen & getrennte Betten testen",
      "D": "Schlafmedizin zeigt: Chronischer Schlafmangel schadet der Beziehung weit mehr als getrennte Schlafzimmer („Sleep Divorce“). Rahmt es beim Kaffee als „Wir vs. den Lärm“ und lasst Atempausen ärztlich prüfen.",
      "S": "„Ich liebe unser Kuscheln vorm Einschlafen – und ich wache um 2 Uhr völlig erschöpft auf. Wollen wir 7 Nächte lang testen: 20 Min Vorsprung, Braunrauschen oder unter der Woche getrennt schlafen?“",
      "L": [
        "Tieffrequentes Braunrauschen + weiche Silikon-Ohrstöpsel kombinieren (maskiert Brummen viel besser als Stille).",
        "20 Minuten früher ins Bett gehen, um vor dem Partner tief zu schlafen; Seitenschläfer-Kissen testen.",
        "Schuldfreies „erst kuscheln, wochentags ruhig getrennt schlafen“ normalisieren – und Atemaussetzer medizinisch abklären."
      ]
    },
    "fr": {
      "T": "Grosse perte de sommeil — Parlez-en de jour + lancez avance de 20 min, bruit brun et essai séparé",
      "D": "La médecine du sommeil montre que le manque chronique de sommeil abîme bien plus le couple que faire chambre à part (« sleep divorce »). Posez cela en équipe autour d’un café et faites vérifier toute pause respiratoire.",
      "S": "« J’adore nos câlins avant de dormir, ET je me réveille épuisé(e) à 2 h du mat. On tente un petit test sur 7 nuits — 20 min d’avance, bruit brun ou chambres séparées la semaine pour être tous les deux plus heureux ? »",
      "L": [
        "Associez un bruit brun grave + des bouchons en silicone doux (bien plus efficaces que le silence absolu).",
        "Couchez-vous 20 min avant votre partenaire pour entrer en sommeil profond avant qu’il s’allonge ; testez l’oreiller latéral.",
        "Dédramatisez « câlins ensemble puis nuit calme chacun de son côté en semaine », et consultez si vous entendez des pauses respiratoires."
      ]
    },
    "es": {
      "T": "Pérdida Fuerte de Sueño — Habla con Café de Día + Ventaja de 20 Min, Ruido Marrón y Opción Separada",
      "D": "La medicina del sueño muestra que perder descanso daña mucho más la relación que dormir separados (\"divorcio del sueño\"). Enmarcarlo como \"nosotros contra el ruido\" de día —y evaluar pausas con un médico— cuida salud y afecto.",
      "S": "\"Me encanta abrazarnos antes de dormir, Y me he despertado agotado con el ruido a las 2 AM. ¿Hacemos un experimento juntos de 7 noches: quizá acostarme 20 min antes, ruido marrón o dormir separados entre semana para estar mejor ambos?\"",
      "L": [
        "Combina ruido marrón continuo en graves + tapones cómodos de silicona (suavizan picos mucho mejor que el silencio).",
        "Acuéstate 20 minutos antes para entrar en sueño profundo ANTES que tu pareja y prueben almohada lateral.",
        "Normaliza sin culpa \"abrazarnos primero y dormir aparte días laborales\" si hace falta, y sugiere revisión médica si oyes pausas de respiración."
      ]
    },
    "pt": {
      "T": "Perda Forte de Sono — Converse Num Café de Dia + Dianteira de 20 Min, Ruído Marrom e Quarto Separado",
      "D": "A medicina do sono mostra que dormir mal fere muito mais a relação que quartos separados. Enquadrar como \"nós contra o barulho\" durante o dia — e checar apneia com médico — protege amor e saúde.",
      "S": "\"Amo ficar abraçado com você antes de dormir, E tenho acordado exausto com o barulho às 2h. Podemos fazer um teste de 7 noites juntos — deitar 20 min antes, usar ruído marrom ou testar dormir separado em noites de trabalho?\"",
      "L": [
        "Combine ruído marrom contínuo em graves + protetor macio de silicone (cobre picos graves bem melhor que silêncio).",
        "Vá para a cama 20 minutos antes para pegar no sono fundo ANTES do parceiro e testem travesseiro lateral.",
        "Normalize sem culpa \"carinho antes, dormir separado na semana\" se precisar — e incentive médico se ouvir pausas ao respirar."
      ]
    }
  },
  "mid": {
    "en": {
      "T": "Occasional Noise Disruption — Add Brown Noise & A 20-Minute Bedtime Head Start",
      "D": "Two gentle tweaks usually restore full sleep without changing sleeping arrangements.",
      "S": "\"Cuddle warmly, protect deep sleep, zero 2 AM resentment.\"",
      "L": [
        "Play steady brown noise near the middle of the room.",
        "Skip late-evening alcohol (relaxes airway muscles and spikes snoring).",
        "Check in kindly after 7 nights to see what helped most."
      ]
    },
    "ko": {
      "T": "가끔 수면 방해 — 브라운 노이즈와 20분 먼저 눕기만으로도 크게 개선됩니다",
      "D": "두 가지 가벼운 조정만으로도 같은 침실에서 훨씬 편안하게 숙면할 수 있습니다.",
      "S": "\"잠들기 전엔 따뜻하게, 수면의 질은 확실하게, 새벽 속앓이는 제로.\"",
      "L": [
        "방 한가운데서 잔잔한 브라운 노이즈를 틀어 두세요.",
        "취침 3시간 전 음주를 줄이면 기도 이완 코골이가 눈에 띄게 줄어듭니다.",
        "7일 뒤 서로 잠의 질이 얼마나 좋아졌는지 다정히 점검하세요."
      ]
    },
    "zh": {
      "T": "偶发噪音干扰 — 加入褐噪音与睡前20分钟抢先入睡法",
      "D": "不用换房间，只需微调这两项小策略通常就能恢复整夜好眠。",
      "S": "“睡前温暖拥抱，护好各自深睡，跟凌晨两点的憋气说拜拜。”",
      "L": [
        "在房间中间位置持续播放平稳低频褐噪音。",
        "打鼾方尽量避开睡前饮酒（酒精会让气道肌肉过度松弛加重打鼾）。",
        "试完7晚后互相温和复盘一下哪种组合最有帮助。"
      ]
    },
    "ja": {
      "T": "ときどきの騒音ストレス — ブラウンノイズ＋20分先行就寝を追加",
      "D": "寝室を変えなくても、この2つの工夫だけで安眠が戻るケースが大半です。",
      "S": "「寝る前のぬくもりも、深い眠りも、深夜2時のイライラゼロも守る。」",
      "L": [
        "部屋の中央付近で一定のブラウンノイズを流す。",
        "寝る前の晩酌を控える（気道筋肉が緩みいびきが急増します）。",
        "7日後に「どれが一番効いたか」優しく振り返る。"
      ]
    },
    "de": {
      "T": "Gelegentliche Störung — Braunrauschen & 20 Min Einschlaf-Vorsprung testen",
      "D": "Zwei kleine Stellschrauben reichen oft schon für ungestörten Schlaf im selben Bett.",
      "S": "„Warmes Kuscheln, tiefer Schlaf, kein 2-Uhr-Groll.“",
      "L": [
        "Gleichmäßiges Braunrauschen mittig im Raum abspielen.",
        "Späten Alkohol meiden (entspannt Atemwege und verstärkt Schnarchen).",
        "Nach 7 Nächten gemeinsam prüfen, was am besten geholfen hat."
      ]
    },
    "fr": {
      "T": "Gêne ponctuelle — Ajoutez du bruit brun et 20 min d’avance au coucher",
      "D": "Deux ajustements simples suffisent souvent sans changer de chambre.",
      "S": "« Tendresse avant de dormir, sommeil profond et zéro agacement à 2 h. »",
      "L": [
        "Diffusez un bruit brun régulier au centre de la pièce.",
        "Évitez l’alcool tardif (il relâche les voies aériennes et amplifie les ronflements).",
        "Faites un petit point bienveillant au bout de 7 nuits."
      ]
    },
    "es": {
      "T": "Interrupción Ocasional — Suma Ruido Marrón y Ventaja de 20 Minutos",
      "D": "Dos ajustes amables suelen devolver sueño completo sin cambiar arreglos de habitación.",
      "S": "\"Abrazo cálido, sueño profundo protegido y cero resentimiento a las 2 AM.\"",
      "L": [
        "Pon ruido marrón estable hacia el centro del dormitorio.",
        "Evitar alcohol tarde por la noche (relaja músculos de garganta y aumenta ronquido).",
        "Conversen con cariño tras 7 noches sobre qué ayudó más."
      ]
    },
    "pt": {
      "T": "Interrupção Ocasional — Adicione Ruído Marrom e 20 Minutos de Dianteira",
      "D": "Dois ajustes leves costumam devolver sono cheio sem mudar a divisão do quarto.",
      "S": "\"Carinho antes, sono fundo protegido e zero mágoa às 2h da manhã.\"",
      "L": [
        "Deixe ruído marrom contínuo tocando perto do meio do quarto.",
        "Evitem álcool tarde da noite (relaxa músculos da garganta e agrava o ronco).",
        "Conversem com gentileza após 7 noites para ver o que funcionou melhor."
      ]
    }
  },
  "high": {
    "en": {
      "T": "Peaceful Shared Sleep — Rested & Connected",
      "D": "You have found a thoughtful sleep setup that respects both partners’ rest.",
      "S": "\"Two well-rested partners make a far gentler home.\"",
      "L": [
        "Keep evening wind-down cues consistent.",
        "Maintain open, zero-shame check-ins whenever sleep shifts.",
        "Protect quiet, cool bedroom comfort."
      ]
    },
    "ko": {
      "T": "평온한 동반 숙면 — 휴식과 애정 모두 균형이 좋습니다",
      "D": "서로의 수면권을 배려하는 건강하고 따뜻한 수면 환경을 잘 지키고 있습니다.",
      "S": "\"둘 다 푹 자고 일어난 아침이 집안을 가장 따뜻하게 만든다.\"",
      "L": [
        "저녁 마무리 루틴을 계속 함께 지켜 나가세요.",
        "수면 패턴이 바뀔 때마다 부담 없이 솔직히 조율하세요.",
        "시원하고 쾌적한 침실 환경을 유지하세요."
      ]
    },
    "zh": {
      "T": "安宁舒适的同床共眠 — 睡饱又亲密",
      "D": "你们已经找到兼顾双方睡眠质量与情感温度的舒适共眠方案。",
      "S": "“两个睡饱觉的人，共同撑起更温柔有爱的家。”",
      "L": [
        "保持一致安稳的睡前降速习惯。",
        "只要作息有变化就保持坦诚、零指责的沟通习惯。",
        "护好卧室内凉爽安静的舒适环境。"
      ]
    },
    "ja": {
      "T": "穏やかな共有睡眠 — よく眠れて仲も良好",
      "D": "お互いの休息を尊重できる思いやりのある睡眠スタイルが定着しています。",
      "S": "「しっかり眠れたふたりが、いちばん優しい家庭をつくる。」",
      "L": [
        "安定した夜のクールダウンルーティンを続ける。",
        "睡眠リズムが変わったら気兼ねなく話し合える空気を保つ。",
        "静かで涼しい快適な寝室環境を守る。"
      ]
    },
    "de": {
      "T": "Friedliches gemeinsames Schlafen — Erholt & verbunden",
      "D": "Eure Lösung respektiert die Erholung beider Partner.",
      "S": "„Zwei ausgeschlafene Partner machen das Zuhause deutlich entspannter.“",
      "L": [
        "Eure ruhige Abendroutine beibehalten.",
        "Offene, vorwurfsfreie Check-ins behalten.",
        "Für ruhiges, kühles Schlafklima sorgen."
      ]
    },
    "fr": {
      "T": "Sommeil partagé paisible — Reposés et complices",
      "D": "Vous avez trouvé un bel équilibre qui respecte le repos de chacun.",
      "S": "« Deux partenaires bien reposés font une maison beaucoup plus douce. »",
      "L": [
        "Conservez vos repères calmes du soir.",
        "Gardez ces échanges libres et sans jugement dès qu’un besoin change.",
        "Protégez une chambre fraîche et calme."
      ]
    },
    "es": {
      "T": "Sueño Compartido en Paz — Descansados y Conectados",
      "D": "Encontraron un arreglo considerado que respeta el descanso de ambos.",
      "S": "\"Dos personas bien descansadas construyen un hogar mucho más amable.\"",
      "L": [
        "Mantengan consistentes sus rutinas nocturnas.",
        "Conserven charlas abiertas sin reproches cuando cambie el sueño.",
        "Cuiden cuarto fresco, cómodo y tranquilo."
      ]
    },
    "pt": {
      "T": "Sono Compartilhado Tranquilo — Descansados e Conectados",
      "D": "Vocês acharam um arranjo atencioso que respeita o descanso dos dois.",
      "S": "\"Dois parceiros bem descansados fazem uma casa muito mais gentil.\"",
      "L": [
        "Mantenham sinais de desaceleração consistentes à noite.",
        "Preservem conversas abertas e sem vergonha quando o sono variar.",
        "Protejam quarto fresco, silencioso e confortável."
      ]
    }
  }
};

  var STORAGE_KEY = "dopabrain_snoring_partner_peace_v1";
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
      window.gtag('event', "snoring_partner_peace_complete", {
        tool_slug: "snoring-partner-sleep-peace-plan",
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
      var shareUrl = "https://dopabrain.com/portal/tools/snoring-partner-sleep-peace-plan.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
      }
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute();
      var tObj = pickTier(res.tier);
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "snoring-partner-sleep-peace-plan",
        filename: "dopabrain-snoring-partner-sleep-peace-plan-card.png",
        badge: t('kicker'),
        headline: tObj.T,
        subtitle: t('meterLabel') + ': ' + res.pct + '%',
        metrics: [
          { label: t('cardIdxLabel') || 'Index', value: res.pct + '%' },
          { label: t('cardModeLabel') || 'Mode', value: res.band.toUpperCase() }
        ],
        quote: tObj.S,
        accent: "#6366f1",
        accent2: "#ec4899"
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
