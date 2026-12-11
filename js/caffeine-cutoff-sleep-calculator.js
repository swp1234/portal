/* Caffeine Half-Life Cutoff & Deep Sleep Planner
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "Caffeine Half-Life Cutoff & Deep Sleep Planner | DopaBrain",
    "metaDesc": "Falling asleep fine after a 4 PM latte yet waking up strangely unrefreshed? Audit 5 hidden caffeine-sleep friction patterns locally and lock in a deep-sleep-safe cutoff window.",
    "kicker": "SLEEP SCIENCE • CAFFEINE HALF-LIFE & CUTOFF PLANNER",
    "heroTitle": "Caffeine Half-Life Cutoff & Deep Sleep Planner",
    "heroLead": "Falling asleep fine after a 4 PM latte yet waking up strangely unrefreshed? Audit 5 hidden caffeine-sleep friction patterns locally and lock in a deep-sleep-safe cutoff window.",
    "chip1": "5 Caffeine Traps",
    "chip2": "Half-Life Rule",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • CHECK YOUR DAILY CAFFEINE & SLEEP PATTERNS (1 = CLEAN, 5 = HIGH IMPACT)",
    "step1Title": "How might lingering adenosine blockers be thinning your deep sleep?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: My target bedtime & planned last-coffee cutoff (100% local):",
    "ctaBtn": "Build My Deep-Sleep Caffeine Protocol",
    "resultBadge": "STEP 2 • YOUR DEEP-SLEEP CAFFEINE TIMING PROTOCOL",
    "noteTitle": "My Personal Cutoff Anchor",
    "meterLabel": "Deep-Sleep Caffeine Safety",
    "scriptTitle": "Afternoon Swap Cue",
    "stepsTitle": "3 Evidence-Based Caffeine Rules for Deeper Sleep & Brighter Mornings",
    "stickyTitle": "Ready to protect tonight’s slow-wave deep sleep?",
    "stickySub": "Open the free Rain & Brown Noise Mixer",
    "stickyBtn": "Sleep Sounds →",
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
    "title": "카페인 반감기 컷오프 & 깊은 수면 보호 플래너 | DopaBrain",
    "metaDesc": "오후 4시에 라떼를 마셔도 잠은 드는데 아침에 개운하지 않나요? 카페인 반감기와 5가지 수면 방해 패턴을 점검하고 깊은 수면(서파수면)을 지키는 나만의 컷오프 시간을 설계하세요.",
    "kicker": "수면 과학 · 카페인 반감기 컷오프 & 깊은 수면 설계기",
    "heroTitle": "카페인 반감기 컷오프 & 깊은 수면 보호 플래너",
    "heroLead": "오후 4시에 라떼를 마셔도 잠은 드는데 아침에 개운하지 않나요? 카페인 반감기와 5가지 수면 방해 패턴을 점검하고 깊은 수면(서파수면)을 지키는 나만의 컷오프 시간을 설계하세요.",
    "chip1": "5가지 카페인 함정",
    "chip2": "반감기 컷오프 룰",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 카페인 섭취와 수면 질 패턴 점검 (1 = 영향 적음, 5 = 수면 방해 큼)",
    "step1Title": "잔류 카페인이 밤의 깊은 수면을 방해하고 있을 가능성이 높은 습관은?",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
    "inputLabel": "선택: 목표 취침 시각 & 마지막 커피 컷오프 시간 (100% 로컬):",
    "ctaBtn": "내 카페인 컷오프 수면 보호 플랜 보기",
    "resultBadge": "2단계 • 깊은 수면을 지키는 카페인 타이밍 프로토콜",
    "noteTitle": "나의 카페인 컷오프 약속",
    "meterLabel": "깊은 수면 카페인 안전도",
    "scriptTitle": "오후 음료 전환 문구",
    "stepsTitle": "깊은 수면과 개운한 아침을 위한 3가지 카페인 원칙",
    "stickyTitle": "오늘 밤 깊은 수면을 지킬 잔잔한 수면 사운드를 함께 준비할까요?",
    "stickySub": "무료 빗소리·브라운 노이즈 수면 믹서 열기",
    "stickyBtn": "수면 사운드 →",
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
    "title": "咖啡因半衰期截止时间与深睡规划器 | DopaBrain",
    "heroTitle": "咖啡因半衰期截止时间与深睡规划器",
    "heroLead": "排查隐藏咖啡因陷阱，锁定保护夜间深睡的最后饮用时间。",
    "metaDesc": "下午4点喝了拿铁晚上照样睡得着，早晨醒来却莫名疲惫？本地排查5种咖啡因干扰深睡模式，锁定深睡安全的每日停杯时段。",
    "kicker": "睡眠科学 • 咖啡因半衰期与深睡截止时间",
    "chip1": "5大咖啡因陷阱",
    "chip2": "半衰期停杯法则",
    "step1Badge": "第1步 • 检查日常咖啡因与睡眠匹配度（1 = 影响微弱，5 = 明显干扰）",
    "step1Title": "夜间深度睡眠最可能正在被哪种残留习惯悄悄变薄？",
    "inputLabel": "可选：我的目标入睡时间与计划最后一杯咖啡截止时刻（100% 本地）：",
    "ctaBtn": "生成我的深睡咖啡因保护方案",
    "resultBadge": "第2步 • 你的深睡咖啡因时机方案",
    "noteTitle": "我的每日停杯锚点",
    "meterLabel": "深睡咖啡因安全度",
    "scriptTitle": "下午无咖啡因饮品替换提示",
    "stepsTitle": "换来更深睡眠与清爽清晨的 3 条咖啡因法则",
    "stickyTitle": "准备好守护今晚的慢波深睡了吗？",
    "stickySub": "打开免费雨声与布朗噪音混音器",
    "stickyBtn": "助眠声景 →"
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
    "title": "カフェイン半減期カットオフ＆深睡眠プランナー | DopaBrain",
    "heroTitle": "カフェイン半減期カットオフ＆深睡眠プランナー",
    "heroLead": "午後カフェインの隠れ影響を点検し、深い睡眠を守る最終時刻を設計します。",
    "metaDesc": "16時のラテでも眠れるのに朝だるい理由。カフェイン半減期と5つの睡眠摩擦パターンを点検し、深い睡眠（徐波睡眠）を守る最終時刻を設計。",
    "kicker": "睡眠科学 • カフェイン半減期カットオフ",
    "chip1": "5つのカフェイン罠",
    "chip2": "半減期ルール",
    "step1Badge": "ステップ1 • 日常のカフェインと睡眠パターンを確認（1 = 影響小、5 = 影響大）",
    "step1Title": "夜間の深い睡眠を静かに削っている可能性が高い習慣はどれですか？",
    "inputLabel": "任意：目標就寝時刻＆最後のカフェイン制限時刻（100%ローカル）：",
    "ctaBtn": "深睡眠を守るカフェイン計画を作成",
    "resultBadge": "ステップ2 • 深い睡眠を守るタイミングプロトコル",
    "noteTitle": "マイ・カットオフ宣言",
    "meterLabel": "深睡眠カフェイン安全度",
    "scriptTitle": "午後の切り替えドリンク・キュー",
    "stepsTitle": "深い睡眠と爽快な朝のための3原則",
    "stickyTitle": "今夜の徐波睡眠を守る穏やかな環境音を流しますか？",
    "stickySub": "無料の雨音・ブラウンノイズミキサーを開く",
    "stickyBtn": "睡眠サウンド →"
  },
  "es": {
    "title": "Hora Límite de Cafeína y Plan de Sueño Profundo | DopaBrain",
    "metaDesc": "¿Te duermes sin problema tras un café a las 16:00 pero despiertas poco descansado? Revisa 5 hábitos ocultos con la cafeína y fija tu ventana segura de sueño profundo.",
    "kicker": "CIENCIA DEL SUEÑO • VIDA MEDIA DE LA CAFEÍNA Y HORA LÍMITE",
    "heroTitle": "Calculadora de Corte de Cafeína y Sueño Profundo",
    "heroLead": "¿Te duermes rápido tras un café a media tarde pero amaneces espeso? Audita 5 trampas ocultas de cafeína en tu navegador y protege tu fase de sueño profundo.",
    "chip1": "5 Trampas de cafeína",
    "chip2": "Regla de vida media",
    "chip3": "100% Privado (local)",
    "step1Badge": "PASO 1 • REVISA TUS HÁBITOS DIARIOS DE CAFEÍNA (1 = LIMPIO, 5 = ALTO IMPACTO)",
    "step1Title": "¿Cómo podría la cafeína residual estar adelgazando tu sueño profundo?",
    "step1Sub": "Todo permanece 100% privado en tu navegador local.",
    "inputLabel": "Opcional: Mi hora ideal de dormir y mi límite para el último café (100% local):",
    "ctaBtn": "Calcular mi protocolo de cafeína y sueño",
    "resultBadge": "PASO 2 • TU PROTOCOLO DE HORARIO DE CAFEÍNA",
    "noteTitle": "Mi ancla personal de hora límite",
    "meterLabel": "Protección del sueño profundo",
    "scriptTitle": "Alternativa práctica para la tarde",
    "stepsTitle": "3 reglas con respaldo científico para dormir más profundo",
    "stickyTitle": "¿Listo para cuidar el sueño de ondas lentas de esta noche?",
    "stickySub": "Abre el mezclador gratuito de Lluvia y Ruido Marrón",
    "stickyBtn": "Sonidos para dormir →",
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
    "title": "Horário de Corte da Cafeína e Plano de Sono Profundo | DopaBrain",
    "metaDesc": "Dorme normal após um café às 16h, mas acorda cansado? Audite 5 armadilhas ocultas da cafeína e defina sua janela segura para sono profundo.",
    "kicker": "CIÊNCIA DO SONO • MEIA-VIDA E CORTE DA CAFEÍNA",
    "heroTitle": "Calculadora de Corte da Cafeína para Sono Profundo",
    "heroLead": "Pega no sono fácil após um café à tarde mas acorda sem energia? Audite 5 fontes ocultas localmente e defina sua janela segura de corte.",
    "chip1": "5 Armadilhas de cafeína",
    "chip2": "Regra de meia-vida",
    "chip3": "100% Privado (local)",
    "step1Badge": "PASSO 1 • CHEQUE SEUS HÁBITOS DIÁRIOS DE CAFEÍNA (1 = LIMPO, 5 = ALTO IMPACTO)",
    "step1Title": "Como a cafeína residual pode estar afinando seu sono profundo?",
    "step1Sub": "Suas respostas ficam 100% privadas no seu navegador.",
    "inputLabel": "Opcional: Minha meta de horário para dormir e corte do último café (100% local):",
    "ctaBtn": "Montar meu protocolo de cafeína e sono",
    "resultBadge": "PASSO 2 • SEU PROTOCOLO DE HORÁRIO DA CAFEÍNA",
    "noteTitle": "Meu horário-limite pessoal",
    "meterLabel": "Segurança do sono profundo",
    "scriptTitle": "Troca prática para a tarde",
    "stepsTitle": "3 regras baseadas em evidência para dormir melhor",
    "stickyTitle": "Pronto para proteger seu sono profundo de ondas lentas hoje à noite?",
    "stickySub": "Abra o mixer gratuito de Chuva e Ruído Marrom",
    "stickyBtn": "Sons do sono →",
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
    "title": "Koffein-Halbwertszeit & Tiefschlaf-Cutoff-Planer | DopaBrain",
    "heroTitle": "Koffein-Halbwertszeit & Tiefschlaf-Cutoff-Planer",
    "heroLead": "Schütze deinen Tiefschlaf durch die optimale letzte Kaffee-Uhrzeit am Tag.",
    "metaDesc": "Nach dem 16-Uhr-Latte problemlos einschlafen, aber morgens wie gerädert aufwachen? Prüfe 5 Koffein-Fallen lokal und finde deinen sicheren letzten Kaffeepunkt.",
    "kicker": "SCHLAFWISSENSCHAFT • KOFFEIN-HALBWERTSZEIT & CUTOFF",
    "chip1": "5 Koffein-Fallen",
    "chip2": "Halbwertszeit-Regel",
    "step1Badge": "SCHRITT 1 • KOFFEIN- & SCHLAFMUSTER PRÜFEN (1 = SAUBER, 5 = HOHE WIRKUNG)",
    "step1Title": "Wo könnte Rest-Koffein unbemerkt deinen Tiefschlaf ausdünnen?",
    "inputLabel": "Optional: Ziel-Schlafenszeit & geplanter letzter Kaffee (100 % lokal):",
    "ctaBtn": "Meinen Tiefschlaf-Koffeinplan bauen",
    "resultBadge": "SCHRITT 2 • DEIN TIEFSCHLAF-KOFFEIN-PROTOKOLL",
    "noteTitle": "Mein persönlicher Cutoff-Anker",
    "meterLabel": "Tiefschlaf-Koffeinsicherheit",
    "scriptTitle": "Nachmittags-Alternativ-Cue",
    "stepsTitle": "3 evidenzbasierte Koffein-Regeln für besseren Tiefschlaf",
    "stickyTitle": "Bereit, den langsamen Tiefschlaf heute Nacht zu unterstützen?",
    "stickySub": "Kostenlosen Regen- & Brown-Noise-Mixer öffnen",
    "stickyBtn": "Schlaf-Sounds →"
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
    "title": "Calculateur Heure Limite Caféine & Sommeil Profond | DopaBrain",
    "heroTitle": "Calculateur Heure Limite Caféine & Sommeil Profond",
    "heroLead": "Protégez votre sommeil lent profond en calibrant l’arrêt de la caféine.",
    "metaDesc": "S’endormir malgré un café à 16 h mais se réveiller étrangement fatigué ? Auditez 5 pièges caféine-sommeil en local pour verrouiller votre heure limite idéale.",
    "kicker": "SCIENCE DU SOMMEIL • DEMI-VIE CAFÉINE & HEURE LIMITE",
    "chip1": "5 Pièges Caféine",
    "chip2": "Règle Demi-Vie",
    "step1Badge": "ÉTAPE 1 • VÉRIFIEZ VOS HABITUDES CAFÉINE & SOMMEIL (1 = LÉGER, 5 = FORT)",
    "step1Title": "Comment la caféine résiduelle peut-elle alléger votre sommeil profond ?",
    "inputLabel": "Optionnel : Heure de coucher visée et dernière tasse limite (100 % local) :",
    "ctaBtn": "Créer mon protocole caféine sommeil profond",
    "resultBadge": "ÉTAPE 2 • VOTRE TIMING CAFÉINE SOMMEIL PROFOND",
    "noteTitle": "Mon ancrage heure limite",
    "meterLabel": "Sécurité sommeil profond",
    "scriptTitle": "Cue de substitution de l’après-midi",
    "stepsTitle": "3 règles fondées sur la science pour un meilleur sommeil",
    "stickyTitle": "Prêt à protéger votre sommeil lent profond cette nuit ?",
    "stickySub": "Ouvrir le mixeur gratuit Pluie & Bruit Brun",
    "stickyBtn": "Sons Sommeil →"
  },
  "ru": {
    "title": "Калькулятор времени последнего кофе для глубокого сна | DopaBrain",
    "heroTitle": "Калькулятор времени последнего кофе для глубокого сна",
    "heroLead": "Защитите глубокий сон, настроив безопасный предел кофеина с учётом полувыведения.",
    "back": "← Wellness Lab"
  },
  "hi": {
    "title": "कैफीन हाफ-लाइफ कटऑफ और डीप स्लीप प्लानर | DopaBrain",
    "heroTitle": "कैफीन हाफ-लाइफ कटऑफ और डीप स्लीप प्लानर",
    "heroLead": "गहरी नींद बचाने के लिए अपनी आखिरी कॉफी का सही समय तय करें।",
    "back": "← Wellness Lab"
  },
  "id": {
    "title": "Perencana Batas Jam Kafein & Tidur Nyenyak | DopaBrain",
    "heroTitle": "Perencana Batas Jam Kafein & Tidur Nyenyak",
    "heroLead": "Lindungi tidur lelap malam Anda dengan mengatur batas waktu minum kopi sore.",
    "back": "← Wellness Lab"
  },
  "tr": {
    "title": "Kafein Yarı Ömür ve Derin Uyku Kesim Planlayıcı | DopaBrain",
    "heroTitle": "Kafein Yarı Ömür ve Derin Uyku Kesim Planlayıcı",
    "heroLead": "Derin uykunuzu korumak için en ideal son kahve saatini belirleyin.",
    "back": "← Wellness Lab"
  }
};

  var AXES = [
  {
    "id": "late_afternoon_cup",
    "en": "Post-2 PM Coffee/Energy Drink — Caffeinated drinks within 8–10 hours of bedtime",
    "ko": "오후 2시 이후 커피·에너지음료 — 취침 8~10시간 이내 카페인 섭취",
    "zh": "下午 2 点后摄入咖啡或能量饮料 — 睡前 8–10 小时内仍有咖啡因",
    "ja": "14時以降のコーヒー・エナドリ — 就寝8〜10時間以内にカフェイン摂取",
    "de": "Kaffee/Energy ab 14 Uhr — Koffein innerhalb von 8–10 Stunden vor dem Schlafen",
    "fr": "Café ou boisson énergisante après 14 h — Prise à moins de 8–10 h du coucher",
    "es": "Café o bebida energética tras las 14:00 — Cafeína a menos de 8–10 horas de dormir",
    "pt": "Café ou energético após 14h — Cafeína a menos de 8–10 horas da hora de dormir"
  },
  {
    "id": "instant_wake_coffee",
    "en": "First-10-Min Coffee Chug — Drinking strong coffee immediately on waking before water",
    "ko": "기상 10분 내 커피 — 물보다 먼저 진한 커피로 하루를 시작함",
    "zh": "醒后 10 分钟内立刻喝浓咖啡 — 还没先喝水就用咖啡因冲刺",
    "ja": "起床10分以内のコーヒー — 水を飲む前に濃いコーヒーから1日を開始",
    "de": "Sofort-Kaffee beim Aufwachen — Starker Kaffee in den ersten 10 Min vor Wasser",
    "fr": "Café dès les 10 premières min — Boire un café fort au réveil avant même de s’hydrater",
    "es": "Café inmediato al despertar — Tomar café fuerte en los primeros 10 minutos antes de beber agua",
    "pt": "Café nos primeiros 10 min — Tomar café forte logo ao acordar antes de beber água"
  },
  {
    "id": "hidden_caffeine_sources",
    "en": "Hidden Afternoon Sources — Green/black tea, cola, dark chocolate, or pre-workout late in day",
    "ko": "숨은 카페인 — 오후 늦은 녹차·홍차·콜라·다크초콜릿·부스터",
    "zh": "午后隐形咖啡因 — 较晚时间喝绿茶、红茶、可乐、黑巧或运动补剂",
    "ja": "夕方の隠れカフェイン — 緑茶・紅茶・コーラ・高カカオチョコやサプリ",
    "de": "Versteckte Nachmittagsquellen — Grüner/schwarzer Tee, Cola, dunkle Schokolade spät",
    "fr": "Sources cachées tardives — Thé vert/noir, cola, chocolat noir ou booster",
    "es": "Fuentes ocultas por la tarde — Té verde/negro, refresco de cola, chocolate negro o preentreno",
    "pt": "Fontes ocultas à tarde — Chá verde/preto, refrigerante de cola ou chocolate amargo tarde"
  },
  {
    "id": "unrestorative_sleep",
    "en": "Tired Despite 7–8 Hours — Falling asleep okay yet waking groggy needing more caffeine",
    "ko": "7~8시간 자도 피곤 — 잠은 드는데 아침에 개운하지 않아 또 커피를 찾음",
    "zh": "睡够 7–8 小时仍晨起发懵 — 入睡没问题但醒来总还要靠咖啡提神",
    "ja": "7〜8時間寝ても朝だるい — 寝付きは良いのに起床後にまたコーヒーが必要になる",
    "de": "Müde trotz 7–8 Std Schlaf — Schnell einschlafen, doch morgens benommen aufwachen",
    "fr": "Fatigué malgré 7–8 h de sommeil — S’endormir bien mais se réveiller embrumé",
    "es": "Cansancio pese a 7–8 horas — Dormir corrido pero despertar pesado pidiendo más cafeína",
    "pt": "Acordar cansado com 7–8h — Dormir direto, mas levantar pesado pedindo mais café"
  },
  {
    "id": "high_daily_dose",
    "en": "300mg+ Daily Escalation — 3+ large coffees or energy cans chasing diminishing returns",
    "ko": "하루 300mg+ 누적 — 3잔 이상 마셔도 각성 효과가 점점 줄어듦",
    "zh": "每日总量偏高（300mg+） — 一天 3 杯以上且提神边际效应递减",
    "ja": "1日300mg超の積み上げ — 3杯以上飲んでも覚醒の効きが薄れてきている",
    "de": "300 mg+ Tagesdosis — 3+ große Kaffees oder Dosen bei sinkender Wirkung",
    "fr": "Cumul quotidien 300 mg+ — 3+ grands cafés pour un éveil de moins en moins net",
    "es": "Subida sobre 300 mg diarios — 3+ cafés grandes o energéticos buscando menos efecto cada vez",
    "pt": "Escalada acima de 300 mg/dia — 3+ cafés grandes ou latas com retorno cada vez menor"
  }
];

  var TIERS = {
  "low": {
    "enT": "High Sleep-Depth Drain — Shift Your Cutoff 9–10 Hours Before Bedtime",
    "koT": "깊은 수면 침식 높음 — 취침 9~10시간 전 컷오프로 당기면 아침이 달라집니다",
    "enD": "Sleep pharmacology (Drake et al., 2013; Gardiner et al., 2023) shows caffeine has a 5–7 hour half-life—meaning 25% of a 3 PM cup is still blocking adenosine receptors at 11 PM, quietly trimming restorative slow-wave sleep by 15–20% even if you fall asleep.",
    "koD": "수면 약리학 연구(Drake et al., 2013; Gardiner et al., 2023)에 따르면 카페인 반감기는 평균 5~7시간입니다. 오후 3시 커피의 25%가 밤 11시에도 남아 잠은 들더라도 회복성 깊은 수면을 15~20% 깎아먹습니다.",
    "enS": "\"Enjoy real coffee before 1:30 PM; switch cleanly to decaf, rooibos, or sparkling water all afternoon.\"",
    "koS": "\"카페인 커피는 오후 1시 30분까지만 즐기고, 오후에는 디카페인·루이보스·탄산수로 깔끔히 전환한다.\"",
    "enL": [
      "Move your final caffeinated cup to at least 9–10 hours before bedtime for 7 days and compare morning clarity.",
      "Drink a full glass of water first on waking and wait 45–60 minutes before cup #1 to reduce afternoon crashes.",
      "Swap the 3 PM coffee ritual for iced decaf, peppermint tea, or a 10-minute outdoor walk."
    ],
    "koL": [
      "딱 7일간 마지막 카페인 섭취를 취침 9~10시간 전으로 당겨 아침 개운함을 비교해 보세요.",
      "기상 직후 물 1잔을 먼저 마시고 45~60분 뒤 첫 커피를 마시면 오후 급락이 줄어듭니다.",
      "오후 3시 커피 습관은 아이스 디카페인·허브티·10분 야외 산책으로 대체해 보세요."
    ],
    "zhT": "深睡损耗偏高 — 把最后一杯咖啡前移至睡前 9–10 小时",
    "jaT": "深睡眠への影響大 — 就寝9〜10時間前カットオフで朝の目覚めが変わります",
    "deT": "Hoher Tiefschlaf-Verlust — Cutoff auf 9–10 Stunden vor dem Bett vorverlegen",
    "frT": "Forte atteinte au sommeil profond — Coupez 9 à 10 h avant le coucher",
    "zhD": "睡眠药理学研究表明，咖啡因半衰期约为 5–7 小时：下午 3 点那杯到夜里 11 点仍有约 25% 在阻断腺苷受体，即便你顺利睡着，也会悄悄砍掉约 15–20% 的慢波深睡。",
    "jaD": "睡眠薬理学の研究ではカフェインの半減期は5〜7時間とされ、15時のコーヒーの約25%が23時にも残ります。入眠できても回復の鍵である深睡眠を15〜20%削ってしまいます。",
    "deD": "Koffein hat eine Halbwertszeit von 5–7 Stunden (Drake et al., 2013): Von einer 15-Uhr-Tasse blockieren um 23 Uhr noch rund 25 % die Schlafrezeptoren und kürzen Tiefschlaf messbar.",
    "frD": "La caféine ayant une demi-vie de 5 à 7 heures, 25 % d’une tasse prise à 15 h bloquent encore l’adénosine à 23 h, réduisant le sommeil profond même si l’on s’endort vite.",
    "zhS": "“真咖啡留给下午 1:30 前；整个下午优雅切换为低因咖啡、博士茶或气泡水。”",
    "jaS": "「カフェイン入りは13時半まで。午後はデカフェやルイボス・炭酸水へスマートに切替。」",
    "deS": "„Echten Kaffee bis 13:30 Uhr genießen – am Nachmittag sauber auf Entkoffeiniert, Rooibos oder Sprudel wechseln.“",
    "frS": "« Vrai café avant 13 h 30 ; l’après-midi, passage net au décaféiné, rooibos ou eau pétillante. »",
    "zhL": [
      "连续 7 天把最后一杯含因饮品提前至睡前 9–10 小时，对比晨起清醒度差异。",
      "起床先喝满一大杯水，隔 45–60 分钟再喝第一杯咖啡，可大幅减轻午后崩盘。",
      "把下午 3 点喝咖啡的仪式替换为冰低因拿铁、薄荷茶或 10 分钟户外散步。"
    ],
    "jaL": [
      "7日間だけ最後のカフェインを就寝9〜10時間前に前倒しし、朝の爽快感を比較します。",
      "起床直後はまず水1杯を飲み、45〜60分置いてから1杯目を飲むと午後の落ち込みが減ります。",
      "15時のコーヒー習慣をアイスデカフェ・ハーブティー・10分散歩へ置き換えます。"
    ],
    "deL": [
      "7 Tage lang den letzten Kaffee mindestens 9–10 Std vor dem Schlafen legen und Morgenklarheit testen.",
      "Direkt nach dem Aufwachen erst ein großes Glas Wasser trinken, Kaffee 45–60 Min später.",
      "Das 15-Uhr-Ritual durch Entkoffeiniert, Pfefferminztee oder 10 Min Gehen ersetzen."
    ],
    "frL": [
      "Pendant 7 jours, avancez la dernière prise à 9–10 h avant le coucher et observez vos réveils.",
      "Buvez un grand verre d’eau au lever et attendez 45–60 min avant la première tasse.",
      "Remplacez le café de 15 h par un décaféiné glacé, une infusion ou 10 min de marche."
    ],
    "esT": "Fuerte recorte de sueño profundo — Adelanta tu corte 9–10 horas antes de dormir",
    "esD": "La farmacología del sueño (Drake et al., 2013; Gardiner et al., 2023) muestra una vida media de 5–7 horas: el 25% de un café de las 15:00 sigue bloqueando la adenosina a las 23:00 y recorta el sueño profundo un 15–20%.",
    "esS": "\"Disfruto el café real antes de las 13:30; por la tarde paso limpio a descafeinado, rooibos o agua con gas.\"",
    "esL": [
      "Adelanta tu último café con cafeína al menos 9–10 horas antes de acostarte durante 7 días y compara tu claridad al despertar.",
      "Bebe primero un vaso de agua al levantarte y espera 45–60 minutos antes de la primera taza.",
      "Cambia el café de las 15:00 por descafeinado con hielo, infusión de menta o 10 minutos de caminata."
    ],
    "ptT": "Alta perda de sono profundo — Antecipe o corte para 9–10 horas antes de dormir",
    "ptD": "Estudos de farmacologia do sono (Drake et al., 2013; Gardiner et al., 2023) mostram meia-vida de 5–7h: 25% de um café às 15h ainda bloqueia receptores de adenosina às 23h, reduzindo o sono profundo mesmo quando você adormece.",
    "ptS": "\"Curto café de verdade antes das 13h30; à tarde troco limpo para descafeinado, rooibos ou água com gás.\"",
    "ptL": [
      "Mova sua última dose de cafeína para 9–10h antes de deitar por 7 dias e compare sua disposição matinal.",
      "Beba um copo cheio de água ao acordar e aguarde 45–60 minutos antes da 1ª xícara.",
      "Troque o ritual das 15h por descafeinado gelado, chá de hortelã ou caminhada de 10 minutos."
    ]
  },
  "mid": {
    "enT": "Moderate Residual Drag — Trim Hidden Late-Day Caffeine & Half-Caf Option",
    "koT": "중간 잔류 영향 — 오후 2시 이후 디카페인·하프카페인 전환만으로도 효과적입니다",
    "enD": "Your morning coffee habit is mostly healthy; tightening afternoon hidden sources (tea, soda, late espresso) boosts deep sleep noticeably.",
    "koD": "기본 습관은 괜찮은 편입니다. 오후 늦은 차·탄산·에스프레소만 디카페인으로 바꾸면 숙면의 질이 뚜렷하게 올라갑니다.",
    "enS": "\"Half-caf at lunch, caffeine-free after 2 PM.\"",
    "koS": "\"점심엔 연하게, 오후 2시 이후엔 논카페인.\"",
    "enL": [
      "Order half-caf or single-shot for lunchtime drinks.",
      "Watch hidden evening caffeine in matcha, dark chocolate, and cola.",
      "Hydrate well alongside every cup of coffee."
    ],
    "koL": [
      "점심 음료는 1샷이나 하프카페인으로 가볍게 조절하세요.",
      "저녁 말차·다크초콜릿·콜라 속 숨은 카페인을 체크하세요.",
      "커피 한 잔마다 물 한 컵을 꼭 곁들여 주세요."
    ],
    "zhT": "中度残留影响 — 收缩午后隐形咖啡因或改用半因",
    "jaT": "中程度の残留影響 — 14時以降の隠れカフェインやハーフデカフェ切替が効果的",
    "deT": "Mäßiger Resteffekt — Versteckte Nachmittagsquellen & Half-Caf nutzen",
    "frT": "Effet résiduel modéré — Allégez les sources cachées et tentez le mi-déca",
    "zhD": "你的上午习惯整体健康；只要把午后的茶饮、汽水或浓意式收紧一点，深睡恢复会立竿见影改善。",
    "jaD": "朝の習慣は良好です。午後の紅茶・炭酸・エスプレッソをノンカフェインへ変えるだけで眠りの深さが上がります。",
    "deD": "Ihre Morgenroutine passt gut; wenn Sie späten Tee, Cola oder Espresso durch Entkoffeiniert ersetzen, steigt die Schlafqualität spürbar.",
    "frD": "Votre rythme matinal est sain ; réduire thé tardif, soda ou espresso de fin d’après-midi améliorera nettement la récupération nocturne.",
    "zhS": "“午餐喝低浓度或半因，下午两点后彻底零咖啡因。”",
    "jaS": "「ランチは軽め・ハーフデカフェ、14時以降はノンカフェイン。」",
    "deS": "„Mittags Half-Caf oder Single-Shot, nach 14 Uhr komplett koffeinfrei.“",
    "frS": "« Mi-déca à midi, zéro caféine après 14 h. »",
    "zhL": [
      "午餐时段改点单份浓缩或半因咖啡。",
      "留意晚上抹茶、黑巧克力和可乐中的隐形咖啡因。",
      "每喝一杯咖啡都顺带补足一杯清水。"
    ],
    "jaL": [
      "ランチのドリンクは1ショットかハーフデカフェに軽く調整します。",
      "夜の抹茶・高カカオチョコ・コーラに含まれる隠れカフェインに気をつけます。",
      "コーヒー1杯につき水1杯をセットで摂りましょう。"
    ],
    "deL": [
      "Mittags Half-Caf oder Single-Shot wählen.",
      "Abends verstecktes Koffein in Matcha, dunkler Schokolade und Cola meiden.",
      "Zu jeder Tasse Kaffee ein Glas Wasser trinken."
    ],
    "frL": [
      "Optez pour un mi-déca ou un simple shot le midi.",
      "Surveillez la caféine cachée le soir (matcha, chocolat noir, cola).",
      "Accompagnez chaque café d’un grand verre d’eau."
    ],
    "esT": "Arrastre residual moderado — Recorta fuentes ocultas de la tarde",
    "esD": "Tu café matinal es sano; ajustar tés, colas o chocolates tardíos mejorará de forma visible la profundidad del descanso.",
    "esS": "\"Mitad descafeinado al mediodía, cero cafeína después de las 14:00.\"",
    "esL": [
      "Pide mitad descafeinado o un solo shot en el almuerzo.",
      "Vigila cafeína oculta por la noche en matcha, chocolate negro y colas.",
      "Acompaña cada taza de café con agua."
    ],
    "ptT": "Arrasto moderado — Corte cafeína escondida no fim da tarde",
    "ptD": "Seu hábito matinal vai bem; limpar fontes ocultas à tarde (chás, cola, chocolate amargo) aprofunda bastante o sono.",
    "ptS": "\"Meio-a-meio no almoço, zero cafeína depois das 14h.\"",
    "ptL": [
      "Peça espresso simples ou descafeinado parcial após o almoço.",
      "Observe matcha, chocolate amargo e refrigerantes à noite.",
      "Beba um copo de água junto de cada café."
    ]
  },
  "high": {
    "enT": "Sleep-Friendly Caffeine Rhythm — Clean Adenosine Recovery",
    "koT": "숙면 친화적 카페인 리듬 — 밤사이 아데노신 회복이 잘 보호되고 있습니다",
    "enD": "Your timing protects natural slow-wave sleep well. Keep enjoying morning coffee cleanly without afternoon escalation.",
    "koD": "깊은 수면을 해치지 않는 아주 이상적인 카페인 타이밍을 지키고 계십니다.",
    "enS": "\"Morning joy, evening calm.\"",
    "koS": "\"오전의 기분 좋은 각성, 저녁의 깊은 회복.\"",
    "enL": [
      "Keep your consistent morning cutoff.",
      "Maintain regular wake times to stabilize natural cortisol rhythm.",
      "Enjoy caffeine-free herbal rituals after dinner."
    ],
    "koL": [
      "지금의 안정적인 오전 컷오프 습관을 유지하세요.",
      "일정한 기상 시간으로 자연 각성 리듬을 지켜 주세요.",
      "저녁 식사 후에는 편안한 논카페인 허브티를 즐겨 보세요."
    ],
    "zhT": "睡眠友好型咖啡因节律 — 夜间腺苷清理顺畅",
    "jaT": "睡眠に優しいリズム — 夜間のアデノシン回復がしっかり守られています",
    "deT": "Schlaffreundlicher Koffein-Rhythmus — Saubere nächtliche Erholung",
    "frT": "Rythme compatible avec un sommeil profond — Récupération préservée",
    "zhD": "你当前的饮用窗口很好地保护了慢波深睡。放心享受清晨咖啡香，同时守住下午克制即可。",
    "jaD": "深い睡眠を邪魔しない理想的なタイミングを守れています。今の心地よい朝のコーヒー習慣を保ちましょう。",
    "deD": "Ihr Timing schützt den natürlichen Tiefschlaf optimal. Genießen Sie Ihren Morgenkaffee ohne spätere Steigerung.",
    "frD": "Votre horaire protège parfaitement le sommeil lent profond. Continuez à savourer votre café du matin sans excès tardif.",
    "zhS": "“清晨的愉悦提神，换来夜晚的安稳修复。”",
    "jaS": "「朝の心地よい覚醒と、夜の深い回復。」",
    "deS": "„Morgendlicher Genuss, abendliche Tiefenruhe.“",
    "frS": "« Plaisir le matin, calme profond le soir. »",
    "zhL": [
      "继续守住稳定的上午停杯节律。",
      "保持固定起床时间以稳住自然皮质醇唤醒曲线。",
      "晚饭后享受温和无因花草茶仪式。"
    ],
    "jaL": [
      "今の安定した午前カットオフ習慣を維持します。",
      "一定の起床時刻を保ち自然な覚醒リズムを整えます。",
      "夕食後はノンカフェインのハーブティーでくつろぎましょう。"
    ],
    "deL": [
      "Ihren konstanten Morgen-Cutoff beibehalten.",
      "Feste Aufstehzeiten sichern den natürlichen Cortisol-Rhythmus.",
      "Abends koffeinfreie Kräuterteerituale genießen."
    ],
    "frL": [
      "Conservez votre limite matinale régulière.",
      "Gardez une heure de lever stable pour ancrer votre rythme.",
      "Profitez d’infusions sans caféine après le dîner."
    ],
    "esT": "Ritmo de cafeína respetuoso con el sueño — Recuperación limpia de adenosina",
    "esD": "Tu horario protege bien el sueño profundo. Disfruta el café de mañana sin escalada vespertina.",
    "esS": "\"Alegría en la mañana, calma en la noche.\"",
    "esL": [
      "Mantén constante tu hora límite matinal.",
      "Conserva horarios regulares de despertar para estabilizar el cortisol.",
      "Disfruta infusiones sin cafeína tras la cena."
    ],
    "ptT": "Ritmo amigo do sono — Limpeza natural de adenosina",
    "ptD": "Seu horário protege muito bem o sono reparador. Siga aproveitando o café da manhã sem exagero à tarde.",
    "ptS": "\"Energia de manhã, calma à noite.\"",
    "ptL": [
      "Mantenha consistente o horário-limite diário.",
      "Sustente horários parecidos para acordar todos os dias.",
      "Aproveite chás sem cafeína após o jantar."
    ]
  }
};

  var STORAGE_KEY = "dopabrain_caffeine_cutoff_calc_v1";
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
      window.gtag('event', "caffeine_cutoff_calc_complete", {
        tool_slug: "caffeine-cutoff-sleep-calculator",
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
      var shareUrl = "https://dopabrain.com/portal/tools/caffeine-cutoff-sleep-calculator.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
      }
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute();
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "caffeine-cutoff-sleep-calculator",
        filename: 'dopabrain-caffeine-cutoff-sleep-calculator-card.png',
        badge: "SLEEP SCIENCE • CAFFEINE HALF-LIFE & CUTOFF PLANNER",
        headline: pickTier(res.tier, 'T'),
        subtitle: t('meterLabel') + ': ' + res.pct + '%',
        metrics: [
          { label: 'Index', value: res.pct + '%' },
          { label: 'Mode', value: res.band.toUpperCase() }
        ],
        quote: pickTier(res.tier, 'S'),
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
