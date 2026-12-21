import { BuiltInExerciseId, DayRole, ExerciseDef, ExerciseId, JointStatus, Lang, TimerStage } from '../types';

export const EXERCISES: Record<BuiltInExerciseId, ExerciseDef> = {
  wall_sit: {
    id: 'wall_sit',
    category: 'knee_lower',
    unit: 'seconds',
    met: 3.8,
    kneeStress: false,
    kneePainStress: true,
    ankleStress: false,
    anklePainStress: true,
    defaultSets: [3, 3, 3],
    defaultAmount: [40, 50, 60],
    name: {
      ka: 'კედელთან ჯდომა (Wall Sit)',
      en: 'Wall Sit (Isometric Hold)',
    },
    shortTarget: {
      ka: 'მუხლის მყესების დაცვა და წვის დროს სუნთქვა',
      en: 'Knee tendon armor & breathing under burn',
    },
    breathingCue: {
      ka: 'მშვიდი, უწყვეტი სუნთქვა — არ შეიკავო სუნთქვა წვის დროს',
      en: 'Steady nasal-in, slow mouth-out — never hold breath while quads burn',
    },
    steps: {
      ka: [
        'მიეყრდენი კედელს ზურგით და ჩამოსრიალდი ისე, რომ ბარძაყები იყოს იატაკის პარალელური (ან ოდნავ მაღლა, თუ მუხლი დაჭიმულია).',
        'მუხლები გაასწორე ტერფების ზემოთ, წონა გადაანაწილე მთელ ტერფზე.',
        'გააჩერე პოზიცია და მშვიდად ისუნთქე — იზომეტრიული დატვირთვა ამაგრებს მუხლის მყესს დარტყმის გარეშე.',
      ],
      en: [
        'Press your back flat against a wall and slide down until thighs are parallel to the floor (or slightly higher if knee feels tight).',
        'Keep knees stacked over ankles and weight balanced across full feet.',
        'Hold steady while breathing smoothly — isometrics strengthen knee tendons with zero joint impact.',
      ],
    },
  },
  tempo_squats: {
    id: 'tempo_squats',
    category: 'knee_lower',
    unit: 'reps',
    met: 5.0,
    kneeStress: true,
    kneePainStress: true,
    ankleStress: false,
    anklePainStress: true,
    defaultSets: [3, 3, 4],
    defaultAmount: [12, 15, 15],
    name: {
      ka: 'ტემპო ჩაჯდომები (ნახტომის გარეშე)',
      en: 'Tempo Bodyweight Squats (No Jump)',
    },
    shortTarget: {
      ka: 'ფეხების გამძლეობა გახურების პირველი 10 წუთისთვის',
      en: 'Leg endurance for the first 10 minutes of class',
    },
    breathingCue: {
      ka: 'ჩასვლა 3 წამი (ჩასუნთქვა) → ადგომაზე მკვეთრი „ცშ“ ამოსუნთქვა',
      en: '3s slow lower → sharp "tsh" exhale as you drive up',
    },
    steps: {
      ka: [
        'დადგი ფეხები მხრებზე ოდნავ განივრად, ფეხის წვერები მსუბუქად გარეთ.',
        'ჩადი ნელა 3 წამის განმავლობაში კონტროლით — არ ჩაეცე ქვემოთ.',
        'ადგომაზე გააკეთე მკვეთრი, მოკლე ამოსუნთქვა („ცშ“). არანაირი ნახტომი.',
      ],
      en: [
        'Set feet slightly wider than shoulder-width, toes angled gently outward.',
        'Lower under control for 3 full seconds — do not bounce at the bottom.',
        'Stand smoothly with a sharp "tsh" exhale on the way up. Zero jumping.',
      ],
    },
  },
  reverse_lunges: {
    id: 'reverse_lunges',
    category: 'knee_lower',
    unit: 'reps_per_side',
    met: 4.8,
    kneeStress: true,
    kneePainStress: true,
    ankleStress: true,
    anklePainStress: true,
    defaultSets: [3, 3, 3],
    defaultAmount: [8, 10, 12],
    name: {
      ka: 'ნელი უკან გადადგმა (Reverse Lunges)',
      en: 'Slow Reverse Lunges',
    },
    shortTarget: {
      ka: 'დგომის ბალანსი და მუხლისადმი მეგობრული ფეხის ძალა',
      en: 'Stance stability & knee-friendly unilateral strength',
    },
    breathingCue: {
      ka: 'უკან ჩასვლა მშვიდად → წინა ფეხით აწევაზე „ცშ“ ამოსუნთქვა',
      en: 'Step back smoothly → exhale "tsh" as you push through the front heel',
    },
    steps: {
      ka: [
        'გადადგი ერთი ფეხი უკან (არა წინ — უკან გადადგმა გაცილებით უსაფრთხოა მუხლისთვის).',
        'დაუშვი უკანა მუხლი ნელა იატაკისკენ, ტორსი შეინარჩუნე სწორად.',
        'ამოიწიე წინა ქუსლით და შეცვალე ფეხი.',
      ],
      en: [
        'Step one foot backward instead of forward — far gentler on a previously irritated knee.',
        'Lower the back knee slowly toward the floor while keeping your torso upright.',
        'Drive up through the front heel and alternate legs.',
      ],
    },
  },
  calf_raises: {
    id: 'calf_raises',
    category: 'knee_lower',
    unit: 'reps_per_side',
    met: 3.2,
    kneeStress: false,
    kneePainStress: false,
    ankleStress: true,
    anklePainStress: true,
    defaultSets: [3, 3, 3],
    defaultAmount: [10, 12, 15],
    name: {
      ka: 'ნელი აწევა ერთ ფეხზე (წვივები)',
      en: 'Slow Single-Leg Calf Raises',
    },
    shortTarget: {
      ka: 'ტერფის თაღის და კოჭის დაცვა კრივის ტრიალებზე',
      en: 'Arch & ankle armor for boxing pivots under fatigue',
    },
    breathingCue: {
      ka: 'აწევა 1 წმ → დაშვება ნელა, 3 სრული წამი',
      en: '1s rise → slow 3-second lowering phase, steady breath',
    },
    steps: {
      ka: [
        'დადექი ერთ ფეხზე (იატაკზე ან საფეხურზე), ხელით მსუბუქად დაეყრდენი კედელს ბალანსისთვის.',
        'აიწიე მაქსიმალურად მაღლა წვერზე.',
        'ჩამოუშვი ქუსლი ძალიან ნელა — დაითვალე 3 სრული წამი ყოველ გამეორებაზე.',
      ],
      en: [
        'Stand on one foot (flat floor or step) with fingertips lightly touching a wall for balance.',
        'Rise all the way onto the ball of your foot.',
        'Take 3 full seconds to lower your heel on every rep.',
      ],
    },
  },
  dead_bugs: {
    id: 'dead_bugs',
    category: 'core_breath',
    unit: 'reps_per_side',
    met: 3.5,
    kneeStress: false,
    kneePainStress: false,
    ankleStress: false,
    anklePainStress: false,
    defaultSets: [3, 3, 3],
    defaultAmount: [8, 10, 12],
    name: {
      ka: 'Dead Bugs სრული ამოსუნთქვით',
      en: 'Dead Bugs with Full Exhales',
    },
    shortTarget: {
      ka: 'ღრმა კორის გამაგრება და სუნთქვა მოძრაობის დროს',
      en: 'Deep core bracing without holding your breath',
    },
    breathingCue: {
      ka: 'გაწელვაზე ნელა გამოუშვი მთელი ჰაერი (4-5 წმ) — მუცელი შეიწიე',
      en: 'Blow ALL air out slowly (4–5s) as opposite arm & leg extend',
    },
    steps: {
      ka: [
        'დაწექი ზურგზე, ხელები აწიე ჭერისკენ, მუხლები მოხარე 90°-ით.',
        'მჭიდროდ მიაკარი წელი იატაკს — არ დატოვო სიცარიელე წელის ქვეშ.',
        'ნელა გაშალე საპირისპირო ხელი და ფეხი, თან პირით ნელა ამოისუნთქე ბოლომდე. დააბრუნე საწყის პოზიციაში და შეცვალე მხარე.',
      ],
      en: [
        'Lie on your back with arms pointed straight up and knees bent at 90 degrees.',
        'Press your lower back completely flat into the floor — no gap underneath.',
        'Extend opposite arm and leg while blowing all the air out of your lungs slowly. Return and switch sides.',
      ],
    },
  },
  nasal_breathing: {
    id: 'nasal_breathing',
    category: 'core_breath',
    unit: 'seconds',
    met: 1.8,
    kneeStress: false,
    kneePainStress: false,
    ankleStress: false,
    anklePainStress: false,
    defaultSets: [2, 2, 3],
    defaultAmount: [60, 60, 60],
    name: {
      ka: 'გამართული ცხვირით აღდგენითი სუნთქვა',
      en: 'Upright Nasal Recovery Breathing',
    },
    shortTarget: {
      ka: 'პულსის სწრაფი დაწევა რაუნდებს შორის',
      en: 'Rapid heart-rate drop between rounds without slouching',
    },
    breathingCue: {
      ka: '4 წმ ნელი ჩასუნთქვა ცხვირით → 6–8 წმ გრძელი ამოსუნთქვა',
      en: '4s slow nasal inhale → 6–8s long relaxed exhale',
    },
    steps: {
      ka: [
        'არ მოიხარო მუხლებზე — ეს მუცელს და ფილტვებს აწვება. დადექი სწორად ან დაიდე ხელები თავზე.',
        'მშვიდად შეისუნთქე ცხვირით 4 წამის განმავლობაში.',
        'გამოუშვი ჰაერი ნელა 6–8 წამში, ჩამოუშვი მხრები და მოადუნე კისერი.',
      ],
      en: [
        'Never hunch over your stomach with hands on knees — stand tall or place hands behind your head.',
        'Inhale quietly through your nose for 4 seconds.',
        'Exhale slowly for 6–8 seconds while dropping your shoulders and unclenching your jaw.',
      ],
    },
  },
  plank_shoulder_taps: {
    id: 'plank_shoulder_taps',
    category: 'upper_posture',
    unit: 'reps',
    met: 4.0,
    kneeStress: false,
    kneePainStress: false,
    ankleStress: false,
    anklePainStress: false,
    defaultSets: [3, 3, 3],
    defaultAmount: [16, 20, 24],
    name: {
      ka: 'პლანკაში მხრებზე შეხება',
      en: 'Plank Shoulder Taps',
    },
    shortTarget: {
      ka: 'მხრების გამძლეობა, რომ 40-ე წუთზე ხელები არ ჩამოგივარდეს',
      en: 'Guard endurance so your hands stay up at minute 40',
    },
    breathingCue: {
      ka: 'ყოველ შეხებაზე მოკლე ამოსუნთქვა — მენჯი არ ირწეოდეს',
      en: 'Short exhale on each tap — keep hips rock-solid',
    },
    steps: {
      ka: [
        'დადექი მაღალ პლანკაში (აზიდვის პოზიცია), ფეხები დადგი ოდნავ განივრად სტაბილურობისთვის.',
        'ნელა შეახე მარჯვენა ხელი მარცხენა მხარს ისე, რომ თეძოები არ შეტრიალდეს.',
        'დააბრუნე ხელი და გაიმეორე მეორე მხარეს. დაძაბე მუცელი და არ ჩააგდო წელი.',
      ],
      en: [
        'Start in a high plank with feet slightly wider than hips for anti-rotation stability.',
        'Tap your opposite shoulder slowly without letting your hips sway side to side.',
        'Brace your core and keep your neck relaxed throughout.',
      ],
    },
  },
  floor_ytw: {
    id: 'floor_ytw',
    category: 'upper_posture',
    unit: 'reps',
    met: 3.0,
    kneeStress: false,
    kneePainStress: false,
    ankleStress: false,
    anklePainStress: false,
    defaultSets: [2, 2, 3],
    defaultAmount: [12, 12, 15],
    name: {
      ka: 'იატაკის Y-T-W (ან კედლის ანგელოზები)',
      en: 'Floor Y-T-Ws / Wall Angels',
    },
    shortTarget: {
      ka: 'ზედა ზურგის და მხრის სახსრის დაბალანსება',
      en: 'Upper-back & rotator cuff balance against bag work',
    },
    breathingCue: {
      ka: 'ბეჭების შეკუმშვაზე ამოსუნთქვა, ნელი კონტროლი',
      en: 'Exhale as you squeeze shoulder blades, slow control',
    },
    steps: {
      ka: [
        'დაწექი მუცელზე (ან მიეყრდენი კედელს ზურგით) და ასწიე ხელები Y, შემდეგ T და W ფორმით.',
        'ყოველ პოზიციაში შეკუმშე ბეჭები 1-2 წამით.',
        'აბალანსებს ტომარაზე დარტყმებს და აზიდვებს, ხსნის მხრების დაძაბულობას.',
      ],
      en: [
        'Lie face down (or stand back-to-wall) and lift arms smoothly into Y, then T, then W shapes.',
        'Pause 1–2 seconds squeezing shoulder blades down and back.',
        'Balances heavy bag impact and push-ups while keeping shoulders healthy.',
      ],
    },
  },
  thoracic_open_books: {
    id: 'thoracic_open_books',
    category: 'upper_posture',
    unit: 'reps_per_side',
    met: 2.3,
    kneeStress: false,
    kneePainStress: false,
    ankleStress: false,
    anklePainStress: false,
    defaultSets: [2, 2, 2],
    defaultAmount: [8, 8, 10],
    name: {
      ka: 'გულმკერდის გახსნა (Thoracic Open-Books)',
      en: 'Thoracic Open-Books',
    },
    shortTarget: {
      ka: 'ზედა ზურგის ბრუნვა სუფთა დარტყმებისთვის',
      en: 'Upper-back rotation for loose, crisp punches',
    },
    breathingCue: {
      ka: 'გახსნის პიკზე გააკეთე ღრმა ამოსუნთქვა და მოადუნე მხარი',
      en: 'Take one deep exhale at full open rotation to let the shoulder drop',
    },
    steps: {
      ka: [
        'დაწექი გვერდზე, მუხლები მოხრილი და ერთმანეთზე დადებული, ხელები წინ გაშლილი.',
        'ზედა ხელით გადაიშალე უკან წიგნივით, თვალი გააყოლე ხელს, მუხლები კი იატაკზე დატოვე.',
        'ბოლო წერტილში ღრმად ამოისუნთქე და ნელა დააბრუნე ხელი.',
      ],
      en: [
        'Lie on your side with knees stacked and bent at 90°, arms extended straight in front.',
        'Sweep your top arm open behind you like opening a book, following with your eyes while keeping knees pinned.',
        'Exhale deeply at the open end-range, then close slowly.',
      ],
    },
  },
  shadowboxing_50: {
    id: 'shadowboxing_50',
    category: 'conditioning',
    unit: 'rounds',
    met: 5.5,
    kneeStress: false,
    kneePainStress: true,
    ankleStress: true,
    anklePainStress: true,
    defaultSets: [1, 1, 1],
    defaultAmount: [3, 4, 5],
    roundWorkSec: 180,
    roundRestSec: 60,
    name: {
      ka: '50% ტემპით ჩრდილთან ბრძოლა (ცაცია)',
      en: '50% Tempo Southpaw Shadowboxing',
    },
    shortTarget: {
      ka: 'მოშვებული მხრები, მოძრაობა და სუნთქვის რიტმი',
      en: 'Loose shoulders, smooth footwork & exhale rhythm',
    },
    breathingCue: {
      ka: 'ყოველ დარტყმაზე მოკლე „ცშ“ — დასვენების 1 წთ მხოლოდ ცხვირით',
      en: 'Sharp "tsh" on every punch — 1-min rest using upright nasal breathing',
    },
    steps: {
      ka: [
        'დადექი შენს ცაციას დგომში (მარჯვენა ხელი/ფეხი წინ). იმოძრავე მსუბუქად, არ გაჩერდე ერთ ადგილას.',
        'ისროლე სუფთა კომბინაციები მხოლოდ 50% ძალით — არ დაჭიმო მხრები და კისერი.',
        'ყოველ დარტყმაზე და მოძრაობაზე გააკეთე მოკლე „ცშ“. რაუნდებს შორის 1 წუთი ისუნთქე სწორად, ცხვირით.',
      ],
      en: [
        'Stay in your southpaw stance and keep light circular footwork — never plant flat-footed.',
        'Throw crisp combinations at 50% power; focus 100% on loose shoulders and zero neck tension.',
        'Exhale a sharp "tsh" on every shot. Spend the 1-min rest standing tall with slow nasal breaths.',
      ],
    },
  },
  step_back_burpees: {
    id: 'step_back_burpees',
    category: 'conditioning',
    unit: 'reps',
    met: 5.8,
    kneeStress: true,
    kneePainStress: true,
    ankleStress: true,
    anklePainStress: true,
    defaultSets: [3, 3, 3],
    defaultAmount: [8, 10, 12],
    name: {
      ka: 'ბერპი გადადგმით (ნახტომის გარეშე)',
      en: 'Step-Back Burpees (No Jump)',
    },
    shortTarget: {
      ka: 'მთელი სხეულის კარდიო მუხლებზე დარტყმის გარეშე',
      en: 'Full-body conditioning with zero jumping impact',
    },
    breathingCue: {
      ka: 'ადგომაზე მკვეთრი ამოსუნთქვა — იპოვე თანაბარი ტემპი',
      en: 'Exhale as you stand tall — keep a smooth, repeatable pace',
    },
    steps: {
      ka: [
        'დადე ხელები იატაკზე და ფეხები სათითაოდ გადადგი უკან პლანკაში (არ ახტე).',
        'სათითაოდ მოიტანე ფეხები უკან ხელებთან და გაიმართე წელში (ხელები ზემოთ, ნახტომის გარეშე).',
        'გეჭიროს თანაბარი 65–70% ტემპი ისე, რომ არ ჩავარდე წითელ ზონაში.',
      ],
      en: [
        'Place hands on the floor and step feet back one at a time into a plank — no jumping back.',
        'Step feet back up one at a time and stand tall with arms overhead (no jump).',
        'Hold a controlled 65–70% pace so you train rhythm rather than redlining.',
      ],
    },
  },
  high_knee_marching: {
    id: 'high_knee_marching',
    category: 'conditioning',
    unit: 'seconds',
    met: 4.5,
    kneeStress: false,
    kneePainStress: true,
    ankleStress: true,
    anklePainStress: true,
    defaultSets: [3, 3, 3],
    defaultAmount: [45, 50, 60],
    name: {
      ka: 'მაღალი მუხლებით მარში (სირბილის გარეშე)',
      en: 'Brisk High-Knee Marching',
    },
    shortTarget: {
      ka: 'აერობული ტემპი მუხლის და წვივის უსაფრთხოებით',
      en: 'Aerobic cadence without knee or shin pounding',
    },
    breathingCue: {
      ka: 'რიტმული ცხვირით ან 2-ნაბიჯიანი თანაბარი სუნთქვა',
      en: 'Rhythmic steady breathing matched to your march cadence',
    },
    steps: {
      ka: [
        'იარე ადგილზე სწრაფად, მუხლები აწიე თეძოს სიმაღლემდე, საპირისპირო ხელების აქტიური მუშაობით.',
        'დადგი ტერფი რბილად, ნახტომის გარეშე — მუდმივად შეინარჩუნე მაღალი ტემპი.',
      ],
      en: [
        'March briskly in place, driving knees to hip height while pumping opposite arms.',
        'Land softly with zero bounce — maintain a steady, elevated heart rate.',
      ],
    },
  },
  rhythm_finisher: {
    id: 'rhythm_finisher',
    category: 'conditioning',
    unit: 'rounds',
    met: 6.0,
    kneeStress: true,
    kneePainStress: true,
    ankleStress: true,
    anklePainStress: true,
    defaultSets: [1, 1, 1],
    defaultAmount: [2, 3, 3],
    roundWorkSec: 120,
    roundRestSec: 60,
    alternatingCues: {
      ka: [
        '30 წმ: მსუბუქი ჩრდილთან ბრძოლა (გადახრა + „ცშ“)',
        '30 წმ: ბერპი გადადგმით (ნახტომის გარეშე, 65% ტემპი)',
      ],
      en: [
        '30s: Light Shadowboxing (slips + sharp "tsh")',
        '30s: Step-Back Burpees (no jump, smooth 65% pace)',
      ],
      switchEverySec: 30,
    },
    name: {
      ka: '2-წუთიანი რიტმული ფინიშერი',
      en: '2-Minute Rhythm Finisher',
    },
    shortTarget: {
      ka: 'უწყვეტი მოძრაობა და სუნთქვის კონტროლი დაღლილობაზე',
      en: 'Continuous movement & breathing control under fatigue',
    },
    breathingCue: {
      ka: 'არ გაჩერდე და არ შეიკავო სუნთქვა — 65% სტაბილური ტემპი',
      en: 'Never stop moving, never hold breath — smooth 65% pace',
    },
    steps: {
      ka: [
        'ყოველ 30 წამში ცვალე: 30 წმ ჩრდილთან ბრძოლა (თავის მოძრაობა + „ცშ“) → 30 წმ ბერპი გადადგმით.',
        'იმუშავე უწყვეტად 2 წუთი (65% ძალით), შემდეგ 1 წუთი აღდგენა ცხვირით.',
      ],
      en: [
        'Alternate every 30 seconds: 30s light shadowboxing (bob/weave + sharp exhales) → 30s step-back burpees.',
        'Keep moving continuously for 2 minutes at 65% effort, then 1 min upright nasal recovery.',
      ],
    },
  },
};

