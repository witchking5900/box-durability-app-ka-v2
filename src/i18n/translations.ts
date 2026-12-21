import { DayRole, Lang } from '../types';

export interface Translations {
  appTitle: string;
  offline: string;
  tabs: {
    week: string;
    food: string;
    body: string;
    settings: string;
  };
  weekdaysShort: [string, string, string, string, string, string, string];
  weekdaysFull: [string, string, string, string, string, string, string];
  monthsShort: string[];
  roles: Record<DayRole, { title: string; badge: string; desc: string }>;
  week: {
    thisWeek: string;
    pastWeek: string;
    sessions: string;
    activeBurn: string;
    basedOnKg: string;
    carriedForward: string;
    swapDays: string;
    swapTitle: string;
    swapHint: string;
    swapConfirm: string;
    cancel: string;
    today: string;
    preWarmupTitle: string;
    preWarmupSub: string;
    startWarmup: string;
    warmupDone: string;
    boxingSession: string;
    durationMin: string;
    markBoxingDone: string;
    boxingCompleted: string;
    classDrillsToggle: string;
    kneeAdaptedBanner: string;
    kneeAdaptedSub: string;
    jointTightBanner: string;
    jointTightSub: string;
    jointPainBanner: string;
    jointPainSub: string;
    boxingPainBanner: string;
    boxingPainSub: string;
    jointKneeWord: string;
    jointAnkleWord: string;
    sideLeft: string;
    sideRight: string;
    sideBoth: string;
    anklesLabel: string;
    jointPainful: string;
    addExerciseBtn: string;
    exLibTitle: string;
    newExBtn: string;
    createExTitle: string;
    editExTitle: string;
    exCustomSection: string;
    exBuiltInSection: string;
    exAddedTag: string;
    exNamePlaceholder: string;
    exTargetPlaceholder: string;
    exBreathPlaceholder: string;
    exUnitLabel: string;
    exSetsLabel: string;
    exAmountLabel: string;
    exWorkSecLabel: string;
    exRestSecLabel: string;
    exIntensityLabel: string;
    exIntensityLight: string;
    exIntensityMod: string;
    exIntensityHard: string;
    exLoadsKnees: string;
    exLoadsAnkles: string;
    exAssignRolesLabel: string;
    exStepsLabel: string;
    exStepsPlaceholder: string;
    saveExBtn: string;
    customBadge: string;
    progressionReady: string;
    progressionSub: string;
    levelUpBtn: string;
    laterBtn: string;
    levelBadge: string;
    exercisesTitle: string;
    setsLabel: string;
    breathingLabel: string;
    startTimer: string;
    instructions: string;
    hideInstructions: string;
    markDone: string;
    done: string;
    restDayTitle: string;
    restDayDesc: string;
    walkTitle: string;
    steps: string;
    km: string;
    minutes: string;
    clear: string;
    readinessTitle: string;
    leftKnee: string;
    kneeGood: string;
    kneeTight: string;
    first10Min: string;
    cardioSmooth: string;
    cardioRough: string;
    nightHabitsTitle: string;
    bedBy2330: string;
    noLateSnacks: string;
    streakDays: string;
    cravingSosBanner: string;
    cravingSosSub: string;
    openSos: string;
    cravingsBeaten: string;
    unitSec: string;
    unitReps: string;
    unitPerSide: string;
    unitRounds: string;
    hydrationTitle: string;
    waterTargetHit: string;
    waterLeft: string;
    waterBase: string;
    waterBoxing: string;
    waterHome: string;
    waterWalk: string;
    waterGlass: string;
    waterBottle: string;
    waterShaker: string;
    waterUndo: string;
    fuelBarLabel: string;
    fuelBarEven: string;
    fuelBarOpen: string;
  };
  food: {
    title: string;
    intakeLabel: string;
    proteinLabel: string;
    carbsShort: string;
    fatShort: string;
    ceilingLabel: string;
    floorLabel: string;
    floorHit: string;
    leftG: string;
    overBy: string;
    ledgerTitle: string;
    baseline: string;
    active: string;
    estTdee: string;
    netDeficit: string;
    netSurplus: string;
    evenModeBadge: string;
    markEvenDay: string;
    evenDayActive: string;
    evenDayHint: string;
    underFuelTitle: string;
    underFuelDesc: string;
    quickCombosTitle: string;
    morningAnchor: string;
    morningAnchorSub: string;
    proteinPatchTitle: string;
    addFromLibrary: string;
    quickEstimate: string;
    loggedMealsTitle: string;
    noMealsYet: string;
    weeklyLedgerTitle: string;
    loggedDays: string;
    avgIntake: string;
    avgProtein: string;
    proteinHits: string;
    rollingDeficit: string;
    estFatTrend: string;
    libraryTitle: string;
    searchPlaceholder: string;
    catAll: string;
    catStaples: string;
    catGeorgian: string;
    catTreats: string;
    catCustom: string;
    newFoodBtn: string;
    amountLabel: string;
    addBtn: string;
    editBtn: string;
    deleteBtn: string;
    createFoodTitle: string;
    editFoodTitle: string;
    foodNamePlaceholder: string;
    categoryLabel: string;
    servingAmountLabel: string;
    unitLabel: string;
    per100gToggle: string;
    per100gHint: string;
    caloriesLabel: string;
    proteinGLabel: string;
    carbsGLabel: string;
    fatGLabel: string;
    saveFoodBtn: string;
    resetBuiltInBtn: string;
    quickEstTitle: string;
    quickEstNamePlaceholder: string;
    saveToLibraryCheck: string;
    logEntryBtn: string;
    addCategoryBtn: string;
    newCategoryPlaceholder: string;
    saveCategoryBtn: string;
    renameCategoryBtn: string;
    deleteCategoryBtn: string;
    categoryEmptyHint: string;
    frequentTitle: string;
    per100Badge: string;
    portionPromptTitle: string;
    portionPromptSub: string;
    actualPortionLabel: string;
    addedToastSuffix: string;
    updatedToastSuffix: string;
    undoBtn: string;
    editMealTitle: string;
    saveChangesBtn: string;
    tapToEditHint: string;
    copyYesterdayBtn: string;
    copyYesterdayEmpty: string;
    newComboBtn: string;
    saveComboTitle: string;
    comboNamePlaceholder: string;
    comboFromTodayLabel: string;
    comboAddFoodLabel: string;
    comboItemsSelected: string;
    saveComboBtn: string;
    savedCombosTitle: string;
  };
  sos: {
    title: string;
    subtitle: string;
    step1Title: string;
    step1Desc: string;
    step2Title: string;
    step2Desc: string;
    step3Title: string;
    step3Desc: string;
    start15Min: string;
    logWaterBtn: string;
    loggedWaterDone: string;
    defeatedBtn: string;
    close: string;
  };
  timer: {
    wakeLockOn: string;
    soundOn: string;
    soundOff: string;
    phaseWork: string;
    phaseRest: string;
    phaseStage: string;
    roundOf: string;
    finished: string;
    finishedMsg: string;
    start: string;
    pause: string;
    resume: string;
    reset: string;
    next: string;
    close: string;
  };
  body: {
    weighInTitle: string;
    currentWeight: string;
    loggedOn: string;
    usingLastWeight: string;
    saveWeight: string;
    savedMsg: string;
    bmiTitle: string;
    bmiCategories: {
      underweight: string;
      normal: string;
      overweight: string;
      obese1: string;
      obese2: string;
    };
    nextMilestone: string;
    kgToGo: string;
    atTarget: string;
    adaptiveBurnTitle: string;
    adaptiveBurnNote: string;
    boxingBurn: string;
    homeBurn: string;
    walkBurn: string;
    totalWeekBurn: string;
    burnAtWeight: string;
    snackEquivTitle: string;
    cookiePacks: string;
    chocolateBars: string;
    snackNote: string;
    weightChartTitle: string;
    burnChartTitle: string;
    needMoreWeighIns: string;
    streaksTitle: string;
    sleepStreak: string;
    noSnackStreak: string;
    cravingsWon: string;
    hydrationStreak: string;
    weekAvgWater: string;
    proteinStreak: string;
    goalWeightLabel: string;
    currentLevel: string;
    weightHistory: string;
    deleteEntry: string;
  };
  settings: {
    scheduleTitle: string;
    presetUni: string;
    presetUniDesc: string;
    presetFeb: string;
    presetFebDesc: string;
    customDaysLabel: string;
    profileTitle: string;
    heightCm: string;
    defaultBoxingMin: string;
    progressionLevel: string;
    snackEquivToggle: string;
    snackEquivSub: string;
    timerSoundToggle: string;
    timerSoundSub: string;
    nutritionTitle: string;
    calorieCeiling: string;
    proteinFloorG: string;
    baselineKcal: string;
    goalWeightKg: string;
    adaptBaselineToggle: string;
    adaptBaselineSub: string;
    appearanceTitle: string;
    language: string;
    theme: string;
    themeDark: string;
    themeLight: string;
    themeAuto: string;
    notificationsTitle: string;
    nightReminder: string;
    weighInReminder: string;
    hydrationReminder: string;
    permGranted: string;
    permDenied: string;
    permPrompt: string;
    permWeb: string;
    enableNotif: string;
    testNotif: string;
    scheduledLabel: string;
    backupTitle: string;
    exportJson: string;
    copyJson: string;
    importFile: string;
    pasteJsonBtn: string;
    pasteModalTitle: string;
    pastePlaceholder: string;
    restoreBtn: string;
    msgExported: string;
    msgCopied: string;
    msgCopyFail: string;
    msgRestored: string;
    msgInvalidJson: string;
    msgNotifOn: string;
    msgNotifDenied: string;
    appVersionLabel: string;
    obtainiumSyncNote: string;
  };
}

