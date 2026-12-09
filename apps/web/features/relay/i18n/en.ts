// Source dictionary for RELAY. sk.ts must mirror this shape (enforced by the type).
export const en = {
  meta: {
    title: "RELAY — Your Run. Their Turn.",
    description:
      "Run together, even when you're apart. Pass the digital baton, reach shared running goals, and create memories with your running crew.",
  },
  nav: {
    label: "Main navigation",
    homeLabel: "RELAY home",
    howItWorks: "How it works",
    crews: "Crews",
    join: "Join RELAY",
    language: "Language",
  },
  hero: {
    eyebrow: "The social running experience",
    titleLine1: "Your run.",
    titleLine2: "Their turn.",
    lead: "One baton. Endless runners. A story written together, kilometer by kilometer.",
    primaryCta: "Join RELAY",
    secondaryCta: "See how it works",
  },
  concept: {
    title: "Running is better together.",
    lead: "Your run doesn't have to end at the finish line. Pass the baton to a friend, keep your crew moving, and turn individual runs into a shared adventure.",
    benefits: [
      { title: "A reason to show up.", text: "Someone is waiting for the baton. That's what gets you out the door." },
      { title: "A goal bigger than yourself.", text: "Every kilometer you run counts toward something your whole crew is chasing." },
      { title: "Memories made together.", text: "Each leg adds a moment to a story you'll want to look back on." },
    ],
  },
  howItWorks: {
    title1: "Four steps.",
    title2: "One baton.",
    steps: [
      { title: "Run.", text: "Go for a run. Use your usual running watch or app." },
      { title: "Capture.", text: "Capture a moment worth remembering." },
      { title: "Verify.", text: "Import your activity and verify your relay leg." },
      { title: "Pass.", text: "Choose the next runner. Keep the story alive." },
    ],
  },
  crews: {
    title1: "Your people.",
    title2: "Your pace.",
    title3: "Your story.",
    modes: [
      { title: "Endless relay", text: "Keep the baton moving for as long as possible. Every runner keeps the story alive." },
      {
        title: "Distance relay",
        text: "Choose a shared distance. 100 kilometers, 500 kilometers, or something even bigger. Reach it together, one run at a time.",
      },
    ],
    crewsTitle: "Crews",
    crewsText: "A crew is your running people. Start relays, invite members, and chase shared goals together.",
    anywhere: "Different cities. Different hours. The same baton.",
  },
  memories: {
    title: "More than kilometers.",
    lead: "Every leg leaves a memory. Every handoff adds another chapter. Together, you create a running journal that belongs to your crew.",
  },
  finalCta: {
    title1: "The next run",
    title2: "is yours.",
    lead: "Find your people. Start a relay. Keep the baton moving.",
    primaryCta: "Join RELAY",
    comingSoon: "Coming soon",
    launchNote: "RELAY is launching on iOS and Android.",
    appStore: "App Store",
    googlePlay: "Google Play",
    downloadOn: "Download on the",
    getItOn: "Get it on",
  },
  footer: {
    statement: "A social running experience. One baton, passed between friends.",
    privacy: "Privacy Policy",
    terms: "Terms of Service",
    contact: "Contact",
    instagram: "Instagram",
    copyright: "© {year} RELAY",
  },
  photos: {
    hero: "Three runners silhouetted against the morning sun",
    concept: "A pack of runners on an asphalt road",
    memories1: "A trail runner leaping mid-stride under a blue sky",
    memories2: "A lone runner on top of a sandstone ridge",
    memories3: "Two runners climbing a forest trail",
  },
}

export type RelayDictionary = typeof en
