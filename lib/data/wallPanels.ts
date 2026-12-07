export interface WallPanel {
  id: string;
  /** Working name — replace with the final product name */
  name: string;
  tone: "Light" | "Natural" | "Mid" | "Dark";
  description: string;
  image: string;
  imageAlt: string;
}

export const WALL_PANELS: WallPanel[] = [
  {
    id: "graphite",
    name: "Graphite",
    tone: "Dark",
    description: "Charcoal stain with silver-lit, wire-brushed grain.",
    image: "/image/wall-panels/panel-charcoal.jpg",
    imageAlt: "Charcoal wall panel with silvered grain",
  },
  {
    id: "mist",
    name: "Mist",
    tone: "Light",
    description: "Soft white wash with a calm, barely-there grain.",
    image: "/image/wall-panels/panel-white.jpg",
    imageAlt: "Soft white wall panel",
  },
  {
    id: "walnut",
    name: "Walnut",
    tone: "Mid",
    description: "Warm chocolate brown with a fine, straight grain.",
    image: "/image/wall-panels/panel-walnut.jpg",
    imageAlt: "Warm brown walnut-tone wall panel",
  },
  {
    id: "driftwood",
    name: "Driftwood",
    tone: "Light",
    description: "Whitewashed and distressed, with dark grain lines showing through.",
    image: "/image/wall-panels/panel-rustic-white.jpg",
    imageAlt: "Distressed white wall panel with dark grain",
  },
  {
    id: "honey",
    name: "Honey",
    tone: "Natural",
    description: "Natural golden wood with lively cathedral grain.",
    image: "/image/wall-panels/panel-natural.jpg",
    imageAlt: "Natural honey-tone wall panel",
  },
  {
    id: "onyx",
    name: "Onyx",
    tone: "Dark",
    description: "Deep smoked black, with grain that shows up in raking light.",
    image: "/image/wall-panels/panel-black.jpg",
    imageAlt: "Deep black wall panel",
  },
];