export const T: Record<Lang, Translations> = {
  ka: {
    appTitle: 'კრივის რეჟიმი',
    offline: 'ოფლაინ',
    tabs: {
      week: 'კვირა',
      food: 'კვება',
      body: 'სხეული',
      settings: 'პარამეტრი',
    },
    weekdaysShort: ['ორშ', 'სამ', 'ოთხ', 'ხუთ', 'პარ', 'შაბ', 'კვი'],
    weekdaysFull: [
      'ორშაბათი',
      'სამშაბათი',
      'ოთხშაბათი',
      'ხუთშაბათი',
      'პარასკევი',
      'შაბათი',
      'კვირა',
    ],
    monthsShort: ['იან', 'თებ', 'მარ', 'აპრ', 'მაი', 'ივნ', 'ივლ', 'აგვ', 'სექ', 'ოქტ', 'ნოე', 'დეკ'],
    roles: {
      boxing: {
        title: 'კრივი და დარბაზი',
        badge: 'კრივი',
        desc: 'ტომარა, თათები და ძალისმიერი დატვირთვა — წინასწარი 5-წთ გახურებით.',
      },
      home_a: {
        title: 'სახლი A — მუხლის დაცვა და კორი',
        badge: 'სახლი A',
        desc: 'მარცხენა მუხლის გამაგრება, სუნთქვის რიტმი და კორის სტაბილურობა.',
      },
      home_b: {
        title: 'სახლი B — ჩრდილთან ბრძოლა და მხრები',
        badge: 'სახლი B',
        desc: '50%-იანი ტემპით ცაციას ჩრდილთან ბრძოლა, მხრების გამძლეობა და მობილურობა.',
      },
      home_c: {
        title: 'სახლი C — სრული გამძლეობის წრე',
        badge: 'სახლი C',
        desc: 'დაბალდარტყმითი გამძლეობა, ფეხების ტემპი და 2-წუთიანი რიტმული ფინიშერი.',
      },
      home_lite_a: {
        title: 'სახლი ლაით A — იზომეტრია და კორი',
        badge: 'ლაით A',
        desc: '3-დღიანი კრივის რეჟიმი: შემცირებული დატვირთვა ფეხებზე, ფოკუსი მუხლზე და კორზე.',
      },
      home_lite_b: {
        title: 'სახლი ლაით B — რიტმი და მობილურობა',
        badge: 'ლაით B',
        desc: 'მსუბუქი ჩრდილთან ბრძოლა, გულმკერდის როტაცია და ცხვირით აღდგენითი სუნთქვა.',
      },
      walk_recovery: {
        title: 'აქტიური აღდგენა — სიარული',
        badge: 'სიარული',
        desc: 'სწრაფი სიარული, წვივების დაცვა და ცხვირით მშვიდი სუნთქვა სახსრების დატვირთვის გარეშე.',
      },
      rest: {
        title: 'სრული დასვენება',
        badge: 'დასვენება',
        desc: 'ნერვული სისტემის და სახსრების აღდგენა. მსუბუქი სიარული ნებაყოფლობითია.',
      },
    },
    week: {
      thisWeek: 'მიმდინარე კვირა',
      pastWeek: 'არქივი',
      sessions: 'ვარჯიში',
      activeBurn: 'აქტიური წვა',
      basedOnKg: 'წონა',
      carriedForward: 'წინა აწონვიდან',
      swapDays: 'დღეების გაცვლა',
      swapTitle: 'გაცვალე ორი დღის გეგმა',
      swapHint: 'აირჩიე ორი დღე მიმდინარე კვირაში — მათი ვარჯიშები ადგილებს გაცვლიან.',
      swapConfirm: 'გაცვლა',
      cancel: 'გაუქმება',
      today: 'დღეს',
      preWarmupTitle: '5-წთ გახურება დარბაზამდე',
      preWarmupSub: 'პირველი 10 წთ 70% ძალით • ამოსუნთქვა „ცშ“ დაძაბვაზე',
      startWarmup: 'გაშვება',
      warmupDone: 'შესრულდა',
      boxingSession: 'კრივის სესია',
      durationMin: 'ხანგრძლივობა (წთ)',
      markBoxingDone: 'მონიშნე შესრულებულად',
      boxingCompleted: 'კრივი შესრულებულია',
      classDrillsToggle: 'დარბაზის ვარჯიშების სია (მითითება)',
      kneeAdaptedBanner: 'მუხლის დამცავი რეჟიმი ჩართულია',
      kneeAdaptedSub: 'ბოლო დაჭიმულობის გამო ჩაჯდომები/ფეხის გაწევები შეიცვალა კედელთან ჯდომით და უსაფრთხო ვარჯიშებით.',
      jointTightBanner: 'სახსრის დამცავი რეჟიმი (დაჭიმულობა)',
      jointTightSub: 'დაჭიმული სახსრის დატვირთვის შესამცირებლად მძიმე მოძრაობები შეიცვალა უსაფრთხო ვარჯიშებით.',
      jointPainBanner: 'ტკივილისგან დაცვის რეჟიმი ჩართულია',
      jointPainSub: 'დღევანდელი და მომდევნო ვარჯიშები გადაეწყო უსაფრთხო იატაკის/ზედა ტანის და სუნთქვის რეჟიმზე, სანამ სტატუსს „კარგია“-ზე არ დააბრუნებ. მწვავე ტკივილისას დაისვენე.',
      boxingPainBanner: 'ყურადღება: სახსრის ტკივილი მონიშნულია',
      boxingPainSub: 'მოერიდე ბრუნვებს, ხტომებს, ღრმა ჩაჯდომებს და მძიმე Zercher-ს — გააკეთე მხოლოდ მსუბუქი ზედა ტანის მუშაობა ან დაისვენე.',
      jointKneeWord: 'მუხლი',
      jointAnkleWord: 'კოჭები',
      sideLeft: 'მარცხ.',
      sideRight: 'მარჯვ.',
      sideBoth: 'ორივე',
      anklesLabel: 'კოჭები',
      jointPainful: 'მტკივა',
      addExerciseBtn: '+ ვარჯიში',
      exLibTitle: 'ვარჯიშების ბაზა',
      newExBtn: '+ ახალი',
      createExTitle: 'ახალი ვარჯიშის შექმნა',
      editExTitle: 'ვარჯიშის რედაქტირება',
      exCustomSection: 'ჩემი ვარჯიშები',
      exBuiltInSection: 'სტანდარტული ვარჯიშები',
      exAddedTag: 'დღეს დამატებულია',
      exNamePlaceholder: 'მაგ. აზიდვები, გლუტ-ბრიჯი, კოჭის წრეები...',
      exTargetPlaceholder: 'მიზანი (მაგ. მკერდი და ტრიცეფსი)',
      exBreathPlaceholder: 'სუნთქვის მინიშნება (მაგ. ამოსუნთქვა „ცშ“ აწევაზე)',
      exUnitLabel: 'ერთეული',
      exSetsLabel: 'მისვლა',
      exAmountLabel: 'რაოდენობა',
      exWorkSecLabel: 'რაუნდი (წმ)',
      exRestSecLabel: 'შესვენება (წმ)',
      exIntensityLabel: 'ინტენსივობა (კალორიები)',
      exIntensityLight: 'მსუბუქი',
      exIntensityMod: 'საშუალო',
      exIntensityHard: 'ინტენსიური',
      exLoadsKnees: 'ტვირთავს მუხლებს (გამოტოვება ტკივილისას)',
      exLoadsAnkles: 'ტვირთავს კოჭებს (გამოტოვება ტკივილისას)',
      exAssignRolesLabel: 'ავტომატურად ჩასვი დღეებში (სურვილისამებრ)',
      exStepsLabel: 'ინსტრუქცია (თითო ნაბიჯი ახალ ხაზზე)',
      exStepsPlaceholder: '1. საწყისი პოზიცია...\n2. შესრულების ტექნიკა...',
      saveExBtn: 'შენახვა',
      customBadge: 'ჩემი',
      progressionReady: 'მზად ხარ შემდეგი დონისთვის!',
      progressionSub: 'ბოლო 2 კვირა სტაბილურად გაიარე მუხლის პრობლემის გარეშე. გავზარდოთ დატვირთვა?',
      levelUpBtn: 'დონის აწევა',
      laterBtn: 'მოგვიანებით',
      levelBadge: 'დონე',
      exercisesTitle: 'დღის ვარჯიშები',
      setsLabel: 'მისვლა',
      breathingLabel: 'სუნთქვა',
      startTimer: 'ტაიმერი',
      instructions: 'ინსტრუქცია',
      hideInstructions: 'დამალვა',
      markDone: 'შესრულება',
      done: 'მზადაა',
      restDayTitle: 'აღდგენის დღე',
      restDayDesc: 'დღეს მიეცი მუხლებს, ტერფებს და ფილტვებს სრული დასვენება. თუ ძმასთან ერთად გაისეირნებ, შეგიძლია ნაბიჯები ქვემოთ ჩაწერო.',
      walkTitle: 'სიარულის ლოგერი (2 წამში)',
      steps: 'ნაბიჯი',
      km: 'კმ',
      minutes: 'წუთი',
      clear: 'გასუფთავება',
      readinessTitle: 'ვარჯიშის შემდგომი სტატუსი',
      leftKnee: 'მუხლი',
      kneeGood: 'კარგია',
      kneeTight: 'დაჭიმულია',
      first10Min: 'პირველი 10 წთ სუნთქვა',
      cardioSmooth: 'მშვიდი',
      cardioRough: 'გაჭირდა',
      nightHabitsTitle: 'საღამოს ჩვევები (2 წამში)',
      bedBy2330: '23:30-მდე დაძინება',
      noLateSnacks: 'ღამის სნექების გარეშე',
      streakDays: 'დღე ზედიზედ',
      cravingSosBanner: 'ღამის მოწყენილობის SOS',
      cravingSosSub: 'შოკოლადი ან პეჩენია გინდა? გაიარე 3-ნაბიჯიანი ტესტი.',
      openSos: 'გახსნა',
      cravingsBeaten: 'დამარცხებული ცდუნება',
      unitSec: 'წმ',
      unitReps: 'გამეორება',
      unitPerSide: 'თითო მხარეს',
      unitRounds: 'რაუნდი',
      hydrationTitle: 'წყლის ტრეკერი (ადაპტირებადი)',
      waterTargetHit: 'დღის მიზანი შესრულებულია!',
      waterLeft: 'დარჩა',
      waterBase: 'ბაზა',
      waterBoxing: 'კრივი',
      waterHome: 'სახლი',
      waterWalk: 'სიარული',
      waterGlass: '+250 მლ',
      waterBottle: '+500 მლ',
      waterShaker: '+750 მლ',
      waterUndo: '−250',
      fuelBarLabel: 'დღის კვება',
      fuelBarEven: 'თანაბარი დღე',
      fuelBarOpen: 'კვება →',
    },
    food: {
      title: 'კალორიები და ცილა',
      intakeLabel: 'მიღებული კალორია',
      proteinLabel: 'ცილა (მინიმუმი)',
      carbsShort: 'ნახშ.',
      fatShort: 'ცხიმი',
      ceilingLabel: 'ზღვარი',
      floorLabel: 'მინიმუმი',
      floorHit: 'მიზანი შესრულდა!',
      leftG: 'გ დარჩა',
      overBy: 'გადაჭარბება',
      ledgerTitle: 'ენერგიის ბალანსი და დეფიციტი',
      baseline: 'ბაზა',
      active: 'აქტიური',
      estTdee: 'ჯამური წვა',
      netDeficit: 'დეფიციტი',
      netSurplus: 'პლიუსი',
      evenModeBadge: 'თანაბარი / შენარჩუნება',
      markEvenDay: 'მონიშნე თანაბარ დღედ',
      evenDayActive: 'თანაბარი დღე (0 დეფიციტი)',
      evenDayHint: 'ჩაუწერელი ან თანაბარი დღეები ითვლება შენარჩუნებად და არ ამახინჯებს კვირის დეფიციტს.',
      underFuelTitle: 'ძლიერი დატვირთვა — აღდგენის რისკი',
      underFuelDesc: 'დიდ ნაბიჯებზე ან კრივის დღეს 1,150+ კკალ დეფიციტმა შეიძლება გამოიწვიოს გადაღლა და ღამის შიმშილი. დაამატე ცილა.',
      quickCombosTitle: 'სწრაფი დამატება',
      morningAnchor: 'დილის საბაზისო (+368 კკალ)',
      morningAnchorSub: 'შვრია 50გ + მაწონი 275გ + შავი ყავა',
      proteinPatchTitle: 'ცილის სწრაფი შევსება',
      addFromLibrary: 'საკვების ბაზა',
      quickEstimate: 'სწრაფი შეფასება',
      loggedMealsTitle: 'დღეს ჩაწერილი საკვები',
      noMealsYet: 'დღეს საკვები ჯერ არ ჩაგიწერია (დღე ითვლება თანაბრად).',
      weeklyLedgerTitle: 'კვირის კვების ტრენდი',
      loggedDays: 'ჩაწერილი დღე',
      avgIntake: 'საშ. მიღება',
      avgProtein: 'საშ. ცილა',
      proteinHits: '160გ+ ცილა',
      rollingDeficit: 'კვირის დეფიციტი',
      estFatTrend: 'სავარაუდო ცხიმის კლება',
      libraryTitle: 'საკვების ოფლაინ ბაზა',
      searchPlaceholder: 'მოძებნე საკვები...',
      catAll: 'ყველა',
      catStaples: 'ცილა/საბაზისო',
      catGeorgian: 'ქართული',
      catTreats: 'ტკბილი',
      catCustom: 'ჩემი',
      newFoodBtn: '+ ახალი',
      amountLabel: 'რაოდენობა',
      addBtn: 'დამატება',
      editBtn: 'რედაქტირება',
      deleteBtn: 'წაშლა',
      createFoodTitle: 'ახალი საკვების დამატება',
      editFoodTitle: 'საკვების რედაქტირება',
      foodNamePlaceholder: 'მაგ. სუბვეი სენდვიჩი, თინუსი, ბრინჯი...',
      categoryLabel: 'კატეგორია',
      servingAmountLabel: 'პორციის ზომა',
      unitLabel: 'ერთეული',
      per100gToggle: 'შემყავს 100 გ/მლ-ზე (დამატებისას მკითხე პორცია)',
      per100gHint: 'შეინახება 100 გ/მლ ბაზით (მაგ. ბანანი ქერქით). ყოველ დამატებაზე აპი გკითხავს რეალურ წონას.',
      caloriesLabel: 'კალორია (kcal)',
      proteinGLabel: 'ცილა (გ)',
      carbsGLabel: 'ნახშირწყ. (გ)',
      fatGLabel: 'ცხიმი (გ)',
      saveFoodBtn: 'ბაზაში შენახვა',
      resetBuiltInBtn: 'საწყისი მნიშვნელობა',
      quickEstTitle: 'სწრაფი ჩანაწერი (რესტორანი / დიაპაზონი)',
      quickEstNamePlaceholder: 'მაგ. Subway სენდვიჩი, ლანჩი...',
      saveToLibraryCheck: 'შეინახე საკვების ბაზაშიც',
      logEntryBtn: 'დღეში ჩაწერა',
      addCategoryBtn: '+ კატეგორია',
      newCategoryPlaceholder: 'მაგ. სასმელები, საუზმე, ფასტფუდი...',
      saveCategoryBtn: 'დამატება',
      renameCategoryBtn: 'გადარქმევა',
      deleteCategoryBtn: 'წაშლა',
      categoryEmptyHint: 'ამ კატეგორიაში საკვები ჯერ არ არის.',
      frequentTitle: 'ხშირი საკვები',
      per100Badge: '100გ • პორცია?',
      portionPromptTitle: 'რა წონის პორციაა?',
      portionPromptSub: 'მაკროები დათვლილია 100-ზე — ჩაწერე რეალური წონა:',
      actualPortionLabel: 'რეალური პორცია',
      addedToastSuffix: 'დაემატა',
      updatedToastSuffix: 'განახლდა',
      undoBtn: 'გაუქმება',
      editMealTitle: 'ჩანაწერის რედაქტირება',
      saveChangesBtn: 'შენახვა',
      tapToEditHint: 'დააჭირე ჩანაწერს გრამების შესაცვლელად',
      copyYesterdayBtn: 'გუშინდელის კოპირება',
      copyYesterdayEmpty: 'გუშინ ჩანაწერი არ იყო',
      newComboBtn: '+ კომბო',
      saveComboTitle: 'კომბოს შენახვა',
      comboNamePlaceholder: 'მაგ. ვარჯიშის შემდეგი, სტანდარტული ლანჩი...',
      comboFromTodayLabel: 'აირჩიე დღევანდელი კერძებიდან',
      comboAddFoodLabel: 'ან დაამატე ბაზიდან',
      comboItemsSelected: 'არჩეულია',
      saveComboBtn: 'კომბოს შენახვა',
      savedCombosTitle: 'ჩემი კომბოები',
    },
    sos: {
      title: 'ღამის სნექის SOS (21:00+)',
      subtitle: 'თემო, ეს შიმშილი არ არის — დაღლილი ტვინი მარტივ დოფამინს ითხოვს.',
      step1Title: '1. უბრალო საკვების ტესტი',
      step1Desc: 'შეჭამდი ახლა მოხარშულ კვერცხს, ქათამს ან უშაქრო მაწონს? თუ არა — 100% მოწყენილობაა.',
      step2Title: '2. კბილების გახეხვა ან ცხელი ჩაი',
      step2Desc: 'გაიხეხე კბილები („სამზარეულო დაკეტილია“) ან დალიე ცხელი უკოფეინო ჩაი / გაზიანი წყალი.',
      step3Title: '3. 15-წუთიანი პაუზა',
      step3Desc: 'დაელოდე 15 წუთი ტაიმერით. იმპულსების 90% ამ დროში ქრება.',
      start15Min: '15-წთ ტაიმერის გაშვება',
      logWaterBtn: '+250 მლ წყალი / ჩაი',
      loggedWaterDone: 'ჩაიწერა +250 მლ!',
      defeatedBtn: 'ცდუნება დავამარცხე! (+1)',
      close: 'დახურვა',
    },
    timer: {
      wakeLockOn: 'ეკრანი არ ჩაქრება',
      soundOn: 'ხმა ჩართულია',
      soundOff: 'ხმა გამორთულია',
      phaseWork: 'მუშაობა',
      phaseRest: 'აღდგენა (ცხვირით)',
      phaseStage: 'ეტაპი',
      roundOf: 'ეტაპი',
      finished: 'დასრულდა!',
      finishedMsg: 'შესანიშნავი მუშაობა! გაასწორე წელი და მშვიდად ისუნთქე ცხვირით.',
      start: 'დაწყება',
      pause: 'პაუზა',
      resume: 'გაგრძელება',
      reset: 'თავიდან',
      next: 'შემდეგი',
      close: 'დახურვა',
    },
    body: {
      weighInTitle: 'კვირის აწონვა',
      currentWeight: 'მიმდინარე წონა',
      loggedOn: 'ჩაწერილია',
      usingLastWeight: 'გამოიყენება ბოლო წონა',
      saveWeight: 'შენახვა',
      savedMsg: 'წონა განახლდა — კალორიები ადაპტირდა!',
      bmiTitle: 'BMI კალკულატორი',
      bmiCategories: {
        underweight: 'წონის დეფიციტი',
        normal: 'ნორმა',
        overweight: 'ჭარბი წონა',
        obese1: 'სიმსუქნე I ხარისხი',
        obese2: 'სიმსუქნე II+ ხარისხი',
      },
      nextMilestone: 'შემდეგი მიზანი',
      kgToGo: 'კგ დარჩა',
      atTarget: 'ნორმის ზონაში ხარ!',
      adaptiveBurnTitle: 'წონაზე ადაპტირებადი წვა (ეს კვირა)',
      adaptiveBurnNote: 'წონის კლებასთან ერთად დამწვარი კალორიები ავტომატურად გადაითვლება.',
      boxingBurn: 'კრივი',
      homeBurn: 'სახლის ვარჯიში',
      walkBurn: 'სიარული',
      totalWeekBurn: 'კვირის ჯამი',
      burnAtWeight: '45 წთ კრივი ამ წონაზე',
      snackEquivTitle: 'გულწრფელი სნექ-ექვივალენტი',
      cookiePacks: 'შეკვრა პეჩენია (~700 კკალ)',
      chocolateBars: 'ფილა შავი შოკოლადი (~570 კკალ)',
      snackNote: 'რამდენ სნექს უდრის ამ კვირაში დამწვარი აქტიური კალორიები.',
      weightChartTitle: 'წონის დინამიკა (კგ)',
      burnChartTitle: 'კვირის აქტიური წვა (კკალ)',
      needMoreWeighIns: 'ჩაწერე კიდევ ერთი აწონვა ტრენდის ხაზის სანახავად.',
      streaksTitle: 'სტაბილურობა და სტრიკები',
      sleepStreak: 'ძილი 23:30-მდე',
      noSnackStreak: 'უსნექო ღამე',
      cravingsWon: 'დამარცხებული SOS',
      hydrationStreak: 'წყლის მიზანი (დღე)',
      weekAvgWater: 'საშუალო წყალი / დღე',
      proteinStreak: 'ცილის მიზანი (დღე)',
      goalWeightLabel: 'საბოლოო მიზანი',
      currentLevel: 'პროგრესის დონე',
      weightHistory: 'აწონვების ისტორია',
      deleteEntry: 'წაშლა',
    },
    settings: {
      scheduleTitle: 'კვირის გრაფიკი და რეჟიმი',
      presetUni: 'უნივერსიტეტის რეჟიმი (სამ/ხუთ კრივი)',
      presetUniDesc: '2x კრივი + 3x სახლის გამძლეობა + აღდგენა.',
      presetFeb: 'თებერვლის არდადეგები (ორშ/ოთხ/პარ კრივი)',
      presetFebDesc: '3x კრივი + ავტომატურად შემსუბუქებული ფეხების დატვირთვა სახლში.',
      customDaysLabel: 'კრივის დღეები (ხელით მორგება)',
      profileTitle: 'პროფილი და კალორიები',
      heightCm: 'სიმაღლე (სმ)',
      defaultBoxingMin: 'კრივის სტანდარტული დრო (წთ)',
      progressionLevel: 'სახლის ვარჯიშების დონე',
      snackEquivToggle: 'სნექ-ექვივალენტის ჩვენება',
      snackEquivSub: 'აჩვენებს კვირის წვას პეჩენიის და შავი შოკოლადის ექვივალენტში.',
      timerSoundToggle: 'ტაიმერის დასრულების ხმა',
      timerSoundSub: 'მოკლე სიგნალი ეტაპის დასრულებისას და ზარი ტაიმერის ბოლოს.',
      nutritionTitle: 'კვების და დეფიციტის მიზნები',
      calorieCeiling: 'დღის კალორიების ზღვარი (kcal)',
      proteinFloorG: 'ცილის მინიმუმი (გ)',
      baselineKcal: 'საბაზისო წვა 97 კგ-ზე (kcal)',
      goalWeightKg: 'მიზნობრივი წონა (კგ)',
      adaptBaselineToggle: 'საბაზისო წვის ადაპტაცია წონაზე',
      adaptBaselineSub: 'წონის კლებასთან ერთად ავტომატურად აკორექტირებს საბაზისო TDEE-ს (~12 კკალ/კგ).',
      appearanceTitle: 'ენა და თემა',
      language: 'ენა',
      theme: 'თემა',
      themeDark: 'OLED მუქი',
      themeLight: 'ნათელი',
      themeAuto: 'სისტემური',
      notificationsTitle: 'შეტყობინებები (Android)',
      nightReminder: 'საღამოს ჩვევის შეხსენება',
      weighInReminder: 'ორშაბათის აწონვის შეხსენება',
      hydrationReminder: 'წყლის შეხსენება (ვარჯიშამდე)',
      permGranted: 'ჩართულია',
      permDenied: 'უარყოფილია',
      permPrompt: 'დაუდასტურებელია',
      permWeb: 'ბრაუზერის რეჟიმი',
      enableNotif: 'ნებართვის ჩართვა',
      testNotif: 'ტესტ შეტყობინება',
      scheduledLabel: 'ჩანიშნული შეტყობინება',
      backupTitle: 'სარეზერვო ასლი (JSON)',
      exportJson: 'JSON ჩამოტვირთვა',
      copyJson: 'ბუფერში კოპირება',
      importFile: 'ფაილიდან აღდგენა',
      pasteJsonBtn: 'ტექსტიდან აღდგენა',
      pasteModalTitle: 'ჩასვი JSON სარეზერვო ტექსტი',
      pastePlaceholder: '{"version": 1, ...}',
      restoreBtn: 'აღდგენა',
      msgExported: 'სარეზერვო ფაილი (JSON) ჩამოიტვირთა.',
      msgCopied: 'სარეზერვო ტექსტი დაკოპირდა ბუფერში!',
      msgCopyFail: 'კოპირება ვერ მოხერხდა — გამოიყენე JSON ჩამოტვირთვა.',
      msgRestored: 'მონაცემები წარმატებით აღდგა!',
      msgInvalidJson: 'JSON ფორმატი არასწორია.',
      msgNotifOn: 'შეტყობინებები ჩაირთო და დასინქრონდა.',
      msgNotifDenied: 'ნებართვა უარყოფილია — ჩართე Android-ის პარამეტრებში.',
      appVersionLabel: 'აპის ვერსია',
      obtainiumSyncNote: 'GitHub Release / Obtainium სინქრონიზებულია',
    },
  },
  en: {
    appTitle: 'Box Durability',
    offline: 'Offline',
    tabs: {
      week: 'Week',
      food: 'Food',
      body: 'Body',
      settings: 'Settings',
    },
    weekdaysShort: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    weekdaysFull: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
    monthsShort: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    roles: {
      boxing: {
        title: 'Boxing & Gym Class',
        badge: 'Boxing',
        desc: 'Heavy bag, pads & strength work — start with the 5-min pre-class warmup.',
      },
      home_a: {
        title: 'Home A — Knee Armor & Core',
        badge: 'Home A',
        desc: 'Left-knee tendon armor, breathing rhythm, and deep core bracing.',
      },
      home_b: {
        title: 'Home B — Shadowboxing & Shoulders',
        badge: 'Home B',
        desc: '50% tempo southpaw shadowboxing, guard endurance, and thoracic mobility.',
      },
      home_c: {
        title: 'Home C — Full Durability Circuit',
        badge: 'Home C',
        desc: 'Low-impact leg endurance, no-jump conditioning, and 2-min rhythm finisher.',
      },
      home_lite_a: {
        title: 'Home Lite A — Isometrics & Core',
        badge: 'Lite A',
        desc: '3-day boxing mode: reduced leg load, focused on knee isometrics, core & posture.',
      },
      home_lite_b: {
        title: 'Home Lite B — Rhythm & Mobility',
        badge: 'Lite B',
        desc: 'Easy 50% shadowboxing, thoracic open-books, and upright nasal recovery.',
      },
      walk_recovery: {
        title: 'Active Recovery — Walk',
        badge: 'Walk',
        desc: 'Brisk walking, calf/arch armor, and calm nasal breathing with zero joint impact.',
      },
      rest: {
        title: 'Full Rest Day',
        badge: 'Rest',
        desc: 'Let knees, arches, and CNS recover. Optional easy walk if you feel fresh.',
      },
    },
    week: {
      thisWeek: 'Current Week',
      pastWeek: 'Archived',
      sessions: 'Sessions',
      activeBurn: 'Active Burn',
      basedOnKg: 'Weight',
      carriedForward: 'carried forward',
      swapDays: 'Swap Days',
      swapTitle: 'Swap Two Days This Week',
      swapHint: 'Pick any two days to swap their assigned workouts without breaking the cycle.',
      swapConfirm: 'Swap',
      cancel: 'Cancel',
      today: 'Today',
      preWarmupTitle: '5-Min Pre-Class Warmup',
      preWarmupSub: 'First 10 min at 70% effort • sharp "tsh" exhale on exertion',
      startWarmup: 'Launch',
      warmupDone: 'Done',
      boxingSession: 'Boxing Session',
      durationMin: 'Duration (min)',
      markBoxingDone: 'Mark Boxing Complete',
      boxingCompleted: 'Boxing Completed',
      classDrillsToggle: 'Gym & Boxing Drills Reference',
      kneeAdaptedBanner: 'Knee-Safe Adaptation Active',
      kneeAdaptedSub: 'Recent tightness flagged: squats & lunges auto-swapped for wall sits, dead bugs & shadowboxing.',
      jointTightBanner: 'Joint-Safe Adaptation (Stiff)',
      jointTightSub: 'High-stress drills swapped for lower-impact alternatives to protect stiff joints.',
      jointPainBanner: 'Pain-Offload Protection Active',
      jointPainSub: 'Workouts auto-adapted to safe floor, upper-body, core & breathing drills until you log "Good" again. Rest if sharp pain persists.',
      boxingPainBanner: 'Joint Pain Flagged',
      boxingPainSub: 'Skip pivots, jumping, deep squats & heavy Zerchers today — keep it strictly light upper-body or take a rest day.',
      jointKneeWord: 'Knee',
      jointAnkleWord: 'Ankles',
      sideLeft: 'L',
      sideRight: 'R',
      sideBoth: 'Both',
      anklesLabel: 'Ankles',
      jointPainful: 'Painful',
      addExerciseBtn: '+ Exercise',
      exLibTitle: 'Exercise Library',
      newExBtn: '+ New',
      createExTitle: 'Create Custom Exercise',
      editExTitle: 'Edit Custom Exercise',
      exCustomSection: 'My Custom Exercises',
      exBuiltInSection: 'Built-In Exercises',
      exAddedTag: 'In today’s plan',
      exNamePlaceholder: 'e.g. Push-Ups, Glute Bridges, Ankle Circles...',
      exTargetPlaceholder: 'Target / role (e.g. Chest & endurance)',
      exBreathPlaceholder: 'Breathing cue (e.g. sharp "tsh" on push)',
      exUnitLabel: 'Unit',
      exSetsLabel: 'Sets',
      exAmountLabel: 'Amount',
      exWorkSecLabel: 'Work (sec)',
      exRestSecLabel: 'Rest (sec)',
      exIntensityLabel: 'Intensity (calories)',
      exIntensityLight: 'Light',
      exIntensityMod: 'Moderate',
      exIntensityHard: 'Hard',
      exLoadsKnees: 'Loads knees (auto-skip on knee pain)',
      exLoadsAnkles: 'Loads ankles (auto-skip on ankle pain)',
      exAssignRolesLabel: 'Auto-include on workout days (optional)',
      exStepsLabel: 'Instructions (one step per line)',
      exStepsPlaceholder: '1. Setup position...\n2. Execution cue...',
      saveExBtn: 'Save Exercise',
      customBadge: 'Custom',
      progressionReady: 'Ready to Level Up!',
      progressionSub: 'Two solid weeks in a row with zero knee flags. Bump up home volume?',
      levelUpBtn: 'Level Up',
      laterBtn: 'Later',
      levelBadge: 'Lv',
      exercisesTitle: 'Workout Plan',
      setsLabel: 'sets',
      breathingLabel: 'Breathing',
      startTimer: 'Timer',
      instructions: 'Instructions',
      hideInstructions: 'Hide',
      markDone: 'Done',
      done: 'Done',
      restDayTitle: 'Recovery Day',
      restDayDesc: 'Give your knees, arches, and lungs full recovery today. If you walk with your brother, log steps below.',
      walkTitle: '2-Second Walk Logger',
      steps: 'Steps',
      km: 'km',
      minutes: 'Min',
      clear: 'Clear',
      readinessTitle: 'Post-Session Readiness',
      leftKnee: 'Knee',
      kneeGood: 'Good',
      kneeTight: 'Tight',
      first10Min: 'First 10-Min Cardio',
      cardioSmooth: 'Smooth',
      cardioRough: 'Rough',
      nightHabitsTitle: 'Late-Night Habits (2-Sec Check)',
      bedBy2330: 'In bed by 11:30 PM',
      noLateSnacks: 'No late-night snacks',
      streakDays: 'day streak',
      cravingSosBanner: 'Late-Night Craving SOS',
      cravingSosSub: 'Reaching for cookies or chocolate? Run the 3-step boredom check.',
      openSos: 'Open SOS',
      cravingsBeaten: 'Cravings defeated',
      unitSec: 's',
      unitReps: 'reps',
      unitPerSide: '/side',
      unitRounds: 'rds',
      hydrationTitle: 'Adaptive Hydration Tracker',
      waterTargetHit: 'Daily hydration target hit!',
      waterLeft: 'left',
      waterBase: 'Base',
      waterBoxing: 'Boxing',
      waterHome: 'Home',
      waterWalk: 'Walk',
      waterGlass: '+250 ml',
      waterBottle: '+500 ml',
      waterShaker: '+750 ml',
      waterUndo: '−250',
      fuelBarLabel: 'Today Fuel',
      fuelBarEven: 'Even day',
      fuelBarOpen: 'Log →',
    },
    food: {
      title: 'Calories & Protein',
      intakeLabel: 'Calorie Intake',
      proteinLabel: 'Protein Floor',
      carbsShort: 'C',
      fatShort: 'F',
      ceilingLabel: 'Ceiling',
      floorLabel: 'Floor',
      floorHit: 'Floor hit!',
      leftG: 'g left',
      overBy: 'Over by',
      ledgerTitle: 'Energy Balance & Deficit',
      baseline: 'Baseline',
      active: 'Active',
      estTdee: 'Est. TDEE',
      netDeficit: 'Deficit',
      netSurplus: 'Surplus',
      evenModeBadge: 'Even / Maintenance',
      markEvenDay: 'Mark Even / Maintenance',
      evenDayActive: 'Even Day (0 Deficit)',
      evenDayHint: 'Unlogged or even days count as maintenance rather than distorting your weekly trend.',
      underFuelTitle: 'High-Output Recovery Warning',
      underFuelDesc: 'A 1,150+ kcal deficit on a boxing or 18k+ step day risks recovery crashes and late-night cravings. Patch with protein.',
      quickCombosTitle: 'Quick Add',
      morningAnchor: 'Morning Anchor (+368 kcal)',
      morningAnchorSub: '50g Dry Oats + 275g Matsoni + Black Coffee',
      proteinPatchTitle: 'Fast Protein Patches',
      addFromLibrary: 'Food Library',
      quickEstimate: 'Quick Estimate',
      loggedMealsTitle: 'Logged Today',
      noMealsYet: 'No foods logged yet (day defaults to even/maintenance).',
      weeklyLedgerTitle: 'Rolling Weekly Ledger',
      loggedDays: 'Logged Days',
      avgIntake: 'Avg Intake',
      avgProtein: 'Avg Protein',
      proteinHits: 'Floor Hits',
      rollingDeficit: 'Rolling Deficit',
      estFatTrend: 'Est. Fat Trend',
      libraryTitle: 'Offline Food Library',
      searchPlaceholder: 'Search foods...',
      catAll: 'All',
      catStaples: 'Staples',
      catGeorgian: 'Georgian',
      catTreats: 'Treats',
      catCustom: 'Custom',
      newFoodBtn: '+ New Food',
      amountLabel: 'Amount',
      addBtn: 'Add',
      editBtn: 'Edit',
      deleteBtn: 'Delete',
      createFoodTitle: 'Add Custom Food',
      editFoodTitle: 'Edit Food Item',
      foodNamePlaceholder: 'e.g. Subway Sandwich, Tuna, Rice...',
      categoryLabel: 'Category',
      servingAmountLabel: 'Typical Portion',
      unitLabel: 'Unit',
      per100gToggle: 'Entering per 100g/ml (ask portion when adding)',
      per100gHint: 'Saves as a 100g/ml base (e.g. unpeeled banana). Prompts for actual weight every time you add it.',
      caloriesLabel: 'Calories (kcal)',
      proteinGLabel: 'Protein (g)',
      carbsGLabel: 'Carbs (g)',
      fatGLabel: 'Fat (g)',
      saveFoodBtn: 'Save to Library',
      resetBuiltInBtn: 'Reset Default',
      quickEstTitle: 'Quick Estimate (Restaurant / Range)',
      quickEstNamePlaceholder: 'e.g. Subway 6-inch, Cafe lunch...',
      saveToLibraryCheck: 'Also save to offline Food Library',
      logEntryBtn: 'Log Meal',
      addCategoryBtn: '+ Category',
      newCategoryPlaceholder: 'e.g. Drinks, Breakfast, Fast Food...',
      saveCategoryBtn: 'Add',
      renameCategoryBtn: 'Rename',
      deleteCategoryBtn: 'Delete',
      categoryEmptyHint: 'No foods in this category yet.',
      frequentTitle: 'Top / Frequent',
      per100Badge: 'per 100g • asks',
      portionPromptTitle: 'Actual Portion Size',
      portionPromptSub: 'Registered per 100 — enter your actual portion weight:',
      actualPortionLabel: 'Actual portion',
      addedToastSuffix: 'added',
      updatedToastSuffix: 'updated',
      undoBtn: 'Undo',
      editMealTitle: 'Edit Logged Meal',
      saveChangesBtn: 'Save',
      tapToEditHint: 'Tap any logged meal to adjust grams',
      copyYesterdayBtn: 'Copy Yesterday',
      copyYesterdayEmpty: 'No meals logged yesterday',
      newComboBtn: '+ Combo',
      saveComboTitle: 'Save Reusable Combo',
      comboNamePlaceholder: 'e.g. Post-Boxing Meal, Standard Lunch...',
      comboFromTodayLabel: 'Pick from today’s logged meals',
      comboAddFoodLabel: 'Or add from Food Library',
      comboItemsSelected: 'selected',
      saveComboBtn: 'Save Combo',
      savedCombosTitle: 'Saved Combos',
    },
    sos: {
      title: 'Late-Night Craving SOS (9 PM+)',
      subtitle: 'Temo, not true hunger — just a tired brain asking for cheap dopamine.',
      step1Title: '1. Plain-Food Test',
      step1Desc: 'Would you happily eat plain eggs, chicken, or plain yogurt right now? If no, it is 100% boredom.',
      step2Title: '2. Brush Teeth or Hot Tea',
      step2Desc: 'Brush your teeth ("kitchen closed") or pour hot caffeine-free tea / sparkling water.',
      step3Title: '3. 15-Minute Wait Timer',
      step3Desc: 'Wait 15 minutes before deciding. 90% of boredom urges fade out completely.',
      start15Min: 'Start 15-Min Wait Timer',
      logWaterBtn: 'Log +250 ml Water / Tea',
      loggedWaterDone: 'Logged +250 ml!',
      defeatedBtn: 'Craving Defeated! (+1)',
      close: 'Close',
    },
    timer: {
      wakeLockOn: 'Screen Kept Awake',
      soundOn: 'Sound On',
      soundOff: 'Sound Muted',
      phaseWork: 'WORK',
      phaseRest: 'NASAL REST',
      phaseStage: 'STAGE',
      roundOf: 'Step',
      finished: 'Session Complete!',
      finishedMsg: 'Great work. Stand tall and recover with slow nasal inhales.',
      start: 'Start',
      pause: 'Pause',
      resume: 'Resume',
      reset: 'Reset',
      next: 'Skip',
      close: 'Close',
    },
    body: {
      weighInTitle: 'Weekly Weigh-In',
      currentWeight: 'Effective Weight',
      loggedOn: 'Logged on',
      usingLastWeight: 'Carried forward from',
      saveWeight: 'Save',
      savedMsg: 'Weight saved — calorie burn adapted!',
      bmiTitle: 'BMI Calculator',
      bmiCategories: {
        underweight: 'Underweight',
        normal: 'Normal',
        overweight: 'Overweight',
        obese1: 'Obese (Class I)',
        obese2: 'Obese (Class II+)',
      },
      nextMilestone: 'Next Milestone',
      kgToGo: 'kg to go',
      atTarget: 'Inside normal BMI range!',
      adaptiveBurnTitle: 'Weight-Adaptive Burn (This Week)',
      adaptiveBurnNote: 'Active calories automatically scale down as your body weight drops.',
      boxingBurn: 'Boxing',
      homeBurn: 'Home Drills',
      walkBurn: 'Walking',
      totalWeekBurn: 'Weekly Total',
      burnAtWeight: '45-min boxing at current weight',
      snackEquivTitle: 'Honest Snack Equivalents',
      cookiePacks: 'packs of cookies (~700 kcal)',
      chocolateBars: '100g dark chocolate bars (~570 kcal)',
      snackNote: 'How many snacks your weekly active burn equals.',
      weightChartTitle: 'Weight Trend (kg)',
      burnChartTitle: 'Weekly Active Burn (kcal)',
      needMoreWeighIns: 'Log another weigh-in next week to plot your trendline.',
      streaksTitle: 'Consistency & Streaks',
      sleepStreak: 'Bed by 11:30 PM',
      noSnackStreak: 'Snack-Free Nights',
      cravingsWon: 'Cravings Defeated',
      hydrationStreak: 'Hydration Streak',
      weekAvgWater: 'Avg Water / Day',
      proteinStreak: 'Protein Floor Streak',
      goalWeightLabel: 'Target Goal',
      currentLevel: 'Progression Level',
      weightHistory: 'Weight History',
      deleteEntry: 'Delete',
    },
    settings: {
      scheduleTitle: 'Weekly Schedule & Mode',
      presetUni: 'Uni Term (Tue / Thu Boxing)',
      presetUniDesc: '2x boxing + 3x home durability + active walk & rest.',
      presetFeb: 'Feb Break (Mon / Wed / Fri Boxing)',
      presetFebDesc: '3x boxing + auto-reduced home leg volume to protect knees.',
      customDaysLabel: 'Boxing Days (Custom)',
      profileTitle: 'Profile & Calibration',
      heightCm: 'Height (cm)',
      defaultBoxingMin: 'Default Boxing Duration (min)',
      progressionLevel: 'Home Progression Level',
      snackEquivToggle: 'Show Honest Snack Equivalents',
      snackEquivSub: 'Displays weekly calories burned in cookie packs & dark chocolate bars.',
      timerSoundToggle: 'Timer Finish Sound',
      timerSoundSub: 'Plays a soft tick on stage change and a chime when the timer finishes.',
      nutritionTitle: 'Nutrition & Deficit Targets',
      calorieCeiling: 'Daily Calorie Ceiling (kcal)',
      proteinFloorG: 'Daily Protein Floor (g)',
      baselineKcal: 'Baseline Reference at 97 kg (kcal)',
      goalWeightKg: 'Goal Weight (kg)',
      adaptBaselineToggle: 'Adapt Baseline to Weight',
      adaptBaselineSub: 'Scales resting baseline automatically as weight drops (~12 kcal/kg).',
      appearanceTitle: 'Language & Theme',
      language: 'Language',
      theme: 'Theme',
      themeDark: 'OLED Dark',
      themeLight: 'Light',
      themeAuto: 'System',
      notificationsTitle: 'Notifications (Android)',
      nightReminder: 'Evening Habit Reminder',
      weighInReminder: 'Monday Weigh-In Reminder',
      hydrationReminder: 'Hydration Reminder',
      permGranted: 'Granted',
      permDenied: 'Denied',
      permPrompt: 'Not requested',
      permWeb: 'Web preview mode',
      enableNotif: 'Enable Notifications',
      testNotif: 'Test Notification',
      scheduledLabel: 'Scheduled alerts',
      backupTitle: 'Backup & Restore (JSON)',
      exportJson: 'Download JSON',
      copyJson: 'Copy to Clipboard',
      importFile: 'Import JSON File',
      pasteJsonBtn: 'Restore from Text',
      pasteModalTitle: 'Paste Backup JSON',
      pastePlaceholder: '{"version": 1, ...}',
      restoreBtn: 'Restore',
      msgExported: 'Backup JSON downloaded.',
      msgCopied: 'Backup copied to clipboard!',
      msgCopyFail: 'Copy failed — use Download JSON instead.',
      msgRestored: 'Data restored successfully!',
      msgInvalidJson: 'Invalid backup JSON.',
      msgNotifOn: 'Notifications enabled and synced.',
      msgNotifDenied: 'Permission denied — enable in Android App Settings.',
      appVersionLabel: 'App Version',
      obtainiumSyncNote: 'Synced with GitHub Releases / Obtainium',
    },
  },
};
