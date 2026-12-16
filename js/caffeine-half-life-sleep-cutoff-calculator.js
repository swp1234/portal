/* Caffeine Half-Life & Clean Sleep Cutoff Clock Calculator */
(function () {
  'use strict';
  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "Caffeine Half-Life & Clean Sleep Cutoff Clock Calculator | DopaBrain",
    "skip": "Skip to Tool",
    "back": "← Mental Wellness Lab",
    "langLabel": "Language:",
    "kicker": "CIRCADIAN PHARMACOKINETICS • CAFFEINE DECAY",
    "heroTitle": "Caffeine Half-Life & Clean Sleep Cutoff Clock Calculator",
    "heroLead": "Afternoon coffee can quietly chop deep slow-wave sleep by 15–20% even if you fall asleep smoothly. Calculate residual bedtime mg & clean cutoff clock locally.",
    "chip1": "Half-Life Decay Math",
    "chip2": "Sleep Cutoff Clock",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • SELECT DRINK TYPE, SERVINGS, LAST SIP & BEDTIME",
    "step1Title": "How much caffeine stays active when your head hits the pillow?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "f1Label": "Drink Type",
    "f2Label": "Servings Today",
    "f3Label": "Last Cup Hour (0–23)",
    "f4Label": "Target Bedtime Hour (0–23)",
    "inputLabel": "Optional: Name your go-to decaf or herbal afternoon swap:",
    "ctaBtn": "Calculate Bedtime mg & Cutoff Clock",
    "resetBtn": "Reset",
    "resultBadge": "STEP 2 • BEDTIME RESIDUAL MG & CLEAN CUTOFF",
    "kpi1Label": "Residual at Bedtime",
    "kpi2Label": "Clean Cutoff Time",
    "kpi3Label": "Total Intake Today",
    "noteTitle": "Your Private Local Note",
    "meterLabel": "Bedtime Sleep-Pressure Disruption",
    "scriptTitle": "Your Clean Caffeine Cutoff Rule",
    "stepsTitle": "Deep-Sleep Protection Checklist",
    "storyBtn": "Save 1080×1920 Caffeine Card (PNG)",
    "copyBtn": "Copy Cutoff Rule",
    "shareBtn": "Challenge a Friend",
    "faqTitle": "Frequently Asked Questions",
    "refTitle": "Psychological Frameworks & References",
    "discTitle": "Editorial Self-Reflection Disclaimer:",
    "discText": "This interactive workspace is an educational self-reflection tool, not clinical diagnosis or medical treatment.",
    "privacy": "Privacy Policy",
    "terms": "Terms",
    "stickyTitle": "Sensitive to stimulants, light, or racing evening thoughts?",
    "stickySub": "Check your sensory threshold with the free HSP Test",
    "stickyBtn": "HSP Test →",
    "metaDesc": "Compute exact remaining caffeine mg at bedtime (5.5h biological half-life model) and find your personal last-sip cutoff time.",
    "copied": "Cutoff rule copied!",
    "shared": "Tool link copied!",
    "savedCard": "Caffeine Card saved!"
  },
  "ko": {
    "chip3": "100% 로컬 비공개",
    "skip": "도구 본문으로 이동",
    "back": "← 멘탈 웰니스 랩",
    "langLabel": "언어:",
    "resetBtn": "초기화",
    "copyBtn": "컷오프 규칙 복사",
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
    "title": "카페인 반감기 & 숙면 컷오프(마지막 한 잔) 시간 계산기 | DopaBrain",
    "heroTitle": "카페인 반감기 계산기 — 취침 시 내 뇌에 남은 카페인 mg 확인",
    "f1Label": "음료 종류",
    "f2Label": "오늘 마신 잔 수",
    "f3Label": "마지막 섭취 시각 (0~23시)",
    "f4Label": "목표 취침 시각 (0~23시)",
    "ctaBtn": "취침 잔여 카페인·마감 시각 계산",
    "kpi1Label": "취침 시 잔여량",
    "kpi2Label": "깨끗한 마감 시각",
    "kpi3Label": "오늘 총 섭취량",
    "meterLabel": "깊은 잠 방해 위험도",
    "storyBtn": "1080×1920 카페인 컷오프 카드 (PNG)",
    "metaDesc": "카페인 반감기 5.5시간 모델로 취침 시 체내 잔여 카페인(mg)과 숙면을 지키는 마감 시각을 로컬에서 계산하세요.",
    "kicker": "생체리듬 약동학 • 카페인 반감기 계산",
    "heroLead": "오후에 마신 커피 한 잔은 바로 잠들더라도 깊은 서파 수면을 15~20% 줄일 수 있습니다. 취침 시 잔여 mg과 마지막 한 모금 마감 시각을 계산하세요.",
    "chip1": "반감기 감쇠 계산",
    "chip2": "수면 컷오프 시계",
    "step1Badge": "1단계 • 음료 종류, 잔 수, 마지막 섭취·취침 시각 선택",
    "step1Title": "잠자리에 눕는 순간 내 뇌에 카페인이 얼마나 남아 있을까요?",
    "inputLabel": "선택: 오후에 대신 마실 디카페인·허브티를 적어두세요:",
    "resultBadge": "2단계 • 취침 시 잔여 mg & 안전한 카페인 마감 시각",
    "scriptTitle": "내 수면을 지키는 카페인 마감 규칙",
    "stepsTitle": "깊은 잠 보호 체크리스트",
    "stickyTitle": "카페인이나 빛, 밤중 떠오르는 생각에 유독 예민한 편인가요?",
    "stickySub": "무료 초민감자(HSP) 자가 테스트로 감각 역치 확인하기",
    "stickyBtn": "HSP 테스트 →"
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
    "title": "カフェイン半減期＆就寝影響カットオフ計算機 | DopaBrain",
    "heroTitle": "カフェイン半減期＆睡眠カットオフ時計計算機",
    "f1Label": "飲み物",
    "f2Label": "杯数",
    "f3Label": "最終摂取時刻",
    "f4Label": "就寝時刻",
    "ctaBtn": "残存カフェイン量を計算",
    "kpi1Label": "就寝時残存",
    "kpi2Label": "推奨最終時刻",
    "kpi3Label": "合計摂取量",
    "meterLabel": "深い睡眠妨害度",
    "metaDesc": "半減期約5.5時間モデルで就寝時の残存カフェイン(mg)と理想の最終摂取時刻をローカル計算。深い睡眠を守る無料時計ツール。",
    "kicker": "概日薬物動態 • カフェイン半減期計算",
    "heroLead": "午後のコーヒー1杯は眠れたつもりでも深い徐波睡眠を15〜20%削ります。就寝時の残存カフェイン量(mg)と理想の終了時刻をローカル計算しましょう。",
    "chip1": "半減期減衰計算",
    "chip2": "最終摂取カットオフ時計",
    "step1Badge": "STEP 1 • 飲み物・杯数・最後の一口・就寝時刻を選択",
    "step1Title": "ベッドに入る瞬間に体内に何mgのカフェインが残るでしょうか？",
    "inputLabel": "任意：午後に置き換えるお気に入りのデカフェ・ハーブティー：",
    "resultBadge": "STEP 2 • 就寝時の残存カフェイン量 & 理想カットオフ時刻",
    "scriptTitle": "マイ・カフェイン最終摂取ルール",
    "stepsTitle": "深い睡眠を守るチェックリスト",
    "storyBtn": "1080×1920 カフェインカード保存 (PNG)",
    "stickyTitle": "カフェインや光・夜の思考の回転に敏感なほうですか？",
    "stickySub": "無料の HSP 繊細度セルフチェックを試す",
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
    "title": "咖啡因半衰期与睡前残留量计算器 | DopaBrain",
    "heroTitle": "咖啡因半衰期与睡前断咖时钟计算器",
    "f1Label": "饮品",
    "f2Label": "杯数",
    "f3Label": "最后饮用时间(0-23)",
    "f4Label": "目标入睡时间",
    "ctaBtn": "计算睡前残留 mg",
    "kpi1Label": "睡前残留量",
    "kpi2Label": "建议截止时间",
    "kpi3Label": "今日总摄入",
    "meterLabel": "深睡干扰风险",
    "metaDesc": "基于约5.5小时生理半衰期，本地估算睡前体内残留咖啡因(mg)与安全断咖截止时间，保护深睡眠质量。",
    "kicker": "昼夜节律药代 • 咖啡因代谢时钟",
    "heroLead": "下午的一杯咖啡即使不影响入睡，也会悄悄削弱15–20%的深度慢波睡眠。本地精准估算睡前残留 mg 与安全截止时刻。",
    "chip1": "半衰期衰减模型",
    "chip2": "安全断咖时刻",
    "step1Badge": "STEP 1 • 选择饮品、杯数、最后饮用与入睡时间",
    "step1Title": "躺上床时，你的体内还残留多少活跃咖啡因？",
    "inputLabel": "选填：你最喜欢的下午无因替饮/花草茶：",
    "resultBadge": "STEP 2 • 睡前残留量 (mg) 与最佳截止时间",
    "scriptTitle": "你的专属咖啡因截止规则",
    "stepsTitle": "深度睡眠保护清单",
    "storyBtn": "保存 1080×1920 咖啡因卡 (PNG)",
    "stickyTitle": "容易对刺激物、强光或睡前思绪过度敏感吗？",
    "stickySub": "用免费 HSP 高敏感测试了解感官阈值",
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
    "title": "Calculadora de Vida Media de Cafeína y Hora Límite | DopaBrain",
    "heroTitle": "Calculadora de Vida Media de Cafeína y Hora Límite de Sueño",
    "f1Label": "Bebida",
    "f2Label": "Tomas hoy",
    "f3Label": "Última hora",
    "f4Label": "Hora de dormir",
    "ctaBtn": "Calcular Cafeína Residual",
    "kpi1Label": "Restante al dormir",
    "kpi2Label": "Límite limpio",
    "kpi3Label": "Total hoy",
    "meterLabel": "Impacto en Sueño",
    "metaDesc": "Calcula localmente los mg residuales de cafeína al dormir (vida media 5,5h) y tu hora límite limpia de última taza.",
    "kicker": "CRONOBIOLOGÍA • DECAIMIENTO DE CAFEÍNA",
    "heroLead": "Un café vespertino recorta un 15–20% el sueño profundo aunque te duermas rápido. Calcula mg residuales al acostarte y tu hora límite ideal.",
    "chip1": "Cálculo de Vida Media",
    "chip2": "Reloj Límite de Sueño",
    "step1Badge": "PASO 1 • ELIGE BEBIDA, TAZAS, ÚLTIMA HORA Y HORA DE DORMIR",
    "step1Title": "¿Cuánta cafeína sigue activa cuando apoyas la cabeza?",
    "inputLabel": "Opcional: Tu infusión o descafeinado favorito de tarde:",
    "resultBadge": "PASO 2 • MG RESIDUALES AL DORMIR Y HORA DE CORTE",
    "scriptTitle": "Tu regla limpia de última cafeína",
    "stepsTitle": "Lista de protección de sueño profundo",
    "storyBtn": "Guardar Tarjeta Cafeína 1080×1920 (PNG)",
    "stickyTitle": "¿Eres muy sensible a estimulantes, luz o pensamientos nocturnos?",
    "stickySub": "Comprueba tu umbral sensorial con el Test PAS gratuito",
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
    "title": "Calculadora de Meia-Vida da Cafeína e Horário Limite | DopaBrain",
    "heroTitle": "Calculadora de Meia-Vida da Cafeína & Horário de Corte",
    "f1Label": "Bebida",
    "f2Label": "Doses hoje",
    "f3Label": "Última hora",
    "f4Label": "Hora de dormir",
    "ctaBtn": "Calcular Corte Limpo",
    "kpi1Label": "Restante à noite",
    "kpi2Label": "Corte limpo",
    "kpi3Label": "Total hoje",
    "meterLabel": "Impacto no Sono",
    "metaDesc": "Calcule os mg residuais de cafeína na hora de dormir (meia-vida de 5,5h) e descubra seu horário de corte ideal.",
    "kicker": "CRONOBIOLOGIA • DECAIMENTO DA CAFEÍNA",
    "heroLead": "Um café à tarde reduz o sono profundo em 15–20% mesmo se você dormir rápido. Calcule localmente os mg residuais ao deitar.",
    "chip1": "Cálculo de Meia-Vida",
    "chip2": "Relógio de Corte",
    "step1Badge": "PASSO 1 • ESCOLHA BEBIDA, DOSES, ÚLTIMO GOLE E HORA DE DORMIR",
    "step1Title": "Quanta cafeína ainda está ativa quando você se deita?",
    "inputLabel": "Opcional: Sua opção descafeinada ou chá da tarde:",
    "resultBadge": "PASSO 2 • MG RESIDUAIS AO DEITAR & CORTE LIMPO",
    "scriptTitle": "Sua regra limpa de corte de cafeína",
    "stepsTitle": "Checklist de proteção do sono profundo",
    "storyBtn": "Salvar Card Cafeína 1080×1920 (PNG)",
    "stickyTitle": "Sensível a estimulantes, luz forte ou mente acelerada à noite?",
    "stickySub": "Cheque seu limiar sensorial no Teste PAS gratuito",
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
    "title": "Koffein-Halbwertszeit & Schlaf-Cutoff-Rechner | DopaBrain",
    "heroTitle": "Koffein-Halbwertszeit & Schlaf-Cutoff-Rechner",
    "f1Label": "Getränk",
    "f2Label": "Tassen heute",
    "f3Label": "Letzte Tasse (Stunde)",
    "f4Label": "Schlafenszeit",
    "ctaBtn": "Rest-mg & Cutoff berechnen",
    "kpi1Label": "Rest um Bettzeit",
    "kpi2Label": "Sauberer Cutoff",
    "kpi3Label": "Tagesmenge",
    "meterLabel": "Tiefschlaf-Störfaktor",
    "metaDesc": "Berechne lokal dein Rest-Koffein (mg) beim Zubettgehen (5,5h Halbwertszeit) und deine ideale letzte Tassenzeit.",
    "kicker": "CHRONOBIOLOGIE • KOFFEIN-ABBAU",
    "heroLead": "Nachmittagskaffee kürzt Tiefschlaf um 15–20 %, selbst wenn du sofort einschläfst. Berechne dein Rest-Koffein lokal.",
    "chip1": "Halbwertszeit-Formel",
    "chip2": "Schlaf-Cutoff-Uhr",
    "step1Badge": "SCHRITT 1 • GETRÄNK, MENGE, LETZTE TASSE & SCHLAFZEIT WÄHLEN",
    "step1Title": "Wie viel Koffein wirkt noch, wenn dein Kopf aufs Kissen sinkt?",
    "inputLabel": "Optional: Deine entkoffeinierte Nachmittags-Alternative:",
    "resultBadge": "SCHRITT 2 • REST-KOFFEIN AM ABEND & CUTOFF-ZEIT",
    "scriptTitle": "Deine persönliche Koffein-Grenze",
    "stepsTitle": "Checkliste für erholsamen Tiefschlaf",
    "storyBtn": "1080×1920 Koffein-Karte speichern (PNG)",
    "stickyTitle": "Reagierst du sensibel auf Koffein, Reize oder Abendgedanken?",
    "stickySub": "Prüfe deine Reizschwelle im kostenlosen HSP-Test",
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
    "title": "Calculateur Demi-Vie Caféine & Heure Limite Sommeil | DopaBrain",
    "heroTitle": "Calculateur Demi-Vie Caféine & Heure Limite Sommeil",
    "f1Label": "Boisson",
    "f2Label": "Tasses aujourd’hui",
    "f3Label": "Dernière gorgée (h)",
    "f4Label": "Coucher prévu (h)",
    "ctaBtn": "Calculer mg & Heure Limite",
    "kpi1Label": "Reste au coucher",
    "kpi2Label": "Limite propre",
    "kpi3Label": "Total du jour",
    "meterLabel": "Risque Sommeil Profond",
    "metaDesc": "Calculez en local les mg de caféine restants au coucher (demi-vie 5,5h) et votre heure limite idéale pour dormir profondément.",
    "kicker": "CHRONOBIOLOGIE • DÉCROISSANCE CAFÉINE",
    "heroLead": "Un café l’après-midi réduit de 15–20 % le sommeil profond même si vous vous endormez vite. Estimez vos mg résiduels en local.",
    "chip1": "Calcul Demi-Vie",
    "chip2": "Heure Limite Sommeil",
    "step1Badge": "ÉTAPE 1 • CHOISISSEZ BOISSON, DOSES, DERNIER VERRE & COUCHER",
    "step1Title": "Combien de caféine reste active au moment de vous coucher ?",
    "inputLabel": "Optionnel : Votre tisane ou déca favori l’après-midi :",
    "resultBadge": "ÉTAPE 2 • MG RÉSIDUELS AU COUCHER & HEURE LIMITE",
    "scriptTitle": "Votre règle nette d’arrêt caféine",
    "stepsTitle": "Checklist pour protéger le sommeil profond",
    "storyBtn": "Enregistrer Carte Caféine 1080×1920 (PNG)",
    "stickyTitle": "Sensible aux stimulants, à la lumière ou aux pensées nocturnes ?",
    "stickySub": "Évaluez votre seuil sensoriel avec le Test HSP gratuit",
    "stickyBtn": "Test HSP →"
  }
};
  var AXES = [
  {
    "id": "jit",
    "en": "Sensitivity to afternoon heart jitteriness or subtle tension (1-5)",
    "ko": "카페인 섭취 시 오후 심장 두근거림·예민함 민감도 (1-5)",
    "ja": "カフェインへの動悸・敏感度",
    "zh": "下午心悸或神经紧绷敏感度",
    "es": "Sensibilidad física a cafeína",
    "pt": "Sensibilidade física à cafeína",
    "de": "Koffein-Sensitivität / Unruhe",
    "fr": "Sensibilité nerveuse à la caféine"
  },
  {
    "id": "wake",
    "en": "Waking up 2–4 AM or feeling unrefreshed despite 7h+ in bed (1-5)",
    "ko": "7시간 자고도 새벽에 자주 깨거나 아침에 머리가 무거움 (1-5)",
    "ja": "夜間覚醒・朝の疲労感",
    "zh": "凌晨易醒或睡够7小时仍累",
    "es": "Despertares nocturnos o fatiga",
    "pt": "Acordar de madrugada / cansaço",
    "de": "Nächtliches Erwachen / morgens schlapp",
    "fr": "Réveils nocturnes / fatigue au réveil"
  },
  {
    "id": "delay",
    "en": "Delaying morning first cup < 60 mins after waking leads to 3 PM crash (1-5)",
    "ko": "기상 직후 바로 커피를 마시면 오후 3시쯤 급격히 방전됨 (1-5)",
    "ja": "起床直後の摂取による午後の急失速",
    "zh": "起床立即喝咖啡且下午两点犯困",
    "es": "Bajón de las 3 PM",
    "pt": "Queda de energia às 15h",
    "de": "Nachmittags-Crash um 15 Uhr",
    "fr": "Coup de barre de 15h"
  }
];
  var TIERS = {
  "low": {
    "enT": "Green Clean Clearance (<=25 mg at Bedtime)",
    "enD": "Adenosine sleep drive stays sharp tonight. Keep your final caffeinated sip ahead of the cutoff clock.",
    "enS": "\"Zero caffeine past cutoff clock; hydrate smoothly in afternoon.\"",
    "enL": [
      "Drink plain water first thing for 60 min after waking.",
      "Keep clean cutoff anchor daily even on busy weeks.",
      "Enjoy deeper restorative slow-wave sleep naturally."
    ],
    "koT": "그린 안심 구간 (취침 잔여량 25mg 이하)",
    "koD": "수면 압력이 깨끗하게 유지되는 황금 시간표입니다. 지금 마감 시각만 꾸준히 지키세요.",
    "koS": "“오후 컷오프 시각 이후엔 깔끔하게 디카페인·보리차·탄산수로 전환.”",
    "koL": [
      "아침 기상 후 물 한 잔 + 햇빛 10분 뒤 첫 커피 마시기",
      "지금 컷오프 시간표 주중 내내 유지하기",
      "오후 졸음은 추가 커피 대신 5분 스트레칭으로 풀기"
    ],
    "deT": "Grün — Sauber abgebaut",
    "deD": "Tiefschlaf bleibt ungestört.",
    "deS": "„Ab Cutoff auf Wasser oder Kräutertee umsteigen.“",
    "deL": [
      "Morgens 60 Min. nach Aufstehen mit erstem Kaffee warten."
    ],
    "frT": "Vert — Élimination Propre",
    "frD": "Votre sommeil profond reste bien préservé.",
    "frS": "« Zéro caféine après l’heure limite propre. »",
    "frL": [
      "Attendre 60 min après le réveil pour le premier café."
    ],
    "jaT": "クリーン域（25mg以下）",
    "jaD": "深い睡眠がしっかり守られるリズムです。",
    "jaS": "「カットオフ時刻以降はノンカフェインへ。」",
    "jaL": [
      "起床後60分経ってからの1杯目を継続。"
    ],
    "zhT": "绿灯干净代谢（残留 <=25mg）",
    "zhD": "睡意系统不会受明显阻碍，继续守住截止线。",
    "zhS": "“截止线后只喝无咖啡因饮品或温水。”",
    "zhL": [
      "早晨起床先喝水再咖啡。"
    ],
    "esT": "Despeje Limpio",
    "esD": "Buen ritmo para dormir profundo.",
    "esS": "\"Cero cafeína tras tu hora límite.\"",
    "esL": [
      "Agua fresca por la tarde."
    ],
    "ptT": "Zona Limpa",
    "ptD": "Sono profundo protegido.",
    "ptS": "\"Zero cafeína após o horário limite.\"",
    "ptL": [
      "Água e chá sem cafeína à tarde."
    ]
  },
  "mid": {
    "enT": "Yellow Deep-Sleep Tax (26–65 mg Remaining)",
    "enD": "You may still fall asleep, yet deep delta recovery gets muted by 10–15%. Shift last cup 90 mins earlier.",
    "enS": "\"Pull last cup back 90 mins tomorrow; switch 3 PM hit to half-caf or cold matcha.\"",
    "enL": [
      "Order half-caf for any afternoon drink cleanly.",
      "Watch your morning grogginess improve within 3 mornings.",
      "Check Sleep Debt Calculator to repay existing deficit cleanly."
    ],
    "koT": "황색 주의 구간 — 얕은 잠 주의 (26~65mg 잔여)",
    "koD": "잠은 들어도 깊은 서파 수면(회복 수면)이 10~15% 깎일 수 있습니다. 마지막 잔 시각을 90분만 당기세요.",
    "koS": "“내일 마지막 커피만 지금보다 90분 일찍 앞당기거나 디카페인 하프로 바꾸기.”",
    "koL": [
      "오후 주문 시 샷 반만 넣는 연한 아메리카노·디카페인 선택",
      "3일만 컷오프 당기면 아침 기상 피로가 눈에 띄게 감소",
      "수면 부채 계산기로 누적 피로 함께 체크"
    ],
    "deT": "Gelb — Leichte Tiefschlaf-Bremse",
    "deD": "Zieh die letzte Tasse morgen 90 Minuten vor.",
    "deS": "„Nachmittags-Kaffee 90 Min. früher oder entkoffeiniert.“",
    "deL": [
      "Half-Caf oder Wasser ab Nachmittag testen."
    ],
    "frT": "Orange — Sommeil Léger Possible",
    "frD": "Avancez votre dernier café de 90 minutes dès demain.",
    "frS": "« Décaler la dernière tasse de 90 min ou passer au déca. »",
    "frL": [
      "Testez 3 jours pour mesurer le gain au réveil."
    ],
    "jaT": "黄色ゾーン — 浅眠リスク",
    "jaD": "明日から最後の1杯を90分前倒ししましょう。",
    "jaS": "「午後の一杯を90分早く・デカフェへ切替。」",
    "jaL": [
      "朝の目覚めの変化を3日間観察。"
    ],
    "zhT": "黄灯浅睡税（残留 26-65mg）",
    "zhD": "虽然能睡着，但次日仍会感觉不够解乏。将末杯提前 90 分钟。",
    "zhS": "“把最后一口咖啡提前90分钟，或换低因。”",
    "zhL": [
      "用冷水洗脸与起身散步代替下午续杯。"
    ],
    "esT": "Carga Moderada",
    "esD": "Adelanta tu última taza 90 min.",
    "esS": "\"Cambia el café de tarde a descafeinado.\"",
    "esL": [
      "Observa tu despertar en 3 días."
    ],
    "ptT": "Atenção Moderada",
    "ptD": "Antecipe a última xícara 90 min.",
    "ptS": "\"Troque o café da tarde por descafeinado.\"",
    "ptL": [
      "Compare a disposição em 3 dias."
    ]
  },
  "high": {
    "enT": "Red Circadian Blocking (>65 mg at Bedtime)",
    "enD": "Active caffeine acts like an open daytime switch all night, driving chronic afternoon fatigue -> more coffee tomorrow.",
    "enS": "\"Break the coffee-fatigue loop tomorrow: move final cup strictly before Clean Cutoff Clock.\"",
    "enL": [
      "Cut afternoon energy drink or double shot back one step first.",
      "Replace 4 PM fatigue hit with 5-minute sun walk + electrolytes.",
      "Use Sleep Debt Calculator for 4 nights to exit the cycle smoothly."
    ],
    "koT": "적색 수면 차단 — 카페인→피로→재섭취 악순환 구간 (>65mg)",
    "koD": "잘 때도 뇌 각성 스위치(아데노신 차단)가 켜져 있어 깊은 회복이 막히고, 다음 날 피곤해서 또 커피를 찾게 됩니다.",
    "koS": "“내일부터는 ‘깨끗한 마감 시각’ 이후 절대 카페인 금지! 4시 피곤함은 찬물+5분 산책으로 돌파.”",
    "koL": [
      "오후 에너지음료·투샷 커피를 내일 한 단계(싱글·티) 낮추기",
      "오후 4시 졸음엔 커피 대신 시원한 물·스트레칭 5분 선택",
      "수면 부채 4일 회복 플랜으로 피로 루프 끊기"
    ],
    "deT": "Rot — Starker Tiefschlaf-Blocker (>65 mg)",
    "deD": "Der Müdigkeit-Koffein-Kreislauf dreht sich jede Nacht neu.",
    "deS": "„Ab morgen strikt vor dem Sauberen Cutoff stoppen.“",
    "deL": [
      "Späten Energy-Drink streichen und Nachmittagstief mit Tageslicht kontern."
    ],
    "frT": "Rouge — Blocage Circadien Fort (>65 mg)",
    "frD": "Vous dormez peut-être, mais sans vraie récupération profonde.",
    "frS": "« Couper strictement toute caféine avant l’heure limite propre dès demain. »",
    "frL": [
      "Remplacez la dose de 16h par de l’eau fraîche et 5 min d’air."
    ],
    "jaT": "赤信号 — 覚醒スイッチ継続",
    "jaD": "カフェイン→浅眠→翌日の疲労のループに入っています。",
    "jaS": "「明日から推奨最終時刻より後の摂取を完全ストップ。」",
    "jaL": [
      "15時以降は水や麦茶に固定。"
    ],
    "zhT": "红灯警示 — 深睡严重受阻 (>65mg)",
    "zhD": "夜间腺苷睡眠信号被强力屏蔽，导致越喝越困。",
    "zhS": "“从明天起严格在截止时间前喝完最后一口咖啡。”",
    "zhL": [
      "用散步和补水打断下午续命循环。"
    ],
    "esT": "Bloqueo Alto de Sueño",
    "esD": "Detén tomas tras tu hora límite.",
    "esS": "\"Cero cafeína tras la hora de corte limpia.\"",
    "esL": [
      "Paseo de 5 min si cae la tarde."
    ],
    "ptT": "Bloqueio Forte de Sono",
    "ptD": "Pare antes do horário limite.",
    "ptS": "\"Corte total após o horário limite amanhã.\"",
    "ptL": [
      "Caminhada rápida substitui dose tarde."
    ]
  }
};
  var STORAGE_KEY = "dopabrain_caffeine_cutoff_v1";
  var state = { lang: 'en', f1: 95, f2: 2, f3: 15, f4: 23, vals: {}, note: '' };
  AXES.forEach(function (ax) { state.vals[ax.id] = 3; });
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
    
      var totalMg = Math.round((state.f1 || 95) * Math.max(1, state.f2 || 2));
      var lastH = Math.max(0, Math.min(23, state.f3 || 15));
      var bedH = Math.max(lastH + 0.5, state.f4 || 23);
      var gapH = Math.max(0.5, bedH - lastH);
      var remMg = Math.round(totalMg * Math.pow(0.5, gapH / 5.5));
      var cutoffH = ((bedH - 10) + 24) % 24;
      var cutoffStr = String(cutoffH).padStart(2, '0') + ':00';
      var sum = 0; AXES.forEach(function (x) { sum += Number(state.vals[x.id]) || 3; });
      var pct = Math.min(100, Math.max(8, Math.round((remMg / 120) * 75 + ((sum - 3) / 12) * 25)));
      var band = remMg <= 25 ? 'low' : remMg <= 65 ? 'mid' : 'high';
      return { k1: remMg + ' mg', k2: cutoffStr, k3: totalMg + ' mg', pct: pct, band: band, tier: TIERS[band] };
    
  }
  function renderResult(emit) {
    ['f1', 'f2', 'f3', 'f4'].forEach(function (k) { var el = document.getElementById(k); if (el) state[k] = Number(el.value); });
    var inp = document.getElementById('noteInput'); state.note = inp ? inp.value.trim() : '';
    var res = compute(); var lk = locKey();
    document.getElementById('verdictTitle').textContent = res.tier[lk + 'T'] || res.tier.enT;
    document.getElementById('verdictDesc').textContent = res.tier[lk + 'D'] || res.tier.enD;
    document.getElementById('kpi1Out').textContent = res.k1;
    document.getElementById('kpi2Out').textContent = res.k2;
    document.getElementById('kpi3Out').textContent = res.k3;
    document.getElementById('pctOut').textContent = res.pct + '%';
    document.getElementById('pctBar').style.width = res.pct + '%';
    document.getElementById('scriptOut').textContent = res.tier[lk + 'S'] || res.tier.enS;
    var nb = document.getElementById('noteBox'), no = document.getElementById('noteOut');
    if (state.note) { no.textContent = state.note; nb.hidden = false; } else { no.textContent = ''; nb.hidden = true; }
    var ul = document.getElementById('actionList'); ul.textContent = '';
    (res.tier[lk + 'L'] || res.tier.enL).forEach(function (item) { var li = document.createElement('li'); li.textContent = item; ul.appendChild(li); });
    document.getElementById('resultCard').hidden = false; saveLocal();
    if (emit && typeof window.gtag === 'function') window.gtag('event', "caffeine_cutoff_complete", { tool_slug: "caffeine-half-life-sleep-cutoff-calculator", result_band: res.band, locale: state.lang });
  }
  function saveLocal() { try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (_) {} }
  function loadLocal() { try { var raw = localStorage.getItem(STORAGE_KEY); if (!raw) return; var p = JSON.parse(raw); if (p && typeof p === 'object') { if (p.vals) state.vals = Object.assign(state.vals, p.vals); ['f1','f2','f3','f4'].forEach(function(k){ if (p[k] !== undefined) state[k] = Number(p[k]); }); if (typeof p.note === 'string') state.note = p.note; } } catch (_) {} }
  function applyI18n() {
    document.documentElement.lang = state.lang; document.title = t('title');
    document.querySelectorAll('[data-i18n]').forEach(function (el) { var val = t(el.getAttribute('data-i18n')); if (!val) return; if (el.tagName === 'META') el.setAttribute('content', val); else el.textContent = val; });
    var back = document.getElementById('backLink'); if (back) back.href = state.lang === 'en' ? '/portal/tools/wellness-lab.html' : '/portal/tools/wellness-lab.html?lang=' + state.lang;
    document.querySelectorAll('.bridge-card[href], .revenue-sticky-cta[href]').forEach(function (a) { try { var u = new URL(a.getAttribute('href'), window.location.origin); if (state.lang === 'en') u.searchParams.delete('lang'); else u.searchParams.set('lang', state.lang); a.setAttribute('href', u.pathname + u.search + u.hash); } catch (_) {} });
    buildAxes(); if (!document.getElementById('resultCard').hidden) renderResult(false);
  }
  function showToast(msg) { var toast = document.getElementById('statusToast'); if (toast) toast.textContent = msg; }
  function init() {
    state.lang = detectLang(); loadLocal();
    var select = document.getElementById('langSelect');
    if (select) { select.value = state.lang; select.addEventListener('change', function () { state.lang = select.value; var u = new URL(window.location.href); u.searchParams.set('lang', state.lang); window.history.replaceState({}, '', u.toString()); applyI18n(); }); }
    ['f1','f2','f3','f4'].forEach(function(k){ var el = document.getElementById(k); if (el) el.value = String(state[k]); });
    var ni = document.getElementById('noteInput'); if (ni && state.note) ni.value = state.note;
    document.getElementById('runBtn').addEventListener('click', function () { renderResult(true); });
    document.getElementById('resetBtn').addEventListener('click', function () { AXES.forEach(function (ax) { state.vals[ax.id] = 3; }); state.f1 = 95; state.f2 = 2; state.f3 = 15; state.f4 = 23; state.note = ''; ['f1','f2','f3','f4'].forEach(function(k){ var el = document.getElementById(k); if (el) el.value = String(state[k]); }); if (ni) ni.value = ''; try { localStorage.removeItem(STORAGE_KEY); } catch (_) {} document.getElementById('resultCard').hidden = true; buildAxes(); });
    document.getElementById('copyBtn').addEventListener('click', function () { var txt = document.getElementById('scriptOut').textContent; if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(function () { showToast(t('copied')); }).catch(function () {}); });
    document.getElementById('shareBtn').addEventListener('click', function () { var shareUrl = "https://dopabrain.com/portal/tools/caffeine-half-life-sleep-cutoff-calculator.html" + (state.lang === 'en' ? '#friend' : '?lang=' + state.lang + '#friend'); if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {}); });
    var storyBtn = document.getElementById('storyCardBtn');
    if (storyBtn) {
      storyBtn.dataset.storyBound = '1';
      storyBtn.addEventListener('click', function () {
        if (!window.DopaBrainStoryCard) return;
        var res = compute(); var lk = locKey();
        window.DopaBrainStoryCard.downloadStoryCard({
          slug: "caffeine-half-life-sleep-cutoff-calculator", filename: "dopabrain-caffeine-half-life-sleep-cutoff-calculator-card.png",
          footerUrl: "dopabrain.com/portal/tools/caffeine-half-life-sleep-cutoff-calculator.html",
          emoji: "☕", badge: "CIRCADIAN PHARMACOKINETICS • CAFFEINE DECAY",
          headline: res.tier[lk + 'T'] || res.tier.enT, subtitle: res.k1 + ' · ' + res.k2,
          metrics: [{ label: "Bedtime Caffeine Load", pct: res.pct, valueText: res.pct + '%', color: "#f59e0b" }],
          takeawayLabel: t('scriptTitle'), takeaway: res.tier[lk + 'S'] || res.tier.enS,
          accent: "#f59e0b", accent2: "#6366f1"
        });
        showToast(t('savedCard'));
      });
    }
    window.i18n = { getLanguage: function () { return state.lang; }, setLanguage: function (l) { if (SUPPORTED.indexOf(l) !== -1) { state.lang = l; applyI18n(); } }, t: t };
    applyI18n();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
