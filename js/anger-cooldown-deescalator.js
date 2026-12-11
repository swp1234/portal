/* Anger & Irritability 90-Second Cooldown De-escalator
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "Anger & Irritability 90-Second Cooldown De-escalator | DopaBrain",
    "metaDesc": "Free 12-language Anger & Irritability Cooldown De-escalator. Uncover 5 protective needs hiding underneath frustration locally and generate a calm, firm boundary script without explosive regret.",
    "keywords": "anger cooldown tool, frustration deescalator, how to calm down anger fast, anger iceberg worksheet, firm boundary without yelling, dopabrain",
    "kicker": "ANGER ICEBERG & 90-SECOND COOLDOWN",
    "heroTitle": "Anger & Irritability 90-Second Cooldown De-escalator",
    "heroLead": "Feeling your chest heat up, jaw tighten, or about to fire off a sharp text you will regret? Rate 5 underlying anger fuels locally to cool the surge and voice the real boundary cleanly.",
    "chip1": "5 Anger Fuels",
    "chip2": "Regret-Free Script",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • CHECK WHAT IS FUELING THE HEAT (1 = LOW, 5 = BOILING)",
    "step1Title": "Which hidden signals are feeding your anger or irritability right now?",
    "step1Sub": "Anger is often a bodyguard protecting a hurt or boundary. Everything stays strictly local.",
    "inputLabel": "Optional: 1 boundary or need my anger is actually trying to protect (100% local):",
    "inputPlaceholder": "Example: I need my weekend time respected instead of last-minute surprises",
    "ctaBtn": "Cool Down Heat & Build Firm Script",
    "resultBadge": "STEP 2 • YOUR CALM, FIRM DE-ESCALATION PLAN",
    "noteTitle": "The Core Need My Anger Is Protecting",
    "meterLabel": "Prefrontal Cooldown Margin",
    "scriptTitle": "Firm, Non-Explosive Boundary Statement",
    "stepsTitle": "3 Physical Moves to Vent Heat Safely in 90 Seconds",
    "stickyTitle": "Need a structured 4-part dialogue to resolve the disagreement?",
    "stickySub": "Build an Observation-Feeling-Need-Request (OFNR) script",
    "stickyBtn": "NVC Builder →",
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
    "title": "분노·짜증 90초 쿨다운 & 핵심 경계 번역기 | DopaBrain",
    "metaDesc": "화가 치밀어 올라 후회할 말이나 메시지를 보내기 직전인가요? 분노 빙산 아래 숨은 5가지 신호를 로컬에서 점검하고 폭발 없이 단호하게 전달하는 문장을 만드세요.",
    "kicker": "분노 빙산 해독 · 90초 쿨다운",
    "heroTitle": "분노·짜증 90초 쿨다운 번역기",
    "heroLead": "가슴이 뜨거워지고 날카로운 말이 목구멍까지 차올랐나요? 분노는 종종 침범당한 경계를 지키는 경보입니다. 5가지 원인을 비공개로 점검해 폭발 대신 단단한 경계 문장으로 바꾸세요.",
    "chip1": "5가지 분노 연료",
    "chip2": "후회 없는 단호함",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 지금 분노를 키우는 신호 점검 (1 = 잔잔함, 5 = 끓어오름)",
    "step1Title": "지금 올라오는 화와 짜증 아래에 어떤 신호가 겹쳐 있나요?",
    "step1Sub": "모든 입력은 내 브라우저 안에서만 처리되며 외부로 전송되지 않습니다.",
    "inputLabel": "선택: 이 분노가 사실 지키려고 하는 나의 경계·욕구 1가지 (100% 로컬):",
    "ctaBtn": "열기 식히기 & 단호한 경계 문장 생성",
    "resultBadge": "2단계 • 폭발 없이 전달하는 쿨다운 플랜",
    "noteTitle": "내 분노가 지키려던 핵심 경계",
    "meterLabel": "이성적 쿨다운 여유도",
    "scriptTitle": "화내지 않고도 분명하게 선을 긋는 문장",
    "stepsTitle": "90초 안에 몸의 열기를 안전하게 빼는 3단계",
    "stickyTitle": "상대와 갈등을 차분히 풀 4단계 대화문이 필요하신가요?",
    "stickySub": "비폭력대화(NVC) OFNR 스크립트 빌더로 정리해 보세요",
    "stickyBtn": "NVC 빌더 →",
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
    "title": "愤怒与烦躁90秒降温转化器 | DopaBrain",
    "heroTitle": "愤怒90秒降温转化器",
    "ctaBtn": "平息火气并生成坚定话术",
    "metaDesc": "胸口发烫、咬紧牙关，差点发出会后悔的尖锐消息？本地评估愤怒冰山下的5种隐藏信号，快速降温并生成冷静坚定的边界话术。",
    "kicker": "愤怒冰山解读 • 90秒降温",
    "chip1": "5种愤怒燃料",
    "chip2": "无悔坚定话术",
    "step1Badge": "第1步 • 检查助长火气的隐藏信号（1 = 平静，5 = 沸腾）",
    "step1Title": "此刻有哪些潜在信号正点燃你的愤怒或烦躁？",
    "inputLabel": "可选：我的愤怒真正想守护的 1 项边界或需求（100% 本地）：",
    "resultBadge": "第2步 • 你的冷静坚定降温方案",
    "noteTitle": "我真正守护的核心需求",
    "meterLabel": "前额叶冷静余量",
    "scriptTitle": "不爆发却立场清晰的边界陈述",
    "stepsTitle": "90 秒内安全疏散体内燥热的 3 个动作",
    "stickyTitle": "需要套用结构化的 4 步非暴力对话来化解分歧吗？",
    "stickySub": "使用观察-感受-需要-请求(OFNR)话术生成器",
    "stickyBtn": "NVC 对话器 →"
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
    "title": "怒り・イライラ90秒クールダウン | DopaBrain",
    "heroTitle": "怒り90秒クールダウン",
    "ctaBtn": "熱を冷まし毅然とした文面を作成",
    "metaDesc": "胸が熱くなり後悔する返信を送りそうな瞬間。怒りの氷山に隠れた5要因をローカルで点検し、爆発せず毅然と伝える境界フレーズを作成します。",
    "kicker": "怒りの氷山モデル • 90秒クールダウン",
    "chip1": "5つの怒り要因",
    "chip2": "後悔のない毅然さ",
    "step1Badge": "ステップ1 • 熱さを強めている背景サインを確認（1 = 穏やか、5 = 沸騰寸前）",
    "step1Title": "いま湧き上がる怒りやイライラの裏に重なっている要因は？",
    "inputLabel": "任意：この怒りが本当は守ろうとしている境界・ニーズ1つ（100%ローカル）：",
    "resultBadge": "ステップ2 • 爆発せず伝えるクールダウン計画",
    "noteTitle": "怒りが守ろうとしていた核心ニーズ",
    "meterLabel": "理性的クールダウン余力",
    "scriptTitle": "怒鳴らず明確に線を引く境界ステートメント",
    "stepsTitle": "90秒で体の熱を安全に逃がす3ステップ",
    "stickyTitle": "意見の食い違いを落ち着いて解く4段階の対話文が必要ですか？",
    "stickySub": "NVC（観察・感情・ニーズ・リクエスト）ビルダーへ",
    "stickyBtn": "NVCビルダー →"
  },
  "es": {
    "title": "Desescalador de Ira e Irritabilidad en 90 Segundos | DopaBrain",
    "metaDesc": "Evalúa 5 detonantes ocultos detrás del enojo y construye un guion firme y sereno de límites sin enviar mensajes impulsivos.",
    "keywords": "control de ira 90 segundos, iceberg del enojo, establecer limites sin gritar, calmar irritabilidad, dopabrain",
    "kicker": "ICEBERG DEL ENOJO Y ENFRIAMIENTO EN 90 SEGUNDOS",
    "heroTitle": "Desescalador de Ira e Irritabilidad en 90 Segundos",
    "heroLead": "¿Notas el pecho caliente, la mandíbula tensa o estás por enviar un mensaje cortante? Identifica 5 causas ocultas para enfriar el pico y expresar tu límite con calma.",
    "chip1": "5 Motores del enojo",
    "chip2": "Guion sin arrepentimientos",
    "chip3": "100% Privado (local)",
    "step1Badge": "PASO 1 • MIDE QUÉ ALIMENTA EL CALOR AHORA (1 = BAJO, 5 = HIRVIENDO)",
    "step1Title": "¿Qué señales ocultas están avivando tu enojo o irritabilidad?",
    "step1Sub": "La ira suele proteger una herida o un límite. Todo permanece estrictamente local.",
    "inputLabel": "Opcional: 1 límite o necesidad real que mi enojo intenta proteger (100% local):",
    "inputPlaceholder": "Ejemplo: Necesito que se respete mi tiempo de fin de semana sin avisos de último minuto",
    "ctaBtn": "Enfriar el impulso y redactar límite firme",
    "resultBadge": "PASO 2 • TU PLAN DE DESESCALADA SERENA Y FIRME",
    "noteTitle": "La necesidad central que protege mi enojo",
    "meterLabel": "Margen prefrontal de calma",
    "scriptTitle": "Declaración de límite firme y sin explosiones",
    "stepsTitle": "3 movimientos físicos para disipar la descarga en 90 segundos",
    "stickyTitle": "¿Necesitas un diálogo estructurado en 4 pasos para resolver el roce?",
    "stickySub": "Construye un guion Observación-Sentimiento-Necesidad-Petición (CNV)",
    "stickyBtn": "Guion CNV →",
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
    "title": "Desacelerador de Raiva e Irritação em 90 Segundos | DopaBrain",
    "metaDesc": "Avalie 5 gatilhos ocultos por trás da irritação e monte um roteiro firme e calmo de limites sem mensagens impulsivas.",
    "keywords": "controle da raiva 90 segundos, iceberg da raiva, impor limites sem gritar, acalmar irritação, dopabrain",
    "kicker": "ICEBERG DA RAIVA & RESFRIAMENTO EM 90 SEGUNDOS",
    "heroTitle": "Desacelerador de Raiva e Irritação em 90 Segundos",
    "heroLead": "Peito esquentando, mandíbula travada ou prestes a mandar uma resposta dura? Avalie 5 combustíveis da raiva localmente e defenda seu limite com clareza.",
    "chip1": "5 Gatilhos da raiva",
    "chip2": "Roteiro sem arrependimento",
    "chip3": "100% Privado (local)",
    "step1Badge": "PASSO 1 • VEJA O QUE ALIMENTA A TENSÃO AGORA (1 = LEVE, 5 = FERVENDO)",
    "step1Title": "Quais sinais ocultos estão alimentando sua raiva ou irritação agora?",
    "step1Sub": "A raiva muitas vezes protege um limite ferido. Tudo fica apenas no seu dispositivo.",
    "inputLabel": "Opcional: 1 limite ou necessidade real que minha raiva tenta proteger (100% local):",
    "inputPlaceholder": "Exemplo: Preciso que meu fim de semana seja respeitado sem pedidos em cima da hora",
    "ctaBtn": "Esfriar a tensão e gerar limite firme",
    "resultBadge": "PASSO 2 • SEU PLANO DE DESESCALADA CALMA E FIRME",
    "noteTitle": "A necessidade central por trás da minha raiva",
    "meterLabel": "Margem pré-frontal de calma",
    "scriptTitle": "Fala de limite firme e sem explosão",
    "stepsTitle": "3 ações físicas para baixar a adrenalina em 90 segundos",
    "stickyTitle": "Precisa de uma conversa estruturada em 4 partes para resolver o conflito?",
    "stickySub": "Monte um roteiro Observação-Sentimento-Necessidade-Pedido (CNV)",
    "stickyBtn": "Construtor CNV →",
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
    "title": "Wut- & Frust-Cooldown-Deeskalator | DopaBrain",
    "heroTitle": "Wut-Cooldown (90s)",
    "ctaBtn": "Hitze abkühlen & klaren Satz bauen",
    "metaDesc": "Herz rast und kurz davor, eine scharfe Nachricht abzuschicken? Prüfe 5 verborgene Wut-Auslöser lokal, kühle in 90 Sekunden ab und formuliere eine ruhige, klare Grenze.",
    "kicker": "WUT-EISBERG & 90-SEKUNDEN-COOLDOWN",
    "chip1": "5 Wut-Treiber",
    "chip2": "Klare Grenze",
    "step1Badge": "SCHRITT 1 • PRÜFEN, WAS DIE HITZE NÄHRT (1 = RUHIG, 5 = KOCHEND)",
    "step1Title": "Welche verborgenen Signale befeuern gerade deinen Ärger?",
    "inputLabel": "Optional: Eine Grenze oder ein Bedürfnis, das mein Ärger schützt (100 % lokal):",
    "resultBadge": "SCHRITT 2 • DEIN RUHIGER, FEST-KLARER DEESKALATIONSPLAN",
    "noteTitle": "Das geschützte Kernbedürfnis",
    "meterLabel": "Präfrontale Cooldown-Reserve",
    "scriptTitle": "Feste, nicht-explosive Grenz-Aussage",
    "stepsTitle": "3 körperliche Wege, Hitze in 90 s sicher abzubauen",
    "stickyTitle": "Brauchst du einen strukturierten 4-Schritte-Dialog zur Klärung?",
    "stickySub": "Beobachtung-Gefühl-Bedürfnis-Bitte (GFK) formulieren",
    "stickyBtn": "GFK-Builder →"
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
    "title": "Désamorceur Colère & Frustration (90s) | DopaBrain",
    "heroTitle": "Désamorceur Colère",
    "ctaBtn": "Apaiser la vague et bâtir ma limite",
    "metaDesc": "La mâchoire se serre et vous êtes à deux doigts d’envoyer un message amer ? Auditez 5 carburants de colère en local pour refroidir la vague en 90 s et poser une limite nette.",
    "kicker": "ICEBERG DE LA COLÈRE • APAISEMENT 90 S",
    "chip1": "5 Carburants Colère",
    "chip2": "Limite Sans Regret",
    "step1Badge": "ÉTAPE 1 • CE QUI ALIMENTE LA MONTÉE (1 = CALME, 5 = BOUILLANT)",
    "step1Title": "Quels signaux cachés nourrissent votre colère ou agacement ?",
    "inputLabel": "Optionnel : La limite précise que cette colère veut protéger (100 % local) :",
    "resultBadge": "ÉTAPE 2 • VOTRE PLAN DE DÉSAMORÇAGE CALME",
    "noteTitle": "Le besoin protégé par ma colère",
    "meterLabel": "Marge de recul préfrontal",
    "scriptTitle": "Déclaration ferme sans explosion",
    "stepsTitle": "3 gestes physiques pour évacuer la pression en 90 s",
    "stickyTitle": "Besoin d’un dialogue structuré en 4 temps pour régler le désaccord ?",
    "stickySub": "Construire un message CNV (Observation-Sentiment-Besoin-Demande)",
    "stickyBtn": "Atelier CNV →"
  },
  "ru": {
    "title": "Охладитель гнева и раздражения (90с) | DopaBrain",
    "heroTitle": "Охладитель гнева (90с)",
    "ctaBtn": "Остыть и создать границу",
    "back": "← Wellness Lab"
  },
  "hi": {
    "title": "गुस्सा व चिड़चिड़ाहट 90-सेकंड कूलडाउन | DopaBrain",
    "heroTitle": "गुस्सा 90s कूलडाउन",
    "ctaBtn": "शांत सीमा वाक्य बनाएं",
    "back": "← Wellness Lab"
  },
  "id": {
    "title": "Pereda Amarah & Frustrasi (90 Detik) | DopaBrain",
    "heroTitle": "Pereda Amarah (90d)",
    "ctaBtn": "Tenangkan & Buat Batas",
    "back": "← Wellness Lab"
  },
  "tr": {
    "title": "Öfke ve Sinir 90 Saniye Soğutucu | DopaBrain",
    "heroTitle": "Öfke 90s Soğutucu",
    "ctaBtn": "Sakin Sınır Cümlesi Kur",
    "back": "← Wellness Lab"
  }
};

  var AXES = [
  {
    "id": "crossed_limit",
    "en": "Crossed Boundary — Someone ignored a clear preference, commitment, or limit",
    "ko": "경계 침범 — 분명히 말한 기준이나 약속이 무시당해 억울함",
    "zh": "边界被踩踏 — 别人无视了你明确提过的约定、底线或偏好",
    "ja": "境界の侵害 — 伝えていた約束やルール、基準を軽んじられた",
    "de": "Überschrittene Grenze — Jemand hat eine klare Absprache oder Grenze ignoriert",
    "fr": "Limite franchie — Quelqu’un a ignoré une règle ou un accord pourtant clair",
    "es": "Límite traspasado — Alguien ignoró un acuerdo claro, tu tiempo o una preferencia",
    "pt": "Limite ultrapassado — Alguém ignorou um combinado claro ou sua preferência"
  },
  {
    "id": "stacked_resent",
    "en": "Stacked Unspoken Resentment — Swallowing 5 small annoyances until #6 detonates",
    "ko": "쌓인 서운함 — 작은 불편함 5번을 참다가 6번째에 한꺼번에 터짐",
    "zh": "压抑委屈累计 — 连续忍下 5 次小不满，终于在第 6 次彻底引爆",
    "ja": "溜まった不満 — 小さな違和感を5回飲み込み6回目で限界を迎えた",
    "de": "Angestauter Groll — Fünf kleine Ärger heruntergeschluckt, beim sechsten platzt es",
    "fr": "Rancœur accumulée — Avoir encaissé 5 petites frustrations avant d’exploser à la 6e",
    "es": "Resentimiento acumulado — Tragar 5 molestias pequeñas hasta que estalla la sexta",
    "pt": "Ressentimento empilhado — Engolir 5 incômodos pequenos até explodir no sexto"
  },
  {
    "id": "exhausted_fuse",
    "en": "Depleted Physical Fuse — Hungry, sleep-deprived, or overstimulated before this happened",
    "ko": "체력 방전 — 이미 배고프고 잠이 부족하거나 지쳐 있어 인내심 바닥",
    "zh": "体力缓冲见底 — 此前本就饿着、缺觉或过度消耗，耐心见底",
    "ja": "体力の消耗 — 空腹・睡眠不足・疲労が重なり余裕のメモリが底をついている",
    "de": "Leerer Geduldsakku — Hungrig, übermüdet oder schon vorab überreizt",
    "fr": "Fusible physique épuisé — Faim, manque de sommeil ou surcharge antérieure",
    "es": "Mecha física agotada — Hambre, falta de sueño o saturación previa al incidente",
    "pt": "Pavio físico curto — Fome, pouco sono ou sobrecarga antes do atrito"
  },
  {
    "id": "disrespect",
    "en": "Feeling Dismissed or Blamed — Sensing condescension, unfair blame, or broken trust",
    "ko": "무시·억울한 비난 — 깔보는 태도나 부당한 책임 전가에 방어심이 치솟음",
    "zh": "感到被轻视或甩锅 — 察觉到敷衍、居高临下或不公平指责",
    "ja": "軽視・理不尽な非難 — 見下す態度や不当な責任転嫁への強い防衛反応",
    "de": "Abwertung oder Schuldzuweisung — Herablassung, unfairer Vorwurf oder Vertrauensbruch",
    "fr": "Mépris ou reproche injuste — Sensation d’être rabaissé ou accusé à tort",
    "es": "Sentirse menospreciado o culpado injustamente — Percibir tono displicente o ruptura de confianza",
    "pt": "Desrespeito ou culpa injusta — Perceber tom condescendente ou quebra de confiança"
  },
  {
    "id": "helpless",
    "en": "Loss of Control / Helplessness — Feeling trapped in an unfair situation with no fast fix",
    "ko": "무력감·통제 상실 — 불공평한 상황에서 바로 해결할 수 없어 답답함이 폭발",
    "zh": "无力与失控感 — 身处不公平境地却找不到立刻改观的方法",
    "ja": "無力感・コントロール喪失 — 不公平な状況ですぐ解決できず行き場がない",
    "de": "Ohnmacht & Kontrollverlust — In einer unfairen Lage ohne schnelle Lösung stecken",
    "fr": "Impuissance — Sentiment d’être coincé dans une situation injuste sans issue rapide",
    "es": "Impotencia o falta de control — Sentirte atrapado en algo injusto sin salida rápida",
    "pt": "Sensação de impotência — Sentir-se preso numa situação injusta sem saída rápida"
  }
];

  var TIERS = {
  "low": {
    "enT": "Red-Hot Surge — Pause All Replies & Discharge Adrenaline First",
    "koT": "고열 폭발 직전 — 모든 답장을 멈추고 아드레날린부터 빼세요",
    "enD": "Your sympathetic nervous system is flooded with fight energy. Sending a message right now gives away your power—step away for 15 minutes so you can speak with calm authority instead of heat.",
    "koD": "교감신경이 전투 에너지로 가득 찼습니다. 지금 보내는 말은 정당한 내 입장마저 약하게 만듭니다. 딱 15분만 자리를 피해 차가운 단호함을 되찾으세요.",
    "enS": "\"I am too heated to have a productive conversation right now, and I do not want to say something unfair. I am stepping back for 20 minutes and will come back to address this clearly.\"",
    "koS": "\"지금은 감정이 너무 올라와서 생산적인 대화가 어렵고 서로 상처 줄 말을 하고 싶지 않아요. 20분만 식히고 돌아와서 분명하게 이야기할게요.\"",
    "enL": [
      "Splash cold water on your face or wrists (activates the mammalian dive reflex to slow heart rate).",
      "Burn excess fight energy physically: brisk 2-minute walk, wall push-ups, or shaking out hands.",
      "Do NOT hit send on any draft written while your pulse is racing—save it in notes only."
    ],
    "koL": [
      "얼굴이나 손목에 찬물을 끼얹어 심박수를 즉각 낮추는 포유류 잠수 반사를 켜세요.",
      "2분 빠른 걷기·벽 밀기·손 털기처럼 넘치는 전투 에너지를 몸으로 먼저 배출하세요.",
      "맥박이 뛰는 동안 쓴 초안은 절대 전송하지 말고 메모장에만 저장해 두세요."
    ],
    "zhT": "高热峰值预警 — 立刻暂停一切回复，先释放肾上腺素",
    "jaT": "高熱ピーク直前 — すべての返信を止め、まずアドレナリンを抜いてください",
    "deT": "Hohe Adrenalin-Welle — Alle Antworten stoppen & erst körperlich abkühlen",
    "frT": "Pic d’adrénaline — Stoppez toute réponse et faites baisser la pression d’abord",
    "zhD": "交感神经此刻充满了战斗能量。现在发出的消息只会削弱你本就合理的立场——先离场 15 分钟，取回冷静且更有分量的权威感。",
    "jaD": "交感神経が臨戦態勢です。いま送る言葉は正当な主張すら弱めてしまいます。15分だけ席を外して落ち着いた強さを取り戻しましょう。",
    "deD": "Ihr Sympathikus steht unter Kampfspannung. Antworten aus dieser Hitze schwächen oft Ihren legitimen Standpunkt. 15 Minuten Pause bringen ruhige Stärke zurück.",
    "frD": "Votre système sympathique est submergé d’énergie de combat. Répondre à chaud dessert votre position légitime ; 15 min de recul rendent votre parole bien plus forte.",
    "zhS": "“我现在情绪太冲，没法好好沟通，也不想说出不公平伤人的话。我先冷静 20 分钟，稍后回来把事情清楚说完。”",
    "jaS": "「今は感情が高ぶりすぎて建設的な話が難しく、公平さを欠く言い方をしたくありません。20分落ち着いてから改めてはっきり話し合います。」",
    "deS": "„Ich bin gerade zu aufgeheizt für ein gutes Gespräch und möchte nichts Unfaires sagen. Ich nehme 20 Minuten Abstand und melde mich danach klar zurück.“",
    "frS": "« Je suis trop à chaud pour discuter justement et je ne veux pas dire quelque chose que je regretterais. Je prends 20 minutes pour redescendre et je reviens en parler calmement. »",
    "zhL": [
      "用冷水轻拍面部或冲手腕，触发“潜水反射”快速降低心率。",
      "通过身体排出多余肾上腺素：快走 2 分钟、推墙或甩手抖肩。",
      "心率未降时写的任何草稿只留在备忘录里，绝对不要点发送。"
    ],
    "jaL": [
      "顔や手首を冷水で冷やし、心拍数を下げる生理反射（潜水反射）を使います。",
      "2分の早歩き・壁押し・手首振りなどで余分な闘争エネルギーを身体から抜きます。",
      "脈が速いうちに書いた下書きは絶対に送信せず、メモ帳だけに留めます。"
    ],
    "deL": [
      "Kaltes Wasser ins Gesicht oder über Handgelenke (aktiviert Beruhigungsreflex).",
      "Überschüssige Kampfenergie abbauen: 2 Min zügig gehen, Wanddrücken, Hände ausschütteln.",
      "Keinen Entwurf absenden, solange der Puls rast – nur in Notizen sichern."
    ],
    "frL": [
      "Passez de l’eau fraîche sur le visage ou les poignets pour ralentir le rythme cardiaque.",
      "Évacuez le trop-plein physique : 2 min de marche vive, appui contre un mur ou secouer les mains.",
      "N’envoyez jamais un brouillon rédigé le pouls accéléré : gardez-le en notes privées."
    ],
    "esT": "Pico de calor intenso — Pausa respuestas y descarga adrenalina primero",
    "esD": "Tu sistema simpático está inundado de energía de lucha. Responder ahora entrega tu poder; apartarte 15 minutos te permite hablar con autoridad serena.",
    "esS": "\"Ahora mismo estoy demasiado caliente para conversar bien y no quiero decir algo injusto. Me tomo 20 minutos para enfriarme y luego lo vemos con claridad.\"",
    "esL": [
      "Refresca rostro o muñecas con agua fría (activa el reflejo de inmersión para bajar pulsaciones).",
      "Quema el exceso físico en 2 minutos: camina rápido, empuja una pared o sacude brazos.",
      "NO envíes ningún borrador escrito con el pulso acelerado; guárdalo solo en notas."
    ],
    "ptT": "Pico de calor intenso — Pause respostas e descarregue a adrenalina primeiro",
    "ptD": "Seu sistema simpático está em modo luta. Responder agora faz perder clareza; afastar-se 15 minutos devolve autoridade calma.",
    "ptS": "\"Estou agitado demais agora para ter uma conversa justa. Vou dar uma pausa de 20 minutos e volto para alinharmos isso com calma.\"",
    "ptL": [
      "Jogue água fria no rosto ou pulsos (ativa o reflexo de mergulho e desacelera os batimentos).",
      "Descarregue o excesso físico em 2 minutos: caminhada rápida, apoio na parede ou soltar os braços.",
      "NÃO envie rascunhos escritos com o coração disparado — salve apenas nas notas."
    ]
  },
  "mid": {
    "enT": "Simmering Frustration — Translate Irritability Into One Clear Limit",
    "koT": "끓어오르는 짜증 — 날 선 말 대신 분명한 기준 1문장으로 바꾸세요",
    "enD": "You have enough control to avoid a blowup while still honoring that something genuinely bothered you. Firmness does not require raising your voice.",
    "koD": "폭발하지 않으면서도 불편했던 지점을 정확히 짚을 수 있는 골든타임입니다. 단호함은 목소리를 높이지 않아도 충분히 전달됩니다.",
    "enS": "\"I want to be direct with you: when [behavior] happened, it crossed a boundary for me. Going forward, I need [specific change].\"",
    "koS": "\"솔직하게 말씀드릴게요. 방금 [특정 행동]은 저에게 불편한 선을 넘었습니다. 앞으로는 [구체적 기준]으로 맞춰 주시면 좋겠습니다.\"",
    "enL": [
      "Check HALT (Hungry, Angry, Lonely, Tired) before deciding whether to address this tonight or tomorrow.",
      "Speak 20% slower and drop your shoulders—calm delivery carries stronger weight.",
      "Focus on 1 concrete future rule rather than relitigating past mistakes."
    ],
    "koL": [
      "지금 당장 말할지 내일 말할지 정하기 전에 배고픔·수면부족·피로(HALT)를 먼저 점검하세요.",
      "말 속도를 평소보다 20% 늦추고 어깨 힘을 빼면 훨씬 묵직한 설득력이 생깁니다.",
      "과거 잘못을 나열하기보다 앞으로 지킬 구체적 기준 1가지에 집중하세요."
    ],
    "zhT": "中度火气积聚 — 把烦躁翻译成一句明确的底线陈述",
    "jaT": "くすぶる苛立ち — トゲのある言葉ではなく明確なルール1文に翻訳を",
    "deT": "Schwelender Frust — Ärger in eine klare, ruhige Grenze übersetzen",
    "frT": "Irritation vive — Traduisez la tension en une seule limite nette",
    "zhD": "你有足够自控力避免正面大爆，同时又不委屈自己。坚定根本不需要提高音量。",
    "jaD": "爆発を避けながら本当に気になった点を正確に伝えられる良いタイミングです。毅然さは声を荒らげなくても十分に伝わります。",
    "deD": "Sie haben genug Kontrolle, um sachlich zu bleiben und trotzdem klar Position zu beziehen. Entschiedenheit braucht keine Lautstärke.",
    "frD": "Vous gardez assez de recul pour éviter l’éclat tout en posant ce qui vous dérange. Être ferme ne demande pas de hausser le ton.",
    "zhS": "“我想直接跟你说：刚才发生[具体行为]时已经碰到了我的底线。接下来我需要我们按[具体规则]来配合。”",
    "jaS": "「率直にお伝えします。先ほどの［具体的行動］は私にとって許容範囲を超えていました。今後は［具体的基準］でお願いできますか。」",
    "deS": "„Ich möchte direkt sein: Als [Verhalten] passiert ist, hat das für mich eine Grenze überschritten. Künftig brauche ich [konkrete Absprache].“",
    "frS": "« Je préfère te le dire simplement : lorsque [comportement] s’est produit, cela a dépassé ma limite. À l’avenir, j’ai besoin de [règle précise]. »",
    "zhL": [
      "决定今晚沟通还是明早再谈前，先检查 HALT（是否饥饿、愤怒、孤独或疲惫）。",
      "放慢 20% 语速并放下双肩——沉稳表达的分量比急吼大得多。",
      "聚焦于“今后执行哪一条具体规则”，而非翻旧账争论对错。"
    ],
    "jaL": [
      "今夜話すか明日にするか決める前に、空腹・怒り・孤独・疲労(HALT)を確認します。",
      "話す速さを2割落とし肩の力を抜くと、落ち着きと説得力が増します。",
      "過去の追及よりも「これから守る具体的な基準1つ」に焦点を絞ります。"
    ],
    "deL": [
      "Vor der Entscheidung „heute oder morgen klären“ kurz HALT (Hunger, Ärger, Einsamkeit, Müde) prüfen.",
      "20 % langsamer sprechen und Schultern senken – ruhige Klarheit wirkt stärker.",
      "Auf 1 konkrete Zukunftsregel fokussieren statt Altes erneut aufzurollen."
    ],
    "frL": [
      "Vérifiez HALT (Faim, Colère, Solitude, Fatigue) avant de décider d’en parler ce soir ou demain.",
      "Ralentissez votre débit de 20 % et relâchez les épaules pour plus d’impact.",
      "Concentrez-vous sur 1 règle concrète pour la suite plutôt que de rejuger le passé."
    ],
    "esT": "Frustración en aumento — Traduce el fastidio en un límite concreto",
    "esD": "Tienes control suficiente para evitar el estallido mientras honras que algo sí te molestó. Firmeza no exige levantar la voz.",
    "esS": "\"Quiero ser directo contigo: cuando ocurrió [conducta], cruzó un límite para mí. De ahora en adelante necesito [cambio concreto].\"",
    "esL": [
      "Revisa si estás cansado o con hambre antes de decidir hablar hoy o mañana.",
      "Habla un 20% más lento y relaja los hombros: la calma transmite más peso.",
      "Céntrate en 1 regla práctica hacia adelante en lugar de reabrir todo el pasado."
    ],
    "ptT": "Irritação crescente — Traduza o incômodo em um limite objetivo",
    "ptD": "Você tem controle para evitar explosões sem engolir algo que realmente incomodou. Firmeza não precisa de volume alto.",
    "ptS": "\"Quero ser direto com você: quando [comportamento] aconteceu, passou do meu limite. Daqui para frente preciso de [ajuste claro].\"",
    "ptL": [
      "Cheque fome e cansaço antes de decidir conversar hoje ou amanhã.",
      "Fale 20% mais devagar e solte os ombros — voz calma sustenta mais firmeza.",
      "Foque em 1 combinado prático futuro em vez de listar erros antigos."
    ]
  },
  "high": {
    "enT": "Cool & Grounded Clarity — Direct, Respectful Self-Advocacy",
    "koT": "차분하고 명료한 상태 — 존중과 단호함이 공존하는 소통",
    "enD": "Your nervous system is steady enough to protect your boundaries without defensiveness or aggression. Address small frictions early so resentment never stacks.",
    "koD": "공격성이나 위축 없이 내 기준을 또렷하게 지킬 수 있는 안정된 상태입니다. 작은 불편을 초기에 담백하게 표현하면 큰 폭발을 평생 예방할 수 있습니다.",
    "enS": "\"Quick heads-up so it stays easy between us—I work best when we align on [expectation] ahead of time.\"",
    "koS": "\"서로 편하게 지내기 위해 미리 말씀드릴게요—[기대 기준]을 사전에 맞춰두면 훨씬 수월할 것 같아요.\"",
    "enL": [
      "Voice minor boundary drifts calmly before they repeat three times.",
      "Notice early jaw tightness as useful data rather than an enemy.",
      "Protect rest and transitions so your baseline fuse stays long."
    ],
    "koL": [
      "사소한 경계 침범을 세 번 참기 전에 처음에 담백하게 알리는 습관을 유지하세요.",
      "턱에 힘이 들어가는 초기 신호를 유용한 경계 정보로 활용하세요.",
      "충분한 휴식과 전환 시간을 지켜 평소 인내심 버퍼를 넉넉히 유지하세요."
    ],
    "zhT": "冷静且清醒的表达状态 — 坦诚、相互尊重地维护自己",
    "jaT": "落ち着いて明晰な状態 — 尊重と毅然さが両立する伝え方ができます",
    "deT": "Kühl & geerdet — Direkte, respektvolle Selbstbehauptung",
    "frT": "Lucide et posé — Affirmation de soi directe et respectueuse",
    "zhD": "你的神经系统足够平稳，无需防御或攻击就能清晰立住边界。在小摩擦初现时淡定表达，就能免去日后积怨。",
    "jaD": "攻撃にも萎縮にも傾かず自分の基準を落ち着いて守れる良い状態です。小さな引っかかりを初期に淡々と伝えれば長期的な不満を防げます。",
    "deD": "Ihr Nervensystem ist ruhig genug, um Grenzen sachlich zu wahren. Wer kleine Reibungen früh anspricht, verhindert langfristigen Groll.",
    "frD": "Votre système nerveux est assez posé pour protéger vos limites sans attaque ni repli. Exprimer tôt les petits désaccords évite le ressentiment.",
    "zhS": "“提前说一声好让我们相处更轻松：如果提前对齐[预期]，我这边协作起来最顺畅。”",
    "jaS": "「お互いに心地よく進めるため事前にお伝えしますね。［期待基準］を先に共有してもらえるととても助かります。」",
    "deS": "„Kurzer Hinweis, damit es für uns leicht bleibt: Ich arbeite am besten, wenn wir [Erwartung] vorab kurz abstimmen.“",
    "frS": "« Petit point simple pour que tout reste fluide entre nous : je fonctionne mieux quand on aligne [attente] à l’avance. »",
    "zhL": [
      "在小小越界重复三次前，就保持冷静直接提出来。",
      "把早期的牙关紧绷当作有用提示，而不是敌人。",
      "继续守住休息与切换时间，让自己的耐受底盘一直宽厚。"
    ],
    "jaL": [
      "小さな境界のズレを3回我慢する前に、最初の時点でさらっと伝えます。",
      "顎の力みなど初期サインを敵ではなく役立つデータとして活かします。",
      "休養と切り替えの時間を確保し、普段の心の余裕を広く保ちましょう。"
    ],
    "deL": [
      "Kleine Grenzverschiebungen ruhig ansprechen, bevor sie sich dreimal wiederholen.",
      "Frühe Kieferanspannung als nützliches Signal statt als Gegner wahrnehmen.",
      "Pausen und Übergänge schützen, damit Ihre Grundgelassenheit stabil bleibt."
    ],
    "frL": [
      "Signalez calmement les petits décalages avant qu’ils ne se répètent trois fois.",
      "Accueillez une mâchoire serrée comme une donnée utile, non une menace.",
      "Protégez repos et transitions pour garder une bonne marge de patience."
    ],
    "esT": "Claridad serena — Firmeza directa y respetuosa",
    "esD": "Tu sistema nervioso está estable para defender límites sin agresión ni defensividad. Atiende roces pequeños a tiempo.",
    "esS": "\"Un aviso rápido para cuidar nuestra dinámica: funciono mejor cuando acordamos [expectativa] con antelación.\"",
    "esL": [
      "Expresa pequeños desajustes con calma antes de que se repitan tres veces.",
      "Toma la tensión temprana de mandíbula como señal útil, no como amenaza.",
      "Cuida tu descanso para mantener larga tu tolerancia diaria."
    ],
    "ptT": "Clareza tranquila — Autodefesa respeitosa e direta",
    "ptD": "Seu sistema nervoso está firme para proteger limites sem atacar nem se defender demais.",
    "ptS": "\"Um alinhamento rápido para fluir melhor entre nós: funciono melhor quando combinamos [expectativa] antes.\"",
    "ptL": [
      "Comunique pequenos desvios cedo antes que virem mágoa acumulada.",
      "Use a tensão leve na mandíbula como dado útil do corpo.",
      "Proteja sono e pausas para manter seu pavio longo."
    ]
  }
};

  var STORAGE_KEY = "dopabrain_anger_cool_v1";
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
      window.gtag('event', "anger_cooldown_complete", {
        tool_slug: "anger-cooldown-deescalator",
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
      var shareUrl = "https://dopabrain.com/portal/tools/anger-cooldown-deescalator.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
      }
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute();
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "anger-cooldown-deescalator",
        filename: 'dopabrain-anger-cooldown-deescalator-card.png',
        badge: "ANGER ICEBERG & 90-SECOND COOLDOWN",
        headline: pickTier(res.tier, 'T'),
        subtitle: t('meterLabel') + ': ' + res.pct + '%',
        metrics: [
          { label: 'Index', value: res.pct + '%' },
          { label: 'Mode', value: res.band.toUpperCase() }
        ],
        quote: pickTier(res.tier, 'S'),
        accent: "#ef4444",
        accent2: "#f97316"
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
