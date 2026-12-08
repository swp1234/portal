/* Nervous System State Mapper & Reset Guide
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "Nervous System State Mapper & Reset Guide | DopaBrain",
    "metaDesc": "Unsure whether your body needs calming down (wired/tense) or gentle warming up (numb/flat)? Map 5 somatic cues locally to match the right regulation move to your actual state.",
    "kicker": "AUTONOMIC CHECK-IN • STATE-MATCHED RESET",
    "heroTitle": "Nervous System State Mapper & Reset Guide",
    "heroLead": "Unsure whether your body needs calming down (wired/tense) or gentle warming up (numb/flat)? Map 5 somatic cues locally to match the right regulation move to your actual state.",
    "chip1": "5 Somatic Cues",
    "chip2": "State-Matched Reset",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • CHECK CURRENT BODY SIGNALS (1 = STEADY, 5 = INTENSE)",
    "step1Title": "What signals is your nervous system broadcasting right now?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: One neutral object or texture I can notice in the room right now (100% local):",
    "ctaBtn": "Map My State & Reset",
    "resultBadge": "STEP 2 • YOUR STATE-MATCHED REGULATION MENU",
    "noteTitle": "My Present-Room Sensory Anchor",
    "meterLabel": "Grounded Safety Baseline",
    "scriptTitle": "Somatic Orienting Cue",
    "stepsTitle": "3 Body-First Moves Matched to Right Now",
    "stickyTitle": "Want a broader picture of your weekly stress load?",
    "stickySub": "Take the free 2-min Stress Check + 7-day reset",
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
    "savedCard": "1080×1920 PNG Summary Card saved!"
  },
  "ko": {
    "title": "자율신경 상태 매퍼 & 맞춤 리셋 가이드 | DopaBrain",
    "metaDesc": "지금 내 몸에 필요한 것이 진정(과각성)인지 부드러운 활력(저각성·무기력)인지 헷갈리나요? 5가지 신체 신호를 점검해 현재 상태에 맞는 안정화 단계를 받으세요.",
    "kicker": "자율신경 상태 지도 · 맞춤 안정화 랩",
    "heroTitle": "자율신경 상태 매퍼 & 맞춤 리셋 가이드",
    "heroLead": "지금 내 몸에 필요한 것이 진정(과각성)인지 부드러운 활력(저각성·무기력)인지 헷갈리나요? 5가지 신체 신호를 점검해 현재 상태에 맞는 안정화 단계를 받으세요.",
    "chip1": "5가지 신체 신호",
    "chip2": "상태별 맞춤 리셋",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 현재 신체·자율신경 신호 확인 (1 = 안정적, 5 = 강함)",
    "step1Title": "지금 내 몸과 자율신경이 보내는 신호는 어떤가요?",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
    "inputLabel": "선택: 지금 방 안에서 눈에 보이는 편안한 사물이나 촉감 1가지 (100% 로컬):",
    "ctaBtn": "내 자율신경 상태 & 리셋 확인",
    "resultBadge": "2단계 • 현재 상태 맞춤 자율신경 안정 메뉴",
    "noteTitle": "지금 이 공간의 안전 앵커",
    "meterLabel": "현재 신경계 안정 여유도",
    "scriptTitle": "신경계를 안심시키는 문장",
    "stepsTitle": "지금 바로 적용할 신체 우선 안정화 3단계",
    "stickyTitle": "최근 한 주 전체 스트레스 부하도 함께 점검해 볼까요?",
    "stickySub": "무료 2분 스트레스 체크 + 7일 회복 가이드",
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
    "savedCard": "1080×1920 요약 카드를 저장했습니다!"
  },
  "zh": {
    "title": "自主神经状态图谱与减压指南 | DopaBrain",
    "heroTitle": "自主神经状态图谱与减压指南",
    "heroLead": "评估5项身体信号，区分亢奋与低落并匹配最合适的当下调节步骤。",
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
    "kicker": "自主神经即时扫描 • 匹配当前状态的重置",
    "chip1": "5 大身体信号",
    "chip2": "状态匹配重置",
    "step1Badge": "第 1 步 • 觉察此刻身体信号（1 = 平稳，5 = 强烈）",
    "step1Title": "你的神经系统此刻正在向你发出哪些信号？",
    "inputLabel": "可选：此刻房间里我能看到的一个中性物体或触感（100% 本地）：",
    "ctaBtn": "映射当前状态并生成重置",
    "resultBadge": "第 2 步 • 为此刻身体状态定制的调节菜单",
    "noteTitle": "我此刻房间里的感官锚点",
    "meterLabel": "当下平稳安全基准线",
    "scriptTitle": "躯体定向安抚提醒语",
    "stepsTitle": "最贴合此刻状态的 3 个身体优先动作",
    "stickyTitle": "想更全面地了解近期整体压力负荷吗？",
    "stickySub": "做一次免费 2 分钟压力自测 + 7 天方案",
    "stickyBtn": "压力检测 →",
    "copied": "已复制提示语！",
    "shared": "已复制链接！",
    "savedCard": "已保存 1080×1920 总结卡 (PNG)！"
  },
  "ja": {
    "title": "自律神経ステート・マッパー | DopaBrain",
    "heroTitle": "自律神経ステート・マッパー",
    "heroLead": "5つの身体サインから今の緊張・低活性を見分け、状態に合う調整法を提案します。",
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
    "kicker": "自律神経チェックイン • 今の状態に合うリセット",
    "chip1": "5つの身体サイン",
    "chip2": "状態別リセット",
    "step1Badge": "ステップ 1 • 今の体のサインを確認（1 = 安定、5 = 強い反応）",
    "step1Title": "いま自律神経はどんなサインを発信していますか？",
    "inputLabel": "任意：今この部屋で見える中立的な物や触覚を1つ（100%ローカル）：",
    "ctaBtn": "今の状態をマップしてリセット",
    "resultBadge": "ステップ 2 • 今の状態に合わせた調整メニュー",
    "noteTitle": "今の部屋の感覚アンカー",
    "meterLabel": "現在の安心ベースライン",
    "scriptTitle": "身体から整えるオリエンティング言葉",
    "stepsTitle": "今の状態にぴったりな3つのボディケア",
    "stickyTitle": "1週間のストレス負荷全体も把握したいですか？",
    "stickySub": "無料2分ストレスチェック＋7日間プラン",
    "stickyBtn": "ストレス診断 →",
    "copied": "フレーズをコピーしました！",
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
    "title": "Mapa del Estado del Sistema Nervioso y Guía de Reset | DopaBrain",
    "metaDesc": "¿No sabes si tu cuerpo necesita calmarse (tenso) o activarse suave (apagado)? Mapea 5 señales somáticas en local y elige el ajuste exacto.",
    "kicker": "CHEQUEO AUTONÓMICO • RESET ADAPTADO AL ESTADO",
    "heroTitle": "Mapa del Estado del Sistema Nervioso",
    "heroLead": "¿Dudas si necesitas calmarte (acelerado/tenso) o reanimarte suave (entumecido/plano)? Mapea 5 señales somáticas en local para aplicar justo lo que tu cuerpo pide.",
    "chip1": "5 señales somáticas",
    "chip2": "Reset a tu medida",
    "step1Badge": "PASO 1 • REVISA TUS SEÑALES CORPORALES (1 = ESTABLE, 5 = INTENSO)",
    "step1Title": "¿Qué señales está enviando tu sistema nervioso ahora mismo?",
    "step1Sub": "Tus respuestas quedan 100% privadas en este navegador; no se envía nada.",
    "inputLabel": "Opcional: 1 objeto neutro o textura que puedo notar en el cuarto ya (100% local):",
    "ctaBtn": "Mapear Estado y Ver Reset",
    "resultBadge": "PASO 2 • TU MENÚ DE REGULACIÓN ADAPTADO",
    "noteTitle": "Mi Ancla Sensorial Presente",
    "meterLabel": "Línea Base de Seguridad y Arraigo",
    "scriptTitle": "Pista de Orientación Somática",
    "stepsTitle": "3 Gestos Corporales Ajustados a Este Momento",
    "stickyTitle": "¿Quieres ver una imagen más amplia de tu estrés semanal?",
    "stickySub": "Haz el Test de Estrés gratis de 2 min + plan 7 días",
    "stickyBtn": "Test de Estrés →"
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
    "title": "Mapeador do Estado do Sistema Nervoso e Guia de Reset | DopaBrain",
    "metaDesc": "Não sabe se seu corpo precisa acalmar (tenso) ou aquecer leve (travado)? Mapeie 5 sinais somáticos no navegador e receba o ajuste exato.",
    "kicker": "CHECK AUTONÔMICO • RESET SOB MEDIDA",
    "heroTitle": "Mapeador do Sistema Nervoso",
    "heroLead": "Em dúvida se seu corpo pede desacelerar (ligado/tenso) ou reativar leve (apagado/plano)? Mapeie 5 sinais somáticos no navegador e escolha o movimento certo.",
    "chip1": "5 sinais somáticos",
    "chip2": "Reset ao estado",
    "step1Badge": "PASSO 1 • CHEQUE SINAIS CORPORAIS ATUAIS (1 = ESTÁVEL, 5 = INTENSO)",
    "step1Title": "Quais sinais seu sistema nervoso está emitindo neste momento?",
    "step1Sub": "Suas respostas ficam 100% privadas neste navegador — nada é enviado.",
    "inputLabel": "Opcional: 1 objeto neutro ou textura que percebo no quarto agora (100% local):",
    "ctaBtn": "Mapear Estado e Ver Reset",
    "resultBadge": "PASSO 2 • SEU MENU DE REGULAÇÃO SOB MEDIDA",
    "noteTitle": "Minha Âncora Sensorial Presente",
    "meterLabel": "Base Atual de Segurança e Calma",
    "scriptTitle": "Comando de Orientação Somática",
    "stepsTitle": "3 Movimentos Corporais Certos Para Agora",
    "stickyTitle": "Quer um panorama maior da sua carga semanal de estresse?",
    "stickySub": "Faça grátis o Check de Estresse em 2 min + plano de 7 dias",
    "stickyBtn": "Check de Estresse →"
  },
  "de": {
    "title": "Nervensystem-Zustands-Mapper & Reset | DopaBrain",
    "heroTitle": "Nervensystem-Zustands-Mapper & Reset",
    "heroLead": "Erkenne 5 Körpersignale und wähle die genau passende somatische Regulation für jetzt.",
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
    "kicker": "AUTONOMES CHECK-IN • ZUSTANDS-RESET",
    "chip1": "5 Körpersignale",
    "chip2": "Passender Reset",
    "step1Badge": "SCHRITT 1 • AKTUELLE KÖRPERSIGNALE PRÜFEN (1 = RUHIG, 5 = STARK)",
    "step1Title": "Welche Signale sendet dein Nervensystem genau jetzt?",
    "inputLabel": "Optional: Ein neutraler Gegenstand oder eine Textur im Raum (100% lokal):",
    "ctaBtn": "Zustand & Reset anzeigen",
    "resultBadge": "SCHRITT 2 • DEIN PASSENDES REGULATIONS-MENÜ",
    "noteTitle": "Mein aktueller Raum-Anker",
    "meterLabel": "Geerdete Sicherheits-Basis",
    "scriptTitle": "Somatischer Orientierungssatz",
    "stepsTitle": "3 körperorientierte Schritte passend zu jetzt",
    "stickyTitle": "Möchtest du deine gesamte Wochen-Stresslast einschätzen?",
    "stickySub": "Kostenloser 2-Min.-Stress-Check + 7-Tage-Plan",
    "stickyBtn": "Stress-Check →",
    "copied": "Satz kopiert!",
    "shared": "Link kopiert!",
    "savedCard": "1080×1920 PNG-Karte gespeichert!"
  },
  "fr": {
    "title": "Carte d’État du Système Nerveux | DopaBrain",
    "heroTitle": "Carte d’État du Système Nerveux",
    "heroLead": "Repérez 5 signaux corporels pour choisir la régulation somatique adaptée à votre état.",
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
    "kicker": "BILAN AUTONOME • RESET ADAPTÉ À L’ÉTAT",
    "chip1": "5 signaux corporels",
    "chip2": "Reset ciblé",
    "step1Badge": "ÉTAPE 1 • OBSERVER LES SIGNAUX DU CORPS (1 = CALME, 5 = INTENSE)",
    "step1Title": "Quels signaux votre système nerveux envoie-t-il en ce moment ?",
    "inputLabel": "Optionnel : un objet neutre ou une texture observable ici maintenant (100% local) :",
    "ctaBtn": "Cartographier et réinitialiser",
    "resultBadge": "ÉTAPE 2 • VOTRE MENU DE RÉGULATION ADAPTÉ",
    "noteTitle": "Mon ancrage sensoriel présent",
    "meterLabel": "Niveau de sécurité corporelle",
    "scriptTitle": "Phrase d’orientation somatique",
    "stepsTitle": "3 gestes corporels adaptés à cet instant",
    "stickyTitle": "Envie d’une vue globale de votre charge de stress ?",
    "stickySub": "Bilan Stress Check gratuit (2 min) + plan 7 jours",
    "stickyBtn": "Stress Check →",
    "copied": "Phrase copiée !",
    "shared": "Lien copié !",
    "savedCard": "Carte PNG 1080×1920 enregistrée !"
  },
  "ru": {
    "title": "Карта состояния нервной системы | DopaBrain",
    "heroTitle": "Карта состояния нервной системы",
    "heroLead": "Оцените 5 телесных сигналов и подберите точный способ регуляции под текущее состояние.",
    "back": "← Wellness Lab"
  },
  "hi": {
    "title": "नर्वस सिस्टम स्टेट मैपर व रीसेट | DopaBrain",
    "heroTitle": "नर्वस सिस्टम स्टेट मैपर व रीसेट",
    "heroLead": "5 शारीरिक संकेतों को जांचें और अपनी वर्तमान स्थिति के अनुरूप शांत करने के कदम पाएं।",
    "back": "← Wellness Lab"
  },
  "id": {
    "title": "Pemeta Kondisi Sistem Saraf & Reset | DopaBrain",
    "heroTitle": "Pemeta Kondisi Sistem Saraf & Reset",
    "heroLead": "Kenali 5 sinyal tubuh untuk memilih langkah regulasi somatik yang paling pas sekarang.",
    "back": "← Wellness Lab"
  },
  "tr": {
    "title": "Sinir Sistemi Durum Haritası ve Reset | DopaBrain",
    "heroTitle": "Sinir Sistemi Durum Haritası ve Reset",
    "heroLead": "5 bedensel sinyali ölçün ve anlık durumunuza uygun sakinleşme adımını seçin.",
    "back": "← Wellness Lab"
  }
};
  var AXES = [
  {
    "id": "breath_shallow",
    "en": "Upper-Chest Breathing — Fast, tight, or unconsciously held breath",
    "ko": "얕은 흉식 호흡 — 숨이 가쁘거나 무의식적으로 숨을 참고 있음",
    "zh": "胸式浅呼吸 — 呼吸变快变浅，甚至不自觉屏住呼吸",
    "ja": "浅い胸式呼吸 — 呼吸が速く浅くなったり、無意識に息を止めてしまう",
    "de": "Flache Brustatmung — Schneller, enger oder unbewusst angehaltener Atem",
    "fr": "Respiration haute — Souffle rapide, court ou bloqué sans y penser",
    "es": "Respiración alta — Rápida, apretada o retenida sin darte cuenta",
    "pt": "Respiração alta no peito — Rápida, curta ou presa sem perceber"
  },
  {
    "id": "muscle_bracing",
    "en": "Jaw / Shoulder Bracing — Clenched teeth, raised shoulders, or tight stomach",
    "ko": "턱·어깨 긴장 — 어금니를 악물거나 어깨·배에 힘이 잔뜩 들어감",
    "zh": "下颌/肩颈紧绷 — 咬紧牙关、耸肩或腹部僵硬",
    "ja": "あご・肩のこわばり — 歯の食いしばり、肩の力み、お腹の張り",
    "de": "Kiefer- & Schulterspannung — Zusammengebissene Zähne, hochgezogene Schultern",
    "fr": "Tensions mâchoire/épaules — Dents serrées, épaules haussées ou ventre noué",
    "es": "Mandíbula y hombros tensos — Dientes apretados, hombros arriba o estómago duro",
    "pt": "Mandíbula e ombros travados — Dentes cerrados, ombros altos ou barriga rígida"
  },
  {
    "id": "urgency_surge",
    "en": "Mental Urgency — Feeling rushed, irritable, or scanning for what might go wrong",
    "ko": "조급함·경계심 — 이유 없이 서두르게 되고 나쁜 일이 생길까 경계됨",
    "zh": "紧迫催促感 — 觉得时间不够、烦躁或不断扫描哪里会出错",
    "ja": "焦燥・切迫感 — 急かされる感覚、イライラ、失敗への警戒が続く",
    "de": "Innere Dringlichkeit — Gehetztes, gereiztes Gefühl oder ständiges Fehlersuchen",
    "fr": "Sentiment d’urgence — Sensation d’être pressé, irritable ou en alerte",
    "es": "Urgencia mental — Sensación de prisa, irritabilidad o vigilar qué puede salir mal",
    "pt": "Urgência mental — Pressa constante, irritação ou radar buscando problemas"
  },
  {
    "id": "flat_fog",
    "en": "Heavy Flatness — Feeling spaced-out, heavy-limbed, or disconnected from surroundings",
    "ko": "무거운 멍함 — 몸이 납처럼 무겁고 주변과 동떨어진 느낌",
    "zh": "沉重麻木感 — 发呆放空、四肢沉重或对周围产生疏离感",
    "ja": "重いぼんやり感 — 頭が霧がかかり体が重く、周囲から切り離された感覚",
    "de": "Schwere Leere — Benommen, schwere Glieder oder innerlich abgetrennt",
    "fr": "Lourdeur ou flou — Sensation d’être déconnecté, lourd ou engourdi",
    "es": "Pesadez plana — Sentirse ido/a, con extremidades pesadas o desconectado/a",
    "pt": "Peso apagado — Sensação de estar fora do ar, membros pesados ou desconexão"
  },
  {
    "id": "sensory_edge",
    "en": "Sensory Edgy-ness — Everyday sounds or notifications feeling jarringly sharp",
    "ko": "감각 예민화 — 평소 괜찮던 소리나 알림이 날카롭게 거슬림",
    "zh": "感官刺痛感 — 日常声音或手机提示音突然变得格外刺耳",
    "ja": "感覚の過敏さ — 普段の生活音や通知音がいつもより刺さるように感じる",
    "de": "Sensorische Reizbarkeit — Alltagsgeräusche oder Pings wirken schrill und spitz",
    "fr": "Sensibilité vive — Les bruits banals ou notifications semblent agressifs",
    "es": "Hipersensibilidad al entorno — Ruidos cotidianos o alertas que sobresaltan",
    "pt": "Sensorial à flor da pele — Sons comuns ou notificações soando cortantes"
  }
];
  var TIERS = {
  "low": {
    "enT": "High Autonomic Activation — Downshift Body First, Thoughts Second",
    "koT": "자율신경 높은 활성화 — 생각 정리보다 신체 진정이 먼저입니다",
    "enD": "When your body is in high alert or heavy overload, logic alone rarely calms it. Long exhales and slow visual orienting send direct physical safety signals.",
    "koD": "몸이 경계나 과부하에 빠졌을 때는 머리로 설득해도 잘 가라앉지 않습니다. 긴 날숨과 천천히 주변 둘러보기가 뇌에 직접 안전 신호를 보냅니다.",
    "enS": "\"My body is doing its job to protect me, and right now in this room I am physically safe enough to exhale slowly.\"",
    "koS": "\"내 몸이 나를 지키려 반응한 것뿐이야. 지금 이 방에서 나는 천천히 숨을 길게 내쉬어도 안전해.\"",
    "enL": [
      "Run 3 physiological sighs (two short inhales through the nose, one long slow exhale through the mouth).",
      "Turn your head slowly left and right, naming 3 neutral objects you see.",
      "Drop your shoulders 2 cm and unclench your jaw while feeling both feet press the floor."
    ],
    "koL": [
      "생리적 한숨 3회(코로 짧게 두 번 들이마시고 입으로 아주 길게 내쉬기)를 실행하세요.",
      "고개를 천천히 좌우로 돌려 눈에 띄는 중립적인 사물 3가지를 이름 불러 보세요.",
      "어깨를 2cm 툭 떨어뜨리고 턱 힘을 뺀 채 두 발이 바닥에 닿는 감각을 느끼세요."
    ],
    "zhT": "自主神经高唤醒 — 先安抚身体，再处理念头",
    "jaT": "自律神経の高覚醒 — 思考より先に身体から安全信号を送ろう",
    "deT": "Hohe Aktivierung — Zuerst den Körper beruhigen, dann die Gedanken",
    "frT": "Forte activation — Apaiser le corps d’abord, les pensées ensuite",
    "zhD": "当身体处于高度戒备或超载冻结时，靠道理硬劝很难冷静。长呼气与缓慢环视房间能直接向神经系统发送“安全”信号。",
    "jaD": "体が強い警戒や過負荷にあるとき、理屈だけで落ち着くのは困難です。長い呼気とゆっくり部屋を見渡す動きが身体に直接「安全」を伝えます。",
    "deD": "Bei starker Alarmierung hilft reine Logik selten. Lange Ausatmung und langsames Umsehen im Raum senden direkte physische Sicherheitssignale.",
    "frD": "En forte alerte, la logique seule suffit rarement. De longues expirations et l’orientation visuelle envoient un signal direct de sécurité.",
    "zhS": "“我的身体只是在尽职保护我，而此刻在这个房间里，我是安全且可以慢慢呼气的。”",
    "jaS": "「私の身体は私を守ろうと働いているだけ。今この部屋では安全で、ゆっくり息を吐いて大丈夫。」",
    "deS": "„Mein Körper schützt mich nach Kräften, und hier in diesem Raum bin ich sicher genug zum langsamen Ausatmen.“",
    "frS": "« Mon corps essaie simplement de me protéger, et ici dans cette pièce je suis assez en sécurité pour expirer lentement. »",
    "zhL": [
      "连续做 3 次“生理性叹息”（用鼻子吸气两小口，用嘴长而慢地呼出）。",
      "慢慢向左向右转动头部，说出眼前景物中 3 件中性的物品。",
      "有意识地把双肩放下 2 厘米、松开牙关，感受双脚稳稳踩在地面上。"
    ],
    "jaL": [
      "生理的ため息を3回行う（鼻から2回短く吸い、口から長く細く吐く）。",
      "頭を左右にゆっくり動かし、部屋にある中立的な物を3つ心の中で名指す。",
      "肩を2cm下げて奥歯の力を抜き、足裏が床にしっかり着く感覚を確かめる。"
    ],
    "deL": [
      "3 physiologische Seufzer ausführen (zweimal kurz durch die Nase ein, lang durch den Mund aus).",
      "Kopf langsam links/rechts drehen und 3 neutrale Gegenstände im Raum benennen.",
      "Schultern 2 cm sinken lassen, Kiefer lösen und beide Füße fest auf dem Boden spüren."
    ],
    "frL": [
      "Faites 3 soupirs physiologiques (deux petites inspirations nasales, longue expiration buccale).",
      "Tournez doucement la tête à gauche puis à droite en nommant 3 objets neutres.",
      "Abaissez les épaules de 2 cm, desserrez la mâchoire et sentez vos pieds au sol."
    ],
    "esT": "Alta activación autonómica — Regula el cuerpo primero, pensamientos después",
    "esD": "Cuando el cuerpo está en alerta máxima, la lógica rara vez calma sola. Exhalaciones largas y mirar lento el entorno envían seguridad física directa.",
    "esS": "«Mi cuerpo está intentando protegerme, y en este cuarto ahora mismo estoy lo bastante seguro/a para exhalar despacio.»",
    "esL": [
      "Haz 3 suspiros fisiológicos (dos inhalaciones breves por nariz y una exhalación larga por boca).",
      "Gira lento la cabeza a izquierda y derecha nombrando 3 objetos neutros.",
      "Baja los hombros 2 cm y destensa la mandíbula sintiendo ambos pies firmes en el suelo."
    ],
    "ptT": "Alta ativação autonômica — Acalme o corpo primeiro, pensamentos depois",
    "ptD": "Quando o corpo entra em alerta alto, argumentar com a mente quase nunca funciona sozinho. Expirações longas e olhar lento pelo ambiente enviam segurança direta.",
    "ptS": "“Meu corpo está fazendo seu trabalho de proteção, e neste cômodo agora estou seguro(a) o bastante para expirar devagar.”",
    "ptL": [
      "Faça 3 suspiros fisiológicos (duas puxadas curtas pelo nariz e uma soltura longa pela boca).",
      "Vire a cabeça devagar para a esquerda e direita citando 3 objetos neutros.",
      "Abaixe os ombros 2 cm e destrave os dentes sentindo os dois pés firmes no chão."
    ]
  },
  "mid": {
    "enT": "Mixed Activation — Gentle 2-Minute Somatic Recalibration",
    "koT": "중간 각성 상태 — 2분 부드러운 신체 재조정이 효과적입니다",
    "enD": "You are carrying noticeable background tension, yet still close enough to your calm baseline to reset smoothly in two minutes.",
    "koD": "배경 긴장이 쌓여 있지만 아직 안정 기준선과 가까워 2분만 투자해도 부드럽게 균형을 되찾을 수 있습니다.",
    "enS": "\"I can slow down by 15% right now without falling behind.\"",
    "koS": "\"지금 속도를 15%만 낮춰도 뒤처지지 않고 훨씬 안정적으로 해낼 수 있어.\"",
    "enL": [
      "Exhale 2 seconds longer than your inhale for 6 unhurried breaths.",
      "Roll your shoulders back and sip cool or warm water slowly.",
      "Choose just one simple physical next step instead of multitasking."
    ],
    "koL": [
      "6번의 호흡 동안 들숨보다 날숨을 2초 더 길게 내쉬세요.",
      "어깨를 크게 뒤로 돌리고 물 한 모금을 천천히 마시세요.",
      "여러 일을 동시에 붙잡지 말고 단순한 다음 행동 1가지만 선택하세요."
    ],
    "zhT": "轻中度紧张叠加 — 2 分钟温和躯体校准",
    "jaT": "中程度の混合反応 — 2分間の穏やかな身体リセット",
    "deT": "Gemischte Aktivierung — Sanfte 2-Minuten-Kalibrierung",
    "frT": "Activation mixte — Recalibrage corporel doux en 2 minutes",
    "zhD": "你身上带着一定背景紧张，但离平稳基准线非常近，只需 2 分钟就能平滑拉回。",
    "jaD": "背景に少し緊張は残っていますが、落ち着いた基準線に十分近いので2分でスムーズに整えられます。",
    "deD": "Sie tragen spürbare Hintergrundspannung, sind aber nah genug an Ihrer ruhigen Basis für einen glatten 2-Minuten-Reset.",
    "frD": "Une tension de fond est présente, mais vous êtes tout proche de votre base calme pour rééquilibrer en 2 minutes.",
    "zhS": "“我现在把节奏放慢 15%，同样能完成事情，而且更稳。”",
    "jaS": "「今ここでペースを15%落としても遅れはしない。むしろ丁寧に進める。」",
    "deS": "„Ich kann das Tempo jetzt um 15% drosseln, ohne zurückzufallen.“",
    "frS": "« Je peux ralentir de 15 % maintenant sans prendre de retard. »",
    "zhL": [
      "连续做 6 次“呼气比吸气长 2 秒”的从容呼吸。",
      "向后转动双肩放松，慢慢喝几口温水或凉水。",
      "暂时放下多线程，只挑 1 个简单的当下动作。"
    ],
    "jaL": [
      "吸う息より2秒長く吐く呼吸を、急がず6回繰り返す。",
      "肩を後ろに回してほぐし、水や白湯をゆっくり一口飲む。",
      "マルチタスクを止め、シンプルな次の1手だけを選ぶ。"
    ],
    "deL": [
      "6 ruhige Atemzüge, bei denen die Ausatmung 2 Sekunden länger dauert als die Einatmung.",
      "Schultern nach hinten rollen und langsam ein Glas Wasser trinken.",
      "Multitasking stoppen und nur einen einzigen einfachen Schritt wählen."
    ],
    "frL": [
      "Respirez 6 fois calmement avec une expiration 2 secondes plus longue que l’inspiration.",
      "Roulez les épaules en arrière et buvez doucement une gorgée d’eau.",
      "Stoppez le multitâche et choisissez une seule petite action simple."
    ],
    "esT": "Activación mixta — Recalibración somática suave de 2 minutos",
    "esD": "Llevas tensión de fondo perceptible, pero estás muy cerca de tu línea base calma para reajustar en dos minutos.",
    "esS": "«Puedo bajar el ritmo un 15 % ahora mismo sin quedarme atrás.»",
    "esL": [
      "Exhala 2 segundos más largo que tu inhalación durante 6 respiraciones tranquilas.",
      "Rueda los hombros atrás y bebe agua fresca o tibia despacio.",
      "Elige un único siguiente paso físico simple en vez de multitarea."
    ],
    "ptT": "Ativação mista — Recalibração somática leve em 2 minutos",
    "ptD": "Há tensão de fundo perceptível, mas você segue perto da base calma para reequilibrar rápido em dois minutos.",
    "ptS": "“Posso reduzir meu ritmo em 15% agora mesmo sem ficar para trás.”",
    "ptL": [
      "Expire 2 segundos mais longo que a inspiração por 6 respirações calmas.",
      "Gire os ombros para trás e beba água fresca ou morna devagar.",
      "Escolha apenas um próximo passo físico simples em vez de fazer tudo junto."
    ]
  },
  "high": {
    "enT": "Grounded & Steady Baseline — Savor & Anchor This Calm",
    "koT": "안정된 자율신경 기준선 — 이 편안한 감각을 몸에 기억시키세요",
    "enD": "Your nervous system is steady and regulated. Taking 15 seconds to notice what calm feels like physically makes it easier to return here later.",
    "koD": "자율신경이 차분하고 균형 잡힌 상태입니다. 지금의 편안한 신체 감각을 15초간 음미해 두면 나중에 긴장될 때 돌아오기 쉬워집니다.",
    "enS": "\"I notice what steady feels like in my shoulders, breath, and jaw right now.\"",
    "koS": "\"지금 내 어깨와 호흡, 턱이 얼마나 편안한지 그 감각을 그대로 기억해 둔다.\"",
    "enL": [
      "Notice two physical cues of ease (warm hands, unhurried breath, relaxed gaze).",
      "Protect one brief recovery pause later today before fatigue builds.",
      "Use this clear state for meaningful connection or creative work."
    ],
    "koL": [
      "지금 느껴지는 편안한 신체 신호 2가지(따뜻한 손, 느긋한 호흡 등)를 알아차리세요.",
      "피로가 쌓이기 전에 오늘 오후 짧은 회복 휴식 1회를 미리 예약해 두세요.",
      "이 맑은 에너지를 의미 있는 대화나 몰입 작업에 활용해 보세요."
    ],
    "zhT": "平稳落地基准状态 — 细品并锚定这份安定感",
    "jaT": "落ち着いた安定ベースライン — この感覚を味わって記憶しよう",
    "deT": "Geerdete & ruhige Basis — Diese Ruhe bewusst verankern",
    "frT": "Base calme et posée — Savourer et ancrer cette stabilité",
    "zhD": "你的神经系统目前平稳协调。花 15 秒记住此刻身体的轻松质感，日后紧张时更容易找回这个状态。",
    "jaD": "自律神経は穏やかに整っています。15秒だけ今の身体の軽さを味わっておくと、緊張した日に戻りやすくなります。",
    "deD": "Ihr Nervensystem ist stabil reguliert. Sich 15 Sekunden lang diese körperliche Ruhe zu merken erleichtert später die Rückkehr.",
    "frD": "Votre système nerveux est stable. Prendre 15 secondes pour noter ce calme aide à y revenir plus vite plus tard.",
    "zhS": "“我记住此刻肩膀、呼吸和下颌放松下来的具体体感。”",
    "jaS": "「今の肩・呼吸・あごの力が抜けた穏やかな感覚を身体に覚えておこう。」",
    "deS": "„Ich merke mir genau, wie sich Entspannung gerade in Schultern, Atem und Kiefer anfühlt.“",
    "frS": "« Je mémorise ce que le calme procure ici dans mes épaules, mon souffle et ma mâchoire. »",
    "zhL": [
      "留意身体上两个放松线索（双手温暖、呼吸顺畅或视线柔和）。",
      "在今天稍后疲劳累积前，主动留出一次短暂停顿。",
      "趁着清醒平稳的状态，做一件你重视的创作或连接。"
    ],
    "jaL": [
      "安心の身体サインを2つ確かめる（温かい手、深い呼吸、柔らかな視線）。",
      "今日このあと疲れが溜まる前に、短い小休止を1回予約しておく。",
      "このクリアな状態で大切な人との対話や創造的な作業を進める。"
    ],
    "deL": [
      "Zwei körperliche Ruhezeichen bemerken (warme Hände, ruhiger Atem, weicher Blick).",
      "Später heute vor Ermüdung eine kurze Erholungspause einplanen.",
      "Diesen klaren Zustand für echte Verbindung oder kreatives Arbeiten nutzen."
    ],
    "frL": [
      "Notez deux repères corporels d’aisance (mains tièdes, souffle fluide, regard détendu).",
      "Prévoyez une courte pause plus tard avant que la fatigue ne monte.",
      "Profitez de cet état clair pour un échange sincère ou un travail créatif."
    ],
    "esT": "Línea base serena y estable — Saborea y fija esta calma",
    "esD": "Tu sistema nervioso está estable y regulado. Dedicar 15 segundos a registrar cómo se siente la calma facilita volver luego.",
    "esS": "«Observo cómo se siente la estabilidad en mis hombros, respiración y mandíbula ahora.»",
    "esL": [
      "Nota dos señales físicas de alivio (manos tibias, aliento suave, mirada tranquila).",
      "Protege una pausa breve de descanso más tarde antes de cansarte.",
      "Aprovecha esta claridad para crear o conectar con calma."
    ],
    "ptT": "Base tranquila e regulada — Saboreie e fixe essa calma",
    "ptD": "Seu sistema nervoso está firme e equilibrado. Registrar fisicamente como a calma se sente ajuda a voltar depois.",
    "ptS": "“Percebo como estabilidade se sente nos meus ombros, respiração e maxilar agora.”",
    "ptL": [
      "Observe dois sinais físicos de bem-estar (mãos mornas, respiração leve, olhar relaxado).",
      "Proteja uma pausa curta de descanso mais tarde antes de acumular fadiga.",
      "Use essa clareza para conexões ou trabalho criativo."
    ]
  }
};
  var STORAGE_KEY = "dopabrain_ns_state_map_v1";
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
      window.gtag('event', "ns_state_map_complete", {
        tool_slug: "nervous-system-state-mapper",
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
      var shareUrl = "https://dopabrain.com/portal/tools/nervous-system-state-mapper.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
      }
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute();
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "nervous-system-state-mapper",
        filename: 'dopabrain-nervous-system-state-mapper-card.png',
        badge: "AUTONOMIC CHECK-IN • STATE-MATCHED RESET",
        headline: pickTier(res.tier, 'T'),
        subtitle: t('meterLabel') + ': ' + res.pct + '%',
        metrics: [
          { label: 'Index', value: res.pct + '%' },
          { label: 'Mode', value: res.band.toUpperCase() }
        ],
        quote: pickTier(res.tier, 'S'),
        accent: "#0ea5e9",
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
