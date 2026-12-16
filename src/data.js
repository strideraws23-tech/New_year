export const jokes = [
  {
    q: "What do you call a snowman with a six-pack?",
    a: "An abdominal snowman.",
  },
  {
    q: "Why are Christmas trees so bad at sewing?",
    a: "They always drop their needles.",
  },
  {
    q: "What do you call a broke Santa?",
    a: "Saint Nickel-less.",
  },
  {
    q: "What do you get if you cross Santa with a duck?",
    a: "A Christmas quacker.",
  },
  {
    q: "What do elves learn in school?",
    a: "The elf-abet.",
  },
  {
    q: "What did Santa say when he looked out the window?",
    a: "“It’s looking like rain, dear.”",
  },
  {
    q: "Why did the gingerbread man go to the doctor?",
    a: "He was feeling crumby.",
  },
];

export const auditResults = [
  {
    score: 94,
    grade: "Certified Nice",
    note: "With a 6% chance of eating the last cookie and blaming the dog.",
    stamp: "NICE™",
  },
  {
    score: 87,
    grade: "Nice-ish",
    note: "You’d give a stranger your umbrella — but only if it wasn’t your favourite umbrella.",
    stamp: "NICE-ISH",
  },
  {
    score: 76,
    grade: "Chaotic Good",
    note: "The group chat says you’re a menace. The group chat is biased, but not entirely wrong.",
    stamp: "CHAOTIC GOOD",
  },
  {
    score: 99,
    grade: "Suspiciously Nice",
    note: "Frankly, we have questions. Blink twice if Santa is watching.",
    stamp: "SUSPICIOUSLY NICE",
  },
  {
    score: 83,
    grade: "Nice, With Attitude",
    note: "Sweet enough to make the Nice List. Sarcastic enough to make it interesting.",
    stamp: "NICE-ISH",
  },
  {
    score: 68,
    grade: "Reformed Menace",
    note: "You only steal fries from people you love. That’s basically charity.",
    stamp: "REFORMED",
  },
];

export const clues = [
  {
    no: "01",
    tag: "The scene",
    title: "Sweet nothing.",
    text: "The plate is spotless. On the floor: cookie crumbs, one red gumdrop, and zero hoofprints in the powdered sugar.",
    tone: "gold",
  },
  {
    no: "02",
    tag: "The footage",
    title: "A tiny tiptoe.",
    text: "At 00:03, the hallway camera caught a small blurry figure sneaking past the tree. The audio caught a faint… jingle-jingle.",
    tone: "rose",
  },
  {
    no: "03",
    tag: "The twist",
    title: "Red herring, extra sweet.",
    text: "The gumdrop isn’t a button — it has a tiny bite mark. Pip’s pocket is full of identical “emergency sprinkles.” And his shelf? Covered in crumbs.",
    tone: "mint",
  },
];

export const suspects = [
  {
    id: "dasher",
    no: "01",
    name: "Dasher",
    role: "Reindeer · Roof duty",
    art: "reindeer",
    alibi: "“I was resting my legs on the roof. All four of them.”",
    tell: "Leaves hoofprints in powdered sugar. Allergic to gluten. Very proud of both facts.",
  },
  {
    id: "pip",
    no: "02",
    name: "Pip",
    role: "Shelf elf · Professional smiler",
    art: "elf",
    alibi: "“I never moved. Not one muscle. It’s literally my whole brand.”",
    tell: "Every step makes his hat bell jingle. Keeps “emergency sprinkles” in his pocket.",
  },
  {
    id: "ginger",
    no: "03",
    name: "Ginger",
    role: "Gingerbread person · Snack-adjacent",
    art: "ginger",
    alibi:
      "“Nowhere near the kitchen. And before you ask — yes, I’ve looked behind the couch.”",
    tell: "Missing one red gumdrop button. Would prefer we didn’t bring it up.",
  },
];

