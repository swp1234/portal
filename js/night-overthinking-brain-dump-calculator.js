/* 2 AM Overthinking & Worry-Parking Brain Dump Calculator */
(function () {
  'use strict';
  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "2 AM Overthinking & Worry-Parking Brain Dump Calculator | DopaBrain",
    "skip": "Skip to Tool",
    "back": "← Mental Wellness Lab",
    "langLabel": "Language:",
    "kicker": "CIRCADIAN RELIEF • 2 AM BRAIN DUMP",
    "heroTitle": "2 AM Overthinking & Worry-Parking Brain Dump Calculator",
    "heroLead": "Staring at the ceiling replaying conversations or tomorrow’s checklist keeps prefrontal memory loops open. Rate tonight’s noise and park 1 thought into a safe bucket.",
    "chip1": "3-Bucket Worry Park",
    "chip2": "1080×1920 Night Card",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • MEASURE LATE-NIGHT MENTAL NOISE (1 = QUIET, 5 = RACING LOOP)",
    "step1Title": "What is keeping your brain awake right now?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Brain Dump: Type 1 lingering worry to park safely until morning (100% local, never uploaded):",
    "ctaBtn": "Park Worry & Calculate Night Plan",
    "resetBtn": "Reset",
    "resultBadge": "STEP 2 • SAFE WORRY PARKING PASS FOR TONIGHT",
    "noteTitle": "Your Private Local Note",
    "meterLabel": "Nocturnal Rumination Load",
    "scriptTitle": "Pillow Permission Statement",
    "stepsTitle": "Your 3-Minute Sleep Re-Entry Protocol",
    "storyBtn": "Save 1080×1920 Night Card (PNG)",
    "copyBtn": "Copy Night Mantra",
    "shareBtn": "Challenge a Friend",
    "faqTitle": "Frequently Asked Questions",
    "refTitle": "Psychological Frameworks & References",
    "discTitle": "Editorial Self-Reflection Disclaimer:",
    "discText": "This interactive workspace is an educational self-reflection tool, not clinical diagnosis or medical treatment.",
    "privacy": "Privacy Policy",
    "terms": "Terms",
    "stickyTitle": "Want to check daytime cortisol & baseline stress patterns?",
    "stickySub": "Open our free 60-second Stress Level Self-Check",
    "stickyBtn": "Stress Check →",
    "metaDesc": "Clear racing midnight thoughts cleanly by sorting loops into Tomorrow Action, Waiting, or Zero Control buckets locally.",
    "copied": "Night mantra copied!",
    "shared": "Tool link copied!",
    "savedCard": "Night Relief Card saved!"
  },
  "ko": {
    "chip3": "100% 로컬 비공개",
    "skip": "도구 본문으로 이동",
    "back": "← 멘탈 웰니스 랩",
    "langLabel": "언어:",
    "resetBtn": "초기화",
    "copyBtn": "안심 문장 복사",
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
    "metaDesc": "밤 2시 침대에서 대화를 되감거나 내일 할 일 생각에 잠 못 들 때, 3개 바구니 걱정 보관소로 뇌의 미완료 루프를 안전하게 내려놓으세요.",
    "kicker": "수면·인지 안정 • 새벽 2시 브레인 덤프",
    "heroLead": "천장을 바라보며 대화를 되감거나 내일 체크리스트를 붙잡고 있으면 전전두엽 기억 루프가 닫히지 않습니다. 밤새 붙잡고 있는 생각 1개를 안전한 바구니에 내려놓으세요.",
    "chip1": "3단 걱정 보관함",
    "chip2": "1080×1920 밤 카드",
    "step1Badge": "1단계 • 지금 밤의 생각 소음 측정 (1 = 고요, 5 = 멈추지 않는 루프)",
    "step1Title": "지금 이 순간 내 뇌를 깨어 있게 만드는 생각은 무엇인가요?",
    "inputLabel": "브레인 덤프: 아침까지 안전하게 맡겨둘 걱정 1가지를 적으세요 (100% 로컬, 외부 전송 없음):",
    "resultBadge": "2단계 • 오늘 밤을 위한 안전한 걱정 보관증",
    "scriptTitle": "베개에 머리 대기 전 마음 내려놓기 선언",
    "stepsTitle": "3분 수면 재진입 프로토콜",
    "stickyTitle": "낮 시간대 코르티솔과 기본 스트레스 패턴도 함께 확인해 볼까요?",
    "stickySub": "무료 60초 스트레스 수준 자가 체크 열기",
    "stickyBtn": "스트레스 체크 →",
    "title": "새벽 2시 생각 과부하 & 걱정 보관소(Brain Dump) 계산기 | DopaBrain",
    "heroTitle": "새벽 2시 생각 꼬리물기 멈춤 & 걱정 주차장 계산기",
    "ctaBtn": "걱정 주차하고 수면 복귀 플랜 보기",
    "meterLabel": "야간 반추(생각 과열) 지수",
    "storyBtn": "1080×1920 밤 안심 카드 (PNG)"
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
    "title": "深夜の考えすぎ整理＆ブレインダンプ計算機 | DopaBrain",
    "heroTitle": "深夜2時の考えすぎストップ・悩み一時預かりツール",
    "ctaBtn": "悩みを預けて入眠プランを出す",
    "meterLabel": "夜間反芻スコア",
    "storyBtn": "1080×1920 ナイトカード保存 (PNG)",
    "metaDesc": "布団の中で同じ会話や明日の予定が頭を回り続ける深夜2時。ローカルの3バケツ思考預かりボックスに不安を預けて入眠へ戻します。",
    "kicker": "サーカディアン安心設計 • 深夜2時の思考ダンプ",
    "heroLead": "天井を見ながら会話を反省し続けると、脳の「未完了ループ」が開いたままになります。今の考えを安全なバケツに一時預けしましょう。",
    "chip1": "3バケツ一時預かり",
    "chip2": "1080×1920 ナイトカード",
    "step1Badge": "STEP 1 • 深夜の思考ノイズを測定（1 = 静か, 5 = 止まらない反芻）",
    "step1Title": "いま脳を眠らせない正体は何ですか？",
    "inputLabel": "ブレインダンプ：朝まで預けておく悩み1つ（100%ローカル・送信なし）：",
    "resultBadge": "STEP 2 • 今夜の安心「思考一時預かり証」",
    "scriptTitle": "枕に預ける許可フレーズ",
    "stepsTitle": "3分間の再入眠プロトコル",
    "stickyTitle": "日中のコルチゾールやストレス蓄積パターンも測ってみますか？",
    "stickySub": "無料の60秒ストレスレベル診断を開く",
    "stickyBtn": "ストレス診断 →"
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
    "title": "凌晨两点胡思乱想清空与睡眠归位计算器 | DopaBrain",
    "heroTitle": "睡前反刍停机 & 烦恼临时寄存计算器",
    "ctaBtn": "寄存念头并生成入睡方案",
    "meterLabel": "夜间思维过载度",
    "storyBtn": "保存 1080×1920 助眠卡",
    "metaDesc": "凌晨2点躺床上反复复盘对话或担心明天的事？本地使用「三桶暂存」安放夜间反刍念头，让大脑关掉未完成线程。",
    "kicker": "夜间舒眠减压 • 凌晨2点思绪清空",
    "heroLead": "盯着天花板反复回放对话或清单时，大脑工作记忆会一直亮着。评估今晚脑内噪音，把1件牵挂安全寄存到明天。",
    "chip1": "三桶烦恼寄存",
    "chip2": "1080×1920 助眠卡",
    "step1Badge": "STEP 1 • 测量今晚脑内杂音（1 = 平静，5 = 停不下来）",
    "step1Title": "此刻是什么让你的大脑保持清醒、反复回想？",
    "inputLabel": "思绪清空：输入1件寄存到明早的担忧（仅本地，绝不上传）：",
    "resultBadge": "STEP 2 • 今晚专属的「思绪安心寄存券」",
    "scriptTitle": "睡前放下执念的许可句",
    "stepsTitle": "3分钟重新入睡引导步骤",
    "stickyTitle": "想同时检查白天的压力负荷与皮质醇状态吗？",
    "stickySub": "打开免费 60 秒压力水平自测",
    "stickyBtn": "压力测试 →"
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
    "title": "Calculadora para Parar de Pensar Demasiado de Noche | DopaBrain",
    "heroTitle": "Vaciado Mental Nocturno y Parking de Preocupaciones",
    "ctaBtn": "Estacionar Preocupación",
    "meterLabel": "Carga Nocturna",
    "storyBtn": "Guardar Tarjeta PNG",
    "metaDesc": "Despeja pensamientos acelerados de madrugada ordenándolos en Acción Mañana, Espera o Cero Control localmente para volver a dormir.",
    "kicker": "ALIVIO NOCTURNO • VACIADO MENTAL 2 AM",
    "heroLead": "Repasar conversaciones mirando el techo mantiene abiertos los bucles mentales. Aparca 1 preocupación en un contenedor seguro hasta mañana.",
    "chip1": "Aparcamiento 3 Cubos",
    "chip2": "Tarjeta Nocturna",
    "step1Badge": "PASO 1 • MIDE EL RUIDO MENTAL (1 = CALMA, 5 = BUCLE ACTIVO)",
    "step1Title": "¿Qué mantiene despierto a tu cerebro en este momento?",
    "inputLabel": "Vaciado local: escribe 1 pendiente para aparcar hasta mañana:",
    "resultBadge": "PASO 2 • PASE SEGURO PARA APARCAR PREOCUPACIONES",
    "scriptTitle": "Declaración de permiso en la almohada",
    "stepsTitle": "Tu protocolo de regreso al sueño en 3 min",
    "stickyTitle": "¿Quieres revisar tu carga de estrés diurno?",
    "stickySub": "Abre nuestro Autotest de Nivel de Estrés gratuito (60s)",
    "stickyBtn": "Test Estrés →"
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
    "title": "Calculadora para Desligar a Mente à Noite | DopaBrain",
    "heroTitle": "Descarrego Mental Noturno (Parking de Preocupações)",
    "ctaBtn": "Estacionar Preocupação",
    "meterLabel": "Carga de Ruminação",
    "storyBtn": "Salvar Card PNG",
    "metaDesc": "Esvazie pensamentos acelerados da madrugada separando preocupações até amanhã em segurança no seu navegador local.",
    "kicker": "ALÍVIO NOTURNO • DESCARREGO MENTAL 2H",
    "heroLead": "Ficar repassando conversas no escuro mantém os alertas abertos. Estacione 1 preocupação com segurança até amanhã.",
    "chip1": "Estacionamento 3 Baldes",
    "chip2": "Card Noturno",
    "step1Badge": "PASSO 1 • MEÇA O RUÍDO NOTURNO (1 = QUIETO, 5 = RUMINANDO)",
    "step1Title": "O que está mantendo seu cérebro acordado agora?",
    "inputLabel": "Descarrego local: digite 1 preocupação para guardar até amanhã:",
    "resultBadge": "PASSO 2 • PASSE SEGURO DA NOITE PARA DESACANAR",
    "scriptTitle": "Frase de permissão no travesseiro",
    "stepsTitle": "Seu protocolo de retorno ao sono em 3 min",
    "stickyTitle": "Quer checar seu estresse diurno e carga basal também?",
    "stickySub": "Abra nossa Autoavaliação de Estresse gratuita (60s)",
    "stickyBtn": "Teste Estresse →"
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
    "title": "Grübel-Stopp um 2 Uhr & Brain-Dump Rechner | DopaBrain",
    "heroTitle": "Nächtlicher Gedanken-Parkplatz & Grübel-Rechner",
    "ctaBtn": "Gedanken parken & Nachtplan zeigen",
    "meterLabel": "Nächtliche Grübel-Last",
    "storyBtn": "1080×1920 Karte speichern",
    "metaDesc": "Parke kreisende Nachtgedanken um 2 Uhr sicher in „Morgen klären“, „Abwarten“ oder „Keine Kontrolle“ – 100 % lokal für ruhigeres Einschlafen.",
    "kicker": "SCHLAF-ENTLASTUNG • 2-UHR-GEDANKENDUMP",
    "heroLead": "Endloses Grübeln im Dunkeln hält offene Schleifen wach. Miss die nächtliche Unruhe und parke 1 Sorge sicher bis morgen früh.",
    "chip1": "3-Körbe-Sorgenparkplatz",
    "chip2": "1080×1920 Nacht-Karte",
    "step1Badge": "SCHRITT 1 • NÄCHTLICHES GRÜBELN MESSEN (1 = RUHIG, 5 = GEDANKENKARUSSELL)",
    "step1Title": "Was hält dein Gehirn gerade genau wach?",
    "inputLabel": "Brain Dump: 1 Sorge bis morgen früh sicher parken (100% lokal):",
    "resultBadge": "SCHRITT 2 • DEIN SICHERER NACHT-PARKSCHEIN",
    "scriptTitle": "Erlaubnis-Satz für das Kissen",
    "stepsTitle": "Dein 3-Minuten-Zurück-in-den-Schlaf-Plan",
    "stickyTitle": "Auch dein Tages-Stresslevel im Blick behalten?",
    "stickySub": "Kostenlosen 60-Sekunden-Stresstest öffnen",
    "stickyBtn": "Stresstest →"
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
    "title": "Calculateur Anti-Ruminations Nocturnes (2h du Matin) | DopaBrain",
    "heroTitle": "Parking à Pensées Nocturnes (Stop Ruminations)",
    "ctaBtn": "Déposer cette Pensée",
    "meterLabel": "Charge Mentale Nocturne",
    "storyBtn": "Enregistrer la carte PNG",
    "metaDesc": "Allégez les ruminations à 2 h du matin en triant chaque souci localement (Action demain, Attente ou Hors contrôle) pour retrouver le calme.",
    "kicker": "APAISEMENT NOCTURNE • VIDAGE MENTAL 2H",
    "heroLead": "Rejouer des conversations dans le noir garde l’esprit en alerte. Garez 1 pensée dans un espace sûr jusqu’au réveil.",
    "chip1": "Tri en 3 Paniers",
    "chip2": "Carte Nuit 1080×1920",
    "step1Badge": "ÉTAPE 1 • BRUIT MENTAL NOCTURNE (1 = CALME, 5 = BOUCLE ACTIVE)",
    "step1Title": "Qu’est-ce qui maintient votre cerveau éveillé ce soir ?",
    "inputLabel": "Note locale : 1 souci à parquer jusqu’à demain matin :",
    "resultBadge": "ÉTAPE 2 • LAISSEZ-PASSER CALME POUR CETTE NUIT",
    "scriptTitle": "Permission posée sur l’oreiller",
    "stepsTitle": "Votre protocole retour au sommeil en 3 min",
    "stickyTitle": "Vérifier aussi votre niveau de stress en journée ?",
    "stickySub": "Ouvrez le Test de Stress gratuit en 60 secondes",
    "stickyBtn": "Test Stress →"
  }
};
  var AXES = [
  {
    "id": "replay",
    "en": "Replaying awkward talks, past mistakes, or social cringe (1-5)",
    "ko": "낮에 한 말실수·어색했던 대화 무한 되감기 (1-5)",
    "ja": "過去の会話や失敗の再生ループ",
    "zh": "反复回放白天尴尬的对话",
    "es": "Repetición de conversaciones",
    "pt": "Replay de conversas",
    "de": "Gespräche im Kopf abspielen",
    "fr": "Rejouer des dialogues en boucle"
  },
  {
    "id": "todo",
    "en": "Mental rehearsal of tomorrow’s tasks for fear of forgetting (1-5)",
    "ko": "내일 할 일을 잊을까 봐 계속 머리로 외우는 중 (1-5)",
    "ja": "明日のタスクが頭から離れない",
    "zh": "怕忘记明天任务而在脑内预演",
    "es": "Repaso de pendientes de mañana",
    "pt": "Checar tarefas de amanhã",
    "de": "Morgige To-dos im Kopf wälzen",
    "fr": "Répéter la to-do de demain"
  },
  {
    "id": "whatif",
    "en": "Worst-case \"what if\" scenarios with zero overnight fix (1-5)",
    "ko": "지금 해결 못 하는 \"만약에\" 최악의 시나리오 (1-5)",
    "ja": "今すぐ解決できない「もしも」不安",
    "zh": "毫无意义的最坏假设",
    "es": "Escenarios catastróficos nocturnos",
    "pt": "Cenários \"e se\" à noite",
    "de": "Was-wäre-wenn-Katastrophen",
    "fr": "Scénarios catastrophe sans issue"
  },
  {
    "id": "clock",
    "en": "Checking the clock and stressing about lost sleep hours (1-5)",
    "ko": "시계를 자꾸 보며 남은 수면 시간 계산하기 (1-5)",
    "ja": "時計を見て睡眠残量を焦る",
    "zh": "看表计算还剩几小时可睡",
    "es": "Mirar el reloj con estrés",
    "pt": "Olhar o relógio ansioso",
    "de": "Ständig auf die Uhr schauen",
    "fr": "Regarder l’heure avec stress"
  },
  {
    "id": "glow",
    "en": "Phone bright-screen scrolling or heavy alertness (1-5)",
    "ko": "잠 안 온다고 어두운 방에서 스마트폰 켜두기 (1-5)",
    "ja": "眠れずスマホを見てしまう",
    "zh": "睡不着时忍不住看亮屏幕",
    "es": "Pantalla encendida en cama",
    "pt": "Tela do celular na cama",
    "de": "Handy-Bildschirm im Dunkeln",
    "fr": "Écran allumé tard au lit"
  }
];
  var TIERS = {
  "low": {
    "enT": "Light Drift — Easy 3-Minute Downshift",
    "enD": "Only minor mental residue remains. Turn clock face away and cue warm darkness.",
    "enS": "\"Parked cleanly. Nothing left needs midnight supervision.\"",
    "enL": [
      "Flip phone face-down until alarm.",
      "Let eyes rest softly without forcing sleep.",
      "Revisit parked item cleanly after 9 AM coffee."
    ],
    "koT": "가벼운 여운 — 3분 안에 수면 복귀 가능",
    "koD": "가벼운 생각만 남았습니다. 시계 보기를 멈추고 조명을 완전히 끄세요.",
    "koS": "“이미 메모했으니 새벽에 내가 더 감시할 일이 없다.”",
    "koL": [
      "스마트폰 화면을 뒤집어 두기",
      "억지로 자려 애쓰지 않고 눈만 부드럽게 감기",
      "적어둔 고민은 내일 오전 9시 이후에 열기"
    ],
    "jaT": "軽度の考えごと",
    "jaD": "あとは画面を伏せて目を閉じるだけです。",
    "jaS": "「今夜の監視は終了。」",
    "jaL": [
      "スマホを伏せて深呼吸する。"
    ],
    "zhT": "轻度杂念 — 轻松回落睡意",
    "zhD": "思绪已妥善寄存，把手机扣在桌面休息吧。",
    "zhS": "“今晚无需再值班，明早 9 点再处理。”",
    "zhL": [
      "将手机屏幕朝下放远。"
    ],
    "esT": "Carga Ligera",
    "esD": "Tu nota está segura hasta mañana.",
    "esS": "\"Todo aparcado hasta las 9 AM.\"",
    "esL": [
      "Gira el teléfono boca abajo."
    ],
    "ptT": "Carga Leve",
    "ptD": "Anotação salva até de manhã.",
    "ptS": "\"Nada exige atenção de madrugada.\"",
    "ptL": [
      "Vire o celular para baixo."
    ],
    "deT": "Leichtes Grübeln",
    "deD": "Der Gedanke ist sicher geparkt.",
    "deS": "„Alles bis morgen früh geparkt.“",
    "deL": [
      "Handy umdrehen, Uhrzeit ausblenden."
    ],
    "frT": "Légère Rumination",
    "frD": "Tout est posé jusqu’à 9h.",
    "frS": "« Plus rien à surveiller cette nuit. »",
    "frL": [
      "Posez le téléphone face cachée."
    ]
  },
  "mid": {
    "enT": "Moderate Midnight Loop — Park It & Dim Lights",
    "enD": "Your brain is acting like a sticky notification badge. Now that it sits in the bucket above, dismiss the mental tab.",
    "enS": "\"My 2 AM brain is an unreliable advisor; 9 AM me already has this note.\"",
    "enL": [
      "Trust the bucket you just chose—no re-solving in bed.",
      "Do 4 slow exhales via our 90s Nervous Reset tool if heart rate stays high.",
      "Shift focus to the heavy feeling of your blankets."
    ],
    "koT": "중간 반추 루프 — 뇌 알림 뱃지 닫기 시간",
    "koD": "뇌가 “잊어버릴까 봐” 계속 알림을 울리고 있습니다. 위 주차장에 보관했으니 머릿속 탭을 닫아주세요.",
    "koS": "“새벽 2시의 내 뇌는 나쁜 조언자다. 내일 아침 9시의 나에게 맡기고 잔다.”",
    "koL": [
      "방금 고른 보관함에 맡기고 이불 속 온도에 집중하기",
      "심장이 두근거리면 90초 자율신경 타이머 1회만 돌리기",
      "남은 수면 시간 계산을 즉시 멈추기"
    ],
    "jaT": "中程度の反芻ループ",
    "jaD": "メモに預けたので頭の中で再計算する必要はありません。",
    "jaS": "「深夜2時の脳は信用しない。9時の自分に任せる。」",
    "jaL": [
      "布団の重さに意識を移す。"
    ],
    "zhT": "中度夜间反刍 — 给大脑“已存档”信号",
    "zhD": "把念头交给了明天 9 点，卧室里不再开会。",
    "zhS": "“凌晨两点的大脑不是好参谋，交给明早九点的自己。”",
    "zhL": [
      "感受被子重量并做 4 次慢呼气。"
    ],
    "esT": "Bucle Moderado",
    "esD": "Confía en la nota que acabas de guardar.",
    "esS": "\"Mi cerebro de las 2 AM descansa ahora.\"",
    "esL": [
      "Atención a la respiración lenta."
    ],
    "ptT": "Loop Moderado",
    "ptD": "Deixe o note salvo resolver às 9h.",
    "ptS": "\"Cérebro das 2h não decide nada.\"",
    "ptL": [
      "Foque no peso do cobertor."
    ],
    "deT": "Mittlere Grübel-Schleife",
    "deD": "Im Browser geparkt heißt: Im Kopf geschlossen.",
    "deS": "„Mein 2-Uhr-Gehirn berät schlecht; um 9 Uhr übernehme ich.“",
    "deL": [
      "Gedanken-Tab mental schließen & warm ausatmen."
    ],
    "frT": "Boucle Modérée",
    "frD": "L’idée est notée : fermez l’onglet mental.",
    "frS": "« Mon cerveau de 2h du matin n’est pas bon conseiller. »",
    "frL": [
      "Concentrez-vous sur la chaleur de la couette."
    ]
  },
  "high": {
    "enT": "Heavy Racing Mind — 15-Min Stimulus Control Reset",
    "enD": "Fighting sleeplessness in bed conditions the pillow with frustration. Give yourself a calm 10-minute reset out of bed.",
    "enS": "\"Bed is for calm rest, not battle. Reset gently, return only when eyelids feel heavy.\"",
    "enL": [
      "Put phone away (no bright feed) and sit somewhere dim for 10 mins.",
      "Read 3 boring pages on paper or listen to calm rain white noise.",
      "Even quiet horizontal rest restores 60%+ physical energy—release clock panic."
    ],
    "koT": "고강도 각성 — 침대에서 억지로 버티지 않기 (자극 제어법)",
    "koD": "잠이 안 오는데 침대에 누워 시계만 보면 뇌가 침대를 “고민하는 곳”으로 기억합니다. 10분만 은은한 불빛 아래 쉬다 오세요.",
    "koS": "“잠이 안 와도 조용히 눈 감고 쉬는 것만으로 충분한 회복이 된다. 시계 확인 금지.”",
    "koL": [
      "불 켠 폰 대신 조용한 백색소음이나 종이책 3쪽만 훑기",
      "내일 오전 9시 알람만 믿고 남은 시간 세기 중단하기",
      "90초 생리적 한숨 3회 후 이불로 복귀"
    ],
    "jaT": "強い覚醒状態 — 15分刺激制御リセット",
    "jaD": "布団で時計を見続けず一度暗い部屋で落ち着きましょう。",
    "jaS": "「時計を見ない。横になって目を閉じるだけで十分休息。」",
    "jaL": [
      "明るい画面を閉じてホワイトノイズに切り替える。"
    ],
    "zhT": "高频思绪过载 — 失眠刺激控制重启",
    "zhD": "清醒超过20分钟且焦虑时，起身微弱光线下坐10分钟比干躺更易入睡。",
    "zhS": "“禁止看表算睡眠：闭眼静卧本身也在修复身体。”",
    "zhL": [
      "远离强光屏幕，听柔和雨声白噪音。"
    ],
    "esT": "Mente Acelerada",
    "esD": "Sal de la cama 10 minutos sin pantallas si sientes frustración.",
    "esS": "\"Sin mirar el reloj; descansar ya repara.\"",
    "esL": [
      "Silencio + luz tenue 10 minutos."
    ],
    "ptT": "Mente Muito Acelerada",
    "ptD": "Levante por 10 min sem telas se estiver tenso.",
    "ptS": "\"Sem checar horas; repouso já ajuda.\"",
    "ptL": [
      "Luz baixa e som branco suave."
    ],
    "deT": "Starkes Gedankenrasen — 15-Min-Reset",
    "deD": "Im Bett wach liegen verstärkt Stress. Kurz dimmen, ruhig sitzen, ohne Handy.",
    "deS": "„Keine Uhr checken; ruhiges Liegen regeneriert schon.“",
    "deL": [
      "10 Min. gedimmtes Licht ohne Bildschirm, erst bei Müdigkeit zurück."
    ],
    "frT": "Ruminations Intenses — Reset 15 Min",
    "frD": "Si la tension monte au lit, asseyez-vous 10 min à la lumière douce sans écran.",
    "frS": "« Interdiction de regarder l’heure ; le repos immobile recharge déjà. »",
    "frL": [
      "10 min au calme sans téléphone avant de vous recoucher."
    ]
  }
};
  var STORAGE_KEY = "dopabrain_night_dump_v1";
  var state = { lang: 'en', vals: {}, note: '', bucket: 'tomorrow' };
  AXES.forEach(function (a) { state.vals[a.id] = 3; });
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
    var sum = 0; AXES.forEach(function (a) { sum += Number(state.vals[a.id]) || 3; });
    var pct = Math.round((sum / 25) * 100);
    var band = pct < 42 ? 'low' : pct < 74 ? 'mid' : 'high';
    return { pct: pct, band: band, tier: TIERS[band] };
  }
  function renderResult(emit) {
    var inp = document.getElementById('noteInput'); state.note = inp ? inp.value.trim() : '';
    var res = compute(); var lk = locKey();
    document.getElementById('verdictTitle').textContent = res.tier[lk + 'T'] || res.tier.enT;
    document.getElementById('verdictDesc').textContent = res.tier[lk + 'D'] || res.tier.enD;
    document.getElementById('pctOut').textContent = res.pct + '%';
    document.getElementById('pctBar').style.width = res.pct + '%';
    document.getElementById('scriptOut').textContent = res.tier[lk + 'S'] || res.tier.enS;
    var nb = document.getElementById('noteBox'); var no = document.getElementById('noteOut');
    if (state.note) { no.textContent = (state.bucket ? '[' + state.bucket.toUpperCase() + '] ' : '') + state.note; nb.hidden = false; } else { no.textContent = ''; nb.hidden = true; }
    var ul = document.getElementById('actionList'); ul.textContent = '';
    (res.tier[lk + 'L'] || res.tier.enL).forEach(function (item) { var li = document.createElement('li'); li.textContent = item; ul.appendChild(li); });
    document.getElementById('resultCard').hidden = false; saveLocal();
    if (emit && typeof window.gtag === 'function') window.gtag('event', "night_brain_dump_complete", { tool_slug: "night-overthinking-brain-dump-calculator", result_band: res.band, locale: state.lang });
  }
  function saveLocal() { try { localStorage.setItem(STORAGE_KEY, JSON.stringify({ vals: state.vals, note: state.note, bucket: state.bucket })); } catch (_) {} }
  function loadLocal() { try { var raw = localStorage.getItem(STORAGE_KEY); if (!raw) return; var p = JSON.parse(raw); if (p.vals && typeof p.vals === 'object') state.vals = Object.assign(state.vals, p.vals); if (typeof p.note === 'string') state.note = p.note; if (typeof p.bucket === 'string') state.bucket = p.bucket; } catch (_) {} }
  function applyI18n() {
    document.documentElement.lang = state.lang; document.title = t('title');
    document.querySelectorAll('[data-i18n]').forEach(function (el) { var val = t(el.getAttribute('data-i18n')); if (!val) return; if (el.tagName === 'META') el.setAttribute('content', val); else el.textContent = val; });
    var back = document.getElementById('backLink'); if (back) back.href = state.lang === 'en' ? '/portal/tools/wellness-lab.html' : '/portal/tools/wellness-lab.html?lang=' + state.lang;
    document.querySelectorAll('.bridge-card[href], .revenue-sticky-cta[href]').forEach(function (a) { try { var u = new URL(a.getAttribute('href'), window.location.origin); if (state.lang === 'en') u.searchParams.delete('lang'); else u.searchParams.set('lang', state.lang); a.setAttribute('href', u.pathname + u.search + u.hash); } catch (_) {} });
    buildAxes(); if (!document.getElementById('resultCard').hidden) renderResult(false);
  }
  function showToast(msg) { var toast = document.getElementById('statusToast'); if (toast) toast.textContent = msg; }
  function initExtra() {
    document.querySelectorAll('#bucketPills .bucket-btn').forEach(function(b){if(b.dataset.bucket===state.bucket)b.classList.add('active');else b.classList.remove('active');b.addEventListener('click',function(){state.bucket=b.dataset.bucket;document.querySelectorAll('#bucketPills .bucket-btn').forEach(function(x){x.classList.remove('active');});b.classList.add('active');saveLocal();});});
  }
  function init() {
    state.lang = detectLang(); loadLocal();
    var select = document.getElementById('langSelect');
    if (select) { select.value = state.lang; select.addEventListener('change', function () { state.lang = select.value; var u = new URL(window.location.href); u.searchParams.set('lang', state.lang); window.history.replaceState({}, '', u.toString()); applyI18n(); }); }
    var ni = document.getElementById('noteInput'); if (ni && state.note) ni.value = state.note;
    document.getElementById('runBtn').addEventListener('click', function () { renderResult(true); });
    document.getElementById('resetBtn').addEventListener('click', function () { AXES.forEach(function (a) { state.vals[a.id] = 3; }); state.note = ''; if (ni) ni.value = ''; try { localStorage.removeItem(STORAGE_KEY); } catch (_) {} document.getElementById('resultCard').hidden = true; buildAxes(); });
    document.getElementById('copyBtn').addEventListener('click', function () { var txt = document.getElementById('scriptOut').textContent; if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(function () { showToast(t('copied')); }).catch(function () {}); });
    document.getElementById('shareBtn').addEventListener('click', function () { var shareUrl = "https://dopabrain.com/portal/tools/night-overthinking-brain-dump-calculator.html" + (state.lang === 'en' ? '#friend' : '?lang=' + state.lang + '#friend'); if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {}); });
    var storyBtn = document.getElementById('storyCardBtn');
    if (storyBtn) {
      storyBtn.dataset.storyBound = '1';
      storyBtn.addEventListener('click', function () {
        if (!window.DopaBrainStoryCard) return;
        var res = compute(); var lk = locKey();
        window.DopaBrainStoryCard.downloadStoryCard({
          slug: "night-overthinking-brain-dump-calculator", filename: "dopabrain-night-overthinking-brain-dump-calculator-card.png",
          footerUrl: "dopabrain.com/portal/tools/night-overthinking-brain-dump-calculator.html",
          emoji: "🌌", badge: "CIRCADIAN RELIEF • 2 AM BRAIN DUMP",
          headline: res.tier[lk + 'T'] || res.tier.enT, subtitle: t('meterLabel') + ': ' + res.pct + '%',
          metrics: [{ label: "Midnight Rumination", pct: res.pct, valueText: res.pct + '%', color: "#6366f1" }],
          takeawayLabel: t('scriptTitle'), takeaway: res.tier[lk + 'S'] || res.tier.enS,
          accent: "#6366f1", accent2: "#8b5cf6"
        });
        showToast(t('savedCard'));
      });
    }
    initExtra();
    window.i18n = { getLanguage: function () { return state.lang; }, setLanguage: function (l) { if (SUPPORTED.indexOf(l) !== -1) { state.lang = l; applyI18n(); } }, t: t };
    applyI18n();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
