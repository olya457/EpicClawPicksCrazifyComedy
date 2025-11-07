export type DeckTask = { task: string; topic: string };
export type DeckCategory = {
  id: 'storytime' | 'oneliners' | 'roast' | 'whatif' | 'parody';
  title: string;

  image: any;
  items: DeckTask[];
};

const IMG_STORY = require('../assets/Fiascos.png');
const IMG_ONE   = require('../assets/Zingers.png');
const IMG_ROAST = require('../assets/Relay.png');
const IMG_WHAT  = require('../assets/Absurdities.png');
const IMG_PAROD = require('../assets/Pitch.png');

export const comedyDeck: DeckCategory[] = [
  {
    id: 'storytime',
    title: 'Storytime Fiascos',
    image: IMG_STORY,
    items: [
      { task: 'Tell a short disaster story with a surprise ending.', topic: 'First day at the gym.' },
      { task: 'Do a 3-beat story (setup → worse → ridiculous).', topic: 'Cooking a “simple” dinner.' },
      { task: 'Confess a tiny mistake like it’s a crime thriller.', topic: 'Sending a message to the wrong chat.' },
      { task: 'Tell it like a nature documentary.', topic: 'Roommate vs. the fridge ecosystem.' },
      { task: 'Build tension, then undercut it.', topic: 'Meeting the neighbor’s “friendly” dog.' },
      { task: 'Use the rule of three.', topic: 'Traveling with budget airlines.' },
      { task: 'End with a callback to the first sentence.', topic: 'The “perfect” morning routine.' },
      { task: 'Tell it as if you’re an eyewitness on the news.', topic: 'The laundry shrinking incident.' },
    ]
  },
  {
    id: 'oneliners',
    title: 'One-Liner Zingers',
    image: IMG_ONE,
    items: [
      { task: 'Write three one-liners; pause after each.', topic: 'Coffee addiction.' },
      { task: 'Do five rapid puns.', topic: 'Fruits in the supermarket.' },
      { task: 'One sentence, double meaning.', topic: 'Online dating bios.' },
      { task: 'Three sarcastic “motivational quotes.”', topic: 'Monday productivity.' },
      { task: 'Two short misdirections (set up → flip).', topic: 'Tech support calls.' },
      { task: 'Three “If X were honest…” lines.', topic: 'Fitness influencers.' },
      { task: 'Three “I knew I was old when…” lines.', topic: 'New slang.' },
      { task: 'Three “I’m not saying X, but…” burns.', topic: 'Public transport etiquette.' },
    ]
  },
  {
    id: 'roast',
    title: 'Roast Relay',
    image: IMG_ROAST,
    items: [
      { task: 'Gentle roast, then quick compliment.', topic: 'The group’s fashion choices.' },
      { task: 'Roast an object like it’s a rival.', topic: 'That ancient phone.' },
      { task: 'Roast a situation, not a person.', topic: 'Office birthday parties.' },
      { task: 'Roast a trend, then admit you do it too.', topic: 'Wellness hacks.' },
      { task: '“If this chair could talk…” roast.', topic: 'Your posture.' },
      { task: 'Roast like a sports commentator.', topic: 'Grocery self-checkout chaos.' },
      { task: 'Roast your past self, kindly.', topic: 'Teen hairstyle choices.' },
      { task: 'Roast a fictional villain as your life coach.', topic: 'Procrastination.' },
    ]
  },
  {
    id: 'whatif',
    title: 'What-If Absurdities',
    image: IMG_WHAT,
    items: [
      { task: 'Pitch a “scientific” theory with fake confidence.', topic: 'Why socks disappear in washers.' },
      { task: 'Imagine a law that clearly you wrote.', topic: 'Banning small talk.' },
      { task: 'Alternate universe riff.', topic: 'Cats running customer service.' },
      { task: 'Over-serious TED talk about something dumb.', topic: 'The correct way to eat chips.' },
      { task: 'If objects had group chats.', topic: 'Keys, wallet, phone.' },
      { task: 'Conspiracy parody.', topic: 'Elevators choosing our fate.' },
      { task: '“Breaking news” chaos.', topic: 'The toaster uprising.' },
      { task: 'Children’s story tone for adults.', topic: 'Grown-up bedtime struggles.' },
    ]
  },
  {
    id: 'parody',
    title: 'Parody Pitch',
    image: IMG_PAROD,
    items: [
      { task: 'Fake ad with an absurd benefit.', topic: 'A pen that writes your excuses.' },
      { task: 'Movie trailer voice.', topic: 'Cleaning your room, epic edition.' },
      { task: 'Influencer unboxing gone wrong.', topic: 'Mystery subscription box.' },
      { task: 'Cooking show spoof.', topic: 'Instant noodles gourmet.' },
      { task: 'Fitness coach parody.', topic: '5-second workout plan.' },
      { task: 'Tech keynote parody.', topic: 'A charger that judges you.' },
      { task: 'Travel vlogger style.', topic: 'Exotic journey to… the couch.' },
      { task: 'Tutorial that escalates.', topic: 'How to fold a fitted sheet (badly).' },
    ]
  },
];

export const pickRandomCategory = () =>
  comedyDeck[Math.floor(Math.random() * comedyDeck.length)];

export const pickRandomTask = (cat: DeckCategory) =>
  cat.items[Math.floor(Math.random() * cat.items.length)];
