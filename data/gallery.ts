import { Character, Video } from "@/types";

export const mockCharacters: Character[] = [
  {
    id: 1,
    name: "Super Hero Me",
    template: "Superhero",
    createdAt: "2025-01-07",
  },
  {
    id: 2,
    name: "Anime Style",
    template: "Anime Girl",
    createdAt: "2025-01-06",
  },
  {
    id: 3,
    name: "Robot Avatar",
    template: "Robot",
    createdAt: "2025-01-05",
  },
];

export const mockVideos: Video[] = [
  {
    id: 1,
    name: "Dance Video",
    characterId: 1,
    duration: "5s",
    createdAt: "2025-01-07",
  },
  {
    id: 2,
    name: "Jumping Animation",
    characterId: 2,
    duration: "3s",
    createdAt: "2025-01-06",
  },
];

export const bodyTemplates = [
  "Stickman",
  "Ultraman",
  "Superhero",
  "Anime Boy",
  "Anime Girl",
  "Robot",
  "Animal",
  "Fantasy",
  "Pixel Art",
  "3D Cartoon",
];

export const accessories = [
  "Hat",
  "Glasses",
  "Necklace",
  "Earrings",
  "Crown",
  "Wings",
];

export const bodyColors = [
  "#FF6B6B",
  "#4ECDC4",
  "#45B7D1",
  "#96CEB4",
  "#FFEAA7",
  "#DDA0DD",
  "#98D8C8",
  "#F7DC6F",
];