export const culpritId = "pip";

export const wrongAccusations = {
  dasher:
    "Not Dasher. No hoofprints in the powdered sugar, remember? Also, the man is allergic to gluten. Release the reindeer.",
  ginger:
    "Classic rookie mistake, detective. That gumdrop isn’t a button — it’s got a bite mark. Take another look at Pip’s “emergency sprinkles.”",
};

export const solvedExplanation =
  "The jingle gave him away, the crumbs sealed it, and the gumdrop was a frame job. Pip has folded. He’s also requesting a lawyer and a glass of milk.";

export const mysteryWish =
  "May your year be full of surprises you actually want — and may nobody ever frame you for a cookie crime.";

export const hauntings = [
  {
    title: "The Ghost of Good News",
    quote:
      "May your house be haunted by good news only — and may it rattle the dishes every single time something wonderful happens.",
    signoff: "— The Ghost of Good News",
  },
  {
    title: "The Phantom of Payday",
    quote:
      "May your bank account haunt everyone who ever doubted you. May it be absolutely packed with ghosts.",
    signoff: "— The Phantom of Payday",
  },
  {
    title: "The Spirit of Quiet Mornings",
    quote:
      "May your worries be like ghosts: mostly imaginary, terribly afraid of the light, and gone by breakfast.",
    signoff: "— The Spirit of Quiet Mornings",
  },
  {
    title: "Kevin, Under the Bed",
    quote:
      "May the only thing lurking under your bed this year be a dust bunny named Kevin. He’s friendly. He pays rent in lint.",
    signoff: "— Kevin (do not vacuum)",
  },
  {
    title: "The Poltergeist of Second Helpings",
    quote:
      "May something delicious creep up on you this year. Preferably a pay raise. Or dessert. We’re not picky.",
    signoff: "— The Poltergeist of Second Helpings",
  },
];

export const wishes = [
  {
    text: "May your Christmas be loud with laughter, your New Year be quiet with peace, and your cocoa always be marshmallow-heavy.",
    tag: "The all-rounder",
  },
  {
    text: "Here’s to a year that treats you as kindly as you’ve always treated everyone else.",
    tag: "Because you deserve it",
  },
  {
    text: "May you never be too old to believe in magic, and never too grown-up to stay up past midnight for no reason at all.",
    tag: "A little forever-young",
  },
  {
    text: "I wish you a Christmas full of tiny perfect moments, and a New Year full of big, loud, unmistakable ones.",
    tag: "Small things, big things",
  },
  {
    text: "May your worries be as short as a winter day and your joys as long as a holiday dinner.",
    tag: "For the whole year",
  },
  {
    text: "Whatever this year brings, may you always have someone who saves you the last piece.",
    tag: "Always",
  },
];