export interface BoxingClassDrill {
  name: { ka: string; en: string };
  role: { ka: string; en: string };
  cue: { ka: string; en: string };
}

export const BOXING_CLASS_DRILLS: BoxingClassDrill[] = [
  {
    name: { ka: 'მძიმე ტომარა', en: 'Heavy Bag Rounds' },
    role: { ka: 'ანაერობული გამძლეობა, ძალის გადაცემა', en: 'Anaerobic conditioning & kinetic transfer' },
    cue: {
      ka: 'იმოძრავე წრეზე ცაციას დგომში; თეძოს ბრუნვა + „ცშ“ ყოველ დარტყმაზე.',
      en: 'Circle the bag in southpaw stance; rotate hips + sharp "tsh" on every punch.',
    },
  },
  {
    name: { ka: 'თათებზე მუშაობა (Focus Mitts)', en: 'Focus Mitts / Pad Work' },
    role: { ka: 'სისწრაფე, რეაქცია, თავის მოძრაობა', en: 'Hand speed, reactions & head movement' },
    cue: {
      ka: 'გადახრა-ჩაყვინთვაზე არ შეიკავო სუნთქვა — ამოისუნთქე წამოდგომაზე.',
      en: 'Do not lock your throat on slips/rolls — puff air out as you pop up.',
    },
  },
  {
    name: { ka: 'Landmine პრესი / როტაცია (40 კგ)', en: 'Landmine Presses / Rotations (40 kg)' },
    role: { ka: 'როტაციული კორის ძალა', en: 'Rotational core power & straight punch drive' },
    cue: {
      ka: 'აჭიმე ფეხიდან და თეძოდან, ტორსი სტაბილურია.',
      en: 'Drive from hip & leg with anti-rotational trunk bracing.',
    },
  },
  {
    name: { ka: 'Zercher Deadlift', en: 'Zercher Deadlifts' },
    role: { ka: 'უკანა ჯაჭვი, პოზის გამართვა', en: 'Posterior chain & upright braced posture' },
    cue: {
      ka: 'არ გადააჭარბო ზღვარს (მარცხენა მუხლის გამო) — შეინარჩუნე სუფთა ტექნიკა.',
      en: 'Avoid max redlining (protect left knee) — prioritize crisp bracing.',
    },
  },
  {
    name: { ka: 'ჩაჯდომები / ფეხის გაწევები (10 კგ) / აზიდვები', en: 'Squats, Weighted Lunges (10 kg) & Push-Ups' },
    role: { ka: 'ფეხების დრაივი, სერატუსის გამძლეობა', en: 'Leg drive, stance balance & serratus endurance' },
    cue: {
      ka: 'გახურების პირველი 10 წთ იმუშავე 70% ტემპში, რომ ჰაერის უკმარისობას ასცდე.',
      en: 'Pace the first 10 minutes at 70% so your aerobic engine warms up cleanly.',
    },
  },
];

