export type Locale = 'en' | 'si' | 'ta';

export type StringKey =
  | 'app.name'
  | 'nav.home'
  | 'nav.practicals'
  | 'nav.read'
  | 'nav.you'
  | 'home.title'
  | 'home.continue'
  | 'home.progress'
  | 'home.upNext'
  | 'home.read'
  | 'home.week.today'
  | 'home.stepsFraction'
  | 'home.notAMark'
  | 'home.notStarted'
  | 'home.comingSoon'
  | 'home.open'
  | 'home.start'
  | 'home.safetyRead'
  | 'home.definitionRead'
  | 'home.gasPrep'
  | 'home.gasTests'
  | 'home.practicalChip'
  | 'settings.title'
  | 'settings.reduceMotion'
  | 'ror.title'
  | 'ror.cl'
  | 'ror.sim_note'
  | 'ror.intro.factorsHint'
  | 'ror.continue'
  | 'ror.back'
  | 'ror.saved'
  | 'ror.safety'
  | 'ror.safety.ack'
  | 'ror.aim'
  | 'ror.setup'
  | 'ror.start'
  | 'ror.repeat'
  | 'ror.table'
  | 'ror.graph'
  | 'ror.time'
  | 'ror.conclusion'
  | 'ror.check'
  | 'ror.factor.sa'
  | 'ror.factor.temp'
  | 'ror.factor.conc'
  | 'ror.factor.cat'
  | 'ror.not_started'
  | 'ror.in_progress'
  | 'ror.done'
  | 'ror.fixed'
  | 'ror.added'
  | 'ror.add'
  | 'ror.addToVessel'
  | 'ror.selected'
  | 'ror.running'
  | 'ror.run.start'
  | 'ror.run.illustrative'
  | 'ror.run.ready'
  | 'ror.run.endpoint'
  | 'ror.variable.title'
  | 'ror.record'
  | 'ror.check.submit'
  | 'ror.correct'
  | 'ror.try_again'
  | 'ror.run_again'
  | 'ror.back_factors'
  | 'ror.not_yet'
  | 'ror.fast'
  | 'ror.slow'
  | 'ror.medium'
  | 'ror.your_sentence'
  | 'ror.your_answer'
  | 'ror.defn.prompt'
  | 'ror.defn.reveal'
  | 'ror.examples.prompt'
  | 'ror.examples.reveal'
  | 'ror.beforeYouStart'
  | 'ror.cat.no_mechanism'
  | 'ror.step.open'
  | 'ror.hub.title'
  | 'ror.hydration.title'
  | 'ror.hydration.hint'
  | 'ror.hydration.next'
  | 'ror.hydration.state.dehydrated'
  | 'ror.hydration.state.addingWater'
  | 'ror.hydration.state.hydrating'
  | 'ror.hydration.state.hydrated'
  | 'ror.hydration.stateLive'
  | 'ror.graph.soFar'
  | 'ror.setup.dropHint'
  | 'ror.language.title'
  | 'ror.language.note'
  | 'ror.language.en'
  | 'ror.language.si'
  | 'ror.language.ta'
  | 'ror.setup.missing'
  | 'ror.graph.note'
  | 'ror.complete.marks'
  | 'metal.title'
  | 'metal.stub';

