export const instagramUrl = "https://www.instagram.com/_prriiyoo_/";
/** Dablu's full films. Every video on the page opens this folder. */
export const filmsUrl = "https://drive.google.com/drive/folders/1qwfDewg8gKvVvKgYKkv27Pja8uv7HbrL";
export const phone = { href: "tel:+916370206191", label: "+91 63702 06191" };

export const navLinks = [
  { href: "#top", label: "Dablu" },
  { href: "#about", label: "About" },
  { href: "#process", label: "Process" },
  { href: "#faq", label: "FAQ" },
  { href: "#contact", label: "Contact" },
  { href: "#films", label: "Films" },
  { href: "#works", label: "Works" },
];

/**
 * Every moving image on the page, cut from Dablu's own shoots. Each name maps
 * to /public/film/<name>.mp4 with a matching <name>.jpg poster.
 */
export type FilmName =
  | "hero"
  | "stage"
  | "coffee"
  | "car"
  | "jewel"
  | "drive"
  | "dance"
  | "fire"
  | "aerial"
  | "portrait"
  | "sportscar";

export type Work = {
  film: FilmName;
  title: string;
  kind: string;
  glyph: "star" | "arrow" | "corner" | "discs";
  description: string;
};

export const works: Work[] = [
  {
    film: "stage",
    title: "Live on Stage",
    kind: "Concert film",
    glyph: "star",
    description: "One voice, a wall of blue light and a crowd holding up its phones.",
  },
  {
    film: "coffee",
    title: "Filter Coffee",
    kind: "Product film",
    glyph: "arrow",
    description: "Brass, milk and one long pour. A slow morning ritual, filmed up close.",
  },
  {
    film: "car",
    title: "Open Road",
    kind: "Car film",
    glyph: "corner",
    description: "Badge, headlight, tail light. A car introduced one detail at a time.",
  },
  {
    film: "jewel",
    title: "Summer Light",
    kind: "Jewellery film",
    glyph: "discs",
    description: "A fine pendant, a red backdrop and a smile that carries the frame.",
  },
];

/** Ordered by when each craft matters: before the shoot, on set, on screen. */
export const practice = [
  { when: "Before", title: "Collaboration", film: "dance", text: "Working with directors to bring their vision into focus." },
  { when: "Before", title: "Shot planning", film: "aerial", text: "Knowing the shots before the day starts, so there is room to notice things on set." },
  { when: "On set", title: "Composition", film: "sportscar", text: "Every image gets a point of view. The frame decides what matters and what can wait." },
  { when: "On set", title: "Lighting", film: "portrait", text: "Light sets the atmosphere and draws the eye through a scene." },
  { when: "On set", title: "Camera movement", film: "car", text: "The camera moves when the story asks for it, and stays still when it does not." },
  { when: "On screen", title: "Mood", film: "fire", text: "The feeling a single image can leave behind, long after the cut." },
] satisfies { when: string; title: string; film: FilmName; text: string }[];

export const processSteps = [
  { title: "Listen", text: "A considered frame starts with listening: the brief, the story, and what the director wants people to feel." },
  { title: "Find the frame", text: "Composition and shot planning turn the idea into images with a clear point of view." },
  { title: "Shape the light", text: "Lighting sets the atmosphere on set and draws the eye to where the story is happening." },
  { title: "Move with purpose", text: "Camera movement and close collaboration bring the director’s vision into focus." },
];

export const capabilities = [
  { title: "Commercial films", film: "coffee", text: "Advertisements shot as a freelance cinematographer, from first frame to last." },
  { title: "Camera movement", film: "aerial", text: "Deliberate, paced and steady movement that gives the image space to breathe." },
  { title: "Lighting", film: "fire", text: "Shaping a space with light, shadow and texture until the frame has a mood." },
  { title: "Composition", film: "sportscar", text: "Finding the angle where the whole story fits inside one image." },
] satisfies { title: string; film: FilmName; text: string }[];

export const waysToWork = [
  {
    label: "Commercial",
    title: "Ad films",
    note: "Freelance",
    film: "jewel",
    text: "A cinematographer for your next commercial, focused on the image and the feeling.",
    points: ["Shot planning", "Composition", "Lighting", "Camera movement"],
  },
  {
    label: "Director-led",
    title: "On set",
    note: "With directors",
    film: "dance",
    text: "For directors who already see the film and want someone to help shape it.",
    points: ["Reading the story", "Finding the angle", "Setting the mood", "Shooting on Sony A7 IV"],
  },
  {
    label: "Collaboration",
    title: "New ideas",
    note: "Open to talk",
    film: "stage",
    text: "Creative projects that begin with a thought and need a way of being seen.",
    points: ["Visual storytelling", "Look and atmosphere", "Light and colour", "Building it together"],
  },
] satisfies {
  label: string;
  title: string;
  note: string;
  film: FilmName;
  text: string;
  points: string[];
}[];

export const beliefs = [
  { text: "A frame can do more than show a story. It can make you feel it.", topic: "On feeling" },
  { text: "First, I watched. Then I started to see.", topic: "On learning" },
  { text: "A considered frame starts with listening, then finding the right way to see the story.", topic: "On set" },
  { text: "Make the feeling visible.", topic: "On craft" },
  { text: "Lighting sets the atmosphere and draws the eye through a scene.", topic: "On light" },
];

export const faqs = [
  { q: "What do you shoot?", a: "Commercial films first: cars, jewellery, food and products. I also film concerts, dance and live events, and I am open to creative collaborations." },
  { q: "What camera do you use?", a: "A Sony A7 IV." },
  { q: "How do you work with directors?", a: "I start by listening. From there we plan the shots, shape the light and find the movement that brings the director’s vision into focus." },
  { q: "What are you building towards?", a: "A creative production house focused on commercials and brand films, built around stories." },
];
