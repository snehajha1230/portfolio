/**
 * The journey through Gokuldham, as a sequence of cinematic scenes.
 *
 * Deliberately NOT a 3D camera path. Flat cut-outs moved through real 3D space
 * always give themselves away — you see the card edges, the mismatched
 * perspectives between one generated image and the next, and the seams where
 * two backdrops meet. No amount of position tuning fixes that; it's inherent to
 * standing 2D images in a 3D world.
 *
 * Here every scene is a full-bleed frame that always covers the viewport, so it
 * cannot misalign. Depth comes from parallax between the layers and a slow push
 * on the backdrop — the feeling of moving through a place, without ever
 * exposing that the place is made of pictures.
 */

export type Side = "left" | "right" | "center";

/** Which edge a scene slides in from as it covers the one before it. */
export type Enter = "left" | "right" | "top" | "bottom";

export type PropSpec = {
  src: string;
  side: "left" | "right";
  /** Height as a percentage of the viewport. */
  size: number;
  /** How far it drifts on scroll, relative to the backdrop. Higher = closer. */
  depth: number;
  /** Nudge in from the edge, in percent. Negative crops it off-frame. */
  inset?: number;
  /** What the resident says if you poke at it. Makes the set feel inhabited. */
  quip?: string;
};

export type Stop = {
  id: string;
  label: string;
  /** Short line shown while the scene is on screen. */
  caption: string;
  backdrop: string;
  /**
   * Direction of travel into this scene. Varying it is what stops the journey
   * feeling like one long vertical column — you turn a corner, you climb, you
   * descend.
   */
  enter: Enter;
  character?: {
    idle: string;
    active: string;
    side: Side;
    /** Height as a percentage of the viewport. */
    size: number;
  };
  props: PropSpec[];
  /** Time-of-day wash laid over the scene. */
  tint: string;
  tintOpacity: number;
};

export const STOPS: Stop[] = [
  {
    id: "gate",
    label: "Society Gate",
    caption: "Welcome to Gokuldham",
    backdrop: "/images/env/gate.webp",
    enter: "bottom",
    character: {
      idle: "/images/characters/watchman-sleeping.webp",
      active: "/images/characters/watchman-waving.webp",
      side: "right",
      size: 44,
    },
    props: [
      { src: "/images/props/plant.webp", side: "left", size: 42, depth: 2.4, inset: -6, quip: "In gamlon ko main roz paani deta hoon." },
      { src: "/images/props/plant.webp", side: "right", size: 34, depth: 3.0, inset: -8, quip: "Society ki shobha hai ye. Todiyega mat." },
    ],
    tint: "#3E7CB1",
    tintOpacity: 0.1,
  },
  {
    id: "shop",
    label: "Gada Electronics",
    caption: "About",
    backdrop: "/images/env/shop.webp",
    // Turn left off the lane into the shop.
    enter: "right",
    character: {
      idle: "/images/characters/jethalal-idle.webp",
      active: "/images/characters/jethalal-talking.webp",
      side: "right",
      size: 62,
    },
    props: [
      { src: "/images/props/boxes.webp", side: "left", size: 30, depth: 2.6, inset: -5, quip: "Arre! Ye naya stock hai, haath mat lagaiye!" },
      { src: "/images/props/fan.webp", side: "right", size: 22, depth: 3.2, inset: 2, quip: "Ye fan chalu hai… shayad. Warranty khatam." },
    ],
    tint: "#E8A93A",
    tintOpacity: 0.06,
  },
  {
    id: "class",
    label: "Bhide's Tuition Class",
    caption: "Skills",
    backdrop: "/images/env/classroom.webp",
    // Back across the society the other way.
    enter: "left",
    character: {
      idle: "/images/characters/bhide-idle.webp",
      active: "/images/characters/bhide-pointing.webp",
      side: "left",
      size: 60,
    },
    props: [
      { src: "/images/props/stool.webp", side: "right", size: 26, depth: 2.8, inset: 0, quip: "Us stool par mat baithiye. Wo mera hai." },
    ],
    tint: "#FDF6E9",
    tintOpacity: 0.05,
  },
  {
    id: "den",
    label: "Tapu Sena's Den",
    caption: "Projects",
    backdrop: "/images/env/den.webp",
    // Duck down into the kids' hideout.
    enter: "bottom",
    character: {
      idle: "/images/characters/tapusena-lineup.webp",
      active: "/images/characters/tapusena-cheering.webp",
      side: "center",
      size: 50,
    },
    props: [
      { src: "/images/props/crate.webp", side: "left", size: 30, depth: 2.6, inset: -4, quip: "Isme humara secret saman hai!" },
      { src: "/images/props/cricket.webp", side: "right", size: 32, depth: 3.0, inset: -3, quip: "Isi se Bhide chacha ki khidki tooti thi. Shhh!" },
    ],
    tint: "#C65D2E",
    tintOpacity: 0.09,
  },
  {
    id: "courtyard",
    label: "Society Courtyard",
    caption: "Experience",
    backdrop: "/images/env/courtyard.webp",
    // Rise above the society — the view drops in from overhead.
    enter: "top",
    character: {
      idle: "/images/characters/popatlal-writing.webp",
      active: "/images/characters/popatlal-asking.webp",
      side: "right",
      size: 54,
    },
    props: [],
    tint: "#C65D2E",
    tintOpacity: 0.12,
  },
  {
    id: "hall",
    label: "Community Hall",
    caption: "Contact",
    backdrop: "/images/env/hall.webp",
    // Step in through the side door.
    enter: "right",
    character: {
      idle: "/images/characters/crowd.webp",
      active: "/images/characters/crowd.webp",
      side: "center",
      size: 46,
    },
    props: [
      { src: "/images/props/chair.webp", side: "left", size: 28, depth: 2.8, inset: -6, quip: "Baithiye na! Meeting shuru hone waali hai." },
      { src: "/images/props/garland.webp", side: "right", size: 34, depth: 3.2, inset: -4, quip: "Aaj kuch special hai. Aap aa gaye na!" },
    ],
    tint: "#2B2118",
    tintOpacity: 0.22,
  },
];

/** Scroll runway per scene, as a multiple of the viewport. */
export const SCENE_LENGTH = 2;

/** Scroll runway for the gate sequence that opens the journey. */
export const GATE_LENGTH = 2;

/**
 * Runway for stepping through the gate into the society. Short on purpose —
 * this is a cut, not a chapter break.
 */
export const TRANSITION_LENGTH = 0.7;