export function getPreClassWarmupStages(lang: Lang): TimerStage[] {
  if (lang === 'ka') {
    return [
      {
        label: '1/5 — სწრაფი მარში ადგილზე',
        cue: 'გახსენი სისხლის მიმოქცევა მშვიდი ცხვირით სუნთქვით. ტემპი 50%.',
        durationSec: 60,
        phase: 'stage',
      },
      {
        label: '2/5 — მხრების და მკლავების წრეები',
        cue: 'წინ და უკან წრეები, კისრის მოდუნება, ტორსის მსუბუქი ბრუნვები.',
        durationSec: 60,
        phase: 'stage',
      },
      {
        label: '3/5 — ნახევარი სიჩქარის ჩაჯდომები',
        cue: '10–12 მშვიდი ჩაჯდომა. ადგომაზე მოკლე „ცშ“ ამოსუნთქვა. მუხლი გაათბე.',
        durationSec: 60,
        phase: 'stage',
      },
      {
        label: '4/5 — 50% ცაციას ჩრდილთან ბრძოლა',
        cue: 'მსუბუქი ჯები-კროსი, წრეზე მოძრაობა, მხრები მოშვებულია.',
        durationSec: 60,
        phase: 'stage',
      },
      {
        label: '5/5 — სუნთქვის გასწორება და გეგმა',
        cue: '4 წმ ჩასუნთქვა ცხვირით → 6 წმ ამოსუნთქვა. გახსოვდეს: გახურების პირველი 10 წთ 70%-ით!',
        durationSec: 60,
        phase: 'rest',
      },
    ];
  }
  return [
    {
      label: '1/5 — Brisk March in Place',
      cue: 'Open up blood flow with calm nasal breathing. Easy 50% effort.',
      durationSec: 60,
      phase: 'stage',
    },
    {
      label: '2/5 — Arm Circles & Torso Twists',
      cue: 'Forward/backward shoulder circles, loose neck, gentle hip & upper-back turns.',
      durationSec: 60,
      phase: 'stage',
    },
    {
      label: '3/5 — Half-Speed Squats + "Tsh"',
      cue: '10–12 smooth squats, sharp "tsh" exhale standing up. Warm up knees gently.',
      durationSec: 60,
      phase: 'stage',
    },
    {
      label: '4/5 — 50% Southpaw Shadowboxing',
      cue: 'Crisp light jabs & crosses, loose shoulders, light circular footwork.',
      durationSec: 60,
      phase: 'stage',
    },
    {
      label: '5/5 — Nasal Reset & Pacing Cue',
      cue: '4s nasal inhale → 6s slow exhale. Rule for class: hold 70% effort for the first 10 minutes!',
      durationSec: 60,
      phase: 'rest',
    },
  ];
}

