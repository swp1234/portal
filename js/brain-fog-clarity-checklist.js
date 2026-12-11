/* Afternoon Brain Fog Clarity & Reset Checklist
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "Afternoon Brain Fog Clarity & Reset Checklist | DopaBrain",
    "metaDesc": "Re-reading the same sentence four times with heavy eyes? Audit the 5 most common non-medical triggers of daily brain fog—hydration, stale air, glucose swings, multitasking, and eye strain—for a crisp 15-minute reset.",
    "kicker": "COGNITIVE CLARITY • BRAIN FOG RESET CHECKLIST",
    "heroTitle": "Afternoon Brain Fog Clarity & Reset Checklist",
    "heroLead": "Re-reading the same sentence four times with heavy eyes? Audit the 5 most common non-medical triggers of daily brain fog—hydration, stale air, glucose swings, multitasking, and eye strain—for a crisp 15-minute reset.",
    "chip1": "5 Clarity Triggers",
    "chip2": "15-Min Reset",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • CHECK YOUR CURRENT BRAIN FOG TRIGGERS (1 = CLEAR, 5 = HEAVY FOG)",
    "step1Title": "Which physical or workspace drains are hitting you right now?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: The one clear task I want fresh mental energy for next (100% local):",
    "ctaBtn": "Generate My 15-Minute Clarity Protocol",
    "resultBadge": "STEP 2 • YOUR 15-MINUTE COGNITIVE CLARITY RESET",
    "noteTitle": "Next Clear-Head Target",
    "meterLabel": "Current Mental Clarity",
    "scriptTitle": "15-Minute Physical Reboot Cue",
    "stepsTitle": "3 Fast Evidence-Based Moves to Lift Daily Brain Fog",
    "stickyTitle": "Want to test your pattern-reasoning sharpness once the fog clears?",
    "stickySub": "Try the free visual Pattern & IQ Warmup",
    "stickyBtn": "Brain Check →",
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
    "title": "오후 브레인 포그(머리 멍함) 원인 점검 & 15분 리셋 | DopaBrain",
    "metaDesc": "같은 문장을 네 번 읽어도 머리에 안 들어오고 눈이 뻑뻑한가요? 탈수·환기 부족·혈당 스파이크·탭 과부하·안구 피로 등 5대 일상 원인을 점검하고 15분 만에 머리를 맑게 비우세요.",
    "kicker": "인지 명료도 · 브레인 포그 원인 점검 & 15분 리셋",
    "heroTitle": "오후 브레인 포그(머리 멍함) 원인 점검 & 15분 리셋",
    "heroLead": "같은 문장을 네 번 읽어도 머리에 안 들어오고 눈이 뻑뻑한가요? 탈수·환기 부족·혈당 스파이크·탭 과부하·안구 피로 등 5대 일상 원인을 점검하고 15분 만에 머리를 맑게 비우세요.",
    "chip1": "5대 멍함 원인",
    "chip2": "15분 명료 리셋",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 지금 머리가 멍해진 일상 요인 점검 (1 = 맑음, 5 = 매우 멍함)",
    "step1Title": "지금 이 순간 뇌를 가장 무겁게 누르고 있는 요인은?",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
    "inputLabel": "선택: 머리를 맑게 비운 뒤 바로 끝내고 싶은 핵심 작업 1가지 (100% 로컬):",
    "ctaBtn": "내 15분 브레인 포그 리셋 플랜 보기",
    "resultBadge": "2단계 • 15분 인지 명료도 회복 프로토콜",
    "noteTitle": "회복 후 집중할 단일 과제",
    "meterLabel": "현재 두뇌 명료도",
    "scriptTitle": "15분 물리적 리부트 실행 문구",
    "stepsTitle": "일상 브레인 포그를 빠르게 걷어내는 3단계",
    "stickyTitle": "머리가 맑아진 뒤 패턴 추론과 집중력을 가볍게 워밍업해 볼까요?",
    "stickySub": "무료 시각 패턴·IQ 퀴즈로 두뇌 예열하기",
    "stickyBtn": "두뇌 워밍업 →",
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
    "title": "午后脑雾排查与15分钟清醒重置清单 | DopaBrain",
    "heroTitle": "午后脑雾排查与15分钟清醒重置清单",
    "heroLead": "排查缺水、闷热、血糖骤降、多标签切换与眼疲劳，快速恢复清晰思维。",
    "metaDesc": "盯着同一句话读四遍还是昏沉？本地排查缺水、闷热、血糖波动、多标签切换与视疲劳5大日常脑雾诱因，生成15分钟清醒重置方案。",
    "kicker": "认知清明度 • 脑雾排查与重置清单",
    "chip1": "5大清明诱因",
    "chip2": "15分钟重置",
    "step1Badge": "第1步 • 检查当前脑雾诱因（1 = 清醒，5 = 沉重）",
    "step1Title": "此刻哪些身体或环境消耗正拖慢你的思维？",
    "inputLabel": "可选：恢复清醒后最想先推进的 1 件清晰任务（100% 本地）：",
    "ctaBtn": "生成我的 15 分钟清醒方案",
    "resultBadge": "第2步 • 你的 15 分钟认知重启方案",
    "noteTitle": "清醒后的首要目标",
    "meterLabel": "当前思维清明度",
    "scriptTitle": "15 分钟身体重启提示语",
    "stepsTitle": "快速驱散日常脑雾的 3 个动作",
    "stickyTitle": "头脑清醒后，想顺便热身一下图形推理专注力吗？",
    "stickySub": "体验免费视觉规律与智商热身测验",
    "stickyBtn": "大脑检测 →"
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
    "title": "午後のブレインフォグ原因チェック＆15分リセット | DopaBrain",
    "heroTitle": "午後のブレインフォグ原因チェック＆15分リセット",
    "heroLead": "水分・換気・血糖・タブ過多・眼精疲労の5要因を点検し思考をクリアにします。",
    "metaDesc": "同じ文を4回読んでも頭に入らない午後。水分不足・換気・血糖・タブ過多・眼精疲労の5要因を自己点検し15分で思考を整えます。",
    "kicker": "認知クリア度 • ブレインフォグ点検リスト",
    "chip1": "5つの要因",
    "chip2": "15分リセット",
    "step1Badge": "ステップ1 • 現在のブレインフォグ要因を確認（1 = 明晰、5 = かなり重い）",
    "step1Title": "いま思考の重さにつながっている生活・作業環境はどれですか？",
    "inputLabel": "任意：頭がすっきりした直後に進めたい1つの作業（100%ローカル）：",
    "ctaBtn": "15分クリア・リセット案を作成",
    "resultBadge": "ステップ2 • 15分認知リセットプロトコル",
    "noteTitle": "リセット後の集中ターゲット",
    "meterLabel": "現在の思考クリア度",
    "scriptTitle": "15分フィジカル・リブートの一言",
    "stepsTitle": "日常のブレインフォグを晴らす3ステップ",
    "stickyTitle": "頭がクリアになったらパターン思考を試してみませんか？",
    "stickySub": "無料の視覚パターン・IQウォームアップ",
    "stickyBtn": "脳チェック →"
  },
  "es": {
    "title": "Lista de Claridad Mental contra la Niebla Mental Vespertina | DopaBrain",
    "metaDesc": "¿Relees la misma frase cuatro veces con pesadez visual? Revisa 5 causas cotidianas de niebla mental — agua, aire viciado, glucosa, pestañas y vista — en 15 minutos.",
    "kicker": "CLARIDAD COGNITIVA • REINICIO DE NIEBLA MENTAL",
    "heroTitle": "Lista de Claridad para Despejar la Niebla Mental",
    "heroLead": "¿Relees la misma frase cuatro veces con ojos pesados? Audita 5 detonantes cotidianos — hidratación, aire viciado, picos de glucosa, multitarea y fatiga visual — en 15 minutos.",
    "chip1": "5 Detonantes de niebla",
    "chip2": "Reinicio en 15 min",
    "chip3": "100% Privado (local)",
    "step1Badge": "PASO 1 • MIDE TUS FACTORES DE NIEBLA MENTAL AHORA (1 = DESPEJADO, 5 = DENSA)",
    "step1Title": "¿Qué desgastes físicos o del entorno te están nublando ahora mismo?",
    "step1Sub": "Tus datos permanecen 100% privados en tu navegador local.",
    "inputLabel": "Opcional: La única tarea prioritaria para la que quiero recuperar claridad (100% local):",
    "ctaBtn": "Generar mi protocolo de claridad de 15 minutos",
    "resultBadge": "PASO 2 • TU REINICIO COGNITIVO DE 15 MINUTOS",
    "noteTitle": "Próximo objetivo con mente despejada",
    "meterLabel": "Nivel actual de claridad mental",
    "scriptTitle": "Guía rápida de reinicio físico en 15 minutos",
    "stepsTitle": "3 pasos rápidos con respaldo práctico para despejar la mente",
    "stickyTitle": "¿Quieres probar tu agilidad visual al despejar la niebla mental?",
    "stickySub": "Haz el reto visual gratuito de Patrones e IQ",
    "stickyBtn": "Prueba cognitiva →",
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
    "title": "Checklist de Clareza contra Névoa Mental à Tarde | DopaBrain",
    "metaDesc": "Relendo a mesma frase quatro vezes com os olhos pesados? Cheque 5 gatilhos diários da névoa mental — água, ar parado, glicose, abas e visão — para um reset em 15 minutos.",
    "kicker": "CLAREZA COGNITIVA • RESET DE NÉVOA MENTAL",
    "heroTitle": "Checklist de Clareza para Dissolver a Névoa Mental",
    "heroLead": "Relendo a mesma linha quatro vezes sem absorver nada? Audite 5 gatilhos não clínicos — hidratação, ar fechado, queda glicêmica, abas e visão — em 15 minutos.",
    "chip1": "5 Gatilhos de névoa",
    "chip2": "Reset de 15 min",
    "chip3": "100% Privado (local)",
    "step1Badge": "PASSO 1 • AVALIE SEUS SINAIS DE NÉVOA AGORA (1 = LÍMPIDO, 5 = DENSA)",
    "step1Title": "Quais desgastes físicos ou do ambiente estão travando seu foco agora?",
    "step1Sub": "Suas respostas ficam 100% locais no seu navegador.",
    "inputLabel": "Opcional: A tarefa principal para a qual quero recuperar clareza agora (100% local):",
    "ctaBtn": "Gerar meu protocolo de clareza de 15 min",
    "resultBadge": "PASSO 2 • SEU PROTOCOLO DE CLAREZA EM 15 MINUTOS",
    "noteTitle": "Próxima meta com a mente limpa",
    "meterLabel": "Clareza mental atual",
    "scriptTitle": "Comando físico rápido de 15 minutos",
    "stepsTitle": "3 ações rápidas para dissipar a névoa mental diária",
    "stickyTitle": "Quer testar sua nitidez lógica assim que a névoa baixar?",
    "stickySub": "Experimente o desafio visual gratuito de Padrões e QI",
    "stickyBtn": "Checar mente →",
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
    "title": "Brain-Fog Klarheits-Check & 15-Minuten-Reset | DopaBrain",
    "heroTitle": "Brain-Fog Klarheits-Check & 15-Minuten-Reset",
    "heroLead": "Prüfe Wasser, Luftqualität, Blutzucker und Bildschirmstress für klaren Kopf.",
    "metaDesc": "Denselben Satz viermal lesen mit schweren Augen? Prüfe 5 Alltags-Auslöser von Brain Fog – Wasser, Luft, Blutzucker, Tab-Flut, Augen – für einen 15-Minuten-Reset.",
    "kicker": "KOGNITIVE KLARHEIT • BRAIN-FOG-CHECKLISTE",
    "chip1": "5 Klarheits-Hebel",
    "chip2": "15-Min-Reset",
    "step1Badge": "SCHRITT 1 • BRAIN-FOG-AUSLÖSER PRÜFEN (1 = KLAR, 5 = STARKER NEBEL)",
    "step1Title": "Welche körperlichen oder Arbeitsplatz-Bremsen drücken gerade?",
    "inputLabel": "Optional: Eine klare Aufgabe für danach (100 % lokal):",
    "ctaBtn": "Meinen 15-Minuten-Klarheitsplan erstellen",
    "resultBadge": "SCHRITT 2 • DEIN 15-MINUTEN-KLARHEITS-RESET",
    "noteTitle": "Nächstes klares Fokus-Ziel",
    "meterLabel": "Aktuelle geistige Klarheit",
    "scriptTitle": "15-Minuten-Neustart-Cue",
    "stepsTitle": "3 schnelle Schritte gegen akuten Brain Fog",
    "stickyTitle": "Lust auf ein kurzes Muster-Warmup, sobald der Kopf klar ist?",
    "stickySub": "Kostenlosen Visuellen Muster- & IQ-Check testen",
    "stickyBtn": "Gehirn-Check →"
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
    "title": "Checklist Brouillard Mental & Reset Clarté 15 Min | DopaBrain",
    "heroTitle": "Checklist Brouillard Mental & Reset Clarté 15 Min",
    "heroLead": "Identifiez hydratation, air confiné et surcharge d’onglets pour retrouver un esprit vif.",
    "metaDesc": "Relire la même phrase quatre fois ? Vérifiez 5 déclencheurs quotidiens du brouillard mental — eau, air, glycémie, onglets, fatigue visuelle — pour un reset de 15 min.",
    "kicker": "CLARTÉ COGNITIVE • CHECKLIST BROUILLARD MENTAL",
    "chip1": "5 Leviers Clarté",
    "chip2": "Reset 15 Min",
    "step1Badge": "ÉTAPE 1 • ÉVALUEZ VOS FACTEURS DE BROUILLARD (1 = CLAIR, 5 = ÉPAIS)",
    "step1Title": "Quels freins physiques ou numériques pèsent sur votre esprit ?",
    "inputLabel": "Optionnel : L’unique tâche à reprendre avec l’esprit frais (100 % local) :",
    "ctaBtn": "Générer mon protocole clarté 15 min",
    "resultBadge": "ÉTAPE 2 • VOTRE RESET COGNITIF DE 15 MINUTES",
    "noteTitle": "Prochaine cible prioritaire",
    "meterLabel": "Clarté mentale actuelle",
    "scriptTitle": "Phrase de redémarrage physique 15 min",
    "stepsTitle": "3 gestes rapides pour lever le brouillard mental",
    "stickyTitle": "Envie de tester votre vivacité visuelle une fois l’esprit clair ?",
    "stickySub": "Essayez l’échauffement gratuit Logique & QI",
    "stickyBtn": "Test Cérébral →"
  },
  "ru": {
    "title": "Чек-лист ясности ума при «тумане в голове» | DopaBrain",
    "heroTitle": "Чек-лист ясности ума при «тумане в голове»",
    "heroLead": "Проверьте 5 частых причин затуманенности и верните ясность за 15 минут.",
    "back": "← Wellness Lab"
  },
  "hi": {
    "title": "ब्रेन फ़ॉग क्लैरिटी चेकलिस्ट और 15-मिनट रीसेट | DopaBrain",
    "heroTitle": "ब्रेन फ़ॉग क्लैरिटी चेकलिस्ट और 15-मिनट रीसेट",
    "heroLead": "पानी, हवा, शुगर और स्क्रीन थकान की जांच कर तुरंत मानसिक स्पष्टता पाएं।",
    "back": "← Wellness Lab"
  },
  "id": {
    "title": "Ceklis Kejernihan Brain Fog & Reset 15 Menit | DopaBrain",
    "heroTitle": "Ceklis Kejernihan Brain Fog & Reset 15 Menit",
    "heroLead": "Audit 5 pemicu otak berkabut (air, udara, tab, gula, mata) untuk fokus instan.",
    "back": "← Wellness Lab"
  },
  "tr": {
    "title": "Öğleden Sonra Beyin Sisi Netlik Kontrolü | DopaBrain",
    "heroTitle": "Öğleden Sonra Beyin Sisi Netlik Kontrolü",
    "heroLead": "Su, hava, ekran ve dikkat yorgunluğunu denetleyip 15 dakikada zihninizi açın.",
    "back": "← Wellness Lab"
  }
};

  var AXES = [
  {
    "id": "dehydration_drag",
    "en": "Mild Dehydration — Less than 2 glasses of plain water in the past 4 hours",
    "ko": "경미한 탈수 — 최근 4시간 동안 맹물을 2잔 미만 마심",
    "zh": "轻度缺水 — 过去4小时内喝纯水不足2杯",
    "ja": "軽度の水分不足 — 過去4時間で水をコップ2杯未満しか飲んでいない",
    "de": "Leichte Dehydrierung — Weniger als 2 Gläser Wasser in den letzten 4 Stunden",
    "fr": "Déshydratation légère — Moins de 2 verres d’eau pure depuis 4 heures",
    "es": "Deshidratación leve — Menos de 2 vasos de agua pura en las últimas 4 horas",
    "pt": "Desidratação leve — Menos de 2 copos de água pura nas últimas 4 horas"
  },
  {
    "id": "co2_stale_room",
    "en": "Stale Indoor Air — Sitting in a closed room with high CO₂ and zero daylight",
    "ko": "실내 환기 부족 — 닫힌 방에서 이산화탄소 축적·자연광 부족",
    "zh": "室内空气沉闷 — 长时间待在二氧化碳偏高、缺乏日光的密闭房间",
    "ja": "室内の換気不足 — 窓を閉め切りCO₂がこもって自然光が少ない環境",
    "de": "Verbrauchte Raumluft — Geschlossener Raum mit hohem CO₂ und wenig Tageslicht",
    "fr": "Air intérieur confiné — Pièce fermée, CO₂ élevé et manque de lumière du jour",
    "es": "Aire interior cargado — Horas en sala cerrada con CO₂ alto y poca luz natural",
    "pt": "Ar fechado no ambiente — Sala fechada com CO₂ acumulado e pouca luz natural"
  },
  {
    "id": "heavy_carb_crash",
    "en": "Post-Lunch Glucose Dip — Heavy refined-carb lunch followed by desk immobility",
    "ko": "식곤증·혈당 급락 — 정제 탄수화물 식사 후 바로 앉아 있음",
    "zh": "餐后血糖波动 — 精致碳水午餐后直接久坐不动",
    "ja": "食後の血糖スイング — 精製糖質の昼食後すぐデスクに座り続けている",
    "de": "Nachmittags-Blutzuckertief — Schwere Mittagsmahlzeit mit direktem Sitzen",
    "fr": "Creux glycémique post-repas — Déjeuner riche en sucres rapides puis immobilité",
    "es": "Bajón tras almuerzo pesado — Comida rica en harinas seguida de inmovilidad en silla",
    "pt": "Queda pós-almoço — Refeição pesada em carboidratos seguida de horas sentado"
  },
  {
    "id": "tab_switch_overload",
    "en": "Context-Switch Exhaustion — 20+ open tabs and nonstop Slack/email pings",
    "ko": "맥락 전환 과부하 — 20개 이상 탭과 끊임없는 메신저 알림",
    "zh": "上下文切换过载 — 开着20+标签页且消息提醒不断",
    "ja": "コンテキスト切替疲労 — 20個以上のタブと絶え間ない通知に晒されている",
    "de": "Kontextwechsel-Erschöpfung — 20+ offene Tabs und ständige Nachrichten-Pings",
    "fr": "Surcharge de contexte — 20+ onglets ouverts et notifications incessantes",
    "es": "Saturación por cambio de contexto — Más de 20 pestañas y alertas sin pausa",
    "pt": "Excesso de troca de abas — Mais de 20 abas abertas e notificações sem parar"
  },
  {
    "id": "near_screen_strain",
    "en": "Visual Tunnel Fatigue — Staring at a close screen 2+ hours without distant gaze",
    "ko": "근거리 안구 피로 — 2시간 넘게 먼 곳을 안 보고 모니터만 응시",
    "zh": "近距离视觉疲劳 — 连续盯近处屏幕超过2小时未远眺",
    "ja": "近距離の眼精疲労 — 2時間以上遠くを見ず画面だけを凝視している",
    "de": "Bildschirm-Tunnelblick — Über 2 Stunden Nahfokus ohne Blick in die Ferne",
    "fr": "Fatigue visuelle de près — Plus de 2 h d’écran sans regard au loin",
    "es": "Fatiga de visión cercana — Mirar una pantalla cerca 2+ horas sin mirar a lo lejos",
    "pt": "Fadiga de visão próxima — Ficar 2+ horas na tela sem olhar para o horizonte"
  }
];

  var TIERS = {
  "low": {
    "enT": "Heavy Fog Load — Step Away for a Full 15-Minute Sensory & Oxygen Reset",
    "koT": "브레인 포그 심함 — 지금 당장 15분 산소·수분·원거리 시선 리셋이 필요합니다",
    "enD": "Even 1–2% mild dehydration and indoor CO₂ buildup above 1,000 ppm measurably slow cognitive processing (Allen et al., Harvard Chan School). Pushing through with more coffee rarely helps as much as water, fresh air, and a 5-minute walk.",
    "koD": "하버드 보건대학원 연구에 따르면 실내 CO₂ 농도 상승과 1~2%의 가벼운 탈수만으로도 인지 처리 속도가 뚜렷이 저하됩니다. 커피를 추가하기보다 물 한 잔·환기·5분 걷기가 훨씬 빠릅니다.",
    "enS": "\"Close the extra tabs, drink a full glass of water, open a window, and walk 5 minutes before reading another word.\"",
    "koS": "\"불필요한 탭을 닫고 물 한 컵·창문 환기·5분 걷기를 끝낸 뒤에 다시 화면을 본다.\"",
    "enL": [
      "Drink 350–500ml cool water immediately (add a pinch of electrolytes if sweaty).",
      "Open a window or step outdoors for 5 minutes of brisk walking + distant horizon gaze.",
      "Close all non-essential tabs so only 1 single window greets you when you return."
    ],
    "koL": [
      "시원한 물 350~500ml를 지금 바로 천천히 마시세요.",
      "창문을 열어 환기하거나 5분간 바깥 공기를 마시며 먼 곳을 바라보세요.",
      "자리에 돌아왔을 때 작업 창 딱 1개만 남기고 나머지 탭은 모두 닫으세요."
    ],
    "zhT": "脑雾负荷较高 — 立即离开屏幕做一次 15 分钟氧气与感官重置",
    "jaT": "ブレインフォグ強め — 画面から離れ15分の酸素・水分・遠方視リセットを",
    "deT": "Starker Brain Fog — Jetzt 15 Minuten Sauerstoff-, Wasser- & Blick-Reset",
    "frT": "Brouillard mental intense — Faites une pause oxygène et regard de 15 min",
    "zhD": "研究显示，即使仅 1–2% 的轻度缺水或室内 CO₂ 超过 1,000 ppm 就会明显拖慢认知处理速度。硬喝咖啡往往不如喝水、开窗通风和步行 5 分钟有效。",
    "jaD": "研究ではわずか1〜2%の脱水やCO₂濃度上昇でも認知処理速度が大きく低下することが示されています。コーヒーを足すより水・換気・5分歩行が効果的です。",
    "deD": "Schon 1–2 % Dehydrierung und über 1.000 ppm CO₂ bremsen das Denken messbar (Harvard Chan School). Wasser, frische Luft und 5 Min Gehen schlagen jeden extra Kaffee.",
    "frD": "Une légère déshydratation (1–2 %) ou un air riche en CO₂ ralentissent nettement le traitement cognitif. Eau fraîche, aération et marche de 5 min valent mieux qu’un café de plus.",
    "zhS": "“先关掉多余标签页，喝满一杯水，开窗通风并步行 5 分钟，再回来读下一个字。”",
    "jaS": "「余計なタブを閉じ、コップ1杯の水を飲み、窓を開けて5分歩いてから画面に戻る。」",
    "deS": "„Überflüssige Tabs schließen, ein volles Glas Wasser trinken, Fenster öffnen und 5 Minuten gehen.“",
    "frS": "« Fermer les onglets inutiles, boire un grand verre d’eau, aérer et marcher 5 min avant de reprendre. »",
    "zhL": [
      "立刻喝下 350–500ml 凉水，为大脑补水。",
      "打开窗户或走到室外快走 5 分钟，同时远眺地平线放松眼肌。",
      "回到座位后关掉无关窗口，只保留 1 个单一工作界面。"
    ],
    "jaL": [
      "冷たい水を350〜500mlゆっくり飲み、水分を補いましょう。",
      "窓を開けるか外に出て5分ほど歩き、遠くの景色を見て目の緊張を緩めます。",
      "席に戻ったら作業ウィンドウを1つだけ残し、残りのタブは閉じます。"
    ],
    "deL": [
      "Sofort 350–500 ml kühles Wasser trinken.",
      "Fenster weit öffnen oder 5 Minuten zügig draußen gehen mit weitem Horizontblick.",
      "Zurück am Platz alle unnötigen Tabs schließen, bis nur 1 Fenster offen ist."
    ],
    "frL": [
      "Buvez immédiatement 350 à 500 ml d’eau fraîche.",
      "Ouvrez la fenêtre ou marchez 5 min dehors en portant le regard au loin.",
      "À votre retour, fermez les onglets superflus pour ne garder qu’une seule fenêtre."
    ],
    "esT": "Carga densa de niebla — Haz un reinicio de oxígeno y agua de 15 minutos",
    "esD": "Incluso un 1–2% de deshidratación y CO₂ interior por encima de 1.000 ppm reducen la velocidad mental (Allen et al., Harvard Chan School). Agua, aire fresco y caminar 5 minutos superan a otro café.",
    "esS": "\"Cierro pestañas sobrantes, bebo un vaso grande de agua, abro la ventana y camino 5 minutos antes de seguir leyendo.\"",
    "esL": [
      "Bebe 350–500 ml de agua fresca de inmediato.",
      "Abre una ventana o sal 5 minutos a caminar mirando un punto lejano.",
      "Cierra todas las pestañas sobrantes hasta dejar solo una ventana limpia."
    ],
    "ptT": "Névoa intensa — Faça um reset completo de oxigênio e água de 15 minutos",
    "ptD": "Mesmo 1–2% de desidratação e acúmulo de CO₂ acima de 1.000 ppm desaceleram o raciocínio (Allen et al., Harvard Chan School). Água, ar fresco e 5 min de caminhada ajudam mais que mais café.",
    "ptS": "\"Fecho abas extras, tomo um copo cheio de água, abro a janela e caminho 5 minutos antes de reler qualquer linha.\"",
    "ptL": [
      "Beba 350–500 ml de água fresca imediatamente.",
      "Abra uma janela ou dê uma volta de 5 minutos olhando para longe.",
      "Feche abas não essenciais até restar apenas 1 janela limpa."
    ]
  },
  "mid": {
    "enT": "Moderate Mental Haze — Run a 5-Minute Water + Horizon Break",
    "koT": "중간 수준 멍함 — 5분 수분 보충 + 창밖 시선 휴식으로 금방 맑아집니다",
    "enD": "Your brain is mildly fatigued from continuous screen focus. A brief 5-minute hydration and posture reset restores crisp thinking.",
    "koD": "연속 화면 응시로 인한 가벼운 피로입니다. 5분간 물 마시기·기지개·먼 곳 보기만으로도 집중이 빠르게 돌아옵니다.",
    "enS": "\"Hydrate, stand tall, look 20 feet away for 20 seconds, then resume one clean task.\"",
    "koS": "\"물 한 잔, 기지개, 6m 밖 20초 바라보기 후 단일 작업 재개.\"",
    "enL": [
      "Drink a full glass of water and stretch shoulders/neck.",
      "Apply the 20-20-20 eye rule looking out a window.",
      "Mute notifications for the next 45-minute clarity block."
    ],
    "koL": [
      "물 한 잔을 마시고 목과 어깨 긴장을 가볍게 풀어 주세요.",
      "창밖 먼 곳을 20초 이상 응시해 눈 근육을 이완하세요.",
      "이어지는 45분 동안 메신저 알림을 잠시 꺼 두세요."
    ],
    "zhT": "轻中度思维蒙雾 — 只需 5 分钟补水与远眺即可恢复",
    "jaT": "中程度のモヤモヤ — 5分の水分補給＋窓外の遠方視で素早く回復します",
    "deT": "Mittlerer Nebel — Kurze 5-Minuten-Wasser- & Weitblick-Pause genügt",
    "frT": "Légère brume mentale — 5 min d’eau et de regard au loin suffisent",
    "zhD": "你的大脑只是因持续盯屏而略显疲惫。花 5 分钟起身喝水、舒展肩颈并远眺，就能很快找回锐度。",
    "jaD": "連続した画面注視による軽い疲労です。5分間の水分補給・姿勢リセット・遠方視で思考のキレが戻ります。",
    "deD": "Leichte Ermüdung durch Dauerfokus am Bildschirm. 5 Minuten Trinken, Strecken und Weitblick bringen Frische zurück.",
    "frD": "Simple fatigue liée à l’écran continu. Cinq minutes d’hydratation, d’étirements et de regard lointain relancent vite la netteté.",
    "zhS": "“喝水、站直、远眺 6 米外 20 秒，然后只专注一件事。”",
    "jaS": "「水を一杯、背伸び、6m先を20秒見てから1タスクに戻る。」",
    "deS": "„Trinken, aufrichten, 20 Sekunden in die Ferne schauen, dann eine saubere Aufgabe.“",
    "frS": "« S’hydrater, se redresser, regarder à 6 mètres pendant 20 s, puis reprendre une seule tâche. »",
    "zhL": [
      "倒满一杯水喝完，轻柔活动颈部和双肩。",
      "执行 20-20-20 护眼法：看窗外 6 米外物体 20 秒以上。",
      "接下来的 45 分钟关闭即时消息弹窗。"
    ],
    "jaL": [
      "コップ1杯の水を飲み、首と肩をゆっくりほぐします。",
      "窓の外の遠い景色を20秒以上眺めて眼精疲労を和らげます。",
      "次の45分ブロックはチャット通知を一時オフにします。"
    ],
    "deL": [
      "Ein Glas Wasser trinken und Nacken sowie Schultern kurz dehnen.",
      "20-20-20-Regel anwenden und mindestens 20 Sekunden aus dem Fenster schauen.",
      "Benachrichtigungen für den nächsten 45-Minuten-Block stummschalten."
    ],
    "frL": [
      "Buvez un grand verre d’eau et relâchez nuque et épaules.",
      "Appliquez la règle 20-20-20 en fixant un point lointain par la fenêtre.",
      "Coupez les notifications pour les 45 prochaines minutes."
    ],
    "esT": "Bruma moderada — Haz una pausa de 5 minutos con agua y vista al horizonte",
    "esD": "Tu mente muestra fatiga leve por pantalla continua. Hidratarte y relajar cuello y enfoque visual devuelven nitidez enseguida.",
    "esS": "\"Agua, postura erguida, mirar lejos 20 segundos y volver a una sola tarea.\"",
    "esL": [
      "Toma un vaso lleno de agua y suelta hombros y cuello.",
      "Aplica la regla 20-20-20 mirando por una ventana.",
      "Silencia notificaciones durante los próximos 45 minutos."
    ],
    "ptT": "Neblina moderada — Pausa de 5 minutos com água e horizonte",
    "ptD": "Seu cérebro está levemente cansado de tela contínua. Hidratação e foco visual à distância restauram a nitidez.",
    "ptS": "\"Água, postura solta, 20 segundos olhando para longe e retorno a uma tarefa.\"",
    "ptL": [
      "Beba um copo de água e solte pescoço e ombros.",
      "Aplique a regra 20-20-20 olhando pela janela.",
      "Silencie notificações pelos próximos 45 minutos."
    ]
  },
  "high": {
    "enT": "Sharp Cognitive Clarity — Prime Window for Deep Thinking",
    "koT": "두뇌 명료도 최상 — 고난도 사고·창작 작업을 배치할 골든타임입니다",
    "enD": "Your hydration, oxygen, and attention are well aligned. Tackle your hardest analytical or creative work right now.",
    "koD": "수분·산소·주의력 상태가 아주 좋습니다. 오늘 가장 중요한 판단이나 창작 업무를 지금 처리하세요.",
    "enS": "\"Ride this clear window on my single highest-leverage problem.\"",
    "koS": "\"지금의 맑은 컨디션을 오늘 가장 중요한 과제 1개에 쓴다.\"",
    "enL": [
      "Protect this 60-minute window from routine admin emails.",
      "Keep water within reach to sustain clarity.",
      "Schedule a quick movement break after 90 minutes."
    ],
    "koL": [
      "이 60분 동안은 단순 행정 메일 답장을 뒤로 미루세요.",
      "책상 옆에 물을 두고 맑은 컨디션을 유지하세요.",
      "90분 집중 후 가벼운 움직임 휴식을 예약해 두세요."
    ],
    "zhT": "认知清明度极佳 — 正是深度思考与创作的黄金窗口",
    "jaT": "思考の明晰さ最良 — 高難度の分析・創作に最適なゴールデンタイムです",
    "deT": "Hohe kognitive Klarheit — Optimaler Moment für tiefes Denken",
    "frT": "Clarté cognitive optimale — Fenêtre idéale pour le travail exigeant",
    "zhD": "你的水分、空气与注意力都处于良好状态。趁现在推进今天最重要或最有挑战性的核心工作吧。",
    "jaD": "水分・酸素・注意力のコンディションが良好です。今日一番重要な思考や制作タスクを今すぐ進めましょう。",
    "deD": "Wasser, Sauerstoff und Aufmerksamkeit sind bestens ausgerichtet. Nutzen Sie dieses Fenster für komplexe Aufgaben.",
    "frD": "Hydratation, oxygène et attention sont alignés. Attaquez dès maintenant votre travail analytique ou créatif prioritaire.",
    "zhS": "“把这段清醒的黄金窗口留给今天撬动力最大的一个问题。”",
    "jaS": "「このクリアな時間帯を今日いちばん価値ある1課題に集中投資する。」",
    "deS": "„Dieses klare Zeitfenster gezielt für das wichtigste Problem des Tages nutzen.“",
    "frS": "« Consacrer cette plage de lucidité au problème le plus déterminant du jour. »",
    "zhL": [
      "先保护这 60 分钟不被琐碎邮件和行政杂务打断。",
      "手边放一杯水以维持稳定的清醒续航。",
      "专注 90 分钟后记得安排一次简短走动。"
    ],
    "jaL": [
      "この60分間は事務メールへの即レスを避け、コア作業を守ります。",
      "デスク横に水を置いて良いコンディションを保ちましょう。",
      "90分集中したら短いストレッチ休憩を予約しておきます。"
    ],
    "deL": [
      "Die nächsten 60 Minuten vor Routine-Mails schützen.",
      "Wasser in Griffweite halten, um das Niveau stabil zu halten.",
      "Nach 90 Minuten eine kurze Bewegungspause einplanen."
    ],
    "frL": [
      "Protégez ces 60 minutes des e-mails administratifs de routine.",
      "Gardez de l’eau à portée de main pour maintenir ce niveau.",
      "Prévoyez une courte pause active après 90 minutes."
    ],
    "esT": "Mente despejada — Ventana óptima para pensamiento profundo",
    "esD": "Tu hidratación, aireación y atención están alineadas. Aprovecha este tramo para tu trabajo analítico o creativo más exigente.",
    "esS": "\"Invierto esta hora lúcida en el problema de mayor impacto.\"",
    "esL": [
      "Protege estos 60 minutos de correos rutinarios.",
      "Ten agua a mano para sostener el nivel.",
      "Programa una breve pausa de movimiento a los 90 minutos."
    ],
    "ptT": "Clareza afiada — Janela ideal para foco profundo",
    "ptD": "Hidratação, oxigenação e atenção estão bem ajustadas. Ataque o desafio analítico mais importante agora.",
    "ptS": "\"Uso essa janela limpa no meu problema de maior impacto.\"",
    "ptL": [
      "Proteja estes 60 minutos de e-mails rotineiros.",
      "Mantenha água por perto para sustentar o ritmo.",
      "Agende uma breve pausa corporal em 90 minutos."
    ]
  }
};

  var STORAGE_KEY = "dopabrain_brain_fog_clarity_v1";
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
      window.gtag('event', "brain_fog_clarity_complete", {
        tool_slug: "brain-fog-clarity-checklist",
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
      var shareUrl = "https://dopabrain.com/portal/tools/brain-fog-clarity-checklist.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
      }
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute();
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "brain-fog-clarity-checklist",
        filename: 'dopabrain-brain-fog-clarity-checklist-card.png',
        badge: "COGNITIVE CLARITY • BRAIN FOG RESET CHECKLIST",
        headline: pickTier(res.tier, 'T'),
        subtitle: t('meterLabel') + ': ' + res.pct + '%',
        metrics: [
          { label: 'Index', value: res.pct + '%' },
          { label: 'Mode', value: res.band.toUpperCase() }
        ],
        quote: pickTier(res.tier, 'S'),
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
