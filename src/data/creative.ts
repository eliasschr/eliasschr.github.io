export type CreativeCategory = {
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  coverTone: "paper" | "silver" | "ink" | "warm";
  coverImage?: CreativeImage;
  entries: {
    title: string;
    caption?: string;
    image?: CreativeImage;
    format: "landscape" | "portrait" | "square" | "panorama";
    tone: "paper" | "silver" | "ink" | "warm";
  }[];
};

export type CreativeImage = {
  src: string;
  optimizedBase: string;
  width: number;
  height: number;
  alt: string;
  sizes: string;
};

const creativeImage = (
  file: string,
  width: number,
  height: number,
  alt: string,
  sizes = "(min-width: 1200px) 72vw, (min-width: 760px) 84vw, 100vw",
): CreativeImage => {
  const name = file.replace(/\.[^.]+$/, "");

  return {
    src: `/images/creative/${file}`,
    optimizedBase: `/images/creative/optimized/${name}`,
    width,
    height,
    alt,
    sizes,
  };
};

export const creativeCategories: CreativeCategory[] = [
  {
    slug: "event-photography",
    title: "Event Photography",
    subtitle: "Rosmarin, Bremen 2024",
    description: "Rosmarin, Bremen 2024",
    coverTone: "silver",
    coverImage: creativeImage(
      "live-gitarrist-horizontal.jpg",
      2048,
      1365,
      "Guitarist on an outdoor stage under warm lights.",
      "(min-width: 1200px) 74vw, 100vw",
    ),
    entries: [
      {
        title: "Event Photography",
        caption: "Rosmarin, Bremen 2024",
        image: creativeImage(
          "live-gitarrist-horizontal.jpg",
          2048,
          1365,
          "Guitarist on an outdoor stage under warm lights.",
          "100vw",
        ),
        format: "panorama",
        tone: "silver",
      },
      {
        title: "Rosmarin, Bremen 2024",
        image: creativeImage(
          "live-saenger-01.jpg",
          1365,
          2048,
          "Singer reaching toward the audience with a microphone.",
          "(min-width: 1200px) 36vw, (min-width: 760px) 48vw, 88vw",
        ),
        format: "portrait",
        tone: "paper",
      },
      {
        title: "Rosmarin, Bremen 2024",
        image: creativeImage(
          "live-gitarrist-buehne.jpg",
          1365,
          2048,
          "Guitarist standing at the edge of a small outdoor stage.",
          "(min-width: 1200px) 38vw, (min-width: 760px) 48vw, 88vw",
        ),
        format: "portrait",
        tone: "warm",
      },
    ],
  },
  {
    slug: "making",
    title: "3D / Making",
    subtitle: "Formula Student",
    description: "Scuderia Mensa 2025",
    coverTone: "paper",
    coverImage: creativeImage(
      "rennwagen.jpg",
      1365,
      2048,
      "Detail of a racing car displayed on a city street.",
      "(min-width: 1200px) 42vw, 92vw",
    ),
    entries: [
      {
        title: "Formula Student",
        caption: "Scuderia Mensa 2025",
        image: creativeImage(
          "rennwagen.jpg",
          1365,
          2048,
          "Detail of a racing car displayed on a city street.",
          "(min-width: 1200px) 42vw, 92vw",
        ),
        format: "portrait",
        tone: "paper",
      },
    ],
  },
  {
    slug: "portraits",
    title: "Portrait Photography",
<<<<<<< Updated upstream
    subtitle: "Portrait Shootings",
    description: "Portrait Shootings, Drag Shootings, and Portrait Photography",
=======
    subtitle: "Portrait Shoots",
    description: "Portrait shoots, drag shoots, and portrait photography.",
>>>>>>> Stashed changes
    coverTone: "ink",
    coverImage: creativeImage(
      "portrait-paris.jpg",
      1365,
      2048,
      "Young man in a light shirt photographed in Paris.",
      "(min-width: 1200px) 54vw, 92vw",
    ),
    entries: [
      {
        title: "Portrait Photography",
        image: creativeImage(
          "portrait-paris.jpg",
          1365,
          2048,
          "Young man in a light shirt photographed in Paris.",
          "(min-width: 1200px) 36vw, (min-width: 760px) 48vw, 88vw",
        ),
        format: "portrait",
        tone: "ink",
      },
      {
<<<<<<< Updated upstream
        title: "Portrait Shooting",
=======
        title: "Portrait Shoot",
>>>>>>> Stashed changes
        image: creativeImage(
          "paar-nahaufnahme.jpg",
          2048,
          1365,
          "Couple holding each other closely on a green lawn.",
          "100vw",
        ),
        format: "panorama",
        tone: "paper",
      },
      {
<<<<<<< Updated upstream
        title: "Drag Shooting",
=======
        title: "Drag Shoot",
>>>>>>> Stashed changes
        image: creativeImage(
          "pool-portrait.jpg",
          2048,
          2048,
          "Portrait in bright sequins and red sunglasses beside turquoise pool water.",
          "(min-width: 1200px) 42vw, (min-width: 760px) 54vw, 92vw",
        ),
        format: "square",
        tone: "silver",
      },
    ],
  },
  {
    slug: "travel",
    title: "Travel",
    subtitle: "Travel Journal",
    description: "Travel Journal",
    coverTone: "warm",
    coverImage: creativeImage(
      "paris-eiffelturm.jpg",
      1365,
      2048,
      "Eiffel Tower framed by bare tree branches.",
      "(min-width: 1200px) 42vw, 92vw",
    ),
    entries: [
      {
        title: "Travel",
        caption: "Travel Journal",
        image: creativeImage(
          "paris-eiffelturm.jpg",
          1365,
          2048,
          "Eiffel Tower framed by bare tree branches.",
          "(min-width: 1200px) 42vw, 92vw",
        ),
        format: "portrait",
        tone: "warm",
      },
    ],
  },
];

export const getCreativeCategory = (slug: string) =>
  creativeCategories.find((category) => category.slug === slug);
