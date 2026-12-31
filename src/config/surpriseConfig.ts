export interface TimelineItem {
  id: string;
  dateLabel: string;
  text: string;
  emoji: string;
  accent: 'lavender' | 'blush' | 'champagne';
  isFuturePlan?: boolean;
}

export interface LittleThingItem {
  id: string;
  title: string;
  description: string;
  icon: 'messages' | 'sparkles' | 'smile' | 'heart';
  accent: 'lavender' | 'blush' | 'champagne' | 'mixed';
  tilt: string;
}

export interface QuizOption {
  id: 'A' | 'B' | 'C' | 'D';
  label: string;
  allowsCustomText?: boolean;
}

export interface QuizQuestion {
  id: number;
  tag: 'Funny' | 'Genuine' | 'Special';
  question: string;
  options: QuizOption[];
  customPlaceholder?: string;
}

export const SURPRISE_CONFIG = {
  // Core personalization — edit these values anytime!
  myName: 'Syed Zaid Ali',
  herName: 'Afreen',
  herNickname: 'Dr. Feenu PT',
  herDegree: 'Bachelor in Physiotherapy',
  friendshipStarted: 'April 2026',
  plannedMeetingDate: '5 January 2027',
  plannedMeetingDay: '05',
  plannedMeetingMonth: 'JANUARY',
  plannedMeetingYear: '2027',
  platform: 'Snapchat',
  year: 2027,
  storageKey: 'new-year-2027-afreen-progress-v1',

  // Section 1: Welcome
  welcome: {
    badge: 'For Afreen · aka Dr. Feenu PT ✨',
    heading: 'Hey You! 👀',
    subheading:
      'Before 2027 officially begins, I have something small but special for you...',
    buttonLabel: 'Open Your Surprise 💌',
    resumeLabel: 'Continue your surprise ↓',
    warning:
      'Warning: This website may cause random smiles, unexpected laughter, and a little emotional damage. 😂',
  },

  // Section 2: Our Unexpected Story
  story: {
    eyebrow: 'Chapter 01 · How It Started',
    heading: 'Who knew one random Snap could lead to this?',
    timeline: [
      {
        id: 'april-2026',
        dateLabel: 'April 2026',
        text: 'It all started with one random Snap on Snapchat. No big plan, no expectations. Just a random snap.',
        emoji: '👻',
        accent: 'champagne',
      },
      {
        id: 'after-that',
        dateLabel: 'After that',
        text: 'Slowly, random conversations turned into sharing little details of our day, random thoughts, jokes, and small moments.',
        emoji: '💬',
        accent: 'lavender',
      },
      {
        id: 'somewhere',
        dateLabel: 'Somewhere along the way',
        text: 'Strangers became familiar, conversations became a habit, and a random Snapchat connection became a genuinely nice friendship.',
        emoji: '✨',
        accent: 'blush',
      },
      {
        id: 'dec-2026',
        dateLabel: 'December 2026',
        text: 'And here we are, entering another year, still sharing those little random updates.',
        emoji: '🌙',
        accent: 'lavender',
      },
      {
        id: 'jan-2027',
        dateLabel: 'January 5, 2027',
        text: 'Maybe our first real-life meeting? 👀',
        emoji: '🗓️',
        accent: 'champagne',
        isFuturePlan: true,
      },
    ] as TimelineItem[],
    calendarCard: {
      stamp: 'PLAN · IF ALL GOES WELL',
      day: '05',
      monthYear: 'JANUARY 2027',
      line: 'From Snapchat conversations to a possible real-life hello.',
      caption: "Let's see if this Snapchat friendship passes the real-life test. 😂",
    },
  },

  // Section 3: Little Things Matter
  littleThings: {
    eyebrow: 'Chapter 02 · The Small Stuff',
    heading: 'Some things are small, but they make a difference.',
    cards: [
      {
        id: 'conversations',
        title: 'Random Conversations',
        description:
          'Those conversations that start with absolutely nothing and somehow become interesting.',
        icon: 'messages',
        accent: 'lavender',
        tilt: 'md:-rotate-1',
      },
      {
        id: 'updates',
        title: 'Little Updates',
        description:
          'Sharing small details about the day, even when there is nothing special happening.',
        icon: 'sparkles',
        accent: 'blush',
        tilt: 'md:rotate-1',
      },
      {
        id: 'smiles',
        title: 'Random Smiles',
        description:
          'Sometimes a simple message can make an ordinary day a little better.',
        icon: 'smile',
        accent: 'champagne',
        tilt: 'md:rotate-1',
      },
      {
        id: 'friendship',
        title: 'Unexpected Friendship',
        description:
          "Some connections don't need a big introduction. They just happen.",
        icon: 'heart',
        accent: 'mixed',
        tilt: 'md:-rotate-1',
      },
    ] as LittleThingItem[],
    playfulNote:
      'Not every friendship needs a dramatic story. Sometimes a random Snap is enough. 😂',
  },

  // Section 4: Five Questions For You
  quiz: {
    eyebrow: 'Chapter 03 · Quick Fun Check',
    heading: "Okay, now it's your turn! 😌",
    subtitle: "Let's see how honestly you answer these five questions.",
    questions: [
      {
        id: 1,
        tag: 'Funny',
        question: 'Be honest, how would you describe our conversations?',
        options: [
          { id: 'A', label: 'Randomness at its peak 😂' },
          { id: 'B', label: 'Sometimes sensible, mostly nonsense.' },
          { id: 'C', label: 'Daily entertainment package.' },
          { id: 'D', label: 'All of the above!' },
        ],
      },
      {
        id: 2,
        tag: 'Funny',
        question: 'If we finally meet on 5 January, what is most likely to happen?',
        options: [
          { id: 'A', label: 'Both will be awkward for the first 5 minutes.' },
          { id: 'B', label: "We'll talk like we've known each other forever." },
          { id: 'C', label: "We'll laugh at something completely stupid." },
          { id: 'D', label: 'All three are possible. 😂' },
        ],
      },
      {
        id: 3,
        tag: 'Genuine',
        question: "What's one thing you genuinely want to achieve in 2027?",
        options: [
          { id: 'A', label: 'Career or academic success.' },
          { id: 'B', label: 'Personal growth and confidence.' },
          { id: 'C', label: 'Happiness, peace, and good health.' },
          {
            id: 'D',
            label: 'Something completely different.',
            allowsCustomText: true,
          },
        ],
        customPlaceholder: 'Tell me what you have in mind for 2027...',
      },
      {
        id: 4,
        tag: 'Genuine',
        question: 'What is one thing you want more of in your life this year?',
        options: [
          { id: 'A', label: 'Happiness and peace.' },
          { id: 'B', label: 'Success and opportunities.' },
          { id: 'C', label: 'Good people and genuine connections.' },
          { id: 'D', label: 'More adventures and beautiful memories.' },
        ],
      },
      {
        id: 5,
        tag: 'Special',
        question: 'One last question... Should we make our 5 January meeting happen?',
        options: [
          { id: 'A', label: 'Obviously YES! ❤️' },
          { id: 'B', label: "Let's make a plan." },
          { id: 'C', label: "Maybe... let's see. 👀" },
          { id: 'D', label: 'First, let me think about it. 😂' },
        ],
      },
    ] as QuizQuestion[],
    completionMessage:
      'Okay! Your answers have officially been recorded in this little New Year adventure. 😌',
    completionButton: 'See Your Special Message ❤️',
  },

  // Section 5: New Year Wishes & Duas
  wishes: {
    eyebrow: 'Chapter 04 · From The Heart',
    heading: 'My Little Wishes for You in 2027 ✨',
    salutation: 'Dear Afreen (Dr. Feenu PT),',
    paragraphs: [
      'Before this year begins, I genuinely want to wish you a beautiful 2027.',
      'May Allah bless you with everything your heart is working towards.',
      'May Allah make your difficult paths easier, turn your efforts into success, and open doors of opportunities you never imagined.',
      'May you achieve your career goals, fulfil your dreams, make your family proud, and become the person you always wish to be.',
      'May Allah protect you from sadness, negativity, disappointment, and everything that takes away your peace.',
      'May your days be filled with happiness, your heart with peace, your life with barakah, and your journey with beautiful experiences.',
      'Whenever things get difficult, may Allah give you the strength to keep going and the patience to trust His timing.',
      'And most importantly, never stop believing in yourself.',
      'You deserve a year full of growth, happiness, success, and countless reasons to smile.',
    ],
    closing: 'Ameen. 🤍',
    postscript:
      'P.S. Always cheering for future Dr. Feenu PT — may your Bachelor in Physiotherapy journey be smooth, bright, and full of proud moments! 🤍',
    afterNote:
      'One thing I hope for this year: May we create some beautiful memories beyond Snapchat screens too. 😂',
  },

  // Section 6: The Special Date
  specialDate: {
    eyebrow: 'Chapter 05 · Save This Maybe',
    heading: 'One Date to Remember? 👀',
    day: '05',
    month: 'JANUARY',
    year: '2027',
    tag: 'Tentative plan · zero pressure',
    paragraphs: [
      'From a random Snap in April to possibly meeting in real life in January.',
      'Who would have thought?',
      'No pressure, no expectations. Just hoping that if everything works out, we finally get to say hello in person.',
      'And yes, I hope the real-life conversation is as random as our Snapchat conversations. 😂',
    ],
    buttonLabel: "Let's Make It Happen ✨",
    manifestedText: 'Manifesting a beautiful beginning to 2027! 🤍',
  },

  // Section 7: Final Screen
  finale: {
    heading: 'Happy New Year 2027! 🎆',
    subheading:
      'Keep smiling, keep growing, keep believing, and never stop chasing your dreams.',
    paragraphs: [
      'Thank you for being one of those unexpected connections that made 2026 a little more interesting.',
      'May 2027 be kinder, brighter, happier, and full of beautiful surprises for you.',
      'Stay blessed. Stay happy.',
      "And don't forget... 5 January! 😂❤️",
    ],
    signatureLead: 'With lots of good wishes,',
    signatureName: 'Your Snapchat Bestie ✨',
    signatureSub: '— Syed Zaid Ali',
    replayLabel: 'Experience Again ↻',
  },
} as const;