export const ROLE_EXERCISES: Record<DayRole, ExerciseId[]> = {
  boxing: [],
  home_a: ['wall_sit', 'tempo_squats', 'reverse_lunges', 'dead_bugs', 'nasal_breathing'],
  home_b: ['shadowboxing_50', 'plank_shoulder_taps', 'floor_ytw', 'thoracic_open_books', 'nasal_breathing'],
  home_c: ['wall_sit', 'tempo_squats', 'calf_raises', 'dead_bugs', 'rhythm_finisher'],
  home_lite_a: ['wall_sit', 'dead_bugs', 'plank_shoulder_taps', 'floor_ytw', 'nasal_breathing'],
  home_lite_b: ['shadowboxing_50', 'thoracic_open_books', 'calf_raises', 'high_knee_marching', 'nasal_breathing'],
  walk_recovery: ['calf_raises', 'thoracic_open_books', 'nasal_breathing'],
  rest: [],
};

export const BUILTIN_EXERCISE_LIST: ExerciseDef[] = Object.values(EXERCISES);

export function getExerciseDef(
  id: ExerciseId,
  customExercises: ExerciseDef[] = []
): ExerciseDef | undefined {
  const builtIn = (EXERCISES as Record<string, ExerciseDef>)[id];
  if (builtIn) return builtIn;
  return customExercises.find((c) => c.id === id);
}

