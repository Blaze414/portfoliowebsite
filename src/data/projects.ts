import bbtube from "@/assets/projects/bbtube.webp";
import bbtubeScreen from "@/assets/projects/bbtube-screen.webp";
import bbtubeSmall from "@/assets/projects/bbtube-720.webp";
import hakios from "@/assets/projects/hakios.webp";
import hakiosScreen from "@/assets/projects/hakios-screen.webp";
import hakiosSmall from "@/assets/projects/hakios-720.webp";
import hrOnboarding from "@/assets/projects/hr-onboarding.webp";
import hrOnboardingSmall from "@/assets/projects/hr-onboarding-720.webp";
import mameNx from "@/assets/projects/mame-nx.webp";
import mameNxSmall from "@/assets/projects/mame-nx-720.webp";
import ps5Themes from "@/assets/projects/ps5-themes.webp";
import ps5ThemesSmall from "@/assets/projects/ps5-themes-720.webp";

export interface Project {
  title: string;
  description: string;
  tech: string[];
  github?: string;
  /** A running demo or the project's own website. */
  site?: { label: "Live demo" | "Website"; url: string };
  /** Shown in the hero and at the top of a case study. */
  image?: Screenshot & { srcSet: string };
}

interface Screenshot {
  src: string;
  alt: string;
  width: number;
  height: number;
  style: { background: string };
}

/** Shown in the hero, running on a drawing of the machine it was built for. */
export interface FeaturedProject extends Project {
  machine: "PS5" | "Browser" | "Switch" | "BlackBerry" | "Xiaomi";
  image: NonNullable<Project["image"]>;
  /** One screen cut from `image`, when that shows several. */
  screen?: Screenshot;
}

/** The screenshot shrunk to about 16x10, shown blurred until the real one loads. Made with Pillow: resize((16, 10)), WebP quality 50. */
const blurred = (webp: string) => ({ background: `url(data:image/webp;base64,${webp}) left top / cover` });

