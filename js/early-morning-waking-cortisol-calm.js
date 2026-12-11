/* 5 AM Early Waking & Morning Cortisol Anxiety Reset
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "5 AM Early Waking & Morning Cortisol Anxiety Reset | DopaBrain",
    "metaDesc": "Waking up at 5 AM with a pounding chest and instant dread before your alarm even rings? Learn how the Cortisol Awakening Response works locally and calm your first 10 minutes.",
    "kicker": "MORNING CALM • 5 AM EARLY WAKING & CORTISOL SURGE RESET",
    "heroTitle": "5 AM Early Waking & Morning Cortisol Anxiety Reset",
    "heroLead": "Waking up at 5 AM with a pounding chest and instant dread before your alarm even rings? Learn how the Cortisol Awakening Response works locally and calm your first 10 minutes.",
    "chip1": "5 Morning Triggers",
    "chip2": "10-Min CAR Reset",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • CHECK YOUR EARLY-MORNING ANXIETY TRIGGERS (1 = CALM, 5 = RACING)",
    "step1Title": "What amplifies that sudden 5–6 AM chest dread?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: One calm physical anchor I will do in the first 5 minutes after waking (100% local):",
    "ctaBtn": "Build My 10-Minute Morning Cortisol Reset",
    "resultBadge": "STEP 2 • YOUR CALM 10-MINUTE MORNING CORTISOL PROTOCOL",
    "noteTitle": "My First-5-Minute Physical Anchor",
    "meterLabel": "Morning Nervous-System Steadiness",
    "scriptTitle": "Morning Dread Biology Reframe",
    "stepsTitle": "3 Fast Ways to Ride Out the Morning Cortisol Wave",
    "stickyTitle": "Want to check if chronic stress is amplifying morning cortisol?",
    "stickySub": "Take the free 2-Min Stress Check",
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
    "title": "새벽 5시 조기 각성 & 기상 직후 코르티솔 불안 진정 리셋기 | DopaBrain",
    "metaDesc": "알람이 울리기도 전인 새벽 5시에 눈이 번쩍 뜨이고 이유 없이 가슴이 두근거리나요? 기상 코르티솔 반응(CAR)을 점검하고 첫 10분을 차분히 가라앉히는 프로토콜을 만드세요.",
    "kicker": "아침 평온 · 새벽 5시 조기 각성 & 기상 코르티솔 불안 진정기",
    "heroTitle": "새벽 5시 조기 각성 & 기상 직후 코르티솔 불안 진정 리셋기",
    "heroLead": "알람이 울리기도 전인 새벽 5시에 눈이 번쩍 뜨이고 이유 없이 가슴이 두근거리나요? 기상 코르티솔 반응(CAR)을 점검하고 첫 10분을 차분히 가라앉히는 프로토콜을 만드세요.",
    "chip1": "5가지 조기 각성 요인",
    "chip2": "10분 코르티솔 리셋",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 새벽·기상 직후 두근거림 유발 요인 점검 (1 = 편안, 5 = 심함)",
    "step1Title": "새벽 5~6시 눈 뜨자마자 불안을 키우는 패턴은?",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
    "inputLabel": "선택: 눈 뜨고 첫 5분 안에 폰 대신 할 신체 안정 행동 1가지 (100% 로컬):",
    "ctaBtn": "내 10분 아침 코르티솔 진정 플랜 보기",
    "resultBadge": "2단계 • 기상 직후 10분 코르티솔 안정 프로토콜",
    "noteTitle": "기상 첫 5분 신체 안정 앵커",
    "meterLabel": "아침 자율신경 안정도",
    "scriptTitle": "아침 두근거림을 생리 현상으로 해석하는 한 줄",
    "stepsTitle": "아침 코르티솔 파도를 10분 만에 가라앉히는 3단계",
    "stickyTitle": "누적 스트레스가 아침 코르티솔을 끌어올리고 있는지 2분 점검해 볼까요?",
    "stickySub": "무료 2분 스트레스 테스트 바로가기",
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
    "title": "凌晨5点早醒与晨间皮质醇焦虑平复器 | DopaBrain",
    "heroTitle": "凌晨5点早醒与晨间皮质醇焦虑重置器",
    "heroLead": "还没到闹钟时间凌晨5点就突然醒来心慌胸闷？本地排查5大晨间焦虑放大器，科学看懂晨间皮质醇曲线并稳稳度过醒后前10分钟。",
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
    "metaDesc": "闹钟还没响凌晨5点就突然心跳怦怦、莫名胸闷恐慌？本地了解皮质醇唤醒反应（CAR）并稳住醒后头10分钟。",
    "kicker": "清晨安神 • 早醒与晨间皮质醇激增平复",
    "chip1": "5大晨间诱因",
    "chip2": "10分钟CAR重置",
    "step1Badge": "第 1 步 • 检查早醒焦虑诱因（1 = 平稳，5 = 心跳急促）",
    "step1Title": "清晨5–6点刚睁眼时，是什么放大了那股莫名发慌？",
    "step1Sub": "回答与习惯笔记100%仅保存在本地浏览器，绝不对外传送。",
    "inputLabel": "选填：醒来头5分钟里我要取代看手机的1个落地身体小动作（100%本地）：",
    "ctaBtn": "生成我的10分钟晨间皮质醇平静方案",
    "resultBadge": "第 2 步 • 你的10分钟清晨皮质醇镇定协议",
    "noteTitle": "我醒后前5分钟的身体稳定锚点",
    "meterLabel": "清晨神经系统平稳度",
    "scriptTitle": "看懂晨间焦虑生理机制的一句话重构",
    "stepsTitle": "10分钟平稳冲过晨间皮质醇浪峰的3个快招",
    "stickyTitle": "想知道是不是长期累计压力抬高了晨间皮质醇吗？",
    "stickySub": "做一做免费2分钟综合压力检测",
    "stickyBtn": "压力检测 →"
  },
  "ja": {
    "title": "早朝5時覚醒・起床時コルチゾール不安リセット | DopaBrain",
    "heroTitle": "早朝5時覚醒・朝のコルチゾール不安リセット",
    "heroLead": "アラームより前に目が覚めて理由もなく胸が苦しくなりますか？5つの早朝不安トリガーを点検し、最初の10分で穏やかに波を乗り越える手順を作れます。",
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
    "metaDesc": "アラーム前の朝5時に目が覚めて胸がザワザワ動悸がしますか？起床時コルチゾール反応（CAR）をローカルで整理し、最初の10分を静かに整えます。",
    "kicker": "朝の静穏 • 早朝覚醒＆コルチゾール鎮静",
    "chip1": "5つの早朝要因",
    "chip2": "10分CARリセット",
    "step1Badge": "STEP 1 • 早朝の胸のザワつき要因を確認（1 = 穏やか、5 = ドキドキ）",
    "step1Title": "朝5〜6時の目覚め直後に不安を増幅させているパターンは？",
    "step1Sub": "回答とメモはブラウザ内のみに保存され、外部には一切送信されません。",
    "inputLabel": "任意：目覚めて最初の5分でスマホの代わりに行う身体ケア1つ（100% ローカル）：",
    "ctaBtn": "朝の10分コルチゾール鎮静プラン作成",
    "resultBadge": "STEP 2 • 起床直後10分のコルチゾール安定手順",
    "noteTitle": "起床後5分の身体アンカー",
    "meterLabel": "朝の自律神経安定スコア",
    "scriptTitle": "朝の動悸を「ただの生理現象」に戻す視点フレーズ",
    "stepsTitle": "朝のコルチゾール波を10分で鎮める3ステップ",
    "stickyTitle": "慢性ストレスが朝のコルチゾールを高めているか確認しますか？",
    "stickySub": "無料2分のストレスチェックへ進む",
    "stickyBtn": "ストレスチェック →"
  },
  "es": {
    "skip": "Ir a la herramienta",
    "back": "← Wellness Lab",
    "langLabel": "Idioma:",
    "resetBtn": "Reiniciar",
    "storyBtn": "Guardar tarjeta resumen 1080×1920 (PNG)",
    "copyBtn": "Copiar frase",
    "shareBtn": "Compartir herramienta",
    "faqTitle": "Preguntas frecuentes",
    "refTitle": "Marcos psicológicos y referencias",
    "discTitle": "Aviso editorial de autorreflexión:",
    "discText": "Este espacio interactivo es una herramienta educativa de autorreflexión, no diagnóstico clínico ni tratamiento médico.",
    "privacy": "Privacidad",
    "terms": "Términos",
    "copied": "¡Frase copiada!",
    "shared": "¡Enlace copiado!",
    "savedCard": "¡Tarjeta PNG 1080×1920 guardada!",
    "cardIdxLabel": "Índice",
    "cardModeLabel": "Modo",
    "title": "Reinicio de Ansiedad a las 5 AM y Cortisol Matinal | DopaBrain",
    "heroTitle": "Reinicio para Despertar a las 5 AM y Ansiedad por Cortisol Matinal",
    "heroLead": "¿Abres los ojos a las 5 AM con palpitaciones y nudo en el pecho antes del despertador? Comprende el pico fisiológico de cortisol en local y estabiliza tus primeros 10 min.",
    "metaDesc": "¿Despiertas a las 5 AM con el pecho latiendo y angustia súbita antes de la alarma? Entiende la Respuesta de Cortisol al Despertar en local y calma tus primeros 10 minutos.",
    "kicker": "CALMA MATINAL • DESPERTAR 5 AM Y PICO DE CORTISOL",
    "chip1": "5 Detonantes 5 AM",
    "chip2": "Reinicio 10 Min",
    "chip3": "100 % Privado (Local)",
    "step1Badge": "PASO 1 • MIDE TUS SEÑALES DE ANGUSTIA MATINAL (1 = CALMA, 5 = ACELERADO)",
    "step1Title": "¿Qué amplifica esa opresión repentina entre las 5 y 6 AM?",
    "step1Sub": "Tus respuestas quedan 100 % privadas en tu navegador; ningún dato sale de aquí.",
    "inputLabel": "Opcional: Un ancla física tranquila en los primeros 5 min tras despertar (100 % local):",
    "ctaBtn": "Crear mi Reinicio Matinal de Cortisol (10 Min)",
    "resultBadge": "PASO 2 • TU PROTOCOLO TRANQUILO DE 10 MIN AL DESPERTAR",
    "noteTitle": "Mi Ancla Física de los Primeros 5 Minutos",
    "meterLabel": "Estabilidad Matinal del Sistema Nervioso",
    "scriptTitle": "Reencuadre Biológico de la Angustia Matinal",
    "stepsTitle": "3 Pasos Rápidos para Acompañar la Ola de Cortisol al Amanecer",
    "stickyTitle": "¿Quieres revisar si el estrés crónico está disparando tu cortisol matinal?",
    "stickySub": "Haz gratis el Test de Estrés en 2 Minutos",
    "stickyBtn": "Test Estrés →"
  },
  "pt": {
    "skip": "Ir para a ferramenta",
    "back": "← Wellness Lab",
    "langLabel": "Idioma:",
    "resetBtn": "Redefinir",
    "storyBtn": "Salvar card resumo 1080×1920 (PNG)",
    "copyBtn": "Copiar frase",
    "shareBtn": "Compartilhar",
    "faqTitle": "Perguntas frequentes",
    "refTitle": "Referências psicológicas",
    "discTitle": "Aviso editorial de autorreflexão:",
    "discText": "Este espaço interativo é uma ferramenta educativa de autorreflexão, não diagnóstico clínico ou tratamento médico.",
    "privacy": "Privacidade",
    "terms": "Termos",
    "copied": "Frase copiada!",
    "shared": "Link copiado!",
    "savedCard": "Card PNG 1080×1920 salvo!",
    "cardIdxLabel": "Índice",
    "cardModeLabel": "Modo",
    "title": "Reset para Despertar às 5h e Ansiedade de Cortisol Matinal | DopaBrain",
    "heroTitle": "Reset para Despertar às 5h e Ansiedade de Cortisol Matinal",
    "heroLead": "Acorda às 5h da manhã com peito apertado e angústia súbita antes do despertador? Entenda a Resposta do Cortisol ao Acordar localmente e estabilize seus primeiros 10 min.",
    "metaDesc": "Acorda às 5h da manhã com o coração disparado e aperto no peito antes mesmo do alarme? Entenda o Pico Matinal de Cortisol localmente e acalme seus primeiros 10 minutos.",
    "kicker": "CALMA MATINAL • ACORDAR ÀS 5H E CORTISOL MATINAL",
    "chip1": "5 Gatilhos das 5h",
    "chip2": "Reset de 10 Min",
    "chip3": "100 % Privado (Local)",
    "step1Badge": "PASSO 1 • AVALIE SUA ANSIEDADE LOGO AO ACORDAR (1 = CALMO, 5 = ACELERADO)",
    "step1Title": "O que amplifica esse aperto súbito às 5h–6h da manhã?",
    "step1Sub": "Suas respostas ficam 100 % privadas no navegador; nada pessoal é enviado.",
    "inputLabel": "Opcional: Uma âncora física calma nos primeiros 5 min ao acordar (100 % local):",
    "ctaBtn": "Montar Reset Matinal de Cortisol (10 Min)",
    "resultBadge": "PASSO 2 • SEU PROTOCOLO CALMO DE 10 MIN PELA MANHÃ",
    "noteTitle": "Minha Âncora Física nos Primeiros 5 Minutos",
    "meterLabel": "Estabilidade Matinal do Sistema Nervioso",
    "scriptTitle": "Reenquadramento Biológico do Aperto Matinal",
    "stepsTitle": "3 Ações Rápidas para Atravessar a Onda de Cortisol Matinal",
    "stickyTitle": "Quer verificar se o estresse crônico está amplificando o cortisol da manhã?",
    "stickySub": "Faça grátis o Check-up de Estresse em 2 Minutos",
    "stickyBtn": "Check Estresse →"
  },
  "de": {
    "title": "5-Uhr-Früherwachen & Morgen-Cortisol-Reset | DopaBrain",
    "heroTitle": "5-Uhr-Früherwachen & Morgen-Cortisol-Reset",
    "heroLead": "Vor dem Wecker um 5 Uhr wach mit rasendem Puls und Grundlos-Beklemmung? Prüfe 5 Morgen-Trigger lokal und lenke die natürliche Cortisolwelle in 10 Minuten ruhig.",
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
    "metaDesc": "Um 5 Uhr wach mit Herzklopfen und Beklemmung vor dem Wecker? Verstehe die Cortisol-Aufwachreaktion (CAR) lokal und beruhige die ersten 10 Minuten sanft.",
    "kicker": "MORGENRUHE • 5-UHR-ERWACHEN & CORTISOL-RESET",
    "chip1": "5 Morgen-Trigger",
    "chip2": "10-Min-CAR-Reset",
    "step1Badge": "SCHRITT 1 • FRÜHMORGENDLICHE UNRUHE PRÜFEN (1 = RUHIG, 5 = HERZRASEN)",
    "step1Title": "Was verstärkt dieses plötzliche 5- bis 6-Uhr-Beklemmungsgefühl?",
    "step1Sub": "Alle Antworten bleiben zu 100 % privat und lokal in deinem Browser.",
    "inputLabel": "Optional: Ein ruhiger körperlicher Anker in den ersten 5 Wach-Minuten (100 % lokal):",
    "ctaBtn": "Meinen 10-Min-Morgen-Cortisol-Reset bauen",
    "resultBadge": "SCHRITT 2 • DEIN RUHIGES 10-MIN-CORTISOL-PROTOKOLL",
    "noteTitle": "Mein körperlicher Anker für die ersten 5 Min.",
    "meterLabel": "Morgendliche Nervenruhe",
    "scriptTitle": "Biologisches Reframing der Morgenangst",
    "stepsTitle": "3 schnelle Wege durch die morgendliche Cortisolwelle",
    "stickyTitle": "Prüfen, ob chronischer Stress dein Morgen-Cortisol hochtreibt?",
    "stickySub": "Mache jetzt den kostenlosen 2-Min-Stresscheck",
    "stickyBtn": "Stresscheck →"
  },
  "fr": {
    "title": "Réveil Précoce 5h & Reset Cortisol Matinal | DopaBrain",
    "heroTitle": "Reset Réveil 5h & Pic de Cortisol Matinal",
    "heroLead": "Réveillé(e) à 5h du matin le cœur battant avant même l’alarme ? Évaluez 5 amplificateurs en local et traversez sereinement la vague matinale en 10 minutes.",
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
    "metaDesc": "Réveillé(e) à 5h avant le réveil avec cœur qui tape et boule au ventre ? Comprenez la réaction d’éveil au cortisol en local et apaisez vos 10 premières minutes.",
    "kicker": "CALME MATINAL • RÉVEIL 5H & CORTISOL",
    "chip1": "5 déclencheurs",
    "chip2": "Reset CAR 10 min",
    "step1Badge": "ÉTAPE 1 • ÉVALUER L’ANGOISSE DU PETIT MATIN (1 = CALME, 5 = EMBALLÉ)",
    "step1Title": "Qu’est-ce qui amplifie cette oppressement soudaine vers 5h–6h ?",
    "step1Sub": "Vos réponses restent 100 % locales dans votre navigateur, rien n’est transmis.",
    "inputLabel": "Optionnel : Mon ancre corporelle apaisante dans les 5 premières min (100 % local) :",
    "ctaBtn": "Créer mon reset cortisol de 10 min",
    "resultBadge": "ÉTAPE 2 • VOTRE PROTOCOLE CALME DES 10 PREMIÈRES MIN",
    "noteTitle": "Mon ancre physique des 5 premières minutes",
    "meterLabel": "Stabilité nerveuse au réveil",
    "scriptTitle": "Recadrage biologique de l’angoisse du réveil",
    "stepsTitle": "3 gestes rapides pour laisser passer la vague de cortisol",
    "stickyTitle": "Vérifier si le stress chronique amplifie ce pic matinal ?",
    "stickySub": "Faites le Test de Stress gratuit en 2 minutes",
    "stickyBtn": "Test Stress →"
  },
  "ru": {
    "title": "Сброс раннего пробуждения в 5 утра и утреннего кортизола | DopaBrain",
    "heroTitle": "Сброс раннего пробуждения в 5 утра и утреннего кортизола",
    "heroLead": "Успокойте утреннюю тревогу с помощью понимания пика кортизола и первых 10 минут дня.",
    "back": "← Wellness Lab"
  },
  "hi": {
    "title": "सुबह 5 बजे जल्दी जागना और मॉर्निंग कॉर्टिसोल रीसेट | DopaBrain",
    "heroTitle": "सुबह 5 बजे जल्दी जागना और मॉर्निंग कॉर्टिसोल रीसेट",
    "heroLead": "जागते ही होने वाली बेचैनी को पहले 10 मिनट के शांत रूटीन से संतुलित करें।",
    "back": "← Wellness Lab"
  },
  "id": {
    "title": "Reset Bangun Pagi 5 AM & Lonjakan Kortisol | DopaBrain",
    "heroTitle": "Reset Bangun Pagi 5 AM & Lonjakan Kortisol",
    "heroLead": "Redakan cemas mendadak saat bangun dengan pahami respons kortisol dan jangkar 10 menit.",
    "back": "← Wellness Lab"
  },
  "tr": {
    "title": "Sabah 5 Erken Uyanma ve Kortizol Sakinleştirici | DopaBrain",
    "heroTitle": "Sabah 5 Erken Uyanma ve Kortizol Sakinleştirici",
    "heroLead": "Uyanır uyanmaz gelen çarpıntıyı kortizol yanıtı ve ilk 10 dakika planıyla yatıştırın.",
    "back": "← Wellness Lab"
  }
};

  var AXES = [
  {
    "id": "bed_doomscroll",
    "en": "Phone in Bed at 5 AM — Grabbing news, work email, or clock math while still horizontal",
    "ko": "누워서 새벽 폰 확인 — 눈 뜨자마자 침대에서 뉴스·업무 메일·남은 시간을 봄",
    "zh": "凌晨5点赖床滑手机 — 还躺着就把时事新闻、工作群或剩余睡眠看一遍",
    "ja": "朝5時の布団スマホ — 横になったままニュース・仕事メール・残り時間を見てしまう",
    "de": "Handy im Bett um 5 Uhr — Liegend News, Arbeitsmails oder Restschlafzeit prüfen",
    "fr": "Téléphone au lit à 5h — Regarder actus, e-mails pro ou calcul d’heures encore allongé(e)",
    "es": "Móvil en la cama a las 5 AM — Mirar noticias, correos de trabajo o el reloj aún tumbado",
    "pt": "Celular na cama às 5h — Ler notícias, e-mail de trabalho ou calcular horas ainda deitado"
  },
  {
    "id": "empty_stomach_coffee",
    "en": "Immediate Empty-Stomach Coffee — Stacking caffeine right on top of peak morning cortisol",
    "ko": "공복 즉시 카페인 — 코르티솔 정점 시간에 공복 커피를 바로 부어 심박을 높임",
    "zh": "醒来空腹灌咖啡 — 直接把咖啡因叠在皮质醇高峰期上猛踩油门",
    "ja": "起床直後の空腹コーヒー — コルチゾールのピークにカフェインを重ねて動悸を上げる",
    "de": "Sofort-Kaffee auf leeren Magen — Koffein direkt auf den morgendlichen Cortisol-Peak gießen",
    "fr": "Café à jeun dès le lever — Ajouter la caféine en plein pic matinal de cortisol",
    "es": "Café inmediato en ayunas — Sumar cafeína justo encima del pico máximo de cortisol matinal",
    "pt": "Café imediato em jejum — Somar cafeína exatamente em cima do pico natural de cortisol"
  },
  {
    "id": "blood_sugar_alcohol",
    "en": "Evening Alcohol or Late Sugar — Triggering a 4–5 AM blood-sugar / rebound cortisol jolt",
    "ko": "저녁 음주·야식 반동 — 새벽 4~5시 혈당 변동·각성 반동을 유발함",
    "zh": "晚餐酒精或深夜甜食 — 引发凌晨4–5点血糖波动与皮质醇反跳惊醒",
    "ja": "夜のアルコール・遅い糖質 — 朝4〜5時の血糖変動と覚醒リバウンドを引き起こす",
    "de": "Abend-Alkohol oder spätes Süßes — Löst um 4–5 Uhr einen Blutzucker-/Cortisol-Rückstoß aus",
    "fr": "Alcool ou sucre tardif le soir — Provoque un rebond glycémique/cortisol vers 4h–5h",
    "es": "Alcohol nocturno o dulce tardío — Rebote glucémico y de cortisol entre 4 y 5 AM",
    "pt": "Álcool à noite ou açúcar tarde — Rebote de glicemia e cortisol às 4h–5h da manhã"
  },
  {
    "id": "horizontal_worry",
    "en": "Lying Still Rehearsing Problems — Staying pinned in bed while the mind invents disasters",
    "ko": "누운 채 걱정 리허설 — 이불 속에서 눈만 뜬 채 오늘 하루 걱정을 키움",
    "zh": "躺平在床空转烦恼 — 呆躺不动却放任大脑把今天的事往惨处演练",
    "ja": "横になったまま心配リハーサル — 動かず布団で今日の難題を頭の中で膨らませる",
    "de": "Starr liegend grübeln — Im Bett bleiben, während der Kopf Probleme katastrophisiert",
    "fr": "Ruminer allongé(e) — Rester immobile dans les draps pendant que l’esprit dramatise la journée",
    "es": "Repasar problemas inmóvil — Quedarte tumbado en silencio mientras la mente fabrica desastres",
    "pt": "Ruminar deitado imóvel — Ficar parado na cama enquanto a mente inventa catástrofes"
  },
  {
    "id": "dread_mislabel",
    "en": "Mislabeling Biology as Danger — Thinking \"my heart is pounding so something terrible must be wrong\"",
    "ko": "생리 현상 오해 — 자연스런 기상 코르티솔 상승을 \"큰일 났다\"는 위험 신호로 착각함",
    "zh": "把正常生理误认为出事 — 一觉得心跳快就吓唬自己“肯定有大事不对劲”",
    "ja": "生理現象の危険視 — 自然な起床ホルモンの高まりを「何か重大な危機だ」と誤解する",
    "de": "Biologie als Gefahr deuten — Denken „Mein Herz pocht, also muss etwas Schlimmes sein“",
    "fr": "Prendre la biologie pour un danger — Croire « mon cœur bat vite, donc quelque chose va mal »",
    "es": "Confundir biología con peligro — Pensar «el corazón late fuerte, algo terrible va a pasar»",
    "pt": "Ler biologia como perigo — Pensar «meu coração disparou, então algo horrível aconteceu»"
  }
];

  var TIERS = {
  "low": {
    "en": {
      "T": "Strong Morning Cortisol Surge — Label It \"Just Biology,\" Hydrate & Delay Coffee 60 Min",
      "D": "Neuroendocrinology shows the Cortisol Awakening Response (CAR) naturally spikes cortisol 35–60% around dawn to wake your body. Under stress, that normal chemical surge feels like sudden panic unless you label it neutrally and discharge it with gentle movement and hydration.",
      "S": "\"This chest flutter is just my natural morning cortisol wave waking me up—not an emergency. It peaks and settles within 20 minutes.\"",
      "L": [
        "If wide awake within 45 min of your alarm, get up gently instead of lying horizontal rehearsing worries.",
        "Drink a full glass of water, splash cool water on your face, and open curtains before touching phone news/email.",
        "Eat a small protein bite and wait 45–60 minutes before coffee so caffeine doesn’t double-spike cortisol."
      ]
    },
    "ko": {
      "T": "강한 기상 코르티솔 반응 — \"그저 생리적 기상 호르몬\"이라 이름 붙이고 물·빛·60분 후 커피를 쓰세요",
      "D": "신경내분비학에 따르면 기상 코르티솔 반응(CAR)은 몸을 깨우기 위해 새벽에 코르티솔을 자연스레 35~60% 끌어올립니다. 스트레스가 높을 땐 이 정상 호르몬 파동이 이유 없는 불안처럼 느껴지므로, 생리 현상으로 명명하고 수분·가벼운 움직임으로 흘려보내야 합니다.",
      "S": "\"이 가슴 두근거림은 비상사태가 아니라 몸을 깨우는 자연스런 기상 코르티솔 파동일 뿐이다. 20분 안에 저절로 가라앉는다.\"",
      "L": [
        "알람 45분 전 이미 완전히 깼다면 누워서 걱정하지 말고 가볍게 일어나 창문을 여세요.",
        "뉴스·메일을 보기 전에 물 한 컵을 마시고 찬물 세안으로 부교감 신경을 깨우세요.",
        "가벼운 단백질 아침을 먹은 뒤 기상 45~60분 후에 커피를 마셔 이중 각성을 막으세요."
      ]
    },
    "zh": {
      "T": "晨间皮质醇冲高显著 — 告诉自己“纯属生理醒钟”、先补水并把咖啡延后 60 分钟",
      "D": "神经内分泌研究指出，皮质醇唤醒反应(CAR)会在破晓前天然将皮质醇抬升 35%～60% 以叫醒躯体。若近期生活压力大，大脑就易把这波正常化学浪潮误读成恐慌；只要中性命名并配合补水与轻动就能自然泄掉。",
      "S": "“胸口这阵轻微扑腾只是晨间皮质醇自然唤醒身体的浪头，绝非危险警报。它 20 分钟内自然见顶回落。”",
      "L": [
        "若离闹钟不到 45 分钟已完全转醒，不如干脆温和起身拉开窗帘，别继续平躺胡思乱想。",
        "看新闻和消息前先喝满一杯水并用微凉水拍洗脸颊，激活迷走舒缓神经。",
        "先吃一点小份蛋白质早餐，把第一口咖啡延后至醒后 45～60 分钟，避免双峰心悸。"
      ]
    },
    "ja": {
      "T": "朝のコルチゾール急上昇 — 「ただの目覚めホルモン」と名付け水・光・60分後コーヒーへ",
      "D": "神経内分泌学では、起床時コルチゾール反応（CAR）により明け方にホルモンが35〜60%上昇して体を起こすことが知られています。疲れているとこれが不安発作のように感じやすいため、冷静にラベリングして水分と軽い動きで流しましょう。",
      "S": "「胸のザワつきは非常事態ではなく、体を起こす自然な朝のコルチゾール波。20分以内に静かに引いていく。」",
      "L": [
        "アラーム45分前以内で目が冴えていたら、横になって悩まず穏やかに起きてカーテンを開ける。",
        "ニュースやメールを見る前にコップ1杯の水を飲み、冷たい水で洗顔して副交感神経を整える。",
        "軽いタンパク質をひと口食べてから、コーヒーは起床45〜60分後にずらす。"
      ]
    },
    "de": {
      "T": "Starker Morgen-Cortisol-Schub — „Nur Biologie“ sagen, Wasser trinken & Kaffee 60 Min. schieben",
      "D": "Endokrinologie zeigt: Die Cortisol-Aufwachreaktion (CAR) hebt Cortisol morgens natürlich um 35–60 %, um dich zu wecken. Unter Stress fühlt sich das wie Panik an, bis du es neutral benennst und ruhig abbaust.",
      "S": "„Dieses Brustklopfen ist nur meine natürliche morgendliche Cortisolwelle – kein Notfall. In 20 Minuten flaut sie ab.“",
      "L": [
        "Bist du unter 45 Min. vor dem Wecker hellwach, steh sanft auf statt liegend zu grübeln.",
        "Trinke vor News oder Mails ein volles Glas Wasser und kühle kurz dein Gesicht.",
        "Iss einen kleinen Eiweiß-Bissen und verschiebe Kaffee um 45–60 Minuten nach dem Aufstehen."
      ]
    },
    "fr": {
      "T": "Forte poussée matinale — Nommez « simple biologie », buvez & décalez le café de 60 min",
      "D": "La neuroendocrinologie montre que le pic matinal de cortisol (CAR) grimpe de 35 à 60 % pour vous réveiller. Sous stress, cette vague chimique mime l’angoisse si on ne la recadre pas calmement.",
      "S": "« Ce pincement au réveil est juste ma vague naturelle de cortisol — pas une alerte. Elle passe en moins de 20 minutes. »",
      "L": [
        "Si vous êtes bien réveillé(e) à moins de 45 min de l’alarme, levez-vous doucement plutôt que de ruminer au lit.",
        "Buvez un grand verre d’eau et passez de l’eau fraîche sur le visage avant de toucher aux actualités.",
        "Prenez une petite bouchée protéinée et attendez 45 à 60 min avant le premier café."
      ]
    },
    "es": {
      "T": "Ola fuerte matinal — Etiquétala «es biología», hidrátate y retrasa el café 60 min",
      "D": "La neuroendocrinología muestra que la Respuesta de Cortisol al Despertar (CAR) sube el cortisol 35–60 % al alba para activar el cuerpo. Con estrés, esa química normal parece pánico salvo que la etiquetes neutro y la descargues con agua y movimiento suave.",
      "S": "«Este latido en el pecho es solo mi ola natural de cortisol despertándome — no una emergencia. Sube y baja en 20 minutos.»",
      "L": [
        "Si ya estás bien despierto a <45 min de la alarma, levántate con calma en vez de quedarte acostado rumiando.",
        "Bebe un vaso entero de agua, refresca la cara y abre cortinas antes de tocar correo o noticias.",
        "Come un pequeño bocado con proteína y espera 45–60 min antes del café para no duplicar el pico."
      ]
    },
    "pt": {
      "T": "Onda forte ao despertar — Nomeie como «biologia normal», hidrate-se e adie o café em 60 min",
      "D": "A neuroendocrinologia mostra que o Pico Matinal de Cortisol (CAR) eleva o hormônio em 35–60 % ao amanhecer para ligar o corpo. Sob estresse, isso parece pânico se você não nomear de forma neutra e descarregar com água e movimento leve.",
      "S": "«Esse aperto no peito é apenas minha onda natural de cortisol ligando o corpo — não uma emergência. Ela atinge o pico e baixa em 20 minutos.»",
      "L": [
        "Se acordou bem perto do despertador (<45 min), levante-se devagar em vez de ficar imóvel ensaiando problemas.",
        "Beba um copo cheio de água, lave o rosto e abra a janela antes de tocar em e-mail ou notícias.",
        "Faça um pequeno lanche proteico e espere 45–60 minutos antes do café para não dobrar o pico de cortisol."
      ]
    }
  },
  "mid": {
    "en": {
      "T": "Moderate Morning Edge — Swap Bedside Scrolling for Water & 3-Min Light",
      "D": "Delaying work notifications by just 20 minutes keeps morning cortisol steady instead of anxious.",
      "S": "\"Water, daylight, slow exhale—messages can wait 20 minutes.\"",
      "L": [
        "Charge your phone away from the pillow.",
        "Do 60 seconds of shoulder rolls or gentle stretching.",
        "Note whether evening alcohol triggers earlier 5 AM wakes."
      ]
    },
    "ko": {
      "T": "중간 아침 긴장 — 침대 위 폰 확인만 물 한 컵 + 3분 햇빛으로 바꿔도 확 달라집니다",
      "D": "기상 후 20분만 업무 알림을 미뤄도 아침의 뾰족한 긴장이 부드러운 에너지로 바뀝니다.",
      "S": "\"물 한 잔, 아침 빛, 느린 날숨 — 메시지는 20분 뒤에 봐도 충분하다.\"",
      "L": [
        "폰 충전기를 머리맡 밖으로 옮겨 두세요.",
        "기상 직후 60초 어깨 돌리기와 가벼운 스트레칭을 해 보세요.",
        "저녁 음주·야식과 새벽 5시 각성의 상관관계를 3일만 관찰해 보세요."
      ]
    },
    "zh": {
      "T": "中等早间微紧 — 用一杯水 + 3 分钟晨光换掉床边滑手机",
      "D": "只要把查看工作提示的时间推迟短短 20 分钟，早上的紧绷尖刺感就能稳成柔和清醒感。",
      "S": "“一杯水、一缕日光、几口缓长呼气——工作消息晚 20 分钟回天塌不下来。”",
      "L": [
        "把充电器搬到枕头伸手摸不到的远处。",
        "起床后花 60 秒转动双肩或温和伸个大懒腰。",
        "留意观察前晚如果小酌或吃太晚是否会诱发早上五点醒得更早。"
      ]
    },
    "ja": {
      "T": "中程度の朝の緊張 — 枕元スマホを水1杯＋3分の朝日に置き換えよう",
      "D": "仕事の通知を見る時間をたった20分遅らせるだけで、朝の尖った緊張が穏やかな立ち上がりに変わります。",
      "S": "「水、自然光、ゆっくりした吐息 — メッセージは20分待っても大丈夫。」",
      "L": [
        "充電器を枕元から少し離れた場所に移す。",
        "起床後60秒ほど肩回しや軽いストレッチで体をほぐす。",
        "夜の飲酒や遅食と5時台覚醒の関連を3日間だけ観察してみる。"
      ]
    },
    "de": {
      "T": "Leichte Morgen-Anspannung — Handy gegen Wasser & 3 Min. Licht tauschen",
      "D": "Arbeitsmeldungen nur 20 Minuten aufzuschieben hält dein Morgen-Cortisol spürbar gleichmäßiger.",
      "S": "„Wasser, Tageslicht, ruhiges Ausatmen – Nachrichten können 20 Minuten warten.“",
      "L": [
        "Handy weiter entfernt vom Kopfkissen laden.",
        "60 Sekunden Schulterkreisen oder sanftes Strecken einbauen.",
        "Kurz prüfen, ob Abendalkohol zu früherem 5-Uhr-Erwachen führt."
      ]
    },
    "fr": {
      "T": "Légère tension matinale — Troquez le mobile pour eau + 3 min de lumière",
      "D": "Décaler les notifications de travail de seulement 20 minutes lisse nettement le cortisol matinal.",
      "S": "« De l’eau, la lumière du jour, une expiration lente — les messages peuvent attendre 20 minutes. »",
      "L": [
        "Chargez votre téléphone loin de l’oreiller.",
        "Faites 60 secondes de rotations d’épaules ou d’étirements doux.",
        "Notez sur 3 jours si l’alcool en soirée déclenche des réveils plus tôt à 5h."
      ]
    },
    "es": {
      "T": "Inquietud matinal leve — Cambia el móvil en cama por agua y 3 min de luz",
      "D": "Retrasar avisos laborales solo 20 minutos mantiene estable tu curva matinal en lugar de ansiosa.",
      "S": "«Agua, luz natural y exhalación lenta — los mensajes pueden esperar 20 minutos.»",
      "L": [
        "Carga el teléfono lejos de la almohada.",
        "Haz 60 segundos de giros de hombros o estiramiento suave.",
        "Observa si el alcohol nocturno adelanta tus despertares a las 5 AM."
      ]
    },
    "pt": {
      "T": "Tensão matinal moderada — Troque o celular na cama por água e 3 min de luz",
      "D": "Atrasar alertas de trabalho por apenas 20 minutos mantém seu cortisol matinal estável em vez de ansioso.",
      "S": "«Água, luz natural, expiração longa — mensagens podem esperar 20 minutos.»",
      "L": [
        "Carregue o celular longe do travesseiro.",
        "Faça 60 segundos de giro nos ombros ou alongamento suave.",
        "Observe se bebidas alcoólicas à noite provocam despertares mais cedo às 5h."
      ]
    }
  },
  "high": {
    "en": {
      "T": "Steady Morning Launch — Calm Cortisol Curve & Clear Start",
      "D": "Your morning cues work harmoniously with your circadian biology.",
      "S": "\"A calm first 10 minutes sets the tone for the whole day.\"",
      "L": [
        "Keep enjoying natural morning light and hydration.",
        "Protect screen-free first 15 minutes.",
        "Keep consistent wake anchors across the week."
      ]
    },
    "ko": {
      "T": "차분한 아침 기동 — 건강한 기상 코르티솔 곡선을 유지 중입니다",
      "D": "생체 시계와 조화롭게 맞는 평온한 아침 루틴을 잘 지키고 있습니다.",
      "S": "\"하루의 첫 10분의 평온이 오늘 전체의 리듬을 결정한다.\"",
      "L": [
        "아침 자연광과 수분 섭취 습관을 계속 유지하세요.",
        "기상 후 첫 15분 무화면 원칙을 지켜 주세요.",
        "주중·주말 비슷한 기상 앵커를 유지하세요."
      ]
    },
    "zh": {
      "T": "清晨平稳开机 — 皮质醇曲线柔顺，开局清亮舒展",
      "D": "你的清晨唤醒线索正与身体的昼夜节律默契配合。",
      "S": "“头 10 分钟的安稳，会定下一整天的基调。”",
      "L": [
        "继续清晨起床就迎接自然光与温水。",
        "坚持守护醒来头 15 分钟不接触电子屏幕。",
        "一周内尽量维持相近的固定起床时间点。"
      ]
    },
    "ja": {
      "T": "穏やかな朝の立ち上がり — 安定したコルチゾール曲線です",
      "D": "朝の習慣があなたの生体時計と自然に調和して働いています。",
      "S": "「最初の10分の穏やかさが、一日全体のリズムを整えてくれる。」",
      "L": [
        "朝の自然光と水分補給を心地よく続ける。",
        "起床後15分間のスクリーンフリー時間を守り続ける。",
        "1週間を通してほぼ一定の起床リズムを保つ。"
      ]
    },
    "de": {
      "T": "Ruhiger Morgenstart — Sanfte Cortisol-Kurve & klarer Beginn",
      "D": "Deine Morgenimpulse arbeiten harmonisch mit deiner inneren Uhr zusammen.",
      "S": "„Ruhige erste 10 Minuten geben dem ganzen Tag den Ton an.“",
      "L": [
        "Tageslicht und Wasser am Morgen beibehalten.",
        "Erste 15 Minuten bildschirmfrei schützen.",
        "Stabile Aufwachzeit über die Woche halten."
      ]
    },
    "fr": {
      "T": "Démarrage matinal serein — Courbe de cortisol apaisée",
      "D": "Vos repères matinaux s’accordent déjà très bien avec votre rythme biologique.",
      "S": "« Dix premières minutes calmes donnent le ton de toute la journée. »",
      "L": [
        "Poursuivez lumière du jour et hydratation au réveil.",
        "Préservez 15 premières minutes sans écran.",
        "Gardez une heure de lever régulière toute la semaine."
      ]
    },
    "es": {
      "T": "Arranque matinal sereno — Curva estable y mente despejada",
      "D": "Tus primeras señales del día trabajan en armonía con tu ritmo biológico.",
      "S": "«Diez minutos calmos al despertar marcan el tono de todo el día.»",
      "L": [
        "Sigue priorizando luz natural e hidratación al levantarte.",
        "Protege tus primeros 15 minutos sin pantallas.",
        "Mantén un horario regular para despertar toda la semana."
      ]
    },
    "pt": {
      "T": "Início de dia sereno — Curva de cortisol estável e mente clara",
      "D": "Seus sinais da manhã operam em sintonia com sua biologia circadiana.",
      "S": "«Primeiros 10 minutos tranquilos dão o tom para o dia inteiro.»",
      "L": [
        "Continue priorizando luz natural e hidratação logo ao acordar.",
        "Proteja os primeiros 15 minutos sem telas.",
        "Mantenha horário regular de despertar durante a semana."
      ]
    }
  }
};

  var STORAGE_KEY = "dopabrain_early_morning_cortisol_v1";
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
      window.gtag('event', "early_morning_cortisol_complete", {
        tool_slug: "early-morning-waking-cortisol-calm",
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
      var shareUrl = "https://dopabrain.com/portal/tools/early-morning-waking-cortisol-calm.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
      }
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute();
      var tObj = pickTier(res.tier);
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "early-morning-waking-cortisol-calm",
        filename: "dopabrain-early-morning-waking-cortisol-calm-card.png",
        badge: t('kicker'),
        headline: tObj.T,
        subtitle: t('meterLabel') + ': ' + res.pct + '%',
        metrics: [
          { label: t('cardIdxLabel') || 'Index', value: res.pct + '%' },
          { label: t('cardModeLabel') || 'Mode', value: res.band.toUpperCase() }
        ],
        quote: tObj.S,
        accent: "#f59e0b",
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
