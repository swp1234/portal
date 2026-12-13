/* Dark Winter Mornings & January Blue Monday Energy Plan
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "Dark Winter Mornings & January Blue Monday Energy Plan | DopaBrain",
    "metaDesc": "Waking up sluggish in pitch-dark December mornings or dreading January’s Blue Monday slump? Audit 5 circadian winter drains and build a morning light + energy protocol locally.",
    "kicker": "2026–2027 WINTER WELLNESS • CIRCADIAN LIGHT & BLUE MONDAY ENERGY",
    "heroTitle": "Dark Winter Mornings & January Blue Monday Energy Plan",
    "heroLead": "Waking up sluggish in pitch-dark December mornings or dreading January’s Blue Monday slump? Audit 5 circadian winter drains and build a morning light + energy protocol locally.",
    "chip1": "5 Winter Drains",
    "chip2": "Morning Light Anchor",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • CHECK YOUR WINTER CIRCADIAN & MOOD SIGNALS (1 = STEADY, 5 = SLUGGISH)",
    "step1Title": "How are short dark winter days affecting your sleep and mood right now?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: My 10-minute morning daylight or movement anchor this week (100% local):",
    "ctaBtn": "Build My Winter Circadian Plan",
    "resultBadge": "STEP 2 • YOUR DECEMBER–JANUARY LIGHT & ENERGY PROTOCOL",
    "noteTitle": "My Morning Light Anchor",
    "meterLabel": "Winter Circadian Alignment",
    "scriptTitle": "Gentle Winter Reframe (Biology, Not Laziness)",
    "stepsTitle": "3 Evidence-Backed Moves to Beat Dark-Season Sluggishness",
    "stickyTitle": "Pair your winter evening wind-down with cozy ambient soundscapes",
    "stickySub": "Open free White Noise & Brown Noise",
    "stickyBtn": "White Noise →",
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
    "title": "어두운 겨울 아침 & 1월 블루 먼데이 생체리듬 에너지 플랜 | DopaBrain",
    "metaDesc": "짧은 일조량과 겨울 아침 무기력·1월 침체를 아침 빛 앵커와 일주기 루틴으로 회복합니다.",
    "kicker": "2026–2027 겨울 웰빙 · 어두운 겨울 아침 & 1월 블루 먼데이 에너지 플랜",
    "heroTitle": "어두운 겨울 아침 & 1월 블루 먼데이 생체리듬 에너지 플랜",
    "heroLead": "짧은 일조량과 겨울 아침 무기력·1월 침체를 아침 빛 앵커와 일주기 루틴으로 회복합니다.",
    "chip1": "5가지 겨울 저하 요인",
    "chip2": "아침 빛 앵커 루틴",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 겨울 일조량·아침 무기력 신호 점검 (1 = 양호, 5 = 매우 처짐)",
    "step1Title": "짧아진 겨울 해와 추위가 지금 수면과 활력에 어떤 영향을 주고 있나요?",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
    "inputLabel": "선택: 이번 주 매일 지킬 아침 10분 햇빛·움직임 앵커 (100% 로컬):",
    "ctaBtn": "내 겨울 일주기 에너지 플랜 보기",
    "resultBadge": "2단계 • 12~1월 겨울 아침 활력 & 블루 먼데이 방어 프로토콜",
    "noteTitle": "내 아침 빛·움직임 앵커",
    "meterLabel": "겨울 생체리듬 정렬 지수",
    "scriptTitle": "겨울 무기력을 자책하지 않는 생체리듬 리프레임 1문장",
    "stepsTitle": "어두운 겨울과 1월 침체를 이기는 3가지 과학적 루틴",
    "stickyTitle": "긴 겨울밤 수면 루틴에 따뜻한 백색소음·빗소리를 더해 볼까요?",
    "stickySub": "무료 백색소음 사운드스케이프 열기",
    "stickyBtn": "백색소음 →",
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
    "title": "冬日暗晨与一月蓝色星期一节律能量计划 | DopaBrain",
    "heroTitle": "冬日暗晨与一月蓝色星期一节律能量计划",
    "heroLead": "应对12月至1月日照不足与起床困难，本地定制晨光锚点与昼夜节律恢复方案。",
    "metaDesc": "应对12月至1月日照不足与起床困难，本地定制晨光锚点与昼夜节律恢复方案。"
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
    "title": "暗い冬の朝＆1月ブルーマンデー体内時計エネルギー計画 | DopaBrain",
    "heroTitle": "暗い冬の朝＆1月ブルーマンデー体内時計エネルギー計画",
    "heroLead": "日照不足による朝の重だるさと1月の気力低下を、朝の光アンカーで整えます。",
    "metaDesc": "日照不足による朝の重だるさと1月の気力低下を、朝の光アンカーで整えます。"
  },
  "es": {
    "title": "Plan de Energía para Mañanas Oscuras de Invierno y Enero | DopaBrain",
    "metaDesc": "¿Despiertas sin fuerzas en mañanas oscuras o temes el bajón de enero? Audita 5 fugas circadianas invernales en local y crea una rutina de luz y energía matinal.",
    "kicker": "BIENESTAR INVIERNO 2026–2027 • LUZ CIRCADIANA Y ENERGÍA",
    "heroTitle": "Plan de Energía para Mañanas Oscuras y Solsticio de Invierno",
    "heroLead": "¿Cuesta arrancar cuando amanece de noche y baja el ánimo en invierno? Evalúa 5 fugas circadianas en local y diseña un protocolo realista de luz matinal y energía.",
    "chip1": "5 Fugas Invernales",
    "chip2": "Ancla de Luz Matinal",
    "chip3": "100% Privado (Local)",
    "step1Badge": "PASO 1 • REVISA SEÑALES CIRCADIANAS DE INVIERNO (1 = FIRME, 5 = APAGADO)",
    "step1Title": "¿Cómo están afectando los días cortos y oscuros a tu sueño y ánimo hoy?",
    "step1Sub": "Todas tus respuestas permanecen 100% privadas en tu navegador local; ningún dato personal sale del dispositivo.",
    "inputLabel": "Opcional: Mi ancla de 10 minutos de luz matinal o movimiento esta semana (100% local):",
    "ctaBtn": "Crear Mi Plan Circadiano de Invierno",
    "resultBadge": "PASO 2 • TU PROTOCOLO DE LUZ Y ENERGÍA DICIEMBRE–ENERO",
    "noteTitle": "Mi Ancla Matinal de Luz",
    "meterLabel": "Alineación Circadiana Invernal",
    "scriptTitle": "Reencuadre Invernal Amable (Biología, No Pereza)",
    "stepsTitle": "3 Pasos con Evidencia para Vencer el Letargo de Días Cortos",
    "stickyTitle": "Acompaña el cierre de tarde invernal con sonidos cálidos y tranquilos",
    "stickySub": "Abre gratis Ruido Blanco y Ruido Marrón",
    "stickyBtn": "Ruido Blanco →",
    "skip": "Ir a la herramienta",
    "back": "← Laboratorio de Bienestar Mental",
    "langLabel": "Idioma:",
    "resetBtn": "Reiniciar",
    "storyBtn": "Guardar Tarjeta Resumen 1080×1920 (PNG)",
    "copyBtn": "Copiar Guion",
    "shareBtn": "Compartir Herramienta",
    "faqTitle": "Preguntas Frecuentes",
    "refTitle": "Marcos Psicológicos y Referencias",
    "discTitle": "Aviso Editorial de Autorreflexión:",
    "discText": "Este espacio interactivo es una herramienta educativa de autorreflexión y no sustituye diagnóstico clínico ni tratamiento médico.",
    "privacy": "Política de Privacidad",
    "terms": "Términos",
    "copied": "¡Guion del plan copiado!",
    "shared": "¡Enlace de la herramienta copiado!",
    "savedCard": "¡Tarjeta PNG 1080×1920 guardada!"
  },
  "pt": {
    "title": "Plano de Energia para Manhãs Escuras de Inverno e Janeiro | DopaBrain",
    "metaDesc": "Acordando sem energia em manhãs escuras ou sentindo o peso de janeiro? Audite 5 desvios circadianos no navegador e monte uma rotina de luz e disposição.",
    "kicker": "BEM-ESTAR DE INVERNO 2026–2027 • LUZ CIRCADIANA E ENERGIA",
    "heroTitle": "Plano de Energia para Manhãs Escuras e Solstício de Inverno",
    "heroLead": "Pesado para sair da cama em dias escuros ou com queda de humor sazonal? Avalie 5 ralos circadianos no navegador e crie um plano prático de luz matinal.",
    "chip1": "5 Ralos Sazonais",
    "chip2": "Âncora de Luz Matinal",
    "chip3": "100% Privado (Local)",
    "step1Badge": "PASSO 1 • VERIFIQUE SINAIS DE LUZ E HUMOR (1 = ESTÁVEL, 5 = APAGADO)",
    "step1Title": "Como os dias curtos e escuros estão pesando no seu sono e ânimo hoje?",
    "step1Sub": "Todas as suas respostas ficam 100% privadas no navegador local; nenhum dado pessoal sai do dispositivo.",
    "inputLabel": "Opcional: Minha âncora de 10 minutos de luz matinal ou caminhada nesta semana (100% local):",
    "ctaBtn": "Montar Meu Plano Circadiano de Inverno",
    "resultBadge": "PASSO 2 • SEU PROTOCOLO DE LUZ E ENERGIA DEZEMBRO–JANEIRO",
    "noteTitle": "Minha Âncora Matinal de Luz",
    "meterLabel": "Alinhamento Circadiano Sazonal",
    "scriptTitle": "Reenquadramento Gentil (Biologia, Não Preguiça)",
    "stepsTitle": "3 Passos com Evidência para Vencer o Peso dos Dias Escuros",
    "stickyTitle": "Combine o fim de tarde acolhedor com sons ambientes suaves",
    "stickySub": "Abra grátis Ruído Branco e Marrom",
    "stickyBtn": "Ruído Branco →",
    "skip": "Ir para a ferramenta",
    "back": "← Laboratório de Bem-Estar Mental",
    "langLabel": "Idioma:",
    "resetBtn": "Reiniciar",
    "storyBtn": "Salvar Cartão Resumo 1080×1920 (PNG)",
    "copyBtn": "Copiar Roteiro",
    "shareBtn": "Compartilhar Ferramenta",
    "faqTitle": "Perguntas Frequentes",
    "refTitle": "Modelos Psicológicos e Referências",
    "discTitle": "Nota Editorial de Autorreflexão:",
    "discText": "Este espaço interativo é uma ferramenta educativa de autorreflexão e não substitui diagnóstico clínico ou tratamento médico.",
    "privacy": "Política de Privacidade",
    "terms": "Termos",
    "copied": "Roteiro do plano copiado!",
    "shared": "Link da ferramenta copiado!",
    "savedCard": "Cartão PNG 1080×1920 salvo!"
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
    "title": "Dunkle Wintermorgen & Blue-Monday-Energieplan 2027 | DopaBrain",
    "heroTitle": "Dunkle Wintermorgen & Blue-Monday-Energieplan 2027",
    "heroLead": "Begegne Wintermüdigkeit und Januar-Tief lokal mit Morgenlicht-Ankern und Schlafrhythmus.",
    "metaDesc": "Begegne Wintermüdigkeit und Januar-Tief lokal mit Morgenlicht-Ankern und Schlafrhythmus."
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
    "title": "Matins Sombres d’Hiver & Plan Énergie Blue Monday 2027 | DopaBrain",
    "heroTitle": "Matins Sombres d’Hiver & Plan Énergie Blue Monday 2027",
    "heroLead": "Contrez la fatigue hivernale et la baisse de janvier grâce aux ancrages lumineux circadiens.",
    "metaDesc": "Contrez la fatigue hivernale et la baisse de janvier grâce aux ancrages lumineux circadiens."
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
    "title": "Энергия тёмных зимних утр и план против Blue Monday 2027 | DopaBrain",
    "heroTitle": "Энергия тёмных зимних утр и план против Blue Monday 2027",
    "heroLead": "Справьтесь с зимней сонливостью декабря–января с помощью утреннего света и циркадных якорей.",
    "metaDesc": "Справьтесь с зимней сонливостью декабря–января с помощью утреннего света и циркадных якорей."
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
    "title": "सर्दियों की सुबह और ब्लू मंडे 2027 एनर्जी प्लान | DopaBrain",
    "heroTitle": "सर्दियों की सुबह और ब्लू मंडे 2027 एनर्जी प्लान",
    "heroLead": "कम धूप और जनवरी की सुस्ती को मॉर्निंग लाइट और सर्कैडियन रूटीन से दूर करें।",
    "metaDesc": "कम धूप और जनवरी की सुस्ती को मॉर्निंग लाइट और सर्कैडियन रूटीन से दूर करें।"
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
    "title": "Rencana Energi Musim Dingin & Blue Monday 2027 | DopaBrain",
    "heroTitle": "Rencana Energi Musim Dingin & Blue Monday 2027",
    "heroLead": "Atasi lesu pagi gelap & penurunan mood Januari dengan jangkar cahaya sirkadian lokal.",
    "metaDesc": "Atasi lesu pagi gelap & penurunan mood Januari dengan jangkar cahaya sirkadian lokal."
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
    "title": "Karanlık Kış Sabahları ve Blue Monday 2027 Enerji Planı | DopaBrain",
    "heroTitle": "Karanlık Kış Sabahları ve Blue Monday 2027 Enerji Planı",
    "heroLead": "Kış yorgunluğu ve Ocak düşüşünü sabah ışığı ve sirkadiyen rutinle dengeleyin.",
    "metaDesc": "Kış yorgunluğu ve Ocak düşüşünü sabah ışığı ve sirkadiyen rutinle dengeleyin."
  }
};
  var AXES = [
  {
    "id": "dark_wake_inertia",
    "en": "Pitch-Dark Wake Inertia — Hitting snooze 3+ times because your brain still thinks it is night",
    "ko": "어두운 기상 관성 — 아침이 깜깜해 뇌가 밤으로 착각하고 스누즈를 반복함",
    "zh": "漆黑晨起惰性 — 天没亮大脑仍以为是深夜，反复按掉闹钟",
    "ja": "暗い朝の起床慣性 — 外が暗く脳が夜と錯覚しスヌーズを繰り返す",
    "de": "Dunkelheits-Aufwachträgheit — Mehrfaches Schlummern, weil das Gehirn noch Nacht vermutet",
    "fr": "Inertie du réveil dans le noir — Répéter le réveil car le cerveau croit qu’il fait encore nuit",
    "es": "Despertar en Oscuridad Total — Posponer la alarma 3+ veces porque el cerebro cree que sigue de noche",
    "pt": "Acordar no Escuro Total — Apertar soneca 3+ vezes porque o cérebro acha que ainda é noite"
  },
  {
    "id": "indoor_all_day",
    "en": "Zero Outdoor Daylight — Going to work/school and returning without real sky exposure",
    "ko": "낮 햇빛 결핍 — 실내에만 머물러 자연광을 거의 쬐지 못한 채 해가 짐",
    "zh": "全天缺少自然日光 — 上下班都待在室内，几乎没接触过室外天光",
    "ja": "日中の自然光不足 — 室内にこもり屋外の空の光を浴びないまま日没を迎える",
    "de": "Null Tageslicht im Freien — Den ganzen Tag drinnen ohne echtes Himmelslicht",
    "fr": "Zéro lumière naturelle — Passer la journée à l’intérieur sans vraie lumière du jour",
    "es": "Cero Luz Natural Exterior — Ir y volver de estudiar o trabajar sin ver cielo abierto real",
    "pt": "Zero Luz Natural Externa — Sair e voltar do trabalho sem pegar céu aberto real"
  },
  {
    "id": "4pm_sunset_dip",
    "en": "4 PM Sunset Crash — Energy and mood plummeting as soon as dusk hits early",
    "ko": "오후 4시 일몰 급락 — 해가 일찍 지면서 저녁 기분과 집중력이 급격히 가라앉음",
    "zh": "下午四点日落低谷 — 天色一早变暗，情绪和专注力瞬间下坠",
    "ja": "午後4時の日没ダウン — 早く暗くなるにつれ気分と集中力が急降下する",
    "de": "16-Uhr-Dämmerungsknick — Energie und Stimmung sacken bei frühem Sonnenuntergang ab",
    "fr": "Coup de mou de 16h — Énergie et moral qui chutent dès la tombée précoce de la nuit",
    "es": "Bajón de las 16:00 al Anochecer — Caída brusca de energía apenas oscurece temprano",
    "pt": "Queda das 16h ao Anoitecer — Energia e humor desabando assim que escurece cedo"
  },
  {
    "id": "carb_caffeine_loop",
    "en": "Late Caffeine & Heavy Cravings — Reaching for 4 PM coffee to push through winter fog",
    "ko": "늦은 카페인 의존 — 겨울 오후 졸음을 버티려 4시 이후 커피를 마셔 밤잠을 해침",
    "zh": "晚间咖啡因与高碳水循环 — 下午四点后靠咖啡硬撑冬日昏沉，反而毁掉夜眠",
    "ja": "遅いカフェイン依存 — 午後の眠気をしのぐ4時以降のコーヒーで夜の睡眠が乱れる",
    "de": "Spätes Koffein & Heißhunger — Kaffee nach 16 Uhr gegen Winternebel stört den Nachtschlaf",
    "fr": "Boucle caféine tardive — Café après 16h contre la brume hivernale qui sabote la nuit",
    "es": "Bucle de Café Tardío y Carbohidratos — Tomar café a las 16:00 para empujar la niebla",
    "pt": "Ciclo de Café Tarde e Doces — Recorrer a café às 16h para empurrar o nevoeiro"
  },
  {
    "id": "hibernation_isolation",
    "en": "Winter Isolation Drift — Canceling walks and cozy low-key plans because of cold weather",
    "ko": "겨울 고립 습관 — 추워서 외출과 가벼운 산책까지 모두 멈춰 기분이 더 가라앉음",
    "zh": "冬日蛰伏孤立 — 因为怕冷取消散步和轻松聚会，心情越来越沉",
    "ja": "冬の引きこもり習慣 — 寒さを理由に散歩や軽い予定まで全部やめて気分が沈む",
    "de": "Winter-Rückzug — Spaziergänge und ruhige Treffen wegen Kälte komplett streichen",
    "fr": "Isolement hivernal — Annuler marches et petites sorties à cause du froid",
    "es": "Aislamiento por Frío — Cancelar paseos y planes tranquilos por el frío exterior",
    "pt": "Isolamento pelo Frio — Cancelar caminhadas e planos leves por causa do tempo frio"
  }
];
  var TIERS = {
  "low": {
    "enT": "Strong Winter Circadian Drift — Anchor Bright Morning Light Within 30 Min of Waking",
    "koT": "겨울 생체리듬 지연 큼 — 기상 30분 내 밝은 빛 노출과 정오 산책을 고정하세요",
    "enD": "Dark mornings delay melatonin shutoff, creating heavy grogginess and low mood. Bright indoor/outdoor light within 30 minutes of waking is the fastest biological reset.",
    "koD": "어두운 아침은 멜라토닌 분비를 늦춰 깊은 무기력을 만듭니다. 기상 후 30분 내 밝은 빛 노출과 점심 10분 외출이 가장 빠른 생물학적 리셋입니다.",
    "enS": "\"My sluggishness in December and January is a predictable circadian light response, not a lack of drive. I will give my eyes bright morning light first.\"",
    "koS": "\"12~1월의 무기력은 의지 부족이 아니라 일조량 감소에 대한 자연스러운 생체 반응이다. 아침 첫 30분에 밝은 빛부터 뇌에 신호로 주자.\"",
    "enL": [
      "Turn on bright overhead light (or a 10,000-lux lamp) immediately upon waking while it is dark outside.",
      "Step outside for 10 minutes at midday even on cloudy days (outdoor sky is 10x brighter than indoor bulbs).",
      "Keep a fixed wake time within 45 minutes on weekends to avoid Monday winter jetlag."
    ],
    "koL": [
      "어두운 아침엔 눈 뜨자마자 실내 조명을 밝게 켜(또는 라이트 테라피 활용) 뇌에 아침 신호를 주세요.",
      "흐린 날이라도 점심에 10분 바깥 하늘빛을 쬐세요(실내 조명보다 10배 이상 밝습니다).",
      "주말 기상 시간 차이를 45분 이내로 유지해 1월 월요일 시차 피로를 막으세요."
    ],
    "zhT": "冬季昼夜节律明显滞后 — 起床 30 分钟内固定强光照射与午间散步",
    "zhD": "漆黑的早晨会推迟褪黑素关闭，导致昏沉与情绪低落。起床后 30 分钟内接触明亮光线并午间外出 10 分钟，是最快的生物钟复位法。",
    "zhS": "“12 月到 1 月的迟钝是对日照减少的正常生理反应，而不是缺乏干劲。起床后先给眼睛充足晨光。”",
    "zhL": [
      "天黑起床时立即打开明亮顶灯（或 10,000 勒克斯晨光灯）向大脑发出清晨信号。",
      "即使阴天也在中午走到户外 10 分钟（室外天光亮度是室内的 10 倍以上）。",
      "周末起床时间与工作日相差不超过 45 分钟，避免周一冬日时差。"
    ],
    "jaT": "冬の体内時計が大きく遅延 — 起床30分以内の強い光と正午の散歩を固定",
    "jaD": "暗い朝はメラトニン停止を遅らせ、重いだるさと気分の低下を招きます。起床30分以内の明るい光と昼の10分外出が最速のリセットです。",
    "jaS": "「12〜1月の重だるさは意志の弱さではなく日照不足への自然な生体反応。まず朝30分の明るい光を脳に届けよう。」",
    "jaL": [
      "暗い朝は目覚めた瞬間に明るい室内灯（または光療法ライト）をつける。",
      "曇りの日でも昼に10分外へ出る（屋外は室内の10倍以上の照度）。",
      "休日の起床ズレを45分以内に抑え、月曜の冬時差ボケを防ぐ。"
    ],
    "deT": "Starke Winter-Rhythmusverschiebung — Helles Morgenlicht binnen 30 Min. verankern",
    "deD": "Dunkle Morgen verzögern den Melatonin-Abbau und erzeugen bleierne Müdigkeit. Helles Licht direkt nach dem Aufwachen plus 10 Minuten Mittagslicht setzen die innere Uhr am schnellsten zurück.",
    "deS": "„Meine Trägheit im Dezember und Januar ist eine vorhersagbare Lichtreaktion, kein fehlender Antrieb. Zuerst gebe ich meinen Augen helles Morgenlicht.“",
    "deL": [
      "Direkt nach dem Aufwachen helles Deckenlicht (oder eine 10.000-Lux-Lampe) einschalten.",
      "Mittags 10 Minuten nach draußen gehen – selbst bei Wolken 10× heller als Innenräume.",
      "Am Wochenende maximal 45 Minuten später aufstehen, um Winter-Jetlag zu vermeiden."
    ],
    "frT": "Décalage circadien hivernal fort — Ancrez une lumière vive dans les 30 min du réveil",
    "frD": "Les matins noirs retardent l’arrêt de la mélatonine et alourdissent l’humeur. Une lumière matinale vive et 10 minutes dehors à midi réinitialisent vite l’horloge interne.",
    "frS": "« Ma lenteur en décembre et janvier est une réaction biologique prévisible au manque de lumière, pas un manque de volonté. »",
    "frL": [
      "Allumez une lumière vive (ou lampe 10 000 lux) dès le réveil tant qu’il fait nuit.",
      "Sortez 10 minutes à midi même par temps couvert (10× plus lumineux que l’intérieur).",
      "Gardez un écart de réveil inférieur à 45 minutes le week-end."
    ],
    "esT": "Desfase Invernal Fuerte — Ancla Luz Intensa Dentro de los 30 Min Tras Despertar",
    "esD": "Las mañanas oscuras retrasan el apagado de la melatonina causando pesadez y ánimo bajo. Recibir luz brillante en los 30 minutos posteriores al despertar es el reinicio biológico más rápido.",
    "esS": "\"Mi lentitud en invierno es una respuesta circadiana predecible a la falta de luz, no falta de carácter. Daré luz clara a mis ojos primero.\"",
    "esL": [
      "Enciende luz general intensa (o lámpara de 10,000 lux) apenas despiertes mientras siga oscuro afuera.",
      "Sal 10 minutos al exterior al mediodía incluso con nubes (el cielo exterior es 10 veces más brillante que el interior).",
      "Mantén tu despertar dentro de 45 minutos el fin de semana para evitar jet lag invernal."
    ],
    "ptT": "Desvio Circadiano Forte — Pegue Luz Forte em Até 30 Min Após Acordar",
    "ptD": "Manhãs escuras atrasam o corte de melatonina gerando moleza e queda de humor. Luz clara interna ou externa em até 30 minutos ao acordar é o reset biológico mais rápido.",
    "ptS": "\"Minha lentidão no frio é resposta previsível do relógio biológico à pouca luz, não preguiça. Vou dar luz clara aos olhos primeiro.\"",
    "ptL": [
      "Acenda luz forte no quarto (ou luminária de 10.000 lux) logo ao acordar enquanto ainda está escuro.",
      "Saia 10 minutos ao ar livre ao meio-dia mesmo com nuvens (céu externo é 10x mais forte que lâmpada).",
      "Mantenha o despertar dentro de 45 minutos no fim de semana para evitar jet lag sazonal."
    ]
  },
  "mid": {
    "enT": "Mild Seasonal Dip — Lock Midday Daylight & Cozy 5 PM Lighting Transition",
    "koT": "가벼운 겨울 처짐 — 점심 10분 야외 빛과 오후 5시 아늑한 전환을 고정하세요",
    "enD": "A short midday sky break plus warm cozy evening light keeps winter evenings comforting rather than gloomy.",
    "koD": "낮 10분 자연광과 저녁의 따뜻한 간접 조명 전환만으로도 겨울 저녁이 우울함 대신 포근함으로 바뀝니다.",
    "enS": "\"Bright mornings for energy, warm cozy lamps at dusk for calm.\"",
    "koS": "\"아침엔 밝은 빛으로 깨우고, 해 질 녘엔 따뜻한 조명으로 포근히 전환한다.\"",
    "enL": [
      "Take one phone call or coffee break near a sunlit window or outdoors.",
      "Cut caffeine 8–10 hours before bed to protect deep winter sleep.",
      "Add one \"hygge\" evening cue (warm tea, lamp, calm audio) at 5 PM."
    ],
    "koL": [
      "하루 한 번 창가나 야외에서 10분간 자연광을 받으며 휴식하세요.",
      "취침 8~10시간 전 카페인 컷오프를 지켜 겨울 수면의 질을 높이세요.",
      "오후 5시에 따뜻한 차·스탠드 조명 같은 포근한 전환 의식을 두세요."
    ],
    "zhT": "轻度季节性回落 — 锁定午间日光与下午五点暖光过渡",
    "zhD": "午间 10 分钟天光搭配傍晚温暖柔和的台灯，能让冬日夜晚从阴沉变成惬意治愈。",
    "zhS": "“清晨用明亮光线唤醒活力，黄昏用温暖台灯切换松弛。”",
    "zhL": [
      "每天安排一次靠窗或户外的 10 分钟自然光小憩。",
      "睡前 8–10 小时停止摄入咖啡因，守护深层冬眠。",
      "下午 5 点建立一个温暖过渡仪式（热茶、暖色台灯或舒缓音频）。"
    ],
    "jaT": "軽度の冬バテ傾向 — 昼の10分自然光と夕方5時の温かい照明切替を習慣に",
    "jaD": "昼の短い屋外光と夕方の暖色照明だけで、冬の夜は憂うつから心地よい時間へ変わります。",
    "jaS": "「朝は明るい光で目覚め、夕暮れは温かいランプで穏やかに切り替える。」",
    "jaL": [
      "1日1回、窓際や屋外で10分間の自然光ブレイクをとる。",
      "就寝8〜10時間前のカフェイン終了を守り深い睡眠を守る。",
      "午後5時に温かいお茶や間接照明など心地よい切替儀式を置く。"
    ],
    "deT": "Leichtes Wintertief — Mittagslicht und gemütlichen 17-Uhr-Übergang verankern",
    "deD": "Eine kurze Tageslichtpause mittags plus warmes Abendlicht verwandelt dunkle Winterabende von träge in wohlig.",
    "deS": "„Helle Morgen für Energie, warmes Abendlicht ab Dämmerung für Ruhe.“",
    "deL": [
      "Eine kurze Telefon- oder Kaffeepause am Fenster oder draußen verbringen.",
      "Koffein 8–10 Stunden vor dem Schlafen stoppen.",
      "Um 17 Uhr ein kleines Hygge-Signal setzen (warmer Tee, Lampe, ruhige Musik)."
    ],
    "frT": "Baisse saisonnière légère — Verrouillez la lumière de midi et une ambiance chaude à 17h",
    "frD": "Dix minutes de ciel à midi et une lumière tamisée le soir transforment la nuit précoce en moment réconfortant.",
    "frS": "« Lumière vive le matin pour l’énergie, lampe douce au crépuscule pour le calme. »",
    "frL": [
      "Prenez une pause de 10 minutes près d’une fenêtre ou dehors chaque jour.",
      "Arrêtez la caféine 8 à 10 heures avant le coucher.",
      "Créez un rituel cocooning à 17h (tisane, lampe chaude, musique douce)."
    ],
    "esT": "Bajón Estacional Leve — Fija Luz de Mediodía y Luz Cálida a las 17:00",
    "esD": "Una pausa breve bajo el cielo al mediodía más lámparas cálidas al atardecer vuelven acogedoras las tardes de invierno.",
    "esS": "\"Mañanas luminosas para energía, lámparas cálidas al caer la tarde para calma.\"",
    "esL": [
      "Haz una llamada o café cerca de una ventana soleada o caminando afuera.",
      "Corta la cafeína 8–10 horas antes de dormir para cuidar el sueño profundo.",
      "Agrega un ritual acogedor a las 17:00 (infusión tibia, lámpara suave, música tranquila)."
    ],
    "ptT": "Queda Sazonal Leve — Trave Luz de Meio-Dia e Abajures Quentes às 17h",
    "ptD": "Pequena pausa ao sol do meio-dia somada a iluminação acolhedora ao entardecer deixa a noite confortável em vez de pesada.",
    "ptS": "\"Manhãs claras para energia, luzes baixas e mornas ao pôr do sol para calma.\"",
    "ptL": [
      "Faça uma ligação ou café perto de janela ensolarada ou lá fora.",
      "Corte a cafeína 8–10 horas antes de dormir para proteger sono fundo.",
      "Crie um ritual aconchegante às 17h (chá quente, abajur, som calmo)."
    ]
  },
  "high": {
    "enT": "Steady Winter Rhythm — Strong Daylight & Sleep Anchors",
    "koT": "안정적인 겨울 생체리듬 — 빛과 수면 앵커가 잘 잡혀 있습니다",
    "enD": "Your winter habits keep mood and energy remarkably resilient through dark months.",
    "koD": "일조량이 적은 계절에도 빛과 수면 루틴으로 활력을 건강하게 지키고 있습니다.",
    "enS": "\"Winter asks for steadier light and gentler pacing—and I am honoring both.\"",
    "koS": "\"겨울은 더 꾸준한 아침 빛과 부드러운 호흡을 요구한다.\"",
    "enL": [
      "Keep your midday walk streak alive through January.",
      "Pair weekend mornings with warm light and movement.",
      "Notice if energy drops for 2+ weeks and check in with a healthcare pro if needed."
    ],
    "koL": [
      "1월에도 점심 10분 야외 걷기 루틴을 꾸준히 이어가세요.",
      "주말 아침에도 밝은 빛과 가벼운 스트레칭으로 시작하세요.",
      "무기력이 2주 이상 지속된다면 전문가 상담도 편안히 고려하세요."
    ],
    "zhT": "冬季节律稳健 — 光照与睡眠锚点保护极佳",
    "zhD": "即使在日照最短的月份，你的习惯也在稳稳托住情绪与精力。",
    "zhS": "“冬天需要更稳定的晨光与更柔和的节奏，我正在好好兼顾两者。”",
    "zhL": [
      "把午间 10 分钟散步记录延续到整个一月。",
      "周末早晨同样配合温暖光线和轻度拉伸。",
      "若低落情绪连续超过两周，也欢迎从容咨询专业人士。"
    ],
    "jaT": "安定した冬のリズム — 光と睡眠のアンカーがしっかり機能中",
    "jaD": "日照の短い季節でも、光と睡眠の習慣が気分と活力を健やかに支えています。",
    "jaS": "「冬は安定した朝の光と優しいペース配分を求める——両方うまく守れている。」",
    "jaL": [
      "昼の10分散歩ストリークを1月も継続する。",
      "休日の朝も明るい光と軽いストレッチで始める。",
      "だるさが2週間以上続く場合は専門家への相談も気軽に検討する。"
    ],
    "deT": "Stabiler Winter-Rhythmus — Starke Licht- und Schlafanker aktiv",
    "deD": "Deine Gewohnheiten halten Stimmung und Energie selbst durch die dunkelsten Monate erstaunlich stabil.",
    "deS": "„Der Winter braucht verlässliches Licht und sanfteres Tempo – beides respektiere ich.“",
    "deL": [
      "Den Mittagsspaziergang durch den gesamten Januar beibehalten.",
      "Wochenendmorgen mit Licht und leichter Bewegung starten.",
      "Bei anhaltender Erschöpfung über 2+ Wochen ruhig medizinischen Rat einholen."
    ],
    "frT": "Rythme hivernal solide — Vos repères de lumière et de sommeil tiennent bon",
    "frD": "Vos habitudes protègent remarquablement votre énergie et votre moral durant les mois sombres.",
    "frS": "« L’hiver demande une lumière régulière et un rythme plus doux, et j’honore les deux. »",
    "frL": [
      "Poursuivez votre marche de midi tout au long de janvier.",
      "Associez vos matins de week-end à la lumière et au mouvement doux.",
      "Si la baisse d’énergie dure plus de 2 semaines, consultez sereinement un professionnel."
    ],
    "esT": "Ritmo Invernal Estable — Buenas Anclas de Luz y Sueño",
    "esD": "Tus hábitos de luz y movimiento mantienen la energía notablemente estable en meses oscuros.",
    "esS": "\"El invierno pide luz firme y ritmo amable: estoy honrando ambos.\"",
    "esL": [
      "Mantén tu caminata de mediodía activa durante enero.",
      "Combina mañanas de fin de semana con luz natural y movimiento.",
      "Si el desánimo persiste 2+ semanas pese a buenos hábitos, consulta a un profesional."
    ],
    "ptT": "Ritmo Sazonal Firme — Boas Âncoras de Luz e Sono",
    "ptD": "Seus hábitos de luz e movimento sustentam energia e bom humor mesmo nos meses escuros.",
    "ptS": "\"Dias escuros pedem luz consistente e ritmo gentil — estou honrando os dois.\"",
    "ptL": [
      "Mantenha sua caminhada de meio-dia ativa durante janeiro.",
      "Junte manhãs de fim de semana com luz natural e movimento.",
      "Se o desânimo durar 2+ semanas apesar da luz, converse com um profissional de saúde."
    ]
  }
};
  var STORAGE_KEY = "dopabrain_winter_energy_2027_v1";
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
      window.gtag('event', "winter_energy_2027_complete", {
        tool_slug: "winter-solstice-circadian-energy-plan",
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
      var shareUrl = "https://dopabrain.com/portal/tools/winter-solstice-circadian-energy-plan.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
      }
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute();
      var lk = locKey();
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "winter-solstice-circadian-energy-plan",
        filename: "dopabrain-winter-solstice-circadian-energy-plan-card.png",
        badge: "2026–2027 WINTER WELLNESS • CIRCADIAN LIGHT & BLUE MONDAY ENERGY",
        headline: res.tier[lk + 'T'] || res.tier.enT,
        subtitle: t('meterLabel') + ': ' + res.pct + '%',
        metrics: [
          { label: 'Index', value: res.pct + '%' },
          { label: 'Mode', value: res.band.toUpperCase() }
        ],
        quote: res.tier[lk + 'S'] || res.tier.enS,
        accent: "#f59e0b",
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