const en: Record<StringKey, string> = {
  'app.name': 'STEMLink',
  'nav.home': 'Home',
  'nav.practicals': 'Practicals',
  'nav.read': 'Read',
  'nav.you': 'You',
  'home.title': 'Home',
  'home.continue': 'Continue',
  'home.progress': 'Your progress',
  'home.upNext': 'Up next',
  'home.read': 'Read',
  'home.week.today': 'Today',
  'home.stepsFraction': '{done} of {total} steps · not a mark',
  'home.notAMark': 'not a mark',
  'home.notStarted': 'Not started',
  'home.comingSoon': 'Coming soon',
  'home.open': 'Open',
  'home.start': 'Start',
  'home.safetyRead': 'Before you start',
  'home.definitionRead': 'What rate of reaction means',
  'home.gasPrep': 'Gas preparation',
  'home.gasTests': 'Gas tests',
  'home.practicalChip': 'Practical',
  'settings.title': 'Settings',
  'settings.reduceMotion': 'Reduce motion',
  'ror.title': 'Rate of reaction',
  'ror.cl': 'Grade 10 Science, competency level 2.5',
  'ror.sim_note': 'This is a simulation, not a real laboratory.',
  'ror.intro.factorsHint': 'Four factors. Open them in any order.',
  'ror.continue': 'Continue',
  'ror.back': 'Back',
  'ror.saved': 'Saved on this phone',
  'ror.safety': 'Before you start',
  'ror.safety.ack': 'I have read this',
  'ror.aim': 'Aim of this activity',
  'ror.setup': 'Set up the apparatus',
  'ror.start': 'Start',
  'ror.repeat': 'Repeat with the next condition',
  'ror.table': 'Observation table',
  'ror.graph': 'Graph',
  'ror.time': 'Time',
  'ror.conclusion': 'Conclusion',
  'ror.check': 'Self-check',
  'ror.factor.sa': 'Surface area / physical nature',
  'ror.factor.temp': 'Temperature',
  'ror.factor.conc': 'Concentration / pressure',
  'ror.factor.cat': 'Catalyst',
  'ror.not_started': 'Not started',
  'ror.in_progress': 'In progress',
  'ror.done': 'Done',
  'ror.fixed': 'Fixed',
  'ror.added': 'Added',
  'ror.add': 'Tap or Enter',
  'ror.addToVessel': 'Add to vessel',
  'ror.selected': 'Selected',
  'ror.running': 'Running',
  'ror.run.start': 'Start reaction',
  'ror.run.illustrative': 'Illustrative trend until teacher review (TBD_TEACHER_TIMES).',
  'ror.run.ready': 'Ready',
  'ror.run.endpoint': 'End point reached',
  'ror.variable.title': 'Choose the variable',
  'ror.record': 'Record result',
  'ror.check.submit': 'Check answer',
  'ror.correct': 'Correct',
  'ror.try_again': 'Try again',
  'ror.run_again': 'Run again',
  'ror.back_factors': 'Back to factors',
  'ror.not_yet': 'Not yet',
  'ror.fast': 'A fast reaction',
  'ror.slow': 'A slow reaction',
  'ror.medium': 'A medium reaction',
  'ror.your_sentence': 'Your sentence',
  'ror.your_answer': 'Your answer',
  'ror.defn.prompt': 'What is the rate of a reaction?',
  'ror.defn.reveal': 'Compare with: TBD_TEACHER_DEFINITION',
  'ror.examples.prompt': 'Name one fast and one slow everyday reaction.',
  'ror.examples.reveal': 'Examples to compare: TBD_TEACHER_EXAMPLES',
  'ror.beforeYouStart': 'Before you start',
  'ror.cat.no_mechanism': 'You are not expected to explain how a catalyst works.',
  'ror.step.open': 'Open',
  'ror.hub.title': 'Choose a factor',
  'ror.hydration.title': 'Watch the colour change',
  'ror.hydration.hint':
    'Copper sulfate hydration demo. Colours are illustrative only — TBD_TEACHER_COLOURS.',
  'ror.hydration.next': 'Continue setup',
  'ror.hydration.state.dehydrated': 'Step 1 · dry (TBD_TEACHER_COLOURS)',
  'ror.hydration.state.addingWater': 'Step 2 · adding water',
  'ror.hydration.state.hydrating': 'Step 3 · colour changing',
  'ror.hydration.state.hydrated': 'Step 4 · hydrated (TBD_TEACHER_COLOURS)',
  'ror.hydration.stateLive': 'Current step: {label}',
  'ror.graph.soFar': 'Graph so far (illustrative)',
  'ror.setup.dropHint': 'Drop reagent on the bench',
  'ror.language.title': 'Language',
  'ror.language.note': 'Your table and answers stay on this phone.',
  'ror.language.en': 'English',
  'ror.language.si': 'සිංහල',
  'ror.language.ta': 'தமிழ்',
  'ror.setup.missing': 'Add: {item}',
  'ror.graph.note': 'Heights are not results until TBD_TEACHER_GRAPH is signed off.',
  'ror.complete.marks': 'Marks: TBD_TEACHER_ITEMS',
  'metal.title': 'Metal reactivity',
  'metal.stub': 'This practical opens after rate of reaction. Equipment preview only.',
};

