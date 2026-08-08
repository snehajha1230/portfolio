/**
 * What the residents actually say.
 *
 * Written before the code, on purpose. A character who sounds generic is worse
 * than no character — the whole reason for putting people in this portfolio is
 * that they have a point of view about the work.
 *
 * Branching is deliberately shallow: choices change the reply, then rejoin.
 * Deep branching is a content-writing trap that visitors never see.
 */

export type Reveal = "about" | "skills" | "projects" | "experience" | "contact";

export type DialogueNode = {
  text: string;
  /** Up to three replies. Omit to end the conversation. */
  choices?: { label: string; to: string }[];
  /** Opens the matching content panel when this node is reached. */
  reveal?: Reveal;
};

export type Script = {
  speaker: string;
  /** The line on the floating bubble, before you engage. */
  greeting: string;
  /** Prompt on the bubble's button. */
  cue: string;
  start: string;
  nodes: Record<string, DialogueNode>;
};

export const SCRIPTS: Record<string, Script> = {
  gate: {
    speaker: "Watchman",
    greeting: "Kaun hai? … Arre, naya chehra!",
    cue: "Say hello",
    start: "hello",
    nodes: {
      hello: {
        text: "Register mein naam likhna padega. Society ke rules hain. … Aap kisse milne aaye ho?",
        choices: [
          { label: "I'm here to see Sneha's work", to: "work" },
          { label: "Just looking around", to: "looking" },
        ],
      },
      work: {
        text: "Achha achha! Woh toh humari society ki pride hai. Seedha andar jaao — Jethalal bhai ki dukaan pehle padegi. Wo bata denge sab.",
        choices: [{ label: "Thank you!", to: "bye" }],
      },
      looking: {
        text: "Ghoomo ghoomo, koi baat nahi. Bas gate band mat karna, mujhe neend aa rahi hai.",
        choices: [{ label: "Fair enough", to: "bye" }],
      },
      bye: {
        text: "Jaao jaao. Aur haan — chai peekar jaana, warna Daya bhabhi naaraz ho jaayengi.",
      },
    },
  },

  shop: {
    speaker: "Jethalal",
    greeting: "Arre arre arre! Aaiye aaiye!",
    cue: "Talk to Jethalal",
    start: "intro",
    nodes: {
      intro: {
        text: "Gada Electronics mein aapka swagat hai! Yahaan TV bhi banta hai aur logon ki taqdeer bhi. … Aap Sneha ke baare mein poochhne aaye hain na? Main bata deta hoon.",
        choices: [
          { label: "Who is she?", to: "about" },
          { label: "Is she any good?", to: "good" },
        ],
      },
      about: {
        text: "Full-stack developer hai, MAIT se padh rahi hai, aur abhi 108.systems mein intern hai. Next.js, Node, MongoDB — sab sambhaal leti hai. Poora dekhiye:",
        reveal: "about",
        choices: [{ label: "Impressive", to: "proud" }],
      },
      good: {
        text: "Achhi?! Hey Maa Mataji! Mere shop ka billing system usne ek raat mein theek kar diya tha. Ek. Raat. Mein. Khud dekh lijiye:",
        reveal: "about",
        choices: [{ label: "Show me more", to: "proud" }],
      },
      proud: {
        text: "Aage jaaiye — Bhide master ji class mein baithe hain. Wo aapko poori list denge. Bas unse ganit ka sawaal mat poochhna.",
      },
    },
  },

  class: {
    speaker: "Bhide",
    greeting: "Andar aane se pehle chappal bahar.",
    cue: "Attend the class",
    start: "intro",
    nodes: {
      intro: {
        text: "Baithiye. Main Aatmaram Tukaram Bhide, is society ka secretary aur tuition teacher. Discipline sabse pehle. … Aap skills dekhne aaye hain?",
        choices: [
          { label: "Yes, show me the board", to: "skills" },
          { label: "Do you actually rate her?", to: "rate" },
        ],
      },
      skills: {
        text: "Theek hai. Board par sab likha hai — languages, frameworks, databases, ML. Padh lijiye, main intezaar karta hoon.",
        reveal: "skills",
        choices: [{ label: "That's a long list", to: "long" }],
      },
      rate: {
        text: "Main kisi ko aasani se accha nahi kehta. Lekin 500+ DSA problems, aur code jo asli production mein chal raha hai… haan, main rate karta hoon.",
        reveal: "skills",
        choices: [{ label: "High praise", to: "long" }],
      },
      long: {
        text: "Lambi hai kyunki mehnat lambi thi. … Ab jaaiye, Tapu aur uski sena aapko apne projects dikhane ke liye machal rahe hain. Shor bahut karenge, par kaam achha hai.",
      },
    },
  },

  den: {
    speaker: "Tapu Sena",
    greeting: "Ae! Idhar aao, kuch dikhana hai!",
    cue: "See what they built",
    start: "intro",
    nodes: {
      intro: {
        text: "Ye humara adda hai. Yahaan hum plan banate hain. Sneha didi bhi yahin baith kar apne projects sochti thi — aur phir sach mein bana bhi deti thi!",
        choices: [
          { label: "Show me the projects", to: "projects" },
          { label: "Which one's the best?", to: "best" },
        ],
      },
      projects: {
        text: "Dekho dekho! Chaar hain — ek mental wellness wala, ek scam pakadne wala, ek research track karne wala, aur ek open-source jismein 30+ PR merge hue!",
        reveal: "projects",
        choices: [{ label: "These are serious", to: "outro" }],
      },
      best: {
        text: "ELARIA! Usme log apni feelings likh sakte hain, mood track kar sakte hain, aur koi help chahiye toh turant mil jaati hai. Sab dekho:",
        reveal: "projects",
        choices: [{ label: "Show me all of them", to: "outro" }],
      },
      outro: {
        text: "Bola tha na! Ab aage jao — Popatlal chacha courtyard mein khade hain notebook lekar. Unse baat kar lo, warna wo peeche pad jaayenge.",
      },
    },
  },

  courtyard: {
    speaker: "Popatlal",
    greeting: "Ek minute! Ek chhota sa interview?",
    cue: "Give the interview",
    start: "intro",
    nodes: {
      intro: {
        text: "Main Popatlal, Toofan Express ka reporter. Society ki har khabar mere paas aati hai. Aaj ki headline — Sneha ka career. Kuch sawaal?",
        choices: [
          { label: "What's her experience?", to: "experience" },
          { label: "Where did she study?", to: "experience" },
        ],
      },
      experience: {
        text: "Likh raha hoon… 108.systems mein full-stack intern, real-time messaging module poora khud banaya. Padhai MAIT se, CGPA 8.68. Aur hackathons — Google tak pahunchi hai. Poora record:",
        reveal: "experience",
        choices: [{ label: "That's a good story", to: "outro" }],
      },
      outro: {
        text: "Achhi story hai na? Kaash meri bhi koi story hoti… khair. Community hall chaliye, sab wahin aapka intezaar kar rahe hain.",
      },
    },
  },

  hall: {
    speaker: "Gokuldham Society",
    greeting: "Aa gaye! Hum sab wahin intezaar kar rahe the.",
    cue: "Join everyone",
    start: "intro",
    nodes: {
      intro: {
        text: "Poori society jama hai. Aapne poora Gokuldham dekh liya — gate se lekar yahaan tak. Ab aapki baari.",
        choices: [
          { label: "How do I reach her?", to: "contact" },
          { label: "I'd like to work with her", to: "contact" },
        ],
      },
      contact: {
        text: "Bas ek message. Society mein sab ek doosre ka number rakhte hain — aap bhi rakh lijiye.",
        reveal: "contact",
        choices: [{ label: "Thank you, everyone", to: "outro" }],
      },
      outro: {
        text: "Aate rahiyega. Gokuldham ka darwaza hamesha khula hai. … Aur haan, jaate waqt gate band kar dijiyega — watchman phir so gaya hoga.",
      },
    },
  },
};