export const romanticWishes = [
  {
    text: "{name}, if I could wrap one thing for you this Christmas, it would be the feeling of being completely, ridiculously loved — and I’d sign the tag with my whole heart.",
    tag: "The big one",
  },
  {
    text: "{name}, you are the reason ordinary days keep turning into little celebrations. Merry Christmas, my favourite person to spoil.",
    tag: "Everyday magic",
  },
  {
    text: "May your Christmas be as warm as your hugs, {name}, and may your New Year hold every quiet, beautiful thing you’ve been secretly hoping for.",
    tag: "A soft wish",
  },
  {
    text: "I don’t need a star to wish on, {name}. Your name does the job just fine.",
    tag: "Short & sincere",
  },
  {
    text: "{name}, my wish for you is simple: soft mornings, full plates, loud laughter, and someone who always saves you the last piece. I volunteer.",
    tag: "The good stuff",
  },
  {
    text: "May every light on your tree remind you how loved you are, {name} — and may I always be one of the reasons.",
    tag: "Lit up",
  },
  {
    text: "For you, {name}: a year of green lights, good news, warm hands, and texts that make you smile at your phone like a fool. I’ll be sending most of them.",
    tag: "For the whole year",
  },
  {
    text: "If you could see yourself the way I do, {name}, you’d never doubt your place in anyone’s life again. You’re easily the best part of mine.",
    tag: "In case you forgot",
  },
  {
    text: "Here’s to you, {name} — the person who makes December feel like a love letter and every other month feel like waiting for December.",
    tag: "A little filmy",
  },
  {
    text: "May your days be merry, your nights be peaceful, and may you never spend a second wondering how loved you are, {name}.",
    tag: "Always",
  },
  {
    text: "{name}, I hope the new year brings you everything you deserve — and a little extra of me, because I’m not going anywhere.",
    tag: "Stubbornly yours",
  },
  {
    text: "Some people make the season brighter. You, {name}, make the whole year feel like Christmas morning.",
    tag: "Fact, not flattery",
  },
  {
    text: "My wish for you, {name}: may your worries be as short as a winter day and your joys as long as a holiday dinner. And may I be at that dinner.",
    tag: "Save me a seat",
  },
  {
    text: "You are my favourite notification, my softest thought, and the best plan I make all week, {name}. Happy Christmas and a very happy New Year.",
    tag: "Modern romance",
  },
];

export const valentineWishes = [
  {
    text: "May every ordinary day feel a little more beautiful because you’re in it, {name}. And may I get to be close enough to notice.",
    tag: "The simple truth",
  },
  {
    text: "{name}, you are my favourite conversation, my safest place, and the person I still look for in every crowded room.",
    tag: "Always you",
  },
  {
    text: "If love had a face, {name}, I think it would look a lot like the smile you tried to hide just now.",
    tag: "Caught you smiling",
  },
  {
    text: "Happy Valentine’s Day, {name}. No grand speeches — just this: life is much sweeter with you in it.",
    tag: "Sweet & sincere",
  },
  {
    text: "{name}, your smile makes my heart happy — and somehow I keep unlocking my phone just to see it again.",
    tag: "My favourite notification",
  },
  {
    text: "May every wish of yours come true, {name} — and may you lovingly tolerate my habit of stealing your fries.",
    tag: "Love, with extra fries",
  },
  {
    text: "A little verse, {name}: every day is wonderful with you near; when you are online and do not reply, even Valentine’s Day feels unclear.",
    tag: "A message, please",
  },
  {
    text: "{name}, you are my favourite love story — and sharing your favourite snack would make the ending even better.",
    tag: "Love and snacks",
  },
];

export const valentineWishShayari = [
  {
    lines: [
      "Dil se tumhare liye bas ek dua —",
      "har subah khushi laaye, har shaam sukoon.",
    ],
    translation: "A little wish for brighter mornings and peaceful evenings.",
  },
  {
    lines: [
      "Tumhari hansi yun hi chamakti rahe,",
      "aur har mushkil tumse thoda door rehti rahe.",
    ],
    translation: "May your smile stay bright and the hard days stay short.",
  },
  {
    lines: [
      "Rab tumhe de khushiyan beshumaar,",
      "aur har din mile ek naya bahana muskuraane ka.",
    ],
    translation: "May every day bring you a fresh reason to smile.",
  },
  {
    lines: [
      "Tum saath ho toh har din khaas lagta hai,",
      "warna Monday bhi Monday hi lagta hai.",
    ],
    translation: "With you, even a Monday gets a little better.",
  },
];

export const bestieClauses = [
  {
    no: "01",
    text: "I’ll show up. For the big things, the boring things, and the 2 a.m. things.",
  },
  {
    no: "02",
    text: "You’ll never have to explain yourself twice. I already get it.",
  },
  {
    no: "03",
    text: "The last bite is negotiable. Everything else, I’d share with you.",
  },
  {
    no: "04",
    text: "Wherever life moves us, you keep a permanent seat in my corner.",
  },
];

