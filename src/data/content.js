export const MAIN_BG = "/main-bg.jpg";
export const MESSAGE_BG = "/message-bg.jpg";

export const HIDDEN_MESSAGE = `Hello my dear Pookie,
Happy Birthday, my love! ❤️❤️❤️❤️❤️❤️❤️
So, you're 27 now, huh?!!!!!!!!!!!!!!!!
This is our third birthday together! 🫣 Remember, on your first birthday, we started chatting for the first time? For your second birthday, we celebrated in Bangalore, but the next day you went back to Kolkata. But now it's the third—turung turung! 🥳🥳🥳🥳🥳🥳
Sadly, we can't celebrate together, but we'll make it happen one day for sure. Just being able to spend at least a few hours together would be amazing. 👀👀
I thank God for making you so beautiful and for bringing you into my life. You are the person who makes me feel special every moment, just as I tried to make others feel before you came into my life. You bring colour to my world, and you're truly the best. You are the rainbow of my life, my butter-half.
I do have some complaints because you don't always show your care and love through our chats. But I know you love me deeply, so it's okay. Every time I'm out with you, you show me love and make me feel special every second. I love you, meri jaan. 🥹❤️
Happy Birthday to the most beautiful man I have ever met in my life. I love you, and I miss you always. 😭`;

export const HEART_RIDDLES = [
  {
    id: "nickname",
    prompt: "Secret heart #1 — What is the sweetest nickname I gave you?",
    hint: "You hear it when I'm being extra soft…",
    answers: ["pookie", "pookiee", "pooki", "pookiie"],
  },
  {
    id: "date",
    prompt: "Secret heart #2 — Do you remember my last menstruation date?",
    hint: "You should remember this bruh!!!",
    answers: ["07-06-2026", "7-6-2026", "07/06/2026", "7/6/2026"],
  },
];

/** @typedef {{ id: string, section: string, type: 'text'|'mcq'|'reorder', prompt: string, hint?: string, answers?: string[], options?: string[], correctOrder?: string[] }} Challenge */

