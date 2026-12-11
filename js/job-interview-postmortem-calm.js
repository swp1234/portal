/* Post-Interview Replay & Waiting-Period Calm Kit
 * 100% browser-local, deterministic, XSS-safe (textContent only), privacy-safe, 12 languages.
 */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'ru', 'hi', 'id', 'tr'];
  var UI = {
  "en": {
    "title": "Post-Interview Replay & Waiting-Period Calm Kit | DopaBrain",
    "metaDesc": "Replaying one awkward answer on loop for 3 days while refreshing your inbox every ten minutes? Separate useful 5-minute takeaways from harsh self-rumination locally.",
    "kicker": "POST-INTERVIEW REPLAY • WAITING-PERIOD CALM",
    "heroTitle": "Post-Interview Replay & Waiting-Period Calm Kit",
    "heroLead": "Replaying one awkward answer on loop for 3 days while refreshing your inbox every ten minutes? Separate useful 5-minute takeaways from harsh self-rumination locally.",
    "chip1": "5 Replay Loops",
    "chip2": "5-Min Clean Debrief",
    "chip3": "100% Private (Local)",
    "step1Badge": "STEP 1 • CHECK YOUR POST-INTERVIEW RUMINATION SIGNALS (1 = LIGHT, 5 = ON LOOP)",
    "step1Title": "Which post-interview thought loops are draining your week?",
    "step1Sub": "Your answers stay 100% private in your local browser—zero personal details are ever sent anywhere.",
    "inputLabel": "Optional: 1 thing that went genuinely well + 1 crisp note for future interviews (100% local):",
    "ctaBtn": "Close My Post-Interview Loop",
    "resultBadge": "STEP 2 • YOUR CLEAN POST-INTERVIEW CLOSURE PLAN",
    "noteTitle": "Balanced 2-Line Interview Takeaway",
    "meterLabel": "Post-Interview Equanimity Score",
    "scriptTitle": "Clean Mental Closure Line",
    "stepsTitle": "3 Calm Moves While Waiting for Interview Decisions",
    "stickyTitle": "Is job-search uncertainty keeping your nervous system wired?",
    "stickySub": "Take the free 60-second Stress Check next",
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
    "savedCard": "1080×1920 PNG Summary Card saved!",
    "cardIdxLabel": "Index",
    "cardModeLabel": "Mode"
  },
  "ko": {
    "title": "면접 후 이불킥·결과 대기 불안 진정 키트 | DopaBrain",
    "metaDesc": "면접이 끝난 뒤 아쉬운 답변 하나만 며칠째 곱씹으며 메일함을 10분마다 새로고침하고 있나요? 유익한 5분 복기와 소모적인 자책을 비공개로 분리하세요.",
    "kicker": "면접 후 복기 과몰입 · 결과 대기 불안 진정",
    "heroTitle": "면접 후 이불킥·결과 대기 불안 진정 키트",
    "heroLead": "면접이 끝난 뒤 아쉬운 답변 하나만 며칠째 곱씹으며 메일함을 10분마다 새로고침하고 있나요? 유익한 5분 복기와 소모적인 자책을 비공개로 분리하세요.",
    "chip1": "5가지 면접 후회 루프",
    "chip2": "5분 깔끔한 복기",
    "chip3": "100% 로컬 비공개",
    "step1Badge": "1단계 • 면접 후 곱씹기·대기 불안 신호 점검 (1 = 가벼움, 5 = 계속 맴돔)",
    "step1Title": "면접 직후 지금 가장 에너지를 빼앗고 있는 생각 루프는?",
    "step1Sub": "모든 답변과 메모는 내 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다.",
    "inputLabel": "선택: 실제로 잘 답한 점 1가지 + 다음 면접용 핵심 메모 1줄 (100% 로컬):",
    "ctaBtn": "면접 후 곱씹기 정리 & 대기 평온 플랜 보기",
    "resultBadge": "2단계 • 깔끔한 면접 복기 및 대기 프로토콜",
    "noteTitle": "균형 잡힌 2줄 면접 복기 메모",
    "meterLabel": "결과 대기 평정심 지수",
    "scriptTitle": "곱씹기를 멈추는 현실 수용 문장",
    "stepsTitle": "결과를 기다리는 동안 마음을 지키는 3단계",
    "stickyTitle": "구직·이직 대기로 스트레스 지수가 계속 높은 상태인가요?",
    "stickySub": "무료 60초 스트레스 체크로 현재 긴장도 확인하기",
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
    "savedCard": "1080×1920 요약 카드를 저장했습니다!",
    "cardIdxLabel": "지수",
    "cardModeLabel": "단계"
  },
  "zh": {
    "title": "面试后自我懊悔复读与等结果冷静工具包 | DopaBrain",
    "heroTitle": "面试后自我懊悔复读与等结果冷静工具包",
    "heroLead": "为了一个略显局促的回答懊悔整整三天、每隔几分钟就盯紧邮箱？在本地剥离有价值的5分钟经验提取与折磨人的反复回放。",
    "back": "← 心理健康实验室",
    "chip3": "100% 本地隐私",
    "skip": "跳至工具正文",
    "langLabel": "语言：",
    "resetBtn": "重置",
    "storyBtn": "保存 1080×1920 总结卡片 (PNG)",
    "copyBtn": "复制脚本",
    "shareBtn": "分享工具",
    "faqTitle": "常见问题解答",
    "refTitle": "心理学框架与参考文献",
    "discTitle": "编辑与自我反思声明：",
    "discText": "本交互工作区为教育性自我反思工具，不构成临床诊断或医疗治疗。",
    "privacy": "隐私政策",
    "terms": "使用条款",
    "copied": "已复制定制方案脚本！",
    "shared": "已复制工具链接！",
    "savedCard": "已保存 1080×1920 PNG 卡片！",
    "cardIdxLabel": "指数",
    "cardModeLabel": "模式",
    "metaDesc": "面试结束后把一句没答好的话在脑海循环播放三天、每十分钟刷一次邮箱？本地拆分5分钟有效复盘与无益自我惩罚，安稳度过等待期。",
    "kicker": "面试复盘 • 停止懊悔内耗与等offer平静术",
    "chip1": "5大懊悔循环",
    "chip2": "5分钟干净复盘",
    "step1Badge": "第 1 步 • 评估面试后反复回放与等待焦虑（1 = 轻松，5 = 一直循环）",
    "step1Title": "是什么念头在面试结束后的这几天白白消耗你的精力？",
    "step1Sub": "回答和面试复盘笔记本100%留在本地，不会外泄任何求职信息。",
    "inputLabel": "选填：这场面试里我其实答得不错的1点 + 下次微调1条（100%本地）：",
    "ctaBtn": "合上面试复盘循环 & 获取平静方案",
    "resultBadge": "第 2 步 • 你的干净复盘与等待期稳心计划",
    "noteTitle": "我平衡后的2行面试复盘",
    "meterLabel": "等结果期心理平定度",
    "scriptTitle": "一键结束大脑回放的“封档宣言”",
    "stepsTitle": "等消息期间不让生活被按暂停键的3个动作",
    "stickyTitle": "漫长的求职与等offer过程是否让你的神经持续紧绷？",
    "stickySub": "做一次免费60秒即时压力水平评估",
    "stickyBtn": "压力评估 →"
  },
  "ja": {
    "title": "面接後の反省ループ停止＆結果待ちメンタルケア | DopaBrain",
    "heroTitle": "面接後の反省ループ停止＆結果待ちケアキット",
    "heroLead": "うまく言えなかった一言を何日も再生し続けていませんか？5つの反芻ループをローカルで切り分け、「5分で切り上げる振り返り」と穏やかな待ち方を作ります。",
    "back": "← メンタルウェルネス・ラボ",
    "chip3": "100% ローカル非公開",
    "skip": "ツール本文へ",
    "langLabel": "言語:",
    "resetBtn": "リセット",
    "storyBtn": "1080×1920 要約カード保存 (PNG)",
    "copyBtn": "文面をコピー",
    "shareBtn": "ツールを共有",
    "faqTitle": "よくある質問",
    "refTitle": "心理学フレームワーク・参考文献",
    "discTitle": "編集および自己省察に関する注記:",
    "discText": "本ツールは教育目的の自己省察ワークスペースであり、臨床診断や医療行為ではありません。",
    "privacy": "プライバシーポリシー",
    "terms": "利用規約",
    "copied": "カスタム文面をコピーしました！",
    "shared": "ツールリンクをコピーしました！",
    "savedCard": "1080×1920 PNG カードを保存しました！",
    "cardIdxLabel": "指数",
    "cardModeLabel": "モード",
    "metaDesc": "面接での失敗発言を3日間も頭の中で再生し、10分おきにメールを更新していませんか？5分間の有益な振り返りと無益な自己責めをローカルで切り離します。",
    "kicker": "面接後ケア • 反芻ループ停止＆結果待ちの落ち着き",
    "chip1": "5つの反芻ループ",
    "chip2": "5分で振り返り終了",
    "step1Badge": "STEP 1 • 面接後のぐるぐる思考度を評価（1 = 軽い、5 = 止まらない）",
    "step1Title": "面接が終わってから今の気力を一番削っている思考ループは何ですか？",
    "step1Sub": "回答や面接メモはブラウザ内だけに保存され、外部には一切送信されません。",
    "inputLabel": "任意：実はよく話せた点1つ＋次回への短い改善メモ1行（100% ローカル）：",
    "ctaBtn": "反省ループを閉じて平穏プランを作る",
    "resultBadge": "STEP 2 • きれいな区切りと結果待ちリカバリー手順",
    "noteTitle": "バランスの取れた2行の面接メモ",
    "meterLabel": "結果待ちの平穏スコア",
    "scriptTitle": "脳内再生を終わらせる区切りの一言",
    "stepsTitle": "選考結果を待つ間も日常を取り戻す3つの行動",
    "stickyTitle": "転職・就活の連続ストレスで神経が張り詰めていませんか？",
    "stickySub": "無料の60秒ストレスチェックを試す",
    "stickyBtn": "ストレス診断 →"
  },
  "es": {
    "skip": "Ir a la herramienta",
    "back": "← Wellness Lab",
    "langLabel": "Idioma:",
    "resetBtn": "Reiniciar",
    "storyBtn": "Guardar tarjeta resumen 1080×1920 (PNG)",
    "copyBtn": "Copiar frase",
    "shareBtn": "Compartir herramienta",
    "faqTitle": "Preguntas frecuentes",
    "refTitle": "Marcos psicológicos y referencias",
    "discTitle": "Aviso editorial de autorreflexión:",
    "discText": "Este espacio interactivo es una herramienta educativa de autorreflexión, no diagnóstico clínico ni tratamiento médico.",
    "privacy": "Privacidad",
    "terms": "Términos",
    "copied": "¡Frase copiada!",
    "shared": "¡Enlace copiado!",
    "savedCard": "¡Tarjeta PNG 1080×1920 guardada!",
    "cardIdxLabel": "Índice",
    "cardModeLabel": "Modo",
    "title": "Calma Post-Entrevista Laboral y Espera Sin Rumiación | DopaBrain",
    "heroTitle": "Kit de Calma Post-Entrevista y Espera de Resultados",
    "heroLead": "¿Repasando una frase torpe sin parar mientras recargas tu correo cada 10 minutos? Extrae 2 aprendizajes útiles en 5 min y cierra el bucle mental en local.",
    "metaDesc": "¿Repitiendo una respuesta imperfecta 3 días mientras actualizas el correo cada 10 minutos? Separa aprendizaje breve de 5 min de la autocrítica en local.",
    "kicker": "POST-ENTREVISTA • CALMA EN LA ESPERA",
    "chip1": "5 Bucles Post-Charla",
    "chip2": "Cierre en 5 Min",
    "chip3": "100 % Privado (Local)",
    "step1Badge": "PASO 1 • MIDE TU RUMIACIÓN TRAS LA ENTREVISTA (1 = LIGERO, 5 = EN BUCLE)",
    "step1Title": "¿Qué pensamientos tras la entrevista están agotando tu semana?",
    "step1Sub": "Tus respuestas quedan 100 % privadas en tu navegador; ningún dato sale de aquí.",
    "inputLabel": "Opcional: 1 cosa que salió bien + 1 ajuste breve para futuras entrevistas (100 % local):",
    "ctaBtn": "Cerrar mi Bucle Post-Entrevista",
    "resultBadge": "PASO 2 • TU PLAN DE CIERRE LIMPIO POST-ENTREVISTA",
    "noteTitle": "Balance Equilibrado en 2 Líneas",
    "meterLabel": "Ecuanimidad Post-Entrevista",
    "scriptTitle": "Frase de Cierre Mental Limpio",
    "stepsTitle": "3 Pasos Serenos Mientras Esperas Respuesta de Selección",
    "stickyTitle": "¿La incertidumbre laboral mantiene tenso tu sistema nervioso?",
    "stickySub": "Haz gratis el Test de Estrés en 60 segundos",
    "stickyBtn": "Test Estrés →"
  },
  "pt": {
    "skip": "Ir para a ferramenta",
    "back": "← Wellness Lab",
    "langLabel": "Idioma:",
    "resetBtn": "Redefinir",
    "storyBtn": "Salvar card resumo 1080×1920 (PNG)",
    "copyBtn": "Copiar frase",
    "shareBtn": "Compartilhar",
    "faqTitle": "Perguntas frequentes",
    "refTitle": "Referências psicológicas",
    "discTitle": "Aviso editorial de autorreflexão:",
    "discText": "Este espaço interativo é uma ferramenta educativa de autorreflexão, não diagnóstico clínico ou tratamento médico.",
    "privacy": "Privacidade",
    "terms": "Termos",
    "copied": "Frase copiada!",
    "shared": "Link copiado!",
    "savedCard": "Card PNG 1080×1920 salvo!",
    "cardIdxLabel": "Índice",
    "cardModeLabel": "Modo",
    "title": "Kit de Calma Pós-Entrevista de Emprego e Espera | DopaBrain",
    "heroTitle": "Kit de Calma Pós-Entrevista e Espera de Resultado",
    "heroLead": "Repetindo uma resposta na cabeça sem parar enquanto checa e-mail a cada 10 minutos? Extraia 2 notas práticas em 5 min e feche o loop mental localmente.",
    "metaDesc": "Repassando uma resposta imperfeita há 3 dias enquanto atualiza o e-mail a cada 10 minutos? Separe 5 minutos de aprendizado útil da autocrítica localmente.",
    "kicker": "PÓS-ENTREVISTA • CALMA NO PERÍODO DE ESPERA",
    "chip1": "5 Loops Pós-Entrevista",
    "chip2": "Balanço de 5 Min",
    "chip3": "100 % Privado (Local)",
    "step1Badge": "PASSO 1 • AVALIE A RUMINAÇÃO PÓS-ENTREVISTA (1 = LEVE, 5 = EM LOOP)",
    "step1Title": "Quais pensamentos após a entrevista estão drenando sua semana?",
    "step1Sub": "Suas respostas ficam 100 % privadas no navegador; nada pessoal é enviado.",
    "inputLabel": "Opcional: 1 ponto que foi muito bem + 1 ajuste simples para próximas entrevistas (100 % local):",
    "ctaBtn": "Encerrar Loop Pós-Entrevista",
    "resultBadge": "PASSO 2 • SEU PLANO LIMPO DE FECHAMENTO PÓS-ENTREVISTA",
    "noteTitle": "Síntese Equilibrada em 2 Linhas",
    "meterLabel": "Equanimidade Pós-Entrevista",
    "scriptTitle": "Frase de Encerramento Mental Limpo",
    "stepsTitle": "3 Movimentos Calmos Enquanto Aguarda o Retorno",
    "stickyTitle": "A incerteza do processo seletivo está deixando seu corpo tenso?",
    "stickySub": "Faça grátis o Check-up de Estresse em 60 segundos",
    "stickyBtn": "Check Estresse →"
  },
  "de": {
    "title": "Nach dem Vorstellungsgespräch: Grübeln & Warten beruhigen | DopaBrain",
    "heroTitle": "Vorstellungsgespräch-Nachlese & Wartezeit-Ruhe",
    "heroLead": "Hängst du seit Tagen an einem einzigen stolpernden Satz? Unterscheide lokal 5 Minuten nützliches Feedback von sinnloser Selbstkritik und schütze deine Wartezeit.",
    "back": "← Mental-Wellness-Labor",
    "chip3": "100 % Privat (Lokal)",
    "skip": "Zum Tool springen",
    "langLabel": "Sprache:",
    "resetBtn": "Zurücksetzen",
    "storyBtn": "1080×1920 Infokarte speichern (PNG)",
    "copyBtn": "Text kopieren",
    "shareBtn": "Tool teilen",
    "faqTitle": "Häufig gestellte Fragen",
    "refTitle": "Psychologische Modelle & Referenzen",
    "discTitle": "Hinweis zur Selbstreflexion:",
    "discText": "Dieser interaktive Bereich dient der edukativen Selbstreflexion und ersetzt keine klinische Diagnose oder Behandlung.",
    "privacy": "Datenschutz",
    "terms": "Nutzungsbedingungen",
    "copied": "Plan-Text kopiert!",
    "shared": "Tool-Link kopiert!",
    "savedCard": "1080×1920 PNG-Karte gespeichert!",
    "cardIdxLabel": "Index",
    "cardModeLabel": "Modus",
    "metaDesc": "Eine unperfekte Antwort 3 Tage lang in Dauerschleife abspielen und alle 10 Min. das Postfach checken? Trenne 5-Min-Lehren lokal von hartem Grübeln.",
    "kicker": "BEWERBUNGS-RUHE • GRÜBELSCHLEIFEN STOPPEN",
    "chip1": "5 Grübelschleifen",
    "chip2": "5-Min-Abschluss",
    "step1Badge": "SCHRITT 1 • GEDANKENSCHLEIFEN PRÜFEN (1 = LOCKER, 5 = ENDLOSSCHLEIFE)",
    "step1Title": "Welche Gedankenspirale saugt dir nach dem Gespräch Energie ab?",
    "step1Sub": "Alle Eingaben bleiben zu 100 % privat und lokal in deinem Browser.",
    "inputLabel": "Optional: 1 Punkt, der echt gut lief + 1 knappe Notiz fürs nächste Mal (100 % lokal):",
    "ctaBtn": "Mein Grübel-Abschlussprotokoll bauen",
    "resultBadge": "SCHRITT 2 • DEIN SAUBERER ABSCHLUSS & WARTEZEIT-PLAN",
    "noteTitle": "Meine faire 2-Zeilen-Nachlese",
    "meterLabel": "Wartezeit-Gelassenheit",
    "scriptTitle": "Klare mentale Schlusszeile",
    "stepsTitle": "3 ruhige Schritte während der Wartezeit auf Rückmeldung",
    "stickyTitle": "Hält der Bewerbungsstress dein Nervensystem dauerhaft unter Strom?",
    "stickySub": "Kostenlosen 60-Sek-Stresscheck machen",
    "stickyBtn": "Stress-Check →"
  },
  "fr": {
    "title": "Après l’Entretien : Stopper la Rumination & Attendre Sereinement | DopaBrain",
    "heroTitle": "Kit Calme Après-Entretien & Attente de Réponse",
    "heroLead": "Vous rejouez une phrase imparfaite en boucle ? Faites le tri en local entre un bilan utile de 5 minutes et la rumination stérile pour vivre l’attente sereinement.",
    "back": "← Labo Bien-Être Mental",
    "chip3": "100 % Privé (Local)",
    "skip": "Aller à l’outil",
    "langLabel": "Langue :",
    "resetBtn": "Réinitialiser",
    "storyBtn": "Enregistrer carte Résumé 1080×1920 (PNG)",
    "copyBtn": "Copier le script",
    "shareBtn": "Partager l’outil",
    "faqTitle": "Questions fréquentes",
    "refTitle": "Cadres psychologiques & références",
    "discTitle": "Avertissement éditorial d’autoréflexion :",
    "discText": "Cet espace interactif est un outil pédagogique d’autoréflexion, non un diagnostic clinique ni un traitement médical.",
    "privacy": "Confidentialité",
    "terms": "Conditions",
    "copied": "Script copié !",
    "shared": "Lien de l’outil copié !",
    "savedCard": "Carte PNG 1080×1920 enregistrée !",
    "cardIdxLabel": "Indice",
    "cardModeLabel": "Mode",
    "metaDesc": "Une réponse maladroite tourne en boucle depuis 3 jours pendant que vous rafraîchissez vos mails ? Séparez en local 5 min d’enseignements utiles de l’auto-flagellation.",
    "kicker": "SÉRÉNITÉ CANDIDAT • APRÈS-ENTRETIEN",
    "chip1": "5 boucles d’esprit",
    "chip2": "Bilan net 5 min",
    "step1Badge": "ÉTAPE 1 • ÉVALUER LES RUMINATIONS (1 = LÉGER, 5 = EN BOUCLE)",
    "step1Title": "Quelle boucle mentale épuise votre semaine depuis cet entretien ?",
    "step1Sub": "Vos notes restent 100 % locales dans votre navigateur, rien n’est transmis.",
    "inputLabel": "Optionnel : 1 point vraiment réussi + 1 note brève pour la suite (100 % local) :",
    "ctaBtn": "Clore la boucle après-entretien",
    "resultBadge": "ÉTAPE 2 • VOTRE BILAN CLAIR & ATTENTE APAISÉE",
    "noteTitle": "Mon bilan équilibré en 2 lignes",
    "meterLabel": "Sérénité pendant l’attente",
    "scriptTitle": "Phrase nette de clôture mentale",
    "stepsTitle": "3 réflexes apaisants en attendant le retour recruteur",
    "stickyTitle": "L’incertitude de la recherche maintient-elle votre système nerveux tendu ?",
    "stickySub": "Faire le test gratuit Stress en 60 s",
    "stickyBtn": "Test Stress →"
  },
  "ru": {
    "title": "Спокойствие после собеседования | DopaBrain",
    "heroTitle": "Спокойствие после собеседования",
    "heroLead": "Остановите прокручивание ответов и стресс ожидания оффера за 5 минут.",
    "back": "← Wellness Lab"
  },
  "hi": {
    "title": "पोस्ट-इंटरव्यू रीप्ले व वेटिंग काम किट | DopaBrain",
    "heroTitle": "पोस्ट-इंटरव्यू रीप्ले व वेटिंग काम किट",
    "heroLead": "इंटरव्यू के बाद की गलतियाँ दोहराना और ईमेल रिफ्रेश करने की चिंता 5 मिनट में शांत करें।",
    "back": "← Wellness Lab"
  },
  "id": {
    "title": "Kit Tenang Pasca-Wawancara Kerja | DopaBrain",
    "heroTitle": "Kit Tenang Pasca-Wawancara Kerja",
    "heroLead": "Hentikan overthinking jawaban wawancara dan stres menunggu kabar HRD dalam 5 menit.",
    "back": "← Wellness Lab"
  },
  "tr": {
    "title": "Mülakat Sonrası Düşünce Durdurma Kiti | DopaBrain",
    "heroTitle": "Mülakat Sonrası Düşünce Durdurma Kiti",
    "heroLead": "Mülakat sonrası pişmanlık döngüsünü ve sonuç bekleme kaygısını 5 dk’da kapatın.",
    "back": "← Wellness Lab"
  }
};

  var AXES = [
  {
    "id": "cringe_replay",
    "en": "Highlight-Reel Cringe — Replaying one imperfect answer while erasing 9 good answers",
    "ko": "실수 확대 재생 — 잘한 9개 답변은 잊고 아쉬운 1문장만 무한 재생함",
    "zh": "高光黑历史回放——自动抹掉答得好的9题，单曲循环略卡壳的那1句",
    "ja": "失敗ハイライト再生——上手く答えた9問を忘れ、噛んだ1文だけ無限再生する",
    "de": "Fauxpas-Endlosschleife: 9 gute Antworten vergessen, 1 Stolperer endlos abspielen",
    "fr": "Boucle sélective : oublier 9 bonnes réponses pour rejouer 1 phrase hésitante",
    "es": "Repetición selectiva — Reproducir 1 respuesta floja borrando las 9 que diste bien",
    "pt": "Replay seletivo — Repetir 1 resposta imperfeita apagando as 9 que você mandou bem"
  },
  {
    "id": "inbox_refresh",
    "en": "Inbox Refresh Reflex — Checking email and phone notifications dozens of times daily",
    "ko": "메일함 강박 새로고침 — 결과 연락이 왔는지 하루 수십 번 폰을 확인함",
    "zh": "强迫性刷新收件箱——一天解锁手机查看邮件几十次",
    "ja": "受信箱の連続更新——合否メールが来ていないか1日何十回もスマホを見る",
    "de": "Postfach-Zwang: Dutzende Male täglich Mails und Handy checken",
    "fr": "Réflexe d’actualisation : vérifier mails et notifications des dizaines de fois",
    "es": "Reflejo de actualizar bandeja — Mirar correo y teléfono decenas de veces al día",
    "pt": "Reflexo de atualizar e-mail — Conferir caixa e notificações dezenas de vezes ao dia"
  },
  {
    "id": "mind_reading_panel",
    "en": "Panel Mind-Reading — Interpreting a busy interviewer’s neutral face as certain rejection",
    "ko": "면접관 표정 독심술 — 피곤하거나 무표정한 반응을 탈락 확정으로 해석함",
    "zh": "读心术脑补面试官——把对方疲惫或平常面孔直接翻译成“完蛋了我挂了”",
    "ja": "面接官の表情深読み——疲れた無表情を「不採用確定のサイン」と解釈する",
    "de": "Gedankenlesen: neutrales Gesicht eines müden Interviewers als Absage deuten",
    "fr": "Lecture de pensée : prendre le visage neutre ou fatigué du jury pour un rejet sûr",
    "es": "Leer caras neutras — Interpretar el gesto cansado del entrevistador como rechazo seguro",
    "pt": "Leitura mental do painel — Achar que um rosto cansado do entrevistador significa reprovação"
  },
  {
    "id": "all_eggs_basket",
    "en": "Single-Outcome Attachment — Putting your whole mood and future on this one role",
    "ko": "단일 결과 올인 — 이 한 자리의 합불에 내 자존감과 미래 전체를 걸어둠",
    "zh": "单一结果孤注一掷——把全部情绪价值和未来人生押注在这一轮结果上",
    "ja": "1社に全賭け——この1枠の合否に自分の全価値と未来を背負わせている",
    "de": "Alles auf eine Karte: eigene Stimmung komplett an diese eine Stelle hängen",
    "fr": "Tout miser sur une seule issue en liant toute son estime à ce poste unique",
    "es": "Todo en una sola carta — Colgar tu ánimo entero y tu futuro de esa única vacante",
    "pt": "Tudo em uma única vaga — Pendurar todo o seu humor e futuro nessa única entrevista"
  },
  {
    "id": "delayed_silences",
    "en": "Silence Catastrophizing — Assuming 4 quiet days means disaster rather than slow HR scheduling",
    "ko": "침묵 확대 해석 — 내부 결재 지연일 뿐인데 연락이 늦어지면 무조건 탈락이라 단정함",
    "zh": "把“流程安静”灾难化——才静了三四天就脑补惨剧，忽略HR内部签字慢",
    "ja": "沈黙の破局視——4日連絡がないだけで社内調整の遅れではなく落選と決めつける",
    "de": "Schweigen katastrophisieren: 4 stille Tage als Desaster statt langsamer HR-Freigabe",
    "fr": "Catastropher le silence : voir 4 jours sans nouvelles comme un échec et non de la lenteur RH",
    "es": "Catastrofismo ante silencios — Pensar que 4 días sin noticias es desastre y no agenda lenta de RR. HH.",
    "pt": "Catastrofizar silêncios — Achar que 4 dias sem resposta é rejeição e não agenda lenta de RH"
  }
];

  var TIERS = {
  "low": {
    "en": {
      "T": "Heavy Post-Interview Loop — Archive the Debrief & Reclaim Today",
      "D": "Research on post-event processing shows replaying social performances selectively amplifies perceived flaws while hiding what went right. Hiring decisions also depend heavily on internal headcount, timing, and budget—factors outside your control.",
      "S": "\"I did my part in that room. Replaying my answers will not change a hiring committee’s calendar—today belongs back to my life.\"",
      "L": [
        "Write 1 strength + 1 tweak in 2 minutes, then declare the postmortem officially CLOSED.",
        "Limit inbox checks to 2 fixed windows per day (11 AM and 4 PM) instead of every 10 minutes.",
        "Do one completely non-career physical or joyful activity tonight to break waiting-room limbo."
      ]
    },
    "ko": {
      "T": "면접 복기 과몰입 — 5분 메모로 복기를 종결하고 오늘의 일상을 되찾으세요",
      "D": "사후 반추 연구에 따르면 면접 직후 기억은 실수만 3배 크게 확대합니다. 게다가 채용 결과에는 내부 예산·타이밍·포지션 적합도 등 내 통제 밖 변수가 매우 큽니다. 5분 메모 후 복기 창을 닫으세요.",
      "S": "\"나는 그 자리에서 최선을 다했어. 지금 머릿속으로 되감기해도 면접관의 일정은 바뀌지 않아. 오늘 하루는 내 삶으로 돌려놓을게.\"",
      "L": [
        "잘한 점 1개 + 개선점 1개만 2분 안에 적고 이번 면접 복기를 공식 종료 선언하세요.",
        "메일함 확인은 오전 11시·오후 4시 딱 2회로 제한해 강박 루프를 끊으세요.",
        "오늘 저녁은 취업·이직과 무관한 운동이나 산책으로 뇌의 대기 모드를 끄세요."
      ]
    },
    "zh": {
      "T": "高强度回放内耗——立刻封档并把今天还给自己",
      "D": "“事后反刍加工”(Post-Event Processing)研究显示，社交或表现后的回放会选择性放大微瑕而屏蔽成功处；且录用常受内部编制、时点与预算左右。",
      "S": "“面试房间里的部分我已尽力完成。脑内重播改变不了招聘委员会的排期——今天重新属于我的真实生活。”",
      "L": [
        "用2分钟写“1个优势+1条下次微调”，然后正式宣布本场复盘已归档封存",
        "把查看邮箱缩减为每天上午11点与下午4点两次固定检查，不再每10分钟看一次",
        "今晚安排一件完全不沾求职、有运动感或快乐感的活动打破悬空感"
      ]
    },
    "ja": {
      "T": "強い反芻ループ——振り返りを「封印」して今日を取り戻す",
      "D": "事後反芻（Post-Event Processing）研究では、出来事後の脳内再生は自分の欠点だけを拡大し、成功点を隠すことが分かっています。採否は社内予算や枠など本人以外の要因も大きいです。",
      "S": "「あの部屋でできることはやり切った。頭の中で再生しても選考会議の日時は変わらない。今日は私の時間に戻す。」",
      "L": [
        "2分で「良かった点1つ＋次回の微調整1つ」を書き、これで復習終了と宣言する",
        "メール確認を1日2回（11時と16時）の固定時間だけに制限する",
        "今夜は就活と無関係な運動や楽しみの予定を入れて待機ループを断つ"
      ]
    },
    "de": {
      "T": "Starke Nach-Grübelschleife — Akte schließen & den Tag zurückholen",
      "D": "Forschung zu Post-Event Processing zeigt: Mentales Wiederabspielen vergrößert kleine Patzer massiv. Zudem hängen Zusagen oft an internen Budgets und Timings.",
      "S": "„Ich habe im Gespräch mein Bestes gegeben. Grübeln beschleunigt keinen HR-Kalender — heute gehört wieder mir.“",
      "L": [
        "In 2 Min. 1 Stärke + 1 Lehren-Punkt notieren und die Nachlese offiziell SCHLIESSEN",
        "Postfach-Checks auf 2 feste Zeiten (11 & 16 Uhr) statt alle 10 Min. begrenzen",
        "Heute Abend bewusst eine Aktivität ganz ohne Job-Bezug unternehmen"
      ]
    },
    "fr": {
      "T": "Forte rumination post-entretien — Classez le dossier & reprenez votre journée",
      "D": "Les recherches sur le traitement post-événement montrent que rejouer une scène grossit sélectivement les défauts. L’issue dépend aussi de budgets et calendriers internes.",
      "S": "« J’ai fait ma part dans cette salle. Rejouer mes phrases ne changera pas leur agenda — aujourd’hui m’appartient. »",
      "L": [
        "Noter en 2 min 1 point fort + 1 ajustement puis déclarer le débrief CLOS",
        "Limiter la boîte mail à 2 vérifications fixes (11h et 16h)",
        "Faire ce soir une activité physique ou plaisante 100 % hors recherche d’emploi"
      ]
    },
    "es": {
      "T": "Bucle intenso post-entrevista — Archiva el balance y recupera tu día",
      "D": "Estudios de procesamiento post-evento muestran que repasar charlas sociales amplifica fallos percibidos y oculta aciertos. Además, las contrataciones dependen mucho de presupuesto y tiempos internos ajenos a ti.",
      "S": "«Hice mi parte en esa sala. Repasar frases no acelera la agenda del comité — hoy vuelve a pertenecer a mi vida.»",
      "L": [
        "Anota 1 acierto + 1 ajuste en 2 minutos y declara oficialmente CERRADO el análisis.",
        "Limita revisar correo a 2 horarios fijos (11 AM y 4 PM) en vez de cada 10 minutos.",
        "Haz hoy una actividad física o grata totalmente ajena al empleo para cortar la espera en vilo."
      ]
    },
    "pt": {
      "T": "Loop intenso pós-entrevista — Arquive o balanço e retome seu dia",
      "D": "Pesquisas sobre processamento pós-evento mostram que rever conversas amplia erros percebidos e apaga acertos. Além disso, contratações dependem muito de orçamento e agenda interna fora do seu controle.",
      "S": "«Fiz minha parte naquela sala. Ficar reeditando respostas não muda o calendário do RH — hoje volta a pertencer à minha vida.»",
      "L": [
        "Anote 1 ponto forte + 1 ajuste em 2 minutos e declare o balanço oficialmente ENCERRADO.",
        "Limite checar e-mail para 2 horários fixos (11h e 16h) em vez de a cada 10 minutos.",
        "Faça hoje uma atividade física ou prazerosa fora de trabalho para quebrar a espera tensa."
      ]
    }
  },
  "mid": {
    "en": {
      "T": "Mild Waiting Limbo — Batch Email Checks & Keep Momentum Moving",
      "D": "You have good perspective overall; keeping one or two light parallel actions prevents any single role from holding your mood hostage.",
      "S": "\"Hiring timelines are slow by nature; silence is logistics, not a verdict.\"",
      "L": [
        "Send one brief, gracious thank-you note if appropriate, then step back.",
        "Set a calm calendar reminder to follow up politely after 7 business days.",
        "Keep your normal sleep, exercise, and friend plans intact all week."
      ]
    },
    "ko": {
      "T": "가벼운 대기 초조함 — 메일 확인을 묶고 다음 기회의 파이프라인을 가볍게 유지하세요",
      "D": "전반적으로 균형 잡힌 시각을 갖고 계십니다. 결과 통보를 기다리는 동안 가벼운 병행 루틴만 유지하면 흔들리지 않습니다.",
      "S": "\"채용 절차는 원래 느려. 연락이 아직 없는 건 행정 일정이지 내 가치에 대한 판정이 아니야.\"",
      "L": [
        "필요하다면 짧은 감사 메일 1통만 보내고 깔끔하게 손을 떼세요.",
        "영업일 기준 7일 뒤에 정중히 문의할 캘린더 알림 1개만 걸어두세요.",
        "결과와 무관하게 이번 주 수면·운동·지인 약속 루틴을 그대로 지키세요."
      ]
    },
    "zh": {
      "T": "轻度悬停感——批处理邮件，继续推进其他线保持手感",
      "D": "你的整体视角挺稳；手头保有另外一两个轻量并行的选项，就能避免单个机会绑架全周心情。",
      "S": "“招聘流程本就迟缓；安静多半只是排期流转，不等于判决书。”",
      "L": [
        "若尚未致谢，发一封简短得体的感谢信后便潇洒退后一步",
        "在日历设一个7个工作日后的礼貌跟进提醒，其余时间不再挂怀",
        "这周照常睡好、运动、和朋友吃饭，别暂停日常节律"
      ]
    },
    "ja": {
      "T": "軽い宙ぶらりん状態——確認をまとめつつ並行ペースを保つ",
      "D": "客観性は保てています。他に1〜2件の並行アクションや楽しみを残すと1社に心を人質に取られません。",
      "S": "「採用フローはもともと遅いもの。沈黙は手続き待ちであって結果ではない。」",
      "L": [
        "必要なら簡潔なお礼メールを1通送ったら一度頭から手放す",
        "7営業日後に丁寧なフォローを送るリマインダーだけ予定に入れる",
        "睡眠・運動・友人との予定を今週も通常通り守る"
      ]
    },
    "de": {
      "T": "Leichte Warteschleife — Checks bündeln & eigenen Rhythmus halten",
      "D": "Deine Einordnung ist gut; ein oder zwei parallele Optionen verhindern, dass eine einzige Stelle deine Woche bestimmt.",
      "S": "„Einstellungsprozesse dauern nun mal; Funkstille ist Logistik, kein Urteil.“",
      "L": [
        "Gegebenenfalls eine knappe, freundliche Dankesmail senden und dann loslassen",
        "Ruhige Erinnerung für ein höfliches Nachhaken nach 7 Werktagen setzen",
        "Schlaf, Sport und Freundestreffen diese Woche normal fortführen"
      ]
    },
    "fr": {
      "T": "Légère attente en suspens — Groupez vos suivis & gardez votre élan",
      "D": "Votre recul est bon ; conserver une ou deux pistes parallèles évite qu’une seule réponse dicte votre humeur.",
      "S": "« Les délais de recrutement sont lents par nature ; le silence est administratif, pas un verdict. »",
      "L": [
        "Envoyer si pertinent un bref mot de remerciement puis lâcher prise",
        "Placer un rappel calme de relance polie après 7 jours ouvrés",
        "Maintenir intactes vos habitudes de sommeil, sport et sorties"
      ]
    },
    "es": {
      "T": "Espera algo inquieta — Agrupa el correo y mantén tu ritmo",
      "D": "Conservas buena perspectiva; mantener otras gestiones leves evita que una sola vacante secuestre tu ánimo.",
      "S": "«Los procesos de selección van lentos; el silencio es logística, no veredicto.»",
      "L": [
        "Envía una nota breve de agradecimiento si aplica, y suelta.",
        "Pon un recordatorio sereno tras 7 días hábiles para consultar con cortesía.",
        "Mantén intactos sueño, ejercicio y planes sociales toda la semana."
      ]
    },
    "pt": {
      "T": "Espera moderada — Agrupe checagens e mantenha seu ritmo",
      "D": "Você tem boa perspectiva; manter outros passos leves em paralelo evita ficar refém de uma só resposta.",
      "S": "«Processos seletivos são lentos por natureza; silêncio é logística, não veredicto.»",
      "L": [
        "Envie uma nota breve de agradecimento se couber e siga em frente.",
        "Marque um lembrete calmo na agenda para cobrar retorno educadamente após 7 dias úteis.",
        "Mantenha sono, exercício e encontros com amigos intactos na semana."
      ]
    }
  },
  "high": {
    "en": {
      "T": "Grounded Career Equanimity — Strong Long-Game Mindset",
      "D": "You treat interviews as two-way conversations rather than personal verdicts. Keep that calm clarity as offers and next steps unfold.",
      "S": "\"Every interview sharpens my clarity on the exact team and role I want next.\"",
      "L": [
        "Save your 2-line notes in a reusable interview prep log.",
        "Celebrate showing up and articulating your work clearly.",
        "Rest well so you bring fresh energy to the next conversation."
      ]
    },
    "ko": {
      "T": "단단한 구직 평정심 — 건강한 장기전 마인드를 유지하고 있습니다",
      "D": "면접을 일방적 심판이 아닌 상호 적합성 대화로 바라보는 건강한 태도입니다. 이 차분한 중심을 끝까지 지키세요.",
      "S": "\"모든 면접은 내가 진짜 원하는 팀과 역할을 더 선명하게 만드는 과정이다.\"",
      "L": [
        "2줄 복기 메모를 나만의 면접 노트 폴더에 가볍게 쌓아 두세요.",
        "긴장되는 자리에 당당히 임해 내 경험을 설명한 스스로를 칭찬하세요.",
        "다음 대화를 위해 충분히 쉬며 맑은 에너지를 유지하세요."
      ]
    },
    "zh": {
      "T": "从容的长期主义求职心态——稳若磐石",
      "D": "你把面试视为双向匹配的对话，而不是单方面的自尊审判，这份平稳感正是下一次谈判的最大筹码。",
      "S": "“每一次对话都在帮我看清自己真正想加入什么团队和岗位。”",
      "L": [
        "把每次简练的2行心得存进可复用的面试备忘库",
        "肯定自己每次坦然赴约并清晰表达专业价值的勇气",
        "好好休息，带着饱满的新鲜状态迎接下一次交谈"
      ]
    },
    "ja": {
      "T": "落ち着いた長期視点——面談を対等な対話と捉えられている",
      "D": "面接を「人格の審判」ではなく「双方の相性確認」として受け止められており、非常に健全な軸があります。",
      "S": "「どの面接も、自分が本当に望むチームと役割を明確にしてくれる。」",
      "L": [
        "2行の振り返りメモを再利用可能な面接ログに蓄積する",
        "準備して自分の仕事を堂々と語れたこと自体を労う",
        "次の機会にフレッシュなエネルギーを出せるようしっかり休む"
      ]
    },
    "de": {
      "T": "Souveräne Karriere-Gelassenheit — starkes Langfrist-Mindset",
      "D": "Du siehst Interviews als Gespräche auf Augenhöhe statt als Urteil über deinen Wert — ideal für weitere Runden.",
      "S": "„Jedes Gespräch schärft meinen Blick für das richtige Team und die passende Rolle.“",
      "L": [
        "Deine knappen 2-Zeilen-Notizen im eigenen Interview-Log sammeln",
        "Anerkennen, wie klar du deine Arbeit präsentiert hast",
        "Gut ausruhen für frische Energie im nächsten Gespräch"
      ]
    },
    "fr": {
      "T": "Sérénité solide — excellente posture de long terme",
      "D": "Vous abordez les entretiens comme un échange mutuel et non un jugement personnel, ce qui renforce vos futures discussions.",
      "S": "« Chaque échange précise exactement le type d’équipe et de poste que je recherche. »",
      "L": [
        "Archiver vos notes en 2 lignes dans votre carnet d’entretiens",
        "Reconnaître la clarté avec laquelle vous avez présenté votre travail",
        "Bien vous reposer pour aborder le prochain échange avec fraîcheur"
      ]
    },
    "es": {
      "T": "Ecuanimidad sólida — Mentalidad de largo plazo",
      "D": "Vives las entrevistas como conversaciones mutuas, no juicios personales. Sigue así mientras llegan respuestas.",
      "S": "«Cada entrevista afina mi claridad sobre el equipo y rol exactos que quiero.»",
      "L": [
        "Guarda tus 2 notas en un registro reutilizable de entrevistas.",
        "Reconócete haber explicado tu trabajo con claridad.",
        "Descansa bien para llevar energía fresca a tu próxima charla."
      ]
    },
    "pt": {
      "T": "Equanimidade sólida — Mentalidade firme de longo prazo",
      "D": "Você encara entrevistas como conversas de mão dupla, não julgamentos pessoais. Continue assim.",
      "S": "«Cada entrevista afina minha clareza sobre o time e papel exatos que eu busco.»",
      "L": [
        "Salve suas 2 notas num diário reaproveitável de preparo.",
        "Reconheça ter apresentado seu trabalho com clareza.",
        "Descanse bem para levar energia renovada à próxima conversa."
      ]
    }
  }
};

  var STORAGE_KEY = "dopabrain_interview_postmortem_v1";
  var state = { lang: 'en', vals: {}, note: '' };
  AXES.forEach(function (a) { state.vals[a.id] = 3; });

  function detectLang() {
    var p = new URLSearchParams(window.location.search).get('lang');
    if (p && SUPPORTED.indexOf(p.toLowerCase()) !== -1) return p.toLowerCase();
    var nav = (navigator.language || 'en').slice(0, 2).toLowerCase();
    return SUPPORTED.indexOf(nav) !== -1 ? nav : 'en';
  }

  function t(key) {
    return (UI[state.lang] && UI[state.lang][key]) || UI.en[key] || '';
  }

  function loc(o) {
    if (!o) return '';
    return o[state.lang] || o.en || '';
  }

  function pickTier(tierObj) {
    return tierObj[state.lang] || tierObj.en;
  }

  function sendSafeEvent(band) {
    if (typeof window.gtag === 'function') {
      window.gtag('event', "interview_postmortem_complete", {
        tool_slug: "job-interview-postmortem-calm",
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
    var tObj = pickTier(res.tier);

    document.getElementById('verdictTitle').textContent = tObj.T;
    document.getElementById('verdictDesc').textContent = tObj.D;
    document.getElementById('pctOut').textContent = res.pct + '%';
    document.getElementById('pctBar').style.width = res.pct + '%';
    document.getElementById('scriptOut').textContent = tObj.S;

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
    tObj.L.forEach(function (item) {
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
      var shareUrl = "https://dopabrain.com/portal/tools/job-interview-postmortem-calm.html" + (state.lang === 'en' ? '' : '?lang=' + state.lang);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl).then(function () { showToast(t('shared')); }).catch(function () {});
      }
    });
    document.getElementById('storyCardBtn').addEventListener('click', function () {
      if (!window.DopaBrainStoryCard) return;
      var res = compute();
      var tObj = pickTier(res.tier);
      window.DopaBrainStoryCard.downloadStoryCard({
        slug: "job-interview-postmortem-calm",
        filename: "dopabrain-job-interview-postmortem-calm-card.png",
        badge: t('kicker'),
        headline: tObj.T,
        subtitle: t('meterLabel') + ': ' + res.pct + '%',
        metrics: [
          { label: t('cardIdxLabel') || 'Index', value: res.pct + '%' },
          { label: t('cardModeLabel') || 'Mode', value: res.band.toUpperCase() }
        ],
        quote: tObj.S,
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