export const shayariCategories = [
  {
    id: "romantic",
    label: "Romantic",
    tagline: "ishq-ish, full filmy",
    tone: "rose",
    pieces: [
      {
        lines: [
          "Chaand ko dekhne ki aadat chhod di,",
          "tumse milne ke baad raat bhi tumse jealous hai.",
        ],
        translation: "Even the moon is taking notes now.",
      },
      {
        lines: [
          "Tumhari hansi ek mausam hai —",
          "jab bhi khilti hai, December bhi garmi lagta hai.",
        ],
        translation: "Your laugh could change the weather.",
      },
      {
        lines: [
          "Tum paas ho toh chaand ko dekhne ki zaroorat kya,",
          "meri raaton ka noor tumhari aankhon mein rehta hai.",
        ],
        translation: "You are the night light, basically.",
      },
      {
        lines: [
          "Dil ne kaha thoda sabar rakho,",
          "par tumhari ek “hey” pe poora saal barabar lagta hai.",
        ],
        translation: "One text and my patience clocks out.",
      },
    ],
  },
  {
    id: "cute",
    label: "Cute",
    tagline: "chai, smiles & soft vibes",
    tone: "cute",
    pieces: [
      {
        lines: [
          "Tumhari chai mein extra cheeni,",
          "aur meri subah mein extra tum —",
          "bas itna hi chahiye.",
        ],
        translation: "A simple, extremely specific wish.",
      },
      {
        lines: [
          "Tumhe dekhe bina din shuru hota hai,",
          "par poora nahi lagta.",
        ],
        translation: "A day without you is technically a draft.",
      },
      {
        lines: [
          "Meri favourite jagah woh nahi jahan main jaata hoon,",
          "meri favourite jagah tumhare paas baithna hai.",
        ],
        translation: "Location: wherever you are.",
      },
      {
        lines: [
          "Tumhari awaaz sun ke notification bhi proud feel karta hai,",
          "aur main toh already fan club mein admission le chuka hoon.",
        ],
        translation: "Even your phone knows it is the main character.",
      },
    ],
  },
  {
    id: "wishing",
    label: "Wishing",
    tagline: "duaayein, but make them specific",
    tone: "wish",
    pieces: [
      {
        lines: [
          "Naya saal tumhare naam,",
          "har subah thodi aur roshan,",
          "har raat thodi aur sukoon.",
        ],
        translation: "A whole year, addressed to you.",
      },
      {
        lines: [
          "Rab tumhe woh sab de jo tum chupke se maangte ho,",
          "aur woh bhi jo tum maangne se darte ho.",
        ],
        translation: "Everything, including the secret stuff.",
      },
      {
        lines: [
          "Tumhari har dua qubool ho,",
          "aur us dua mein thoda sa mujhe bhi jagah mil jaaye.",
        ],
        translation: "Selfish? Maybe. Cute? Definitely.",
      },
      {
        lines: [
          "Tumhare naye saal mein itni khushiyan hon",
          "ki purana saal bhi jealous ho jaaye.",
        ],
        translation: "New year, new plot twist.",
      },
    ],
  },
  {
    id: "majak",
    label: "Funny",
    tagline: "roasting, but with love",
    tone: "roast",
    pieces: [
      {
        lines: [
          "Tum kehte ho tum bahut sweet ho,",
          "par chai mein cheeni tumse zyada hai.",
        ],
        translation: "The sugar called. It wants its title back.",
      },
      {
        lines: [
          "Tumhari neend itni gehri hai",
          "ki alarm bhi tumse appointment maangta hai.",
        ],
        translation: "Your alarm has filed for patience leave.",
      },
      {
        lines: [
          "Maine tumhe phool bhejne ka socha,",
          "phir yaad aaya tum unhe bhi khaane bhool jaate ho.",
        ],
        translation: "A bouquet? You would ask for ketchup.",
      },
      {
        lines: [
          "Tumhara “bas 5 minute”",
          "kisi doosre time zone mein complete hota hai.",
        ],
        translation: "Five minutes, but make it a sequel.",
      },
      {
        lines: [
          "Tum kehte ho tumhare paas patience bahut hai,",
          "phir bhi WhatsApp pe “seen” karke so jaate ho.",
        ],
        translation: "Patience: available. Replies: out of stock.",
      },
      {
        lines: [
          "Tumhara “main bas aa raha hoon” kamaal hai,",
          "Google Maps bhi pooche: bhai, aakhir kahaan hai?",
        ],
        translation: "Your “I’m almost there” has its own time zone.",
      },
      {
        lines: [
          "Tum itne cute ho, maan liya humne yaar,",
          "par meri chocolate pe haq nahi hai tumhara!",
        ],
        translation: "You’re adorable, but hands off my chocolate.",
      },
    ],
  },
];

