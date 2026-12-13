/* DopaBrain Interactive Mental Wellness Lab — 12-Language Hub Engine (100% browser-local, zero PII) */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'id', 'tr', 'hi', 'ru'];

  var TOOLS = [
    {"slug":"daily-mind-checkin","cat":"burnout","emoji":"🧭","tag":"60s Router","en":["Daily 60-Second Mind Check-In","Rate energy, tension & fog to get a personalized tool prescription + local 7-day streak."]},
    {"slug":"overthinking-rumination-breaker","cat":"anxiety","emoji":"🌀","tag":"CBT · 90s Shuffle","en":["Overthinking & Rumination Breaker","Sort worries via the CBT Worry Tree, park unsolvable loops & run a 90s cognitive shuffle."]},
    {"slug":"cognitive-distortion-reframer","cat":"anxiety","emoji":"🪞","tag":"CBT Reframe","en":["CBT Cognitive Distortion Reframer","Spot 10 thinking traps (catastrophizing, mind reading) and craft a balanced thought card."]},
    {"slug":"somatic-tension-body-map","cat":"anxiety","emoji":"🧘","tag":"60s PMR","en":["Somatic Tension Body Map & PMR","Tap tight body zones (jaw, shoulders, chest, gut) for targeted unwinding & 60s PMR pacing."]},
    {"slug":"grounding-exercise","cat":"anxiety","emoji":"🌿","tag":"5-4-3-2-1","en":["5-4-3-2-1 Sensory Grounding Pacer","Guided sensory anchoring and physiological sigh breathing to calm acute spikes fast."]},
    {"slug":"window-of-tolerance-check","cat":"anxiety","emoji":"⚖️","tag":"Nervous System","en":["Window of Tolerance Nervous System Check","Detect hyperarousal (fight/flight) vs. hypoarousal (freeze/numb) and get matched regulation."]},
    {"slug":"emotion-regulation-planner","cat":"anxiety","emoji":"🎛️","tag":"Action Plan","en":["Emotion Regulation Interactive Planner","Build a structured if-then regulation protocol for high-intensity emotional moments."]},
    {"slug":"burnout-stress-differential","cat":"burnout","emoji":"🔥","tag":"Differential","en":["Burnout vs. Stress Differential Audit","Distinguish acute overload from chronic burnout exhaustion and unlock a recovery roadmap."]},
    {"slug":"emotional-energy-audit","cat":"burnout","emoji":"⚡","tag":"Energy Leaks","en":["Emotional Energy Leak Audit","Pinpoint hidden daily energy drains, map restorers & draft a local Stop-Doing boundary card."]},
    {"slug":"social-battery-recharge-planner","cat":"burnout","emoji":"🔋","tag":"Battery %","en":["Social Battery Calculator & Recharge Planner","Calculate remaining social battery %, quiet recovery minutes & a warm early-exit script."]},
    {"slug":"cognitive-load-calculator","cat":"burnout","emoji":"🧮","tag":"Bandwidth","en":["Cognitive Load & Bandwidth Calculator","Quantify open mental loops, context switches & decision fatigue to trim overload today."]},
    {"slug":"boundary-script-builder","cat":"relationships","emoji":"🛡️","tag":"Ready Scripts","en":["Healthy Boundary Script Builder","Generate calm, guilt-free boundary scripts across work, family, friends & dating scenarios."]},
    {"slug":"gaslighting-reality-check","cat":"relationships","emoji":"🔎","tag":"Grey-Rock","en":["Gaslighting & Manipulation Reality-Check","Check 8 recurring distortion patterns, anchor 1 objective fact locally & get Grey-Rock scripts."]},
    {"slug":"codependency-reset-audit","cat":"relationships","emoji":"🧩","tag":"Own Lane","en":["Codependency & Interdependence Audit","Rate 6 rescuing & mood-scanning habits to build a Detach-With-Love plan & Own-Lane script."]},
    {"slug":"attachment-trigger-decoder","cat":"relationships","emoji":"🔗","tag":"Attachment","en":["Attachment Trigger Decoder","Decode anxious protest vs. avoidant shutdown triggers and rehearse a secure response."]},
    {"slug":"rsd-coping-audit","cat":"relationships","emoji":"🫧","tag":"RSD Relief","en":["Rejection Sensitive Dysphoria (RSD) Audit","De-escalate sharp sting from perceived criticism or silence with an evidence reality check."]},
    {"slug":"inner-critic-compassion-lab","cat":"relationships","emoji":"💗","tag":"Compassion","en":["Inner Critic to Self-Compassion Lab","Translate harsh perfectionist self-talk into grounded, encouraging coaching statements."]},
    {"slug":"perfectionism-loop-decoder","cat":"focus","emoji":"✨","tag":"80% Ship","en":["Perfectionism & Self-Sabotage Decoder","Break all-or-nothing restarts & endless polishing with an 80% Ship Contract & 5m draft timer."]},
    {"slug":"procrastination-root-decoder","cat":"focus","emoji":"⏳","tag":"Micro-Start","en":["Procrastination Root-Cause Decoder","Uncover whether delay stems from fear, perfectionism or ambiguity & build a 2-minute start."]},
    {"slug":"adhd-focus-friction-audit","cat":"focus","emoji":"🎯","tag":"Executive Function","en":["ADHD Focus Friction & Micro-Start Audit","Pinpoint task-initiation blockers and match sensory, body-doubling & chunking aids."]},
    {"slug":"dopamine-detox-protocol","cat":"focus","emoji":"📵","tag":"Reset Plan","en":["Dopamine Detox Protocol Planner","Design a realistic low-stimulation reset window to recover focus from endless scrolling."]},
    {"slug":"decision-matrix","cat":"focus","emoji":"📊","tag":"Clarity","en":["Weighted Decision Matrix Builder","Compare complex choices by weighted priorities to end analysis paralysis cleanly."]},
    {"slug":"sleep-chronotype-reset","cat":"sleep","emoji":"🌙","tag":"Circadian","en":["Sleep Chronotype & Wind-Down Reset","Find your chronotype window and build a personalized caffeine-cutoff & evening wind-down."]},
    {"slug":"social-anxiety-exposure-ladder","cat":"anxiety","emoji":"🪜","tag":"CBT SUDS","en":["Social Anxiety Exposure Ladder","Rate 6 social situations (0–100 SUDS) to auto-sort a gentle CBT confidence ladder."]},
    {"slug":"vagal-nervous-system-reset","cat":"anxiety","emoji":"🌊","tag":"60s Sigh","en":["Vagal Tone & Nervous System Reset","Match Wired, Freeze, or Overstimulated states to somatic resets + a 60s Physiological Sigh pacer."]},
    {"slug":"doomscrolling-circuit-breaker","cat":"focus","emoji":"📵","tag":"Friction","en":["Doomscrolling Circuit Breaker","Calculate annual waking days lost to feeds and stack 4 physical friction locks tonight."]},
    {"slug":"inner-child-need-decoder","cat":"relationships","emoji":"💛","tag":"Reparenting","en":["Inner Child & Core Need Decoder","Uncover 5 core unmet emotional needs beneath adult triggers & craft a reparenting anchor."]},
    {"slug":"decision-fatigue-declutter","cat":"focus","emoji":"🧹","tag":"3 Defaults","en":["Decision Fatigue Declutter Filter","Audit 6 daily micro-decision drains and replace willpower battles with 3 Default Rules."]},
    {"slug":"emotional-flashback-grounding","cat":"anxiety","emoji":"🧭","tag":"6 Calm Steps","en":["Emotional Flashback Grounding","Walk through 6 trauma-informed present-time safety steps + 60s gentle breathing timer."]},
    {"slug":"imposter-syndrome-audit","cat":"sleep","emoji":"🏆","tag":"Evidence Log","en":["Imposter Syndrome Archetype Audit","Identify your imposter pattern (Perfectionist, Expert, Soloist) & build a proof anchor."]},
    {"slug":"anxiety-vs-panic-reset","cat":"anxiety","emoji":"🌊","tag":"90s Wave","en":["Anxiety vs. Panic 90s Reset","Differentiate anxious buildup from acute panic surges and ride out a 90s adrenaline wave."]},
    {"slug":"emotional-exhaustion-recovery","cat":"burnout","emoji":"🪫","tag":"48h Triage","en":["Emotional Exhaustion Recovery","Rate 5 emotional depletion & compassion-fatigue axes to build a 48-hour recovery triage plan."]},
    {"slug":"emotional-validation-reframer","cat":"relationships","emoji":"🌱","tag":"Reframer","en":["Emotional Validation Reframer","Spot 5 toxic-positivity traps and craft grounded, honest emotional validation scripts."]},
    {"slug":"abandonment-anxiety-soother","cat":"relationships","emoji":"⚓","tag":"20m Pause","en":["Abandonment Anxiety Soother","Calm delayed-reply spirals with 5 alarm checks, neutral alternatives & a 20m secure pause."]},
    {"slug":"nvc-conflict-script-builder","cat":"relationships","emoji":"🕊️","tag":"OFNR Script","en":["NVC Conflict Script Builder","Turn heated conflict into a calm 4-part Observation-Feeling-Need-Request (OFNR) script."]},
    {"slug":"morning-energy-architect","cat":"sleep","emoji":"🌅","tag":"20m Launch","en":["Morning Energy Architect","Audit 5 morning friction leaks and build a 20-minute daylight-first circadian launch plan."]},
    {"slug":"emotional-trigger-decoder","cat":"anxiety","emoji":"🎯","tag":"60s Pause","en":["Emotional Trigger Decoder","Spot which core wound got activated and generate a 60-second calm response-pause script."]},
    {"slug":"workplace-stress-triage","cat":"burnout","emoji":"💼","tag":"10m Reset","en":["Workplace Stress Triage","Audit 5 workday pressure axes and generate a 10-minute decompression & scope-boundary plan."]},
    {"slug":"grief-loss-wave-companion","cat":"relationships","emoji":"🕯️","tag":"Gentle Wave","en":["Grief & Loss Wave Companion","Honor heavy loss waves with gentle Dual-Process pacing and a zero-pressure daily care plan."]},
    {"slug":"relationship-green-flag-audit","cat":"relationships","emoji":"💚","tag":"Safety Audit","en":["Relationship Green-Flag Audit","Check 5 relational safety & emotional maturity pillars to separate real stability from mixed signals."]},
    {"slug":"people-pleasing-fawn-decoder","cat":"relationships","emoji":"🕊️","tag":"24h Pause","en":["People-Pleasing & Fawn Decoder","Audit 5 fawn-response reflexes and build a 24-hour \"Pause Before Yes\" boundary contract."]},
    {"slug":"functional-freeze-thaw-planner","cat":"anxiety","emoji":"🧊","tag":"5m Thaw","en":["Functional Freeze Thaw Planner","Rate 5 nervous-system shutdown signs and follow a zero-shame 5-minute gentle somatic thaw."]},
    {"slug":"hypervigilance-safety-reset","cat":"anxiety","emoji":"🛡️","tag":"3m Orient","en":["Hypervigilance Safety Reset","Spot 5 constant threat-scanning signals and run a 3-minute somatic orienting safety reset."]},
    {"slug":"self-worth-evidence-builder","cat":"sleep","emoji":"🌟","tag":"Evidence","en":["Self-Worth Evidence Builder","Untangle 5 conditional-worth traps and anchor grounded self-respect & shadow acceptance locally."]},
    {"slug":"sensory-overload-calm-kit","cat":"burnout","emoji":"🎧","tag":"HSP 5m","en":["Sensory Overload Calm Kit","Audit 5 HSP sensory triggers (noise, light, crowds) & build a 5-minute low-stimulation calm kit."]},
    {"slug":"avoidant-attachment-thaw-lab","cat":"relationships","emoji":"🌉","tag":"Safe Space","en":["Avoidant Attachment Thaw Lab","Spot 5 closeness-shutdown reflexes and craft a clear \"Space With a Return Time\" script."]},
    {"slug":"anger-cooldown-deescalator","cat":"anxiety","emoji":"🌋","tag":"90s Cool","en":["Anger Cooldown De-escalator","Decode 5 anger fuels underneath frustration & turn heat into a calm, firm boundary script."]},
    {"slug":"guilt-vs-responsibility-filter","cat":"relationships","emoji":"⚖️","tag":"Clarity","en":["Guilt vs. Responsibility Filter","Separate genuine repair from 5 false-guilt traps (resting, saying no, others’ moods) locally."]},
    {"slug":"loneliness-micro-connection-plan","cat":"relationships","emoji":"☕","tag":"5m Reach","en":["Loneliness Micro-Connection Plan","Lower the friction of feeling disconnected with a zero-awkwardness 5-minute reach-out script."]},
    {"slug":"sunday-scaries-week-reset","cat":"burnout","emoji":"🌇","tag":"15m Reset","en":["Sunday Scaries Week Reset","Quiet anticipatory Monday dread across 5 triggers with a 15-minute Sunday evening reset plan."]},
    {"slug":"working-memory-span-trainer","cat":"focus","emoji":"🧠","tag":"Focus Span","en":["Working Memory & Focus Span Trainer","Audit 5 working-memory drains and build a distraction-proof 15-minute focus sprint locally."]},
    {"slug":"attention-switching-agility-lab","cat":"focus","emoji":"⚡","tag":"Task Switching","en":["Attention Switching & Context-Shift Lab","Audit 5 context-switching traps and install a 60-second clean transition ritual locally."]},
    {"slug":"deep-work-focus-readiness","cat":"focus","emoji":"🎯","tag":"Deep Work","en":["Deep Work & Distraction Friction Audit","Score 5 pre-flight readiness levers and launch a clean 25- or 50-minute deep work block."]},
    {"slug":"hsp-workplace-energy-planner","cat":"burnout","emoji":"🌿","tag":"HSP Work","en":["HSP Workplace Energy & Sensory Planner","Map 5 office sensory stressors and craft discreet workday pacing & boundary scripts locally."]},
    {"slug":"nervous-system-state-mapper","cat":"anxiety","emoji":"🌊","tag":"Autonomic Map","en":["Nervous System State Mapper & Reset","Map 5 somatic cues to match calming vs. gentle grounding moves to your exact body state."]},
    {"slug":"burnout-boundary-recovery-calc","cat":"burnout","emoji":"🔋","tag":"Recovery Calc","en":["Burnout Load vs. Recovery Calculator","Compare 5 weekly depletion drains against your recovery margin & build a 7-day trim plan."]},
    {"slug":"sleep-debt-recovery-planner","cat":"sleep","emoji":"🌙","tag":"Sleep Debt","en":["Sleep Debt & 7-Day Circadian Planner","Audit 5 sleep-debt drivers and build a gentle 7-day circadian catch-up plan locally."]},
    {"slug":"maladaptive-daydreaming-grounding","cat":"anxiety","emoji":"☁️","tag":"Present Anchor","en":["Daydreaming Loop & Present Grounding Kit","Map 5 vivid daydream triggers without shame and step gently back into the present room."]},
    {"slug":"executive-dysfunction-micro-ramp","cat":"focus","emoji":"🚀","tag":"Task Launch","en":["Executive Dysfunction Micro-Ramp (90s)","Audit 5 task-initiation blocks and build a zero-shame 90-second micro-ramp to start smoothly."]},
    {"slug":"health-anxiety-reassurance-breaker","cat":"anxiety","emoji":"🩺","tag":"Worry Loop","en":["Health Anxiety & Search-Loop Breaker","Break late-night symptom-Googling and reassurance spirals with a calm CBT uncertainty plan."]},
    {"slug":"allostatic-stress-budgeter","cat":"burnout","emoji":"🔋","tag":"Stress Budget","en":["Allostatic Stress Load & Energy Budgeter","Map 5 hidden allostatic stress drains locally and balance today’s energy budget before burnout."]},
    {"slug":"self-sabotage-pattern-decoder","cat":"anxiety","emoji":"🧩","tag":"Self-Sabotage","en":["Self-Sabotage & Procrastination Decoder","Decode 5 protective self-sabotage loops locally and pick one safe 3-minute micro-step."]},
    {"slug":"comparison-spiral-detox","cat":"anxiety","emoji":"🪞","tag":"Comparison Detox","en":["Social Comparison Spiral Grounding Lab","Audit 5 social comparison triggers locally and anchor back to your own real timeline."]},
    {"slug":"burnout-return-to-work-planner","cat":"burnout","emoji":"🌱","tag":"Re-Entry Plan","en":["Post-Burnout Work Re-Entry Planner","Audit 5 burnout relapse traps locally and build a sustainable 4-week work pacing ramp."]},
    {"slug":"digital-eye-strain-focus-reset","cat":"focus","emoji":"👁️","tag":"Eye & Focus","en":["Digital Eye Strain & 20-20-20 Focus Reset","Audit 5 screen-fatigue stressors locally and run a 60-second panoramic visual reset."]},
    {"slug":"conflict-repair-apology-builder","cat":"relationships","emoji":"🤝","tag":"Conflict Repair","en":["Calm Conflict Repair & Apology Builder","Audit 5 conflict friction points locally and draft a clear, non-defensive 3-part repair message."]},
    {"slug":"career-decision-clarity-matrix","cat":"burnout","emoji":"🧭","tag":"Career Clarity","en":["High-Stakes Career Decision Clarity Matrix","Weigh 5 career decision-clarity dimensions locally and design a low-risk 14-day test."]},
    {"slug":"empathy-fatigue-boundary-kit","cat":"relationships","emoji":"🫂","tag":"Empathy Fatigue","en":["Empathy Fatigue & Caregiver Boundary Kit","Audit 5 empathy-overload leaks locally and build warm, guilt-free caring boundaries."]},
    {"slug":"pre-sleep-brain-dump-vault","cat":"sleep","emoji":"🌌","tag":"Brain Dump","en":["Pre-Sleep Racing Thoughts Brain-Dump Vault","Audit 5 bedtime thought loops locally and park tomorrow’s nagging worries until morning."]},
    {"slug":"perfectionist-inbox-triage-lab","cat":"focus","emoji":"📥","tag":"Inbox Triage","en":["Perfectionist Task & Inbox Triage Lab","Audit 5 perfectionist bottlenecks locally and ship clear \"B+ done\" tasks without guilt."]},
    {"slug":"financial-worry-action-triage","cat":"anxiety","emoji":"💳","tag":"Money Calm","en":["Financial Stress & Money-Worry Triage","Separate controllable money steps from late-night catastrophic loops locally in 60s."]},
    {"slug":"meeting-fatigue-recovery-scheduler","cat":"burnout","emoji":"📹","tag":"Zoom Fatigue","en":["Video Call & Meeting Fatigue Scheduler","Score 5 proven Zoom-fatigue triggers locally and build a 5-minute recovery buffer plan."]},
    {"slug":"insomnia-3am-thought-parker","cat":"sleep","emoji":"🌌","tag":"3 AM Calm","en":["3 AM Awakening & Thought Parker","Park racing midnight thoughts locally and follow a calm CBT-I return-to-sleep reset."]},
    {"slug":"family-holiday-boundary-planner","cat":"relationships","emoji":"🏡","tag":"Family Calm","en":["Family & Holiday Boundary Planner","Map 5 predictable family gathering triggers locally and pack warm, polite exit scripts."]},
    {"slug":"career-burnout-sabbatical-planner","cat":"burnout","emoji":"🧭","tag":"Career Reset","en":["Career Burnout & Micro-Sabbatical Planner","Tell exhaustion apart from career mismatch and design a 3–14 day unplugged reset."]},
    {"slug":"chronic-indecision-deadline-tool","cat":"focus","emoji":"⚖️","tag":"Decide Fast","en":["Chronic Indecision & Deadline Tool","Break analysis paralysis on reversible choices with a clean 10-minute satisficer cutoff."]},
    {"slug":"caregiver-exhaustion-relief-check","cat":"burnout","emoji":"🤲","tag":"Caregiver Calm","en":["Caregiver Exhaustion & Respite Planner","Check 5 caregiver overload signals locally and craft one concrete, guilt-free respite ask."]},
    {"slug":"phone-notification-calm-audit","cat":"focus","emoji":"🔕","tag":"Alert Calm","en":["Smartphone Alert & Calm Notification Audit","Audit 5 phone interruption leaks locally and silence 80% of alert noise in 3 minutes."]},
    {"slug":"public-speaking-nerves-reframer","cat":"anxiety","emoji":"🎤","tag":"Stage Calm","en":["Public Speaking & Presentation Nerves Kit","Reframe 5 pre-stage adrenaline triggers into calm energy and anchor your opening 20s."]},
    {"slug":"bedtime-revenge-procrastination-reset","cat":"sleep","emoji":"🦉","tag":"Night Reclaim","en":["Revenge Bedtime Procrastination Reset","Audit 5 daytime-autonomy gaps locally and reclaim guilt-free leisure before 10 PM."]},
    {"slug":"exam-test-anxiety-cooldown","cat":"anxiety","emoji":"📝","tag":"Exam Calm","en":["Exam & Test Anxiety Cooldown Lab","Clear test-day working-memory interference with a 3-minute cooldown & 2-pass plan."]},
    {"slug":"job-interview-postmortem-calm","cat":"anxiety","emoji":"💼","tag":"Post-Interview","en":["Post-Interview Replay & Waiting Calm Kit","End post-interview cringe loops and inbox refresh stress with a clean 5-min debrief."]},
    {"slug":"toxic-workplace-exit-readiness","cat":"burnout","emoji":"🚪","tag":"Work Safety","en":["Toxic Workplace & Calm Exit Readiness","Audit 5 objective culture red flags locally and map a calm, safe 90-day exit plan."]},
    {"slug":"night-shift-circadian-anchor","cat":"sleep","emoji":"🌃","tag":"Shift Sleep","en":["Night-Shift & Circadian Sleep Anchor","Block morning sunlight leaks and design a realistic anchor-sleep plan for shift work."]},
    {"slug":"travel-jetlag-sleep-shifter","cat":"sleep","emoji":"✈️","tag":"Jet Lag","en":["Jet Lag & Time-Zone Shift Planner","Map arrival-day sunlight, meal cues, and nap limits locally to cut jet lag in half."]},
    {"slug":"creative-block-momentum-starter","cat":"focus","emoji":"🎨","tag":"Creative Flow","en":["Creative Block & Blank-Page Starter","Silence premature editing locally and unlock a messy 5-minute draft sprint fast."]},
    {"slug":"sunday-meal-decision-fatigue","cat":"focus","emoji":"🍲","tag":"Life Defaults","en":["Meal & Errand Decision-Fatigue Simplifier","Eliminate 6 PM dinner overwhelm with a 5-theme weekly default rotation locally."]},
    {"slug":"scrolling-envy-comparison-reset","cat":"relationships","emoji":"📱","tag":"FOMO Reset","en":["Social Media Envy & FOMO Reset","Break passive feed envy and highlight-reel FOMO locally with a JOMO reality anchor."]},
    {"slug":"chronic-overcommitment-no-audit","cat":"burnout","emoji":"📅","tag":"Say No Calmly","en":["Calendar Overcommitment & Polite \"No\" Audit","Beat the \"Yes-Damn Effect\" locally and copy warm, zero-guilt decline scripts fast."]},
    {"slug":"new-parent-sleep-sanity-plan","cat":"sleep","emoji":"👶","tag":"Parent Rest","en":["New Parent Sleep & Sanity Shift Planner","Audit 5 fragmented-sleep drains locally and protect one uninterrupted 4-hour rest block."]},
    {"slug":"adhd-body-doubling-session-prep","cat":"focus","emoji":"🤝","tag":"Body Doubling","en":["ADHD Body-Doubling Session Prep","Clear solo task-initiation freeze and build a crisp 25-minute body-doubling sprint."]},
    {"slug":"breakup-no-contact-anchor","cat":"relationships","emoji":"💔","tag":"Heart Heal","en":["Breakup No-Contact & Urge Anchor Plan","Ride out late-night texting urges and profile-checking waves locally in 15 minutes."]},
    {"slug":"seasonal-winter-mood-light-plan","cat":"sleep","emoji":"☀️","tag":"Winter Light","en":["Winter & Low-Sunlight Mood Light Plan","Audit 5 dark-season circadian gaps locally and build a bright morning energy routine."]},
    {"slug":"work-from-home-shutdown-ritual","cat":"burnout","emoji":"💻","tag":"WFH Off-Switch","en":["Work-From-Home 5-Min Shutdown Ritual","Stop remote work from bleeding into evenings with a crisp physical off-switch plan."]},
    {"slug":"social-hangover-recovery-timer","cat":"burnout","emoji":"🪫","tag":"Social Rest","en":["Introvert Social-Hangover Recovery Plan","Clear post-event exhaustion locally with a guilt-free low-stimulation solitude plan."]},
    {"slug":"health-checkup-appointment-calm","cat":"anxiety","emoji":"🩺","tag":"Clinic Calm","en":["Doctor Visit & Medical Checkup Calm Prep","Ease waiting-room white-coat nerves and pack a crisp 2-question exam-room note locally."]},
    {"slug":"friendship-drift-repair-planner","cat":"relationships","emoji":"💌","tag":"Reconnect","en":["Adult Friendship Drift & Reconnect Planner","Drop delayed-reply guilt and copy a warm, zero-pressure 2-line reconnect text."]},
    {"slug":"perfectionist-parenting-guilt-reset","cat":"burnout","emoji":"🏡","tag":"Parent Calm","en":["Good-Enough Parenting Guilt Reset","Replace harsh mom/dad guilt with Winnicott’s warm repair & realistic calm standards."]},
    {"slug":"sunday-money-admin-sprint-plan","cat":"focus","emoji":"🗂️","tag":"Life Admin","en":["Life-Admin 20-Minute Sprint Planner","Clear lingering bills, forms, and errands in one friction-free 20-minute power burst."]},
    {"slug":"retirement-transition-purpose-map","cat":"relationships","emoji":"🌅","tag":"Next Chapter","en":["Retirement & Life-Transition Purpose Map","Rebuild structure, community, and curiosity during major life chapters locally."]},
    {"slug":"dopamine-detox-weekend-planner","cat":"focus","emoji":"🧘","tag":"Dopamine Reset","en":["48-Hour Realistic Dopamine Detox Planner","Audit overstimulation loops and build a sustainable analog weekend reset locally."]},
    {"slug":"brain-fog-clarity-checklist","cat":"focus","emoji":"🌤️","tag":"Brain Fog","en":["Afternoon Brain Fog Clarity Checklist","Audit 5 everyday fog triggers (water, air, tabs, glucose, eyes) for a 15-min reset."]},
    {"slug":"dual-n-back-focus-warmup","cat":"focus","emoji":"🎯","tag":"Focus Warmup","en":["2-Minute Cognitive Focus Warmup Primer","Flush attention residue and prime your brain for deep work in 120 seconds."]},
    {"slug":"phone-scroll-friction-builder","cat":"focus","emoji":"🧱","tag":"Phone Friction","en":["Smartphone Scroll Friction Builder","Break autopilot phone pickups with grayscale, badge removal, and 15-sec speed bumps."]},
    {"slug":"reading-attention-span-rebuilder","cat":"focus","emoji":"📖","tag":"Reading Span","en":["Deep Reading Attention Span Rebuilder","Restore deep book focus from 5 to 25 minutes with a gentle 4-week stamina ladder."]},
    {"slug":"caffeine-cutoff-sleep-calculator","cat":"sleep","emoji":"☕","tag":"Caffeine Cutoff","en":["Caffeine Half-Life Cutoff & Sleep Planner","Protect deep slow-wave sleep by auditing hidden caffeine traps and cutoff timing."]},
    {"slug":"afternoon-slump-recovery-protocol","cat":"sleep","emoji":"🔋","tag":"3 PM Slump","en":["3 PM Energy Crash & 10-Min NSDR Recovery","Beat post-lunch drowsiness without late coffee using walking, daylight, and NSDR."]},
    {"slug":"study-pomodoro-customizer","cat":"focus","emoji":"⏱️","tag":"Study Blocks","en":["Neuro-Friendly Study Block & Recall Customizer","Tailor 15/3, 25/5, or 50/10 focus blocks with built-in active-recall memory checks."]},
    {"slug":"overstimulation-quiet-corner-plan","cat":"anxiety","emoji":"🌿","tag":"Quiet Corner","en":["Home Overstimulation & Quiet-Corner Planner","Calm layered noise and glare at home with a 5-minute low-input quiet corner."]},
    {"slug":"mental-clarity-weekly-review","cat":"burnout","emoji":"🗂️","tag":"Weekly Review","en":["Sunday 10-Min Mental Clarity Weekly Review","Empty carryover mental clutter and lock your Top 3 weekly wins in 10 minutes."]},
    {"slug":"salary-negotiation-nerves-prep","cat":"burnout","emoji":"💼","tag":"Negotiation Calm","en":["Salary Negotiation Nerves & Script Prep","Calm pay-talk anxiety and draft a 3-line evidence-first compensation script locally."]},
    {"slug":"career-pivot-fear-audit","cat":"burnout","emoji":"🧭","tag":"Career Pivot","en":["Career Pivot & Uncertainty Fear Audit","Separate sunk-cost fear from real constraints and map a low-risk 30-day career test."]},
    {"slug":"chronic-lateness-time-buffer","cat":"focus","emoji":"⏰","tag":"Time Buffer","en":["Time-Blindness & Departure Buffer Planner","Beat chronic 10-min lateness with backwards scheduling and +15 min transition buffers."]},
    {"slug":"memory-name-recall-trainer","cat":"focus","emoji":"🧩","tag":"Name Recall","en":["Everyday Name & Conversation Recall Lab","Stop forgetting names 3 seconds after intros with the 3-step attention & echo lock."]},
    {"slug":"social-media-envy-detox","cat":"anxiety","emoji":"🪞","tag":"Comparison Reset","en":["Social Comparison & Status-Envy Reset","Step out of highlight-reel inadequacy and return to your own lane locally."]},
    {"slug":"difficult-phone-call-starter","cat":"anxiety","emoji":"📞","tag":"Call Calm","en":["Phone-Call Anxiety & 2-Min Opener Builder","Beat telephonophobia with a verbatim 10-second opening card and calm dialing steps."]},
    {"slug":"partner-chore-fairness-reset","cat":"relationships","emoji":"🏡","tag":"Mental Load","en":["Couple Mental-Load & Chore Fairness Map","End invisible household resentment with blame-free end-to-end ownership resets."]},
    {"slug":"in-law-holiday-boundary-prep","cat":"relationships","emoji":"🕊️","tag":"Family Calm","en":["Family Gathering & Holiday Boundary Kit","Pack warm deflection phrases and an exit-time buffer for drama-free family visits."]},
    {"slug":"middle-of-night-3am-wake-reset","cat":"sleep","emoji":"🌌","tag":"3 AM Calm","en":["3 AM Middle-of-Night Wakeup & Calm Reset","Stop clock-watching panic with CBT-I rules and the 2-minute Cognitive Shuffle."]},
    {"slug":"weekend-sleep-debt-recovery","cat":"sleep","emoji":"🛏️","tag":"Social Jetlag","en":["Social Jetlag & Weekend Sleep Recovery","End Monday grogginess by capping weekend wake drift within +60–90 min locally."]},
    {"slug":"year-end-burnout-closure-audit","cat":"burnout","emoji":"🗓️","tag":"Year-End Reset","en":["Year-End Burnout & Open-Loop Closure Audit","Audit December exhaustion locally and build a guilt-free 3-item closure & January deferral plan."]},
    {"slug":"manager-1on1-feedback-prep","cat":"burnout","emoji":"🗣️","tag":"1:1 Prep","en":["Manager 1:1 & Feedback Calm Prep","Turn 1:1 anxiety into a crisp 3-bullet agenda and calm non-defensive feedback responses locally."]},
    {"slug":"inbox-zero-10min-triage","cat":"focus","emoji":"📥","tag":"Inbox Triage","en":["10-Minute Email & Message Overload Triage","Clear inbox freeze fast using a guilt-free 4-bucket triage and 2-sentence reply opener."]},
    {"slug":"hyperfocus-exit-transition-cue","cat":"focus","emoji":"🔄","tag":"Hyperfocus Exit","en":["ADHD Hyperfocus Exit & Transition Cue","Step out of deep hyperfocus smoothly using a 1-line breadcrumb bookmark and 5-min landing ramp."]},
    {"slug":"dental-medical-visit-calm-kit","cat":"anxiety","emoji":"🩺","tag":"Medical Calm","en":["Dental & Medical Visit Calm & Control Kit","Ease clinic anxiety with a clinician hand-signal script, sensory tips, and chair breathing locally."]},
    {"slug":"flying-turbulence-calm-protocol","cat":"anxiety","emoji":"✈️","tag":"Flight Calm","en":["Flight & Turbulence Anxiety Calm Protocol","Ease fear of flying with Jell-O air physics, open-palm grounding, and cabin calm reminders locally."]},
    {"slug":"texting-anxiety-reply-pace-guide","cat":"relationships","emoji":"💬","tag":"Texting Calm","en":["Texting Anxiety & Read-Receipt Calm Guide","Break read-receipt overthinking locally with mundane-reason checks and secure reply pacing."]},
    {"slug":"saying-no-to-family-guilt-script","cat":"relationships","emoji":"🕊️","tag":"Family No-Guilt","en":["Saying No to Family Without Guilt Script","Decline draining family demands warmly without over-explaining or folding to guilt locally."]},
    {"slug":"shift-end-evening-winddown-timer","cat":"sleep","emoji":"🌆","tag":"Evening Buffer","en":["45-Minute Evening Wind-Down Buffer","Shift from wired screens to deep sleep with a 15-15-15 light, temperature, and analog landing plan."]},
    {"slug":"early-morning-waking-cortisol-calm","cat":"sleep","emoji":"🌅","tag":"5 AM Cortisol","en":["5 AM Early Waking & Morning Cortisol Reset","Calm sudden morning dread by reframing the Cortisol Awakening Response and anchoring your first 10 min."]},
    {"slug":"layoff-job-security-anxiety-plan","cat":"burnout","emoji":"🛡️","tag":"Layoff Calm","en":["Layoff & Job-Security Anxiety Planner","Turn layoff dread into a calm 7-day career safety net (wins log, runway math, warm contacts) locally."]},
    {"slug":"return-from-vacation-reentry-plan","cat":"burnout","emoji":"🧳","tag":"Post-Vacation","en":["Post-Vacation & Holiday Re-Entry Planner","Beat post-holiday work shock with a 2-hour Day-1 triage block and newest-first inbox reset."]},
    {"slug":"meeting-note-action-distiller","cat":"focus","emoji":"📋","tag":"Action Distiller","en":["3-Minute Post-Meeting Action Distiller","Clear meeting fog locally with a 3-line Decision, Owner, and Deadline recap protocol."]},
    {"slug":"digital-declutter-15min-reset","cat":"focus","emoji":"🧹","tag":"Digital Declutter","en":["15-Minute Digital Workspace & Tab Declutter","Clear 50 open tabs and desktop chaos in 15 min without deletion fear using one archive sweep."]},
    {"slug":"driving-highway-anxiety-calm-kit","cat":"anxiety","emoji":"🚗","tag":"Driving Calm","en":["Highway & Bridge Driving Anxiety Calm Kit","Prepare parked before driving with a right-lane grounding anchor and 1-exit confidence ladder."]},
    {"slug":"needle-blood-draw-faint-calm-kit","cat":"anxiety","emoji":"💉","tag":"Needle Calm","en":["Needle & Blood-Draw Applied-Tension Kit","Prevent lightheadedness during blood draws with Applied Tension, hydration, and nurse recline scripts."]},
    {"slug":"new-city-adult-friendship-plan","cat":"relationships","emoji":"🏙️","tag":"Adult Friends","en":["New City & Adult Friendship 30-Day Planner","Build real adult friendships locally using recurring third places and low-pressure invites."]},
    {"slug":"awkward-small-talk-icebreaker-kit","cat":"relationships","emoji":"✨","tag":"Small-Talk Kit","en":["Awkward Small-Talk & Party Calm Kit","Carry 3 effortless curiosity openers, a \"What’s new?\" story, and a graceful exit line locally."]},
    {"slug":"snoring-partner-sleep-peace-plan","cat":"sleep","emoji":"🛌","tag":"Sleep Peace","en":["Snoring Partner Sleep-Peace Planner","Protect both sleep and love with brown-noise masking, a 20-min head start, and kind couple scripts."]},
    {"slug":"afternoon-power-nap-timer-guide","cat":"sleep","emoji":"⚡","tag":"Power Nap","en":["20-Minute Power Nap & Coffee-Nap Planner","Avoid 45-min nap grogginess with the exact pre-2 PM 20-minute Stage-2 window and wake cues."]},
    {"slug":"workplace-micromanager-calm-buffer","cat":"burnout","emoji":"🧭","tag":"Work Autonomy","en":["Micromanager Stress & Autonomy Buffer Planner","Calm hover-management with a pre-emptive 3-line status rhythm and written done-criteria locally."]},
    {"slug":"quiet-quitting-energy-boundary-audit","cat":"burnout","emoji":"🔋","tag":"Sustainable Pace","en":["Sustainable Pace & Healthy Work Boundary Audit","Replace exhausting over-functioning with clean priority trade-offs and sustainable work boundaries."]},
    {"slug":"tab-overload-browser-focus-reset","cat":"focus","emoji":"🗂️","tag":"Tab Reset","en":["50-Tab Browser Overload & Focus Reset","Collapse 50 open tabs into a guilt-free Parking folder and reclaim 3-tab single-task focus in 3 minutes."]},
    {"slug":"writer-blank-page-momentum-kit","cat":"focus","emoji":"✍️","tag":"Blank Page","en":["Blank-Page Freeze & 5-Min Ugly-Draft Starter","Break blinking-cursor paralysis by separating drafting from editing with a 5-min ugly first draft."]},
    {"slug":"claustrophobia-elevator-mri-calm-kit","cat":"anxiety","emoji":"🫁","tag":"Enclosed Calm","en":["Elevator, Tunnel & MRI Enclosed-Space Calm Kit","Defuse enclosed-space tightness with 4-6 exhale pacing, cool airflow cues, and a 1-line tech script."]},
    {"slug":"phone-call-voicemail-dread-reset","cat":"anxiety","emoji":"☎️","tag":"Call Calm","en":["Phone Call & Voicemail Dread 3-Line Starter Kit","End 3-week procrastination on 2-minute calls with a 3-line opener, pause cue, and voicemail backup."]},
    {"slug":"toxic-coworker-grey-rock-script","cat":"relationships","emoji":"🪨","tag":"Grey Rock","en":["Difficult Coworker Professional Grey-Rock Scripts","Starve office drama and passive-aggressive bait with polite, factual BIFF & Grey-Rock responses."]},
    {"slug":"parent-adult-child-boundary-plan","cat":"relationships","emoji":"🏡","tag":"Parent Bounds","en":["Adult Child & Parent Loving Boundary Planner","Hold adult independence without guilt using the Love + Limit + Pivot script and info-diet strategy."]},
    {"slug":"sunday-night-insomnia-clock-reset","cat":"sleep","emoji":"🌙","tag":"Sunday Sleep","en":["Sunday-Night Insomnia & Sleep Clock Reset","Fix Sunday-night wide-awake dread with social-jetlag anchoring, clock-hiding, and a Monday park note."]},
    {"slug":"racing-mind-bedtime-worry-shelf","cat":"sleep","emoji":"🌌","tag":"Worry Shelf","en":["Bedtime Racing-Mind Worry Shelf & Sleep Shuffle","Park loud bedtime thoughts onto tomorrow’s 10 AM shelf and trigger sleep with the Cognitive Shuffle."]},
    {"slug":"sunday-work-email-boundary-plan","cat":"burnout","emoji":"📵","tag":"Weekend Off","en":["Weekend & After-Hours Work Email Boundary Kit","Stop Saturday Slack peeks with Quiet Hours, hidden badges, and Monday 9 AM Schedule-Send."]},
    {"slug":"new-job-onboarding-overwhelm-plan","cat":"burnout","emoji":"🌱","tag":"New Job Calm","en":["First 90-Day New-Job Overwhelm & Calm Plan","Beat Month-1 firehose fatigue and new-role nerves with a 1-page glossary and 15-min question rule."]},
    {"slug":"multitasking-context-switch-audit","cat":"focus","emoji":"🔀","tag":"Single-Thread","en":["Multitasking Context-Switch & Single-Thread Planner","Cut 23-minute interruption costs with a Distraction Parking Pad and 45-min single-thread blocks."]},
    {"slug":"deep-study-note-overload-reset","cat":"focus","emoji":"📚","tag":"Active Recall","en":["Study Note-Overload & Active Recall Reset","Replace passive highlighting and re-reading with a 20/5 closed-book recall loop and 1-3-7 spacing."]},
    {"slug":"social-event-cancel-guilt-script","cat":"anxiety","emoji":"🎟️","tag":"RSVP Calm","en":["Last-Minute Event Anxiety & Honest RSVP Kit","Tell real burnout apart from pre-event jitters and copy a 45-min cameo or warm cancel text."]},
    {"slug":"crowded-commute-transit-calm-kit","cat":"anxiety","emoji":"🚇","tag":"Transit Calm","en":["Crowded Subway, Bus & Commute Sensory Calm Kit","Lower rush-hour train stress with end-car positioning, pre-cooling, and a 3-sense audio shield."]},
    {"slug":"roommate-shared-space-peace-plan","cat":"relationships","emoji":"🔑","tag":"Roommate Peace","en":["Roommate & Shared-Space Calm Agreement Builder","Resolve dishes, noise, and guest friction without awkwardness using a 4-default house systems reset."]},
    {"slug":"group-chat-drama-mute-boundary","cat":"relationships","emoji":"🔇","tag":"Chat Calm","en":["Overwhelming Group-Chat Noise & Mute Boundary Plan","Silence 150-message group chaos politely with permanent mute, the Last-5-Lines rule, and DM cues."]},
    {"slug":"pre-travel-early-flight-sleep-plan","cat":"sleep","emoji":"🛫","tag":"Early Flight","en":["Early-Morning Flight & Pre-Travel Insomnia Plan","End 4 AM oversleep dread with an 8 PM packing cutoff, double independent alarms, and realistic bedtime."]},
    {"slug":"blue-light-bedroom-scroll-swap","cat":"sleep","emoji":"📱","tag":"Phone-Free Bed","en":["Bedside Phone Charging & 15-Min Analog Swap","End midnight pillow scrolling effortlessly with across-the-room charging and a cozy 15-min analog swap."]},
    {"slug":"performance-review-nerves-prep","cat":"burnout","emoji":"📋","tag":"Review Prep","en":["Performance Review & Appraisal Nerves Prep","Calm annual review dread with a 3-bullet impact sheet and poised live feedback scripts."]},
    {"slug":"freelance-client-scope-creep-guard","cat":"burnout","emoji":"🧾","tag":"Scope Guard","en":["Freelance Client Scope-Creep Guard","Turn unpaid \"quick tweaks\" into polite Option A / Option B change orders without awkwardness."]},
    {"slug":"podcast-background-noise-focus-audit","cat":"focus","emoji":"🎧","tag":"Audio Focus","en":["Background Audio & Podcast Focus Audit","Spot verbal speech interference while writing or coding and match optimal wordless focus soundscapes."]},
    {"slug":"half-finished-side-project-picker","cat":"focus","emoji":"🚀","tag":"Ship 1 First","en":["Half-Finished Side Project Picker & 1-Ship Rule","Break shiny-object hopping: park extra drafts guilt-free and lock in 1 tiny v1 to finish in 14 days."]},
    {"slug":"waiting-for-medical-test-results-calm","cat":"anxiety","emoji":"🩺","tag":"Wait Calm","en":["Waiting for Medical Test Results Calm Kit","Ease \"scanxiety\" and portal-refresh loops with a 2-window check rule and steady grounding anchors."]},
    {"slug":"crowded-grocery-store-sensory-kit","cat":"anxiety","emoji":"🛒","tag":"Sensory Shop","en":["Crowded Grocery Store Sensory Calm Kit","Tame fluorescent glare, aisle noise, and checkout tension with a low-sensory 15-min shopping plan."]},
    {"slug":"borrowed-money-friend-awkward-script","cat":"relationships","emoji":"💸","tag":"Money Script","en":["Ask for Lent Money Back Without Awkwardness","Copy casual, zero-shame repayment & split-bill reminders that protect both your wallet and friendship."]},
    {"slug":"unsolicited-advice-polite-deflector","cat":"relationships","emoji":"🪞","tag":"Polite Pivot","en":["Unsolicited Advice Polite Deflector Scripts","End nosey lectures in 10 seconds without JADE arguing using warm, graceful topic-pivot scripts."]},
    {"slug":"late-night-heavy-meal-sleep-reset","cat":"sleep","emoji":"🍽️","tag":"Digest Sleep","en":["Late Dinner & Heavy-Meal Sleep Recovery Plan","Ease fullness and midnight restlessness after eating late with a 10-min stroll, left-side rest & zero guilt."]},
    {"slug":"sleep-tracker-orthosomnia-calm-reset","cat":"sleep","emoji":"⌚","tag":"Score Detox","en":["Sleep-Tracker Score Anxiety (Orthosomnia) Reset","Break morning sleep-score nocebo and wearable perfectionism with a 7-day body-first trust reset."]},
    {"slug":"year-end-quiet-burnout-decompression","cat":"burnout","emoji":"🕯️","tag":"2026 Year-End","en":["2026 Year-End Quiet Burnout & Decompression Reset","Physically online for Q4 wrap-up yet emotionally checked out? Audit 5 quiet-burnout leaks and build a 7-day December decompression ramp locally."]},
    {"slug":"new-year-2027-anti-resolution-builder","cat":"focus","emoji":"🧭","tag":"2027 Habits","en":["2027 Anti-Resolution & Identity Habit Architect","Tired of January resolutions dying by week three? Replace willpower goals with 1 identity anchor, an If-Then cue, and a \"Bad-Day\" Minimum Viable Habit locally."]},
    {"slug":"quitters-day-january-habit-rescue","cat":"focus","emoji":"🛟","tag":"Jan 10 Rescue","en":["Quitter’s Day (Jan 10) Habit Slump Rescue Kit","Did your 2027 New Year routine already slip in week two? Diagnose the exact friction point without shame and restart with a 2-minute Non-Zero Day rescue plan."]},
    {"slug":"popcorn-brain-2027-dopamine-reset","cat":"focus","emoji":"🍿","tag":"Popcorn Brain","en":["Popcorn Brain & Short-Form 2027 Dopamine Reset","Struggling to read 3 pages or watch a movie without grabbing your phone? Measure short-form attention fragmentation and build a 7-day 2027 analog focus reset locally."]},
    {"slug":"agentic-ai-2027-career-calm-audit","cat":"burnout","emoji":"🤖","tag":"2027 AI Career","en":["2027 AI-Era Career Anxiety & Human Edge Audit","Overwhelmed by 2027 Agentic AI headlines and skill-obsolescence dread? Separate headline hype from grounded adaptation and map 3 irreplaceable human strengths locally."]},
    {"slug":"holiday-spending-financial-calm-reset","cat":"anxiety","emoji":"💳","tag":"Money Calm","en":["Year-End Spending Guilt & 2027 Money Calm Triage","Feeling December gift pressure, inflation fatigue, or January credit-card dread? Triage 5 money-anxiety loops and draft a calm 3-bucket 2027 financial boundary plan locally."]},
    {"slug":"december-social-fatigue-rsvp-filter","cat":"relationships","emoji":"🥂","tag":"RSVP Filter","en":["December Party Fatigue & Polite RSVP Decline Filter","Stretched thin by office parties, reunions, and holiday dinners? Score any invite against your social battery and copy warm, guilt-free decline or 60-min cameo scripts locally."]},
    {"slug":"winter-solstice-circadian-energy-plan","cat":"sleep","emoji":"🌅","tag":"Winter Light","en":["Dark Winter Mornings & January Blue Monday Energy Plan","Waking up sluggish in pitch-dark December mornings or dreading January’s Blue Monday slump? Audit 5 circadian winter drains and build a morning light + energy protocol locally."]},
    {"slug":"dry-january-urge-surf-companion","cat":"anxiety","emoji":"🫧","tag":"Dry Jan / Urge","en":["Dry January & 2027 Habit-Break 10-Min Urge Surfer","Doing Dry January, Sugar-Free January, or a No-Scroll reset in 2027? Spot 5 evening craving triggers and ride out the 10-minute wave with a proven urge-surfing script locally."]},
    {"slug":"future-self-2027-quarterly-compass","cat":"sleep","emoji":"🗺️","tag":"2027 Compass","en":["2027 Future-Self Quarterly Compass & Energy Map","Overwhelmed by blank 12-month planners? Bridge temporal discounting by choosing 1 calm Q1–Q4 2027 theme, 3 Stop-Doing boundaries, and one weekly anchor locally."]},
    {"slug":"year-end-loneliness-gentle-connection-plan","cat":"relationships","emoji":"🫂","tag":"Holiday Warmth","en":["Year-End & Holiday Loneliness Gentle Connection Plan","Feeling isolated while social feeds showcase curated holiday parties? Ease December/New Year loneliness with 3 low-pressure micro-connection steps and warm solo rituals locally."]},
    {"slug":"january-back-to-work-sunday-reset","cat":"burnout","emoji":"📆","tag":"Jan Re-Entry","en":["First Monday of 2027 Back-to-Work Calm Re-Entry Plan","Dreading the first January workday, 300 unread emails, and post-holiday shock? Use a 2-hour Day-1 triage ramp and Sunday night calm anchor locally."]},
    {"slug":"sleep-schedule-reset-2027-new-year","cat":"sleep","emoji":"🛌","tag":"2027 Sleep","en":["2027 New Year Sleep-Clock & Post-Holiday Rhythm Reset","Stayed up past 2 AM all holiday week and now staring at the ceiling before 2027 workdays? Shift your sleep clock back gently in 3–5 days without forcing sleepless tossing locally."]},
    {"slug":"crypto-fomo-revenge-trading-breaker","cat":"anxiety","emoji":"📉","tag":"Crypto / FOMO","en":["Bitcoin, Crypto & Stock FOMO Revenge-Trading Breaker","Tempted to chase a sudden 12% green candle or revenge-trade after a red-day loss? Audit 5 behavioral-finance impulse loops and activate a 15-minute cooling-off shield locally."]},
    {"slug":"portfolio-red-day-chart-compulsion-reset","cat":"anxiety","emoji":"📊","tag":"Chart Detox","en":["Portfolio Red-Day Anxiety & Chart-Checking Compulsion Reset","Checked your crypto or stock app 40 times today staring at red numbers? Understand Myopic Loss Aversion and install a calm 2-window check-in boundary locally."]},
    {"slug":"situationship-mixed-signals-reality-check","cat":"relationships","emoji":"💔","tag":"Situationship","en":["Situationship, Mixed Signals & Breadcrumbing Reality Decoder","Warm and intense one night, then cold and vague for 4 days? Decode intermittent reinforcement vs genuine busyness and copy a calm, dignified clarity script locally."]},
    {"slug":"ex-partner-1am-texting-orbiting-shield","cat":"relationships","emoji":"📱","tag":"No-Contact 1AM","en":["Ex-Partner 1 AM Texting & Social-Stalking Impulse Shield","Hovering over your ex’s Instagram Story or drafting a 1 AM \"just checking in\" text? Interrupt breakup withdrawal cravings in 5 minutes and protect your morning dignity locally."]},
    {"slug":"retroactive-jealousy-partner-phone-calm","cat":"relationships","emoji":"🔥","tag":"Jealousy Calm","en":["Jealousy, Retroactive Comparison & \"Online Status\" Spiral Breaker","Obsessing over a partner’s past, social likes, or \"Last Seen\" timestamp? Calm anxious jealousy loops locally before sending an accusatory text you regret."]},
    {"slug":"shortform-2am-scroll-trance-breaker","cat":"focus","emoji":"📲","tag":"2AM Short-Form","en":["Short-Form (Reels/TikTok/Shorts) 2 AM Scroll-Trance Breaker","Said \"just one more video\" 45 minutes ago and now your thumb won’t stop? Break the variable-reward dopamine trance in 90 seconds with a physical exit cue locally."]},
    {"slug":"social-flex-ragebait-envy-detox","cat":"burnout","emoji":"⚡","tag":"Flex & Ragebait","en":["Luxury Flex Envy & Algorithm Rage-Bait 3-Min Mood Detox","Watched one 15-second wealth-flex or outrage clip and suddenly feel angry, behind in life, or inadequate? Disarm algorithmic emotional hijacking in 3 minutes locally."]},
    {"slug":"altcoin-leverage-liquidation-panic-reset","cat":"anxiety","emoji":"⚡","tag":"Leverage Calm","en":["Crypto Leverage, Margin-Call & Liquidation Shock Grounding Reset","Heart pounding after a sudden flash-crash or liquidation wick? Cool acute sympathetic shock, stop revenge-deposit impulses, and reset your nervous system in 90 seconds locally."]},
    {"slug":"late-night-impulse-shopping-cart-cooler","cat":"anxiety","emoji":"🛒","tag":"1AM Cart Cooler","en":["1 AM Impulse Shopping & Buy-Now-Pay-Later 24-Hour Cart Cooler","Thumb hovering over \"1-Click Buy\" or BNPL installments at midnight? Separate genuine need from tired dopamine-hunting and park the item in a 24-hour local wish-list cooler."]},
    {"slug":"payday-lifestyle-creep-money-envy-check","cat":"burnout","emoji":"💸","tag":"Payday Creep","en":["Payday Splurge, Peer Salary Envy & Lifestyle-Creep Reality Check","Paycheck vanishes within 5 days while peers post luxury upgrades online? Audit 5 hedonic-treadmill triggers and lock one effortless \"pay-future-self-first\" rule locally."]},
    {"slug":"ghosting-unread-message-spiral-breaker","cat":"relationships","emoji":"👻","tag":"Ghosting Calm","en":["Ghosting, Left-on-Read & Double-Texting 10-Min Spiral Breaker","Staring at \"Read 3h ago\" and tempted to send a frantic follow-up or passive-aggressive \"?\" text? Break rejection-sensitivity spiraling in 10 minutes and protect your composure locally."]},
    {"slug":"dating-app-burnout-swipe-fatigue-reset","cat":"relationships","emoji":"💘","tag":"Dating App Detox","en":["Dating App Burnout, Swipe Fatigue & Rejection Recovery Reset","Numb from endless swiping, dry \"hey\" chats, and algorithm rejection loops? Diagnose choice-overload burnout and build a joyful 7-day dating-app reset locally."]},
    {"slug":"love-bombing-red-flag-reality-scanner","cat":"relationships","emoji":"🚩","tag":"Love-Bomb Scan","en":["Love-Bombing vs. Genuine Interest Behavioral Pattern Scanner","Soulmate declarations on Date 2, constant texting, and subtle guilt when you slow down? Separate genuine warm enthusiasm from rushed love-bombing red flags locally."]},
    {"slug":"toxic-workplace-boss-text-boundary-shield","cat":"burnout","emoji":"💼","tag":"Boss Text Shield","en":["Late-Night Boss Text & Passive-Aggressive Slack Boundary Shield","Stomach knotted by a 9:40 PM \"Quick question...\" Slack or vague \"We need to talk tomorrow\" text? Cool threat-rumination fast and copy a polite, rock-solid boundary reply locally."]},
    {"slug":"bedtime-revenge-procrastination-phone-drop","cat":"sleep","emoji":"🌙","tag":"Revenge Bedtime","en":["Revenge Bedtime Procrastination & \"5 More Minutes\" Phone-Drop Protocol","Exhausted all day yet stubbornly refusing to sleep at 1:30 AM because midnight is the only hour that feels truly yours? Break the autonomy-revenge loop and drop your phone gently."]},
    {"slug":"comment-section-argument-rage-exit","cat":"focus","emoji":"🔥","tag":"Comment Rage Exit","en":["Online Comment-Section Argument & Keyboard-Warrior Rage Exit","Halfway through typing a furious 4-paragraph reply to an anonymous stranger on X, Reddit, YouTube, or Threads? Save your blood pressure and 45 minutes of focus in 60 seconds."]},
    {"slug":"sunday-night-dread-monday-cortisol-reset","cat":"anxiety","emoji":"🌅","tag":"Sunday Scaries","en":["Sunday Scaries & Monday Morning Cortisol 5-Min Reset","Chest tightening at 4 PM Sunday as weekend freedom fades and Monday meetings loom? Offload anticipatory anxiety into 1 tiny Monday opener and reclaim your Sunday night locally."]},
    {"slug":"meme-coin-rugpull-sunk-cost-exit","cat":"anxiety","emoji":"📉","tag":"Sunk Cost","en":["Meme Coin & Bag-Holding Sunk-Cost Bias Reality Check","Staring at a -70% altcoin or meme-coin bag wondering whether to double down just to break even? Separate sunk-cost illusion from rational boundaries locally."]},
    {"slug":"stock-earnings-gamble-fomo-pause","cat":"anxiety","emoji":"🎰","tag":"Earnings FOMO","en":["Stock Earnings & Options Gamble Impulse Pause","Tempted to place a last-minute earnings lottery bet or short-dated options gamble before market close? Separate entertainment adrenaline from calm decision-making locally."]},
    {"slug":"crypto-whale-alert-doomcheck-stopper","cat":"focus","emoji":"📲","tag":"24/7 Ticker","en":["24/7 Crypto Ticker & Whale-Alert Doomcheck Stopper","Unlocking your phone every 6 minutes to check 24/7 price tickers, funding rates, and whale alerts? Quantify your attention tax and build a calm check-in schedule locally."]},
    {"slug":"breadcrumbing-mixed-signals-truth-check","cat":"relationships","emoji":"🍞","tag":"Breadcrumbing","en":["Breadcrumbing & Intermittent-Reward Reality Check","Getting random \"hey stranger\" texts or story likes with zero real plans? Decode intermittent reinforcement hooks and build a clear self-respect boundary locally."]},
    {"slug":"stalking-ex-social-media-detox-lock","cat":"relationships","emoji":"🕵️","tag":"Ex-Stalking","en":["Ex-Partner Social Media Stalking Detox Lock","Urge to check an ex’s Instagram stories, follower count, or mutual friends’ tags? Break the self-hurting surveillance loop and protect your healing streak locally."]},
    {"slug":"jealousy-partner-phone-check-pause","cat":"relationships","emoji":"🔐","tag":"Trust Impulse","en":["Partner Phone-Check & Jealousy Impulse Pause","Feeling a sudden spike to snoop on your partner’s phone, messages, or location? Cool acute attachment alarm and choose honest direct communication over secret checking locally."]},
    {"slug":"reels-tiktok-comparison-body-money-reset","cat":"burnout","emoji":"🪞","tag":"Feed Envy","en":["Reels & TikTok Looks/Wealth Comparison Reality Reset","Feeling sudden inadequacy after 20 minutes of filtered looks, luxury travel, and viral income reels? Deconstruct algorithmic highlight-reel distortion in 90 seconds locally."]},
    {"slug":"late-night-food-delivery-dopamine-pause","cat":"sleep","emoji":"🍔","tag":"Midnight Order","en":["Midnight Food Delivery & Late-Night Craving Pause","Hovering over the checkout button on a food-delivery app at 11:30 PM? Distinguish true physical hunger from stressed-out dopamine reward-seeking in 60 seconds locally."]},
    {"slug":"gacha-lootbox-one-more-pull-stopper","cat":"focus","emoji":"🎲","tag":"Near-Miss","en":["Gacha & Lootbox \"One More Pull\" Sunk-Cost Stopper","Chasing pity timers, limited banners, or \"just one more pull\" top-ups? Decode near-miss variable-ratio design traps and lock your budget boundary in 60 seconds locally."]},
    {"slug":"burnout-rage-quit-email-cooldown","cat":"burnout","emoji":"📨","tag":"Rage-Quit Lock","en":["Burnout Rage-Quit & Angry Message Cooldown Lock","Typing a furious Slack reply or resignation email right after an unfair meeting? Lock the Send button for 10 minutes and turn raw adrenaline into strategic leverage locally."]},
    {"slug":"crypto-airdrop-scam-fomo-pause","cat":"anxiety","emoji":"🪂","tag":"Airdrop FOMO","en":["Crypto Airdrop & Presale Urgency FOMO Pause","Rushing to connect a wallet or join a \"limited 10-minute\" presale or airdrop link? Slow down artificial scarcity panic and verify safety calmly locally."]},
    {"slug":"credit-card-bnpl-installment-trap-check","cat":"anxiety","emoji":"💳","tag":"BNPL Trap","en":["BNPL & Credit-Card Installment Pain-of-Paying Check","Tempted by \"Only 4 easy payments of $39\"? Restore the real full-price awareness that Buy-Now-Pay-Later buttons deliberately numb before checkout locally."]},
    {"slug":"housing-rent-salary-comparison-spiral","cat":"burnout","emoji":"🏙️","tag":"Wealth Gap","en":["Housing, Rent & Wealth-Gap Comparison Anxiety Reset","Doom-browsing real-estate listings, rent calculators, or peer net-worth threads at midnight? Cool macro-economic comparison overwhelm and reclaim calm agency locally."]},
    {"slug":"texting-anxiety-typing-dots-spiral-calm","cat":"relationships","emoji":"💬","tag":"Typing Dots","en":["Typing-Dots & Reply-Wait Texting Anxiety Calm","Staring at disappearing \"...\" typing bubbles, online status green dots, or a 3-hour reply delay? Break chat-screen hypervigilance and put your phone down calmly locally."]},
    {"slug":"toxic-ex-hoovering-comeback-reality-check","cat":"relationships","emoji":"🪝","tag":"Ex Hoovering","en":["Ex \"Hey Stranger\" Hoovering & Nostalgia Reality Check","Just received a sudden \"I miss you\" or \"thinking of you\" text from an unhealthy ex? Separate rosy nostalgia from real behavioral change before replying locally."]},
    {"slug":"one-sided-friendship-energy-drain-audit","cat":"relationships","emoji":"🪫","tag":"One-Sided","en":["One-Sided Friendship & Emotional-Dumping Drain Audit","Always the listener, planner, and crisis hotline while they disappear whenever you need support? Audit reciprocity objectively and set calm energy boundaries locally."]},
    {"slug":"youtube-shorts-autoplay-binge-eject","cat":"focus","emoji":"▶️","tag":"Autoplay Eject","en":["YouTube Shorts & Autoplay 3-Hour Binge Ejector","Came to look up one 2-minute tutorial and woke up 90 minutes deep in Shorts and autoplay? Break passive video trance and regain intentional momentum in 90 seconds locally."]},
    {"slug":"news-doom-war-economy-cortisol-detox","cat":"focus","emoji":"📰","tag":"Doom News","en":["Breaking Crisis-News & Doom-Headline Cortisol Detox","Refreshing breaking crisis headlines, recession warnings, and outrage threads 20 times a day? Separate staying informed from chronic helplessness cortisol locally."]},
    {"slug":"ai-job-replacement-midnight-panic-reset","cat":"burnout","emoji":"🤖","tag":"AI Job Calm","en":["AI Job-Replacement Midnight Panic Grounding Reset","Staring at viral AI demo threads at 1 AM worrying your skills are obsolete overnight? Separate sensational tech hype from durable human leverage and calm action locally."]},
    {"slug":"perfectionist-all-or-nothing-diet-habit-reset","cat":"sleep","emoji":"🔄","tag":"Habit Rescue","en":["\"What-the-Hell Effect\" All-or-Nothing Habit Slip Rescue","Had one off-plan snack, missed one workout, or broke a streak and now tempted to throw away the whole week? Stop perfectionist collapse and bounce back in 60 seconds locally."]},
    {"slug":"ai-prompt-fatigue-human-thinking-reset","cat":"focus","emoji":"🧠","tag":"AI & Thinking","en":["AI Dependency & Cognitive Offloading Reset","Audit prompt fatigue and rebuild independent human thinking with a 24h analog draft sprint locally."]},
    {"slug":"subscription-creep-financial-calm-audit","cat":"burnout","emoji":"💳","tag":"Money Calm","en":["Silent Subscription Creep & Financial Drag Audit","Audit recurring autopay leaks and cut invisible mental-money drag with a 15-minute cancel sprint locally."]},
    {"slug":"second-screen-multitasking-dopamine-reset","cat":"focus","emoji":"📺","tag":"Single Screen","en":["Second-Screen Habit & Split-Attention Breaker","Break phone-while-watching-TV dual screening and restore real evening rest with a single-screen reset."]},
    {"slug":"chronotype-peak-focus-window-mapper","cat":"sleep","emoji":"☀️","tag":"Peak Focus","en":["Daily Cognitive Peak & Ultradian Focus Mapper","Spot circadian energy leaks and map your cleanest 90-minute deep-work peak window locally."]},
    {"slug":"emotional-bandwidth-daily-capacity-gauge","cat":"burnout","emoji":"🪫","tag":"Capacity Gauge","en":["Emotional Bandwidth & Daily Capacity Gauge","Check mental, sensory & social battery reserves in 30s and copy a warm low-bandwidth boundary script."]}
  ];
  var LOCALE_CACHE = {};
  function loadLocaleCopy(lang) {
    if (!lang || lang === 'en' || LOCALE_CACHE[lang]) return Promise.resolve();
    if (typeof fetch !== 'function') return Promise.resolve();
    return fetch('/portal/js/wellness-lab-data/' + lang + '.json')
      .then(function (r) { return r && r.ok ? r.json() : null; })
      .then(function (data) { if (data && typeof data === 'object') LOCALE_CACHE[lang] = data; })
      .catch(function () {});
  }

  var UI = {
    en: {
      title: 'Interactive Mental Wellness Lab — 225 Free CBT, Somatic & Self-Regulation Tools | DopaBrain',
      metaDesc: 'Explore 225 free, 100% private interactive psychology tools for anxiety, overthinking, burnout, gaslighting clarity, codependency, perfectionism, ADHD focus, boundaries, and sleep reset in 12 languages.',
      skip: 'Skip to Mental Wellness Lab', back: '← All 267 Tools', langLabel: 'Language:',
      pill: '🧠 225 FREE INTERACTIVE LABS · 100% PRIVATE',
      heroTitle: 'Interactive Mental Wellness Lab',
      heroSub: 'Evidence-informed CBT reframing, somatic unwinding, burnout audits, boundary scripts, ADHD focus tools, and sleep reset planners—100% private in your browser, with downloadable 1080×1920 summary cards.',
      triageTitle: 'Not sure which tool fits right now?',
      triageDesc: 'Rate your energy, physical tension, and mental fog in 60 seconds and get an instant personalized prescription from all 225 labs.',
      triageCta: 'Start 60-Second Check-In →',
      catAll: '✨ All (225)', catAnxiety: '🌊 Anxiety & Overthinking', catBurnout: '🔋 Burnout & Energy',
      catRel: '🛡️ Boundaries & Self', catFocus: '🎯 ADHD & Focus', catSleep: '🌙 Sleep & Confidence',
      showing: 'Showing {n} interactive mental wellness tools', openTool: 'Open Free Tool →',
      trust1T: '🔒 100% Browser-Local', trust1D: 'Your reflections, scores, and check-ins stay strictly on your device—zero account required.',
      trust2T: '🖼️ 1080×1920 Story Cards', trust2D: 'Export crisp summary cards locally for personal journaling, therapy prep, or sharing.',
      trust3T: '🌐 12 Global Languages', trust3D: 'Switch languages once and every tool link automatically preserves your locale.',
      booksTitle: '📚 Evidence-Based Books Behind These Labs',
      booksDesc: 'Foundational CBT, nervous system, boundary, and habit manuals referenced across our interactive tools.',
      booksDisclosure: 'As an Amazon Associate, DopaBrain earns from qualifying purchases at no extra cost to you.',
      faqTitle: 'Frequently Asked Questions',
      faq1Q: 'Which Mental Wellness Lab tool should I try first?',
      faq1A: 'If you are unsure where to start, open the Daily 60-Second Mind Check-In. Rating your energy, physical tension, and mental fog takes under one minute and automatically routes you to the best-matched interactive tool.',
      faq2Q: 'Are my answers and personal reflections private?',
      faq2A: 'Yes. Every tool in the DopaBrain Mental Wellness Lab runs 100% locally inside your browser. Zero personal reflections, ratings, or story cards are ever transmitted to external servers.',
      faq3Q: 'Are these interactive tools a replacement for clinical therapy?',
      faq3A: 'No. These tools translate well-known CBT, somatic grounding, and self-regulation frameworks into free self-guided exercises for daily reflection, not medical diagnosis or crisis care.',
      faq4Q: 'Do all 225 tools support my language and mobile devices?',
      faq4A: 'Yes. The hub and flagship tools support 12 languages, preserve your ?lang= setting across every link, work on 390px mobile screens with zero horizontal scrolling, and let you export crisp 1080×1920 PNG summary cards.',
      moreTitle: 'Explore More DopaBrain Hubs',
      hubTestsT: '🧪 Interactive Psychology Tests', hubTestsD: 'Burnout, HSP, EQ, Attachment, Stress & Trauma assessments',
      hubBlogT: '📖 Evidence-Informed Guides', hubBlogD: '1,225+ practical articles across 12 languages',
      hubMbtiT: '🧬 16 MBTI Profiles', hubMbtiD: 'Type-matched coping strategies & energy habits',
      stickyCta: '🧠 Need a 60s prescription? Open Daily Mind Check-In →'
    },
    ko: {
      title: '인터랙티브 멘탈 웰니스 랩 — 무료 CBT·신체이완·자기조절 도구 225선 | DopaBrain',
      metaDesc: '불안, 생각 과부하, 번아웃, 가스라이팅 점검, 공동의존, 완벽주의, ADHD 집중, 경계선 대화, 수면 리셋까지 브라우저에서 100% 비공개로 사용하는 225가지 무료 심리 도구를 만나보세요.',
      skip: '멘탈 웰니스 랩 바로가기', back: '← 전체 267개 도구', langLabel: '언어:',
      pill: '🧠 무료 인터랙티브 심리 랩 225선 · 100% 비공개',
      heroTitle: '인터랙티브 멘탈 웰니스 랩',
      heroSub: 'CBT 인지 재구성, 신체 긴장 이완, 번아웃 감별, 경계선 스크립트, ADHD 집중 도구, 수면 리셋까지—회원가입 없이 브라우저에서 100% 비공개로 바로 실행하고 1080×1920 요약 카드를 저장하세요.',
      triageTitle: '지금 어떤 도구부터 시작할지 모르겠다면?',
      triageDesc: '60초 동안 에너지·신체 긴장·브레인포그를 체크하면 225개 랩 중 지금 딱 맞는 도구를 바로 처방해 드립니다.',
      triageCta: '60초 마음 체크인 시작 →',
      catAll: '✨ 전체 (225)', catAnxiety: '🌊 불안 · 생각 과부하', catBurnout: '🔋 번아웃 · 에너지',
      catRel: '🛡️ 경계선 · 인간관계', catFocus: '🎯 ADHD · 집중력', catSleep: '🌙 수면 · 자신감',
      showing: '총 {n}개의 인터랙티브 멘탈 웰니스 도구 표시 중', openTool: '무료 도구 열기 →',
      trust1T: '🔒 100% 로컬 비공개', trust1D: '작성한 고민과 점수는 내 기기 안에서만 처리되며 서버로 전송되지 않습니다.',
      trust2T: '🖼️ 1080×1920 요약 카드', trust2D: '결과를 깔끔한 PNG 카드로 저장해 셀프 기록·상담 준비·공유에 활용하세요.',
      trust3T: '🌐 12개 글로벌 언어', trust3D: '언어를 한 번 선택하면 모든 도구 링크에 자동으로 언어가 유지됩니다.',
      booksTitle: '📚 이 랩의 기반이 된 검증된 심리 도서',
      booksDesc: 'CBT, 신경계 회복, 경계선 설정, 습관 설계의 대표 참고 도서입니다.',
      booksDisclosure: '이 링크는 Amazon 제휴 링크를 포함하며, 구매 시 추가 비용 없이 DopaBrain 운영에 도움이 됩니다.',
      faqTitle: '자주 묻는 질문',
      faq1Q: '225개 도구 중 무엇부터 해보는 게 좋을까요?',
      faq1A: '고민된다면 60초 데일리 마음 체크인부터 시작하세요. 에너지·긴장·집중 상태를 1분 만에 평가하면 지금 상태에 가장 잘 맞는 도구를 자동으로 연결해 드립니다.',
      faq2Q: '내가 입력한 내용이나 점수가 저장되나요?',
      faq2A: '모든 도구는 브라우저 로컬에서만 작동합니다. 개인 응답, 메모, 요약 카드는 외부 서버로 일절 전송되지 않습니다.',
      faq3Q: '이 도구가 전문 심리 상담이나 치료를 대체하나요?',
      faq3A: '아니요. 검증된 CBT·신체 이완·자기조절 원리를 일상 속 셀프 케어로 쉽게 풀어낸 도구이며, 의학적 진단이나 위기 개입을 대체하지 않습니다.',
      faq4Q: '모바일에서도 편하게 사용할 수 있나요?',
      faq4A: '네. 모든 도구는 390px 모바일 화면에서 가로 스크롤 없이 작동하며, 12개 언어와 1080×1920 요약 카드 저장을 지원합니다.',
      moreTitle: 'DopaBrain 다른 허브 둘러보기',
      hubTestsT: '🧪 인터랙티브 심리 테스트', hubTestsD: '번아웃·HSP·EQ·애착·스트레스 정밀 테스트',
      hubBlogT: '📖 심리 회복 가이드 블로그', hubBlogD: '12개 언어 1,225편 이상의 실전 회복 아티클',
      hubMbtiT: '🧬 16가지 MBTI 프로필', hubMbtiD: '유형별 스트레스 대처와 에너지 충전 전략',
      stickyCta: '🧠 지금 60초 맞춤 처방 받기 →'
    },
    ja: {
      title: 'インタラクティブ・メンタルウェルネスラボ — 無料CBT・身体緩和ツール225選 | DopaBrain',
      metaDesc: '不安・考えすぎ・燃え尽き・境界線・ADHD集中・睡眠リセットをブラウザ完結・完全プライベートで整える225の無料心理ツール。',
      back: '← 全267ツール', langLabel: '言語:', pill: '🧠 無料インタラクティブツール225選 · 完全プライベート',
      heroTitle: 'インタラクティブ・メンタルウェルネスラボ',
      heroSub: 'CBTリフレーミング、身体緊張の緩和、バーンアウト診断、境界線スクリプト、集中・睡眠リセットまで登録不要で今すぐ使えます。',
      triageTitle: 'どのツールから始めるか迷ったら？', triageDesc: '60秒のチェックインで225ツールの中から今の状態に最適なツールを自動提案します。',
      triageCta: '60秒チェックインを開始 →',
      catAll: '✨ すべて (225)', catAnxiety: '🌊 不安・考えすぎ', catBurnout: '🔋 疲労・エネルギー',
      catRel: '🛡️ 境界線・対人関係', catFocus: '🎯 ADHD・集中', catSleep: '🌙 睡眠・自信',
      showing: '{n}個のインタラクティブ・ウェルネスツールを表示中', openTool: '無料ツールを開く →',
      booksTitle: '📚 関連する信頼の心理学書籍', stickyCta: '🧠 60秒マインドチェックインを開く →'
    },
    zh: {
      title: '互动心理健康实验室 — 225款免费CBT、躯体放松与自我调节工具 | DopaBrain',
      metaDesc: '225款100%浏览器本地隐私的免费心理工具，覆盖焦虑反刍、职业倦怠、社交电量、健康边界、ADHD专注力与睡眠节律重置。',
      back: '← 全部267款工具', langLabel: '语言:', pill: '🧠 225款免费互动工具 · 100%本地隐私',
      heroTitle: '互动心理健康实验室',
      heroSub: '涵盖CBT认知重构、躯体放松、倦怠自查、边界话术、ADHD专注与睡眠重置——无需注册，数据不离设备，支持导出1080×1920总结卡。',
      triageTitle: '不确定先用哪一款工具？', triageDesc: '花60秒评估精力、紧张感与脑雾，即刻获得225款工具中的专属匹配推荐。',
      triageCta: '开始60秒情绪自检 →',
      catAll: '✨ 全部 (225)', catAnxiety: '🌊 焦虑与过度思考', catBurnout: '🔋 倦怠与能量',
      catRel: '🛡️ 边界与人际', catFocus: '🎯 ADHD与专注', catSleep: '🌙 睡眠与自信',
      showing: '正在显示 {n} 款互动心理健康工具', openTool: '打开免费工具 →',
      booksTitle: '📚 实验室背后的循证心理学书籍', stickyCta: '🧠 开启60秒每日情绪自检 →'
    },
    es: {
      back: '← Todas las 267 herramientas', title: 'Laboratorio Interactivo de Bienestar Mental — 225 Herramientas Gratuitas CBT y Somáticas | DopaBrain',
      pill: '🧠 225 HERRAMIENTAS INTERACTIVAS · 100% PRIVADO',
      heroTitle: 'Laboratorio Interactivo de Bienestar Mental',
      heroSub: 'Herramientas gratuitas de TCC, calma somática, límites sanos, enfoque TDAH y sueño—100% privadas en tu navegador con tarjetas 1080×1920.',
      triageDesc: 'Evalúa tu energía, tensión y claridad en 60 segundos para recibir una recomendación exacta entre las 225 herramientas.',
      booksTitle: '📚 Libros Basados en Evidencia Detrás de Estas Herramientas',
      triageTitle: '¿No sabes por cuál empezar?', triageCta: 'Iniciar check-in de 60s →',
      catAll: '✨ Todas (225)', catAnxiety: '🌊 Ansiedad y Pensamientos', catBurnout: '🔋 Agotamiento y Energía',
      catRel: '🛡️ Límites y Relaciones', catFocus: '🎯 TDAH y Enfoque', catSleep: '🌙 Sueño y Confianza',
      showing: 'Mostrando {n} herramientas interactivas de bienestar', openTool: 'Abrir herramienta →',
      stickyCta: '🧠 ¿Receta en 60s? Abrir Check-In Diario →'
    },
    pt: {
      back: '← Todas as 267 ferramentas', title: 'Laboratório Interativo de Bem-Estar Mental — 225 Ferramentas Gratuitas TCC e Somáticas | DopaBrain',
      pill: '🧠 225 FERRAMENTAS INTERATIVAS · 100% PRIVADO',
      heroTitle: 'Laboratório Interativo de Bem-Estar Mental',
      heroSub: 'Ferramentas gratuitas de TCC, alívio somático, limites, foco TDAH e sono—100% privadas no navegador com cartões 1080×1920.',
      triageDesc: 'Avalie energia, tensão e clareza em 60 segundos para receber uma recomendação personalizada entre as 225 ferramentas.',
      booksTitle: '📚 Livros Baseados em Evidências Por Trás Destas Ferramentas',
      triageTitle: 'Não sabe por onde começar?', triageCta: 'Iniciar check-in de 60s →',
      catAll: '✨ Todas (225)', catAnxiety: '🌊 Ansiedade e Mente Cheia', catBurnout: '🔋 Burnout e Energia',
      catRel: '🛡️ Limites e Relações', catFocus: '🎯 TDAH e Foco', catSleep: '🌙 Sono e Confiança',
      showing: 'Mostrando {n} ferramentas interativas de bem-estar', openTool: 'Abrir ferramenta →',
      stickyCta: '🧠 Check-in de 60s para recomendação →'
    },
    de: {
      back: '← Alle 267 Tools', title: 'Interaktives Mental-Wellness-Labor — 225 Kostenlose CBT- & Somatik-Tools | DopaBrain',
      pill: '🧠 225 KOSTENLOSE INTERAKTIVE LABS · 100% PRIVAT',
      heroTitle: 'Interaktives Mental-Wellness-Labor',
      heroSub: 'Evidenzbasierte CBT-Übungen, somatisches Grounding, Burnout-Checks, Grenz-Skripte & Schlaf-Planer—100% lokal im Browser mit 1080×1920 Karten.',
      triageDesc: 'Bewerte Energie, Anspannung und Brain Fog in 60 Sekunden für deine perfekte Auswahl aus allen 225 Labs.',
      booksTitle: '📚 Evidenzbasierte Bücher hinter diesen Labs',
      triageTitle: 'Unsicher, welches Tool jetzt passt?', triageCta: '60-Sekunden-Check-in starten →',
      catAll: '✨ Alle (225)', catAnxiety: '🌊 Angst & Grübeln', catBurnout: '🔋 Burnout & Energie',
      catRel: '🛡️ Grenzen & Beziehungen', catFocus: '🎯 ADHS & Fokus', catSleep: '🌙 Schlaf & Selbstvertrauen',
      showing: '{n} interaktive Mental-Wellness-Tools angezeigt', openTool: 'Tool öffnen →',
      stickyCta: '🧠 60-Sekunden-Check-in öffnen →'
    },
    fr: {
      back: '← Tous les 267 outils', title: 'Laboratoire Interactif de Bien-Être Mental — 225 Outils Gratuits TCC & Somatiques | DopaBrain',
      pill: '🧠 225 OUTILS INTERACTIFS GRATUITS · 100% PRIVÉ',
      heroTitle: 'Laboratoire Interactif de Bien-Être Mental',
      heroSub: 'Outils gratuits de TCC, apaisement somatique, limites saines, focus TDAH et sommeil—100% privés dans votre navigateur avec cartes 1080×1920.',
      triageDesc: 'Évaluez votre énergie, tension et clarté en 60 secondes pour obtenir votre sélection idéale parmi nos 225 outils.',
      booksTitle: '📚 Livres Fondés sur les Preuves Derrière Ces Outils',
      triageTitle: 'Vous ne savez pas par où commencer ?', triageCta: 'Lancer le bilan de 60s →',
      catAll: '✨ Tous (225)', catAnxiety: '🌊 Anxiété & Rumination', catBurnout: '🔋 Burn-out & Énergie',
      catRel: '🛡️ Limites & Relations', catFocus: '🎯 TDAH & Focus', catSleep: '🌙 Sommeil & Confiance',
      showing: 'Affichage de {n} outils interactifs de bien-être', openTool: 'Ouvrir l’outil →',
      stickyCta: '🧠 Bilan rapide en 60s →'
    },
    id: {
      back: '← Semua 267 Alat', heroTitle: 'Lab Kesehatan Mental Interaktif',
      triageTitle: 'Bingung mulai dari alat yang mana?', triageCta: 'Mulai Check-In 60 Detik →',
      catAll: '✨ Semua (225)', catAnxiety: '🌊 Cemas & Overthinking', catBurnout: '🔋 Burnout & Energi',
      catRel: '🛡️ Batasan & Relasi', catFocus: '🎯 ADHD & Fokus', catSleep: '🌙 Tidur & Percaya Diri',
      showing: 'Menampilkan {n} alat kesehatan mental interaktif', openTool: 'Buka Alat Gratis →',
      stickyCta: '🧠 Buka Check-In 60 Detik →'
    },
    tr: {
      back: '← Tüm 267 Araç', heroTitle: 'Etkileşimli Zihinsel Sağlık Laboratuvarı',
      triageTitle: 'Hangisinden başlayacağınızdan emin değil misiniz?', triageCta: '60 Saniyelik Kontrolü Başlat →',
      catAll: '✨ Tümü (225)', catAnxiety: '🌊 Kaygı ve Aşırı Düşünme', catBurnout: '🔋 Tükenmişlik ve Enerji',
      catRel: '🛡️ Sınırlar ve İlişkiler', catFocus: '🎯 DEHB ve Odak', catSleep: '🌙 Uyku ve Özgüven',
      showing: '{n} etkileşimli zihinsel sağlık aracı gösteriliyor', openTool: 'Aracı Aç →',
      stickyCta: '🧠 60 Saniyelik Kontrolü Aç →'
    },
    hi: {
      back: '← सभी 267 टूल', heroTitle: 'इंटरैक्टिव मेंटल वेलनेस लैब',
      triageTitle: 'समझ नहीं आ रहा कहाँ से शुरू करें?', triageCta: '60-सेकंड चेक-इन शुरू करें →',
      catAll: '✨ सभी (225)', catAnxiety: '🌊 चिंता व ओवरथिंकिंग', catBurnout: '🔋 बर्नआउट व ऊर्जा',
      catRel: '🛡️ सीमाएँ व रिश्ते', catFocus: '🎯 ADHD व फोकस', catSleep: '🌙 नींद व आत्मविश्वास',
      showing: '{n} इंटरैक्टिव मेंटल वेलनेस टूल दिखाए जा रहे हैं', openTool: 'टूल खोलें →',
      stickyCta: '🧠 60-सेकंड माइंड चेक-इन खोलें →'
    },
    ru: {
      back: '← Все 267 инструмента', heroTitle: 'Интерактивная лаборатория ментального здоровья',
      triageTitle: 'Не знаете, с какого инструмента начать?', triageCta: 'Начать 60-секундный чек-ин →',
      catAll: '✨ Все (225)', catAnxiety: '🌊 Тревога и накручивание', catBurnout: '🔋 Выгорание и энергия',
      catRel: '🛡️ Границы и отношения', catFocus: '🎯 СДВГ и фокус', catSleep: '🌙 Сон и уверенность',
      showing: 'Показано {n} интерактивных инструментов', openTool: 'Открыть инструмент →',
      stickyCta: '🧠 Открыть 60-секундный чек-ин →'
    }
  };

  var currentLang = 'en';
  var currentCat = 'all';
  var currentQuery = '';
  var currentMood = '';
  var RECENT_KEY = 'db_wl_recent';

  var MOOD_PRESETS = [
    { id: 'new5', slugs: ["ai-prompt-fatigue-human-thinking-reset","subscription-creep-financial-calm-audit","second-screen-multitasking-dopamine-reset","chronotype-peak-focus-window-mapper","emotional-bandwidth-daily-capacity-gauge"],
      labels: { en: '✨ New Dec 2026 (5)', ko: '✨ 최신 신규 (5)', zh: '✨ 最新上线 (5)', ja: '✨ 新着ツール (5)', es: '✨ Nuevos (5)', pt: '✨ Novos (5)', de: '✨ Neu (5)', fr: '✨ Nouveaux (5)', id: '✨ Baru (5)', tr: '✨ Yeni (5)', hi: '✨ नए (5)', ru: '✨ Новые (5)' } },
    { id: 'impulse', slugs: ["crypto-fomo-revenge-trading-breaker","portfolio-red-day-chart-compulsion-reset","situationship-mixed-signals-reality-check","ex-partner-1am-texting-orbiting-shield","retroactive-jealousy-partner-phone-calm","shortform-2am-scroll-trance-breaker","social-flex-ragebait-envy-detox","altcoin-leverage-liquidation-panic-reset","late-night-impulse-shopping-cart-cooler","payday-lifestyle-creep-money-envy-check","ghosting-unread-message-spiral-breaker","dating-app-burnout-swipe-fatigue-reset","love-bombing-red-flag-reality-scanner","toxic-workplace-boss-text-boundary-shield","bedtime-revenge-procrastination-phone-drop","comment-section-argument-rage-exit","sunday-night-dread-monday-cortisol-reset","meme-coin-rugpull-sunk-cost-exit","stock-earnings-gamble-fomo-pause","crypto-whale-alert-doomcheck-stopper","breadcrumbing-mixed-signals-truth-check","stalking-ex-social-media-detox-lock","jealousy-partner-phone-check-pause","reels-tiktok-comparison-body-money-reset","late-night-food-delivery-dopamine-pause","gacha-lootbox-one-more-pull-stopper","burnout-rage-quit-email-cooldown","crypto-airdrop-scam-fomo-pause","credit-card-bnpl-installment-trap-check","housing-rent-salary-comparison-spiral","texting-anxiety-typing-dots-spiral-calm","toxic-ex-hoovering-comeback-reality-check","one-sided-friendship-energy-drain-audit","youtube-shorts-autoplay-binge-eject","news-doom-war-economy-cortisol-detox","ai-job-replacement-midnight-panic-reset","perfectionist-all-or-nothing-diet-habit-reset"],
      labels: { en: '🔥 Money, Love & Scroll', ko: '🔥 투자·연애·숏폼 심리', zh: '🔥 投资·恋爱·短视频', ja: '🔥 投資・恋愛・ショート動画', es: '🔥 Dinero, Amor y Scroll', pt: '🔥 Dinheiro, Amor e Scroll', de: '🔥 Geld, Liebe & Scroll', fr: '🔥 Argent, Amour & Scroll', id: '🔥 Uang, Cinta & Scroll', tr: '🔥 Para, Aşk ve Kaydırma', hi: '🔥 पैसा, प्यार और स्क्रॉल', ru: '🔥 Деньги, любовь и лента' } },
    { id: 'year2027', slugs: ["year-end-quiet-burnout-decompression","new-year-2027-anti-resolution-builder","quitters-day-january-habit-rescue","popcorn-brain-2027-dopamine-reset","agentic-ai-2027-career-calm-audit","holiday-spending-financial-calm-reset","december-social-fatigue-rsvp-filter","winter-solstice-circadian-energy-plan","dry-january-urge-surf-companion","future-self-2027-quarterly-compass","year-end-loneliness-gentle-connection-plan","january-back-to-work-sunday-reset","sleep-schedule-reset-2027-new-year"],
      labels: { en: '✨ 2026→2027 Reset', ko: '✨ 2026연말·2027신년', zh: '✨ 2026年末·2027新年', ja: '✨ 2026年末・2027新年', es: '✨ Reset 2026→2027', pt: '✨ Reset 2026→2027', de: '✨ 2026/2027 Neustart', fr: '✨ Cap 2026→2027', id: '✨ Reset 2026→2027', tr: '✨ 2026→2027 Sıfırlama', hi: '✨ 2026→2027 रीसेट', ru: '✨ Перезагрузка 2026→2027' } },
    { id: 'panic', slugs: ['anxiety-vs-panic-reset', 'grounding-exercise', 'vagal-nervous-system-reset', 'somatic-tension-body-map', 'hypervigilance-safety-reset', 'emotional-flashback-grounding', 'sensory-overload-calm-kit'],
      labels: { en: '😰 Panic & Calm', ko: '😰 공황·불안 진정', zh: '😰 惊恐与冷静', ja: '😰 パニック・鎮静', es: '😰 Pánico y Calma', pt: '😰 Pânico e Calma', de: '😰 Panik & Ruhe', fr: '😰 Panique & Calme', id: '😰 Panik & Tenang', tr: '😰 Panik & Sakinlik', hi: '😰 घबराहट व शांति', ru: '😰 Паника и покой' } },
    { id: 'burnout', slugs: ['burnout-stress-differential', 'emotional-exhaustion-recovery', 'emotional-energy-audit', 'workplace-stress-triage', 'sunday-scaries-week-reset', 'functional-freeze-thaw-planner', 'social-battery-recharge-planner'],
      labels: { en: '🔋 Burnout & Reset', ko: '🔋 번아웃·회복', zh: '🔋 倦怠与恢复', ja: '🔋 燃え尽き回復', es: '🔋 Burnout y Reset', pt: '🔋 Burnout e Reset', de: '🔋 Burnout & Reset', fr: '🔋 Burn-out & Reset', id: '🔋 Burnout & Pulih', tr: '🔋 Tükenmişlik', hi: '🔋 बर्नआउट व रीसेट', ru: '🔋 Выгорание' } },
    { id: 'boundaries', slugs: ['boundary-script-builder', 'people-pleasing-fawn-decoder', 'guilt-vs-responsibility-filter', 'codependency-reset-audit', 'gaslighting-reality-check', 'nvc-conflict-script-builder', 'anger-cooldown-deescalator'],
      labels: { en: '🛡️ Boundaries & Anger', ko: '🛡️ 경계선·분노·죄책감', zh: '🛡️ 边界与情绪降温', ja: '🛡️ 境界線・怒りケア', es: '🛡️ Límites e Ira', pt: '🛡️ Limites e Raiva', de: '🛡️ Grenzen & Wut', fr: '🛡️ Limites & Colère', id: '🛡️ Batasan & Amarah', tr: '🛡️ Sınırlar & Öfke', hi: '🛡️ सीमाएँ व गुस्सा', ru: '🛡️ Границы и гнев' } },
    { id: 'attachment', slugs: ['attachment-trigger-decoder', 'abandonment-anxiety-soother', 'avoidant-attachment-thaw-lab', 'rsd-coping-audit', 'relationship-green-flag-audit', 'loneliness-micro-connection-plan', 'inner-child-need-decoder'],
      labels: { en: '💔 Attachment & Loneliness', ko: '💔 애착·외로움·RSD', zh: '💔 依恋与孤独修复', ja: '💔 愛着・孤独ケア', es: '💔 Apego y Soledad', pt: '💔 Apego e Solidão', de: '💔 Bindung & Einsamkeit', fr: '💔 Attachement & Solitude', id: '💔 Kelekatan & Sepi', tr: '💔 Bağlanma & Yalnızlık', hi: '💔 लगाव व अकेलापन', ru: '💔 Привязанность' } },
    { id: 'focus', slugs: ['overthinking-rumination-breaker', 'adhd-focus-friction-audit', 'procrastination-root-decoder', 'perfectionism-loop-decoder', 'decision-fatigue-declutter', 'doomscrolling-circuit-breaker', 'cognitive-load-calculator'],
      labels: { en: '🌀 Overthinking & ADHD', ko: '🌀 과사고·ADHD·미루기', zh: '🌀 过度思考与专注', ja: '🌀 考えすぎ・集中', es: '🌀 Rumiación y TDAH', pt: '🌀 Foco e TDAH', de: '🌀 Grübeln & ADHS', fr: '🌀 Rumination & TDAH', id: '🌀 Overthinking & Fokus', tr: '🌀 Odak & Aşırı Düşünme', hi: '🌀 ओवरथिंकिंग व फोकस', ru: '🌀 Фокус и накручивание' } },
    { id: 'sleep', slugs: ['sleep-chronotype-reset', 'morning-energy-architect', 'inner-critic-compassion-lab', 'self-worth-evidence-builder', 'imposter-syndrome-audit', 'emotional-validation-reframer', 'grief-loss-wave-companion'],
      labels: { en: '🌙 Sleep & Self-Worth', ko: '🌙 수면·자존감·치유', zh: '🌙 睡眠与自我价值', ja: '🌙 睡眠・自己肯定', es: '🌙 Sueño y Autoestima', pt: '🌙 Sono e Autoestima', de: '🌙 Schlaf & Selbstwert', fr: '🌙 Sommeil & Estime', id: '🌙 Tidur & Harga Diri', tr: '🌙 Uyku & Özdeğer', hi: '🌙 नींद व आत्म-सम्मान', ru: '🌙 Сон и самооценка' } }
  ];

  var EXTRA_UI = {
    en: { moodLabel: 'Quick Pick:', recentTitle: 'Continue Where You Left Off', emptyMsg: 'No labs matched that filter.', resetFilter: 'Show All 225 Labs' },
    ko: { moodLabel: '지금 기분:', recentTitle: '최근 열어본 웰니스 랩', emptyMsg: '조건에 맞는 도구가 없습니다.', resetFilter: '225개 도구 모두 보기' },
    zh: { moodLabel: '快速直达：', recentTitle: '继续上次使用的工具', emptyMsg: '未找到匹配的工具。', resetFilter: '查看全部 225 个工具' },
    ja: { moodLabel: '今の気分：', recentTitle: '最近開いたラボを続ける', emptyMsg: '該当するツールが見つかりません。', resetFilter: '225ツールをすべて表示' },
    es: { moodLabel: 'Acceso rápido:', recentTitle: 'Continuar donde lo dejaste', emptyMsg: 'No se encontraron herramientas.', resetFilter: 'Ver los 225 laboratorios' },
    pt: { moodLabel: 'Acesso rápido:', recentTitle: 'Continuar de onde parou', emptyMsg: 'Nenhuma ferramenta encontrada.', resetFilter: 'Ver todos os 225 laboratórios' },
    de: { moodLabel: 'Schnellwahl:', recentTitle: 'Zuletzt geöffnete Labs', emptyMsg: 'Keine passenden Tools gefunden.', resetFilter: 'Alle 225 Labs anzeigen' },
    fr: { moodLabel: 'Accès rapide :', recentTitle: 'Reprendre vos derniers labos', emptyMsg: 'Aucun outil trouvé.', resetFilter: 'Afficher les 225 labos' },
    id: { moodLabel: 'Pilih cepat:', recentTitle: 'Lanjutkan Lab Terakhir', emptyMsg: 'Tidak ada alat yang cocok.', resetFilter: 'Tampilkan Semua 225 Lab' },
    tr: { moodLabel: 'Hızlı seçim:', recentTitle: 'Son Açtığınız Lablar', emptyMsg: 'Eşleşen araç bulunamadı.', resetFilter: 'Tüm 225 Labı Göster' },
    hi: { moodLabel: 'त्वरित चुनें:', recentTitle: 'हाल ही में खोले गए लैब', emptyMsg: 'कोई मेल खाने वाला टूल नहीं मिला।', resetFilter: 'सभी 225 लैब दिखाएँ' },
    ru: { moodLabel: 'Быстрый выбор:', recentTitle: 'Недавно открытые практики', emptyMsg: 'Ничего не найдено.', resetFilter: 'Показать все 225 практик' }
  };

  function extraT(k) { return (EXTRA_UI[currentLang] && EXTRA_UI[currentLang][k]) || EXTRA_UI.en[k] || ''; }

  var INSTANT_TRIAGE = {
    en: {
      kicker: '⚡ 15-SECOND INSTANT TRIAGE · ZERO CHOICE PARALYSIS',
      title: 'What is pulling your nerves right now?',
      items: [
        { emoji: '📈', slug: 'crypto-fomo-revenge-trading-breaker', t: 'Crypto / Stock FOMO & Revenge Trade', d: '90s–15m cool-off lock + impulse check' },
        { emoji: '💔', slug: 'ex-partner-1am-texting-orbiting-shield', t: 'Ghosting / 1 AM Ex-Text Urge', d: 'Pause before texting or orbiting' },
        { emoji: '📱', slug: 'shortform-2am-scroll-trance-breaker', t: '2 AM Reels / TikTok Scroll Trance', d: 'Break endless short-form autopilot' },
        { emoji: '🗓️', slug: 'year-end-quiet-burnout-decompression', t: '2026→2027 Quiet Burnout Reset', d: '7-day low-drain decompression ramp' }
      ]
    },
    ko: {
      kicker: '⚡ 15초 즉각 트리아지 · 고민 없이 바로 시작',
      title: '지금 이 순간 가장 신경을 자극하는 충동은?',
      items: [
        { emoji: '📈', slug: 'crypto-fomo-revenge-trading-breaker', t: '코인·주식 FOMO & 복수매매 충동', d: '90초~15분 쿨오프 락 + 즉각 진단' },
        { emoji: '💔', slug: 'ex-partner-1am-texting-orbiting-shield', t: '읽씹·고스팅·새벽 전애인 연락 충동', d: '보내기 전 10분 안전 방패' },
        { emoji: '📱', slug: 'shortform-2am-scroll-trance-breaker', t: '새벽 2시 숏폼·릴스 무한 스크롤', d: '자동 스크롤 트랜스 즉시 차단' },
        { emoji: '🗓️', slug: 'year-end-quiet-burnout-decompression', t: '2026→2027 조용한 번아웃 리셋', d: '7일 저부하 회복 플랜 설계' }
      ]
    },
    zh: {
      kicker: '⚡ 15秒极速分诊 · 零选择困难',
      title: '此刻最牵动你神经的是哪股冲动？',
      items: [
        { emoji: '📈', slug: 'crypto-fomo-revenge-trading-breaker', t: '币圈/股市 FOMO 与报复性交易', d: '90秒–15分钟冷静锁 + 冲动评估' },
        { emoji: '💔', slug: 'ex-partner-1am-texting-orbiting-shield', t: '已读不回 / 凌晨想给前任发消息', d: '发出前的 10 分钟理性护盾' },
        { emoji: '📱', slug: 'shortform-2am-scroll-trance-breaker', t: '凌晨两点刷短视频停不下来', d: '立刻打断无意识滑动循环' },
        { emoji: '🗓️', slug: 'year-end-quiet-burnout-decompression', t: '2026→2027 静默倦怠年末减压', d: '7 天低耗能恢复坡道' }
      ]
    },
    ja: {
      kicker: '⚡ 15秒クイック診断 · 迷わず即スタート',
      title: '今いちばん神経を刺激している衝動は？',
      items: [
        { emoji: '📈', slug: 'crypto-fomo-revenge-trading-breaker', t: '暗号資産・株のFOMO／リベンジ売買', d: '90秒〜15分クールダウンロック付き' },
        { emoji: '💔', slug: 'ex-partner-1am-texting-orbiting-shield', t: '既読スルー・深夜の元恋人への連絡衝動', d: '送信前の10分セーフティシールド' },
        { emoji: '📱', slug: 'shortform-2am-scroll-trance-breaker', t: '深夜2時のショート動画・無限スクロール', d: '無意識ループを今すぐ遮断' },
        { emoji: '🗓️', slug: 'year-end-quiet-burnout-decompression', t: '2026→2027 静かなバーンアウト回復', d: '7日間の低負荷リカバリー設計' }
      ]
    },
    de: {
      kicker: '⚡ 15-SEKUNDEN-SOFORTSTART · KEINE AUSWAHLSTARRE',
      title: 'Welcher Impuls zieht gerade an deinen Nerven?',
      items: [
        { emoji: '📈', slug: 'crypto-fomo-revenge-trading-breaker', t: 'Krypto-/Aktien-FOMO & Rache-Trading', d: '90s–15m Abkühl-Lock + Impuls-Check' },
        { emoji: '💔', slug: 'ex-partner-1am-texting-orbiting-shield', t: 'Ghosting / 1-Uhr-Ex-Nachricht-Impuls', d: 'Sicherheits-Pause vor dem Absenden' },
        { emoji: '📱', slug: 'shortform-2am-scroll-trance-breaker', t: '2-Uhr-Reels- & TikTok-Scroll-Trance', d: 'Endlos-Autopilot sofort stoppen' },
        { emoji: '🗓️', slug: 'year-end-quiet-burnout-decompression', t: '2026→2027 Stiller-Burnout-Reset', d: '7-Tage-Entlastungsrampe' }
      ]
    },
    fr: {
      kicker: '⚡ TRIAGE INSTANTANÉ 15s · ZÉRO HÉSITATION',
      title: 'Quelle impulsion tire sur vos nerfs en ce moment ?',
      items: [
        { emoji: '📈', slug: 'crypto-fomo-revenge-trading-breaker', t: 'FOMO Crypto/Bourse & Revenge Trading', d: 'Verrou 90s–15m + diagnostic rapide' },
        { emoji: '💔', slug: 'ex-partner-1am-texting-orbiting-shield', t: 'Ghosting / Envie d’écrire à un ex à 1h', d: 'Bouclier anti-message impulsif' },
        { emoji: '📱', slug: 'shortform-2am-scroll-trance-breaker', t: 'Transe Reels / TikTok à 2h du matin', d: 'Coupez le scroll automatique' },
        { emoji: '🗓️', slug: 'year-end-quiet-burnout-decompression', t: 'Reset Burn-out Silencieux 2026→2027', d: 'Rampe douce de récupération 7 jours' }
      ]
    }
  };

  function renderInstantTriage() {
    var grid = document.getElementById('instantTriageGrid');
    if (!grid) return;
    var pack = INSTANT_TRIAGE[currentLang] || INSTANT_TRIAGE.en;
    var kEl = document.getElementById('instantTriageKicker');
    var tEl = document.getElementById('instantTriageTitle');
    if (kEl) kEl.textContent = pack.kicker;
    if (tEl) tEl.textContent = pack.title;
    grid.textContent = '';
    pack.items.forEach(function (it) {
      var a = document.createElement('a');
      a.className = 'instant-triage-card';
      a.href = withLang('/portal/tools/' + it.slug + '.html');
      a.dataset.triageSlug = it.slug;
      var em = document.createElement('span');
      em.className = 'instant-triage-emoji';
      em.setAttribute('aria-hidden', 'true');
      em.textContent = it.emoji;
      var copy = document.createElement('span');
      copy.className = 'instant-triage-copy';
      var st = document.createElement('strong');
      st.textContent = it.t;
      var sp = document.createElement('span');
      sp.textContent = it.d;
      copy.appendChild(st);
      copy.appendChild(sp);
      a.appendChild(em);
      a.appendChild(copy);
      a.addEventListener('click', function () {
        saveRecent(it.slug);
        track('wellness_instant_triage_click', { tool_slug: it.slug, lang: currentLang });
      });
      grid.appendChild(a);
    });
  }

  function saveRecent(slug) {
    try {
      var list = JSON.parse(localStorage.getItem(RECENT_KEY) || '[]');
      if (!Array.isArray(list)) list = [];
      list = [slug].concat(list.filter(function (s) { return s !== slug; })).slice(0, 3);
      localStorage.setItem(RECENT_KEY, JSON.stringify(list));
    } catch (_) {}
  }

  function renderRecent() {
    var wrap = document.getElementById('recentWrap');
    var listEl = document.getElementById('recentList');
    var titleEl = document.getElementById('recentTitle');
    if (!wrap || !listEl) return;
    var saved = [];
    try { saved = JSON.parse(localStorage.getItem(RECENT_KEY) || '[]'); } catch (_) {}
    if (!Array.isArray(saved) || saved.length === 0) { wrap.hidden = true; return; }
    var matched = saved.map(function (s) { return TOOLS.find(function (x) { return x.slug === s; }); }).filter(Boolean);
    if (!matched.length) { wrap.hidden = true; return; }
    if (titleEl) titleEl.textContent = extraT('recentTitle');
    listEl.textContent = '';
    matched.forEach(function (item) {
      var a = document.createElement('a');
      a.className = 'recent-link';
      a.href = withLang('/portal/tools/' + item.slug + '.html');
      a.textContent = item.emoji + ' ' + toolCopy(item)[0];
      listEl.appendChild(a);
    });
    wrap.hidden = false;
  }

  function renderMoodChips() {
    var box = document.getElementById('moodChips');
    if (!box) return;
    box.textContent = '';
    var lbl = document.createElement('span');
    lbl.className = 'mood-label';
    lbl.textContent = extraT('moodLabel');
    box.appendChild(lbl);
    MOOD_PRESETS.forEach(function (preset) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'mood-chip' + (currentMood === preset.id ? ' is-active' : '');
      btn.setAttribute('data-mood', preset.id);
      btn.setAttribute('aria-pressed', currentMood === preset.id ? 'true' : 'false');
      btn.textContent = preset.labels[currentLang] || preset.labels.en;
      btn.addEventListener('click', function () {
        currentMood = currentMood === preset.id ? '' : preset.id;
        try {
          var u = new URL(window.location.href);
          if (currentMood) u.searchParams.set('mood', currentMood); else u.searchParams.delete('mood');
          window.history.replaceState({}, '', u.toString());
        } catch (_) {}
        if (currentMood) {
          currentCat = 'all';
          document.querySelectorAll('.filter-pill').forEach(function (b) {
            var isAll = b.getAttribute('data-cat') === 'all';
            b.classList.toggle('is-active', isAll);
            b.setAttribute('aria-selected', isAll ? 'true' : 'false');
          });
          track('wellness_lab_mood_chip', { mood_id: currentMood, lang: currentLang });
        }
        renderMoodChips();
        renderGrid();
      });
      box.appendChild(btn);
    });
  }
  var SEARCH_PH = { en: 'Search 225 tools by feeling or topic (panic, sleep, burnout, boundaries)...', ko: '지금 느끼는 감정·고민으로 225개 도구 검색 (불안, 수면, 번아웃, 경계선)...', ja: '225ツールを気分や悩みで検索（不安・睡眠・燃え尽き・境界線）...', zh: '按情绪或主题搜索 225 款免费工具（焦虑、睡眠、倦怠、边界）...', es: 'Buscar entre 225 herramientas (ansiedad, sueño, burnout, límites)...', pt: 'Buscar entre 225 ferramentas (ansiedade, sono, burnout, limites)...', de: '225 Tools nach Gefühl oder Thema durchsuchen (Angst, Schlaf, Burnout)...', fr: 'Rechercher parmi 225 outils (anxiété, sommeil, burn-out, limites)...', id: 'Cari 225 alat sesuai perasaan (cemas, tidur, burnout, batasan)...', tr: '225 araç içinde ara (kaygı, uyku, tükenmişlik, sınırlar)...', hi: '225 टूल खोजें (चिंता, नींद, बर्नआउट, सीमाएँ)...', ru: 'Поиск среди 225 инструментов (тревога, сон, выгорание, границы)...' };
  var SHARE_BTN_COPY = { en: { btn: '🔗 Share Collection', copied: '✓ Link Copied' }, ko: { btn: '🔗 모음 링크 공유', copied: '✓ 복사 완료' }, zh: { btn: '🔗 分享合集链接', copied: '✓ 已复制' }, ja: { btn: '🔗 まとめを共有', copied: '✓ コピー済み' }, es: { btn: '🔗 Compartir colección', copied: '✓ Enlace copiado' }, pt: { btn: '🔗 Compartilhar coleção', copied: '✓ Copiado' }, de: { btn: '🔗 Sammlung teilen', copied: '✓ Link kopiert' }, fr: { btn: '🔗 Partager la sélection', copied: '✓ Lien copié' }, ru: { btn: '🔗 Поделиться подборкой', copied: '✓ Скопировано' }, hi: { btn: '🔗 कलेक्शन साझा करें', copied: '✓ कॉपी हुआ' }, id: { btn: '🔗 Bagikan Koleksi', copied: '✓ Disalin' }, tr: { btn: '🔗 Seçkiyi Paylaş', copied: '✓ Kopyalandı' } };
  var SAVED_KEY = 'db_wl_saved_v1';
  var SAVED_COPY = { en: '★ Saved', ko: '★ 저장됨', zh: '★ 已收藏', ja: '★ 保存済み', es: '★ Guardados', pt: '★ Salvos', de: '★ Gespeichert', fr: '★ Favoris', ru: '★ Сохранённые', hi: '★ सहेजे गए', id: '★ Tersimpan', tr: '★ Kayıtlı' };
  function getSaved() { try { var r = localStorage.getItem(SAVED_KEY); var a = r ? JSON.parse(r) : []; return Array.isArray(a) ? a : []; } catch (_) { return []; } }
  function updateSavedChip() { var ch = document.getElementById('labSavedChip'); if (ch) ch.textContent = (SAVED_COPY[currentLang] || SAVED_COPY.en) + ' (' + getSaved().length + ')'; }
  function toggleSaved(slug) {
    var arr = getSaved(); var idx = arr.indexOf(slug);
    var saved = idx === -1;
    if (saved) arr.unshift(slug); else arr.splice(idx, 1);
    try { localStorage.setItem(SAVED_KEY, JSON.stringify(arr.slice(0, 60))); } catch (_) {}
    updateSavedChip();
    track('wellness_lab_bookmark_toggle', { tool_slug: slug, saved: saved ? '1' : '0', lang: currentLang });
    return saved;
  }

  function detectLang() {
    var p = new URLSearchParams(window.location.search).get('lang');
    if (p && SUPPORTED.indexOf(p.toLowerCase()) !== -1) return p.toLowerCase();
    try {
      var saved = localStorage.getItem('dopabrain_lang');
      if (saved && SUPPORTED.indexOf(saved) !== -1) return saved;
    } catch (_) {}
    var nav = (navigator.language || 'en').slice(0, 2).toLowerCase();
    return SUPPORTED.indexOf(nav) !== -1 ? nav : 'en';
  }

  function t(key) {
    return (UI[currentLang] && UI[currentLang][key]) || UI.en[key] || '';
  }

  function toolCopy(item) {
    return (LOCALE_CACHE[currentLang] && LOCALE_CACHE[currentLang][item.slug]) || item.en;
  }

  function withLang(url) {
    if (currentLang === 'en') return url;
    return url + (url.indexOf('?') === -1 ? '?lang=' : '&lang=') + currentLang;
  }

  function track(eventName, params) {
    if (typeof window.gtag === 'function') {
      window.gtag('event', eventName, params);
    }
  }

  function renderGrid() {
    var grid = document.getElementById('labGrid');
    var countEl = document.getElementById('labCount');
    if (!grid) return;

    var savedSet = getSaved();
    var items = currentCat === 'saved'
      ? TOOLS.filter(function (x) { return savedSet.indexOf(x.slug) !== -1; })
      : (currentCat === 'all' ? TOOLS : TOOLS.filter(function (x) { return x.cat === currentCat; }));
    if (currentMood) {
      var preset = MOOD_PRESETS.find(function (m) { return m.id === currentMood; });
      if (preset) items = items.filter(function (x) { return preset.slugs.indexOf(x.slug) !== -1; });
    }
    if (currentQuery) {
      var q = currentQuery.toLowerCase();
      items = items.filter(function (x) {
        var locCopy = toolCopy(x);
        var hay = (x.slug + ' ' + x.tag + ' ' + x.en[0] + ' ' + x.en[1] + ' ' + locCopy[0] + ' ' + locCopy[1]).toLowerCase();
        return hay.indexOf(q) !== -1;
      });
    }
    if (countEl) countEl.textContent = t('showing').replace('{n}', String(items.length));

    grid.textContent = '';
    if (items.length === 0) {
      var empty = document.createElement('div');
      empty.className = 'lab-empty';
      var ep = document.createElement('p');
      ep.textContent = extraT('emptyMsg');
      var ebtn = document.createElement('button');
      ebtn.type = 'button';
      ebtn.className = 'lab-empty-btn';
      ebtn.textContent = extraT('resetFilter');
      ebtn.addEventListener('click', function () {
        currentCat = 'all';
        currentMood = '';
        currentQuery = '';
        var s = document.getElementById('labSearch');
        if (s) s.value = '';
        document.querySelectorAll('.filter-pill').forEach(function (b) {
          var isAll = b.getAttribute('data-cat') === 'all';
          b.classList.toggle('is-active', isAll);
          b.setAttribute('aria-selected', isAll ? 'true' : 'false');
        });
        renderMoodChips();
        renderGrid();
      });
      empty.appendChild(ep);
      empty.appendChild(ebtn);
      grid.appendChild(empty);
      return;
    }
    var openLabel = t('openTool');
    items.forEach(function (item) {
      var copy = toolCopy(item);
      var card = document.createElement('a');
      card.className = 'lab-card tool-card';
      card.href = withLang('/portal/tools/' + item.slug + '.html');
      card.dataset.toolSlug = item.slug;
      card.dataset.toolCat = item.cat;

      var top = document.createElement('div');
      top.className = 'lab-card-top';
      var em = document.createElement('span');
      em.className = 'lab-emoji';
      em.setAttribute('aria-hidden', 'true');
      em.textContent = item.emoji;
      var badge = document.createElement('span');
      badge.className = 'lab-badge';
      badge.textContent = item.tag;
      top.appendChild(em);
      top.appendChild(badge);

      var h3 = document.createElement('h3');
      h3.textContent = copy[0];
      var desc = document.createElement('p');
      desc.textContent = copy[1];

      var foot = document.createElement('div');
      foot.className = 'lab-card-foot';
      var cta = document.createElement('span');
      cta.textContent = openLabel;
      var sbtn = document.createElement('button');
      sbtn.type = 'button';
      sbtn.className = 'lab-save-btn';
      var isFav = savedSet.indexOf(item.slug) !== -1;
      sbtn.setAttribute('aria-pressed', isFav ? 'true' : 'false');
      sbtn.setAttribute('aria-label', copy[0]);
      sbtn.textContent = isFav ? '★' : '☆';
      sbtn.addEventListener('click', function (ev) {
        ev.preventDefault();
        ev.stopPropagation();
        var nowFav = toggleSaved(item.slug);
        sbtn.setAttribute('aria-pressed', nowFav ? 'true' : 'false');
        sbtn.textContent = nowFav ? '★' : '☆';
        if (currentCat === 'saved') renderGrid();
      });
      foot.appendChild(cta);
      foot.appendChild(sbtn);

      card.appendChild(top);
      card.appendChild(h3);
      card.appendChild(desc);
      card.appendChild(foot);

      card.addEventListener('click', function () {
        saveRecent(item.slug);
        track('wellness_lab_tool_click', { tool_slug: item.slug, category: item.cat, lang: currentLang });
      });
      grid.appendChild(card);
    });
  }

  function applyI18n() {
    document.documentElement.lang = currentLang;
    document.title = t('title');
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      var val = t(key);
      if (!val) return;
      if (el.tagName === 'META') el.setAttribute('content', val);
      else el.textContent = val;
    });

    var linkMap = [
      ['backLink', '/portal/tools/'],
      ['triageCta', '/portal/tools/daily-mind-checkin.html'],
      ['stickyCta', '/portal/tools/daily-mind-checkin.html'],
      ['hubTests', '/portal/tests/'],
      ['hubBlog', '/portal/blog/'],
      ['hubMbti', '/portal/mbti/'],
      ['footerHome', '/portal/'],
      ['footerTools', '/portal/tools/']
    ];
    linkMap.forEach(function (pair) {
      var el = document.getElementById(pair[0]);
      if (el) el.setAttribute('href', withLang(pair[1]));
    });

    var sInput = document.getElementById('labSearch');
    if (sInput) sInput.setAttribute('placeholder', SEARCH_PH[currentLang] || SEARCH_PH.en);
    var shareBtn = document.getElementById('labShareBtn');
    if (shareBtn) shareBtn.textContent = (SHARE_BTN_COPY[currentLang] || SHARE_BTN_COPY.en).btn;
    document.querySelectorAll('.filter-pill[data-cat]').forEach(function (btn) {
      var cat = btn.getAttribute('data-cat');
      if (!cat || cat === 'all' || cat === 'saved') return;
      var cnt = TOOLS.filter(function (x) { return x.cat === cat; }).length;
      if (btn.textContent.indexOf('(') === -1) btn.textContent = btn.textContent + ' (' + cnt + ')';
    });
    updateSavedChip();
    renderInstantTriage();
    renderRecent();
    renderMoodChips();
    renderGrid();
  }

  function init() {
    currentLang = detectLang();
    var initParams = new URLSearchParams(window.location.search);
    var urlMood = (initParams.get('mood') || '').trim().toLowerCase();
    if (urlMood && MOOD_PRESETS.some(function (m) { return m.id === urlMood; })) {
      currentMood = urlMood;
      currentCat = 'all';
    }
    var urlCat = (initParams.get('cat') || '').trim().toLowerCase();
    if (!currentMood && ['anxiety', 'burnout', 'relationships', 'focus', 'sleep'].indexOf(urlCat) !== -1) {
      currentCat = urlCat;
      document.querySelectorAll('.filter-pill').forEach(function (b) {
        var active = b.getAttribute('data-cat') === currentCat;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', active ? 'true' : 'false');
      });
    }
    var urlQuery = (initParams.get('q') || '').trim().slice(0, 60);
    if (urlQuery) currentQuery = urlQuery;
    var select = document.getElementById('langSelect');
    if (select) {
      select.value = currentLang;
      select.addEventListener('change', function () {
        currentLang = select.value;
        try { localStorage.setItem('dopabrain_lang', currentLang); } catch (_) {}
        var url = new URL(window.location.href);
        url.searchParams.set('lang', currentLang);
        window.history.replaceState({}, '', url.toString());
        loadLocaleCopy(currentLang).then(applyI18n);
      });
    }

    var searchEl = document.getElementById('labSearch');
    if (searchEl) {
      if (currentQuery) searchEl.value = currentQuery;
      searchEl.addEventListener('input', function () {
        currentQuery = (searchEl.value || '').trim();
        renderGrid();
      });
      document.addEventListener('keydown', function (e) {
        var tag = (document.activeElement && document.activeElement.tagName) || '';
        if (e.key === '/' && tag !== 'INPUT' && tag !== 'TEXTAREA' && tag !== 'SELECT') {
          e.preventDefault();
          searchEl.focus();
        } else if (e.key === 'Escape' && document.activeElement === searchEl) {
          searchEl.value = '';
          currentQuery = '';
          renderGrid();
          searchEl.blur();
        }
      });
    }
    document.querySelectorAll('.filter-pill').forEach(function (btn) {
      btn.addEventListener('click', function () {
        currentCat = btn.getAttribute('data-cat') || 'all';
        currentMood = '';
        renderMoodChips();
        document.querySelectorAll('.filter-pill').forEach(function (b) {
          var active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-selected', active ? 'true' : 'false');
        });
        renderGrid();
        track('wellness_lab_filter', { category: currentCat, lang: currentLang });
      });
    });

    var shareEl = document.getElementById('labShareBtn');
    if (shareEl) {
      shareEl.addEventListener('click', function () {
        var shareUrl = new URL('/portal/tools/wellness-lab.html', window.location.origin);
        if (currentLang && currentLang !== 'en') shareUrl.searchParams.set('lang', currentLang);
        if (currentMood) shareUrl.searchParams.set('mood', currentMood);
        else if (currentCat && currentCat !== 'all') shareUrl.searchParams.set('cat', currentCat);
        track('wellness_lab_share_click', { mood: currentMood || 'none', category: currentCat || 'all', lang: currentLang });
        var c = SHARE_BTN_COPY[currentLang] || SHARE_BTN_COPY.en;
        var flashCopied = function () {
          shareEl.textContent = c.copied;
          setTimeout(function () { shareEl.textContent = (SHARE_BTN_COPY[currentLang] || SHARE_BTN_COPY.en).btn; }, 2000);
        };
        var urlStr = shareUrl.toString();
        if (navigator.share) {
          navigator.share({ title: document.title, url: urlStr }).then(flashCopied).catch(function () {
            if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(urlStr).then(flashCopied).catch(function () {});
          });
        } else if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(urlStr).then(flashCopied).catch(function () {});
        }
      });
    }
    if (currentLang === 'en') applyI18n();
    else loadLocaleCopy(currentLang).then(applyI18n);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
