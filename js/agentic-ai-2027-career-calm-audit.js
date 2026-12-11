/* 2027 AI-Era Career Anxiety & Human Edge Audit
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "2027 AI-Era Career Anxiety & Human Edge Audit | DopaBrain",
    "metaDesc": "Overwhelmed by 2027 Agentic AI headlines and skill-obsolescence dread? Separate headline hype from grounded adaptation and map 3 irreplaceable human strengths locally.",
    "kicker": "2027 CAREER RESILIENCE • AI-ERA ANXIETY & HUMAN EDGE AUDIT",
    "heroTitle": "2027 AI-Era Career Anxiety & Human Edge Audit",
    "heroLead": "Overwhelmed by 2027 Agentic AI headlines and skill-obsolescence dread? Separate headline hype from grounded adaptation and map 3 irreplaceable human strengths locally.",
    "chip1": "5 AI-Anxiety Loops",
    "chip2": "3 Human-Edge Moves",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • CHECK YOUR 2027 AI & TECH-PACE ANXIETY SIGNALS (1 = GROUNDED, 5 = SPIRALING)",
    "step1Title": "How is rapid AI change affecting your career calm right now?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: One high-trust human skill (judgment, empathy, taste, domain context) I will sharpen in Q1 2027 (100% local):",
    "ctaBtn": "Build My 2027 Human-Edge Calm Plan",
    "resultBadge": "STEP 2 • YOUR 2027 AI-ERA COMPOSURE & AGENCY BLUEPRINT",
    "noteTitle": "My Q1 2027 Human Edge",
    "meterLabel": "Career Agency & Calm Index",
    "scriptTitle": "Grounded Reframe Against AI Doom-Headlines",
    "stepsTitle": "3 Practical Moves to Stay Calm & High-Leverage in 2027",
    "stickyTitle": "Discover your natural human work-style leverage for 2027",
    "stickySub": "Take the free Work Style Assessment",
    "stickyBtn": "Work Style →",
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
    "title": "2027 AI 시대 커리어 불안 점검 & 인간 강점 맵 | DopaBrain",
    "metaDesc": "에이전트 AI 뉴스로 커진 도태 불안을 현실적으로 정리하고 2027년 인간 고유 강점 3가지를 설계합니다.",
    "kicker": "2027 커리어 회복력 · AI 시대 직업 불안 점검 & 인간 강점 맵",
    "heroTitle": "2027 AI 시대 커리어 불안 점검 & 인간 강점 맵",
    "heroLead": "에이전트 AI 뉴스로 커진 도태 불안을 현실적으로 정리하고 2027년 인간 고유 강점 3가지를 설계합니다.",
    "chip1": "5가지 AI 불안 루프",
    "chip2": "3가지 인간 강점 전략",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 2027 AI 변화·도태 불안 신호 점검 (1 = 차분함, 5 = 매우 불안)",
    "step1Title": "빠르게 쏟아지는 AI 뉴스와 변화가 지금 커리어 불안을 얼마나 자극하나요?",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
    "inputLabel": "선택: 2027년 1분기에 키울 나만의 인간 강점(판단력·신뢰·현장 맥락 등) 1가지 (100% 로컬):",
    "ctaBtn": "내 2027 AI 시대 커리어 안정 플랜 보기",
    "resultBadge": "2단계 • 2027 AI 시대 커리어 안정 및 인간 주도권 청사진",
    "noteTitle": "2027 1분기 핵심 인간 강점",
    "meterLabel": "커리어 주도권·안정 지수",
    "scriptTitle": "AI 위협 헤드라인에 흔들리지 않는 현실 리프레임 1문장",
    "stepsTitle": "2027년 AI 시대에 흔들리지 않고 가치를 높이는 3단계 실행법",
    "stickyTitle": "2027년 AI 시대에 빛나는 나의 고유한 업무 스타일을 확인해 볼까요?",
    "stickySub": "무료 업무 스타일 테스트 바로가기",
    "stickyBtn": "업무 스타일 →",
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
    "back": "← 200 个心理健康实验室",
    "skip": "跳至工具正文",
    "langLabel": "语言：",
    "chip3": "100% 本地隐私",
    "step1Badge": "第 1 步 • 本地自测（1 = 平静稳定，5 = 冲动/高压）",
    "step1Sub": "您的所有选择与笔记均 100% 保存在本地浏览器中，绝不上传任何服务器。",
    "inputLabel": "可选：写下 1 句你此刻想守住的冷静原则（100% 本地保存，不上传）：",
    "ctaBtn": "生成我的本地冷静方案",
    "resultBadge": "第 2 步 • 您的专属行为心理学重置方案",
    "noteTitle": "我的个人冷静锚点",
    "meterLabel": "当下情绪稳定指数",
    "scriptTitle": "可直接复制的冷静原则 / 边界话术",
    "stepsTitle": "立即生效的 3 步行为重置行动",
    "resetBtn": "重置",
    "storyBtn": "保存 1080×1920 总结卡片 (PNG)",
    "copyBtn": "复制话术",
    "shareBtn": "分享工具",
    "faqTitle": "常见问题解答",
    "refTitle": "心理学理论框架与参考文献",
    "discTitle": "编辑与自我反思声明：",
    "discText": "本互动工具属于教育科普类行为心理学自我反思工作区，不构成金融投资建议、临床诊断或医疗治疗。",
    "privacy": "隐私政策",
    "terms": "使用条款",
    "copied": "已复制冷静话术！",
    "shared": "已复制工具链接！",
    "savedCard": "已保存 1080×1920 PNG 总结卡片！",
    "stickyTitle": "想做一次 2 分钟免费深度心理自测？",
    "stickySub": "免登录 · 100% 浏览器本地隐私",
    "stickyBtn": "免费体验 →",
    "title": "2027 AI时代职业焦虑与人类优势自查 | DopaBrain",
    "heroTitle": "2027 AI时代职业焦虑与人类优势自查",
    "heroLead": "过滤AI取代恐慌新闻，本地梳理3项不可替代的人类判断力与稳健适应计划。",
    "metaDesc": "过滤AI取代恐慌新闻，本地梳理3项不可替代的人类判断力与稳健适应计划。"
  },
  "ja": {
    "back": "← 全200ウェルネスラボ",
    "skip": "ツール本文へスキップ",
    "langLabel": "言語：",
    "chip3": "100% ローカル非公開",
    "step1Badge": "STEP 1 • 現在の状態をチェック（1 = 落ち着いている、5 = 強い衝動）",
    "step1Sub": "入力した回答やメモはブラウザ内のみで処理され、外部サーバーには一切送信されません。",
    "inputLabel": "任意：今守りたい自分の冷静ルールを1行メモ（100%ローカル保存）：",
    "ctaBtn": "自分専用のリセットプランを作成",
    "resultBadge": "STEP 2 • 行動心理学リセットプロトコル",
    "noteTitle": "自分の冷静メモ",
    "meterLabel": "現在の落ち着き・安定指数",
    "scriptTitle": "すぐ使える冷静フレーズ・境界スクリプト",
    "stepsTitle": "今すぐ実行できる3ステップ行動リセット",
    "resetBtn": "リセット",
    "storyBtn": "1080×1920 要約カードを保存 (PNG)",
    "copyBtn": "フレーズをコピー",
    "shareBtn": "ツールを共有",
    "faqTitle": "よくある質問",
    "refTitle": "心理学フレームワーク・参考文献",
    "discTitle": "編集および自己振り返り注記：",
    "discText": "本ツールは教育目的の行動心理学セルフチェックであり、投資助言・臨床診断・医療行為ではありません。",
    "privacy": "プライバシーポリシー",
    "terms": "利用規約",
    "copied": "フレーズをコピーしました！",
    "shared": "ツールリンクをコピーしました！",
    "savedCard": "1080×1920 PNGカードを保存しました！",
    "stickyTitle": "2分で終わる無料セルフチェックも試しませんか？",
    "stickySub": "登録不要・100%ブラウザローカル",
    "stickyBtn": "無料で開く →",
    "title": "2027 AI時代のキャリア不安＆人間強み監査 | DopaBrain",
    "heroTitle": "2027 AI時代のキャリア不安＆人間強み監査",
    "heroLead": "AIニュースの焦りを整理し、2027年に活きる3つの人間ならではの強みと実践計画を作ります。",
    "metaDesc": "AIニュースの焦りを整理し、2027年に活きる3つの人間ならではの強みと実践計画を作ります。"
  },
  "es": {
    "title": "Auditoría de Calma Laboral y Ventaja Humana ante la IA 2027 | DopaBrain",
    "metaDesc": "¿Abrumado por los titulares sobre IA agéntica en 2027 y el miedo a quedar obsoleto? Separa el ruido alarmista de la adaptación práctica en tu navegador.",
    "kicker": "RESILIENCIA PROFESIONAL 2027 • AUDITORÍA DE VENTAJA HUMANA",
    "heroTitle": "Auditoría de Ansiedad Laboral ante la IA y Ventaja Humana",
    "heroLead": "¿Abrumado por los titulares sobre IA agéntica en 2027 y el miedo a quedar obsoleto? Separa el ruido alarmista de la adaptación práctica y mapea 3 fortalezas humanas clave.",
    "chip1": "5 Bucles de ansiedad IA",
    "chip2": "3 Movimientos humanos",
    "chip3": "100% Privado (local)",
    "step1Badge": "PASO 1 • EVALÚA TU RUIDO MENTAL ANTE EL RITMO DE LA IA (1 = SERENO, 5 = SATURADO)",
    "step1Title": "¿Cómo está afectando el cambio rápido de la IA a tu calma profesional?",
    "step1Sub": "Tus respuestas permanecen 100% privadas en tu navegador — nunca salen datos fuera.",
    "inputLabel": "Opcional: Una habilidad humana de alto criterio (juicio, empatía, criterio de negocio) para pulir este trimestre:",
    "ctaBtn": "Crear mi plan de calma y ventaja humana 2027",
    "resultBadge": "PASO 2 • TU HOJA DE RUTA DE SERENIDAD Y AGENCIA LABORAL",
    "noteTitle": "Mi ventaja humana prioritaria en 2027",
    "meterLabel": "Índice de agencia y calma profesional",
    "scriptTitle": "Reencuadre realista frente a titulares alarmistas",
    "stepsTitle": "3 pasos prácticos para mantener calma y alto valor en 2027",
    "stickyTitle": "Descubre cómo potenciar tu estilo natural de trabajo en 2027",
    "stickySub": "Haz el test gratuito de Estilo de Trabajo",
    "stickyBtn": "Estilo laboral →",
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
    "title": "Auditoria de Calma Profissional e Diferencial Humano na Era da IA 2027 | DopaBrain",
    "metaDesc": "Sobrecarregado com manchetes sobre IA agêntica e medo de obsolescência? Separe exagero midiático de adaptação prática e mapeie 3 forças humanas.",
    "kicker": "RESILIÊNCIA PROFISSIONAL 2027 • DIFERENCIAL HUMANO NA ERA IA",
    "heroTitle": "Auditoria de Ansiedade na Carreira com IA e Diferencial Humano",
    "heroLead": "Sobrecarregado com manchetes sobre IA agêntica e medo de obsolescência? Separe exagero midiático de adaptação prática e mapeie 3 forças humanas insubstituíveis.",
    "chip1": "5 Ciclos de ansiedade IA",
    "chip2": "3 Ações humanas chave",
    "chip3": "100% Privado (local)",
    "step1Badge": "PASSO 1 • AVALIE SEUS SINAIS DE PRESSÃO COM A IA (1 = CALMO, 5 = EM ESPIRAL)",
    "step1Title": "Como a velocidade da IA está afetando sua tranquilidade na carreira hoje?",
    "step1Sub": "Suas respostas ficam 100% privadas no seu navegador — nada é enviado.",
    "inputLabel": "Opcional: Uma habilidade humana de alta confiança (julgamento, empatia, contexto) para afiar agora:",
    "ctaBtn": "Gerar meu plano de calma e foco humano 2027",
    "resultBadge": "PASSO 2 • SEU MAPA DE SERENIDADE E AGÊNCIA NA ERA DA IA",
    "noteTitle": "Meu diferencial humano para 2027",
    "meterLabel": "Índice de calma e autonomia profissional",
    "scriptTitle": "Reenquadramento lúcido contra manchetes catastróficas",
    "stepsTitle": "3 passos práticos para manter calma e relevância em 2027",
    "stickyTitle": "Descubra como alavancar seu estilo natural de trabalho em 2027",
    "stickySub": "Faça a avaliação gratuita de Estilo de Trabalho",
    "stickyBtn": "Estilo de Trabalho →",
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
    "back": "← Alle 200 Wellness-Labs",
    "skip": "Zum Tool springen",
    "langLabel": "Sprache:",
    "chip3": "100 % Lokal & Privat",
    "step1Badge": "SCHRITT 1 • AKTUELLE IMPULS-SIGNALE PRÜFEN (1 = RUHIG, 5 = STARK)",
    "step1Sub": "Alle Antworten bleiben zu 100 % lokal in deinem Browser – es werden keine persönlichen Daten gesendet.",
    "inputLabel": "Optional: Meine persönliche Regel für heute (100 % lokal im Browser):",
    "ctaBtn": "Meinen persönlichen Reset-Plan erstellen",
    "resultBadge": "SCHRITT 2 • DEIN VERHALTENSPSYCHOLOGISCHER RESET",
    "noteTitle": "Mein persönlicher Anker",
    "meterLabel": "Aktueller Ruhe- & Klarheits-Index",
    "scriptTitle": "Sofort nutzbares Ruhe- & Grenzen-Skript",
    "stepsTitle": "3 evidenzbasierte Schritte für sofortige Entlastung",
    "resetBtn": "Zurücksetzen",
    "storyBtn": "1080×1920 Karte speichern (PNG)",
    "copyBtn": "Skript kopieren",
    "shareBtn": "Tool teilen",
    "faqTitle": "Häufige Fragen (FAQ)",
    "refTitle": "Psychologische Grundlagen & Quellen",
    "discTitle": "Hinweis zur Selbstreflexion:",
    "discText": "Dieses interaktive Tool dient der bildungsorientierten Selbstreflexion und ersetzt weder Finanzberatung noch medizinische Diagnose.",
    "privacy": "Datenschutz",
    "terms": "Nutzungsbedingungen",
    "copied": "Skript kopiert!",
    "shared": "Tool-Link kopiert!",
    "savedCard": "1080×1920 PNG-Karte gespeichert!",
    "stickyTitle": "Möchtest du deinen kostenlosen 2-Minuten-Check starten?",
    "stickySub": "Ohne Anmeldung · 100 % lokal",
    "stickyBtn": "Gratis öffnen →",
    "title": "2027 KI-Karriereangst & Stärken-Audit | DopaBrain",
    "heroTitle": "2027 KI-Karriereangst & Stärken-Audit",
    "heroLead": "Trenne KI-Hype von ruhiger Anpassung und plane 3 menschliche Kernstärken für 2027 lokal.",
    "metaDesc": "Trenne KI-Hype von ruhiger Anpassung und plane 3 menschliche Kernstärken für 2027 lokal."
  },
  "fr": {
    "back": "← Les 200 Labos Bien-Être",
    "skip": "Aller à l’outil",
    "langLabel": "Langue :",
    "chip3": "100 % Local & Privé",
    "step1Badge": "ÉTAPE 1 • ÉVALUEZ VOS SIGNAUX ACTUELS (1 = CALME, 5 = INTENSE)",
    "step1Sub": "Toutes vos réponses restent 100 % privées dans votre navigateur local — aucune donnée n’est envoyée.",
    "inputLabel": "Optionnel : Ma règle calme personnelle à garder en tête (100 % local) :",
    "ctaBtn": "Générer mon protocole de reset",
    "resultBadge": "ÉTAPE 2 • VOTRE PROTOCOLE COMPORTEMENTAL CALME",
    "noteTitle": "Mon ancre personnelle",
    "meterLabel": "Indice de calme et clarté",
    "scriptTitle": "Phrase calme prête à copier",
    "stepsTitle": "3 actions concrètes pour retrouver le contrôle",
    "resetBtn": "Réinitialiser",
    "storyBtn": "Enregistrer la carte 1080×1920 (PNG)",
    "copyBtn": "Copier le script",
    "shareBtn": "Partager l’outil",
    "faqTitle": "Questions fréquentes",
    "refTitle": "Cadres psychologiques et références",
    "discTitle": "Note éditoriale d’auto-réflexion :",
    "discText": "Cet espace interactif est un outil éducatif de psychologie comportementale, ni conseil financier ni diagnostic médical.",
    "privacy": "Confidentialité",
    "terms": "Conditions",
    "copied": "Script copié !",
    "shared": "Lien de l’outil copié !",
    "savedCard": "Carte PNG 1080×1920 enregistrée !",
    "stickyTitle": "Envie de faire votre bilan gratuit en 2 minutes ?",
    "stickySub": "Sans inscription · 100 % local",
    "stickyBtn": "Ouvrir →",
    "title": "Audit Anxiété Carrière IA 2027 & Atouts Humains | DopaBrain",
    "heroTitle": "Audit Anxiété Carrière IA 2027 & Atouts Humains",
    "heroLead": "Filtrez les titres anxiogènes sur l’IA et cartographiez 3 forces humaines clés pour 2027.",
    "metaDesc": "Filtrez les titres anxiogènes sur l’IA et cartographiez 3 forces humaines clés pour 2027."
  },
  "ru": {
    "back": "← Все 200 практик",
    "skip": "Перейти к инструменту",
    "langLabel": "Язык:",
    "chip3": "100% локально",
    "step1Badge": "ШАГ 1 • ОЦЕНИТЕ ТЕКУЩИЕ СИГНАЛЫ (1 = СПОКОЙНО, 5 = СИЛЬНО)",
    "step1Sub": "Все ответы остаются на 100% в вашем локальном браузере и никуда не отправляются.",
    "inputLabel": "Необязательно: моё личное правило спокойствия на сегодня (100% локально):",
    "ctaBtn": "Собрать мой план перезагрузки",
    "resultBadge": "ШАГ 2 • ВАШ ПОВЕДЕНЧЕСКИЙ ПРОТОКОЛ",
    "noteTitle": "Мой личный ориентир",
    "meterLabel": "Индекс спокойствия и ясности",
    "scriptTitle": "Готовая фраза для копирования",
    "stepsTitle": "3 практических шага для восстановления баланса",
    "resetBtn": "Сбросить",
    "storyBtn": "Сохранить карточку 1080×1920 (PNG)",
    "copyBtn": "Копировать фразу",
    "shareBtn": "Поделиться",
    "faqTitle": "Частые вопросы",
    "refTitle": "Научные источники и модели",
    "discTitle": "Примечание:",
    "discText": "Интерактивный инструмент для образовательной саморефлексии — не финансовый совет и не медицинский диагноз.",
    "privacy": "Конфиденциальность",
    "terms": "Условия",
    "copied": "Фраза скопирована!",
    "shared": "Ссылка скопирована!",
    "savedCard": "PNG-карточка 1080×1920 сохранена!",
    "stickyTitle": "Хотите пройти бесплатную 2-минутную проверку?",
    "stickySub": "Без регистрации · 100% локально",
    "stickyBtn": "Открыть →",
    "title": "Аудит карьерной тревоги из-за ИИ в 2027 | DopaBrain",
    "heroTitle": "Аудит карьерной тревоги из-за ИИ в 2027",
    "heroLead": "Отделите панику заголовков от реальной адаптации и наметьте 3 сильные стороны человека.",
    "metaDesc": "Отделите панику заголовков от реальной адаптации и наметьте 3 сильные стороны человека."
  },
  "hi": {
    "back": "← सभी 200 वेलनेस लैब",
    "skip": "टूल पर जाएँ",
    "langLabel": "भाषा:",
    "chip3": "100% लोकल प्राइवेट",
    "step1Badge": "चरण 1 • अपने वर्तमान संकेत जाँचें (1 = शांत, 5 = तीव्र)",
    "step1Sub": "आपके सभी उत्तर 100% आपके लोकल ब्राउज़र में रहते हैं—कोई भी निजी डेटा बाहर नहीं भेजा जाता।",
    "inputLabel": "वैकल्पिक: आज के लिए मेरा एक शांत नियम (100% लोकल):",
    "ctaBtn": "मेरा शांत रीसेट प्लान बनाएं",
    "resultBadge": "चरण 2 • आपका व्यवहार मनोविज्ञान प्रोटोकॉल",
    "noteTitle": "मेरा व्यक्तिगत नियम",
    "meterLabel": "स्थिरता और स्पष्टता सूचकांक",
    "scriptTitle": "तुरंत कॉपी करने योग्य शांत स्क्रिप्ट",
    "stepsTitle": "संतुलन वापस पाने के 3 व्यावहारिक कदम",
    "resetBtn": "रीसेट",
    "storyBtn": "1080×1920 कार्ड सहेजें (PNG)",
    "copyBtn": "स्क्रिप्ट कॉपी करें",
    "shareBtn": "टूल शेयर करें",
    "faqTitle": "अक्सर पूछे जाने वाले प्रश्न",
    "refTitle": "मनोवैज्ञानिक संदर्भ",
    "discTitle": "संपादकीय सूचना:",
    "discText": "यह केवल शैक्षिक आत्म-चिंतन उपकरण है—वित्तीय सलाह या चिकित्सकीय निदान नहीं।",
    "privacy": "गोपनीयता",
    "terms": "शर्तें",
    "copied": "स्क्रिप्ट कॉपी हो गई!",
    "shared": "टूल लिंक कॉपी हो गया!",
    "savedCard": "1080×1920 PNG कार्ड सहेजा गया!",
    "stickyTitle": "मुफ़्त 2-मिनट चेक आज़माना चाहते हैं?",
    "stickySub": "बिना लॉगिन · 100% लोकल",
    "stickyBtn": "मुफ़्त खोलें →",
    "title": "2027 AI करियर चिंता और ह्यूमन एज ऑडिट | DopaBrain",
    "heroTitle": "2027 AI करियर चिंता और ह्यूमन एज ऑडिट",
    "heroLead": "AI खबरों के डर को शांत करें और 2027 के लिए 3 मुख्य मानवीय कौशल लोकल मैप करें।",
    "metaDesc": "AI खबरों के डर को शांत करें और 2027 के लिए 3 मुख्य मानवीय कौशल लोकल मैप करें।"
  },
  "id": {
    "back": "← Semua 200 Wellness Lab",
    "skip": "Lompat ke alat",
    "langLabel": "Bahasa:",
    "chip3": "100% Privat Lokal",
    "step1Badge": "LANGKAH 1 • CEK SINYAL SAAT INI (1 = TENANG, 5 = KUAT)",
    "step1Sub": "Semua jawaban tetap 100% privat di browser lokal Anda—tidak ada data pribadi yang dikirim.",
    "inputLabel": "Opsional: Satu aturan tenang pribadi hari ini (100% lokal):",
    "ctaBtn": "Buat Rencana Tenang Saya",
    "resultBadge": "LANGKAH 2 • PROTOKOL PSIKOLOGI PERILAKU ANDA",
    "noteTitle": "Jangkar Pribadi Saya",
    "meterLabel": "Indeks Ketenangan & Kejernihan",
    "scriptTitle": "Kalimat Batasan Siap Salin",
    "stepsTitle": "3 Langkah Praktis Memulihkan Ketenangan",
    "resetBtn": "Atur Ulang",
    "storyBtn": "Simpan Kartu 1080×1920 (PNG)",
    "copyBtn": "Salin Teks",
    "shareBtn": "Bagikan Alat",
    "faqTitle": "Pertanyaan Umum",
    "refTitle": "Kerangka Psikologi & Referensi",
    "discTitle": "Catatan Editorial:",
    "discText": "Alat refleksi diri psikologi perilaku edukatif—bukan saran finansial atau diagnosis medis.",
    "privacy": "Privasi",
    "terms": "Ketentuan",
    "copied": "Teks disalin!",
    "shared": "Tautan alat disalin!",
    "savedCard": "Kartu PNG 1080×1920 tersimpan!",
    "stickyTitle": "Ingin cek profil lengkap gratis 2 menit?",
    "stickySub": "Tanpa login · 100% lokal",
    "stickyBtn": "Buka Gratis →",
    "title": "Audit Kecemasan Karier Era AI 2027 | DopaBrain",
    "heroTitle": "Audit Kecemasan Karier Era AI 2027",
    "heroLead": "Pisahkan kepanikan berita AI dari adaptasi tenang & petakan 3 keunggulan manusia untuk 2027.",
    "metaDesc": "Pisahkan kepanikan berita AI dari adaptasi tenang & petakan 3 keunggulan manusia untuk 2027."
  },
  "tr": {
    "back": "← Tüm 200 Wellness Lab",
    "skip": "Araca geç",
    "langLabel": "Dil:",
    "chip3": "%100 Yerel Gizli",
    "step1Badge": "ADIM 1 • GÜNCEL SİNYALLERİ KONTROL ET (1 = SAKİN, 5 = YOĞUN)",
    "step1Sub": "Tüm yanıtlarınız %100 yerel tarayıcınızda kalır; hiçbir kişisel veri sunucuya gönderilmez.",
    "inputLabel": "İsteğe bağlı: Bugün koruyacağım sakinlik kuralı (%100 yerel):",
    "ctaBtn": "Sakinleşme Planımı Oluştur",
    "resultBadge": "ADIM 2 • DAVRANIŞSAL SAKİNLEŞME PROTOKOLÜNÜZ",
    "noteTitle": "Kişisel Çapam",
    "meterLabel": "Sakinlik ve Netlik İndeksi",
    "scriptTitle": "Kopyalanabilir Sakinlik Mesajı",
    "stepsTitle": "Dengeyi Geri Kazanmak İçin 3 Adım",
    "resetBtn": "Sıfırla",
    "storyBtn": "1080×1920 Özet Kartı Kaydet (PNG)",
    "copyBtn": "Metni Kopyala",
    "shareBtn": "Aracı Paylaş",
    "faqTitle": "Sık Sorulan Sorular",
    "refTitle": "Psikolojik Çerçeveler ve Kaynaklar",
    "discTitle": "Editoryal Uyarı:",
    "discText": "Bu araç eğitici bir davranış psikolojisi öz-yansıtma aracıdır; yatırım tavsiyesi veya tıbbi tanı değildir.",
    "privacy": "Gizlilik",
    "terms": "Koşullar",
    "copied": "Metin kopyalandı!",
    "shared": "Araç bağlantısı kopyalandı!",
    "savedCard": "1080×1920 PNG kart kaydedildi!",
    "stickyTitle": "Ücretsiz 2 dakikalık kontrolü denemek ister misiniz?",
    "stickySub": "Üyelik yok · %100 yerel",
    "stickyBtn": "Ücretsiz Aç →",
    "title": "2027 Yapay Zeka Kariyer Kaygısı ve İnsan Gücü Denetimi | DopaBrain",
    "heroTitle": "2027 Yapay Zeka Kariyer Kaygısı ve İnsan Gücü Denetimi",
    "heroLead": "Yapay zeka başlık stresini filtreleyin ve 2027 için 3 insani güçlü yönünüzü belirleyin.",
    "metaDesc": "Yapay zeka başlık stresini filtreleyin ve 2027 için 3 insani güçlü yönünüzü belirleyin."
  }
};

  var AXES = [
  {
    "id": "fomo_tool_fatigue",
    "en": "Tool-Release FOMO — Feeling instantly behind every week a new AI agent drops",
    "ko": "신규 툴 FOMO — 매주 새 AI 에이전트가 나올 때마다 나만 뒤처진다는 압박감",
    "zh": "AI 工具更新 FOMO — 每天都有新模型新代理，感觉学不完就落伍",
    "ja": "AIツール追い疲れ — 毎日の新モデル・新ツールに追いつけない焦り",
    "de": "AI-Tool-FOMO — Jeden Tag neue Modelle, Gefühl ständig hinterherzuhinken",
    "fr": "FOMO des outils IA — Nouveaux modèles chaque jour, peur d’être dépassé",
    "es": "FOMO por lanzamientos — Sentirte atrasado cada semana que aparece un nuevo agente de IA",
    "pt": "FOMO de ferramentas — Sentir-se para trás toda semana quando surge uma nova IA"
  },
  {
    "id": "replacement_dread",
    "en": "Catastrophic Replacement Spiral — Assuming automation erases your entire role overnight",
    "ko": "대체 파국화 사고 — 자동화가 하루아침에 내 직무 전체를 없앨 것 같은 두려움",
    "zh": "被替代恐慌 — 隐约担心自己的核心岗位在 2027 会被自动化取代",
    "ja": "代替への不安 — 自分の仕事が2027年に自動化されるのではと不安になる",
    "de": "Ersetzungsangst — Sorge, dass der eigene Beruf durch Agenten automatisiert wird",
    "fr": "Peur d’être remplacé — Crainte que votre métier soit automatisé en 2027",
    "es": "Espiral de reemplazo total — Asumir que la automatización borra tu rol entero de golpe",
    "pt": "Espiral de substituição — Presumir que a automação elimina todo o seu cargo da noite para o dia"
  },
  {
    "id": "headline_doomscroll",
    "en": "AI Doom-Feed Consumption — Reading alarmist social threads late at night instead of resting",
    "ko": "AI 불안 피드 소비 — 밤늦게 자극적인 대체 전망 글을 보며 불안을 키움",
    "zh": "末日标题焦虑 — 频繁刷裁员与“AI 淘汰人类”爆款贴越看越慌",
    "ja": "不安ニュース巡回 — 「AIが仕事を奪う」系の煽り記事を読み続けて疲れる",
    "de": "KI-Doomscrolling — Endlos Schlagzeilen über Jobverlust und Umbruch lesen",
    "fr": "Doomscrolling IA — Lire sans fin des titres alarmistes sur l’emploi",
    "es": "Consumo nocturno de alarma — Leer hilos apocalípticos tarde por la noche en vez de descansar",
    "pt": "Feed catastrófico noturno — Ler threads alarmistas à noite em vez de descansar"
  },
  {
    "id": "identity_erosion",
    "en": "Craft Identity Doubt — Wondering if your hard-won skills still matter",
    "ko": "전문성 정체성 흔들림 — 그동안 쌓아 온 실력과 경험이 무의미해질까 걱정됨",
    "zh": "价值感迷茫 — 不确定除执行速度和写代码/文案外自己不可替代在哪",
    "ja": "自分の強み迷子 — 作業スピード以外に自分の人間的価値がどこにあるか迷う",
    "de": "Identitäts-Zweifel — Unsicher, was jenseits reiner Ausführungsgeschwindigkeit zählt",
    "fr": "Doute de valeur — Incertain de votre avantage humain au-delà de l’exécution rapide",
    "es": "Duda de identidad artesanal — Cuestionar si tus años de criterio siguen teniendo valor",
    "pt": "Dúvida de valor profissional — Questionar se anos de experiência ainda importam"
  },
  {
    "id": "passive_freeze",
    "en": "Learning Paralysis — Feeling too overwhelmed by 100 tools to calmly test just 1 workflow",
    "ko": "학습 마비 — 툴이 너무 많아 오히려 단 1개도 차분히 써 보지 못하고 얼어붙음",
    "zh": "焦虑性僵住 — 越担心越不敢动手实践，陷入观望与内耗",
    "ja": "不安フリーズ — 焦るほど手が止まり、試す前に疲れてしまう",
    "de": "Lähmung durch Sorge — Vor lauter Angst gar nicht erst spielerisch ausprobieren",
    "fr": "Paralysie anxieuse — Trop inquiet pour expérimenter concrètement",
    "es": "Parálisis ante 100 herramientas — Sentir tanta saturación que no pruebas con calma ni 1 flujo",
    "pt": "Paralisia de aprendizado — Tanta sobrecarga com 100 apps que você não testa 1 fluxo com calma"
  }
];

  var TIERS = {
  "low": {
    "enT": "High AI-Headline Overload — Mute Hype Feeds & Anchor One Weekly Workflow Experiment",
    "koT": "AI 뉴스 과부하 상태 — 자극적 피드를 차단하고 주 1회 30분 실습으로 주도권을 되찾으세요",
    "enD": "Passive headline reading spikes cortisol while teaching zero real skills. Cutting hype feeds and running one tiny real-world workflow experiment per week turns dread into agency.",
    "koD": "불안한 뉴스를 수동적으로 읽으면 스트레스만 커질 뿐 역량은 늘지 않습니다. 피드를 줄이고 매주 30분 실제 업무 1개에 적용해 보면 불안이 주도권으로 바뀝니다.",
    "enS": "\"I do not need to chase every weekly AI demo. My value combines domain judgment, human accountability, and calm orchestration of 2 reliable tools.\"",
    "koS": "\"매주 쏟아지는 모든 AI 데모를 쫓을 필요는 없다. 내 가치는 현장 맥락의 판단력, 책임감, 그리고 검증된 도구 2개를 차분히 다루는 주도권에 있다.\"",
    "enL": [
      "Mute alarmist AI hype accounts for 14 days; read 1 calm weekly digest instead.",
      "Pick ONE repetitive weekly task and test 1 stable AI workflow for 30 minutes.",
      "Write down 3 parts of your job requiring human trust, ethics, or context judgment."
    ],
    "koL": [
      "14일간 자극적인 AI 위협 계정을 뮤트하고 차분한 주간 요약 1곳만 보세요.",
      "반복 업무 1가지를 골라 매주 30분씩 안정적인 AI 워크플로 1개만 실험하세요.",
      "내 일에서 인간 신뢰·윤리·맥락 판단이 필수인 영역 3가지를 적어 두세요."
    ],
    "zhT": "高 AI 职场焦虑 — 立刻戒掉末日标题，聚焦 1 个小实验 + 3 项人类护城河",
    "zhD": "MIT 经济学家 David Autor 的研究表明：技术自动化的是“孤立任务”，而非完整责任、跨人信任与复杂情境判断。与其追 20 个新工具，不如用 1 个工具省下每周 2 小时，同时深耕不可替代的人类判断力。",
    "zhS": "“我不追逐每天刷屏的 AI 炒作；我每周用 1 个小实践省时间，同时深耕判断力、信任与共情。”",
    "zhL": [
      "把制造焦虑的 AI 末日营销号全部取关，每周只看 1 份精选周报。",
      "写下 3 项你工作中 AI 无法承担的“人类优势”（责任担当、复杂沟通、品位判断）。",
      "本周挑 1 件枯燥重复的小事，轻松用 1 个成熟 AI 工具试着提效 20 分钟。"
    ],
    "jaT": "強いAIキャリア不安 — 煽りニュースを断ち「1つの実験＋3つの人間強み」へ",
    "jaD": "MITのデビッド・オーター教授の研究通り、自動化されるのは個別作業であり、責任・信頼・文脈判断ではありません。週1回の小さな実践で不安は自信へ変わります。",
    "jaS": "「毎日のAI煽りには振り回されない。週1つの実務実験と、人間にしかできない信頼・判断を磨く。」",
    "jaL": [
      "不安を煽るAI系アカウントを外し、情報収集は週1回のまとめだけに絞ります。",
      "自分の仕事でAIが代替できない「人間強み（信頼・合意形成・審美眼）」を3つ書き出します。",
      "今週1つだけ面倒な定型作業をAIで20分時短する小さな実験をしてみましょう。"
    ],
    "deT": "Hohe KI-Karriereangst — Weg von Panik-Headlines, hin zu 1 Praxis-Test + 3 Menschen-Stärken",
    "deD": "MIT-Ökonom David Autor zeigt: Automatisiert werden Einzelaufgaben, nicht Verantwortung, Vertrauen und Kontext-Urteil. 1 praktischer Mini-Test pro Woche ersetzt Angst durch Souveränität.",
    "deS": "„Ich ignoriere täglichen KI-Hype, spare mit 1 echten Workflow Zeit und stärke Urteilskraft, Vertrauen und Empathie.“",
    "deL": [
      "Entfolge alarmistischen KI-Doom-Accounts; 1 ruhiges Wochen-Briefing reicht.",
      "Notiere 3 menschliche Stärken deines Jobs (Verantwortung, Vertrauen, Geschmack).",
      "Automatisiere diese Woche spielerisch 1 kleine nervige Routineaufgabe (20 Min)."
    ],
    "frT": "Forte anxiété IA — Coupez les titres alarmistes et misez sur 1 test + 3 forces humaines",
    "frD": "L’économiste David Autor (MIT) montre que l’IA automatise des tâches isolées, pas la responsabilité, la confiance ni le jugement complexe. 1 petit test concret par semaine rend le contrôle.",
    "frS": "« Je laisse de côté le bruit quotidien sur l’IA : je fais 1 test concret par semaine et je cultive jugement et confiance. »",
    "frL": [
      "Coupez les comptes alarmistes sur l’IA ; gardez 1 veille calme par semaine.",
      "Notez 3 atouts humains irremplaçables dans votre rôle (confiance, arbitrage, lien).",
      "Testez tranquillement 1 outil mature sur 1 tâche répétitive de 20 min cette semaine."
    ],
    "esT": "Saturación alta por titulares — Silencia el ruido y prueba 1 flujo semanal con calma",
    "esD": "Leer titulares alarmistas sin parar dispara el cortisol sin enseñar habilidades reales. Cortar feeds de hype y probar 1 flujo práctico por semana devuelve el control.",
    "esS": "\"No necesito perseguir cada demo semanal de IA. Mi valor une criterio de dominio, responsabilidad humana y uso sereno de 2 herramientas fiables.\"",
    "esL": [
      "Silencia cuentas alarmistas de IA durante 14 días y lee solo un resumen sereno a la semana.",
      "Elige UNA tarea repetitiva y prueba 1 flujo estable durante 30 minutos.",
      "Anota 3 partes de tu trabajo que exigen confianza, ética o criterio contextual humano."
    ],
    "ptT": "Sobrecarga de manchetes — Silencie feeds alarmistas e teste 1 fluxo semanal",
    "ptD": "Ler alarmismo sem parar sobe o cortisol sem ensinar habilidade prática. Cortar o hype e testar um fluxo útil por semana devolve senso de controle.",
    "ptS": "\"Não preciso correr atrás de toda demo semanal de IA. Meu valor soma julgamento de domínio, responsabilidade e 2 ferramentas confiáveis.\"",
    "ptL": [
      "Silencie contas sensacionalistas de IA por 14 dias e acompanhe apenas 1 resumo calmo semanal.",
      "Escolha UMA tarefa repetitiva e teste 1 fluxo estável de IA por 30 minutos.",
      "Liste 3 partes do seu trabalho que dependem de confiança humana, ética e contexto."
    ]
  },
  "mid": {
    "enT": "Balanced Curiosity — Convert Info Intake Into Calm Skill Leverage",
    "koT": "건강한 경계심 — 정보 소비를 차분한 실무 레버리지로 전환하세요",
    "enD": "You are alert to 2027 shifts; structuring a single 45-minute Friday sandbox keeps you ahead without stress.",
    "koD": "2027년 변화를 잘 감지하고 있습니다. 금요일 45분 샌드박스 시간만 고정해도 스트레스 없이 앞서갈 수 있습니다.",
    "enS": "\"Automation handles drafts; human judgment, relationships, and taste own the final outcome.\"",
    "koS": "\"초안은 도구가 돕고, 최종 판단·관계·안목은 인간이 책임진다.\"",
    "enL": [
      "Set a 1-in-1-out rule: learn only tools that solve a current bottleneck.",
      "Invest equally in human communication and domain depth.",
      "Document 1 time-saving win each month in your brag sheet."
    ],
    "koL": [
      "현재 내 병목을 해결하는 도구만 배우는 1-in-1-out 원칙을 쓰세요.",
      "기술 학습만큼 인간 소통·설득·도메인 깊이에도 균형 있게 투자하세요.",
      "매달 업무 효율을 높인 사례 1줄을 커리어 로그에 남기세요."
    ],
    "zhT": "轻度适应期紧绷 — 把信息摄入减半，把动手实验翻倍",
    "zhD": "你对趋势很敏锐，只需减少被动刷资讯、增加亲手试错就能从容驾驭 2027。",
    "zhS": "“安静上手试 30 分钟，胜过焦虑刷 3 小时评测贴。”",
    "zhL": [
      "只固定深入掌握 1～2 个与你工作直接相关的工具。",
      "在团队里分享 1 个实用的小提效经验建立影响力。",
      "持续投资人际沟通与领域深度知识。"
    ],
    "jaT": "適応期の軽い緊張 — 情報収集を半分にし、手を動かす時間を増やしましょう",
    "jaD": "変化への感度は高い状態です。読む量を減らし小さく試すだけで落ち着きが増します。",
    "jaS": "「3時間ニュースを読むより、30分実際に触る方がずっと安心できる。」",
    "jaL": [
      "自分の業務に直結する1〜2ツールだけに絞って習熟します。",
      "小さな時短の工夫を同僚へ1つ共有して信頼を広げましょう。",
      "対話力と専門領域の深い文脈理解を引き続き磨きます。"
    ],
    "deT": "Normale Anpassungs-Spannung — Weniger lesen, mehr entspannt ausprobieren",
    "deD": "Du bist wachsam; weniger News-Konsum und mehr eigene Mini-Tests geben dir Ruhe.",
    "deS": "„30 Minuten selbst testen beruhigt mehr als 3 Stunden Hype-Artikel lesen.“",
    "deL": [
      "Bleibe tief bei 1–2 Tools, die wirklich zu deiner Arbeit passen.",
      "Teile 1 nützlichen Mini-Workflow im Team.",
      "Investiere weiter in echte Beziehungen und Fach-Urteil."
    ],
    "frT": "Tension d’adaptation normale — Moins de veille, plus de pratique sereine",
    "frD": "Vous êtes attentif : lire moins de bruit et tester tranquillement redonne confiance.",
    "frS": "« 30 minutes de test concret apaisent mieux que 3 heures d’articles anxiogènes. »",
    "frL": [
      "Approfondissez seulement 1 à 2 outils vraiment utiles à votre métier.",
      "Partagez 1 petite astuce pratique avec vos collègues.",
      "Continuez à investir dans vos relations et votre expertise métier."
    ],
    "esT": "Curiosidad equilibrada — Convierte la información en práctica serena",
    "esD": "Estás atento a los cambios de 2027; dedicar un bloque fijo de 45 minutos los viernes basta para avanzar sin estrés.",
    "esS": "\"La automatización redacta borradores; el criterio humano, las relaciones y el gusto deciden el resultado final.\"",
    "esL": [
      "Aplica la regla 1-por-1: aprende solo herramientas que resuelvan un cuello de botella actual.",
      "Invierte por igual en comunicación humana y profundidad de tu oficio.",
      "Registra cada mes 1 mejora concreta de tiempo ahorrado."
    ],
    "ptT": "Curiosidade equilibrada — Transforme leitura em prática tranquila",
    "ptD": "Você acompanha as mudanças sem pânico; reservar 45 minutos às sextas para testes mantém você à frente com leveza.",
    "ptS": "\"Automação gera rascunhos; critério humano, relacionamentos e bom gosto assinam o resultado final.\"",
    "ptL": [
      "Adote a regra 1-entra-1-sai: aprenda só ferramentas que resolvam um gargalo real hoje.",
      "Invista igualmente em comunicação humana e profundidade na sua área.",
      "Registre mensalmente 1 ganho prático de eficiência no seu portfólio."
    ]
  },
  "high": {
    "enT": "Grounded AI-Era Agency — Calm Orchestrator Mindset",
    "koT": "단단한 AI 시대 주도권 — 도구를 지휘하는 안정적 마인드셋",
    "enD": "You pair calm technological adaptability with clear human judgment and boundaries.",
    "koD": "기술 적응력과 인간 고유의 판단력·경계선을 균형 있게 지키고 있습니다.",
    "enS": "\"Tools evolve fast; clear thinking and trusted relationships compound forever.\"",
    "koS": "\"도구는 빠르게 바뀌지만, 명료한 사고와 신뢰 관계는 복리로 쌓인다.\"",
    "enL": [
      "Share one practical workflow tip with a teammate this week.",
      "Protect screen-free deep thinking blocks.",
      "Review your core craft skills quarterly."
    ],
    "koL": [
      "이번 주 동료와 실용적인 업무 팁 1가지를 나눠 보세요.",
      "스크린 없는 깊은 사색 블록을 매주 보호하세요.",
      "분기마다 핵심 전문성 자산을 차분히 점검하세요."
    ],
    "zhT": "从容的 2027 AI 时代掌舵者 — 工具为你所用，优势清晰",
    "zhD": "你清楚自己的核心人类价值，把 AI 当成顺手杠杆而非情绪威胁。",
    "zhS": "“工具在进化，而我的判断力、品位与担当始终是核心。”",
    "zhL": [
      "保持每季度更新一次工具箱的克制节奏。",
      "多花时间在深度思考与真实客户/伙伴关系上。",
      "把这份笃定分享给身边焦虑的同行。"
    ],
    "jaT": "頼もしい2027年キャリア軸 — AIを道具として冷静に活かせています",
    "jaD": "自分の人間的強みが明確で、新技術を落ち着いて味方にできています。",
    "jaS": "「道具は進化しても、判断力と信頼を築く力は自分の核であり続ける。」",
    "jaL": [
      "四半期ごとにツールを見直す落ち着いたペースを続けましょう。",
      "深い思考とリアルな信頼関係に時間を投資してください。",
      "その落ち着いた視点を周囲にも分かち合いましょう。"
    ],
    "deT": "Souveräner 2027-Kurs — KI als Hebel, Menschlichkeit als Kern",
    "deD": "Du kennst deinen echten Wert und nutzt KI gelassen als Werkzeug statt Stressquelle.",
    "deS": "„Werkzeuge entwickeln sich weiter – Urteilskraft, Vertrauen und Haltung bleiben mein Kern.“",
    "deL": [
      "Halte deinen ruhigen Quartals-Check für neue Workflows bei.",
      "Investiere Zeit in tiefes Denken und echte Partnerschaften.",
      "Teile deine Gelassenheit mit unsicheren Kollegen."
    ],
    "frT": "Cap serein pour 2027 — L’IA comme levier, l’humain au centre",
    "frD": "Vous connaissez vos forces et utilisez l’IA avec recul et clarté.",
    "frS": "« Les outils évoluent ; mon jugement, ma créativité et la confiance restent au cœur. »",
    "frL": [
      "Gardez une révision trimestrielle calme de vos outils.",
      "Misez votre temps sur la réflexion profonde et les relations humaines.",
      "Partagez votre sérénité autour de vous."
    ],
    "esT": "Agencia serena ante la IA — Mentalidad de dirección humana",
    "esD": "Combinas adaptación tecnológica tranquila con criterio humano claro y límites sanos.",
    "esS": "\"Las herramientas cambian rápido; pensar con claridad y construir confianza rinden toda la vida.\"",
    "esL": [
      "Comparte un consejo práctico de flujo con alguien de tu equipo esta semana.",
      "Protege bloques de pensamiento profundo sin pantallas.",
      "Revisa tus habilidades centrales cada trimestre con calma."
    ],
    "ptT": "Agência serena na era da IA — Postura de orquestrador lúcido",
    "ptD": "Você une adaptação tecnológica calma, limites saudáveis e julgamento humano sólido.",
    "ptS": "\"Ferramentas mudam rápido; clareza de pensamento e confiança acumulam para sempre.\"",
    "ptL": [
      "Compartilhe 1 dica prática de fluxo com um colega nesta semana.",
      "Proteja blocos sem tela para raciocínio profundo.",
      "Revise suas competências essenciais a cada trimestre."
    ]
  }
};

  var STORAGE_KEY = "dopabrain_ai_career_2027_v1";
  var state = { lang: 'en', vals: {}, note: '' };
  AXES.forEach(function (a) { state.vals[a.id] = 3; });

  function detectLang() {
    var p = new URLSearchParams(window.location.search).get('lang');
    if (p && SUPPORTED.indexOf(p.toLowerCase()) !== -1) return p.toLowerCase();
    var nav = (navigator.language || 'en').slice(0, 2).toLowerCase();
    return SUPPORTED.indexOf(nav) !== -1 ? nav : 'en';
  }

  function locKey() { return ['ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr'].indexOf(state.lang) !== -1 ? state.lang : 'en'; }
  function t(key) {
    return (UI[state.lang] && UI[state.lang][key]) || UI.en[key] || '';
  }

  function sendSafeEvent(band) {
    if (typeof window.gtag === 'function') {
      window.gtag('event', "ai_career_2027_complete", {
        tool_slug: "agentic-ai-2027-career-calm-audit",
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
      var lk = locKey(); lbl.textContent = ax[lk] || ax.en;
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
      var shareUrl = "https://dopabrain.com/portal/tools/agentic-ai-2027-career-calm-audit.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
      }
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute();
      var lk = locKey();
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "agentic-ai-2027-career-calm-audit",
        filename: "dopabrain-agentic-ai-2027-career-calm-audit-card.png",
        badge: "2027 CAREER RESILIENCE • AI-ERA ANXIETY & HUMAN EDGE AUDIT",
        headline: res.tier[lk + 'T'] || res.tier.enT,
        subtitle: t('meterLabel') + ': ' + res.pct + '%',
        metrics: [
          { label: 'Index', value: res.pct + '%' },
          { label: 'Mode', value: res.band.toUpperCase() }
        ],
        quote: res.tier[lk + 'S'] || res.tier.enS,
        accent: "#38bdf8",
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