export const loveBubbles = [
  {
    id: "heart-melter",
    kind: "Compliment",
    icon: "heart",
    tone: "rose",
    title: "Certified Heart-Melter",
    text: "Somewhere between your laugh and your “I’m fine” face, you became {recipient}: officially impossible to replace. Them’s the rules.",
  },
  {
    id: "villain-laugh",
    kind: "Tiny dare",
    icon: "sparkles",
    tone: "gold",
    title: "The 10-Second Villain Laugh",
    text: "Do your best villain laugh. Out loud. Right now. The bubbles heard it, and frankly they’re impressed.",
  },
  {
    id: "last-bite",
    kind: "Secret coupon",
    icon: "gift",
    tone: "mint",
    title: "The Last-Bite Clause",
    text: "Redeemable forever: I will hand over the last bite of anything delicious. No questions, no sad eyes, no negotiating.",
  },
  {
    id: "good-luck",
    kind: "Fortune",
    icon: "star",
    tone: "lilac",
    title: "A Suspiciously Specific Fortune",
    text: "A small, unreasonable amount of good luck is headed your way. It looks a lot like a text from me at exactly the right moment.",
  },
  {
    id: "hiding-note",
    kind: "Secret note",
    icon: "heart",
    tone: "rose",
    title: "A Note That Was Hiding",
    text: "You’re the plot twist that made this whole year make sense. Keep this for the days you forget it — I’ll keep reminding you anyway.",
  },
  {
    id: "smile-mission",
    kind: "Mini mission",
    icon: "smile",
    tone: "mint",
    title: "Mission: Make Someone Smile",
    text: "Send someone a completely unnecessary compliment today. Report back with “mission accomplished”, and I’ll act surprised.",
  },
  {
    id: "feel-good",
    kind: "Comfort prescription",
    icon: "moon",
    tone: "lilac",
    title: "The Feel-Good Prescription",
    text: "One comfort movie, one warm drink, zero responsibilities. Doctor’s orders. Side effects may include actually relaxing.",
  },
  {
    id: "specific-wish",
    kind: "Tiny wish",
    icon: "sparkles",
    tone: "gold",
    title: "A Very Specific Wish",
    text: "May your favourite drink always be the perfect temperature, every traffic light turn green, and your phone never dip below 20% when you leave the house.",
  },
  {
    id: "main-character",
    kind: "Tiny dare",
    icon: "star",
    tone: "rose",
    title: "Main Character Moment",
    text: "For the next thirty seconds, the soundtrack is yours. Do a tiny victory dance. The bubbles have agreed to cheer.",
  },
];

export const goldenSurprise = {
  id: "golden-bubble",
  kind: "The golden surprise",
  icon: "gift",
  tone: "gold",
  title: "You Found the Golden Bubble",
  text: "You popped every single one — of course you did. Here’s what the bubbles were guarding all along: I’m really, really glad you exist, {recipient}. Merry Christmas and a very happy New Year. Now come collect that hug in person. — {sender}",
};
