/* 2026 Emotional Wrapped — Your Year in Moods & Energy
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 8+ languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "2026 Emotional Wrapped — Your Year in Moods & Energy | DopaBrain",
    "skip": "Skip to Tool",
    "back": "← Mental Wellness Lab",
    "langLabel": "Language:",
    "kicker": "YEAR-END PSYCHOLOGY • 2026 EMOTIONAL WRAPPED",
    "heroTitle": "2026 Emotional Wrapped — Your Year in Moods & Energy",
    "heroLead": "Skip shallow productivity scorecards. Reflect on your 2026 emotional energy, silent drains, and recovery wins locally—then download your shareable Story Card.",
    "chip1": "5 Year-End Axes",
    "chip2": "1080×1920 Wrapped Card",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • RATE YOUR 2026 YEAR-END SHIFTS (1 = TOUGHEST DRAIN, 5 = PROUDEST WIN)",
    "step1Title": "How did these 5 emotional themes play out in your 2026?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: One 2026 moment or boundary you are proudest of (100% local):",
    "ctaBtn": "Generate My 2026 Emotional Wrapped",
    "resetBtn": "Reset",
    "resultBadge": "STEP 2 • YOUR 2026 EMOTIONAL ARCHETYPE & 2027 CARRY-FORWARD",
    "noteTitle": "Proudest 2026 Moment",
    "meterLabel": "2026 Emotional Resilience Index",
    "scriptTitle": "Your 2026 Carry-Forward Mantra (Copy & Share)",
    "stepsTitle": "3 Gentle Moves Before New Year’s Eve",
    "storyBtn": "Save 1080×1920 Wrapped Card (PNG)",
    "copyBtn": "Copy Mantra",
    "shareBtn": "Challenge a Friend",
    "faqTitle": "Frequently Asked Questions",
    "refTitle": "Psychological Frameworks & References",
    "discTitle": "Editorial Self-Reflection Disclaimer:",
    "discText": "This interactive workspace is an educational self-reflection tool, not clinical diagnosis or medical treatment.",
    "privacy": "Privacy Policy",
    "terms": "Terms",
    "stickyTitle": "Curious who this 2026 growth shapes you into by 2036?",
    "stickySub": "Try the free Future Self Continuity Test (3 min, local)",
    "stickyBtn": "Future Self →",
    "metaDesc": "Review your 2026 emotional highs, drains, resilience growth, and social battery in 60 seconds and save a 1080×1920 Wrapped card.",
    "copied": "Wrapped mantra copied!",
    "shared": "Friend challenge link copied!",
    "savedCard": "2026 Wrapped Card PNG saved!"
  },
  "ko": {
    "chip3": "100% 로컬 비공개",
    "skip": "도구 본문으로 이동",
    "back": "← 멘탈 웰니스 랩",
    "langLabel": "언어:",
    "resetBtn": "초기화",
    "copyBtn": "문장 복사",
    "shareBtn": "친구에게 공유",
    "copied": "연말 문장을 복사했습니다!",
    "shared": "친구 챌린지 링크를 복사했습니다!",
    "savedCard": "2026 연말결산 PNG 카드를 저장했습니다!",
    "faqTitle": "자주 묻는 질문",
    "refTitle": "심리학적 프레임워크 및 참고문헌",
    "discTitle": "편집 및 자기성찰 안내:",
    "discText": "본 인터랙티브 도구는 교육용 자기성찰 도구이며 임상 진단이나 의학적 치료가 아닙니다.",
    "privacy": "개인정보처리방침",
    "terms": "이용약관",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
    "noteTitle": "올해 가장 자랑스러웠던 순간",
    "storyBtn": "1080×1920 연말결산 카드 저장 (PNG)",
    "title": "2026 감정 연말결산(Emotional Wrapped) | DopaBrain",
    "metaDesc": "성과 숫자 대신 2026년 한 해의 마음 에너지·감정 소진·회복탄력성을 60초 만에 돌아보고 1080×1920 연말결산 카드를 저장하세요.",
    "kicker": "연말 심리 결산 • 2026 EMOTIONAL WRAPPED",
    "heroTitle": "2026 감정 연말결산 — 올해 내 마음의 에너지 지도",
    "heroLead": "압박감 넘치는 성과표 대신, 2026년 동안 나를 지켜낸 경계와 회복의 순간을 조용히 정리하고 나만의 연말결산 카드를 저장해 보세요.",
    "chip1": "5대 감정 결산",
    "chip2": "1080×1920 결산 카드",
    "step1Badge": "1단계 • 2026년 감정 변화 점수 (1 = 많이 버거웠음, 5 = 잘 지켜냄)",
    "step1Title": "올해 나의 5가지 마음 영역은 어땠나요?",
    "inputLabel": "선택: 2026년 나 자신에게 가장 칭찬해주고 싶은 순간 1가지 (100% 로컬):",
    "ctaBtn": "내 2026 감정 연말결산 보기",
    "resultBadge": "2단계 • 나의 2026 감정 아키타입 & 2027 문장",
    "meterLabel": "2026 정서 회복탄력성 지수",
    "scriptTitle": "2027년으로 가져갈 한 줄 문장 (복사·공유)",
    "stepsTitle": "연말 전 나를 위한 부드러운 3가지 정리",
    "stickyTitle": "2026년의 성장이 10년 뒤 나를 어떻게 바꿀까요?",
    "stickySub": "무료 미래의 나 연속성 테스트 해보기 (3분)",
    "stickyBtn": "미래의 나 →"
  },
  "ja": {
    "chip3": "100% ローカル非公開",
    "skip": "ツール本文へ移動",
    "back": "← メンタル・ウェルネスラボ",
    "langLabel": "言語:",
    "resetBtn": "リセット",
    "copyBtn": "コピー",
    "shareBtn": "友達とシェア",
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
    "title": "2026年 感情まとめ（Emotional Wrapped）| DopaBrain",
    "metaDesc": "2026年の感情のハイライト・静かな消耗・レジリエンスの成長を60秒で振り返り、1080×1920カードを保存。",
    "kicker": "年末セルフ振り返り • 2026 感情ラップ",
    "heroTitle": "2026年 感情まとめ（Emotional Wrapped）",
    "heroLead": "表面的なKPIではなく、2026年の心のエネルギー、静かな消耗源、立ち直りの記録をローカルで整理してストーリーカードに保存します。",
    "step1Title": "2026年の5つの感情テーマはいかがでしたか？",
    "ctaBtn": "2026年 感情まとめを作成する",
    "meterLabel": "2026年 感情レジリエンス指数",
    "scriptTitle": "2027年へ持っていく一言マントラ",
    "stepsTitle": "大晦日までの3つのやさしい整えステップ",
    "storyBtn": "1080×1920 カード保存 (PNG)",
    "chip1": "5つの年末軸",
    "chip2": "1080×1920 まとめカード",
    "step1Badge": "STEP 1 • 2026年の変化を採点（1 = 最も消耗、5 = 一番誇れる成長）",
    "inputLabel": "任意：今年いちばん誇りに思う出来事や境界線（100%ローカル）：",
    "resultBadge": "STEP 2 • 2026年の感情アーキタイプ & 2027年への引き継ぎ",
    "stickyTitle": "2026年の成長が10年後のあなたをどう形作るか見てみませんか？",
    "stickySub": "無料の「未来の自分」連続性テスト（3分・ローカル完結）",
    "stickyBtn": "未来の自分 →"
  },
  "zh": {
    "chip3": "100% 本地隐私安全",
    "skip": "跳至工具正文",
    "back": "← 心理健康实验室",
    "langLabel": "语言:",
    "resetBtn": "重置",
    "copyBtn": "复制句子",
    "shareBtn": "发给朋友对比",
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
    "title": "2026 情绪年度总结 (Emotional Wrapped) | DopaBrain",
    "metaDesc": "60秒回顾2026年的情绪高光、隐形消耗、复原力与社交电量，并保存 1080×1920 专属年度卡片。",
    "kicker": "年终心理复盘 • 2026 情绪年度总结",
    "heroTitle": "2026 情绪年度总结 — 你的心理能量账单",
    "heroLead": "跳过枯燥的KPI评分，在本地私密复盘你2026年的情绪能量、隐形内耗与成长瞬间，一键生成可分享卡片。",
    "step1Title": "回顾 2026 年，这 5 个情绪维度体验如何？",
    "ctaBtn": "生成我的 2026 情绪总结",
    "meterLabel": "2026 心理韧性指数",
    "scriptTitle": "带去 2027 年的一句话座右铭",
    "stepsTitle": "跨年前给自己的 3 个温和清理动作",
    "storyBtn": "保存 1080×1920 年度卡片 (PNG)",
    "chip1": "5大年终维度",
    "chip2": "1080×1920 总结卡",
    "step1Badge": "STEP 1 • 为 2026 年状态打分（1 = 消耗最大，5 = 最有成就感）",
    "inputLabel": "选填：2026年你最自豪的一个边界或高光时刻（仅本地保存）：",
    "resultBadge": "STEP 2 • 你的 2026 情绪原型 & 2027 延续法则",
    "stickyTitle": "想知道今年的成长会在10年后把你带向哪里吗？",
    "stickySub": "免费体验「未来的自己」心理连续性测试（3分钟）",
    "stickyBtn": "未来的自己 →"
  },
  "es": {
    "chip3": "100% Privado (Local)",
    "skip": "Ir a la herramienta",
    "back": "← Laboratorio de Bienestar",
    "langLabel": "Idioma:",
    "resetBtn": "Reiniciar",
    "copyBtn": "Copiar frase",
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
    "title": "Resumen Emocional 2026 (Emotional Wrapped) | DopaBrain",
    "metaDesc": "Repasa tus logros emocionales, desgastes y resiliencia de 2026 en 60 segundos y guarda tu tarjeta 1080×1920.",
    "kicker": "PSICOLOGÍA DE FIN DE AÑO • RESUMEN EMOCIONAL 2026",
    "heroTitle": "Resumen Emocional 2026 — Tu año en energía y calma",
    "heroLead": "Deja atrás las métricas frías de productividad y revisa tu energía emocional, fugas silenciosas y victorias de calma en 2026.",
    "step1Title": "¿Cómo viviste estos 5 ejes emocionales en 2026?",
    "ctaBtn": "Generar mi Wrapped Emocional 2026",
    "meterLabel": "Índice de Resiliencia 2026",
    "scriptTitle": "Tu mantra para llevar a 2027",
    "stepsTitle": "3 pasos suaves antes de Fin de Año",
    "storyBtn": "Guardar tarjeta 1080×1920 (PNG)",
    "chip1": "5 Ejes de Fin de Año",
    "chip2": "Tarjeta 1080×1920",
    "step1Badge": "PASO 1 • VALORA TUS CAMBIOS EN 2026 (1 = MAYOR DESGASTE, 5 = GRAN LOGRO)",
    "inputLabel": "Opcional: Un logro o límite de 2026 del que te sientas orgulloso (local):",
    "resultBadge": "PASO 2 • TU ARQUETIPO 2026 Y QUÉ LLEVAR A 2027",
    "stickyTitle": "¿Quieres ver cómo este crecimiento te moldea hacia 2036?",
    "stickySub": "Prueba el Test gratuito de Continuidad del Yo Futuro (3 min)",
    "stickyBtn": "Yo Futuro →"
  },
  "pt": {
    "chip3": "100% Privado (Local)",
    "skip": "Ir para a ferramenta",
    "back": "← Laboratório de Bem-Estar",
    "langLabel": "Idioma:",
    "resetBtn": "Redefinir",
    "copyBtn": "Copiar lema",
    "shareBtn": "Compartilhar com amigo",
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
    "title": "Retrospectiva Emocional 2026 (Wrapped) | DopaBrain",
    "metaDesc": "Revise seus altos emocionais, desgastes e resiliência de 2026 em 60 segundos e salve seu card 1080×1920.",
    "kicker": "PSICOLOGIA DE FIM DE ANO • RETROSPECTIVA EMOCIONAL 2026",
    "heroTitle": "Retrospectiva Emocional 2026 — Seu Ano em Energia",
    "heroLead": "Esqueça metas rígidas e reflita localmente sobre sua energia emocional, drenos silenciosos e vitórias de recuperação em 2026.",
    "step1Title": "Como esses 5 temas emocionais foram no seu 2026?",
    "ctaBtn": "Gerar minha Retrospectiva 2026",
    "meterLabel": "Índice de Resiliência 2026",
    "scriptTitle": "Seu lema emocional para 2027",
    "stepsTitle": "3 movimentos leves antes da virada",
    "storyBtn": "Salvar Card 1080×1920 (PNG)",
    "chip1": "5 Eixos do Ano",
    "chip2": "Card 1080×1920",
    "step1Badge": "PASSO 1 • AVALIE SEU ANO DE 2026 (1 = MAIOR DRENO, 5 = MAIOR CONQUISTA)",
    "inputLabel": "Opcional: Um momento ou limite de 2026 que te deu orgulho (local):",
    "resultBadge": "PASSO 2 • SEU ARQUÉTIPO 2026 E PRÓXIMO PASSO PARA 2027",
    "stickyTitle": "Quer ver como esse avanço de 2026 molda você até 2036?",
    "stickySub": "Faça o Teste gratuito de Continuidade do Eu Futuro (3 min)",
    "stickyBtn": "Eu Futuro →"
  },
  "de": {
    "chip3": "100% Lokal & Privat",
    "skip": "Direkt zum Tool",
    "back": "← Mental-Wellness-Labor",
    "langLabel": "Sprache:",
    "resetBtn": "Zurücksetzen",
    "copyBtn": "Satz kopieren",
    "shareBtn": "Mit Freunden teilen",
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
    "title": "Emotionaler Jahresrückblick 2026 (Wrapped) | DopaBrain",
    "metaDesc": "Blicke in 60 Sekunden auf deine emotionalen Höhen, leisen Energiefresser und deine Resilienz 2026 zurück – inklusive 1080×1920 Karte.",
    "kicker": "JAHRESABSCHLUSS-PSYCHOLOGIE • 2026 EMOTIONAL WRAPPED",
    "heroTitle": "Emotionaler Jahresrückblick 2026 — Dein Energie-Profil",
    "heroLead": "Vergiss oberflächliche Produktivitätslisten: Reflektiere lokal deine emotionale Energie, stille Kraftfresser und Erholungserfolge 2026.",
    "step1Title": "Wie waren diese 5 emotionalen Bereiche in deinem Jahr 2026?",
    "ctaBtn": "Meinen Rückblick 2026 erstellen",
    "meterLabel": "2026 Resilienz-Index",
    "scriptTitle": "Dein Leitsatz für 2027",
    "stepsTitle": "3 sanfte Schritte vor Silvester",
    "storyBtn": "1080×1920 Karte speichern (PNG)",
    "chip1": "5 Jahres-Achsen",
    "chip2": "1080×1920 Rückblick-Karte",
    "step1Badge": "SCHRITT 1 • BEWERTE DEIN JAHR 2026 (1 = STARK AUSGELAUGT, 5 = STOLZER ERFOLG)",
    "inputLabel": "Optional: Ein Moment oder eine Grenze aus 2026, auf die du stolz bist:",
    "resultBadge": "SCHRITT 2 • DEIN 2026 ARCHETYP & LEITMOTIV FÜR 2027",
    "stickyTitle": "Neugierig, wohin dich dieses Wachstum bis 2036 trägt?",
    "stickySub": "Kostenloser Zukunfts-Ich-Kontinuitätstest (3 Min., lokal)",
    "stickyBtn": "Zukunfts-Ich →"
  },
  "fr": {
    "chip3": "100% Privé (Local)",
    "skip": "Aller à l’outil",
    "back": "← Labo Bien-Être Mental",
    "langLabel": "Langue :",
    "resetBtn": "Réinitialiser",
    "copyBtn": "Copier la phrase",
    "shareBtn": "Partager à un ami",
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
    "title": "Bilan Émotionnel 2026 (Wrapped) | DopaBrain",
    "metaDesc": "Faites le bilan de vos hauts émotionnels, fuites d’énergie et avancées de résilience en 2026 et enregistrez votre carte 1080×1920.",
    "kicker": "BILAN DE FIN D’ANNÉE • RÉTROSPECTIVE ÉMOTIONNELLE 2026",
    "heroTitle": "Bilan Émotionnel 2026 — Votre année en énergie",
    "heroLead": "Oubliez les scores de productivité figés : observez votre énergie émotionnelle, vos pertes silencieuses et vos victoires de calme en 2026.",
    "step1Title": "Comment avez-vous vécu ces 5 dimensions en 2026 ?",
    "ctaBtn": "Générer mon Bilan 2026",
    "meterLabel": "Indice de Résilience 2026",
    "scriptTitle": "Votre mantra pour 2027",
    "stepsTitle": "3 gestes doux avant le Nouvel An",
    "storyBtn": "Enregistrer la carte 1080×1920 (PNG)",
    "chip1": "5 Axes de Bilan",
    "chip2": "Carte Bilan 1080×1920",
    "step1Badge": "ÉTAPE 1 • ÉVALUEZ VOTRE ANNÉE 2026 (1 = ÉPUISANT, 5 = GRANDE FIERTÉ)",
    "inputLabel": "Optionnel : Une limite posée ou fierté de 2026 (100 % local) :",
    "resultBadge": "ÉTAPE 2 • VOTRE ARCHÉTYPE 2026 & ÉLAN POUR 2027",
    "stickyTitle": "Curieux de voir où cette évolution vous mène d’ici 2036 ?",
    "stickySub": "Test gratuit de continuité avec votre Futur Soi (3 min, local)",
    "stickyBtn": "Futur Soi →"
  }
};
  var AXES = [
  {
    "id": "bounce",
    "en": "Recovery speed after stressful weeks or setbacks",
    "ko": "힘든 주간이나 좌절 뒤 마음을 회복한 속도",
    "ja": "ストレス週からの立ち直りスピード",
    "zh": "高压周之后的情绪恢复速度",
    "es": "Velocidad de recuperación tras semanas difíciles",
    "pt": "Velocidade de recuperação após semanas difíceis",
    "de": "Erholungsgeschwindigkeit nach Stresswochen",
    "fr": "Vitesse de récupération après les semaines intenses"
  },
  {
    "id": "boundaries",
    "en": "Saying no cleanly to energy-draining commitments",
    "ko": "에너지를 갉아먹는 부탁을 부드럽게 거절한 정도",
    "ja": "消耗する予定に優しくノーと言えた度合い",
    "zh": "温和拒绝消耗型人际或任务的坚定度",
    "es": "Claridad para decir no a compromisos que agotan",
    "pt": "Clareza para dizer não ao que drena sua energia",
    "de": "Klares Nein zu energieraubenden Pflichten",
    "fr": "Capacité à dire non aux engagements épuisants"
  },
  {
    "id": "calm",
    "en": "Moments of genuine phone-free rest & quiet joy",
    "ko": "폰 없이 온전히 쉬며 소소한 기쁨을 느낀 시간",
    "ja": "スマホから離れて心から休めた瞬間",
    "zh": "放下手机真正放松并感到满足的时刻",
    "es": "Momentos reales de descanso sin pantallas",
    "pt": "Momentos reais de descanso longe das telas",
    "de": "Echte bildschirmfreie Ruhe- und Freudemomente",
    "fr": "Vrais moments de calme loin des écrans"
  },
  {
    "id": "connection",
    "en": "Feeling genuinely understood by safe friends or loved ones",
    "ko": "가까운 사람들에게 내 모습 그대로 이해받은 느낌",
    "ja": "安心できる人にありのまま理解された感覚",
    "zh": "在信任的人面前感到被理解的温暖时刻",
    "es": "Sentirte comprendido por personas seguras",
    "pt": "Sentir-se acolhido por pessoas de confiança",
    "de": "Gefühl echter Verbundenheit mit sicheren Menschen",
    "fr": "Sentiment d’être compris par vos proches sûrs"
  },
  {
    "id": "growth",
    "en": "Quiet self-trust gained compared to January 2026",
    "ko": "올해 1월보다 단단해진 자기 신뢰감",
    "ja": "2026年1月と比べた自分への静かな信頼感",
    "zh": "相比今年1月增长的内在笃定感",
    "es": "Confianza tranquila ganada frente a enero de 2026",
    "pt": "Autoconfiança tranquila ganha desde janeiro de 2026",
    "de": "Gewonnenes Selbstvertrauen seit Januar 2026",
    "fr": "Confiance calme gagnée depuis janvier 2026"
  }
];
  var TIERS = {
  "low": {
    "enT": "The Quiet Survivor (2026 Healing Rebuild)",
    "enD": "2026 asked a lot of your nervous system—you stayed standing through heavy storms. Your #1 win isn’t optimization; it’s survival and gentle decompression.",
    "enS": "\"I survived a heavy 2026 without abandoning myself. My 2027 starts with softness, not guilt.\"",
    "enL": [
      "Drop 1 non-essential December expectation tonight.",
      "Write down 3 quiet things you endured this year without judging yourself.",
      "Choose one slow morning ritual before checking messages."
    ],
    "koT": "폭풍을 건넌 조용한 생존자 (2026 회복의 해)",
    "koD": "2026년은 유난히 신경계가 많이 버텨야 했던 해였습니다. 올해 최고의 성취는 효율이 아니라, 지친 몸과 마음을 포기하지 않고 여기까지 온 것입니다.",
    "koS": "“버거운 2026년을 스스로를 저버리지 않고 버텨냈다. 나의 2027년은 자책이 아닌 다정함으로 시작한다.”",
    "koL": [
      "올해 남은 약속·할 일 중 부담되는 1가지를 오늘 조용히 내려놓으세요.",
      "비난 없이 내가 버텨낸 작은 순간 3가지를 메모장에 적어보세요.",
      "내일 아침 첫 15분은 메시지 확인 대신 따뜻한 물 한 잔으로 시작하세요."
    ],
    "jaT": "静かなサバイバー（2026年・回復の土台づくり）",
    "jaD": "2026年は神経系に多くの負荷がかかる年でした。最大の成果は効率化ではなく、自分を見捨てずにここまで歩ききったことです。",
    "jaS": "「重い2026年を自分らしく乗り越えた。2027年は罪悪感ではなく優しさから始める。」",
    "jaL": [
      "12月の無理な予定を今夜ひとつ手放す。",
      "自分を責めずに耐え抜いた3つの瞬間を書き出す。",
      "朝イチ15分は通知を見ずに深呼吸する。"
    ],
    "zhT": "安静的穿越者（2026 疗愈蓄力年）",
    "zhD": "2026年对你的神经系统来说并不轻松。你今年最大的胜利不是“更卷”，而是在风浪里没有放弃自己。",
    "zhS": "“我在高压的2026年依然稳稳接住了自己。2027年，我选择温柔重启。”",
    "zhL": [
      "今晚顺手划掉 1 项不必要的外界期待。",
      "不带评判地写下今年你扛过来的 3 件小事。",
      "明早醒来前 15 分钟先不看消息。"
    ],
    "esT": "Superviviente Sereno (Reconstrucción 2026)",
    "esD": "2026 exigió mucho a tu sistema nervioso. Tu mayor logro no fue producir más, sino cuidar tu chispa sin rendirte.",
    "esS": "\"Atravesé un 2026 exigente sin abandonarme. Mi 2027 empieza con calma, no con culpa.\"",
    "esL": [
      "Suelta esta noche 1 compromiso no esencial.",
      "Anota 3 momentos difíciles que superaste sin juzgarte.",
      "Empieza mañana 15 minutos sin mirar pantallas."
    ],
    "ptT": "Sobrevivente Gentil (Ano de Cura 2026)",
    "ptD": "2026 exigiu muito do seu sistema nervoso. Sua maior vitória não foi produtividade, mas atravessar tempestades sem se abandonar.",
    "ptS": "\"Atravessei um 2026 intenso sem desistir de mim. Meu 2027 começa leve, sem culpa.\"",
    "ptL": [
      "Cancele hoje 1 expectativa desnecessária de dezembro.",
      "Anote 3 vitórias silenciosas sem se julgar.",
      "Comece amanhã com 15 minutos longe do celular."
    ],
    "deT": "Leiser Überlebender (Heilungsjahr 2026)",
    "deD": "2026 hat deinem Nervensystem viel abverlangt. Dein größter Sieg ist nicht Tempo, sondern dass du bei dir geblieben bist.",
    "deS": "„Ich habe ein schweres 2026 durchgestanden, ohne mich zu verlieren. 2027 startet sanft.“",
    "deL": [
      "Streiche heute Abend 1 unwichtige Dezember-Pflicht.",
      "Notiere 3 stille Dinge, die du geschafft hast.",
      "Starte morgen 15 Minuten ohne Handy-Feed."
    ],
    "frT": "Survivant Discret (Reconstruction 2026)",
    "frD": "2026 a beaucoup sollicité votre système nerveux. Votre plus belle victoire est d’avoir tenu bon sans vous trahir.",
    "frS": "« J’ai traversé une année 2026 dense sans m’abandonner. 2027 commence en douceur. »",
    "frL": [
      "Allégez dès ce soir 1 attente inutile de fin d’année.",
      "Notez 3 épreuves traversées sans vous juger.",
      "Accordez-vous 15 minutes sans écran demain matin."
    ]
  },
  "mid": {
    "enT": "The Balanced Rebuilder (Steady Boundaries 2026)",
    "enD": "You felt real turbulence in 2026, yet quietly built better boundaries and faster recovery habits. You are entering 2027 wiser about where your attention goes.",
    "enS": "\"In 2026 I learned what drains me—and chose what deserves my energy. 2027 gets my calmest focus.\"",
    "enL": [
      "Lock in 1 boundary from 2026 as a permanent 2027 default.",
      "Message one safe friend who made your year lighter.",
      "Pick 1 compass word for 2027 using the Word Finder below."
    ],
    "koT": "단단한 경계 구축가 (2026 균형과 성장)",
    "koD": "2026년에 흔들리는 날도 있었지만, 나를 지키는 경계와 회복 루틴을 분명히 배웠습니다. 내 에너지를 어디에 쓸지 아는 눈이 한층 깊어졌습니다.",
    "koS": "“2026년 나는 나를 소모시키는 것과 채워주는 것을 구분했다. 2027년은 내 가장 맑은 집중력을 아껴 쓴다.”",
    "koL": [
      "올해 효과 봤던 경계 습관 1가지를 내년 기본값으로 고정하세요.",
      "올해 마음을 가볍게 해준 고마운 친구에게 짧은 톡을 보내세요.",
      "아래 2027 키워드 도구로 내년의 나침반 단어 1개를 골라보세요."
    ],
    "jaT": "バランス再建者（2026年・境界線の学び）",
    "jaD": "揺れる時期もありつつ、消耗を防ぐ境界線と回復ペースを確かに掴んだ1年でした。2027年はさらに軽やかに進めます。",
    "jaS": "「2026年はエネルギーの守り方を学んだ。2027年は本当に大切なことに静かに集中する。」",
    "jaL": [
      "今年うまくいったマイルールを1つ来年の定番にする。",
      "支えてくれた友人に短い感謝メッセージを贈る。",
      "下の2027キーワード診断で来年の1語を選ぶ。"
    ],
    "zhT": "稳健重建者（2026 边界觉醒年）",
    "zhD": "2026年虽有波动，但你明显学会了设立边界与更快的自我修复。你比年初更清楚注意力该投向何处。",
    "zhS": "“2026年我分清了谁消耗我、谁滋养我。2027年只把心力留给重要的人与事。”",
    "zhL": [
      "保留今年最有效的 1 条边界规则带进明年。",
      "给今年治愈过你的一位朋友发句温暖问候。",
      "用下方工具选出你的 2027 年度关键词。"
    ],
    "esT": "Constructor de Límites (Equilibrio 2026)",
    "esD": "Hubo altibajos en 2026, pero fortaleciste límites reales y rutinas de calma. Entras a 2027 con mucha mayor claridad.",
    "esS": "\"En 2026 aprendí qué me drena y elegí qué merece mi energía.\"",
    "esL": [
      "Mantén fijo 1 límite saludable para todo 2027.",
      "Escribe a 1 amistad segura que alivió tu año.",
      "Elige 1 palabra brújula para 2027 abajo."
    ],
    "ptT": "Construtor de Limites (Equilíbrio 2026)",
    "ptD": "Houve turbulências em 2026, mas você consolidou limites saudáveis e clareza emocional para entrar forte em 2027.",
    "ptS": "\"Em 2026 descobri o que me drena e escolhi o que merece minha energia.\"",
    "ptL": [
      "Fixe 1 limite saudável que funcionou em 2026.",
      "Agradeça a 1 amigo que deixou seu ano mais leve.",
      "Escolha sua Palavra-Guia de 2027 abaixo."
    ],
    "deT": "Grenzen-Architekt (Balance-Jahr 2026)",
    "deD": "Trotz Turbulenzen hast du 2026 spürbar gesündere Grenzen und bessere Erholung aufgebaut.",
    "deS": "„2026 habe ich gelernt, was Kraft kostet – 2027 gehört meinem klaren Fokus.“",
    "deL": [
      "Überführe 1 starke Grenze fest in 2027.",
      "Schreib einem sicheren Menschen Danke für dieses Jahr.",
      "Wähle unten dein 2027-Jahreswort."
    ],
    "frT": "Bâtisseur de Limites (Équilibre 2026)",
    "frD": "Malgré quelques turbulences, vous avez solidifié vos limites et votre lucidité émotionnelle en 2026.",
    "frS": "« En 2026 j’ai compris ce qui m’épuise, pour mieux choisir où placer mon énergie en 2027. »",
    "frL": [
      "Gardez 1 limite saine comme réflexe permanent en 2027.",
      "Envoyez un message doux à un proche précieux.",
      "Trouvez votre mot-boussole 2027 ci-dessous."
    ]
  },
  "high": {
    "enT": "The Grounded Navigator (2026 Breakthrough Calm)",
    "enD": "Your 2026 combined emotional maturity, clean boundaries, and sustainable joy. You aren’t chasing hectic resolutions—you are compounding calm momentum into 2027.",
    "enS": "\"My peace isn’t accidental—I built it habit by habit in 2026. Ready to carry calm depth into 2027.\"",
    "enL": [
      "Save your Wrapped PNG card to revisit next December.",
      "Share your 2026 insight with a friend who respects slow growth.",
      "Channel this calm into one playful, creative 2027 project."
    ],
    "koT": "단단한 항해자 (2026 정서적 도약의 해)",
    "koD": "2026년 한 해 동안 성숙한 경계, 빠른 회복력, 그리고 소소한 기쁨의 균형을 훌륭히 지켜냈습니다. 무리한 다짐 없이도 2027년을 편안히 이어갈 준비가 되어 있습니다.",
    "koS": "“내 마음의 평온은 우연이 아니라 2026년 하루하루 쌓아 올린 습관이다. 이 고요한 힘으로 2027년을 연다.”",
    "koL": [
      "이 2026 결산 카드를 저장해 내년 12월에 다시 꺼내보세요.",
      "성장을 응원해준 친구에게 #friend 링크로 결과를 나눠보세요.",
      "이 여유로운 에너지를 2027년 설레는 1가지 창작·취미에 써보세요."
    ],
    "jaT": "静かな航海士（2026年・心の成熟ブレークスルー）",
    "jaD": "健全な境界線と回復力、そして日常の心地よさを調和させた素晴らしい2026年です。",
    "jaS": "「私の穏やかさは偶然ではなく、2026年に積み重ねた選択の証。静かな深みと共に2027年へ。」",
    "jaL": [
      "まとめPNGカードを保存して来年の12月に見返す。",
      "心地よい繋がりの友人と結果をシェアする。",
      "この余力を2027年のワクワクする1プロジェクトに注ぐ。"
    ],
    "zhT": "笃定领航者（2026 情绪跃迁之年）",
    "zhD": "你在2026年达成了边界感、恢复力与日常松弛感的出色平衡，正带着稳定的心理能量迈向2027。",
    "zhS": "“我的松弛不是运气，而是2026年一次次清醒选择积累出的底气。”",
    "zhL": [
      "保存年度卡片 PNG，明年12月再回头看。",
      "把挑战链接发给同频好友互相对比能量。",
      "把这份稳定能量投入 2027 年最期待的 1 件事。"
    ],
    "esT": "Navegante Sereno (Madurez Emocional 2026)",
    "esD": "En 2026 combinaste límites sanos, recuperación ágil y calma sostenible. Llegas a 2027 con impulso sereno.",
    "esS": "\"Mi paz de 2026 no fue suerte: la construí decisión a decisión.\"",
    "esL": [
      "Guarda tu tarjeta Wrapped para releerla en un año.",
      "Comparte el enlace con una amistad afín.",
      "Invierte esta calma en un proyecto creativo para 2027."
    ],
    "ptT": "Navegador Sereno (Salto Emocional 2026)",
    "ptD": "Você uniu limites claros, recuperação ágil e alegria sustentável em 2026, entrando em 2027 com calma madura.",
    "ptS": "\"Minha paz em 2026 foi construída escolha por escolha.\"",
    "ptL": [
      "Salve seu card PNG para rever em dezembro de 2027.",
      "Compare resultados com uma amizade próxima.",
      "Direcione essa calma para 1 projeto criativo novo."
    ],
    "deT": "Souveräner Navigator (Reifejahr 2026)",
    "deD": "2026 vereinte bei dir klare Grenzen, stabile Erholung und ruhige Freude—beste Basis für 2027.",
    "deS": "„Meine innere Ruhe 2026 ist kein Zufall, sondern das Ergebnis guter Grenzen.“",
    "deL": [
      "Speichere deine PNG-Karte für den Vergleich Ende 2027.",
      "Teile den #friend-Link mit einem guten Freund.",
      "Nutze diese Ruhe für ein kreatives Herzensprojekt."
    ],
    "frT": "Navigateur Serein (Élan Calme 2026)",
    "frD": "Vous avez combiné limites saines, récupération rapide et sérénité durable tout au long de 2026.",
    "frS": "« Ma sérénité de 2026 n’est pas un hasard : je l’ai bâtie choix après choix. »",
    "frL": [
      "Gardez votre carte PNG pour la relire dans un an.",
      "Comparez votre bilan avec un proche grâce au lien #friend.",
      "Offrez ce calme à un projet créatif pour 2027."
    ]
  }
};

  var STORAGE_KEY = "dopabrain_2026_emotional_wrapped_v1";
  var state = { lang: 'en', vals: {}, note: '' };
  AXES.forEach(function (a) { state.vals[a.id] = 3; });

  function detectLang() {
    var p = new URLSearchParams(window.location.search).get('lang');
    if (p && SUPPORTED.indexOf(p.toLowerCase()) !== -1) return p.toLowerCase();
    var nav = (navigator.language || 'en').slice(0, 2).toLowerCase();
    return SUPPORTED.indexOf(nav) !== -1 ? nav : 'en';
  }

  function locKey() {
    return ['ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr'].indexOf(state.lang) !== -1 ? state.lang : 'en';
  }

  function t(key) {
    var lk = locKey();
    return (UI[lk] && UI[lk][key]) || UI.en[key] || '';
  }

  function sendSafeEvent(band) {
    if (typeof window.gtag === 'function') {
      window.gtag('event', "emotional_wrapped_2026_complete", {
        tool_slug: "2026-emotional-wrapped",
        result_band: band,
        locale: state.lang
      });
    }
  }

  function buildAxes() {
    var wrap = document.getElementById('axisList');
    if (!wrap) return;
    wrap.textContent = '';
    var lk = locKey();
    AXES.forEach(function (ax) {
      var row = document.createElement('div');
      row.className = 'axis-row';
      var head = document.createElement('div');
      head.className = 'axis-head';
      var lbl = document.createElement('label');
      lbl.setAttribute('for', 'ax-' + ax.id);
      lbl.textContent = ax[lk] || ax.en;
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
    var pct = Math.round((sum / 25) * 100);
    var band = pct < 42 ? 'low' : pct < 74 ? 'mid' : 'high';
    return { pct: pct, band: band, tier: TIERS[band] };
  }

  function renderResult(emit) {
    var inp = document.getElementById('noteInput');
    state.note = inp ? inp.value.trim() : '';
    var res = compute();
    var lk = locKey();

    document.getElementById('verdictTitle').textContent = res.tier[lk + 'T'] || res.tier.enT;
    document.getElementById('verdictDesc').textContent = res.tier[lk + 'D'] || res.tier.enD;
    document.getElementById('pctOut').textContent = res.pct + '%';
    document.getElementById('pctBar').style.width = res.pct + '%';
    document.getElementById('scriptOut').textContent = res.tier[lk + 'S'] || res.tier.enS;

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
    (res.tier[lk + 'L'] || res.tier.enL).forEach(function (item) {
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
    document.querySelectorAll('.bridge-card[href], .revenue-sticky-cta[href]').forEach(function (a) { try { var u = new URL(a.getAttribute('href'), window.location.origin); if (state.lang === 'en') u.searchParams.delete('lang'); else u.searchParams.set('lang', state.lang); a.setAttribute('href', u.pathname + u.search + u.hash); } catch (_) {} });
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
      var shareUrl = "https://dopabrain.com/portal/tools/2026-emotional-wrapped.html" + (state.lang === 'en' ? '#friend' : '?lang=' + state.lang + '#friend');
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
      }
    });
    var storyBtn = document.getElementById('storyCardBtn');
    if (storyBtn) {
      storyBtn.dataset.storyBound = '1';
      storyBtn.addEventListener('click', function () {
        if (!window.DopaBrainStoryCard) return;
        var res = compute();
        var lk = locKey();
        window.DopaBrainStoryCard.downloadStoryCard({
          slug: "2026-emotional-wrapped",
          filename: "dopabrain-2026-emotional-wrapped-card.png",
          footerUrl: "dopabrain.com/portal/tools/2026-emotional-wrapped.html",
          emoji: "🪩",
          badge: "YEAR-END PSYCHOLOGY • 2026 EMOTIONAL WRAPPED",
          headline: res.tier[lk + 'T'] || res.tier.enT,
          subtitle: t('meterLabel') + ': ' + res.pct + '%',
          metrics: [
            { label: "Resilience", pct: res.pct, valueText: res.pct + '%', color: "#ec4899" },
            { label: 'Tier', pct: res.band === 'high' ? 92 : res.band === 'mid' ? 64 : 38, valueText: res.band.toUpperCase(), color: "#8b5cf6" }
          ],
          takeawayLabel: t('scriptTitle'),
          takeaway: res.tier[lk + 'S'] || res.tier.enS,
          accent: "#ec4899",
          accent2: "#8b5cf6"
        });
        showToast(t('savedCard'));
      });
    }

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
