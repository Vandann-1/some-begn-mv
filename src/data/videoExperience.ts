export interface TimedCaption {
  id: string;
  startTime: number;
  endTime: number;
  text: string;
  /** Optional explicit display duration helper for editing/reference */
  displayDurationSeconds?: number;
  /** Short reminder of what is on screen at this timestamp */
  sceneNote?: string;
}

export interface OptionalSoundtrackConfig {
  /**
   * Set enabled: true and provide a licensed/permitted local asset path
   * (e.g. "/audio/anuv-jain-track.mp3") ONLY if that audio asset is uploaded
   * in public/audio/ and the video does not already have important original audio.
   */
  enabled: boolean;
  src?: string;
  label?: string;
}

export interface VideoSceneConfig {
  id: string;
  order: number;
  src: string;
  title: string;
  aspectRatio: string;
  durationSeconds: number;
  /**
   * True when the video already carries meaningful vocals/music/dialogue.
   * Ensures background soundtrack never plays over the video's original audio.
   */
  hasImportantOriginalAudio: boolean;
  openingCaption?: string;
  captions: TimedCaption[];
  endingMessage?: {
    highlight?: string;
    body: string;
    promptLine?: string;
    buttonLabel: string;
  };
  soundtrack?: OptionalSoundtrackConfig;
  isFinalVideo?: boolean;
}

export const VIDEO_EXPERIENCE_HEADER = {
  eyebrow: "Part 2 • Kuch Baatein Dil Se...",
  title: "KUCH BAATEIN DIL SE...",
  subtitle:
    "Ye poori video aur iske saath meri sachchi feelings — jab ready ho tab play karna 🥺❤️",
};

export const FINAL_VIDEO_TRANSITION = {
  lines: [
    "Bas Muskaan...",
    "Is video me shayad sab kuch nahi keh paaya 🥺",
    "Lekin ab kuch aisa hai jo me tujhe dil se kehna chahta hu.",
  ],
  buttonLabel: "EK LAST BAAT...",
};

/**
 * Central editable configuration for Vandan's single full uploaded video
 * and its timestamped realisation messages & emotional emojis.
 */
export const EMOTIONAL_VIDEOS: VideoSceneConfig[] = [
  {
    id: "kuch-baatein-dil-se",
    order: 1,
    src: "/videos/kuch-baatein-dil-se.mp4",
    title: "Kuch Baatein Dil Se...",
    aspectRatio: "478 / 850",
    durationSeconds: 66.95,
    hasImportantOriginalAudio: true,
    openingCaption:
      "Ye video sirf ek clip nahi hai Muskaan...\n\nIske har pal ke saath kuch aisi feelings aur realisations judi hain jo me tujhe dil se batana chahta hu 🥺💔",
    captions: [
      {
        id: "v-c1",
        startTime: 0.4,
        endTime: 5.2,
        displayDurationSeconds: 4.8,
        sceneNote: "Two hands gently holding each other",
        text: "Kaash me pehle samajh paata ki chhoti chhoti baatein bhi kitna hurt kar sakti hain... 🥺💔",
      },
      {
        id: "v-c2",
        startTime: 5.6,
        endTime: 12.2,
        displayDurationSeconds: 6.6,
        sceneNote: "Warm tight hug and cozy rest together",
        text: "Me sirf tera saath nahi chahta tha... me tujhe woh sukoon bhi dena chahta hu jo tu deserve karti hai 😔🤍",
      },
      {
        id: "v-c3",
        startTime: 13.4,
        endTime: 19.2,
        displayDurationSeconds: 5.8,
        sceneNote: "Playful ice cream moment and genuine smile",
        text: "Me chahta hu ki tera smile karna kisi pressure se nahi, balki genuinely khush hone se ho 🥹💗",
      },
      {
        id: "v-c4",
        startTime: 20.0,
        endTime: 27.8,
        displayDurationSeconds: 7.8,
        sceneNote: "She cries overwhelmed and he holds & comforts her gently",
        text: "Jab tu royi aur me samajh nahi paaya... us baat ka aaj bhi dil me bahut afsoos hai 😭💔",
      },
      {
        id: "v-c5",
        startTime: 28.5,
        endTime: 36.8,
        displayDurationSeconds: 8.3,
        sceneNote: "She looks exhausted and he steps in to carry and hold her",
        text: "Me chahta hu ki jab tujhe meri zarurat ho toh tujhe lage ki me sach me sun raha hu 🥺🫶",
      },
      {
        id: "v-c6",
        startTime: 38.4,
        endTime: 45.2,
        displayDurationSeconds: 6.8,
        sceneNote: "Quiet cheek-to-cheek cuddle in warm glow",
        text: "Me tujhe control nahi karna chahta... me tujhe samajhna seekhna chahta hu 😢💞",
      },
      {
        id: "v-c7",
        startTime: 46.2,
        endTime: 53.5,
        displayDurationSeconds: 7.3,
        sceneNote: "Gentle shoulder massage and caring together",
        text: "Care ka matlab sirf poochna nahi hota... teri feelings ko apni feelings jitni importance dena hota hai 🥹❤️",
      },
      {
        id: "v-c8",
        startTime: 54.4,
        endTime: 66.2,
        displayDurationSeconds: 11.8,
        sceneNote: "Walking together hand-in-hand with a small heart between them",
        text: "Ek baat dil se realise hui hai... me apne actions se tujhe hamesha safe feel karwana chahta hu 🥺❤️‍🩹",
      },
    ],
    soundtrack: {
      enabled: false,
      label: "Original video audio preserved",
    },
    isFinalVideo: true,
  },
];
