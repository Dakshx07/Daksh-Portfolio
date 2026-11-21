export interface ExtraProject {
  id: string;
  name: string;
  url: string;
  tagline: string;
  description: string;
  image: string;
  repo?: string;
  badge?: string;
  icon?: string;
}

export const EXTRA_PROJECTS: ExtraProject[] = [
  {
    id: "mosby-file",
    name: "Mosby File",
    url: "https://mosby-file.vercel.app/",
    tagline: "American Modernism Architecture Archive",
    description:
      "An interactive document archive & digital filing cabinet exploring 20th-century American architects with animated physical folder stacks.",
    image: "/assets/images/projects/MosbyFile.jpg",
    badge: "Interactive Folder Stack",
    icon: "📂",
  },
  {
    id: "plume",
    name: "Plume",
    url: "https://github.com/Dakshx07/Plume",
    repo: "Dakshx07/Plume",
    tagline: "macOS Voice OS & In-Place AI Editing Engine",
    description:
      "Lightning-fast native macOS voice dictation and in-place text transformation engine with on-device Metal acceleration and Flow the Bot companion.",
    image: "/assets/images/projects/PlumePill.png",
    badge: "Swift · Metal · whisper.cpp",
    icon: "🪶",
  },
];