/** @type {Challenge[]} */
export const CHALLENGES = [
  // —— 7 Memory ——
  {
    id: "m1",
    section: "Memory",
    type: "text",
    prompt: "Our first meet-up?",
    answers: ["office", "RR"],
  },
  {
    id: "m2",
    section: "Memory",
    type: "text",
    prompt: "what was your reaction when you first saw me?",
    answers: ["I was shocked", "mesmerized", "glad to see you", "gulugulu in my stomach", "buterflies in stomach", "butterflies in my stomach", "butterflies in my tummy", "gulugulu in my tummy"],
  },
  {
    id: "m3",
    section: "Memory",
    type: "text",
    prompt: "Where did I text you first?",
    answers: ["G-mail", "gmail"],
  },
  {
    id: "m4",
    section: "Memory",
    type: "text",
    prompt: "When and where did you propose to me?",
    answers: ["1 october 2024, 240 bus", "october 1 2024, 240 bus", "oct 1 2024, 240 bus", "01-10-2024, 240 bus", "1/10/2024, 240 bus", "01/10/2024, 240 bus"],
  },
  {
    id: "m5",
    section: "Memory",
    type: "text",
    prompt: "When was our first kiss?",
    answers: ["27 october 2024", "october 27 2024", "27-10-2024", "27/10/2024"],
  },
  {
    id: "m6",
    section: "Memory",
    type: "text",
    prompt: "When did you took off my clohes for the first time?",
    answers: ["30 January 2026", "30-01-2026", "30/01/2026"],
  },
  {
    id: "m7",
    section: "Memory",
    type: "text",
    prompt: "where did we most hang out till now?",
    answers: ["ca math", "mico", "mico layout park", "bangalore", "Vega City"],
  },

  // —— 7 Quiz (hard GK) ——
  {
    id: "q1",
    section: "Quiz",
    type: "mcq",
    prompt: "Which particle is responsible for mediating the strong nuclear force?",
    options: ["Photon", "Gluon", "W boson", "Graviton"],
    answers: ["gluon"],
  },
  {
    id: "q2",
    section: "Quiz",
    type: "mcq",
    prompt: "In which year did the Byzantine Empire officially fall with the capture of Constantinople?",
    options: ["1204", "1453", "1492", "1517"],
    answers: ["1453"],
  },
  {
    id: "q3",
    section: "Quiz",
    type: "mcq",
    prompt: "Which algorithm family achieves O(n log n) comparison-based sorting in the worst case?",
    options: ["Bubble sort", "Merge sort", "Counting sort", "Bogo sort"],
    answers: ["merge sort"],
  },
  {
    id: "q4",
    section: "Quiz",
    type: "mcq",
    prompt: "Which philosopher wrote 'Being and Time' (Sein und Zeit)?",
    options: ["Hegel", "Heidegger", "Husserl", "Sartre"],
    answers: ["heidegger"],
  },
  {
    id: "q5",
    section: "Quiz",
    type: "mcq",
    prompt: "The Riemann Hypothesis concerns the non-trivial zeros of which function?",
    options: ["Zeta function", "Gamma function", "Theta function", "Dedekind eta"],
    answers: ["zeta function"],
  },
  {
    id: "q6",
    section: "Quiz",
    type: "mcq",
    prompt: "Which treaty ended the War of the Spanish Succession?",
    options: ["Treaty of Utrecht", "Treaty of Westphalia", "Treaty of Tordesillas", "Treaty of Paris 1763"],
    answers: ["treaty of utrecht", "utrecht"],
  },
  {
    id: "q7",
    section: "Quiz",
    type: "mcq",
    prompt: "What is the capital of Mongolia?",
    options: ["Ulaanbaatar", "Astana", "Bishkek", "Dushanbe"],
    answers: ["ulaanbaatar", "ulan bator"],
  },

  // —— 7 Riddles (our story) ——
  {
    id: "r1",
    section: "Riddle",
    type: "text",
    prompt:
      "A place with short memories but special.",
    answers: ["Hyderabad", "hyderabad"],
  },
  {
    id: "r2",
    section: "Riddle",
    type: "text",
    prompt:
      "We opened our old wounds together. (number only)",
    answers: ["29", "29th"],
  },
  {
    id: "r3",
    section: "Riddle",
    type: "text",
    prompt:
      "We had our first special moment on?",
    answers: ["Bus", "bus"],
  },
  {
    id: "r4",
    section: "Riddle",
    type: "text",
    prompt:
      "Our first proper date was early November; two days later we had romantic moments in the same place as the first kiss. What kind of place? (one word)",
    answers: ["car"],
  },
  {
    id: "r5",
    section: "Riddle",
    type: "text",
    prompt:
      "I call you Kuchupuchu, cutiepie, janu… You call me one short word too. What do you call me?",
    answers: ["babe", "baby"],
  },
  {
    id: "r6",
    section: "Riddle",
    type: "mcq",
    prompt: "What is your fvrt moment with me?",
    options: ["car seat", "bed", "park", "bus", "everywhere"],
    answers: ["everywhere", "bed", "bus"],
  },
  {
    id: "r7",
    section: "Riddle",
    type: "text",
    prompt:
      "We're opposites like North and South in almost everything—except one thing ?",
    answers: ["thoughts", "love", "intimacy"],
  },

  // —— 6 Games (logic / word) ——
  {
    id: "g1",
    section: "Game",
    type: "text",
    prompt: "Unscramble our Bangalore habit (three words): TUOH GNA HGIEVNE YREVE",
    answers: ["every evening hangout", "every evening hang out", "hang out every evening"],
  },
  {
    id: "g2",
    section: "Game",
    type: "text",
    prompt: "Anagram: Which artist fits one of your favorites?",
    answers: ["travis", "Mr. Kitty"],
  },
  {
    id: "g3",
    section: "Game",
    type: "text",
    prompt:
      "Logic: We met office → WhatsApp → proposal → kiss → date. How many full months passed from office meet to first kiss? (number)",
    answers: ["5"],
  },
  {
    id: "g4",
    section: "Game",
    type: "reorder",
    prompt: "Put our migration in order (tap to select next):",
    correctOrder: ["I quit my job", "You quit your job", "I moved to Bangalore", "You followed to Bangalore"],
    options: ["I quit my job", "You quit your job", "I moved to Bangalore", "You followed to Bangalore", "We moved to Kolkata"],
  },
  {
    id: "g5",
    section: "Game",
    type: "text",
    prompt:
      "Word ladder: Start KOLKATA, change one letter at a time to reach a city we moved to?",
    answers: ["bengaluru"],
  },
  {
    id: "g6",
    section: "Game",
    type: "text",
    prompt:
      "Cipher (A=1): 11-21-3-8-21-16-21-3-8-21 decodes to your nickname. Type it.",
    answers: ["kuchupuchu"],
  },
];

export const SECTION_ORDER = ["Quiz", "Memory", "Riddle", "Game"];

export function normalizeAnswer(value) {
  return value
    .trim()
    .toLowerCase()
    .replace(/\s+/g, " ")
    .replace(/[.,!?']/g, "");
}

export function checkTextAnswer(input, accepted) {
  const n = normalizeAnswer(input);
  return accepted.some((a) => {
    const target = normalizeAnswer(a);
    return n === target || n.includes(target) || target.includes(n);
  });
}

export function checkMcqAnswer(choice, accepted) {
  return checkTextAnswer(choice, accepted);
}
