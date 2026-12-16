/* 90-Second Nervous System Reset Timer & Arousal Planner */
(function () {
  'use strict';
  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "90-Second Nervous System Reset Timer & Arousal Planner | DopaBrain",
    "skip": "Skip to Tool",
    "back": "← Mental Wellness Lab",
    "langLabel": "Language:",
    "kicker": "SOMATIC REGULATION • 90-SECOND PHYSIOLOGICAL SIGH",
    "heroTitle": "90-Second Nervous System Reset Timer & Arousal Planner",
    "heroLead": "When heart rate or jaw tension spikes, cognitive reframing fails until physiology settles first. Start the 90-second double-inhale pacer or rate your activation below.",
    "chip1": "90s Live Pacer",
    "chip2": "1080×1920 Calm Card",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • RATE BODY ACTIVATION RIGHT NOW (1 = CALM, 5 = HIGH SPIKE)",
    "step1Title": "How activated is your nervous system in this moment?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: Name 1 sensory ground around you right now (e.g., warm mug, chair back):",
    "ctaBtn": "Generate My Regulation Protocol",
    "resetBtn": "Reset",
    "resultBadge": "STEP 2 • YOUR AUTONOMIC RESET PRESCRIPTION",
    "noteTitle": "Your Private Local Note",
    "meterLabel": "Sympathetic Activation Load",
    "scriptTitle": "Body-First Reset Cue",
    "stepsTitle": "Your Next 3 Somatic Steps",
    "storyBtn": "Save 1080×1920 Calm Card (PNG)",
    "copyBtn": "Copy Protocol",
    "shareBtn": "Challenge a Friend",
    "faqTitle": "Frequently Asked Questions",
    "refTitle": "Psychological Frameworks & References",
    "discTitle": "Editorial Self-Reflection Disclaimer:",
    "discText": "This interactive workspace is an educational self-reflection tool, not clinical diagnosis or medical treatment.",
    "privacy": "Privacy Policy",
    "terms": "Terms",
    "stickyTitle": "Often feel easily overstimulated by noise, crowds, or rush?",
    "stickySub": "Take the free Highly Sensitive Person (HSP) Self-Test",
    "stickyBtn": "HSP Test →",
    "metaDesc": "Down-regulate sympathetic stress spikes in 90 seconds using a live physiological sigh pacer and browser-local vagal regulation plan.",
    "copied": "Protocol copied!",
    "shared": "Reset link copied!",
    "savedCard": "Calm Card saved!"
  },
  "ko": {
    "chip3": "100% 로컬 비공개",
    "skip": "도구 본문으로 이동",
    "back": "← 멘탈 웰니스 랩",
    "langLabel": "언어:",
    "resetBtn": "초기화",
    "copyBtn": "가이드 복사",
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
    "metaDesc": "심장 박동이나 턱 긴장이 치솟을 때 90초 생리적 한숨 페이서와 로컬 자율신경 진정 프로토콜로 교감신경 흥분을 빠르게 가라앉히세요.",
    "kicker": "신체 기반 조절 • 90초 생리적 한숨",
    "heroLead": "심장이 뛰고 어깨가 솟은 상태에서는 머리 속 다짐이 잘 먹히지 않습니다. 먼저 90초 2단 들숨 페이서로 몸의 긴장을 낮추고 내 상태를 점검해 보세요.",
    "chip1": "90초 실시간 페이서",
    "chip2": "1080×1920 진정 카드",
    "step1Badge": "1단계 • 지금 내 몸의 각성도 체크 (1 = 평온, 5 = 강한 긴장)",
    "step1Title": "지금 이 순간 내 신경계는 얼마나 활성화되어 있나요?",
    "inputLabel": "선택: 지금 내 주변에서 만지거나 볼 수 있는 감각 1가지 (예: 따뜻한 머그컵, 등받이):",
    "resultBadge": "2단계 • 내 맞춤 자율신경 리셋 처방",
    "scriptTitle": "몸 먼저 진정시키는 한 줄 신호",
    "stepsTitle": "지금 바로 따라하는 신체 안정 3단계",
    "stickyTitle": "소음·인파·서두르는 분위기에 금방 지치거나 예민해지시나요?",
    "stickySub": "무료 초민감자(HSP) 자가 테스트로 내 감각 민감도 확인하기",
    "stickyBtn": "HSP 테스트 →",
    "title": "90초 자율신경 리셋 타이머 & 생리적 한숨 플래너 | DopaBrain",
    "heroTitle": "90초 자율신경 리셋 타이머 — 두 번 들이마시고 길게 내쉬기",
    "ctaBtn": "내 신경계 진정 프로토콜 보기",
    "meterLabel": "교감신경 각성 부하도",
    "storyBtn": "1080×1920 진정 카드 저장 (PNG)"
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
    "title": "90秒 自律神経リセットタイマー｜生理的ため息ペース配分 | DopaBrain",
    "heroTitle": "90秒 自律神経リセットタイマー（生理的ため息）",
    "ctaBtn": "リセット手順を生成",
    "meterLabel": "交感神経負荷スコア",
    "storyBtn": "1080×1920 カード保存 (PNG)",
    "metaDesc": "動悸や顎の力みが急上昇したとき、90秒の「生理的ため息」ライブペーサーと自律神経リセット計画で素早く副交感神経へ切り替えます。",
    "kicker": "ソマティック調整 • 90秒 生理的ため息",
    "heroLead": "心拍が上がった状態では頭で考え直そうとしてもうまくいきません。まず2回吸って長く吐く90秒呼吸で身体から落ち着けましょう。",
    "chip1": "90秒ライブペーサー",
    "chip2": "1080×1920 カード",
    "step1Badge": "STEP 1 • 今この瞬間の身体の覚醒度（1 = 穏やか, 5 = 強い緊張）",
    "step1Title": "いま自律神経はどのくらい高ぶっていますか？",
    "inputLabel": "任意：今そばにある安心できる感覚アンカー1つ（例：温かいマグ、椅子の背）：",
    "resultBadge": "STEP 2 • あなた向けの自律神経リセット処方",
    "scriptTitle": "身体から先に落ち着かせるワンフレーズ",
    "stepsTitle": "今すぐできる身体リセット3ステップ",
    "stickyTitle": "騒音・人混み・慌ただしさで疲れやすいタイプですか？",
    "stickySub": "無料の HSP 気質セルフ診断で感覚の傾向を知る",
    "stickyBtn": "HSPテスト →"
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
    "title": "90 秒神经系统生理叹息重置计时器 | DopaBrain",
    "heroTitle": "90 秒自律神经平静计时器 — 双吸长呼快速降噪",
    "ctaBtn": "生成即时调节方案",
    "meterLabel": "交感神经负荷",
    "storyBtn": "保存 1080×1920 平静卡",
    "metaDesc": "当心跳加速或下颌紧绷时，用90秒双吸长呼「生理性叹息」引导与本地调节计划，快速安抚交感神经高唤醒。",
    "kicker": "躯体调节 • 90秒生理叹息",
    "heroLead": "当心率飙升、肩膀僵硬时，靠讲道理安抚自己往往无效。先用90秒双吸慢呼降低生理唤醒，再评估当下负荷。",
    "chip1": "90秒实时引导",
    "chip2": "1080×1920 平静卡",
    "step1Badge": "STEP 1 • 评估此刻躯体激活度（1 = 平稳，5 = 高度紧绷）",
    "step1Title": "此时此刻，你的神经系统激活程度有多高？",
    "inputLabel": "选填：此时身边能触碰或看到的一个安全感锚点（如温水杯、椅背）：",
    "resultBadge": "STEP 2 • 专属自主神经平稳方案",
    "scriptTitle": "先稳住身体的即时提醒句",
    "stepsTitle": "接下来的 3 个躯体安抚步骤",
    "stickyTitle": "平时容易被噪音、人群或急促节奏过度刺激吗？",
    "stickySub": "用免费高敏感人群（HSP）自测了解你的感官边界",
    "stickyBtn": "HSP 测试 →"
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
    "title": "Temporizador de Calma Nerviosa (90 Segundos) | DopaBrain",
    "heroTitle": "Reset del Sistema Nervioso en 90s",
    "ctaBtn": "Generar Plan Somático",
    "meterLabel": "Carga de Activación",
    "storyBtn": "Guardar Tarjeta PNG",
    "metaDesc": "Reduce picos de estrés simpático en 90 segundos con un guía de suspiro fisiológico en vivo y plan local de regulación vagal.",
    "kicker": "REGULACIÓN SOMÁTICA • SUSPIRO FISIOLÓGICO 90s",
    "heroLead": "Con el pulso acelerado, razonar falla hasta que el cuerpo se calma. Inicia el guía de doble inhalación de 90s y evalúa tu activación abajo.",
    "chip1": "Guía en Vivo 90s",
    "chip2": "Tarjeta Calma 1080×1920",
    "step1Badge": "PASO 1 • MIDE TU ACTIVACIÓN CORPORAL (1 = CALMA, 5 = PICO ALTO)",
    "step1Title": "¿Qué tan activado está tu sistema nervioso en este instante?",
    "inputLabel": "Opcional: 1 apoyo sensorial cercano ahora (taza tibia, respaldo):",
    "resultBadge": "PASO 2 • TU PROTOCOLO DE RESET AUTONÓMICO",
    "scriptTitle": "Señal corporal de calma inmediata",
    "stepsTitle": "Tus próximos 3 pasos somáticos",
    "stickyTitle": "¿Te sobrecargan rápido el ruido, multitudes o prisas?",
    "stickySub": "Haz el Test gratuito de Persona Altamente Sensible (PAS)",
    "stickyBtn": "Test PAS →"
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
    "title": "Temporizador de Reset do Sistema Nervoso (90s) | DopaBrain",
    "heroTitle": "Reset Somático em 90 Segundos",
    "ctaBtn": "Gerar Protocolo de Calma",
    "meterLabel": "Carga Simpática",
    "storyBtn": "Salvar Card PNG",
    "metaDesc": "Reduza picos de estresse em 90 segundos com o guia ao vivo de suspiro fisiológico e plano local de regulação vagal.",
    "kicker": "REGULAÇÃO SOMÁTICA • SUSPIRO FISIOLÓGICO 90s",
    "heroLead": "Quando o coração dispara, argumentos não funcionam antes do corpo acalmar. Use o guia de 90s abaixo e avalie sua ativação.",
    "chip1": "Guia ao Vivo 90s",
    "chip2": "Card Calma 1080×1920",
    "step1Badge": "PASSO 1 • AVALIE A ATIVAÇÃO FÍSICA AGORA (1 = CALMO, 5 = PICO)",
    "step1Title": "Quão ativado está seu sistema nervoso neste momento?",
    "inputLabel": "Opcional: 1 apoio sensorial próximo agora (caneca morna, cadeira):",
    "resultBadge": "PASSO 2 • SEU PROTOCOLO DE RESET AUTONÔMICO",
    "scriptTitle": "Sinal de calma focado no corpo",
    "stepsTitle": "Seus próximos 3 passos somáticos",
    "stickyTitle": "Costuma se sobrecarregar fácil com barulho ou multidões?",
    "stickySub": "Faça o Teste gratuito para Pessoas Altamente Sensíveis",
    "stickyBtn": "Teste PAS →"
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
    "title": "90-Sekunden-Nervensystem-Reset & Atem-Timer | DopaBrain",
    "heroTitle": "90-Sekunden Vagus-Reset-Timer",
    "ctaBtn": "Regulationsplan erstellen",
    "meterLabel": "Stress-Aktivierungsgrad",
    "storyBtn": "1080×1920 Karte speichern",
    "metaDesc": "Beruhige sympathische Stress-Spitzen in 90 Sekunden mit Live-Atempacer (Physiologischer Seufzer) und lokalem Vagus-Reset-Plan.",
    "kicker": "SOMATISCHE REGULATION • 90-SEKUNDEN-SEUFZER",
    "heroLead": "Bei hohem Puls greifen rationale Gedanken erst, wenn der Körper herunterfährt. Starte den 90s-Pacer oder bewerte deine Anspannung.",
    "chip1": "90s Live-Pacer",
    "chip2": "1080×1920 Ruhe-Karte",
    "step1Badge": "SCHRITT 1 • KÖRPER-AKTIVIERUNG JETZT (1 = RUHIG, 5 = STARK)",
    "step1Title": "Wie stark aktiviert ist dein Nervensystem in diesem Moment?",
    "inputLabel": "Optional: 1 sinnlicher Bodenanker neben dir (z. B. warme Tasse):",
    "resultBadge": "SCHRITT 2 • DEIN AUTONOMES RESET-PROTOKOLL",
    "scriptTitle": "Körper-Anker für sofortige Beruhigung",
    "stepsTitle": "Deine nächsten 3 somatischen Schritte",
    "stickyTitle": "Bist du schnell überreizt durch Lärm, Menschenmengen oder Hektik?",
    "stickySub": "Mache den kostenlosen Test für Hochsensible (HSP)",
    "stickyBtn": "HSP-Test →"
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
    "title": "Minuteur Reset Système Nerveux 90s (Soupir Physiologique) | DopaBrain",
    "heroTitle": "Minuteur Reset Nerveux 90 Secondes",
    "ctaBtn": "Créer mon Protocole Calme",
    "meterLabel": "Charge Sympathique",
    "storyBtn": "Enregistrer la carte PNG",
    "metaDesc": "Calmez un pic de stress en 90 secondes grâce au guide de soupir physiologique en direct et au plan vagal 100 % local.",
    "kicker": "RÉGULATION SOMATIQUE • SOUPIR PHYSIOLOGIQUE 90s",
    "heroLead": "Quand le pouls s’accélère, raisonner échoue tant que le corps reste tendu. Lancez le guide 90s à double inspiration ci-dessous.",
    "chip1": "Guide 90s en Direct",
    "chip2": "Carte Calme 1080×1920",
    "step1Badge": "ÉTAPE 1 • MESUREZ VOTRE ACTIVATION (1 = CALME, 5 = PIC ÉLEVÉ)",
    "step1Title": "À quel point votre système nerveux est-il activé maintenant ?",
    "inputLabel": "Optionnel : 1 repère sensoriel près de vous (tasse chaude, dossier) :",
    "resultBadge": "ÉTAPE 2 • VOTRE PRESCRIPTION DE RESET AUTONOME",
    "scriptTitle": "Signal corporel d’apaisement prioritaire",
    "stepsTitle": "Vos 3 prochaines étapes somatiques",
    "stickyTitle": "Souvent saturé par le bruit, la foule ou la précipitation ?",
    "stickySub": "Faites le Test gratuit Hypersensibilité (HSP)",
    "stickyBtn": "Test HSP →"
  }
};
  var AXES = [
  {
    "id": "hr",
    "en": "Chest tightness, fast pulse, or shallow breathing (1-5)",
    "ko": "가슴 답답함, 빠른 심박, 얕은 호흡 (1-5)",
    "ja": "胸の圧迫感・浅い呼吸",
    "zh": "胸口发紧或呼吸变浅",
    "es": "Pulso rápido / respiración superficial",
    "pt": "Pulso rápido / respiração curta",
    "de": "Enge in der Brust / flacher Atem",
    "fr": "Pression thoracique / souffle court"
  },
  {
    "id": "jaw",
    "en": "Clenched jaw, raised shoulders, or restless legs (1-5)",
    "ko": "턱 힘주어짐, 어깨 솟음, 몸 긴장 (1-5)",
    "ja": "顎の食いしばり・肩の力み",
    "zh": "咬紧牙关或耸肩僵硬",
    "es": "Mandíbula apretada / hombros tensos",
    "pt": "Mandíbula rígida / ombros altos",
    "de": "Angespannter Kiefer / Schultern",
    "fr": "Mâchoire serrée / épaules hautes"
  },
  {
    "id": "sense",
    "en": "Sensory irritation from screens, noise, or bright lights (1-5)",
    "ko": "화면·소음·빛에 대한 감각 예민도 (1-5)",
    "ja": "光・音・画面への過敏",
    "zh": "对光线或声音异常烦躁",
    "es": "Irritación por luz o ruido",
    "pt": "Irritação com luz ou barulho",
    "de": "Reizüberflutung durch Licht/Lärm",
    "fr": "Surcharge lumineuse ou sonore"
  },
  {
    "id": "urgency",
    "en": "Sense that every email or task must be fixed THIS second (1-5)",
    "ko": "지금 당장 다 처리해야 할 것 같은 조급감 (1-5)",
    "ja": "今すぐ解決しなければという焦り",
    "zh": "觉得必须立刻回应所有的紧迫感",
    "es": "Urgencia mental exagerada",
    "pt": "Sensação de urgência extrema",
    "de": "Übertriebener Zeitdruck",
    "fr": "Sentiment d’urgence immédiate"
  },
  {
    "id": "fatigue",
    "en": "Tired-but-wired exhaustion beneath the agitation (1-5)",
    "ko": "피곤한데도 각성이 꺼지지 않는 지침 (1-5)",
    "ja": "疲れているのに神経が冴えている感覚",
    "zh": "精疲力竭却停不下来的亢奋",
    "es": "Agotamiento nervioso",
    "pt": "Exaustão com alerta alto",
    "de": "Erschöpft aber überdreht",
    "fr": "Épuisé mais hyper-éveillé"
  }
];
  var TIERS = {
  "low": {
    "enT": "Green Zone — Ventral Vagal Steadiness",
    "enD": "Baseline tone looks grounded. Two slow physiological sighs lock in clarity before deep work.",
    "enS": "\"Two slow double-inhales now, shoulders dropped 1 cm.\"",
    "enL": [
      "Do 2 rounds of the 90s timer before checking email.",
      "Savor warm drink without second-screen scrolling.",
      "Keep evening wind-down light 15% dimmer."
    ],
    "koT": "안정 존 — 부드러운 부교감 균형 상태",
    "koD": "신경계가 비교적 차분합니다. 2회 깊은 한숨으로 안정감을 굳히세요.",
    "koS": "“어깨 힘 1cm 빼고, 두 번 들이마신 뒤 길게 후 내쉬기.”",
    "koL": [
      "타이머 30초만 돌리며 눈·어깨 긴장 풀기",
      "화면 끄고 물 한 잔 천천히 마시기",
      "중요한 결정 전 10초 숨 고르기"
    ],
    "jaT": "安定ゾーン",
    "jaD": "ベースラインは落ち着いています。",
    "jaS": "「肩を1cm落として長い吐息。」",
    "jaL": [
      "2回の生理的ため息でリフレッシュ。"
    ],
    "zhT": "稳定区间 — 副交感神经平稳",
    "zhD": "当前节奏平稳，用两次生理叹息保持清明即可。",
    "zhS": "“肩膀下沉1厘米，做两次长呼气。”",
    "zhL": [
      "完成两轮双吸长呼。"
    ],
    "esT": "Zona Verde Tranquila",
    "esD": "Sistema regulado. Dos suspiros bastan.",
    "esS": "\"Hombros abajo y exhalación larga.\"",
    "esL": [
      "2 rondas de respiración suave."
    ],
    "ptT": "Zona Verde Estável",
    "ptD": "Sistema calmo; apenas sustente pausas.",
    "ptS": "\"Ombros baixos e expiração longa.\"",
    "ptL": [
      "Faça 2 respirações lentas."
    ],
    "deT": "Grüne Zone — Ruhiger Tonus",
    "deD": "Gute Basisruhe. Zwei bewusste Seufzer sichern Klarheit.",
    "deS": "„Schultern senken, doppelt einatmen, lang ausatmen.“",
    "deL": [
      "2 Runden im Timer vor Mails.",
      "Warmes Getränk ohne Zweitbildschirm."
    ],
    "frT": "Zone Verte — Tonus Calme",
    "frD": "État régulé. Deux soupirs suffisent.",
    "frS": "« Épaules basses, double inspiration, longue expiration. »",
    "frL": [
      "2 cycles de 90s avant d’ouvrir les messages."
    ]
  },
  "mid": {
    "enT": "Yellow Sympathetic Drift — Reset Before Replying",
    "enD": "Adrenaline is narrowing your perspective. Pause messages for 90 seconds so you do not overreact.",
    "enS": "\"Wait 90 seconds before responding; let lungs expand and pulse drop.\"",
    "enL": [
      "Run the 90s Sigh Timer right now—do NOT skip the slow exhale.",
      "Drop hands away from keyboard and press heels into floor.",
      "Defer non-urgent replies for 20 minutes cleanly."
    ],
    "koT": "황색 경고 — 교감신경 긴장 상승 중",
    "koD": "아드레날린이 올라 시야가 좁아지고 있습니다. 메신저 답장을 잠깐 멈추고 90초 호흡부터 실행하세요.",
    "koS": "“답장 누르기 전 딱 90초만 생리적 한숨 타이머 끝내고 생각하기.”",
    "koL": [
      "위 90초 타이머를 바로 켜서 길게 내쉬기 5회 완료",
      "손을 키보드에서 떼고 발바닥 바닥 감각 느끼기",
      "급하지 않은 연락 20분만 뒤로 미루기"
    ],
    "jaT": "黄色ゾーン — 交感神経上昇",
    "jaD": "返信前にまず90秒タイマーで呼吸を整えましょう。",
    "jaS": "「返信前に90秒、長い呼気。」",
    "jaL": [
      "90秒タイマーを1回完走する。",
      "キーボードから手を離す。"
    ],
    "zhT": "黄色警戒 — 交感神经升温中",
    "zhD": "先暂停回复消息 90 秒，用生理叹息把心率拉回安全线。",
    "zhS": "“先完成上方90秒双吸长呼，再看屏幕回复。”",
    "zhL": [
      "立刻运行一次 90 秒呼吸环。",
      "双脚踩稳地面放松下颌。"
    ],
    "esT": "Deriva Amarilla — Pausa de 90s",
    "esD": "Completa el temporizador antes de contestar.",
    "esS": "\"Espera 90s con exhalación larga.\"",
    "esL": [
      "Completa 1 ciclo completo de 90s."
    ],
    "ptT": "Alerta Amarelo — Pausa 90s",
    "ptD": "Respire antes de responder mensagens.",
    "ptS": "\"Espere 90s antes de responder.\"",
    "ptL": [
      "Complete o timer de 90s agora."
    ],
    "deT": "Gelbe Aktivierung — Erst 90s atmen",
    "deD": "Adrenalin verengt den Blick. Pausiere Antworten kurz für den 90s-Timer.",
    "deS": "„90 Sekunden atmen, erst dann tippen.“",
    "deL": [
      "90-Sekunden-Timer oben direkt starten.",
      "Schultern sinken lassen und Füße spüren."
    ],
    "frT": "Dérive Sympathique — Pause 90s",
    "frD": "Ne répondez pas à chaud : terminez d’abord le cycle respiratoire.",
    "frS": "« 90 secondes de soupirs avant toute réponse. »",
    "frL": [
      "Lancez le minuteur 90s ci-dessus.",
      "Relâchez les mains du clavier."
    ]
  },
  "high": {
    "enT": "Red Acute Spike — Body First, Zero Decisions Now",
    "enD": "High sympathetic surge impairs prefrontal nuance. Treat the next 5 minutes as pure somatic recovery.",
    "enS": "\"Zero life or work decisions right now. 90s sigh + cold water on wrists.\"",
    "enL": [
      "Step 1: Complete 90-second timer above while standing up.",
      "Step 2: Splash cool water on wrists or hold cold glass for 30s.",
      "Step 3: Mute notifications cleanly until chest tightness eases."
    ],
    "koT": "적색 과각성 — 지금은 어떤 결정도 보류하세요",
    "koD": "신경계가 강하게 방어 모드입니다. 판단·사과·분노 답장은 100% 금지하고 5분 신체 진정에만 집중하세요.",
    "koS": "“지금은 아무 결정도 하지 않기. 90초 호흡 + 손목 찬물 씻기부터.”",
    "koL": [
      "1단계: 자리에서 일어나 위 90초 타이머 1회 완주",
      "2단계: 차가운 물로 손목·얼굴 적셔 미주신경 자극",
      "3단계: 가슴 조임이 가라앉을 때까지 15분 알림 끄기"
    ],
    "jaT": "赤ゾーン — 今は判断を保留",
    "jaD": "身体鎮静を最優先に。",
    "jaS": "「決断ゼロ。90秒呼吸＋冷たい水。」",
    "jaL": [
      "タイマー完走後に手首を冷水で冷やす。"
    ],
    "zhT": "红色高压峰值 — 禁止此刻做决定",
    "zhD": "先身体降温，5 分钟内拒绝回复或争论。",
    "zhS": "“此刻不做任何决定：90秒长呼 + 冷水冲手腕。”",
    "zhL": [
      "站起身完成 90 秒呼吸环并喝冷水。"
    ],
    "esT": "Pico Agudo — Cero Decisiones",
    "esD": "Prioriza bajar el pulso 5 minutos.",
    "esS": "\"Cero decisiones ahora: 90s + agua fría.\"",
    "esL": [
      "Agua fresca en muñecas tras el timer."
    ],
    "ptT": "Pico Alto — Zero Decisões Agora",
    "ptD": "Regule o corpo primeiro.",
    "ptS": "\"Água fria nos pulsos + 90s de calma.\"",
    "ptL": [
      "Feche telas por 5 minutos após o timer."
    ],
    "deT": "Roter Akut-Peak — Keine Entscheidungen jetzt",
    "deD": "Hochstress blockiert Klarheit. Erst Körper runterfahren.",
    "deS": "„Keine Entscheidungen jetzt: 90s Atem + kaltes Wasser.“",
    "deL": [
      "90s-Timer im Stehen + kaltes Wasser über Handgelenke.",
      "Benachrichtigungen für 15 Min. stumm."
    ],
    "frT": "Pic Aigu — Zéro Décision Maintenant",
    "frD": "Calmez le corps 5 minutes avant toute parole.",
    "frS": "« Zéro décision à chaud : 90s + eau fraîche. »",
    "frL": [
      "Complétez le cycle 90s debout puis passez de l’eau fraîche sur les poignets."
    ]
  }
};
  var STORAGE_KEY = "dopabrain_ns_reset_v1";
  var state = { lang: 'en', vals: {}, note: '', bucket: 'tomorrow' };
  AXES.forEach(function (a) { state.vals[a.id] = 3; });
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
    var sum = 0; AXES.forEach(function (a) { sum += Number(state.vals[a.id]) || 3; });
    var pct = Math.round((sum / 25) * 100);
    var band = pct < 42 ? 'low' : pct < 74 ? 'mid' : 'high';
    return { pct: pct, band: band, tier: TIERS[band] };
  }
  function renderResult(emit) {
    var inp = document.getElementById('noteInput'); state.note = inp ? inp.value.trim() : '';
    var res = compute(); var lk = locKey();
    document.getElementById('verdictTitle').textContent = res.tier[lk + 'T'] || res.tier.enT;
    document.getElementById('verdictDesc').textContent = res.tier[lk + 'D'] || res.tier.enD;
    document.getElementById('pctOut').textContent = res.pct + '%';
    document.getElementById('pctBar').style.width = res.pct + '%';
    document.getElementById('scriptOut').textContent = res.tier[lk + 'S'] || res.tier.enS;
    var nb = document.getElementById('noteBox'); var no = document.getElementById('noteOut');
    if (state.note) { no.textContent = (state.bucket ? '[' + state.bucket.toUpperCase() + '] ' : '') + state.note; nb.hidden = false; } else { no.textContent = ''; nb.hidden = true; }
    var ul = document.getElementById('actionList'); ul.textContent = '';
    (res.tier[lk + 'L'] || res.tier.enL).forEach(function (item) { var li = document.createElement('li'); li.textContent = item; ul.appendChild(li); });
    document.getElementById('resultCard').hidden = false; saveLocal();
    if (emit && typeof window.gtag === 'function') window.gtag('event', "nervous_system_reset_complete", { tool_slug: "nervous-system-reset-timer-planner", result_band: res.band, locale: state.lang });
  }
  function saveLocal() { try { localStorage.setItem(STORAGE_KEY, JSON.stringify({ vals: state.vals, note: state.note, bucket: state.bucket })); } catch (_) {} }
  function loadLocal() { try { var raw = localStorage.getItem(STORAGE_KEY); if (!raw) return; var p = JSON.parse(raw); if (p.vals && typeof p.vals === 'object') state.vals = Object.assign(state.vals, p.vals); if (typeof p.note === 'string') state.note = p.note; if (typeof p.bucket === 'string') state.bucket = p.bucket; } catch (_) {} }
  function applyI18n() {
    document.documentElement.lang = state.lang; document.title = t('title');
    document.querySelectorAll('[data-i18n]').forEach(function (el) { var val = t(el.getAttribute('data-i18n')); if (!val) return; if (el.tagName === 'META') el.setAttribute('content', val); else el.textContent = val; });
    var back = document.getElementById('backLink'); if (back) back.href = state.lang === 'en' ? '/portal/tools/wellness-lab.html' : '/portal/tools/wellness-lab.html?lang=' + state.lang;
    document.querySelectorAll('.bridge-card[href], .revenue-sticky-cta[href]').forEach(function (a) { try { var u = new URL(a.getAttribute('href'), window.location.origin); if (state.lang === 'en') u.searchParams.delete('lang'); else u.searchParams.set('lang', state.lang); a.setAttribute('href', u.pathname + u.search + u.hash); } catch (_) {} });
    buildAxes(); if (!document.getElementById('resultCard').hidden) renderResult(false);
  }
  function showToast(msg) { var toast = document.getElementById('statusToast'); if (toast) toast.textContent = msg; }
  function initExtra() {
    var pTimer=null,sec=90;var ring=document.getElementById('pacerRing'),phase=document.getElementById('pacerPhase'),btn=document.getElementById('pacerStartBtn');if(btn){btn.addEventListener('click',function(){if(pTimer){clearInterval(pTimer);pTimer=null;sec=90;ring.textContent='90s';ring.style.transform='scale(1)';btn.textContent='Start 90s Sigh Timer';return;}btn.textContent='Stop Timer';pTimer=setInterval(function(){sec--;if(sec<=0){clearInterval(pTimer);pTimer=null;sec=90;ring.textContent='Done';ring.style.transform='scale(1)';phase.textContent='Notice dropped shoulders & slower exhale.';btn.textContent='Restart 90s Timer';return;}var mod=sec%10;if(mod>=7){phase.textContent='Inhale 1... Inhale 2 (Top up lungs)';ring.style.transform='scale(1.12)';}else{phase.textContent='Slow Exhale ('+mod+'s)... drop shoulders';ring.style.transform='scale(0.94)';}ring.textContent=sec+'s';},1000);});}
  }
  function init() {
    state.lang = detectLang(); loadLocal();
    var select = document.getElementById('langSelect');
    if (select) { select.value = state.lang; select.addEventListener('change', function () { state.lang = select.value; var u = new URL(window.location.href); u.searchParams.set('lang', state.lang); window.history.replaceState({}, '', u.toString()); applyI18n(); }); }
    var ni = document.getElementById('noteInput'); if (ni && state.note) ni.value = state.note;
    document.getElementById('runBtn').addEventListener('click', function () { renderResult(true); });
    document.getElementById('resetBtn').addEventListener('click', function () { AXES.forEach(function (a) { state.vals[a.id] = 3; }); state.note = ''; if (ni) ni.value = ''; try { localStorage.removeItem(STORAGE_KEY); } catch (_) {} document.getElementById('resultCard').hidden = true; buildAxes(); });
    document.getElementById('copyBtn').addEventListener('click', function () { var txt = document.getElementById('scriptOut').textContent; if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(function () { showToast(t('copied')); }).catch(function () {}); });
    document.getElementById('shareBtn').addEventListener('click', function () { var shareUrl = "https://dopabrain.com/portal/tools/nervous-system-reset-timer-planner.html" + (state.lang === 'en' ? '#friend' : '?lang=' + state.lang + '#friend'); if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {}); });
    var storyBtn = document.getElementById('storyCardBtn');
    if (storyBtn) {
      storyBtn.dataset.storyBound = '1';
      storyBtn.addEventListener('click', function () {
        if (!window.DopaBrainStoryCard) return;
        var res = compute(); var lk = locKey();
        window.DopaBrainStoryCard.downloadStoryCard({
          slug: "nervous-system-reset-timer-planner", filename: "dopabrain-nervous-system-reset-timer-planner-card.png",
          footerUrl: "dopabrain.com/portal/tools/nervous-system-reset-timer-planner.html",
          emoji: "🫁", badge: "SOMATIC REGULATION • 90-SECOND PHYSIOLOGICAL SIGH",
          headline: res.tier[lk + 'T'] || res.tier.enT, subtitle: t('meterLabel') + ': ' + res.pct + '%',
          metrics: [{ label: "Autonomic Load", pct: res.pct, valueText: res.pct + '%', color: "#14b8a6" }],
          takeawayLabel: t('scriptTitle'), takeaway: res.tier[lk + 'S'] || res.tier.enS,
          accent: "#14b8a6", accent2: "#38bdf8"
        });
        showToast(t('savedCard'));
      });
    }
    initExtra();
    window.i18n = { getLanguage: function () { return state.lang; }, setLanguage: function (l) { if (SUPPORTED.indexOf(l) !== -1) { state.lang = l; applyI18n(); } }, t: t };
    applyI18n();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