export const featuredProjects: FeaturedProject[] = [
  {
    title: "PS5 Themes",
    machine: "PS5",
    description:
      "Custom home-screen themes for jailbroken PS5 consoles: backgrounds, icons, sounds, fonts and music, managed from the console, a phone or a computer. Themes are read-only overlays held in memory, so stopping the plugin returns the console to stock. More than 50 stars on GitHub.",
    tech: ["C", "JavaScript", "Python", "PS5 homebrew"],
    github: "https://github.com/Blaze414/ps5-theme",
    image: {
      src: ps5Themes,
      srcSet: `${ps5ThemesSmall} 720w, ${ps5Themes} 1280w`,
      alt: "The Themes App on a PS5, with a row of themes to choose from and a QR code for editing on a phone",
      width: 1280,
      height: 720,
      style: blurred("UklGRkYAAABXRUJQVlA4IDoAAADQAQCdASoQAAoAAsBMJZwAAuMj2QuQAAD++vhmnlpaFfX5HGIRsd+KvQfDJpIE/yqmCn/oF0Z6FAAA"),
    },
  },
  {
    title: "HR Onboarding",
    machine: "Browser",
    description:
      "Proof-of-concept HR platform with a Next.js workspace for HR and a React Native app for employees. Both share one Supabase backend with row-level security on every table and a full audit trail.",
    tech: ["Next.js", "React Native", "Expo", "Supabase", "TypeScript"],
    github: "https://github.com/Blaze414/HR-Onboarding",
    image: {
      src: hrOnboarding,
      srcSet: `${hrOnboardingSmall} 720w, ${hrOnboarding} 1200w`,
      alt: "HR Onboarding desktop dashboard showing organisation progress, course completion and onboarding status with demo data",
      width: 1200,
      height: 750,
      style: blurred("UklGRjQAAABXRUJQVlA4ICgAAABQAQCdASoQAAoAAsBMJZwABDOAAP72CrOvfNQKC7Sl+L1KOhbmQAAA"),
    },
  },
  {
    title: "MAME NX Reborn 2003 Plus",
    machine: "Switch",
    description:
      "Standalone Nintendo Switch arcade emulator built on MAME2003-Plus, with no RetroArch or libretro at runtime. Adds a Switch system layer, a native game library, save states and performance management. Registers 5,238 of the core's 5,279 drivers.",
    tech: ["C/C++", "Nintendo Switch", "libnx", "devkitA64"],
    github: "https://github.com/Blaze414/mame-nx-reborn-MAME-2003-Plus",
    image: {
      src: mameNx,
      srcSet: `${mameNxSmall} 720w, ${mameNx} 1280w`,
      alt: "MAME NX Reborn pause menu over Mortal Kombat, with options to resume, save or load a state, and change controls",
      width: 1280,
      height: 720,
      style: blurred("UklGRkYAAABXRUJQVlA4IDoAAAAQAgCdASoQAAoAAsBMJZQC7AEO/n1cmlGgAP72+mUPYdfx6stbvgMB8NxPrCoYXOKukK3pQfwvugAA"),
    },
  },
  {
    title: "bbtube",
    machine: "BlackBerry",
    description:
      "Native YouTube app for the BlackBerry Bold 9780. A Java ME client draws every screen in the OS 6 style, while a Python server on a Mac searches, converts and streams video in a format the phone can decode.",
    tech: ["Java ME", "Python", "Invidious", "H.264"],
    github: "https://github.com/Blaze414/bbtube",
    image: {
      src: bbtube,
      srcSet: `${bbtubeSmall} 720w, ${bbtube} 1178w`,
      alt: "Four bbtube screens from a BlackBerry Bold 9780: home, typing a search, a video page and conversion progress",
      width: 1178,
      height: 736,
      style: blurred("UklGRmIAAABXRUJQVlA4IFYAAADwAQCdASoQAAoAAsBMJYwC7AEN8F+blYAA4n/8Ye2qQBqqKAt+/ZKVtO87++ye9/fXICxjsDR/sfv0U/HWPw+fRIy787d0Sv/5eoS5uW+18DlGdu+AAA=="),
    },
    screen: {
      src: bbtubeScreen,
      alt: "A video page in bbtube on the BlackBerry Bold 9780",
      width: 482,
      height: 366,
      style: blurred("UklGRmYAAABXRUJQVlA4IFoAAAAQAgCdASoQAAwAAsBMJbACdAEWT2rGgEAAAP5PI2gTrXoP8M0ZJ+VZ65KPE1SesLLtgZQcpCJnX/EwbbO/pbHVL5ghS5Ei/9vIo2N/jof4Of/APb1BuwAAAAA="),
    },
  },
  {
    title: "HakiOS on the Xiaomi 12 Pro",
    machine: "Xiaomi",
    description:
      "Port of HakiOS, which runs Apple's open-source XNU kernel on Android phones, to a new Qualcomm chip. The display, touch and rear flash work. Cameras, audio, Wi-Fi and GPS partly work.",
    tech: ["C", "ARM64", "XNU kernel", "Device drivers"],
    image: {
      src: hakios,
      srcSet: `${hakiosSmall} 720w, ${hakios} 1280w`,
      alt: "The iOS 16.5 home screen captured on the Xiaomi 12 Pro, beside a photo of the HakiOS loader's start-up text on the phone",
      width: 1280,
      height: 800,
      style: blurred("UklGRmQAAABXRUJQVlA4IFgAAADwAQCdASoQAAoAAsBMJQBOgB6SB+I+R9AA/k+CuJv5NokegfXO1YqURTaui1oKP4tfcK3cnKNWUVJaeF8YUIdKkY1qDNi9/fAphAFbGNg6BrIXhU0HQAAA"),
    },
    screen: {
      src: hakiosScreen,
      alt: "The iOS 16.5 home screen captured on the Xiaomi 12 Pro",
      width: 324,
      height: 722,
      style: blurred("UklGRpoAAABXRUJQVlA4II4AAADQBACdASoIABIAPtFUpEuoJKOhsAgBABoJbACdMoMYLIBz4GmAASeiRIrUs6ecSAD9Rxe98+E+gQbBT1RTyafc0IJ9Q1SJi7nfh2NGpev8iV9dKZU3rW3y2KxJLHsw9O6FG7CcxLxb3tqngXvfVrwf//eWcZlIYw2nqb0H1qo/U3oBP0u7dlf9wePpoAAA"),
    },
  },
];

