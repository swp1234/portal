/* Quitter’s Day (Jan 10) Habit Slump Rescue Kit
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "Quitter’s Day (Jan 10) Habit Slump Rescue Kit | DopaBrain",
    "metaDesc": "Did your 2027 New Year routine already slip in week two? Diagnose the exact friction point without shame and restart with a 2-minute Non-Zero Day rescue plan.",
    "kicker": "2027 JANUARY RESCUE • QUITTER’S DAY HABIT SLUMP KIT",
    "heroTitle": "Quitter’s Day (Jan 10) Habit Slump Rescue Kit",
    "heroLead": "Did your 2027 New Year routine already slip in week two? Diagnose the exact friction point without shame and restart with a 2-minute Non-Zero Day rescue plan.",
    "chip1": "5 Slip Triggers",
    "chip2": "Zero-Shame Restart",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • IDENTIFY WHY YOUR JANUARY ROUTINE STALLED (1 = LOW, 5 = MAIN BLOCKER)",
    "step1Title": "What tripped up your routine this week?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: The 1 stalled habit I want to shrink and rescue today (100% local):",
    "ctaBtn": "Rescue My January Habit Now",
    "resultBadge": "STEP 2 • YOUR ZERO-SHAME HABIT RESCUE PROTOCOL",
    "noteTitle": "Habit Being Rescued Today",
    "meterLabel": "Restart Readiness Index",
    "scriptTitle": "Anti-Shame Self-Talk to Beat the \"What-the-Hell Effect\"",
    "stepsTitle": "3 Steps to Turn a Missed Week Into a 2027 Comeback",
    "stickyTitle": "Ready to rebuild a gentle, zero-guilt daily streak?",
    "stickySub": "Open the free local Habit Tracker",
    "stickyBtn": "Habit Tracker →",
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
    "title": "작심삼일·퀴터스 데이(1월 둘째 주) 습관 복구 키트 | DopaBrain",
    "metaDesc": "1월 둘째 주에 흔들린 2027 새해 습관을 자책 없이 진단하고 2분 비제로 데이로 즉시 복구합니다.",
    "kicker": "2027 1월 구출 · 작심삼일·퀴터스 데이(1월 둘째 주) 습관 복구 키트",
    "heroTitle": "작심삼일·퀴터스 데이(1월 둘째 주) 습관 복구 키트",
    "heroLead": "1월 둘째 주에 흔들린 2027 새해 습관을 자책 없이 진단하고 2분 비제로 데이로 즉시 복구합니다.",
    "chip1": "5가지 이탈 원인",
    "chip2": "자책 없는 재시작",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 1월 루틴이 멈춘 진짜 마찰 지점 찾기 (1 = 낮음, 5 = 주원인)",
    "step1Title": "이번 주 새해 루틴의 흐름을 끊은 가장 큰 요인은 무엇인가요?",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
    "inputLabel": "선택: 오늘 2분 버전으로 줄여서 되살릴 습관 1가지 (100% 로컬):",
    "ctaBtn": "내 1월 습관 구출 플랜 보기",
    "resultBadge": "2단계 • 자책 없는 1월 습관 복구 프로토콜",
    "noteTitle": "오늘 복구할 습관",
    "meterLabel": "재시작 탄력성 지수",
    "scriptTitle": "포기 충동(\"이미 망했어\")을 끊는 자기 대화 1문장",
    "stepsTitle": "끊긴 흐름을 2027년 반등으로 바꾸는 3단계 복구법",
    "stickyTitle": "자책 없이 오늘부터 2분 루틴을 다시 기록해 볼까요?",
    "stickySub": "무료 로컬 습관 트래커 열기",
    "stickyBtn": "습관 트래커 →",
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
    "title": "一月“放弃日”习惯低谷救援工具包 | DopaBrain",
    "heroTitle": "一月“放弃日”习惯低谷救援工具包",
    "heroLead": "2027新年计划第二周卡壳了？无自责定位摩擦点，用2分钟重启法找回节奏。",
    "metaDesc": "2027新年计划第二周卡壳了？无自责定位摩擦点，用2分钟重启法找回节奏。"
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
    "title": "1月「挫折の日」三日坊主レスキューキット | DopaBrain",
    "heroTitle": "1月「挫折の日」三日坊主レスキューキット",
    "heroLead": "1月第2週に止まった2027年の習慣を責めずに見直し、2分最小ステップで再起動します。",
    "metaDesc": "1月第2週に止まった2027年の習慣を責めずに見直し、2分最小ステップで再起動します。"
  },
  "es": {
    "title": "Rescate del Quitter's Day para Retomar Hábitos de Enero | DopaBrain",
    "metaDesc": "¿Se cayó tu propósito de Año Nuevo antes de la segunda semana? Audita 5 errores de escala en tu navegador y aplica recorte al 80% + reinicio de 2 minutos sin culpa.",
    "kicker": "RESCATE DE HÁBITOS • QUITTER'S DAY Y DÍA NO-CERO",
    "heroTitle": "Rescate de Hábitos tras el Quitter's Day",
    "heroLead": "Casi el 80% de metas ambiciosas tropieza hacia el 10 de enero porque nacieron en tamaño gigante. Evalúa 5 fallos de escala y reinicia hoy con versión mínima de 2 minutos.",
    "chip1": "Recorte al 80%",
    "chip2": "Día No-Cero 2 min",
    "chip3": "100% Privado (local)",
    "step1Badge": "PASO 1 • DETECTA POR QUÉ SE CAYÓ TU META (1 = POCO, 5 = EXACTAMENTE ESO)",
    "step1Title": "¿Qué rompió la continuidad de tu propósito de inicio de año?",
    "step1Sub": "Todas tus respuestas permanecen 100% privadas en tu dispositivo.",
    "inputLabel": "Opcional: Tu propósito actual para encogerlo hoy a 2 minutos reales (ej. correr 5km -> ponerme tenis — 100% local):",
    "ctaBtn": "Rescatar mi hábito en versión 2 minutos",
    "resultBadge": "PASO 2 • TU PROTOCOLO DE RESCATE Y DÍA NO-CERO",
    "noteTitle": "Hábito encogido listo para hoy",
    "meterLabel": "Supervivencia real del hábito",
    "scriptTitle": "Regla antiabandono (Nunca falles 2 días seguidos + 2 minutos)",
    "stepsTitle": "3 pasos que convierten propósitos rotos en constancia real",
    "stickyTitle": "¿Los hábitos saludables también se te complican al dejar alcohol o pantallas?",
    "stickySub": "Acompaña tus impulsos con surf del impulso en 2 minutos",
    "stickyBtn": "Surf del impulso →",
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
    "title": "Resgate de Hábitos e Metas após o Quitter's Day | DopaBrain",
    "metaDesc": "Sua meta de janeiro já caiu na segunda semana? Mapeie 5 erros de escala no navegador, reduza 80% da exigência e recomece hoje no modo Dia Não-Zero de 2 minutos.",
    "kicker": "RESGATE DE METAS • QUITTER'S DAY E DIA NÃO-ZERO",
    "heroTitle": "Resgate de Metas após o Quitter's Day",
    "heroLead": "Quase toda resolução cai na segunda semana de janeiro porque começou grande demais. Audite 5 travas localmente e recomece hoje com versão mínima de 2 minutos.",
    "chip1": "Corte de 80% hoje",
    "chip2": "Dia Não-Zero 2 min",
    "chip3": "100% Privado (local)",
    "step1Badge": "PASSO 1 • DESCUBRA ONDE A META QUEBROU (1 = POUCO, 5 = EXATAMENTE ISSO)",
    "step1Title": "O que interrompeu a sequência da sua meta deste começo de ano?",
    "step1Sub": "Seus textos ficam 100% locais no navegador — nada é enviado.",
    "inputLabel": "Opcional: A meta atual para encolher hoje para 2 minutos reais (ex.: ler 30 pág → ler 1 pág — 100% local):",
    "ctaBtn": "Resgatar meu hábito em 2 minutos",
    "resultBadge": "PASSO 2 • SEU PLANO DE RESGATE E DIA NÃO-ZERO",
    "noteTitle": "Meta enxuta pronta para cumprir hoje",
    "meterLabel": "Chance real de manter o hábito",
    "scriptTitle": "Regra de retomada (Nunca falhar 2 dias seguidos + 2 min)",
    "stepsTitle": "3 ajustes simples que salvam qualquer meta abandonada",
    "stickyTitle": "Metas como reduzir álcool ou doces também pesam à noite?",
    "stickySub": "Use o guia prático de surf do impulso em 2 minutos",
    "stickyBtn": "Surf do impulso →",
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
    "title": "Quitter’s Day (Januar) Gewohnheits-Rettungskit | DopaBrain",
    "heroTitle": "Quitter’s Day (Januar) Gewohnheits-Rettungskit",
    "heroLead": "Neujahrsvorsatz in Woche 2 gestockt? Finde die Reibung ohne Scham und starte mit 2 Minuten neu.",
    "metaDesc": "Neujahrsvorsatz in Woche 2 gestockt? Finde die Reibung ohne Scham und starte mit 2 Minuten neu."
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
    "title": "Kit Sauvetage du « Quitter’s Day » (Janvier 2027) | DopaBrain",
    "heroTitle": "Kit Sauvetage du « Quitter’s Day » (Janvier 2027)",
    "heroLead": "Habitude en panne en semaine 2 ? Repérez la friction sans culpabilité et relancez en 2 min.",
    "metaDesc": "Habitude en panne en semaine 2 ? Repérez la friction sans culpabilité et relancez en 2 min."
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
    "title": "Спасатель привычек «Дня отказов» (январь 2027) | DopaBrain",
    "heroTitle": "Спасатель привычек «Дня отказов» (январь 2027)",
    "heroLead": "Январская привычка сорвалась на 2-й неделе? Снимите стыд и вернитесь через шаг в 2 минуты.",
    "metaDesc": "Январская привычка сорвалась на 2-й неделе? Снимите стыд и вернитесь через шаг в 2 минуты."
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
    "title": "जनवरी क्विटर्स डे हैबिट रेस्क्यू किट (2027) | DopaBrain",
    "heroTitle": "जनवरी क्विटर्स डे हैबिट रेस्क्यू किट (2027)",
    "heroLead": "दूसरे हफ्ते में टूटी आदत को बिना अपराधबोध के 2-मिनट प्लान से फिर शुरू करें।",
    "metaDesc": "दूसरे हफ्ते में टूटी आदत को बिना अपराधबोध के 2-मिनट प्लान से फिर शुरू करें।"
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
    "title": "Kit Penyelamat Quitter’s Day (Januari 2027) | DopaBrain",
    "heroTitle": "Kit Penyelamat Quitter’s Day (Januari 2027)",
    "heroLead": "Resolusi 2027 macet di minggu kedua? Temukan hambatannya tanpa rasa bersalah & mulai 2 menit.",
    "metaDesc": "Resolusi 2027 macet di minggu kedua? Temukan hambatannya tanpa rasa bersalah & mulai 2 menit."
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
    "title": "Ocak Pes Etme Günü Alışkanlık Kurtarma Kiti | DopaBrain",
    "heroTitle": "Ocak Pes Etme Günü Alışkanlık Kurtarma Kiti",
    "heroLead": "2. haftada aksayan 2027 alışkanlığını suçluluk duymadan 2 dakikalık adımla yeniden başlatın.",
    "metaDesc": "2. haftada aksayan 2027 alışkanlığını suçluluk duymadan 2 dakikalık adımla yeniden başlatın."
  }
};

  var AXES = [
  {
    "id": "shame_spiral",
    "en": "What-the-Hell Effect — Thinking \"I missed 3 days so January is ruined anyway\"",
    "ko": "포기 연쇄 효과 — \"3일 빠졌으니 이번 달은 이미 망했다\"며 통째로 놓아 버림",
    "zh": "断签自责螺旋 — 漏做几天后满脑子都是“我果然坚持不了”",
    "ja": "挫折の自己嫌悪 — 数日空いただけで「やっぱり自分は続かない」と責める",
    "de": "Scham-Spirale — Nach ein paar Lücken denken „Ich schaffe es eh nie“",
    "fr": "Spirale de honte — Après 2 jours manqués, croire que vous êtes incapable de tenir",
    "es": "Meta arrancada en tamaño gigante — Pasar de 0 a 1 hora diaria desde el día 1",
    "pt": "Meta grande demais no dia 1 — Querer ir de zero a 1 hora por dia logo de cara"
  },
  {
    "id": "oversized_scope",
    "en": "Oversized Daily Scope — The target takes 45–60 min and clashes with real weekday schedules",
    "ko": "과도한 일일 분량 — 45~60분이 필요해 평일 현실 일정과 계속 충돌함",
    "zh": "目标步子太大 — 一开始把每日标准定成了专业运动员级别",
    "ja": "負荷が大きすぎ — 最初から高すぎる毎日ノルマを課してしまった",
    "de": "Zu groß gestartet — Das tägliche Pensum war von Anfang an überdimensioniert",
    "fr": "Objectif surdimensionné — Barre placée trop haut dès le 1er janvier",
    "es": "Mentalidad de todo o nada — Sentir que fallar 1 día ya arruinó la racha entera",
    "pt": "Tudo ou nada — Achar que falhar 1 dia estragou o mês inteiro e largar tudo"
  },
  {
    "id": "high_start_friction",
    "en": "Setup Friction — Too many steps, commutes, or apps required before starting",
    "ko": "시작 마찰 과다 — 준비물·이동·앱 세팅 단계가 많아 시작 전부터 지침",
    "zh": "启动阻力过高 — 每次开始前都要准备、通勤或纠结半小时",
    "ja": "開始のハードル過多 — 始める前の準備や移動が重すぎる",
    "de": "Hohe Startreibung — Zu viele Vorbereitungsschritte vor dem eigentlichen Tun",
    "fr": "Trop de friction — Trop d’étapes préparatoires avant même de commencer",
    "es": "Sin pista ni horario fijo — Depender de \"cuando tenga ganas\" al acabar el día",
    "pt": "Sem gatilho nem hora fixa — Deixar para fazer \"quando sobrar ânimo\""
  },
  {
    "id": "evening_depletion",
    "en": "Late-Day Scheduling — Saving the hardest habit for 9 PM when willpower is empty",
    "ko": "밤 시간 배치 — 의지력이 바닥난 밤 9시에 가장 어려운 습관을 배치함",
    "zh": "留在精力归零的晚上 — 总把习惯拖到精疲力尽的晚 10 点",
    "ja": "夜遅くの枯渇 — 一番疲れた22時以降に習慣を回してしまっている",
    "de": "Abendliche Erschöpfung — Gewohnheit erst um 22 Uhr bei leerem Akku geplant",
    "fr": "Épuisement du soir — Habitude repoussée à 22h quand la batterie est vide",
    "es": "Demasiadas metas juntas — Intentar cambiar dieta, ejercicio, idioma y sueño a la vez",
    "pt": "Metas demais juntas — Tentar mudar sono, treino, estudo e comida de uma vez"
  },
  {
    "id": "invisible_progress",
    "en": "Zero Early Reward — Feeling bored because visible results take 6+ weeks",
    "ko": "초기 보상 부재 — 눈에 띄는 변화까지 시간이 걸려 2주차에 지루해짐",
    "zh": "看不到反馈感 — 做了好几天觉得毫无变化，动力迅速降温",
    "ja": "手応えが見えない — 変化がすぐ見えずモチベーションが落ちている",
    "de": "Unsichtbarer Fortschritt — Kein schnelles Feedback, Motivation sinkt",
    "fr": "Progrès invisible — Impression que rien ne change, motivation en baisse",
    "es": "Vergüenza tras la pausa — Evitar retomar porque ya pasaron varios días sin hacerlo",
    "pt": "Vergonha de recomeçar — Adiar a volta só porque a sequência já quebrou"
  }
];

  var TIERS = {
  "low": {
    "enT": "Slump Alert — Shrink Scope by 80% & Log One 2-Minute Win Today",
    "koT": "이탈 위기 — 목표 분량을 80% 줄이고 오늘 2분 성공 1회만 기록하세요",
    "enD": "Research shows self-criticism after a slip predicts quitting, whereas cutting scope and restarting immediately predicts long-term success.",
    "koD": "연구에 따르면 실수 후 자책은 완전 포기로 이어지지만, 분량을 과감히 줄여 당일 재시작하면 장기 유지율이 크게 올라갑니다.",
    "enS": "\"A missed week is data about system friction, not a verdict on my character. Today I am logging a 2-minute comeback rep.\"",
    "koS": "\"며칠 빠진 것은 내 의지 부족이 아니라 시스템 마찰 데이터일 뿐이다. 오늘은 2분짜리 복귀 1회만 기록한다.\"",
    "enL": [
      "Cut the habit duration by 80% for the next 7 days (e.g., 50 min -> 10 min).",
      "Move the cue earlier in the day before evening decision fatigue hits.",
      "Do a 2-minute version right now to break the zero-day streak."
    ],
    "koL": [
      "앞으로 7일간 습관 분량을 80% 줄이세요(예: 50분 → 10분).",
      "저녁 결정 피로가 오기 전 오전·점심 트리거로 시간대를 앞당기세요.",
      "지금 당장 2분 버전을 실행해 공백 일수를 오늘 끊으세요."
    ],
    "zhT": "放弃日红色预警 — 绝不弃坑！今天把难度砍半再砍半，只做 60 秒重启",
    "zhD": "UCL 习惯养成研究证明：偶尔漏做一两次几乎不影响长期习惯形成——真正毁掉习惯的是断签后的羞耻弃坑。今天 60 秒重启你就重新回到赛道。",
    "zhS": "“漏掉两天只是数据，不是失败。我遵守‘永不连断两天’法则，今天用 60 秒轻松重启。”",
    "zhL": [
      "把原目标缩减到 10% 迷你版（60 秒～2 分钟），今天立刻勾掉这一笔。",
      "把执行时间从晚上提前到早晨或午休后。",
      "用中性视角看断签：是设计阻力太高，不是你不够自律。"
    ],
    "jaT": "挫折日アラート — 投げ出さずに負荷を1/4に下げ、今日60秒で再起動しましょう",
    "jaD": "ロンドン大学（UCL）の研究では1〜2日の抜けは習慣形成にほぼ影響しません。邪魔をするのは自己嫌悪だけです。今日60秒で十分再起できます。",
    "jaS": "「休んだのは失敗ではなく調整データ。今日60秒の超ミニ版で軽やかに再開する。」",
    "jaL": [
      "目標を元の10%（60秒〜2分）へ縮小し、今日すぐ1回達成します。",
      "実行時間帯を疲れた夜から朝または昼休みへ移しましょう。",
      "自分を責めず「準備の摩擦を1つ減らす」設計変更を1つ行います。"
    ],
    "deT": "Quitter’s-Day-Alarm — Nicht aufgeben! Pensum vierteln & heute in 60s neu starten",
    "deD": "UCL-Forschung (Lally et al.) zeigt: Einzelne verpasste Tage zerstören keine Gewohnheit – nur das Aufgeben aus Scham tut es. 60 Sekunden heute bringen dich zurück.",
    "deS": "„Ein paar Lücken sind Daten, kein Scheitern. Ich starte heute mit einer winzigen 60-Sekunden-Version neu.“",
    "deL": [
      "Schrumpfe deine Gewohnheit heute auf 10 % (60 Sekunden) und hake sie sofort ab.",
      "Verschiebe sie vom müden Abend auf den Morgen oder die Mittagspause.",
      "Entferne eine praktische Hürde statt an deiner Willenskraft zu zweifeln."
    ],
    "frT": "Alerte Quitter’s Day — Ne lâchez pas ! Divisez l’effort et relancez en 60s",
    "frD": "Les recherches de l’UCL (Lally et al.) montrent qu’un ou deux jours manqués ne brisent pas une habitude : seule la culpabilité le fait. 60 secondes suffisent aujourd’hui.",
    "frS": "« Quelques jours manqués sont un ajustement, pas un échec. Je relance aujourd’hui avec 60 secondes simples. »",
    "frL": [
      "Réduisez la taille à 10 % (60 secondes) et validez tout de suite.",
      "Déplacez le créneau du soir épuisé vers le matin ou midi.",
      "Supprimez 1 obstacle pratique plutôt que de vous blâmer."
    ],
    "esT": "Meta colapsada por tamaño — Reduce un 80% hoy y haz solo 2 minutos (Día No-Cero)",
    "esD": "El segundo viernes de enero es conocido como \"Quitter's Day\" porque la motivación inicial desaparece ante metas sobredimensionadas. La regla de James Clear de 2 minutos más el \"Día No-Cero\" priorizan repetir el gesto sobre el volumen.",
    "esS": "\"Mi objetivo hoy no es cumplir la versión épica: es hacer 2 minutos reales (ponerme tenis, 1 página o 2 flexiones) para mantener vivo el hábito sin fallar dos días.\"",
    "esL": [
      "Encoge tu meta un 80% durante 14 días hasta que sea ridículamente fácil iniciarla incluso cansado.",
      "Aplica la Regla de No Fallar Dos Veces: si faltaste ayer, hoy haz aunque sea 2 minutos simbólicos.",
      "Engancha esos 2 minutos justo después de un hábito diario seguro (p. ej. \"después del café de la mañana\")."
    ],
    "ptT": "Meta caiu pelo tamanho — Encolha 80% hoje e cumpra 2 minutos (Dia Não-Zero)",
    "ptD": "A segunda semana de janeiro ganhou o apelido de Quitter's Day porque o gás inicial não sustenta rotinas gigantes. A regra dos 2 minutos + Dia Não-Zero preserva a identidade do hábito mesmo nos piores dias.",
    "ptS": "\"Hoje não busco perfeição: faço só a versão de 2 minutos (1 página, vestir o tênis ou 2 min de prática) para não falhar dois dias seguidos.\"",
    "ptL": [
      "Corte a meta em 80% pelas próximas 2 semanas até ficar impossível de recusar num dia cansado.",
      "Regra de Ouro: nunca falhe 2 dias seguidos — voltou hoje por 2 minutos, já ganhou o Dia Não-Zero.",
      "Ancore esses 2 minutos logo depois de um costume fixo (\"depois do primeiro café, eu faço 2 min\")."
    ]
  },
  "mid": {
    "enT": "Recoverable Dip — Remove One Friction Step & Apply Never-Miss-Twice",
    "koT": "충분히 복구 가능 — 시작 마찰 1개만 제거하고 이틀 연속 공백만 막으세요",
    "enD": "You do not need a Monday reset—just lower the setup barrier and restart on the very next cue.",
    "koD": "다음 월요일을 기다릴 필요 없습니다. 준비 단계 1개만 줄이고 바로 다음 루틴 신호에 이어 가세요.",
    "enS": "\"I don’t need a perfect streak; I just need to restart faster than last year.\"",
    "koS": "\"완벽한 연속 기록은 필요 없다. 작년보다 더 빠르게 다시 시작하면 된다.\"",
    "enL": [
      "Eliminate 1 prep obstacle tonight (lay out gear or open the tab).",
      "Pair the habit with a pleasant cue (favorite playlist or tea).",
      "Celebrate the restart itself—restarting is the real skill."
    ],
    "koL": [
      "오늘 밤 준비 장애물 1가지를 미리 치워 두세요.",
      "좋아하는 음악·차 한 잔 같은 즉각적 보상과 습관을 묶으세요.",
      "완벽함보다 \"다시 시작한 행동 자체\"를 기록하고 칭찬하세요."
    ],
    "zhT": "习惯轻微摇晃 — 减掉 1 步启动阻力，立刻稳住节奏",
    "zhD": "你依然在路上，只需提前摆好装备并缩小单次门槛就能轻松过关。",
    "zhS": "“降低门槛不是偷懒，而是让坚持变得毫不费力。”",
    "zhL": [
      "今晚把明天需要的东西直接摆在桌面上。",
      "在日历上打一个醒目的小勾获得即时成就感。",
      "一周完成 4～5 次就已经是极其优秀的节奏。"
    ],
    "jaT": "やや揺らぎ中 — 開始の手間を1つ削るだけで安定します",
    "jaD": "まだ十分軌道上にいます。環境を1つ整えるだけで楽に続きます。",
    "jaS": "「ハードルを下げるのは甘えではなく、続けるための賢い設計。」",
    "jaL": [
      "今夜のうちに明日使う道具を机の上へ出しておきます。",
      "カレンダーに丸を付けて目に見える達成感を作りましょう。",
      "週4〜5回できれば大成功と認めてください。"
    ],
    "deT": "Leichtes Wackeln — 1 Start-Hürde abbauen & stabil weiterlaufen",
    "deD": "Du bist noch voll im Rennen – ein kleiner Umwelt-Trick hält den Schwung mühelos.",
    "deS": "„Hürden senken ist kein Aufgeben, sondern kluges Design.“",
    "deL": [
      "Lege heute Abend alles für morgen sichtbar bereit.",
      "Markiere erledigte Tage sichtbar für direktes Feedback.",
      "4–5 Tage pro Woche sind ein starker Erfolg."
    ],
    "frT": "Léger flottement — Enlevez 1 friction de démarrage pour stabiliser",
    "frD": "Vous êtes toujours sur la bonne voie ; un petit ajustement d’environnement suffit.",
    "frS": "« Baisser la barrière n’est pas tricher, c’est concevoir pour durer. »",
    "frL": [
      "Préparez ce dont vous avez besoin en vue dès ce soir.",
      "Cochez vos jours réussis pour voir l’élan grandir.",
      "4 à 5 fois par semaine est déjà une vraie réussite."
    ],
    "esT": "Racha intermitente — Baja la fricción y deja una sola meta activa",
    "esD": "Tienes buen impulso cuando arrancas, pero los días pesados rompen la secuencia si la dosis sigue alta.",
    "esS": "\"Hoy dejo lista la ropa o el libro visible la noche previa para arrancar en 10 segundos.\"",
    "esL": [
      "Pausa las otras 2 metas secundarias hasta consolidar 3 semanas de la principal.",
      "Prepara el entorno la noche anterior para no decidir en frío.",
      "Celebra cada Día No-Cero sin esperar rachas perfectas."
    ],
    "ptT": "Sequência irregular — Foque em 1 hábito só e prepare o terreno na véspera",
    "ptD": "Você consegue engrenar bem, mas dias corridos derrubam o ritmo quando o hábito exige preparo.",
    "ptS": "\"Vou focar só neste 1 hábito por 21 dias e deixar tudo separado na noite anterior.\"",
    "ptL": [
      "Congele metas secundárias até firmar 3 semanas desta prioridade única.",
      "Deixe tênis, livro ou material aberto no caminho para reduzir o atrito inicial.",
      "Valorize consistência flexível acima de perfeição."
    ]
  },
  "high": {
    "enT": "Resilient Momentum — Flexible Consistency Beats Rigid Perfection",
    "koT": "유연한 지속력 — 완벽주의보다 유연한 회복력이 2027년을 지킵니다",
    "enD": "You already know how to adjust scope instead of quitting. Keep your weekly check-in light.",
    "koD": "포기 대신 강도를 조율할 줄 아는 상태입니다. 가벼운 주간 점검만 유지하세요.",
    "enS": "\"Consistency is a dial I can turn from 10 to 2, never an on/off switch.\"",
    "koS": "\"꾸준함은 켜고 끄는 스위치가 아니라, 10에서 2로 조절하는 다이얼이다.\"",
    "enL": [
      "Define a 1–10 dial for your key habit.",
      "Log one weekly reflection on what felt effortless.",
      "Protect sleep first whenever energy dips."
    ],
    "koL": [
      "핵심 습관의 강도를 1~10 다이얼로 정해 두세요.",
      "매주 가장 수월했던 요인을 1줄 기록하세요.",
      "에너지가 떨어지는 날엔 습관보다 수면을 최우선으로 지키세요."
    ],
    "zhT": "高韧性重启心态 — 已免疫一月放弃日魔咒",
    "zhD": "你把习惯看作长期练习而非完美考卷，一月中旬根本拦不住你。",
    "zhS": "“比永不断签更厉害的，是每次停顿后都能笑着温和重启。”",
    "zhL": [
      "继续保持弹性且轻盈的习惯尺度。",
      "庆祝自己跨过一月中旬的坚持里程碑。",
      "等它彻底稳固 30 天后再考虑微调升级。"
    ],
    "jaT": "強い継続マインド — 1月の挫折の壁を軽々越えています",
    "jaD": "完璧主義ではなく柔軟に続けられている素晴らしい状態です。",
    "jaS": "「一度も休まないことより、休んでも笑顔で再開できることが最強。」",
    "jaL": [
      "今の心地よいペースをそのまま維持しましょう。",
      "1月中旬を越えられた自分をしっかり褒めてください。",
      "30日安定するまでは無理に負荷を上げずに続けます。"
    ],
    "deT": "Starke Resilienz — Immun gegen den Quitter’s-Day-Knick",
    "deD": "Du behandelst Gewohnheiten als langfristige Praxis statt als Perfektions-Prüfung.",
    "deS": "„Wichtiger als fehlerfreie Serien ist ruhiges Weitermachen.“",
    "deL": [
      "Halte dein leichtes, verlässliches Tempo bei.",
      "Feiere bewusst, dass du Mitte Januar noch dran bist.",
      "Steigere erst nach 30 stabilen Tagen ganz behutsam."
    ],
    "frT": "Forte résilience — Immunisé contre l’abandon de janvier",
    "frD": "Vous voyez l’habitude comme une pratique vivante, pas un examen parfait.",
    "frS": "« Mieux qu’une série parfaite : savoir reprendre calmement à chaque fois. »",
    "frL": [
      "Gardez ce rythme souple et réaliste.",
      "Célébrez le cap de la mi-janvier déjà franchi.",
      "Attendez 30 jours stables avant d’augmenter quoi que ce soit."
    ],
    "esT": "Constancia viva y flexible — Aumenta solo cuando la base sea automática",
    "esD": "Supiste sobrevivir a la caída estadística de enero ajustando expectativas a la vida real.",
    "esS": "\"Dos minutos mínimos en días duros, sesión completa en días buenos.\"",
    "esL": [
      "Sube intensidad apenas un 10% por semana solo si llevas 14 días fluidos.",
      "Conserva siempre definida la versión de rescate de 2 minutos.",
      "Disfruta el proceso más que el contador en el calendario."
    ],
    "ptT": "Hábito vivo e realista — Escale aos poucos sem perder leveza",
    "ptD": "Você venceu a armadilha de janeiro adaptando a rotina ao mundo real.",
    "ptS": "\"Versão completa nos dias bons, versão de 2 min garantida nos dias cheios.\"",
    "ptL": [
      "Aumente a carga em no máximo 10% somente após duas semanas firmes.",
      "Mantenha sempre anotado qual é seu piso de 2 minutos para imprevistos.",
      "Curta a soma dos dias reais em vez de cobrar perfeição absoluta."
    ]
  }
};

  var STORAGE_KEY = "dopabrain_quitters_day_2027_v1";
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
      window.gtag('event', "quitters_day_2027_complete", {
        tool_slug: "quitters-day-january-habit-rescue",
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
      var shareUrl = "https://dopabrain.com/portal/tools/quitters-day-january-habit-rescue.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
      }
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute();
      var lk = locKey();
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "quitters-day-january-habit-rescue",
        filename: "dopabrain-quitters-day-january-habit-rescue-card.png",
        badge: "2027 JANUARY RESCUE • QUITTER’S DAY HABIT SLUMP KIT",
        headline: res.tier[lk + 'T'] || res.tier.enT,
        subtitle: t('meterLabel') + ': ' + res.pct + '%',
        metrics: [
          { label: 'Index', value: res.pct + '%' },
          { label: 'Mode', value: res.band.toUpperCase() }
        ],
        quote: res.tier[lk + 'S'] || res.tier.enS,
        accent: "#0ea5e9",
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