/* Breakup No-Contact Urge & Emotional Anchor Plan
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "Breakup No-Contact Urge & Emotional Anchor Plan | DopaBrain",
    "metaDesc": "Tempted to text an ex at midnight or check their social profile one more time? Ride out the 15-minute attachment-withdrawal wave locally with a grounding reality anchor.",
    "kicker": "HEARTBREAK RECOVERY • NO-CONTACT URGE ANCHOR",
    "heroTitle": "Breakup No-Contact Urge & Emotional Anchor Plan",
    "heroLead": "Tempted to text an ex at midnight or check their social profile one more time? Ride out the 15-minute attachment-withdrawal wave locally with a grounding reality anchor.",
    "chip1": "5 Contact Triggers",
    "chip2": "15-Min Urge Surf",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • CHECK WHAT IS TRIGGERING THE URGE RIGHT NOW (1 = CALM, 5 = INTENSE)",
    "step1Title": "What is pulling you back toward checking or texting right now?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: 1 honest reason the relationship ended (my reality anchor for hard nights, 100% local):",
    "ctaBtn": "Anchor My 15-Minute Urge Reset",
    "resultBadge": "STEP 2 • YOUR HEARTBREAK GROUNDING & NO-CONTACT PLAN",
    "noteTitle": "My Reality Anchor (Read Before Texting)",
    "meterLabel": "Emotional Self-Steadiness",
    "scriptTitle": "Self-Respecting Urge-Surfing Line",
    "stepsTitle": "3 Compassionate Moves When the Urge Peaks",
    "stickyTitle": "Want to understand why breakups trigger intense protest urges?",
    "stickySub": "Explore your relationship pattern with the free Attachment Style Test",
    "stickyBtn": "Attachment Test →",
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
    "title": "이별 후 연락 충동·SNS 염탐 멈춤 & 감정 앵커 플래너 | DopaBrain",
    "metaDesc": "새벽에 전 연인에게 연락하고 싶거나 SNS를 다시 확인하고 싶은 충동이 밀려오나요? 15분 애착 금단 파도를 비공개 현실 앵커로 안전하게 넘기세요.",
    "kicker": "이별 후 연락 충동 진정 · 노컨택 앵커 플래너",
    "heroTitle": "이별 후 연락 충동·SNS 염탐 멈춤 & 감정 앵커 플래너",
    "heroLead": "새벽에 전 연인에게 연락하고 싶거나 SNS를 다시 확인하고 싶은 충동이 밀려오나요? 15분 애착 금단 파도를 비공개 현실 앵커로 안전하게 넘기세요.",
    "chip1": "5가지 연락 충동",
    "chip2": "15분 파도 타기",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 지금 연락·확인 충동을 키우는 요인 점검 (1 = 잔잔함, 5 = 매우 강함)",
    "step1Title": "지금 마음을 다시 흔들어 연락·확인을 부추기는 가장 큰 원인은?",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
    "inputLabel": "선택: 이 관계가 끝날 수밖에 없었던 솔직한 현실 이유 1줄 (힘든 밤의 앵커, 100% 로컬):",
    "ctaBtn": "15분 충동 진정 & 현실 앵커 플랜 보기",
    "resultBadge": "2단계 • 이별 감정 안정 및 노컨택 보호 플랜",
    "noteTitle": "연락 전 다시 읽을 나의 현실 앵커",
    "meterLabel": "감정 자기 중심 지수",
    "scriptTitle": "충동 파도를 넘기는 자기 존중 문장",
    "stepsTitle": "연락 충동이 치솟을 때 나를 지키는 3단계",
    "stickyTitle": "이별 후 왜 이렇게 강한 불안과 연락 충동이 올라오는지 이해해 볼까요?",
    "stickySub": "무료 애착 유형 테스트로 나의 관계 패턴과 회복 포인트 확인",
    "stickyBtn": "애착 테스트 →",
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
    "title": "分手断联冲动与情绪锚定计划 | DopaBrain",
    "heroTitle": "分手断联冲动与情绪锚定计划",
    "heroLead": "本地写下清醒锚点，安全度过深夜想发消息或偷看前任动态的15分钟冲动波。",
    "metaDesc": "深夜忍不住想给前任发消息或再看一眼社交主页？本地写下清醒现实锚点，平稳度过15分钟依恋戒断冲动波。",
    "kicker": "失恋自我照顾 • 断联冲动稳固锚点",
    "chip1": "5种联系诱因",
    "chip2": "15分钟冲浪",
    "step1Badge": "第1步 • 检查此刻引发联系冲动的信号（1 = 平静，5 = 强烈）",
    "step1Title": "此刻是什么正把你拉回“想发消息或看一眼”的冲动边缘？",
    "inputLabel": "可选：这段关系结束的 1 条诚实原因（夜晚反复想起时的现实锚点，100% 本地）：",
    "ctaBtn": "锚定我的 15 分钟冲动稳定计划",
    "resultBadge": "第2步 • 你的失恋稳固与断联保护方案",
    "noteTitle": "我的现实锚点（发消息前必读）",
    "meterLabel": "情绪自我定力",
    "scriptTitle": "不掉尊严的冲动过渡句",
    "stepsTitle": "冲动达到顶峰时的 3 个自护动作",
    "stickyTitle": "想了解为什么分手后会引发这么强烈的联系冲动吗？",
    "stickySub": "体验免费依恋类型测试，看懂自己的关系模式",
    "stickyBtn": "依恋测试 →"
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
    "title": "失恋ノーコンタクト＆連絡衝動アンカー | DopaBrain",
    "heroTitle": "失恋ノーコンタクト＆連絡衝動アンカー",
    "heroLead": "深夜の連絡衝動やSNS確認の波を15分の現実アンカーで穏やかに乗り切ります。",
    "metaDesc": "深夜に元恋人へ連絡したくなったりSNSをもう一度見たくなる衝動。15分の愛着離脱の波をローカルの現実アンカーで穏やかにやり過ごします。",
    "kicker": "失恋ケア • ノーコンタクト衝動アンカー",
    "chip1": "5つの連絡トリガー",
    "chip2": "15分衝動サーフ",
    "step1Badge": "ステップ1 • 今の連絡・確認衝動の引き金を点検（1 = 穏やか、5 = 強い）",
    "step1Title": "いま心が揺れて連絡やプロフィール確認をしたくなる一番の要因は？",
    "inputLabel": "任意：この関係が終わった率直な現実的理由1行（夜のアンカー・100%ローカル）：",
    "ctaBtn": "15分衝動リセット・アンカーを作成",
    "resultBadge": "ステップ2 • 感情安定＆ノーコンタクト保護プラン",
    "noteTitle": "連絡する前に読み返す現実アンカー",
    "meterLabel": "感情の自己安定度",
    "scriptTitle": "衝動の波を越える自己尊重フレーズ",
    "stepsTitle": "連絡衝動のピークで自分を守る3ステップ",
    "stickyTitle": "なぜ別れの後にこれほど強い連絡衝動が出るのか理解しますか？",
    "stickySub": "無料の愛着スタイル診断で自分のパターンを見る",
    "stickyBtn": "愛着診断 →"
  },
  "es": {
    "title": "Ancla Emocional para Mantener el Contacto Cero tras una Ruptura | DopaBrain",
    "metaDesc": "¿Tentado de escribirle a tu ex a medianoche o revisar su perfil una vez más? Surfea la ola de abstinencia de 15 minutos con un ancla realista y privada.",
    "kicker": "DUELO DE RUPTURA • ANCLA DE CONTACTO CERO",
    "heroTitle": "Plan de Anclaje y Contacto Cero tras una Ruptura",
    "heroLead": "¿Tentado de escribir a tu ex de noche o mirar sus historias otra vez? Supera el pico de 15 minutos en tu navegador con un ancla honesta que cuide tu dignidad.",
    "chip1": "5 Detonantes de contacto",
    "chip2": "Ola de 15 min",
    "chip3": "100% Privado (local)",
    "step1Badge": "PASO 1 • MIDE QUÉ DISPARA EL IMPULSO AHORA (1 = SERENO, 5 = MUY FUERTE)",
    "step1Title": "¿Qué te está empujando hacia escribir o espiar redes ahora mismo?",
    "step1Sub": "Tus datos nunca salen de tu navegador local.",
    "inputLabel": "Opcional: 1 razón honesta por la que terminó (mi ancla para noches difíciles, 100% local):",
    "ctaBtn": "Fijar mi ancla de 15 minutos",
    "resultBadge": "PASO 2 • TU PLAN DE CONTENCIÓN Y CONTACTO CERO",
    "noteTitle": "Mi ancla de realidad (leer antes de escribir)",
    "meterLabel": "Estabilidad y autorespeto emocional",
    "scriptTitle": "Frase de respeto propio para surfear el impulso",
    "stepsTitle": "3 pasos compasivos cuando el impulso alcanza su pico",
    "stickyTitle": "¿Quieres entender por qué las rupturas disparan tanta urgencia de contacto?",
    "stickySub": "Explora tu estilo afectivo con el Test gratuito de Apego",
    "stickyBtn": "Test de apego →",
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
    "title": "Âncora Emocional de Contato Zero Pós-Término | DopaBrain",
    "metaDesc": "Tentado a mandar mensagem para o ex de madrugada ou checar o perfil só mais uma vez? Atravesse a onda de 15 minutos localmente com uma âncora de realidade.",
    "kicker": "RECUPERAÇÃO PÓS-TÉRMINO • ÂNCORA DE CONTATO ZERO",
    "heroTitle": "Plano de Âncora Emocional e Contato Zero no Término",
    "heroLead": "Quase mandando mensagem de madrugada ou espiando os stories mais uma vez? Atravesse o pico de abstinência de 15 minutos com proteção emocional privada.",
    "chip1": "5 Gatilhos de contato",
    "chip2": "Onda de 15 min",
    "chip3": "100% Privado (local)",
    "step1Badge": "PASSO 1 • MEÇA O QUE PUXA O IMPULSO AGORA (1 = CALMO, 5 = INTENSO)",
    "step1Title": "O que está puxando você para checar o perfil ou escrever agora?",
    "step1Sub": "Suas respostas ficam 100% no navegador local — zero dados enviados.",
    "inputLabel": "Opcional: 1 motivo honesto pelo qual terminou (minha âncora para noites difíceis):",
    "ctaBtn": "Ancorar meu reset de impulso de 15 min",
    "resultBadge": "PASSO 2 • SEU PLANO DE ATERRAMENTO E CONTATO ZERO",
    "noteTitle": "Minha âncora de realidade (ler antes de digitar)",
    "meterLabel": "Firmeza e autorrespeito emocional",
    "scriptTitle": "Frase de autorrespeito para surfar o impulso",
    "stepsTitle": "3 atitudes gentis no pico da vontade de escrever",
    "stickyTitle": "Quer entender por que términos geram impulsos tão intensos de reaproximação?",
    "stickySub": "Explore seu padrão no Teste gratuito de Estilo de Apego",
    "stickyBtn": "Teste de apego →",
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
    "title": "Trennung-No-Contact- & Impuls-Anker | DopaBrain",
    "heroTitle": "Trennung-No-Contact- & Impuls-Anker",
    "heroLead": "Überstehe nächtliche Schreibimpulse und Profil-Checks mit einem klaren Realitätsanker.",
    "metaDesc": "Spätabends versucht, dem Ex zu schreiben oder noch einmal das Profil zu checken? Surfe die 15-Minuten-Bindungsentzugs-Welle lokal mit deinem klaren Realitätsanker.",
    "kicker": "TRENNUNGSHEILUNG • NO-CONTACT-IMPULS-ANKER",
    "chip1": "5 Kontakt-Trigger",
    "chip2": "15-Min-Urge-Surf",
    "step1Badge": "SCHRITT 1 • AKTUELLEN SCHREIBIMPULS PRÜFEN (1 = RUHIG, 5 = STARK)",
    "step1Title": "Was zieht dich gerade zurück zum Handy oder Profil-Check?",
    "inputLabel": "Optional: 1 ehrlicher Grund, warum die Beziehung endete (mein Realitätsanker, 100 % lokal):",
    "ctaBtn": "Meinen 15-Min-Impuls-Anker setzen",
    "resultBadge": "SCHRITT 2 • DEIN TRENNUNGS- & NO-CONTACT-SCHUTZPLAN",
    "noteTitle": "Mein Realitätsanker (vor dem Schreiben lesen)",
    "meterLabel": "Emotionale Standfestigkeit",
    "scriptTitle": "Selbstachtender Satz für den Impuls-Moment",
    "stepsTitle": "3 mitfühlende Schritte auf dem Wellen-Gipfel",
    "stickyTitle": "Verstehen, warum Trennungen so heftige Protest-Impulse auslösen?",
    "stickySub": "Kostenlosen Bindungstyp-Test entdecken",
    "stickyBtn": "Bindungstyp →"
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
    "title": "Ancre No-Contact & Apaisement Rupture | DopaBrain",
    "heroTitle": "Ancre No-Contact & Apaisement Rupture",
    "heroLead": "Traversez l’envie d’écrire ou de regarder son profil en 15 min avec un ancrage lucide.",
    "metaDesc": "Tenté d’envoyer un message la nuit ou de vérifier le profil de votre ex ? Surfez la vague de sevrage affectif de 15 min avec un ancrage lucide et bienveillant.",
    "kicker": "RÉCUPÉRATION RUPTURE • ANCRE NO-CONTACT",
    "chip1": "5 Déclencheurs",
    "chip2": "Vague 15 Min",
    "step1Badge": "ÉTAPE 1 • FORCE DE L’ENVIE ACTUELLE (1 = CALME, 5 = INTENSE)",
    "step1Title": "Qu’est-ce qui vous pousse à écrire ou vérifier son profil en ce moment ?",
    "inputLabel": "Optionnel : 1 raison honnête expliquant la fin de la relation (ancrage 100 % local) :",
    "ctaBtn": "Ancrer mon apaisement de 15 minutes",
    "resultBadge": "ÉTAPE 2 • VOTRE PLAN D’ANCRAGE ET NO-CONTACT",
    "noteTitle": "Mon ancrage réel (à relire avant d’écrire)",
    "meterLabel": "Stabilité émotionnelle",
    "scriptTitle": "Phrase respectueuse de surf sur l’envie",
    "stepsTitle": "3 gestes doux quand l’envie atteint son pic",
    "stickyTitle": "Comprendre pourquoi la rupture déclenche de si fortes envies de contact ?",
    "stickySub": "Explorez le test gratuit Style d’Attachement",
    "stickyBtn": "Test Attachement →"
  },
  "ru": {
    "title": "Якорь бесконтактного восстановления | DopaBrain",
    "heroTitle": "Якорь бесконтактного восстановления",
    "heroLead": "Переждите ночной порыв написать бывшему за 15 минут с опорой на реальность.",
    "back": "← Wellness Lab"
  },
  "hi": {
    "title": "ब्रेकअप नो-कॉन्टैक्ट व इमोशनल एंकर प्लान | DopaBrain",
    "heroTitle": "ब्रेकअप नो-कॉन्टैक्ट व इमोशनल एंकर प्लान",
    "heroLead": "आधी रात मैसेज करने या प्रोफ़ाइल देखने की बेचैनी को 15 मिनट में शांत करें।",
    "back": "← Wellness Lab"
  },
  "id": {
    "title": "Jangkar No-Contact & Reda Impuls Putus Cinta | DopaBrain",
    "heroTitle": "Jangkar No-Contact & Reda Impuls Putus Cinta",
    "heroLead": "Lewati dorongan chat mantan di tengah malam secara privat dalam 15 menit.",
    "back": "← Wellness Lab"
  },
  "tr": {
    "title": "Ayrılık Sonrası İletişimsizlik ve Dürtü Çapası | DopaBrain",
    "heroTitle": "Ayrılık Sonrası İletişimsizlik ve Dürtü Çapası",
    "heroLead": "Gece mesaj atma ve profil kontrol dürtüsünü 15 dakikalık gerçeklik çapasıyla aşın.",
    "back": "← Wellness Lab"
  }
};

  var AXES = [
  {
    "id": "late_night_loneliness",
    "en": "Evening Quiet Spike — Urge hits hardest after 10 PM when daily distractions stop",
    "ko": "밤 10시 이후 외로움 — 하루 소음이 멎는 늦은 밤에 그리움과 충동이 급격히 커짐",
    "zh": "深夜安静放大 — 晚上 10 点后日常喧嚣停下时，思念与联系冲动骤然涌来",
    "ja": "夜22時以降の静寂ショック — 日中の予定が止まる夜に急激に寂しさと連絡欲が強まる",
    "de": "Abendliche Stille — Nach 22 Uhr ohne Ablenkung schlägt das Vermissen voll zu",
    "fr": "Pic du soir calme — L’envie frappe fort après 22 h quand les distractions cessent",
    "es": "Silencio nocturno — El impulso golpea más fuerte tras las 22:00 sin distracciones",
    "pt": "Pico no silêncio noturno — A vontade bate mais forte após 22h sem distrações"
  },
  {
    "id": "euphoric_recall",
    "en": "Euphoric Recall — Remembering only the highlight reel while forgetting why it hurt",
    "ko": "미화된 기억 편향 — 아팠던 이유는 잊고 좋았던 몇 장면만 반복 재생함",
    "zh": "滤镜怀旧记忆 — 脑海反复回放少数甜蜜画面，却把当时受过伤的真实原因全忘了",
    "ja": "美化記憶バイアス — 傷ついた理由は忘れ、良かった数場面だけを繰り返し再生してしまう",
    "de": "Verklärte Erinnerung — Nur die Highlight-Momente abspielen und den Schmerz vergessen",
    "fr": "Mémoire sélective — Revoir uniquement les beaux moments en oubliant la douleur",
    "es": "Memoria selectiva — Recordar solo los mejores momentos y olvidar por qué dolió",
    "pt": "Lembrança idealizada — Recordar só os bons momentos e esquecer o que machucava"
  },
  {
    "id": "profile_checking",
    "en": "Digital Breadcrumb Check — Looking at stories, likes, or \"last seen\" timestamps",
    "ko": "SNS 염탐 습관 — 스토리·접속 시간·좋아요 흔적을 자꾸 확인하고 싶어짐",
    "zh": "数字脚印偷看 — 忍不住看限时动态、点赞记录或“最后在线时间”",
    "ja": "SNS足跡チェック — ストーリー・いいね・最終オンライン時刻を覗いてしまう",
    "de": "Digitales Krümelsuchen — Storys, Likes oder „Zuletzt online“-Zeitstempel checken",
    "fr": "Vérification numérique — Guetter stories, mentions j’aime ou statut en ligne",
    "es": "Rastreo digital — Mirar historias, me gusta o última hora de conexión",
    "pt": "Checagem digital — Olhar stories, curtidas ou horário de \"visto por último\""
  },
  {
    "id": "closure_fantasy",
    "en": "One-More-Talk Fantasy — Believing one clean text will finally give magical closure",
    "ko": "마지막 대화 환상 — 딱 한 번만 더 말하면 깔끔한 마무리가 될 거라 기대함",
    "zh": "“最后再聊清一次”幻想 — 相信只要再发一条坦诚消息就能 magically 彻底释怀",
    "ja": "最後の話し合い幻想 — もう一度だけ綺麗に話せば魔法のように区切りがつくと思う",
    "de": "Abschluss-Fantasie — Glauben, eine einzige perfekte Nachricht bringe endlich Frieden",
    "fr": "Fantasme du dernier message — Croire qu’une discussion suffira pour clore d’un coup",
    "es": "Fantasía de cierre mágico — Creer que un último mensaje traerá paz definitiva",
    "pt": "Fantasia da última conversa — Acreditar que uma mensagem vai dar fechamento mágico"
  },
  {
    "id": "dopamine_habit",
    "en": "Texting Reflex — Missing the routine habit of sharing small daily moments with someone",
    "ko": "일상 공유 습관 공백 — 특별한 감정보다 소소한 일상을 보낼 상대가 비어 허전함",
    "zh": "发消息习惯空缺 — 比起具体某个人，只是不习惯日常琐事少了一个固定分享对象",
    "ja": "連絡習慣の空白 — 特別な未練より、日常の小ネタを送る習慣がぽっかり空いて寂しい",
    "de": "Schreibgewohnheits-Reflex — Einfach die tägliche Routine des Teilens vermissen",
    "fr": "Réflexe d’habitude — Manque de la simple routine de partager les petits moments",
    "es": "Reflejo de hábito — Echar de menos compartir pequeños detalles diarios por chat",
    "pt": "Reflexo do hábito diário — Sentir falta da rotina de mandar pequenas coisas do dia"
  }
];

  var TIERS = {
  "low": {
    "enT": "Peak Withdrawal Wave — Do Not Text Tonight; Surf 15 Minutes First",
    "koT": "애착 금단 파도 절정 — 오늘 밤은 보내지 말고 15분만 먼저 버텨 보세요",
    "enD": "Neuroimaging research (Fisher et al., 2010) shows romantic rejection activates the exact reward-craving circuitry as physical withdrawal. Every profile peek or impulsive text resets the craving clock back to Day 0; riding out 15 minutes lets the chemical spike fade naturally.",
    "koD": "뇌영상 연구(Fisher et al., 2010)에 따르면 이별 직후의 연락 충동은 실제 금단 회로와 동일한 보상 갈망 반응입니다. 프로필을 한 번 보거나 메시지를 보내면 회복 시계가 다시 0일로 돌아가므로, 지금 딱 15분만 파도를 넘기세요.",
    "enS": "\"Missing someone is a normal nervous-system wave, not proof that I should go back. I can wait 24 hours before deciding anything.\"",
    "koS": "\"그리움이 밀려오는 건 정상적인 신경계 파도일 뿐, 다시 돌아가야 한다는 신호가 아니야. 어떤 결정도 최소 24시간 뒤로 미룰게.\"",
    "enL": [
      "Write the message you want to send in a private Notes app (never in the chat box) and wait 24 hours.",
      "Mute or archive their chat & social profiles so accidental scrolling cannot ambush you.",
      "Text a safe friend instead (\"Need a quick distraction—tell me the funniest thing from your week!\")."
    ],
    "koL": [
      "보내고 싶은 말은 대화창이 아닌 개인 메모장에만 적고 정확히 24시간 보류하세요.",
      "우연히 화면에 뜨지 않도록 대화방 보관·SNS 뮤트 처리로 시야에서 잠시 분리하세요.",
      "전 연인 대신 믿을 수 있는 친구에게 \"잠깐 기분 전환하게 요즘 재밌었던 얘기 하나만 해줘\"라고 연락하세요."
    ],
    "zhT": "依恋戒断波峰期 — 今晚千万别发，先稳稳度过 15 分钟再说",
    "jaT": "離脱の波のピーク — 今夜は送らず、まず15分だけ波をやり過ごしましょう",
    "deT": "Akute Entzugswelle — Heute Nacht nicht schreiben; erst 15 Min überstehen",
    "frT": "Pic de sevrage — N’écrivez pas ce soir ; laissez d’abord passer 15 minutes",
    "zhD": "神经影像研究（Fisher et al., 2010）显示，失恋后的渴望激活的正是与戒断高度相似的大脑奖赏回路。每次偷看主页或冲动发消息，都会把愈合计时器拨回第 0 天；先撑过 15 分钟，化学波峰就会自然回落。",
    "jaD": "脳科学の研究(Fisher et al., 2010)では、失恋直後の連絡欲求は身体的な離脱反応に近い報酬渇望回路と重なります。SNS確認や送信のたびに回復時計が0日目へ戻るため、まず15分待つことで波が自然に引きます。",
    "deD": "Hirnstudien (Fisher et al., 2010) zeigen: Zurückweisung aktiviert dasselbe Verlangenssystem wie Entzug. Jeder Profil-Check setzt den Heilungs-Timer auf Tag 0 zurück – 15 Minuten Abwarten lässt die Welle abebben.",
    "frD": "Les études d’imagerie (Fisher et al., 2010) montrent que le rejet amoureux active les circuits du sevrage. Chaque coup d’œil ou message remet le compteur à zéro ; attendre 15 min laisse retomber le pic.",
    "zhS": "“想念只是正常的神经系统波动，而不是我必须回去的证明。任何决定都可以等 24 小时后再说。”",
    "jaS": "「恋しさが湧くのは神経系の自然な波であって、戻るべきサインではない。決断はすべて24時間先に延ばせる。」",
    "deS": "„Jemanden zu vermissen ist eine normale Welle des Nervensystems, kein Beweis zurückzugehen. Ich warte 24 Stunden vor jeder Entscheidung.“",
    "frS": "« Ressentir le manque est une vague normale du système nerveux, pas un signal d’y retourner. J’attends 24 h avant toute décision. »",
    "zhL": [
      "把想说的话只写在私密备忘录（绝不打进聊天框），并强制自己等满 24 小时。",
      "先将对话折叠归档并静音对方社交动态，防止刷新时被意外偷袭。",
      "立刻转而给可靠朋友发一条消息：“我需要分散下注意力——快跟我讲件你这周最搞笑的事！”"
    ],
    "jaL": [
      "送りたい言葉はトーク欄ではなく個人のメモ帳だけに書き、正確に24時間保留します。",
      "視界に偶然入らないようトークの非表示・SNSのミュートで一時的に守ります。",
      "代わりに信頼できる友人へ「気分転換に今週いちばん面白かった話して！」と連絡しましょう。"
    ],
    "deL": [
      "Die Nachricht in eine private Notiz-App schreiben (nie ins Chatfeld) und 24 Std warten.",
      "Chat archivieren und Profile stummschalten, damit nichts zufällig im Feed aufploppt.",
      "Stattdessen einem guten Freund schreiben: „Brauche kurze Ablenkung – erzähl mir was Lustiges!“"
    ],
    "frL": [
      "Écrivez votre message dans une note privée (jamais dans la discussion) et attendez 24 h.",
      "Mettez ses fils et profils en sourdine pour éviter les apparitions par surprise.",
      "Écrivez plutôt à un ami de confiance pour vous changer les idées tout de suite."
    ],
    "esT": "Pico de abstinencia — No escribas esta noche; surfea primero 15 minutos",
    "esD": "Estudios de neuroimagen (Fisher et al., 2010) muestran que el rechazo activa los mismos circuitos de recompensa que una abstinencia física. Cada vistazo reinicia el contador al Día 0; esperar 15 minutos deja pasar la ola química.",
    "esS": "\"Echar de menos es una ola normal del sistema nervioso, no prueba de que deba volver. Puedo esperar 24 horas antes de decidir nada.\"",
    "esL": [
      "Escribe lo que quieres decir en una app privada de Notas (nunca en el chat) y espera 24 horas.",
      "Silencia o archiva su chat y perfil para evitar emboscadas al hacer scroll.",
      "Escribe mejor a una amistad segura (\"Necesito distracción rápida: cuéntame algo bueno de tu semana\")."
    ],
    "ptT": "Pico de abstinência — Não escreva hoje à noite; atravesse 15 minutos primeiro",
    "ptD": "Pesquisas de neuroimagem (Fisher et al., 2010) mostram que a rejeição ativa o mesmo circuito de desejo da abstinência. Cada espiada no perfil zera a contagem; esperar 15 minutos deixa o pico químico cair.",
    "ptS": "\"Sentir saudade é uma onda normal do sistema nervoso, não sinal de que devo voltar. Posso esperar 24 horas antes de decidir.\"",
    "ptL": [
      "Escreva o desabafo num aplicativo privado de Notas (nunca no chat) e espere 24 horas.",
      "Silencie ou arquive a conversa e os perfis para evitar gatilhos ao abrir o celular.",
      "Mande mensagem para um amigo seguro (\"Preciso de distração rápida — me conta algo leve da sua semana!\")."
    ]
  },
  "mid": {
    "enT": "Passing Nostalgia Wave — Redirect the Daily Habit Loop",
    "koT": "지나가는 그리움 파도 — 비어 있는 일상 공유 습관만 안전하게 채우세요",
    "enD": "Your rational clarity is returning; most of the tug now is simply an unreplaced daily routine (morning coffee, commute texts). Building two fresh micro-rituals accelerates healing.",
    "koD": "이성적 중심이 점점 돌아오고 있습니다. 지금의 허전함은 사랑 자체보다 비어 있는 일상 루틴 때문입니다. 작은 대체 습관 2개만 넣어도 훨씬 빨리 편해집니다.",
    "enS": "\"I can honor the good memories while trusting the honest reasons I moved forward.\"",
    "koS": "\"좋았던 기억은 그대로 존중하되, 앞으로 나아가기로 한 솔직한 이유를 신뢰할게.\"",
    "enL": [
      "Swap the old texting time slot (e.g., commute or bedtime) with a favorite podcast or walk.",
      "Re-read your reality anchor line whenever nostalgic recall creeps in.",
      "Plan one small offline joy to look forward to this weekend."
    ],
    "koL": [
      "예전에 주로 연락하던 시간대(출퇴근·취침 전)를 좋아하는 오디오나 산책으로 교체하세요.",
      "미화된 기억이 떠오를 때마다 위에 적어둔 현실 앵커 1줄을 조용히 다시 읽으세요.",
      "이번 주말 내가 온전히 기대할 수 있는 작은 오프라인 즐거움 1개를 예약하세요."
    ],
    "zhT": "怀旧余波期 — 温柔替换空出来的日常分享惯性",
    "jaT": "過ぎゆく懐かしさの波 — 空いた日常ルーティンを新しい習慣で満たしましょう",
    "deT": "Abklingende Nostalgie — Den leeren Alltags-Loop gezielt umlenken",
    "frT": "Vague de nostalgie passagère — Redirigez l’habitude quotidienne",
    "zhD": "你的理性清晰正在回到手里；此刻大多数拉扯其实只是日常空白（早安咖啡或通勤闲聊的惯性）。建立两个新微仪式会加速愈合。",
    "jaD": "理性の中心が戻りつつあります。今の寂しさの多くは愛情そのものより「空いた毎日の習慣」によるもの。小さな代替ルーティン2つでぐっと楽になります。",
    "deD": "Ihre Klarheit kehrt zurück; der stärkste Zug ist oft nur eine unbesetzte Alltagsroutine. Zwei neue kleine Rituale beschleunigen das Heilen spürbar.",
    "frD": "Votre lucidité revient ; l’attraction actuelle tient surtout à des routines du quotidien laissées vides. Deux nouveaux petits rituels accélèrent l’apaisement.",
    "zhS": "“我能尊重曾经美好的记忆，同时依然信任自己选择走出来的诚实理由。”",
    "jaS": "「良かった記憶はそのまま大切にしつつ、前に進むと決めた誠実な理由を信じる。」",
    "deS": "„Ich darf gute Erinnerungen ehren und trotzdem den ehrlichen Gründen vertrauen, weiterzugehen.“",
    "frS": "« Je peux honorer les beaux souvenirs tout en faisant confiance aux raisons honnêtes d’avancer. »",
    "zhL": [
      "把过去常聊天的时间段（通勤或睡前）换成喜欢的播客或散步。",
      "每当滤镜怀旧涌上心头，立刻回头重读一遍上面写的“现实锚点”。",
      "给自己安排 1 个本周末真正期待的线下小快乐。"
    ],
    "jaL": [
      "よく連絡していた時間帯（通勤や就寝前）を好きなラジオや散歩に入れ替えます。",
      "美化された記憶が浮かぶたび、上に書いた現実アンカー1行を読み返します。",
      "今週末自分が心から楽しめる小さなオフライン予定を1つ入れます。"
    ],
    "deL": [
      "Die frühere Schreibzeit (z. B. Arbeitsweg oder Abend) mit einem Podcast oder Spaziergang füllen.",
      "Bei verklärtem Rückblick sofort Ihren eigenen Realitätsanker wiederlesen.",
      "Eine kleine Offline-Freude für dieses Wochenende fest einplanen."
    ],
    "frL": [
      "Remplacez l’ancien créneau d’échanges par un podcast apprécié ou une promenade.",
      "Relisez votre ancrage réel dès que la nostalgie enjolivée revient.",
      "Planifiez un petit plaisir hors ligne rien que pour vous ce week-end."
    ],
    "esT": "Ola pasajera de nostalgia — Redirige el hueco del hábito diario",
    "esD": "Tu claridad racional vuelve; gran parte del tirón es una franja vacía del día (café matinal, trayecto). Dos micro-rituales nuevos aceleran la calma.",
    "esS": "\"Puedo honrar los buenos recuerdos confiando en las razones honestas por las que seguí adelante.\"",
    "esL": [
      "Ocupa la franja horaria en que solían hablar con un pódcast o caminata.",
      "Relee tu ancla realista cada vez que vuelva la idealización.",
      "Agenda un pequeño plan agradable offline para este fin de semana."
    ],
    "ptT": "Onda passageira de nostalgia — Redirecione o vazio do hábito",
    "ptD": "Sua clareza racional está voltando; o puxão maior agora é uma rotina diária sem substituto.",
    "ptS": "\"Posso respeitar boas lembranças confiando nos motivos honestos que me trouxeram até aqui.\"",
    "ptL": [
      "Preencha o horário antigo de mensagens com podcast favorito ou caminhada.",
      "Releia sua âncora de realidade sempre que bater a lembrança idealizada.",
      "Planeje um pequeno programa offline agradável no fim de semana."
    ]
  },
  "high": {
    "enT": "Steady Emotional Grounding — Real Healing Momentum",
    "koT": "단단해진 감정 중심 — 진짜 회복과 자립의 궤도에 올랐습니다",
    "enD": "You are observing passing waves with calm dignity rather than acting on impulse. Keep investing this reclaimed energy into your friendships, health, and future.",
    "koD": "충동에 휘둘리지 않고 감정의 파도를 품위 있게 바라보고 계십니다. 되찾은 이 소중한 에너지를 나의 건강과 인간관계, 미래에 투자하세요.",
    "enS": "\"My peace and self-respect matter more than temporary relief.\"",
    "koS": "\"잠시의 안도감보다 나의 평온함과 자기 존중이 훨씬 더 소중하다.\"",
    "enL": [
      "Acknowledge how much calmer you feel compared to two weeks ago.",
      "Keep social-media boundaries clean while healing completes.",
      "Channel fresh bandwidth into a personal goal or curiosity you put on hold."
    ],
    "koL": [
      "2주 전보다 훨씬 차분해진 자신의 회복력을 스스로 인정해 주세요.",
      "완전히 단단해질 때까지 SNS 경계는 깔끔하게 유지하세요.",
      "그동안 미뤄뒀던 나만의 목표나 호기심에 에너지를 쏟아 보세요."
    ],
    "zhT": "沉稳的自我扎根 — 已经踏上真实愈合与自新轨道",
    "jaT": "確かな自己安定 — 本物の回復と自立の軌道に乗っています",
    "deT": "Stabile emotionale Erdung — Spürbarer Heilungs-Fortschritt",
    "frT": "Ancrage émotionnel solide — Véritable dynamique d’apaisement",
    "zhD": "你已经能带着体面与平静观察来去的情绪波纹，而不再被冲动牵着走。把这份夺回的精力投给友情、健康和自己的未来吧。",
    "jaD": "衝動に振り回されず感情の波を品位をもって見送れるようになっています。取り戻したエネルギーを健康や友人関係、未来に注ぎましょう。",
    "deD": "Sie beobachten aufkommende Wellen ruhig und würdevoll statt impulsiv zu handeln. Investieren Sie diese gewonnene Kraft in Freundschaften, Gesundheit und Zukunft.",
    "frD": "Vous observez les vagues avec dignité et recul sans agir sous l’impulsion. Réinvestissez cette énergie retrouvée dans vos liens, votre santé et vos projets.",
    "zhS": "“我的内心安宁与自尊，比一时的心理安慰珍贵得多。”",
    "jaS": "「一瞬の安心感よりも、私自身の平穏と自己尊重の方がずっと大切だ。」",
    "deS": "„Mein innerer Frieden und Selbstrespekt sind mir wichtiger als kurzfristige Erleichterung.“",
    "frS": "« Ma paix intérieure et le respect de moi-même valent bien plus qu’un soulagement passager. »",
    "zhL": [
      "真心肯定自己：相比两周前的状态，你已经稳重平静了许多。",
      "在彻底稳固之前，继续保持干净清爽的社交媒体边界。",
      "把重新收回来的注意力投入到此前搁置的个人目标或新鲜好奇心上。"
    ],
    "jaL": [
      "2週間前よりずっと落ち着いてきた自分の回復力を素直に認めてあげましょう。",
      "完全に整うまではSNS上のきれいな境界線を維持します。",
      "戻ってきた余力を、ずっと温めていた自分の目標や好奇心に注ぎましょう。"
    ],
    "deL": [
      "Anerkennen, wie viel ruhiger Sie sich im Vergleich zu vor zwei Wochen fühlen.",
      "Social-Media-Grenzen sauber halten, bis die Heilung rund ist.",
      "Frische Energie in ein lange aufgeschobenes persönliches Projekt stecken."
    ],
    "frL": [
      "Reconnaissez combien vous êtes déjà plus serein qu’il y a deux semaines.",
      "Maintenez des limites nettes sur les réseaux jusqu’à complète cicatrisation.",
      "Orientez cette énergie neuve vers un projet personnel mis en attente."
    ],
    "esT": "Estabilidad emocional firme — Avance real de recuperación",
    "esD": "Observas olas pasajeras con dignidad sin actuar por impulso. Sigue invirtiendo esa energía en amistades, salud y proyectos.",
    "esS": "\"Mi paz y mi dignidad valen mucho más que un alivio momentáneo.\"",
    "esL": [
      "Reconoce cuánto más sereno te sientes respecto a hace dos semanas.",
      "Mantén limpios los límites digitales mientras termina el duelo.",
      "Canaliza el espacio mental hacia una meta personal postergada."
    ],
    "ptT": "Aterramento emocional firme — Progresso real de cura",
    "ptD": "Você observa ondas passageiras com serenidade sem agir no impulso. Siga investindo em amizades e projetos seus.",
    "ptS": "\"Minha paz e autorrespeito valem mais que um alívio momentâneo.\"",
    "ptL": [
      "Reconheça o quanto está mais tranquilo do que há duas semanas.",
      "Mantenha limites digitais limpos enquanto o ciclo fecha.",
      "Direcione sua energia livre para uma curiosidade ou meta adiada."
    ]
  }
};

  var STORAGE_KEY = "dopabrain_breakup_anchor_v1";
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
      window.gtag('event', "breakup_anchor_complete", {
        tool_slug: "breakup-no-contact-anchor",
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
      var shareUrl = "https://dopabrain.com/portal/tools/breakup-no-contact-anchor.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
      }
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute();
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "breakup-no-contact-anchor",
        filename: 'dopabrain-breakup-no-contact-anchor-card.png',
        badge: "HEARTBREAK RECOVERY • NO-CONTACT URGE ANCHOR",
        headline: pickTier(res.tier, 'T'),
        subtitle: t('meterLabel') + ': ' + res.pct + '%',
        metrics: [
          { label: 'Index', value: res.pct + '%' },
          { label: 'Mode', value: res.band.toUpperCase() }
        ],
        quote: pickTier(res.tier, 'S'),
        accent: "#ec4899",
        accent2: "#6366f1"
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
