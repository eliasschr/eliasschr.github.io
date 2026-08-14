export type Project = {
  slug: string;
  name: string;
  claim: string;
  description: string;
  year: string;
  status: string;
  featured: boolean;
  role?: string;
  platform?: string;
  technologies: string[];
  heroImage?: string;
  images: string[];
  githubUrl?: string;
  websiteUrl?: string;
  appStoreUrl?: string;
  color?: string;
  sections: {
    eyebrow: string;
    title: string;
    text?: string;
    image?: string;
    imageTone?: "dark" | "light" | "neutral";
  }[];
};

export const projects: Project[] = [
  {
<<<<<<< Updated upstream
    slug: "fortissify",
    name: "Fortissify",
    claim: "Open Source Music Library Management",
    description:
      "An Open Source Project for managing your music libraries, offering features I've been searching for for a long time.",
    year: "2026",
    status: "In progress",
    featured: true,
    platform: "Desktop Application",
    technologies: ["Qt 6 Widgets", "CMake", "SQLite"],
    websiteUrl: "https://fortissify.com",
    githubUrl: "https://github.com/eliasschr/Fortissify",
    color: "#d9d7cf",
    heroImage: "/images/work/Fortissify/Dashboard.png",
    images: [
      "/images/work/Fortissify/Dashboard.png",
      "/images/work/Fortissify/Library Albums View.png",
      "/images/work/Fortissify/MatchingResults.png",
    ],
    sections: [
      {
        eyebrow: "Library",
        title: "Local music library browsing",
        text:
          "Tracks, albums, artists, and playlists can be scanned and browsed locally.",
        image: "/images/work/Fortissify/Library Albums View.png",
        imageTone: "dark",
      },
      {
        eyebrow: "Matching",
        title: "CSV import and review",
        text:
          "Streaming CSV exports can be matched against the local library, reviewed manually, and exported as actionable playlists.",
        image: "/images/work/Fortissify/MatchingResults.png",
        imageTone: "neutral",
      },
    ],
  },
  {
    slug: "timeyourlife",
    name: "TimeYourLife",
    claim: "Keep Track of Time, become more efficient",
    description: "Time tracking with timer, project timer, overview, entries, projects, and Pomodoro views.",
    year: "2025",
=======
<<<<<<< Updated upstream
    name: "StreamBridge",
    description: "Tuneffy-style music library app concept focused on syncing and organizing multi-source collections.",
    techStack: ["Swift", "SwiftUI", "Music APIs"],
    status: "Active",
    githubUrl: "https://github.com/eliasschr/streambridge",
    featured: true
  },
  {
    name: "Kniffly",
    description: "FiveKind/Kniffel-style dice game app with modern iOS UI and polished gameplay flow.",
    techStack: ["Swift", "SwiftUI", "Game Logic"],
    status: "Active",
    githubUrl: "https://github.com/eliasschr/kniffly",
    featured: true
=======
    slug: "fortissify",
    name: "Fortissify",
    claim: "Open Source Music Library Management",
    description:
      "An open-source project for managing your music libraries, offering features I've been searching for for a long time.",
    year: "2026",
    status: "In progress",
    featured: true,
    platform: "Desktop Application",
    technologies: ["Qt 6 Widgets", "CMake", "SQLite"],
    websiteUrl: "https://fortissify.com",
    githubUrl: "https://github.com/eliasschr/Fortissify",
    color: "#d9d7cf",
    heroImage: "/images/work/Fortissify/Dashboard.png",
    images: [
      "/images/work/Fortissify/Dashboard.png",
      "/images/work/Fortissify/Library Albums View.png",
      "/images/work/Fortissify/MatchingResults.png",
    ],
    sections: [
      {
        eyebrow: "Library",
        title: "Local music library browsing",
        text:
          "Tracks, albums, artists, and playlists can be scanned and browsed locally.",
        image: "/images/work/Fortissify/Library Albums View.png",
        imageTone: "dark",
      },
      {
        eyebrow: "Matching",
        title: "CSV import and review",
        text:
          "Streaming CSV exports can be matched against the local library, reviewed manually, and exported as actionable playlists.",
        image: "/images/work/Fortissify/MatchingResults.png",
        imageTone: "neutral",
      },
    ],
  },
  {
    slug: "timeyourlife",
    name: "TimeYourLife",
    claim: "Keep track of time, become more efficient.",
    description: "Time tracking with timer, project timer, overview, entries, projects, and Pomodoro views.",
    year: "2025",
    status: "Prototype",
    featured: true,
    platform: "Mobile App",
    technologies: [],
    color: "#c8c8c2",
    heroImage: "/images/work/TimeYourLife/TimeYourLife_Timer_quer_light.PNG",
    images: [
      "/images/work/TimeYourLife/TimeYourLife_Timer_quer_light.PNG",
      "/images/work/TimeYourLife/TimeYourLife_Uebersicht_light.PNG",
      "/images/work/TimeYourLife/TimeYourLife_ProjektTimer_dark.PNG",
    ],
    sections: [
      {
        eyebrow: "Overview",
        title: "Overview",
        text: "TimeYourLife overview screen.",
        image: "/images/work/TimeYourLife/TimeYourLife_Uebersicht_light.PNG",
        imageTone: "neutral",
      },
      {
        eyebrow: "Timer",
        title: "Pomodoro Timer",
        text: "TimeYourLife Pomodoro timer screen.",
        image: "/images/work/TimeYourLife/TimeYourLife_PomoTimer_dark.PNG",
        imageTone: "light",
      },
    ],
  },
  {
    slug: "kniffly",
    name: "Kniffly",
    claim: "Your all-in-one collection of dice games, right on your phone.",
    description:
      "A Flutter-first app for dice games. FiveKind is the official name for the former Kniffel mode.",
    year: "2026",
    status: "In development",
    featured: true,
    platform: "Mobile App",
    technologies: ["Flutter"],
    githubUrl: "https://github.com/eliasschr/Kniffly",
    color: "#e4e1d8",
    heroImage: "/images/work/Kniffly/KnifflyAppIcon-iOS-Default-1024x1024@3x.png",
    images: ["/images/work/Kniffly/KnifflyAppIcon-iOS-Default-1024x1024@3x.png"],
    sections: [
      {
        eyebrow: "App",
        title: "Dice games",
        text:
          "The current Flutter app includes the app shell, home screen, FiveKind placeholder, Color Cross placeholder, settings placeholder, and theme foundation.",
        image: "/images/work/Kniffly/KnifflyAppIcon-iOS-Default-1024x1024@3x.png",
        imageTone: "dark",
      },
    ],
>>>>>>> Stashed changes
  },
  {
    name: "Companion Satellite",
    description: "iOS companion app experiment for glanceable updates, interaction shortcuts, and secondary-device utility.",
    techStack: ["Swift", "App Intents", "Widgets"],
>>>>>>> Stashed changes
    status: "Prototype",
    featured: true,
    platform: "Mobile App",
    technologies: [],
    color: "#c8c8c2",
    heroImage: "/images/work/TimeYourLife/TimeYourLife_Timer_quer_light.PNG",
    images: [
      "/images/work/TimeYourLife/TimeYourLife_Timer_quer_light.PNG",
      "/images/work/TimeYourLife/TimeYourLife_Uebersicht_light.PNG",
      "/images/work/TimeYourLife/TimeYourLife_ProjektTimer_dark.PNG",
    ],
    sections: [
      {
        eyebrow: "Overview",
        title: "Overview",
        text: "TimeYourLife overview screen.",
        image: "/images/work/TimeYourLife/TimeYourLife_Uebersicht_light.PNG",
        imageTone: "neutral",
      },
      {
        eyebrow: "Timer",
        title: "Pomodoro Timer",
        text: "TimeYourLife Pomodoro timer screen.",
        image: "/images/work/TimeYourLife/TimeYourLife_PomoTimer_dark.PNG",
        imageTone: "light",
      },
    ],
  },
  {
    slug: "kniffly",
    name: "Kniffly",
    claim: "Your all in one collection of dice games, right on your phone.",
    description:
      "A Flutter-first app for dice games. FiveKind is the official name for the former Kniffel mode.",
    year: "2026",
    status: "In development",
    featured: true,
    platform: "Mobile App",
    technologies: ["Flutter"],
    githubUrl: "https://github.com/eliasschr/Kniffly",
    color: "#e4e1d8",
    heroImage: "/images/work/Kniffly/KnifflyAppIcon-iOS-Default-1024x1024@3x.png",
    images: ["/images/work/Kniffly/KnifflyAppIcon-iOS-Default-1024x1024@3x.png"],
    sections: [
      {
        eyebrow: "App",
        title: "Dice games",
        text:
          "The current Flutter app includes the app shell, home screen, FiveKind placeholder, Color Cross placeholder, settings placeholder, and theme foundation.",
        image: "/images/work/Kniffly/KnifflyAppIcon-iOS-Default-1024x1024@3x.png",
        imageTone: "dark",
      },
    ],
  },
  {
    slug: "freeducation",
    name: "Freeducation",
    claim: "",
    description: "",
    year: "",
    status: "",
    featured: false,
    technologies: [],
    images: [],
    githubUrl: "https://github.com/eliasschr/Freeducation",
    sections: [],
  },
  {
    slug: "wrong-german-proverbs-as-a-service",
    name: "Wrong German Proverbs as a Service",
    claim: "",
    description: "",
    year: "",
    status: "",
    featured: false,
    technologies: [],
    images: [
      "/images/work/wgpaas/wgpAPI_Website.png",
      "/images/work/wgpaas/wgpaas_Get.png",
    ],
    sections: [],
  },
];

export const featuredProjects = projects.filter((project) => project.featured);

export const caseStudyProjects = projects.filter((project) => project.sections.length > 0);

export const getProject = (slug: string) =>
  projects.find((project) => project.slug === slug);