/** Sinhala / Tamil: guide factor names where known; rest placeholder until language review. */
const si: Partial<Record<StringKey, string>> = {
  'app.name': 'STEMLink',
  'nav.home': 'මුල් පිටුව',
  'nav.practicals': 'ප්‍රයෝග',
  'nav.read': 'කියවන්න',
  'nav.you': 'ඔබ',
  'home.title': 'මුල් පිටුව',
  'home.continue': 'ඉදිරියට',
  'home.progress': 'ඔබේ ප්‍රගතිය',
  'home.gasPrep': 'වායු සකස් කිරීම',
  'home.gasTests': 'වායු පරීක්ෂණ',
  'settings.title': 'සැකසීම්',
  'settings.reduceMotion': 'චලනය අඩු කරන්න',
  'ror.title': 'ප්‍රතික්‍රියා වේගය',
  'ror.cl': '10 ශ්‍රේණිය, නිපුණතා මට්ටම 2.5',
  'ror.aim': 'මෙම ක්‍රියාකාරකමේ අරමුණ',
  'ror.factor.sa': 'පෘෂ්ඨිය වර්ග ඵලය / භෞතික ස්වභාවය',
  'ror.factor.temp': 'උෂ්ණත්වය',
  'ror.factor.conc': 'සාන්ද්‍රණය / පීඩනය',
  'ror.factor.cat': 'උත්ප්‍රේරක',
  'ror.language.si': 'සිංහල',
  'ror.language.title': 'භාෂාව',
  'ror.language.note': 'ඔබේ වගුව සහ පිළිතුරු මෙම දුරකථනයේම තබා ගනී.',
};

const ta: Partial<Record<StringKey, string>> = {
  'app.name': 'STEMLink',
  'nav.home': 'முகப்பு',
  'nav.practicals': 'செய்முறை',
  'nav.read': 'படிக்க',
  'nav.you': 'நீங்கள்',
  'home.title': 'முகப்பு',
  'home.continue': 'தொடர்க',
  'home.progress': 'உங்கள் முன்னேற்றம்',
  'home.gasPrep': 'வாயு தயாரிப்பு',
  'home.gasTests': 'வாயு சோதனைகள்',
  'settings.title': 'அமைப்புகள்',
  'settings.reduceMotion': 'இயக்கத்தைக் குறைக்க',
  'ror.title': 'தாக்கவீதம்',
  'ror.cl': 'வகுப்பு 10, தேர்ச்சி மட்டம் 2.5',
  'ror.aim': 'இந்த செயல்பாட்டின் நோக்கம்',
  'ror.factor.sa': 'மேற்பரப்பளவு / பௌதீகத்தன்மை',
  'ror.factor.temp': 'வெப்பநிலை',
  'ror.factor.conc': 'செறிவு / அமுக்கம்',
  'ror.factor.cat': 'ஊக்கி',
  'ror.language.ta': 'தமிழ்',
  'ror.language.title': 'மொழி',
  'ror.language.note': 'உங்கள் அட்டவணையும் பதில்களும் இந்தச் சாதனத்திலேயே இருக்கும்.',
};

export const catalogs: Record<Locale, Record<StringKey, string>> = {
  en,
  si: { ...en, ...si } as Record<StringKey, string>,
  ta: { ...en, ...ta } as Record<StringKey, string>,
};

export function format(template: string, vars: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (_, key: string) => String(vars[key] ?? `{${key}}`));
}