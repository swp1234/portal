/* Self-Sabotage & Procrastination Pattern Decoder
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "Self-Sabotage & Procrastination Pattern Decoder | DopaBrain",
    "metaDesc": "Stalling right when a goal starts going well, or picking fights right before closeness? Decode 5 protective self-sabotage loops locally and pick one safe next micro-move.",
    "kicker": "PROTECTIVE HABITS • SELF-SABOTAGE DECODER",
    "heroTitle": "Self-Sabotage & Procrastination Pattern Decoder",
    "heroLead": "Stalling right when a goal starts going well, or picking fights right before closeness? Decode 5 protective self-sabotage loops locally and pick one safe next micro-move.",
    "chip1": "5 Protective Loops",
    "chip2": "Safe Micro-Step",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • SPOT YOUR ACTIVE SELF-SABOTAGE SIGNALS (1 = RARE, 5 = STRONG)",
    "step1Title": "Which protective loop is slowing your progress right now?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: The tiny 3-minute step I can complete even while feeling imperfect (100% local):",
    "ctaBtn": "Decode My Pattern & Next Step",
    "resultBadge": "STEP 2 • YOUR PROTECTIVE PATTERN REFRAME",
    "noteTitle": "My Imperfect 3-Minute Safe Step",
    "meterLabel": "Forward Momentum Clarity",
    "scriptTitle": "Compassionate Pattern-Interrupt Line",
    "stepsTitle": "3 Grounded Ways to Move Past Self-Sabotage",
    "stickyTitle": "Want to check your stress load behind hesitation?",
    "stickySub": "Take the free 2-min Stress Check & reset plan next",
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
    "title": "자기방해·미루기 보호 패턴 해독기 | DopaBrain",
    "metaDesc": "일이 잘 풀릴 때쯤 갑자기 미루거나 중요한 순간에 스스로 발목을 잡나요? 5가지 자기방해 보호 패턴을 비공개로 해독하고 안전한 다음 1걸음을 설계하세요.",
    "kicker": "자기방해 패턴 해독 · 보호 습관 전환",
    "heroTitle": "자기방해·미루기 보호 패턴 해독기",
    "heroLead": "일이 잘 풀릴 때쯤 갑자기 미루거나 중요한 순간에 스스로 발목을 잡나요? 5가지 자기방해 보호 패턴을 비공개로 해독하고 안전한 다음 1걸음을 설계하세요.",
    "chip1": "5가지 보호 루프",
    "chip2": "안전한 1걸음",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 현재 작동 중인 자기방해 신호 점검 (1 = 드묾, 5 = 강함)",
    "step1Title": "지금 나의 전진을 막고 있는 익숙한 자기방해 패턴은?",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
    "inputLabel": "선택: 완벽하지 않아도 지금 당장 3분 안에 끝낼 수 있는 작은 행동 (100% 로컬):",
    "ctaBtn": "내 패턴 해독 & 안전한 다음 행동 보기",
    "resultBadge": "2단계 • 자기방해 패턴 리프레임 플랜",
    "noteTitle": "불완전해도 괜찮은 나의 3분 실행",
    "meterLabel": "실행 추진 명료도",
    "scriptTitle": "패턴을 부드럽게 멈추는 한 문장",
    "stepsTitle": "자기방해를 넘어서는 3가지 현실적 전환",
    "stickyTitle": "미루기 뒤에 숨은 나의 스트레스 부하를 점검해 볼까요?",
    "stickySub": "무료 2분 스트레스 체크로 긴장도와 회복 루틴 확인",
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
    "title": "自我妨碍与拖延保护模式解码器 | DopaBrain",
    "heroTitle": "自我妨碍与拖延保护模式解码器",
    "heroLead": "每当目标快顺起来就突然没干劲，或临门一脚亲手制造阻力？在本地看懂 5 种“表面拆台、实则自保”的循环，安心迈出下一步。",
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
    "metaDesc": "事情刚开始变顺利就莫名踩刹车，或关键时刻自己拖垮进度？本地识别 5 种自我保护型妨碍循环，挑出安全可控的下一小步。",
    "kicker": "防御惯性解码 • 温柔破局",
    "chip1": "5 种保护循环",
    "chip2": "安全微小一步",
    "step1Badge": "第 1 步 • 察觉正在启动的自我妨碍信号（1 = 少见，5 = 明显）",
    "step1Title": "眼下主要是哪种“隐形刹车”拖慢了你的节奏？",
    "step1Sub": "回答与笔记 100% 仅存储在你的浏览器本地，绝不外泄。",
    "inputLabel": "选填：哪怕不够完美，我也能在 3 分钟内安全做完的小步骤（100% 本地）：",
    "ctaBtn": "解码我的模式与安全下一步",
    "resultBadge": "第 2 步 • 你的保护模式重构方案",
    "noteTitle": "我的不完美 3 分钟安全一步",
    "meterLabel": "前进推动清晰度",
    "scriptTitle": "温和中断旧循环的自我对话",
    "stepsTitle": "跨过自我妨碍的 3 个扎实转向",
    "stickyTitle": "想顺便测测犹豫背后的压力负载吗？",
    "stickySub": "打开免费 2 分钟压力测试获取恢复建议",
    "stickyBtn": "压力检测 →"
  },
  "ja": {
    "title": "自己妨害・先延ばし防衛パターン解読 | DopaBrain",
    "heroTitle": "自己妨害・先延ばしパターン解読",
    "heroLead": "目標が軌道に乗る直前に急にやる気が落ちたり、自分でハードルを上げていませんか？5つの自己防衛ループを責めずに解き、安全な次の一手を見つけましょう。",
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
    "metaDesc": "順調に進み始めた途端に失速したり大切な場面で自らブレーキをかけていませんか？5つの防衛ループをローカルで解読し安全な3分の次の一歩を選びます。",
    "kicker": "防衛習慣の解読 • やさしい軌道修正",
    "chip1": "5つの防衛ループ",
    "chip2": "安全な小さな一歩",
    "step1Badge": "STEP 1 • 働いている自己妨害サインを確認（1 = 稀、5 = 強い）",
    "step1Title": "今あなたの前進をそっと止めているおなじみのパターンは？",
    "step1Sub": "回答やメモはブラウザ内のみに保存され、外部には一切送信されません。",
    "inputLabel": "任意：不完全でも今から3分で安全に終えられる小さな行動（100% ローカル）：",
    "ctaBtn": "パターン解読＆安全ステップ作成",
    "resultBadge": "STEP 2 • 自己妨害のリフレーム計画",
    "noteTitle": "不完全でもOKな3分の安全行動",
    "meterLabel": "前進モメンタム明晰度",
    "scriptTitle": "古いブレーキを優しく止める一言",
    "stepsTitle": "自己妨害を超える 3 つの現実的シフト",
    "stickyTitle": "迷いの裏にあるストレス負荷もチェックしますか？",
    "stickySub": "無料2分のストレスチェック＆回復プランを見る",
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
    "title": "Decodificador de Patrones de Autosabotaje y Postergación | DopaBrain",
    "heroTitle": "Decodificador de Autosabotaje y Postergación",
    "heroLead": "¿Pierdes impulso justo cuando algo empieza a salir bien o buscas excusas antes de avanzar? Decodifica 5 bucles protectores en local y da un micro-paso seguro.",
    "metaDesc": "¿Te frenas justo cuando un objetivo empieza a ir bien o discutes antes de la cercanía? Decodifica 5 bucles protectores en local y elige un micro-paso seguro.",
    "kicker": "HÁBITOS PROTECTORES • DECODIFICADOR DE AUTOSABOTAJE",
    "chip1": "5 Bucles Protectores",
    "chip2": "Micro-Paso Seguro",
    "chip3": "100 % Privado (Local)",
    "step1Badge": "PASO 1 • DETECTA TUS SEÑALES DE AUTOSABOTAJE (1 = RARO, 5 = FUERTE)",
    "step1Title": "¿Qué bucle protector está frenando tu avance ahora mismo?",
    "step1Sub": "Tus respuestas quedan 100 % privadas en tu navegador; ningún dato sale de tu equipo.",
    "inputLabel": "Opcional: El micro-paso de 3 minutos que puedo hacer incluso sintiéndome imperfecto (100 % local):",
    "ctaBtn": "Decodificar Patrón y Siguiente Paso",
    "resultBadge": "PASO 2 • TU REENCUADRE DEL PATRÓN PROTECTOR",
    "noteTitle": "Mi Paso Seguro Imperfecto de 3 Minutos",
    "meterLabel": "Claridad de Impulso hacia Adelante",
    "scriptTitle": "Frase Compasiva para Cortar el Bucle",
    "stepsTitle": "3 Formas Serenas de Superar el Autosabotaje",
    "stickyTitle": "¿Quieres revisar la carga de estrés detrás de esta duda?",
    "stickySub": "Haz el Test gratuito de Estrés (2 min) y tu plan de reinicio",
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
    "title": "Decodificador de Padrões de Autossabotagem | DopaBrain",
    "heroTitle": "Decodificador de Autossabotagem e Procrastinação",
    "heroLead": "Perde o ritmo justo quando algo começa a funcionar bem? Decodifique 5 ciclos de autoproteção localmente e escolha um micropasso seguro para avançar.",
    "metaDesc": "Trava bem quando uma meta começa a dar certo ou cria atrito antes da proximidade? Decodifique 5 ciclos protetores localmente e escolha um micropasso seguro.",
    "kicker": "HÁBITOS PROTETORES • DECODIFICADOR DE AUTOSSABOTAGEM",
    "chip1": "5 Ciclos Protetores",
    "chip2": "Micropasso Seguro",
    "chip3": "100 % Privado (Local)",
    "step1Badge": "PASSO 1 • IDENTIFIQUE SEUS SINAIS ATIVOS (1 = RARO, 5 = FORTE)",
    "step1Title": "Qual ciclo protetor está desacelerando seu progresso agora?",
    "step1Sub": "Suas respostas ficam 100 % privadas no navegador; nenhum dado pessoal sai daqui.",
    "inputLabel": "Opcional: O passo de 3 minutos que consigo fazer mesmo sem me sentir perfeito (100 % local):",
    "ctaBtn": "Decodificar Padrão e Próximo Passo",
    "resultBadge": "PASSO 2 • REENQUADRAMENTO DO SEU PADRÃO PROTETOR",
    "noteTitle": "Meu Passo Seguro Imperfeito de 3 Minutos",
    "meterLabel": "Clareza de Impulso para Frente",
    "scriptTitle": "Frase Compassiva de Interrupção do Ciclo",
    "stepsTitle": "3 Maneiras Realistas de Atravessar a Autossabotagem",
    "stickyTitle": "Quer medir o estresse por trás da hesitação?",
    "stickySub": "Faça o Check-up de Estresse gratuito em 2 minutos",
    "stickyBtn": "Check Estresse →"
  },
  "de": {
    "title": "Selbstsabotage- & Prokrastinations-Decoder | DopaBrain",
    "heroTitle": "Selbstsabotage- & Prokrastinations-Decoder",
    "heroLead": "Du verlierst genau dann Schwung, wenn etwas gut anläuft, oder baust kurz vor knapp Hürden ein? Entschlüssle 5 Schutzmuster lokal und finde einen sicheren nächsten Schritt.",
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
    "metaDesc": "Ausbremsen, kurz bevor es richtig gut läuft? Entschlüssle 5 schützende Selbstsabotage-Schleifen lokal und wähle einen sicheren 3-Minuten-Mikroschritt.",
    "kicker": "SCHUTZMUSTER VERSTEHEN • SANFT WEITERGEHEN",
    "chip1": "5 Schutzschleifen",
    "chip2": "Sicherer Mikroschritt",
    "step1Badge": "SCHRITT 1 • AKTIVE SELBSTSABOTAGE-SIGNALE PRÜFEN (1 = SELTEN, 5 = STARK)",
    "step1Title": "Welche gewohnte Bremse verlangsamt deinen Fortschritt gerade am ehesten?",
    "step1Sub": "Alle Antworten bleiben zu 100 % privat und lokal in deinem Browser.",
    "inputLabel": "Optional: Der winzige 3-Minuten-Schritt, der auch unperfekt machbar ist (100 % lokal):",
    "ctaBtn": "Mein Muster entschlüsseln",
    "resultBadge": "SCHRITT 2 • DEIN SCHUTZMUSTER-REFRAMING",
    "noteTitle": "Mein unperfekter sicherer 3-Minuten-Schritt",
    "meterLabel": "Klarheit für Vorwärtsdrang",
    "scriptTitle": "Mitfühlender Satz zur Musterunterbrechung",
    "stepsTitle": "3 geerdete Wege aus der Selbstsabotage",
    "stickyTitle": "Stressbelastung hinter dem Zögern mitprüfen?",
    "stickySub": "Mache als Nächstes den kostenlosen 2-Min-Stresscheck",
    "stickyBtn": "Stresscheck →"
  },
  "fr": {
    "title": "Décodeur d’Auto-Sabotage & Procrastination | DopaBrain",
    "heroTitle": "Décodeur d’Auto-Sabotage & Procrastination",
    "heroLead": "Vous perdez soudain votre élan quand ça commence à réussir ou créez de la friction à la dernière minute ? Décodez 5 boucles défensives en local et avancez sans danger.",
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
    "metaDesc": "Freiner juste quand un projet décolle ? Décodez 5 boucles protectrices d’auto-sabotage en local et choisissez une micro-action sûre de 3 minutes.",
    "kicker": "HABITUDES PROTECTRICES • DÉCODEUR",
    "chip1": "5 boucles protectrices",
    "chip2": "Micro-pas sûr",
    "step1Badge": "ÉTAPE 1 • REPÉRER VOS SIGNAUX D’AUTO-SABOTAGE (1 = RARE, 5 = FORT)",
    "step1Title": "Quelle boucle protectrice freine votre progression en ce moment ?",
    "step1Sub": "Vos réponses restent 100 % locales dans votre navigateur, rien n’est transmis.",
    "inputLabel": "Optionnel : Le tout petit pas de 3 min faisable même imparfaitement (100 % local) :",
    "ctaBtn": "Décoder mon schéma & agir",
    "resultBadge": "ÉTAPE 2 • RECARDAGE DE VOTRE SCHÉMA PROTECTEUR",
    "noteTitle": "Mon petit pas sûr de 3 minutes",
    "meterLabel": "Clarté d’élan vers l’avant",
    "scriptTitle": "Phrase bienveillante pour couper le frein",
    "stepsTitle": "3 leviers concrets pour dépasser l’auto-sabotage",
    "stickyTitle": "Vérifier la charge de stress cachée derrière l’hésitation ?",
    "stickySub": "Passez le Test de Stress gratuit en 2 minutes",
    "stickyBtn": "Test Stress →"
  },
  "ru": {
    "title": "Декодер самосаботажа и прокрастинации | DopaBrain",
    "heroTitle": "Декодер самосаботажа и прокрастинации",
    "heroLead": "Разберите 5 защитных петель самосаботажа и выберите безопасный шаг на 3 минуты.",
    "back": "← Wellness Lab"
  },
  "hi": {
    "title": "सेल्फ-सैबोटाज पैटर्न डिकोडर | DopaBrain",
    "heroTitle": "सेल्फ-सैबोटाज पैटर्न डिकोडर",
    "heroLead": "5 सुरक्षात्मक टालमटोल लूप समझें और एक आसान 3-मिनट का पहला कदम चुनें।",
    "back": "← Wellness Lab"
  },
  "id": {
    "title": "Dekoder Pola Sabotase Diri & Menunda | DopaBrain",
    "heroTitle": "Dekoder Pola Sabotase Diri & Menunda",
    "heroLead": "Urai 5 pola sabotase diri yang protektif dan pilih langkah mikro aman 3 menit.",
    "back": "← Wellness Lab"
  },
  "tr": {
    "title": "Kendini Sabote Etme Kalıbı Çözücü | DopaBrain",
    "heroTitle": "Kendini Sabote Etme Kalıbı Çözücü",
    "heroLead": "5 koruyucu kendini sabote etme döngüsünü çözün ve güvenli 3 dakikalık adım seçin.",
    "back": "← Wellness Lab"
  }
};

  var AXES = [
  {
    "id": "upper_limit",
    "en": "Success Discomfort — Losing steam or creating friction right when things go well",
    "ko": "성공 직전 브레이크 — 잘 풀릴 때쯤 괜히 불안해져 속도를 늦춤",
    "zh": "顺利期踩刹车 — 一切刚走上正轨反而莫名不安、开始磨洋工或找茬",
    "ja": "上限ブレーキ — 順調に進み出した途端に落ち着かなくなりペースを落とす",
    "de": "Erfolgs-Unbehagen — Schwung verlieren, sobald es eigentlich gut läuft",
    "fr": "Plafond de confort — Ralentir ou créer du flou dès que les choses vont bien",
    "es": "Incomodidad ante el éxito — Perder fuerza o crear fricción justo cuando todo va bien",
    "pt": "Desconforto com o sucesso — Perder gás ou gerar atrito bem quando tudo vai bem"
  },
  {
    "id": "perfection_delay",
    "en": "Perfectionism Stall — Waiting for the \"ideal mood\" or plan until deadlines loom",
    "ko": "완벽주의 지연 — 완벽한 컨디션과 계획을 기다리다 시작을 놓침",
    "zh": "完美主义拖延 — 死等“绝佳状态或万全方案”，一直拖到死线压头",
    "ja": "完璧主義の先送り — 「理想の気分・完璧な計画」を待ち続けて締切直前になる",
    "de": "Perfektionismus-Stau — Auf die „ideale Stimmung“ warten, bis Fristen drängen",
    "fr": "Attente du parfait — Repousser faute de conditions parfaites jusqu’à l’urgence",
    "es": "Freno perfeccionista — Esperar el «ánimo ideal» o plan perfecto hasta rozar la fecha límite",
    "pt": "Trava perfeccionista — Esperar o «clima ideal» ou plano perfeito até o prazo apertar"
  },
  {
    "id": "self_handicap",
    "en": "Last-Minute Self-Handicapping — Leaving too little time so failure feels safer",
    "ko": "막판 자충수 — 실패의 상처를 피하려 일부러 시간을 촉박하게 남김",
    "zh": "故意留短时间 — 临近截止才动手，这样哪怕失败也有“只是时间不够”作盾牌",
    "ja": "時間不足の自己ハンデ — 失敗の傷を避けるため無意識にギリギリまで残す",
    "de": "Spätes Selbst-Handicap — Zu wenig Zeit lassen, damit Scheitern harmloser wirkt",
    "fr": "Auto-handicap final — Garder trop peu de temps pour protéger son ego en cas d’échec",
    "es": "Autolimitación de último minuto — Dejar poco tiempo para que fallar duela menos",
    "pt": "Autolimitação de última hora — Deixar pouco tempo para que o erro pareça menos pessoal"
  },
  {
    "id": "novelty_escape",
    "en": "Shiny-Object Detour — Starting a brand-new project whenever the current one gets hard",
    "ko": "새 프로젝트 도피 — 현재 일이 까다로워지면 새로운 아이디어로 시선 회피",
    "zh": "新点子逃生舱 — 原项目一到攻坚难点，立刻兴奋地开辟新坑",
    "ja": "新企画への逃避 — 今の課題が難しくなると真新しいアイデアへ飛びつく",
    "de": "Glanzobjekt-Umweg — Sobald das aktuelle Projekt zäh wird, etwas Neues starten",
    "fr": "Fuite vers la nouveauté — Lancer un projet neuf dès que l’actuel devient exigeant",
    "es": "Desvío hacia lo nuevo — Empezar otro proyecto brillante en cuanto el actual se complica",
    "pt": "Fuga para a novidade — Começar um projeto novo sempre que o atual fica difícil"
  },
  {
    "id": "harsh_self_talk",
    "en": "Shame Spiral After Slip — Turning one small missed day into \"I ruined everything\"",
    "ko": "실수 후 자책 루프 — 하루 놓친 것을 전체 포기로 확대 해석함",
    "zh": "失误全盘否定 — 漏掉一天习惯就自暴自弃认定“彻底毁了”",
    "ja": "1回のミスで全否定 — 1日抜けただけで「もう全部台無しだ」と諦める",
    "de": "Scham nach Ausrutscher — Einen verpassten Tag als „alles ruiniert“ bewerten",
    "fr": "Tout-ou-rien punitif — Transformer un petit écart en « j’ai tout gâché »",
    "es": "Espiral de culpa tras un tropiezo — Convertir un día flojo en «ya lo arruiné todo»",
    "pt": "Espiral de vergonha após deslize — Transformar um dia falho em «estraguei tudo»"
  }
];

  var TIERS = {
  "low": {
    "en": {
      "T": "Strong Protective Loop Active — Treat Resistance as Safety-Seeking, Not Laziness",
      "D": "Self-sabotage usually protects you from judgment, visibility, or disappointment. Lowering the stakes to a messy 3-minute draft lets your nervous system stay calm while moving forward.",
      "S": "\"This hesitation is an old safety habit, not a verdict on my ability. I can take one tiny, imperfect step safely right now.\"",
      "L": [
        "Name the fear neutrally (\"Part of me worries this won’t be good enough\") instead of attacking yourself.",
        "Set a 3-minute timer to produce an intentionally ugly rough version—zero editing allowed.",
        "Celebrate showing up once rather than demanding a flawless streak."
      ]
    },
    "ko": {
      "T": "강한 보호 루프 작동 중 — 게으름이 아니라 상처를 피하려는 방어입니다",
      "D": "자기방해는 대개 평가·실패·실망의 아픔을 피하려는 뇌의 보호 전략입니다. 기준을 3분짜리 거친 초안으로 낮추면 저항이 빠르게 줄어듭니다.",
      "S": "\"이 망설임은 능력 부족이 아니라 오래된 보호 습관이야. 지금 당장 완벽하지 않은 3분짜리 첫걸음만 안전하게 내디딜게.\"",
      "L": [
        "자책 대신 두려움을 객관적으로 이름 붙여주세요(\"완벽하지 않을까 걱정되는구나\").",
        "3분 타이머를 켜고 수정 금지 규칙으로 일부러 투박한 초안만 만드세요.",
        "완벽한 연속 기록보다 오늘 1번 다시 시작한 사실 자체를 인정해 주세요."
      ]
    },
    "zh": {
      "T": "高强度自我保护循环 — 把抗拒当成安全防御，而非懒惰本性",
      "D": "自我妨碍多半是为了保护你免受评价、过度曝光或失望痛感。把要求降到一份“坦然允许粗糙的 3 分钟草稿”，神经系统放松下来反而推进得更快。",
      "S": "“这份犹豫不过是旧日求稳的小习惯，不代表我能力不够。我现在可以安全迈出粗糙的 3 分钟第一步。”",
      "L": [
        "中性给担忧命名（“我心里有一部分担心做不好”），停止自我攻击。",
        "定好 3 分钟计时，故意写出一份粗糙无比的草稿——不准一边写一边删改。",
        "为今天“重新坐下启动了一次”喝彩，而不是非要苛求完美连胜纪录。"
      ]
    },
    "ja": {
      "T": "強い防衛ループ作動中 — 怠慢ではなく「傷を避ける安全装置」として扱おう",
      "D": "自己妨害の多くは、批判・目立ちすぎ・失望から心を守る防衛策です。基準を「雑でOKな3分下書き」に下げるほど、安心したまま前に進めます。",
      "S": "「この迷いは昔の防衛癖であって私の能力への判決じゃない。今は不完全な3分だけ安全に進める。」",
      "L": [
        "自分を責める代わりに不安にそっと名前をつける（「失敗が怖いんだな」）。",
        "3分タイマーをセットし、あえて荒削りな下書きだけを作る（修正禁止）。",
        "完璧な連続記録ではなく「今日1回また始められたこと」自体を認める。"
      ]
    },
    "de": {
      "T": "Starke Schutzschleife aktiv — Widerstand als Sicherheitssignal sehen, nicht Faulheit",
      "D": "Selbstsabotage schützt meist vor Bewertung, Sichtbarkeit oder Enttäuschung. Senkst du die Latte auf 3 unperfekte Minuten, bleibt dein Nervensystem ruhig.",
      "S": "„Dieses Zögern ist nur ein altes Schutzmuster, kein Urteil über meine Fähigkeit. Ich gehe jetzt sicher einen winzigen Schritt.“",
      "L": [
        "Benenne die Angst neutral („Ein Teil von mir sorgt sich um Kritik“) statt dich anzugreifen.",
        "Stelle einen 3-Min-Timer für einen bewusst hässlichen Rohentwurf – Editierverbot.",
        "Feiere das eine Erscheinen heute statt eine makellose Serie zu verlangen."
      ]
    },
    "fr": {
      "T": "Forte boucle défensive active — Voyez la résistance comme protection, pas paresse",
      "D": "L’auto-sabotage protège souvent du jugement, de l’exposition ou de la déception. Ramener l’objectif à un brouillon imparfait de 3 min calme le système nerveux tout en avançant.",
      "S": "« Cette hésitation est une vieille habitude de prudence, pas un verdict sur ma valeur. Je peux faire un petit pas imparfait sans risque. »",
      "L": [
        "Nommez la peur sans jugement (« Une part de moi craint de ne pas être à la hauteur »).",
        "Lancez 3 minutes de brouillon volontairement imparfait — zéro retouche.",
        "Célébrez le fait d’avoir démarré une fois plutôt qu’une série sans faute."
      ]
    },
    "es": {
      "T": "Bucle protector activo — Lee la resistencia como búsqueda de seguridad, no pereza",
      "D": "El autosabotaje suele protegerte del juicio, la exposición o la decepción. Bajar la apuesta a un borrador feo de 3 minutos mantiene tu sistema nervioso tranquilo mientras avanzas.",
      "S": "«Esta duda es un hábito antiguo de protección, no un veredicto sobre mi capacidad. Puedo dar un paso diminuto e imperfecto ahora mismo.»",
      "L": [
        "Nombra el miedo sin juzgarte (\"Una parte de mí teme que no quede bastante bien\") en vez de criticarte.",
        "Pon un temporizador de 3 minutos para hacer una versión en bruto a propósito — cero edición.",
        "Celebra haber aparecido hoy en vez de exigir una racha perfecta."
      ]
    },
    "pt": {
      "T": "Ciclo protetor ativo — Leia a resistência como busca de segurança, não preguiça",
      "D": "A autossabotagem costuma proteger você de julgamento, exposição ou decepção. Baixar a régua para um rascunho cru de 3 minutos acalma o sistema nervoso enquanto avança.",
      "S": "«Essa hesitação é um hábito antigo de segurança, não uma sentença sobre minha capacidade. Posso dar um passo pequeno e imperfeito agora.»",
      "L": [
        "Nomeie o medo de forma neutra (\"Parte de mim teme não ser suficiente\") em vez de se atacar.",
        "Marque 3 minutos para produzir um rascunho intencionalmente feio — sem editar nada.",
        "Comemore ter comparecido hoje em vez de exigir uma sequência impecável."
      ]
    }
  },
  "mid": {
    "en": {
      "T": "Mild Friction Loop — Shrink the First Step and Remove Excuse Paths",
      "D": "You have clear direction, with occasional perfectionist stalls. Defining a tiny visible milestone breaks the loop before procrastination grows.",
      "S": "\"Progress beats polish; version 0.1 is the only gate to version 1.0.\"",
      "L": [
        "Split the avoided task into a 5-minute opener with a clear finish line.",
        "Remove one escape tab or app before starting the timer.",
        "Check in with yourself kindly after finishing the first 5 minutes."
      ]
    },
    "ko": {
      "T": "중간 수준 저항 루프 — 첫 단추만 작게 줄이면 바로 풀립니다",
      "D": "방향은 분명하지만 가끔 완벽주의적 주저가 끼어듭니다. 눈에 보이는 아주 작은 첫 마일스톤을 정하면 금세 궤도에 오릅니다.",
      "S": "\"완성도보다 전진이 먼저야. 0.1 버전이 있어야 1.0 버전도 만들 수 있어.\"",
      "L": [
        "미루고 있는 일을 끝이 명확한 5분짜리 첫 단계로 쪼개세요.",
        "타이머를 누르기 전 도피용 탭이나 앱 1개만 먼저 닫아두세요.",
        "5분을 마친 뒤 스스로에게 짧고 따뜻한 격려를 건네세요."
      ]
    },
    "zh": {
      "T": "轻度摩擦循环 — 把开局动作压小并关掉借口逃生口",
      "D": "你的方向清楚，只是偶尔冒出完美主义拖延。先设一个微小可见的开篇里程碑，就能在拖延发酵前打破惯性。",
      "S": "“前进胜过润色；只有先把 0.1 版写出来，后面才有 1.0 版。”",
      "L": [
        "把正在回避的事拆成 5 分钟有明确截止线的开篇一步。",
        "按下计时前先把 1 个常逃去的标签页或应用关掉。",
        "跑完头 5 分钟后温和给自己点个赞再决定下一步。"
      ]
    },
    "ja": {
      "T": "軽度の摩擦ループ — 最初の一歩を小さくし逃げ道を塞ごう",
      "D": "方向性は見えているものの完璧主義の足踏みが少し出ています。小さな最初の節目を作れば先延ばしが膨らむ前に抜けられます。",
      "S": "「磨き上げより前進が先。バージョン0.1があってこそ1.0へ進める。」",
      "L": [
        "避けている作業を「終わりが見える5分間の入り口」に切り分ける。",
        "タイマーを押す前に逃げ込みやすいタブやアプリを1つ閉じる。",
        "最初の5分を終えたら自分に温かいねぎらいをかけて次を決める。"
      ]
    },
    "de": {
      "T": "Leichte Reibungsschleife — Startschritt verkleinern & Ausreden kappen",
      "D": "Deine Richtung steht, nur gelegentliches Perfektions-Zögern bremst. Ein winziger sichtbarer Start-Meilenstein durchbricht die Schleife früh.",
      "S": "„Fortschritt schlägt Feinschliff; Version 0.1 ist das einzige Tor zu Version 1.0.“",
      "L": [
        "Teile die vermiedene Aufgabe in einen klaren 5-Minuten-Einstieg mit Endpunkt.",
        "Schließe vor Timerstart einen typischen Flucht-Tab oder eine Ablenk-App.",
        "Begegne dir nach den ersten 5 Minuten freundlich und anerkennend."
      ]
    },
    "fr": {
      "T": "Friction modérée — Réduisez l’amorce et coupez les échappatoires",
      "D": "Votre cap est clair avec quelques pauses perfectionnistes. Un micro-jalon visible coupe court à la procrastination avant qu’elle ne s’installe.",
      "S": "« Avancer bat peaufiner ; la version 0.1 est l’unique porte vers la version 1.0. »",
      "L": [
        "Découpez la tâche évitée en une ouverture de 5 minutes au point d’arrêt net.",
        "Fermez un onglet ou appli de fuite avant de lancer le minuteur.",
        "Validez avec douceur les 5 premières minutes accomplies."
      ]
    },
    "es": {
      "T": "Bucle de fricción leve — Reduce el primer paso y corta vías de escape",
      "D": "Tienes dirección clara con pausas perfeccionistas puntuales. Definir un pequeño hito visible rompe el ciclo antes de que crezca la postergación.",
      "S": "«El avance vence al pulido; la versión 0.1 es la única puerta hacia la 1.0.»",
      "L": [
        "Parte la tarea evitada en una apertura de 5 minutos con meta clara.",
        "Cierra una pestaña o app de escape antes de encender el temporizador.",
        "Reconócete con amabilidad al completar esos primeros 5 minutos."
      ]
    },
    "pt": {
      "T": "Ciclo leve de atrito — Encolha o passo inicial e feche rotas de fuga",
      "D": "Você tem direção clara, com travas perfeccionistas pontuais. Definir um marco pequeno e visível quebra o ciclo antes que a procrastinação cresça.",
      "S": "«Progresso vence polimento; a versão 0.1 é a única porta para a versão 1.0.»",
      "L": [
        "Divida a tarefa evitada em uma abertura de 5 minutos com chegada visível.",
        "Feche uma aba ou aplicativo de fuga antes de iniciar o timer.",
        "Trate-se com gentileza ao concluir os primeiros 5 minutos."
      ]
    }
  },
  "high": {
    "en": {
      "T": "High Self-Trust & Follow-Through — Guard Against All-or-Nothing Thinking",
      "D": "Your actions align well with your goals right now. Keep treating minor off-days as normal data rather than reasons to abandon momentum.",
      "S": "\"I keep small promises to myself calmly, one day at a time.\"",
      "L": [
        "Pick one meaningful milestone to ship this week without over-polishing.",
        "Keep a quick \"proof log\" of finished small wins to counter doubt later.",
        "Rest intentionally after finishing so progress feels rewarding, not punishing."
      ]
    },
    "ko": {
      "T": "안정적인 자기 신뢰 상태 — 흑백논리만 경계하며 꾸준히 나아가세요",
      "D": "목표와 행동이 잘 맞물려 있습니다. 가끔 찾아오는 저조한 날도 포기의 이유가 아닌 자연스러운 리듬으로 받아들이세요.",
      "S": "\"나와의 작은 약속을 무리 없이 차분하게 하루씩 이어가고 있어.\"",
      "L": [
        "이번 주 과도한 수정 없이 완료할 의미 있는 마일스톤 1개를 확정하세요.",
        "작은 완수 기록을 짧게 남겨두어 나중에 의심이 들 때 근거로 삼으세요.",
        "완수 후에는 충분히 쉬어주어 성취가 부담이 아닌 보상으로 느껴지게 하세요."
      ]
    },
    "zh": {
      "T": "高自我信任与兑现力 — 只需留神“非黑即白”极端思维",
      "D": "你的行动与目标当前协调稳健。继续把状态低落的日子视作平常波动，而不是推倒重来的借口。",
      "S": "“我能一天一步平静而稳妥地兑现对自己的小承诺。”",
      "L": [
        "这周挑 1 个有意义的阶段成果按期发布，不要过度反复润色。",
        "保留一份简短的“完成小事清单”作为日后自我怀疑时的真实反证。",
        "完成后踏实休息，让大脑把进步和奖赏感而不是压榨绑定在一起。"
      ]
    },
    "ja": {
      "T": "高い自己信頼と実行力 — 全か無か思考だけ気をつけて進もう",
      "D": "目標と行動がよく噛み合っています。調子が上がらない日があっても諦める理由ではなく自然なデータとして受け止め続けましょう。",
      "S": "「自分との小さな約束を、焦らず落ち着いて一日ずつ守り続けられる。」",
      "L": [
        "今週、過度な磨き上げをせず世に出す意味のある節目1つを決める。",
        "後から迷いが出たときの根拠になる小さな「達成ログ」をメモに残す。",
        "達成後はしっかり休み、前進が負担ではなく報酬に感じられるようにする。"
      ]
    },
    "de": {
      "T": "Hohes Selbstvertrauen — Nur auf Alles-oder-Nichts-Denken achten",
      "D": "Handeln und Ziele greifen gut ineinander. Sieh schwächere Tage weiter als normale Datenpunkte statt als Grund aufzugeben.",
      "S": "„Ich halte kleine Versprechen an mich selbst ruhig, Tag für Tag.“",
      "L": [
        "Schließe diese Woche einen sinnvollen Meilenstein ab, ohne ihn totzuoptimieren.",
        "Führe ein kurzes „Beweis-Log“ kleiner Erfolge gegen spätere Selbstzweifel.",
        "Gönne dir nach Abschluss bewusste Pause, damit Fortschritt Freude bleibt."
      ]
    },
    "fr": {
      "T": "Forte confiance d’exécution — Gardez simplement l’esprit souple",
      "D": "Vos actes suivent bien vos objectifs. Continuez de voir un jour moins efficace comme une donnée normale plutôt qu’une raison d’abandonner.",
      "S": "« Je tiens calmement mes petites promesses envers moi-même, un jour après l’autre. »",
      "L": [
        "Finalisez un jalon concret cette semaine sans sur-peaufiner.",
        "Gardez un mini carnet de petites victoires prouvées contre le doute futur.",
        "Reposez-vous volontairement après coup pour associer progrès et plaisir."
      ]
    },
    "es": {
      "T": "Alta autoconfianza y constancia — Cuídate del pensamiento todo o nada",
      "D": "Tus acciones están alineadas con tus metas hoy. Trata los días flojos como datos normales, nunca como motivo para abandonar tu impulso.",
      "S": "«Cumplo pequeñas promesas conmigo mismo con serenidad, un día a la vez.»",
      "L": [
        "Elige un hito valioso para entregar esta semana sin pulirlo de más.",
        "Guarda una breve lista de logros terminados para contrarrestar futuras dudas.",
        "Descansa de verdad al concluir para que avanzar se sienta gratificante."
      ]
    },
    "pt": {
      "T": "Alta autoconfiança e entrega — Vigie o pensamento tudo-ou-nada",
      "D": "Suas ações estão alinhadas às suas metas agora. Continue tratando dias mais fracos como dados normais, não como motivo para desistir.",
      "S": "«Cumpro pequenas promessas comigo com tranquilidade, um dia de cada vez.»",
      "L": [
        "Escolha um marco significativo para entregar esta semana sem lapidar em excesso.",
        "Anote pequenas vitórias concluídas para rebater dúvidas futuras.",
        "Descanse de verdade ao finalizar para que progredir pareça recompensador."
      ]
    }
  }
};

  var STORAGE_KEY = "dopabrain_self_sabotage_v1";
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
      window.gtag('event', "self_sabotage_complete", {
        tool_slug: "self-sabotage-pattern-decoder",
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
      var shareUrl = "https://dopabrain.com/portal/tools/self-sabotage-pattern-decoder.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
      }
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute();
      var tObj = pickTier(res.tier);
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "self-sabotage-pattern-decoder",
        filename: "dopabrain-self-sabotage-pattern-decoder-card.png",
        badge: t('kicker'),
        headline: tObj.T,
        subtitle: t('meterLabel') + ': ' + res.pct + '%',
        metrics: [
          { label: t('cardIdxLabel') || 'Index', value: res.pct + '%' },
          { label: t('cardModeLabel') || 'Mode', value: res.band.toUpperCase() }
        ],
        quote: tObj.S,
        accent: "#a855f7",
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
