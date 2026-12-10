// A made-up diary study. Participants, quotes and brand are invented for this demo.
export const STUDY = {
  title: "What's for dinner on a weeknight?",
  brief: "A three-day diary study. Each evening, participants recorded a short video about how dinner got decided.",
  participants: 24,
  days: 3,
};

// q(id, participant, day, time, text)
const q = (id, p, day, time, text) => ({ id, p, day, time, text });

export const QUOTES = [
  q("a1", "P03", 1, "6:42 pm", "Honestly I didn't think about dinner until I was on the train home."),
  q("a2", "P07", 1, "7:10 pm", "We decide at like six. Every single day. Nobody plans in the morning."),
  q("a3", "P11", 2, "5:55 pm", "I open the fridge first and then I figure out what dinner is."),
  q("a4", "P14", 1, "6:20 pm", "It's a 5:30 decision. Before that my head is full of work."),
  q("a5", "P02", 2, "7:35 pm", "Decided in the car park at the supermarket, which is pretty normal for us."),
  q("a6", "P19", 3, "6:05 pm", "My partner texted 'what are we eating' at 5:40 and that's when it started."),
  q("a7", "P22", 1, "6:50 pm", "I never know at lunch. I find out when I'm hungry."),
  q("a8", "P05", 3, "6:15 pm", "The decision happens on the walk home, basically."),
  q("a9", "P16", 2, "7:00 pm", "Usually after six, once I know who's actually home."),
  q("a10", "P09", 1, "6:30 pm", "Late afternoon is when I start thinking about it, not before."),
  q("a11", "P12", 2, "6:10 pm", "We figure it out around six. It's chaotic but it works."),
  q("a12", "P20", 3, "5:45 pm", "I check what's left, then decide. Always the evening."),
  q("a13", "P01", 1, "7:20 pm", "I only think about it once I've logged off."),
  q("a14", "P24", 2, "6:35 pm", "Dinner is decided when the kids get loud, around six."),

  q("b1", "P04", 1, "8:00 am", "I actually plan the week on Sunday. Tonight's was decided days ago."),
  q("b2", "P17", 2, "9:15 am", "I write the menu on the fridge every Sunday night."),
  q("b3", "P21", 1, "12:30 pm", "I decide at lunch so I can defrost something."),

  q("c1", "P04", 2, "6:40 pm", "Sunday I made a double batch of dal, so Monday and Tuesday are done."),
  q("c2", "P08", 1, "7:05 pm", "Leftovers aren't an accident here. I cook extra on purpose."),
  q("c3", "P13", 3, "6:55 pm", "Big pot on Sunday means two nights I don't have to think."),
  q("c4", "P17", 3, "7:15 pm", "Tonight is Sunday's curry again, which was the plan."),
  q("c5", "P10", 2, "6:25 pm", "I freeze half of whatever I cook on the weekend."),
  q("c6", "P23", 1, "7:40 pm", "We call it 'Sunday stretch'. Cook once, eat three times."),
  q("c7", "P06", 2, "6:45 pm", "I cooked extra yesterday so tonight is easy."),
  q("c8", "P15", 3, "8:05 pm", "Leftovers just happen. I don't plan them at all."),
  q("c9", "P18", 1, "7:25 pm", "Nobody here eats leftovers, so I cook fresh every day."),

  q("d1", "P11", 1, "6:00 pm", "I typed 'chicken spinach rice' into the app because that's what I had."),
  q("d2", "P03", 2, "6:50 pm", "The fridge decides. Half a cabbage and eggs, so fried rice."),
  q("d3", "P09", 3, "6:20 pm", "I search by what's going off first."),
  q("d4", "P12", 1, "6:30 pm", "Recipe apps are useless unless they start from what I already have."),
  q("d5", "P20", 1, "5:50 pm", "I look at what's in the vegetable drawer and work backwards."),
  q("d6", "P01", 2, "7:30 pm", "Whatever needs using up, that's dinner."),
  q("d7", "P16", 3, "6:55 pm", "I googled 'what to make with paneer and peppers'."),
  q("d8", "P22", 2, "7:05 pm", "I took a photo of my fridge and asked my sister what to make."),
  q("d9", "P05", 1, "6:25 pm", "I don't follow recipes. I follow what's in the cupboard."),
  q("d10", "P14", 3, "6:10 pm", "If the app asked me what I have, I'd use it way more."),
  q("d11", "P24", 3, "6:40 pm", "Tonight was 'use the tomatoes before they die'."),

  q("e1", "P07", 2, "8:10 pm", "My husband was stuck at work, so we ordered in. Only happens when he's late."),
  q("e2", "P19", 1, "8:30 pm", "Delivery is plan B. Plan A was me cooking, but I got home at eight."),
  q("e3", "P02", 3, "8:20 pm", "We order when whoever cooks is wiped out."),
  q("e4", "P13", 2, "8:00 pm", "Ordered pizza because I missed my train. Not proud."),
  q("e5", "P21", 3, "8:45 pm", "Delivery night is basically 'nobody had the energy'."),
  q("e6", "P06", 3, "7:50 pm", "I only order when my wife is travelling."),
  q("e7", "P10", 1, "8:15 pm", "Late meeting, so food came from the app."),
  q("e8", "P23", 3, "8:35 pm", "We ordered because I was the cook tonight and I was late."),
  q("e9", "P18", 2, "7:30 pm", "Friday is takeaway night. It's a treat, we plan it."),
  q("e10", "P08", 3, "7:00 pm", "We order on purpose on Thursdays. It's our night off."),

  q("f1", "P24", 1, "6:45 pm", "The kids eat four things. So we rotate those four things."),
  q("f2", "P14", 2, "6:30 pm", "Pasta, tacos, rice bowls, dosa. That's the list. Kids decide."),
  q("f3", "P02", 1, "7:15 pm", "Anything new gets rejected by my son, so I stopped trying on weeknights."),
  q("f4", "P19", 2, "6:50 pm", "We have about five meals on repeat because of the little one."),
  q("f5", "P09", 2, "6:40 pm", "The six-year-old is the real decision maker."),
  q("f6", "P16", 1, "7:10 pm", "Weeknights are the safe list. Experiments are for weekends."),

  q("g1", "P01", 3, "7:45 pm", "I'll pay extra for the pre-chopped stuff if it saves me twenty minutes."),
  q("g2", "P13", 1, "6:35 pm", "Time is the thing I'm short of, not money."),
  q("g3", "P20", 2, "6:15 pm", "I bought the marinated version. More expensive, but dinner in ten minutes."),
  q("g4", "P23", 2, "6:30 pm", "On a weeknight I'd rather spend than wait."),
  q("g5", "P05", 2, "6:50 pm", "Grabbed the ready-made sauce, worth it at that hour."),
  q("g6", "P11", 3, "6:20 pm", "I'm watching every rupee, so I cook from scratch even when tired."),
  q("g7", "P15", 1, "7:10 pm", "Pre-cut veg is a rip-off. I just chop faster."),
  q("g8", "P03", 3, "7:05 pm", "Price matters more to me than time right now."),
  q("g9", "P21", 2, "6:55 pm", "I compared two delivery apps for the cheaper one, took ages."),

  q("h1", "P08", 2, "11:20 am", "My 'buy again' list in the grocery app is basically my meal plan."),
  q("h2", "P17", 1, "10:05 am", "I reorder the same basket and that tells me what we're eating."),
  q("h3", "P04", 3, "9:40 am", "The app's reorder list is how I remember what we eat."),

  q("i1", "P12", 3, "9:10 pm", "Cereal for dinner tonight. Third time this week, don't judge."),
  q("i2", "P22", 3, "8:55 pm", "I had toast and called it dinner. Felt a bit guilty."),
  q("i3", "P15", 2, "9:30 pm", "Instant noodles. I always say I won't, then I do."),
  q("i4", "P06", 1, "9:00 pm", "Ate crackers over the sink. Very glamorous."),
];