export function getAllExercises(customExercises: ExerciseDef[] = []): ExerciseDef[] {
  return [...customExercises, ...BUILTIN_EXERCISE_LIST];
}

export type AdaptationReason =
  | 'knee_tight'
  | 'knee_painful'
  | 'ankle_tight'
  | 'ankle_painful';

export interface AdaptedWorkoutResult {
  exerciseIds: ExerciseId[];
  adapted: boolean;
  isPainMode: boolean;
  reasons: AdaptationReason[];
}

function isBlockedByJoints(
  def: ExerciseDef,
  knee: JointStatus,
  ankle: JointStatus
): boolean {
  if (knee === 'painful' && (def.kneeStress || def.kneePainStress)) return true;
  if (ankle === 'painful' && (def.ankleStress || def.anklePainStress)) return true;
  if (knee === 'tight' && def.kneeStress) return true;
  if (ankle === 'tight' && def.ankleStress) return true;
  return false;
}

export function getAdaptedExercisesForRole(
  role: DayRole,
  knee: JointStatus,
  ankle: JointStatus,
  customExercises: ExerciseDef[] = []
): AdaptedWorkoutResult {
  const baseBuiltIn: ExerciseId[] = ROLE_EXERCISES[role] || [];
  const roleCustoms: ExerciseId[] = customExercises
    .filter((c) => Array.isArray(c.assignedRoles) && c.assignedRoles.includes(role))
    .map((c) => c.id);

  const combinedBase: ExerciseId[] = [...baseBuiltIn];
  for (const cid of roleCustoms) {
    if (!combinedBase.includes(cid)) combinedBase.push(cid);
  }

  const reasons: AdaptationReason[] = [];
  if (knee === 'painful') reasons.push('knee_painful');
  else if (knee === 'tight') reasons.push('knee_tight');

  if (ankle === 'painful') reasons.push('ankle_painful');
  else if (ankle === 'tight') reasons.push('ankle_tight');

  const isPainMode = knee === 'painful' || ankle === 'painful';

  if (reasons.length === 0 || combinedBase.length === 0) {
    return {
      exerciseIds: combinedBase,
      adapted: false,
      isPainMode,
      reasons,
    };
  }

  let swapped = false;
  const result: ExerciseId[] = [];
  const addUnique = (id: ExerciseId) => {
    if (!result.includes(id)) result.push(id);
  };
  const tryAddIfSafe = (id: ExerciseId) => {
    const def = getExerciseDef(id, customExercises);
    if (def && !isBlockedByJoints(def, knee, ankle)) {
      addUnique(id);
      return true;
    }
    return false;
  };

  for (const id of combinedBase) {
    const def = getExerciseDef(id, customExercises);
    if (!def) continue;

    if (isBlockedByJoints(def, knee, ankle)) {
      swapped = true;
      if (isPainMode) {
        tryAddIfSafe('dead_bugs');
        tryAddIfSafe('plank_shoulder_taps');
        tryAddIfSafe('floor_ytw');
        tryAddIfSafe('thoracic_open_books');
      } else {
        if (id === 'tempo_squats') {
          if (!tryAddIfSafe('wall_sit')) tryAddIfSafe('dead_bugs');
        } else if (id === 'reverse_lunges') {
          tryAddIfSafe('dead_bugs');
        } else if (id === 'calf_raises') {
          tryAddIfSafe('thoracic_open_books');
        } else if (id === 'rhythm_finisher' || id === 'step_back_burpees') {
          if (!tryAddIfSafe('shadowboxing_50')) tryAddIfSafe('plank_shoulder_taps');
        } else if (id === 'shadowboxing_50' || id === 'high_knee_marching') {
          tryAddIfSafe('plank_shoulder_taps');
          tryAddIfSafe('floor_ytw');
        } else {
          tryAddIfSafe('dead_bugs');
        }
      }
    } else {
      addUnique(id);
    }
  }

  if (isPainMode && swapped) {
    for (const safeId of [
      'dead_bugs',
      'plank_shoulder_taps',
      'floor_ytw',
      'thoracic_open_books',
      'nasal_breathing',
    ]) {
      tryAddIfSafe(safeId);
    }
  } else if (swapped) {
    tryAddIfSafe('nasal_breathing');
  }

  return {
    exerciseIds: result,
    adapted: swapped,
    isPainMode,
    reasons,
  };
}