export const projectGroups: { name: string; projects: Project[] }[] = [
  {
    name: "Consoles and devices",
    projects: [
      {
        title: "postmarketOS on the Xiaomi 12 Pro",
        description:
          "Mainline Linux port derived from the existing Xiaomi 12 port. Display, touch, GPU, Wi-Fi and Bluetooth work. Internal speakers, modem and camera do not yet.",
        tech: ["C", "Shell", "Python", "Linux kernel"],
        github: "https://github.com/Blaze414/postmarketOS-zeus",
      },
      {
        title: "Barry Desktop",
        description:
          "Mac app for the BlackBerry Bold 9780, built on the open-source Barry USB tools. Shows the phone's details, lists its apps and takes screenshots. Installing apps and making backups are built in, but not yet tried on a phone from the app.",
        tech: ["Rust", "egui", "macOS", "USB"],
        github: "https://github.com/Blaze414/barry-desktop",
      },
      {
        title: "LumiTube",
        description:
          "YouTube app for Windows 10 Mobile, built for the Lumia 640. A signed UWP client for Invidious with HD playback, captions, subscriptions and history.",
        tech: ["JavaScript", "UWP", "dash.js"],
        github: "https://github.com/Blaze414/lumitube",
      },
      {
        title: "wdp-relay",
        description:
          "Opens a Windows 10 Mobile phone's Device Portal in a modern browser on a Mac by relaying its outdated TLS. Includes an apps manager page and needs only the Python standard library.",
        tech: ["Python", "HTML", "CSS"],
        github: "https://github.com/Blaze414/wdp-relay",
      },
      {
        title: "Lumia 520 unbrick",
        description:
          "Recovers a Lumia 520 from Qualcomm emergency download mode on macOS by rewriting its bootloader chain. Checks root keys before it writes, and was tested end to end on one phone.",
        tech: ["Python", "USB", "Qualcomm DMSS"],
        github: "https://github.com/Blaze414/lumia520-unbrick",
      },
      {
        title: "MAME NX Reborn Edition",
        description:
          "Controller-first launcher and pause interface for the MAME 0.72 core on Nintendo Switch, with cached artwork, save slots and per-game options.",
        tech: ["C/C++", "libnx", "OpenGL"],
        github: "https://github.com/Blaze414/mame-nx-reborn-edition",
      },
      {
        title: "Smart Home IoT Solution",
        description:
          "Device-to-cloud monitoring with Arduino, Raspberry Pi and ThingsBoard, using MQTT for data and real-time alerts.",
        tech: ["Arduino", "Raspberry Pi", "ThingsBoard", "MQTT"],
      },
    ],
  },
  {
    name: "Web",
    projects: [
      {
        title: "Knowledge Base",
        description:
          "Help centre developed during my RTOLogic internship, shared with permission and sample content. Articles are validated at build time and indexed automatically, with fuzzy search and interactive walkthroughs.",
        tech: ["TanStack Start", "React", "Tailwind CSS", "TypeScript"],
        github: "https://github.com/Blaze414/knowledge-base",
        site: { label: "Live demo", url: "https://knowledge-base-seven-sooty.vercel.app/" },
      },
      {
        title: "Blog",
        description:
          "Publishing platform developed during my RTOLogic internship, shared with permission and sample content. There is no admin panel or database: drop a folder of files on disk and the site validates and publishes it, with in-page previews for Word, PDF and Excel.",
        tech: ["Next.js", "React", "Sharp", "TypeScript"],
        github: "https://github.com/Blaze414/Blog",
        site: { label: "Live demo", url: "https://blog-two-alpha-57.vercel.app/" },
      },
      {
        title: "Digital Twin Platform",
        description:
          "Capstone project: real-time environmental simulations with AWS IoT Core and Cesium ion on a microservices architecture, for predictive disaster management.",
        tech: ["AWS IoT Core", "Cesium", "DynamoDB"],
        github: "https://github.com/BrankoRoknic/DigitalTwin",
      },
      {
        title: "Animal Shelter Manager",
        description:
          "Single-shelter reimplementation of the open-source original, covering animals, medical records, finances, reports and an activity dashboard.",
        tech: ["React", "TypeScript", "Python", "SQLite"],
        github: "https://github.com/Blaze414/AnimalShelterManager-React",
        site: { label: "Live demo", url: "https://animalsheltermanager-react.onrender.com" },
      },
      {
        title: "Grocery Web App",
        description:
          "Full-stack shop with a PHP backend on AWS RDS, a dynamic cart, AJAX updates and payment processing with prepared statements.",
        tech: ["PHP", "MySQL", "JavaScript", "AWS RDS"],
        github: "https://github.com/Blaze414/Grocery-Web-App",
        site: { label: "Live demo", url: "https://grocery-web-app-xgtr.onrender.com/index.php" },
      },
      {
        title: "SRM Batch Memory Page",
        description:
          "Memory site for the Scholastica Mirpur Batch 20 with gallery, music and photography pages, in plain HTML, CSS and JavaScript.",
        tech: ["HTML", "CSS", "JavaScript"],
        github: "https://github.com/Dhrubo20/dhrubo20.github.io",
        site: { label: "Live demo", url: "https://dhrubo20.github.io/" },
      },
    ],
  },
  {
    name: "Mobile and desktop",
    projects: [
      {
        title: "Pokédex for Flutter",
        description:
          "Browse Pokémon from PokéAPI or identify one with the camera through Gemini. Includes evolution chains, cries, dark mode and a 24-hour offline cache.",
        tech: ["Flutter", "Dart", "Gemini API"],
        github: "https://github.com/Blaze414/pokedex",
        site: { label: "Website", url: "https://pokedex-flutter-eight.vercel.app/" },
      },
      {
        title: "Pokédex for iOS",
        description:
          "SwiftUI version with Gemini image recognition, a custom PokéAPI parser and local caching for offline use.",
        tech: ["Swift", "SwiftUI", "Gemini API"],
        github: "https://github.com/Blaze414/Pokedex-Swift",
      },
      {
        title: "Smart Walking Navigator",
        description:
          "Walking navigation on OpenStreetMap with live location, address search through Nominatim, route drawing and light and dark maps.",
        tech: ["Flutter", "Dart", "OpenStreetMap"],
        github: "https://github.com/Blaze414/flutter_map_ai",
      },
      {
        title: "Android Studio Cache Cleaner",
        description:
          "Native macOS app that finds and clears Android Studio, Gradle and Flutter caches, globally or per project.",
        tech: ["Swift", "SwiftUI", "macOS"],
        github: "https://github.com/Blaze414/AndroidStudioCacheCleaner-mac",
        site: { label: "Website", url: "https://android-studio-cache-cleaner-mac.vercel.app/" },
      },
      {
        title: "YouTube Music Ultra Downloader",
        description:
          "Fork of a command-line downloader, extended with a PyQt6 interface, more audio formats, embedded cover art, parallel downloads and resume support.",
        tech: ["Python", "PyQt6", "yt-dlp", "SQLite"],
        github: "https://github.com/Blaze414/youtube-music-ultra-downloader",
        site: { label: "Website", url: "https://youtube-music-ultra-downloader-webs.vercel.app/" },
      },
      {
        title: "Restaurant Order App",
        description:
          "Java desktop app that connects front-of-house staff with the kitchen, covering orders, reservations, payments and invoices.",
        tech: ["Java", "Swing"],
        github: "https://github.com/Blaze414/Java-Based-Restaurant-Order-App",
      },
    ],
  },
];

export const allProjects: Project[] = [
  ...featuredProjects,
  ...projectGroups.flatMap((group) => group.projects),
];
