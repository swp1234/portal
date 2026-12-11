/* ADHD Hyperfocus Exit & Smooth Transition Cue
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "ADHD Hyperfocus Exit & Smooth Transition Cue | DopaBrain",
    "metaDesc": "Locked into one rabbit hole for 4 hours—forgetting water, lunch, and bedtime—because stopping feels physically painful? Build a gentle 3-step breadcrumb exit ramp locally.",
    "kicker": "ADHD & NEURO-FOCUS • HYPERFOCUS EXIT & TASK-SWITCH CUE",
    "heroTitle": "ADHD Hyperfocus Exit & Smooth Transition Cue",
    "heroLead": "Locked into one rabbit hole for 4 hours—forgetting water, lunch, and bedtime—because stopping feels physically painful? Build a gentle 3-step breadcrumb exit ramp locally.",
    "chip1": "5 Lock-In Traps",
    "chip2": "3-Step Exit Ramp",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • CHECK YOUR HYPERFOCUS LOCK-IN SIGNALS (1 = FLEXIBLE, 5 = STUCK)",
    "step1Title": "What makes stepping away from intense focus hardest?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: My 1-line \"breadcrumb note\" so my brain trusts it can resume tomorrow (100% local):",
    "ctaBtn": "Build My Gentle Hyperfocus Exit Ramp",
    "resultBadge": "STEP 2 • YOUR PAIN-FREE HYPERFOCUS EXIT PROTOCOL",
    "noteTitle": "My Resume Breadcrumb Anchor",
    "meterLabel": "Transition Flexibility",
    "scriptTitle": "Gentle Transition Bridge Line",
    "stepsTitle": "3-Step Breadcrumb Ramp Out of Deep Hyperfocus",
    "stickyTitle": "Curious how your dopamine reward rhythm drives focus spikes?",
    "stickySub": "Take the free Dopamine Type Test next",
    "stickyBtn": "Dopamine Type →",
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
    "title": "ADHD 과몰입(하이퍼포커스) 부드러운 종료·전환 큐 설계기 | DopaBrain",
    "metaDesc": "한 가지에 4시간째 과몰입해 물·식사·취침까지 놓치면서도 멈추기가 고통스럽게 느껴지나요? 작업 맥락을 안전하게 저장하고 부드럽게 빠져나오는 3단계 전환 램프를 설계하세요.",
    "kicker": "ADHD 집중 전환 · 과몰입(하이퍼포커스) 부드러운 탈출 큐",
    "heroTitle": "ADHD 과몰입(하이퍼포커스) 부드러운 종료·전환 큐 설계기",
    "heroLead": "한 가지에 4시간째 과몰입해 물·식사·취침까지 놓치면서도 멈추기가 고통스럽게 느껴지나요? 작업 맥락을 안전하게 저장하고 부드럽게 빠져나오는 3단계 전환 램프를 설계하세요.",
    "chip1": "5가지 과몰입 함정",
    "chip2": "3단계 전환 램프",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 과몰입·작업 전환 어려움 점검 (1 = 유연, 5 = 멈추기 힘듦)",
    "step1Title": "몰입하던 작업에서 빠져나오기 가장 어렵게 만드는 이유는?",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
    "inputLabel": "선택: 내일 바로 이어갈 수 있게 남길 1줄 \"작업 맥락 메모\" (100% 로컬):",
    "ctaBtn": "내 부드러운 과몰입 종료·전환 램프 보기",
    "resultBadge": "2단계 • 자극 충돌 없는 과몰입 종료 프로토콜",
    "noteTitle": "내일 바로 이어갈 1줄 맥락 메모",
    "meterLabel": "작업 전환 유연성",
    "scriptTitle": "과몰입에서 몸을 부드럽게 떼어내는 전환 문구",
    "stepsTitle": "뇌 저항 없이 과몰입에서 나오는 3단계",
    "stickyTitle": "내 도파민 보상 리듬과 과몰입 패턴을 2분 테스트로 확인해 볼까요?",
    "stickySub": "무료 2분 도파민 유형 테스트 바로가기",
    "stickyBtn": "도파민 유형 →",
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
    "title": "ADHD过度专注温和退出与切换提示器 | DopaBrain",
    "heroTitle": "ADHD过度专注温和退出与切换提示器",
    "heroLead": "用1行断点备忘和5分钟着陆缓冲，轻松走出停不下来的过度专注。",
    "metaDesc": "一头扎进某件事4小时忘记喝水吃饭睡觉，一停下来就生理性难受？本地设计温柔的“1行断点+5分钟缓冲”过专注退出坡道。",
    "kicker": "ADHD 神经专注 • 过专注温柔退出与切换提示器",
    "chip1": "5大锁定陷阱",
    "chip2": "3步退出坡道",
    "step1Badge": "第1步 • 检查过度专注锁定信号（1 = 灵活，5 = 卡死难停）",
    "step1Title": "是什么让你在高度专注时最难抽身？",
    "inputLabel": "可选：留给明天的 1 行“断点备忘”，让大脑放心暂停（100% 本地）：",
    "ctaBtn": "生成我的温柔过专注退出坡道",
    "resultBadge": "第2步 • 无痛切换的过专注退出方案",
    "noteTitle": "我的续接断点备忘",
    "meterLabel": "任务切换灵活度",
    "scriptTitle": "温柔脱离过专注的过渡语",
    "stepsTitle": "温和走出深度过专注的 3 个面包屑步骤",
    "stickyTitle": "想测测你的多巴胺奖赏节奏如何驱动专注爆发吗？",
    "stickySub": "体验免费多巴胺类型测试",
    "stickyBtn": "多巴胺类型 →"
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
    "title": "ADHD過集中（ハイパーフォーカス）穏やか終了キュー | DopaBrain",
    "heroTitle": "ADHD過集中（ハイパーフォーカス）穏やか終了キュー",
    "heroLead": "止まれない過集中を1行の引き継ぎメモと5分着陸ランプで優しく切り替えます。",
    "metaDesc": "1つの作業に4時間過集中し水・食事・睡眠を忘れ、止まるのが苦痛に感じる時。1行メモと5分ランディングで優しく抜ける手順を作ります。",
    "kicker": "ADHD集中ケア • 過集中イグジット・キュー",
    "chip1": "5つのロック罠",
    "chip2": "3ステップ離脱",
    "step1Badge": "ステップ1 • 過集中ロックのサインを確認（1 = 柔軟、5 = 抜け出せない）",
    "step1Title": "強い集中状態から離れるのを一番難しくしている要因は？",
    "inputLabel": "任意：明日すぐ再開できるよう残す「1行引き継ぎメモ」（100%ローカル）：",
    "ctaBtn": "優しい過集中終了ランプを作る",
    "resultBadge": "ステップ2 • ストレスの少ない切り替えプロトコル",
    "noteTitle": "明日の再開ブックマーク",
    "meterLabel": "タスク切替の柔軟性",
    "scriptTitle": "過集中から体を離す移行フレーズ",
    "stepsTitle": "脳の抵抗なく過集中から降りる3ステップ",
    "stickyTitle": "自分のドーパミン報酬リズムと集中傾向を診断しませんか？",
    "stickySub": "無料のドーパミンタイプ診断へ",
    "stickyBtn": "ドーパミン診断 →"
  },
  "es": {
    "title": "Salida Suave del Hiperfoco TDAH y Señal de Transición | DopaBrain",
    "metaDesc": "¿Enganchado 4 horas en una madriguera olvidando agua, comida y sueño porque parar duele? Construye una rampa amable de salida en 3 pasos en tu navegador.",
    "kicker": "TDAH Y NEUROENFOQUE • SALIDA DE HIPERFOCO Y TRANSICIÓN",
    "heroTitle": "Guía para Salir del Hiperfoco TDAH sin Fricción",
    "heroLead": "¿Atrapado horas sin beber agua ni dormir porque detener el flujo frustra muchísimo? Crea una rampa amable de 3 pasos con nota de regreso.",
    "chip1": "5 Trampas de bloqueo",
    "chip2": "Rampa en 3 pasos",
    "chip3": "100% Privado (local)",
    "step1Badge": "PASO 1 • MIDE TU ENGANCHE EN HIPERFOCO (1 = FLEXIBLE, 5 = PEGADO)",
    "step1Title": "¿Qué hace más difícil soltar una sesión intensa de concentración?",
    "step1Sub": "Tus datos permanecen 100% privados en tu navegador local.",
    "inputLabel": "Opcional: Mi \"nota miga de pan\" en 1 línea para confiar en retomar mañana (100% local):",
    "ctaBtn": "Crear mi rampa amable de salida",
    "resultBadge": "PASO 2 • TU PROTOCOLO SIN DOLOR PARA SALIR DEL HIPERFOCO",
    "noteTitle": "Mi ancla de regreso (\"miga de pan\")",
    "meterLabel": "Flexibilidad de transición",
    "scriptTitle": "Frase puente amable para cerrar bloque",
    "stepsTitle": "3 pasos con \"migas de pan\" para salir del hiperfoco profundo",
    "stickyTitle": "¿Te intriga cómo tu ritmo de dopamina dispara estos picos de enfoque?",
    "stickySub": "Haz gratis el Test de Tipo de Dopamina",
    "stickyBtn": "Tipo de dopamina →",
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
    "title": "Rampa de Saída do Hiperfoco TDAH e Transição Suave | DopaBrain",
    "metaDesc": "Preso há 4 horas num assunto esquecendo água, almoço e sono porque parar parece doer? Monte localmente uma rampa gentil de saída em 3 passos.",
    "kicker": "TDAH & NEUROFOCO • SAÍDA DO HIPERFOCO E TRANSIÇÃO",
    "heroTitle": "Guia de Saída do Hiperfoco TDAH sem Atrito",
    "heroLead": "Preso horas seguidas esquecendo água e horário porque parar dá irritação imediata? Construa uma saída suave em 3 passos com nota de retomada.",
    "chip1": "5 Travas de imersão",
    "chip2": "Rampa em 3 passos",
    "chip3": "100% Privado (local)",
    "step1Badge": "PASSO 1 • MEÇA SEU TRAVAMENTO NO HIPERFOCO (1 = FLEXÍVEL, 5 = GRUDADO)",
    "step1Title": "O que torna mais difícil encerrar um bloco intenso de concentração?",
    "step1Sub": "Tudo fica 100% privado no navegador local.",
    "inputLabel": "Opcional: Minha nota curta de retomada (\"migalha\") para continuar amanhã sem perder o fio:",
    "ctaBtn": "Montar minha rampa suave de saída",
    "resultBadge": "PASSO 2 • SEU PROTOCOLO INDOLOR DE SAÍDA DO HIPERFOCO",
    "noteTitle": "Minha âncora de retorno (\"migalha\")",
    "meterLabel": "Flexibilidade de transição",
    "scriptTitle": "Frase ponte gentil de encerramento",
    "stepsTitle": "3 passos com nota de retorno para sair do hiperfoco fundo",
    "stickyTitle": "Quer descobrir como seu perfil de dopamina gera esses picos de imersão?",
    "stickySub": "Faça o Teste gratuito de Tipo de Dopamina",
    "stickyBtn": "Tipo de dopamina →",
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
    "title": "ADHS-Hyperfokus Sanfter Ausstiegs-Planer | DopaBrain",
    "heroTitle": "ADHS-Hyperfokus Sanfter Ausstiegs-Planer",
    "heroLead": "Beende tiefen Hyperfokus entspannt mit 1-Zeilen-Lesezeichen und 5-Min-Landerampe.",
    "metaDesc": "Vier Stunden im Tunnel ohne Wasser oder Mittagessen, weil Aufhören wehtut? Erstelle eine sanfte 3-Schritte-Ausstiegsrampe mit 1-Zeilen-Lesezeichen.",
    "kicker": "ADHS-FOKUS • HYPERFOKUS-AUSSTIEGS-CUE",
    "chip1": "5 Tunnel-Fallen",
    "chip2": "3-Schritte-Rampe",
    "step1Badge": "SCHRITT 1 • HYPERFOKUS-SIGNALE PRÜFEN (1 = FLEXIBEL, 5 = FESTGEFAHREN)",
    "step1Title": "Was macht das Aufhören bei intensivem Fokus so schwer?",
    "inputLabel": "Optional: Mein 1-Zeilen-Lesezeichen für morgen (100 % lokal):",
    "ctaBtn": "Meine sanfte Ausstiegsrampe bauen",
    "resultBadge": "SCHRITT 2 • DEIN SCHMERZFREIER AUSSTIEGS-PLAN",
    "noteTitle": "Mein Wiederaufnahme-Lesezeichen",
    "meterLabel": "Wechsel-Flexibilität",
    "scriptTitle": "Sanfter Übergangs-Cue",
    "stepsTitle": "3 Lesezeichen-Schritte aus dem tiefen Hyperfokus",
    "stickyTitle": "Neugierig, wie dein Dopamin-Typ Fokus-Spitzen steuert?",
    "stickySub": "Kostenlosen Dopamin-Typ-Test machen",
    "stickyBtn": "Dopamin-Typ →"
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
    "title": "Rampe de Sortie Douce d’Hyperfocus TDAH | DopaBrain",
    "heroTitle": "Rampe de Sortie Douce d’Hyperfocus TDAH",
    "heroLead": "Sortez de l’hyperfocus sans tension grâce au mémo reprise 1 ligne et palier 5 min.",
    "metaDesc": "Bloqué 4 h dans un sujet en oubliant eau et repas parce qu’arrêter est pénible ? Construisez une rampe douce en 3 étapes avec mémo de reprise.",
    "kicker": "TDAH & FOCUS • RAMPE DE SORTIE HYPERFOCUS",
    "chip1": "5 Pièges Verrou",
    "chip2": "Rampe 3 Étapes",
    "step1Badge": "ÉTAPE 1 • SIGNAUX DE VERROUILLAGE (1 = SOUPLE, 5 = BLOQUÉ)",
    "step1Title": "Qu’est-ce qui rend l’arrêt si difficile en plein hyperfocus ?",
    "inputLabel": "Optionnel : Mon mémo de reprise en 1 ligne pour demain (100 % local) :",
    "ctaBtn": "Créer ma rampe de sortie douce",
    "resultBadge": "ÉTAPE 2 • PROTOCOLE DE SORTIE SANS HEURT",
    "noteTitle": "Mon repère de reprise",
    "meterLabel": "Souplesse de transition",
    "scriptTitle": "Phrase pont de transition douce",
    "stepsTitle": "3 étapes pour quitter l’hyperfocus en douceur",
    "stickyTitle": "Envie de découvrir comment votre profil dopamine guide votre focus ?",
    "stickySub": "Faites le test gratuit Type de Dopamine",
    "stickyBtn": "Profil Dopamine →"
  },
  "ru": {
    "title": "Мягкий выход из гиперфокуса СДВГ | DopaBrain",
    "heroTitle": "Мягкий выход из гиперфокуса СДВГ",
    "heroLead": "Выходите из глубокого гиперфокуса без стресса с 1-строчной закладкой и 5-мин буфером.",
    "back": "← Wellness Lab"
  },
  "hi": {
    "title": "ADHD हाइपरफोकस सौम्य निकास क्यू | DopaBrain",
    "heroTitle": "ADHD हाइपरफोकस सौम्य निकास क्यू",
    "heroLead": "1-लाइन बुकमार्क और 5-मिनट रैंप के साथ हाइपरफोकस से सहजता से बाहर निकलें।",
    "back": "← Wellness Lab"
  },
  "id": {
    "title": "Panduan Keluar Lembut dari Hiperfokus ADHD | DopaBrain",
    "heroTitle": "Panduan Keluar Lembut dari Hiperfokus ADHD",
    "heroLead": "Keluar mulus dari hiperfokus dengan catatan 1 baris dan transisi 5 menit.",
    "back": "← Wellness Lab"
  },
  "tr": {
    "title": "DEHB Hiperodak Yumuşak Çıkış ve Geçiş Planı | DopaBrain",
    "heroTitle": "DEHB Hiperodak Yumuşak Çıkış ve Geçiş Planı",
    "heroLead": "1 satırlık devam notu ve 5 dakikalık iniş rampasıyla hiperodaktan rahatça çıkın.",
    "back": "← Wellness Lab"
  }
};

  var AXES = [
  {
    "id": "fear_losing_thread",
    "en": "Fear of Losing Mental Thread — Refusing to stop because \"if I pause I’ll forget everything\"",
    "ko": "흐름 증발 공포 — \"지금 멈추면 머릿속 구상이 다 날아갈 것 같아\" 못 끊음",
    "zh": "怕思路断掉的焦虑 — 担心“现在停下来明天全忘了”于是不敢关窗口",
    "ja": "思考喪失への恐れ — 「今止めたら頭の中の構想が全部消える」と離れられない",
    "de": "Angst vor Fadenverlust — „Wenn ich stoppe, vergesse ich alles wieder“",
    "fr": "Peur de perdre le fil — Refuser d’arrêter de peur d’oublier toute sa pensée",
    "es": "Miedo a perder el hilo — Negarte a parar porque \"si lo dejo ahora olvido todo\"",
    "pt": "Medo de perder o fio — Recusar parar achando \"se eu largar agora apaga tudo da mente\""
  },
  {
    "id": "body_signal_blind",
    "en": "Body-Cue Blindness — Missing hunger, thirst, posture ache, and bathroom cues for hours",
    "ko": "신체 신호 차단 — 배고픔·갈증·어깨 통증을 몇 시간째 알아차리지 못함",
    "zh": "屏蔽身体信号 — 几个小时没察觉饥饿、口渴、肩痛或去洗手间",
    "ja": "身体サインの遮断 — 空腹・喉の渇き・肩こり・トイレに何時間も気づかない",
    "de": "Körper-Blindheit — Hunger, Durst und Nackenschmerz stundenlang ausblenden",
    "fr": "Cécité aux signaux corporels — Oublier faim, soif, posture pendant des heures",
    "es": "Ceguera corporal — Ignorar sed, hambre, dolor postural o baño durante horas",
    "pt": "Cegueira aos sinais do corpo — Ignorar sede, fome e postura travada por horas"
  },
  {
    "id": "alarm_dismiss_reflex",
    "en": "Auto-Snoozing Alarms — Hitting dismiss on a timer without even looking up",
    "ko": "알람 자동 무시 — 타이머가 울려도 무의식적으로 끄고 계속함",
    "zh": "无意识划掉闹钟 — 定时器响了看都不看直接按掉继续干",
    "ja": "アラーム自動スヌーズ — タイマーを見ずに無意識で止めて作業を続行",
    "de": "Auto-Schlummern — Timer ohne Hinsehen sofort wegdrücken",
    "fr": "Arrêt réflexe des alarmes — Couper le minuteur sans même lever les yeux",
    "es": "Apagar alarmas en automático — Desactivar el aviso sin siquiera levantar la vista",
    "pt": "Desligar alarme no automático — Apertar soneca no relógio sem nem tirar o olho da tela"
  },
  {
    "id": "late_night_spiral",
    "en": "Midnight Rabbit Hole — Starting a \"quick fix\" at 11:30 PM and looking up at 2:30 AM",
    "ko": "심야 과몰입 — 밤 11시 반에 잠깐 손대다가 새벽 2시 반을 넘김",
    "zh": "深夜兔子洞 — 晚上 11 点半想“顺便调个小问题”结果干到凌晨两点半",
    "ja": "深夜の沼落ち — 23時半に「ちょっとだけ」と始めて気づけば深夜2時半",
    "de": "Mitternachts-Kaninchenbau — Um 23:30 „kurz was fixen“ und um 2:30 aufblicken",
    "fr": "Tunnel nocturne — « Juste 5 minutes » à 23 h 30 et relever la tête à 2 h 30",
    "es": "Madriguera nocturna — Empezar un \"ajuste rápido\" a las 23:30 y ver que son las 2:30 AM",
    "pt": "Toca da madrugada — Começar \"só um ajuste\" às 23h30 e olhar o relógio às 2h30"
  },
  {
    "id": "abrupt_stop_irritation",
    "en": "Abrupt Interruption Spike — Feeling sudden sharp frustration when pulled out cold",
    "ko": "급정지 짜증 — 갑자기 중단해야 할 때 예민함·짜증이 확 치솟음",
    "zh": "被打断后的急躁冲动 — 被硬生生拉出心流时感到猛然烦躁",
    "ja": "急停止のイライラ — 急に中断されると強い焦りや苛立ちが湧く",
    "de": "Abbruch-Gereiztheit — Plötzlicher Frust bei kaltem Herausreißen",
    "fr": "Irritation d’arrêt brutal — Frustration vive si l’on vous coupe d’un coup",
    "es": "Furia ante corte brusco — Sentir frustración intensa cuando alguien te interrumpe en seco",
    "pt": "Irritação com corte seco — Sentir explosão de estresse ao ser interrompido do nada"
  }
];

  var TIERS = {
  "low": {
    "enT": "Deep Lock-In — Use a 5-Min Warning Chime + 1-Line Breadcrumb Note + Physical Cue",
    "koT": "강한 과몰입 잠김 — 5분 예고음 + 1줄 맥락 저장 + 물리적 이동(물 한 잔)을 연결하세요",
    "enD": "ADHD executive-function research shows brains cling to hyperfocus because switching costs feel steep and working memory fears losing its thread. Writing a 1-line \"next exact step\" bookmark lets your brain let go safely.",
    "koD": "ADHD 실행기능 연구에 따르면 뇌가 과몰입을 놓지 못하는 핵심 이유는 \"작업 기억이 날아갈까 봐\" 생기는 전환 비용 때문입니다. 다음 1스텝을 1줄로 저장하면 뇌가 안심하고 손을 놓습니다.",
    "enS": "\"My exact next step is safely written down—pausing now protects tomorrow’s energy, not breaks my flow.\"",
    "koS": "\"다음에 할 첫 스텝은 메모에 안전히 저장했다. 지금 멈추는 건 흐름을 깨는 게 아니라 내일 체력을 지키는 일이다.\"",
    "enL": [
      "Set a 2-stage exit cue: a gentle 5-minute \"write your breadcrumb\" chime before the hard stop.",
      "Write 1 concrete sentence of where to resume (\"Next: edit section 2\"), then close the lid/tab.",
      "Pair exit with a sensory bridge: stand up, drink a full glass of water, and play 1 transition song."
    ],
    "koL": [
      "종료 5분 전 \"맥락 메모 쓰기\" 예고 알람과 실제 종료 알람 2단계를 두세요.",
      "내일 이어할 첫 문장 1줄(\"다음: 2번 항목 수정\")을 적은 뒤 화면을 닫으세요.",
      "일어서서 물 한 컵 마시기·전환 음악 1곡 틀기 같은 신체 전환 신호를 붙이세요."
    ],
    "zhT": "深度锁死倾向 — 搭配“5分钟预告铃 + 1行断点 + 起身喝水”组合离开",
    "jaT": "深い過集中ロック — 5分前チャイム＋1行メモ＋立って水を一杯で優しく脱出",
    "deT": "Tiefe Tunnel-Bindung — 5-Min-Vorwarnung + 1-Zeilen-Notiz + Wasser-Cue",
    "frT": "Verrouillage fort — Combiner rappel -5 min + mémo 1 ligne + eau",
    "zhD": "执行功能研究表明，大脑死抓过专注不放是因为担心丢失工作记忆上下文。提前写下一行“下次确切从哪一行继续”的书签，能立刻让大脑安心松手。",
    "jaD": "ADHDの実行機能研究では、過集中を手放せない最大の理由は「作業文脈の喪失不安」です。次の1手を1行メモに残すと脳が安心して離れられます。",
    "deD": "Forschung zu ADHS-Exekutivfunktionen zeigt: Das Gehirn hält fest, weil es Verlust des roten Fadens fürchtet. Ein 1-Zeilen-Lesezeichen senkt diesen Widerstand sofort.",
    "frD": "Les recherches sur le TDAH montrent que l’hyperfocus s’accroche par crainte de perdre le fil. Écrire en 1 ligne l’exact point de reprise rassure aussitôt le cerveau.",
    "zhS": "“下一精确步骤已安全写下——现在停下来是在保护明天的好精力，而不是破坏心流。”",
    "jaS": "「次の正確な一歩はメモに保存済み。今止めるのは流れを壊すことではなく明日の集中を守ること。」",
    "deS": "„Mein exakter nächster Schritt ist notiert – jetzt zu pausieren schützt meine Energie für morgen.“",
    "frS": "« Ma prochaine étape précise est notée : faire pause protège mon énergie de demain sans casser mon élan. »",
    "zhL": [
      "设置双段提示：结束前 5 分钟响起“写断点备忘”预告铃，再响硬终止铃。",
      "写 1 句具体续接坐标（例如“下次：修改第 2 节”），然后立刻合盖或关标签。",
      "用感官桥梁切换状态：站起身喝一大杯水，并放一首固定的过渡音乐。"
    ],
    "jaL": [
      "終了5分前の「引き継ぎメモ予告」と本終了の2段階タイマーを設定します。",
      "再開地点を1行（「次：第2章を編集」）書いてから画面・タブを閉じます。",
      "立ち上がって水を一杯飲み、切り替え用の曲を1曲流して体から切り替えます。"
    ],
    "deL": [
      "Zweistufigen Timer stellen: 5 Minuten vorher Hinweis „Lesezeichen schreiben“.",
      "Einen konkreten Satz notieren („Weiter bei: Abschnitt 2“), dann Deckel schließen.",
      "Aufstehen, ein volles Glas Wasser trinken und einen Übergangs-Song abspielen."
    ],
    "frL": [
      "Réglez une pré-alarme 5 min avant la fin dédiée uniquement au mémo de reprise.",
      "Écrivez 1 phrase exacte (« Ensuite : revoir section 2 »), puis fermez l’onglet.",
      "Levez-vous, buvez un grand verre d’eau et lancez une musique de transition."
    ],
    "esT": "Inmersión profunda — Aviso a -5 min + nota de regreso en 1 línea + puente físico",
    "esD": "La investigación en función ejecutiva TDAH muestra que el cerebro se aferra al hiperfoco por alto costo de cambio y temor a perder el contexto. Dejar escrita la línea exacta donde seguir tranquiliza la mente.",
    "esS": "\"Mi próximo paso exacto ya quedó guardado por escrito: parar ahora cuida mi energía de mañana, no rompe mi flujo.\"",
    "esL": [
      "Usa doble aviso: una campana suave 5 minutos antes para escribir tu nota de regreso antes del cierre final.",
      "Anota 1 frase concreta (\"Siguiente: editar párrafo 2\") y cierra la tapa o pestaña.",
      "Une la salida a un cambio físico: ponte de pie, bebe un vaso lleno de agua y pon 1 canción puente."
    ],
    "ptT": "Imersão travada — Use alerta -5 min + nota curta de retomada + ponte física",
    "ptD": "Pesquisas de função executiva no TDAH mostram que o cérebro gruda no hiperfoco pelo alto custo de troca e medo de perder o contexto. Escrever a linha exata de retorno libera o freio.",
    "ptS": "\"Meu próximo passo exato já está salvo por escrito — parar agora protege minha energia de amanhã, não quebra meu ritmo.\"",
    "ptL": [
      "Configure alerta duplo: um aviso leve 5 minutos antes para anotar sua retomada antes da parada total.",
      "Escreva 1 frase concreta de onde voltar (\"Próximo: revisar seção 2\") e feche o notebook ou aba.",
      "Cole a saída a um gesto sensorial: levante, tome um copo cheio de água e toque 1 música de transição."
    ]
  },
  "mid": {
    "enT": "Moderate Stickiness — Add a Visible Water Bottle & 5-Min Exit Bookmark",
    "koT": "중간 전환 마찰 — 5분 전 북마크 메모와 물리적 휴식 큐만 더하면 부드러워집니다",
    "enD": "Your focus is a genuine superpower; adding a 5-minute landing runway keeps it sustainable.",
    "koD": "깊은 집중력은 큰 강점입니다. 5분 착륙 활주로만 붙이면 탈진 없이 오래 유지할 수 있습니다.",
    "enS": "\"Write the breadcrumb, drink water, step away smoothly.\"",
    "koS": "\"맥락 1줄 저장, 물 한 잔, 부드러운 착륙.\"",
    "enL": [
      "Place water within reach and stand every 90 minutes.",
      "Avoid opening new rabbit-hole tabs after 10 PM.",
      "Tell loved ones you need a 5-minute landing cue before switching."
    ],
    "koL": [
      "90분마다 자리에서 일어나 물 한 잔 마시는 앵커를 두세요.",
      "밤 10시 이후에는 새로운 탐구 탭을 열지 않는 경계를 두세요.",
      "가족·동료에게 전환 5분 전 미리 알려 달라고 부탁해 두세요."
    ],
    "zhT": "中等粘滞度 — 备好水杯与 5 分钟退出书签即可平稳降落",
    "jaT": "中程度の粘り — 水ボトルと5分前のしおりメモでスムーズに着地できます",
    "deT": "Mittlere Haftung — Sichtbares Wasser & 5-Min-Ausstiegs-Lesezeichen",
    "frT": "Adhérence modérée — Verre d’eau visible et mémo à -5 min suffisent",
    "zhD": "深度投入是你的优势，只需加一段 5 分钟“着陆滑行道”，就能可持续地发挥而不会透支。",
    "jaD": "深い集中力は大きな強みです。終了5分前の着陸ランウェイを足すだけで燃え尽きず続けられます。",
    "deD": "Ihr tiefer Fokus ist eine echte Stärke – mit einer 5-Minuten-Landebahn bleibt er langfristig gesund.",
    "frD": "Votre concentration intense est un atout précieux : ajoutez 5 min d’atterrissage pour rester durable.",
    "zhS": "“记下断点，喝口水，平缓落地。”",
    "jaS": "「しおりを書き、水を飲み、穏やかに着地。」",
    "deS": "„Lesezeichen schreiben, Wasser trinken, sanft aussteigen.“",
    "frS": "« Mémo noté, verre d’eau bu, atterrissage en douceur. »",
    "zhL": [
      "在手边放一个显眼水杯，每 90 分钟起身喝水一次。",
      "晚上 10 点后约定不再点开全新的探索分支标签。",
      "提前请家人或室友在需要切换前 5 分钟先轻声预告你。"
    ],
    "jaL": [
      "手元に水を置き、90分ごとに立ち上がるきっかけにします。",
      "夜22時以降は新しい調べ物のタブを開かない境界を決めます。",
      "周囲に「切り替えの5分前に一声かけて」とお願いしておきます。"
    ],
    "deL": [
      "Wasser in Griffweite stellen und alle 90 Minuten kurz aufstehen.",
      "Nach 22 Uhr keine neuen Recherche-Kaninchenbauten mehr öffnen.",
      "Angehörige bitten, 5 Minuten vor einem Wechsel kurz Bescheid zu geben."
    ],
    "frL": [
      "Gardez de l’eau près de vous et levez-vous toutes les 90 minutes.",
      "Évitez d’ouvrir de nouveaux sujets d’exploration après 22 h.",
      "Demandez à vos proches un préavis de 5 min avant une interruption."
    ],
    "esT": "Adherencia moderada — Deja botella visible y marcador de cierre en 5 min",
    "esD": "Tu capacidad de enfoque es un talento real; sumar 5 minutos de aterrizaje la vuelve sostenible.",
    "esS": "\"Escribo la miga de pan, bebo agua y me levanto suave.\"",
    "esL": [
      "Deja agua a mano y ponte de pie cada 90 minutos.",
      "Evita abrir pestañas o problemas nuevos tras las 22:00.",
      "Pide en casa avisos con 5 minutos de antelación antes de cambiar de actividad."
    ],
    "ptT": "Grude moderado — Garrafa d’água visível e pista de pouso de 5 minutos",
    "ptD": "Seu foco intenso é um grande trunfo; 5 minutos de desaceleração mantêm tudo sustentável.",
    "ptS": "\"Anoto onde parei, bebo água e levanto com calma.\"",
    "ptL": [
      "Mantenha água por perto e levante a cada 90 minutos.",
      "Evite abrir tópicos ou abas novas após as 22h.",
      "Combine com quem mora com você um aviso de 5 min antes de interromper."
    ]
  },
  "high": {
    "enT": "Balanced Deep Focus — Strong Flow With Healthy Exit Ramps",
    "koT": "균형 잡힌 딥포커스 — 몰입과 휴식 전환을 건강하게 조절 중입니다",
    "enD": "You harness intense concentration while still honoring body cues and rest.",
    "koD": "깊은 몰입의 장점을 누리면서도 신체 신호와 전환 리듬을 잘 지키고 있습니다.",
    "enS": "\"Deep focus shines brightest when paired with gentle recovery.\"",
    "koS": "\"깊은 몰입은 부드러운 회복과 짝을 이룰 때 가장 오래 빛난다.\"",
    "enL": [
      "Keep using breadcrumb notes at the end of creative sprints.",
      "Protect evening wind-down times.",
      "Enjoy guilt-free rest after focused blocks."
    ],
    "koL": [
      "집중 세션 끝에 1줄 맥락 남기기 습관을 유지하세요.",
      "저녁 마무리 시간 경계를 계속 지켜 주세요.",
      "몰입 뒤에는 죄책감 없이 온전히 쉬세요."
    ],
    "zhT": "平衡的高效专注 — 兼顾心流爆发与健康切换节奏",
    "jaT": "バランスの良い過集中活用 — 高い没入感と休憩切替を両立中",
    "deT": "Ausbalancierter Deep Focus — Starker Flow mit gesunden Ausstiegen",
    "frT": "Focus profond équilibré — Flow solide avec sorties saines",
    "zhD": "你在享受深度心流的同时，依然很好地照料着身体需求与作息边界。",
    "jaD": "高い集中力のメリットを活かしながら、身体のサインと休息リズムもしっかり守れています。",
    "deD": "Sie nutzen tiefe Konzentration produktiv und achten dennoch auf Körpersignale und Pausen.",
    "frD": "Vous profitez d’une grande concentration tout en respectant vos signaux corporels.",
    "zhS": "“当深度专注配上温柔恢复，它才能发挥最大威力。”",
    "jaS": "「深い集中は穏やかな回復と組んでこそ長く輝く。」",
    "deS": "„Tiefer Fokus entfaltet seine beste Kraft im Wechsel mit echter Erholung.“",
    "frS": "« L’hyperfocus brille durablement lorsqu’il s’accompagne d’une vraie récupération. »",
    "zhL": [
      "继续保持每次冲刺末尾写 1 行断点备忘的好习惯。",
      "守住晚间的放松收工边界。",
      "完成高专注块后，毫无负罪感地彻底休息。"
    ],
    "jaL": [
      "作業ブロック終わりの1行メモ習慣をそのまま続けましょう。",
      "夜のクールダウン時刻の境界を守り続けましょう。",
      "集中の後は罪悪感なくしっかり休んでください。"
    ],
    "deL": [
      "Weiterhin am Sprint-Ende ein 1-Zeilen-Lesezeichen hinterlassen.",
      "Abendliche Abschaltzeiten konsequent schützen.",
      "Nach Fokusblöcken ohne schlechtes Gewissen pausieren."
    ],
    "frL": [
      "Conservez votre mémo 1 ligne à la fin de chaque sprint créatif.",
      "Protégez vos horaires de décompression du soir.",
      "Profitez de pauses sans culpabilité après chaque bloc intense."
    ],
    "esT": "Enfoque profundo equilibrado — Flujo fuerte con salidas sanas",
    "esD": "Aprovechas concentración intensa respetando hambre, agua y descanso.",
    "esS": "\"El enfoque profundo brilla más cuando convive con descansos amables.\"",
    "esL": [
      "Sigue usando notas de retorno al cerrar bloques creativos.",
      "Protege tus horas nocturnas de desconexión.",
      "Disfruta tu descanso sin culpa tras terminar."
    ],
    "ptT": "Hiperfoco equilibrado — Fluxo intenso com boas saídas",
    "ptD": "Você aproveita concentração profunda sem ignorar fome, sede ou sono.",
    "ptS": "\"Foco fundo rende muito mais quando caminha com descanso.\"",
    "ptL": [
      "Continue deixando notas de retomada ao fim de blocos criativos.",
      "Proteja seu horário de desaceleração à noite.",
      "Descanse sem culpa após entregas focadas."
    ]
  }
};

  var STORAGE_KEY = "dopabrain_hyperfocus_exit_v1";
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
      window.gtag('event', "hyperfocus_exit_cue_complete", {
        tool_slug: "hyperfocus-exit-transition-cue",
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
      var shareUrl = "https://dopabrain.com/portal/tools/hyperfocus-exit-transition-cue.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
      }
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute();
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "hyperfocus-exit-transition-cue",
        filename: 'dopabrain-hyperfocus-exit-transition-cue-card.png',
        badge: "ADHD & NEURO-FOCUS • HYPERFOCUS EXIT & TASK-SWITCH CUE",
        headline: pickTier(res.tier, 'T'),
        subtitle: t('meterLabel') + ': ' + res.pct + '%',
        metrics: [
          { label: 'Index', value: res.pct + '%' },
          { label: 'Mode', value: res.band.toUpperCase() }
        ],
        quote: pickTier(res.tier, 'S'),
        accent: "#8b5cf6",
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
