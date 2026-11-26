// Original care-navigation prompts adapted from the supplied question bank.
// These are not clinical screening instruments and have no diagnostic scoring.
const q = (id, label, labels, extra = {}) => ({
  id, label, options: labels.map((label, index) => ({ value: String(index), label, exclusive: /not sure|no clear|no particular|no other|no daily|several of|rather discuss|not noticed/i.test(label) })), ...extra,
});
const topic = (id, label, questions) => ({ id, label, questions });
export const topics = [
  topic("focus", "Attention, focus or organization", [
    ["What feels hardest to manage?", ["Starting tasks", "Staying focused", "Organizing or remembering things", "Finishing tasks", "Restlessness or interrupting"]],
    ["When did you first notice these attention difficulties?", ["In childhood", "During my teens", "In adulthood", "I am not sure"]],
    ["When is focusing easier?", ["When I am rested", "When a task interests me", "With reminders or structure", "It varies", "I have not noticed a pattern"]],
  ]),
  topic("worry", "Worry, tension or anxiety", [
    ["What tends to bring on the worry?", ["Everyday responsibilities", "Social situations", "Health or safety concerns", "Several things at once", "No clear trigger"]],
    ["When worry starts, what feels most familiar?", ["It passes fairly easily", "It is hard to shift my attention", "I keep seeking reassurance", "I avoid things because of it"]],
    ["How does worry show up for you?", ["Racing thoughts", "Tension or restlessness", "Trouble sleeping", "Stomach discomfort", "Something else"]],
  ]),
  topic("panic", "Sudden fear or avoiding places", [
    ["What would you most like help understanding?", ["Sudden episodes of intense fear", "Worry about another episode", "Avoiding places or situations", "More than one of these"]],
    ["Where does this affect your plans?", ["Crowds or queues", "Public transport or travel", "Being outside alone", "Enclosed places", "There is no particular setting"]],
    ["What changes have you made because of the fear?", ["Leaving situations early", "Going only with someone I trust", "Staying home more", "No changes so far"]],
  ]),
  topic("mood", "Low mood, energy or motivation", [
    ["What has changed most for you?", ["Enjoying things", "Energy or motivation", "Feeling hopeful", "Feeling connected to others", "Several of these"]],
    ["Which everyday activity has become harder?", ["Getting out of bed", "Starting daily tasks", "Keeping in touch", "Looking after myself", "My routine has not changed"]],
    ["What other changes would you like to discuss?", ["Sleep", "Appetite", "Concentration", "Self-confidence", "No other changes"]],
  ]),
  topic("energy", "Periods of changed mood or energy", [
    ["Which change would you like to discuss?", ["Unusually high energy", "Feeling much more irritable", "Shifts between high and low energy", "Support for an existing diagnosis"]],
    ["During those periods, what changes?", ["My need for sleep", "How quickly I talk or think", "My spending or decisions", "Others notice a difference", "I am not sure"]],
    ["How long do these changes tend to last?", ["Hours", "A few days", "A week or longer", "It varies", "I am not sure"]],
  ]),
  topic("ocd", "Unwanted thoughts or repeated routines", [
    ["What takes up the most time or energy?", ["Unwanted thoughts", "Checking or reviewing", "Washing or cleaning", "Counting or mental routines", "Something else"]],
    ["What happens when you try to delay a routine?", ["I can move on", "I feel more distressed", "I return to it later", "I have not tried", "This does not apply"]],
    ["What do these thoughts or routines interrupt?", ["Leaving home on time", "Work or study", "Rest or sleep", "Time with others", "Something else"]],
  ]),
  topic("trauma", "Stress after a frightening experience", [
    ["What would you like support with?", ["Unwanted memories", "Nightmares", "Feeling on guard", "Avoiding reminders", "Feeling disconnected"]],
    ["When reminders come up, what feels hardest?", ["Settling my body", "Returning to what I was doing", "Feeling present", "Being around others", "I am not sure"]],
    ["What would make a first conversation feel more comfortable?", ["Going slowly", "Not describing the event", "Knowing what to expect", "Having a trusted person involved", "I am not sure"]],
  ]),
  topic("sleep", "Sleep difficulties", [
    ["Which part of sleep is hardest?", ["Falling asleep", "Staying asleep", "Waking too early", "Waking unrefreshed", "An irregular schedule"]],
    ["What does poor sleep affect the next day?", ["Energy", "Concentration", "Mood or patience", "Work or school", "Several of these"]],
    ["What would you like to review with a provider?", ["Sleep schedule or naps", "Caffeine or evening routines", "Snoring or breathing concerns", "Stress at bedtime", "I am not sure"]],
  ]),
  topic("grief", "Grief or loss", [
    ["What feels hardest since the loss?", ["Missing the person", "Feeling alone", "Daily routines", "Making plans", "Several of these"]],
    ["When does grief feel most difficult?", ["Quiet moments", "Reminders or anniversaries", "Social occasions", "Throughout the day", "It varies"]],
    ["What kind of space would feel helpful?", ["Talking about the loss", "Support with daily life", "Connecting with others", "Moving at my own pace", "I am not sure yet"]],
  ]),
  topic("substance", "Substance use or recovery", [
    ["What would you like to talk about?", ["Alcohol", "Nicotine or cannabis", "Other substances", "Prescription medicine use", "Maintaining recovery"]],
    ["What concerns you most about the pattern?", ["Using more than I intended", "Cravings", "Effects on daily life", "Returning to use", "I am still figuring it out"]],
    ["What change would you like support exploring?", ["Understanding my use", "Discussing reducing or stopping with a provider", "Maintaining recovery", "Supporting someone close to me", "I am not sure yet"]],
  ]),
  topic("eating", "Eating patterns or body image", [
    ["What is taking up the most headspace?", ["Food or meal rules", "Body image", "Feeling out of control around food", "Avoiding meals with others", "Something else"]],
    ["Which part of daily life feels hardest?", ["Regular meals", "Eating with others", "Concentration or energy", "Thoughts about food or my body", "I am not sure"]],
    ["What would you like a provider to understand first?", ["My relationship with food", "My body-image concerns", "Changes in my physical well-being", "Past care experiences", "I would rather discuss this in person"]],
  ]),
  topic("weight", "Weight management", [
    ["What would you most like to improve?", ["Energy", "Mobility", "A health concern", "Sustainable routines", "Understanding my options"]],
    ["What has made past efforts difficult?", ["Changes in appetite", "Work or family schedules", "Pain or mobility", "Plans that were hard to maintain", "I have not tried structured support"]],
    ["What would you like a provider to consider?", ["Health or medication changes", "Sleep or stress", "Eating or body-image concerns", "Previous weight-management care", "I am not sure"]],
  ]),
  topic("development", "Communication, sensory needs or development", [
    ["What would you like help understanding?", ["Conversations or social cues", "Sensory overwhelm", "Changes in routine", "Communication or development", "An existing diagnosis"]],
    ["When are these differences most noticeable?", ["Busy or noisy settings", "Social situations", "Transitions or unexpected changes", "School or work", "Several settings"]],
    ["What history would you like to discuss?", ["Differences noticed in childhood", "Recent changes", "Previous assessments", "A caregiver's observations", "I am not sure"]],
  ]),
  topic("memory", "Memory or thinking changes", [
    ["What changes have you noticed?", ["Remembering recent things", "Finding words", "Planning or organizing", "Finding my way", "Someone close to me has noticed changes"]],
    ["How have the changes developed?", ["Suddenly", "Gradually", "They vary day to day", "I am not sure"]],
    ["Which activities would you like to discuss?", ["Appointments or medicines", "Bills or paperwork", "Cooking or daily tasks", "Travel or familiar routes", "No daily changes yet"]],
  ]),
  topic("experiences", "Unfamiliar or distressing experiences", [
    ["What would you feel comfortable discussing?", ["Hearing or seeing things others do not seem to notice", "Feeling watched or unsafe", "Difficulty organizing my thoughts", "Support for an existing diagnosis", "I would rather talk to a provider"]],
    ["When do these experiences feel most disruptive?", ["When alone", "Around other people", "When trying to sleep", "There is no clear pattern", "I would rather discuss this in person"]],
    ["What would help you approach a first visit?", ["A clear explanation of what to expect", "Bringing a trusted person", "Discussing previous care", "Taking the conversation slowly", "I am not sure"]],
  ]),
  topic("stress", "Stress, anger or feeling overwhelmed", [
    ["What tends to build up first?", ["Feeling overloaded", "Irritability", "Physical tension", "Trouble switching off", "I am not sure"]],
    ["What situations feel hardest?", ["Work or school demands", "Conflict with others", "Unexpected changes", "Too many responsibilities", "Several of these"]],
    ["What would you like to handle differently?", ["Pausing before reacting", "Setting boundaries", "Recovering after stress", "Communicating how I feel", "Finding ways to unwind"]],
  ]),
  topic("preventive", "Routine or preventive health care", [
    ["What would you like help arranging?", ["A routine health visit", "Reviewing screenings", "Reviewing vaccinations", "Discussing a health concern", "Getting back into regular care"]],
    ["When was your last preventive visit?", ["Within the past year", "One to three years ago", "More than three years ago", "I do not remember"]],
    ["What would be useful to bring up?", ["Family health history", "Daily health habits", "Questions about screenings", "Difficulty accessing care", "I am not sure"]],
  ]),
  topic("general", "Something else / I am not sure", [
    ["What first made you consider reaching out?", ["A change in how I feel", "A change in daily life", "Someone suggested support", "Questions about existing care", "I am not sure how to describe it"]],
    ["What would you like space to talk about?", ["My thoughts or emotions", "My routines", "My relationships", "Changes in my health", "I would rather explain in person"]],
    ["What would make a first visit useful?", ["Being listened to", "Understanding care options", "Reviewing previous care", "Deciding what to do next", "I am not sure yet"]],
  ]),
];
export const safetyQuestion = {
  id: "safety", label: "Are you safe right now?", section: "Getting started", required: true,
  helper: "This guide does not provide emergency support or monitor your answers.",
  options: [{ value: "safe", label: "Yes, I am safe right now" }, { value: "urgent", label: "I need urgent help now" }],
};
const shared = [
  safetyQuestion,
  q("who", "Who are you exploring care for?", ["Myself", "My child", "Another person I support"], { section: "Getting started" }),
  q("age", "What is their age group?", ["Under 13", "13–17", "18–25", "26–64", "65 or older", "Prefer not to say"], { section: "Getting started" }),
  { id: "concern", label: "What would you most like support with first?", helper: "Choose the closest fit. You do not need to know a diagnosis.", section: "Your experience", options: topics.map(t => ({ value: t.id, label: t.label })) },
  q("duration", "How long has this concern been on your mind?", ["Less than two weeks", "A few weeks", "Several months", "A year or longer", "I am not sure"], { section: "Your experience" }),
];
const closing = [
  q("impact", "How much is this affecting everyday life?", ["A little", "Somewhat", "A lot", "It varies", "I am not sure"]),
  q("settings", "Where would support make a difference?", ["Work or school", "Home or daily tasks", "Relationships", "Rest or personal time", "Looking after myself"], { multiple: true }),
  q("frequency", "How often does this concern come up?", ["Occasionally", "Several days a week", "Most days", "It comes and goes", "I am not sure"]),
  q("pattern", "Have you noticed anything that changes how manageable it feels?", ["Sleep or rest", "Stress or demands", "Being with people I trust", "Changes in routine", "No clear pattern"], { multiple: true }),
  q("history", "Have you had professional support for this before?", ["No, this would be my first time", "Yes, in the past", "Yes, I have support now", "Prefer not to say"]),
  q("helped", "What felt useful in previous care?", ["Having space to talk", "Practical strategies", "A medication review", "Regular follow-up", "I did not find it helpful"], { multiple: true, when: a => ["1", "2"].includes(a.history) }),
  q("review", "Is there anything about existing care you want to review?", ["What is helping", "Side effects or other concerns", "Access or continuity", "Coordinating providers", "Nothing in particular"], { when: a => ["1", "2"].includes(a.history) }),
  q("support", "What support do you have around you?", ["Someone I trust", "Family or friends", "A community or support group", "Professional support", "I would like more support"], { multiple: true }),
  q("goal", "What would you most like to get from a first appointment?", ["Understanding what I am experiencing", "A practical plan", "Reviewing current care", "Support with daily life", "Help deciding the next step"], { multiple: true }),
  q("barriers", "What could make arranging care difficult?", ["Cost or insurance questions", "Time or scheduling", "Travel", "Not knowing what to expect", "No particular barrier"], { multiple: true }),
  q("format", "How would you prefer to meet?", ["Online, if available", "In person, if available", "Either is fine", "I would like to discuss the options"]),
  q("timing", "When would you like to explore an appointment?", ["As soon as available", "Within a few weeks", "I am still exploring"]),
];
export function buildQuestions(answers = {}) {
  const selected = topics.find(t => t.id === answers.concern) || topics.find(t => t.id === "general");
  const tailored = selected.questions.map(([label, options], i) => q(`${selected.id}-${i}`, label, options.some(label => /not sure|rather/i.test(label)) ? options : [...options, "Not sure"], { section: "A little more about you", multiple: i === 0 }));
  return [...shared, ...tailored, ...closing.filter(item => !item.when || item.when(answers)).map(item => ({ ...item, section: "Planning your next step" }))];
}
export function answerLabels(question, value) {
  const values = Array.isArray(value) ? value : [value];
  return question.options.filter(option => values.includes(option.value)).map(option => option.label).join(", ");
}
export function pruneAnswers(answers) {
  const ids = new Set(buildQuestions(answers).map(q => q.id));
  return Object.fromEntries(Object.entries(answers).filter(([id]) => ids.has(id)));
}
export function toggleAnswer(question, current, value) {
  if (!question.multiple) return value;
  const values = Array.isArray(current) ? current : [];
  if (values.includes(value)) return values.filter(item => item !== value);
  if (question.options.find(option => option.value === value)?.exclusive) return [value];
  return [...values.filter(item => !question.options.find(option => option.value === item)?.exclusive), value];
}