// Each claim: phrasings the "model" might choose, the quotes that back it, and quotes that push back.
export const CLAIMS = [
  {
    id: "late",
    say: [
      "Most people decide what's for dinner after 5 pm, not in the morning.",
      "Dinner is an evening decision: most participants only chose a meal after 5 pm.",
      "Weeknight dinner gets decided late, usually between 5:30 and 7 pm.",
    ],
    support: ["a1", "a2", "a3", "a4", "a5", "a6", "a7", "a8", "a9", "a10", "a11", "a12", "a13", "a14"],
    against: ["b1", "b2", "b3"],
  },
  {
    id: "fridge",
    say: [
      "People search by what is already in the fridge, not by recipe.",
      "The fridge decides more than the recipe app does.",
      "Participants start from ingredients they have and work backwards to a meal.",
    ],
    support: ["d1", "d2", "d3", "d4", "d5", "d6", "d7", "d8", "d9", "d10", "d11"],
    against: [],
  },
  {
    id: "delivery",
    say: [
      "Delivery is the fallback when the usual cook is late, not a first choice.",
      "Ordering in happens mostly when the person who cooks runs out of time or energy.",
    ],
    support: ["e1", "e2", "e3", "e4", "e5", "e6", "e7", "e8"],
    against: ["e9", "e10"],
  },
  {
    id: "leftovers",
    say: [
      "Leftovers are planned: people cook extra on Sunday to skip weeknight cooking.",
      "Weekend batch cooking is a deliberate way to cover two or three weeknights.",
    ],
    support: ["c1", "c2", "c3", "c4", "c5", "c6", "c7"],
    against: ["c8", "c9"],
  },
  {
    id: "kids",
    say: [
      "Children narrow weeknight dinners to a short list of meals on repeat.",
      "In homes with kids, weeknights rotate through four or five safe meals.",
    ],
    support: ["f1", "f2", "f3", "f4", "f5", "f6"],
    against: [],
  },
  {
    id: "time",
    say: [
      "On weeknights, people pay more to save time.",
      "Time matters more than price on a weeknight.",
    ],
    support: ["g1", "g2", "g3", "g4", "g5"],
    against: ["g6", "g7", "g8", "g9"],
  },
  {
    id: "guilt",
    say: [
      "Most weeks include at least one 'cereal for dinner' night, and people feel guilty about it.",
      "Low-effort dinners like cereal or toast are common and come with some guilt.",
    ],
    support: ["i1", "i2", "i3", "i4"],
    against: [],
  },
  {
    id: "reorder",
    say: [
      "The grocery app's 'buy again' list works as a meal plan.",
      "Reorder lists in grocery apps quietly shape what gets cooked.",
    ],
    support: ["h1", "h2", "h3"],
    against: [],
  },
  {
    id: "aiplan",
    say: [
      "Participants want an AI assistant to plan their whole week of meals.",
      "There is strong demand for AI meal planning across the week.",
    ],
    support: [],
    against: [],
  },
];

export const byId = Object.fromEntries(QUOTES.map((x) => [x.id, x]));
export const people = (ids) => new Set(ids.map((i) => byId[i].p)).size;

// Seeded random so a run can be replayed exactly.
function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// One simulated "summary run". The more people back a claim (and the fewer push back),
// the more likely a run includes it. A claim with no quotes still shows up sometimes,
// the way a model can produce a plausible line nobody said.
export function runSummary(seed, pinned, rejected) {
  const r = rng(seed * 7919 + 13);
  const out = [];
  for (const c of CLAIMS) {
    const pick = Math.floor(r() * c.say.length);
    const n = people(c.support);
    const k = people(c.against);
    const chance = c.support.length === 0 ? 0.45 : Math.min(0.97, 0.2 + 0.065 * n - 0.07 * k);
    const roll = r();
    if (rejected[c.id]) continue;
    if (pinned[c.id] || roll < chance) out.push({ id: c.id, text: pinned[c.id] ?? c.say[pick] });
  }
  return out;
}
