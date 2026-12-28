// vite.config.ts also reads this file, so it must not import images or use the "@" alias.

export interface CaseStudy {
  /** The page is served at /work/<slug>. */
  slug: string;
  /** Matches a project's title. */
  project: string;
  tagline: string;
  /** Shown in search results and link previews. */
  description: string;
  sections: {
    title: string;
    paragraphs: string[];
    links?: { text: string; href: string }[];
    /** Shown after the first paragraph. The files are in public/, and the paragraph must tell the same story in words. */
    video?: { src: string; poster: string; width: number; height: number; caption: string };
  }[];
}

export const caseStudies: CaseStudy[] = [
  {
    slug: "ps5-themes",
    project: "PS5 Themes",
    tagline: "Customising a console without modifying its system files",
    description:
      "How I built a PS5 theme manager that never writes to the console's system files, and tracked down a race that stopped it waking from rest mode.",
    sections: [
      {
        title: "The problem",
        paragraphs: [
          "Early PS5 theme tools wrote to the console's system files, where one bad write could leave it unable to start.",
        ],
      },
      {
        title: "What I built",
        paragraphs: [
          "A plugin written in C, with a browser-based manager and a native PS5 app. It changes backgrounds, icons, fonts, sounds and music on jailbroken consoles.",
        ],
      },
      {
        title: "The key decision",
        paragraphs: [
          "The plugin never writes to the system. It mounts read-only folders over the originals, so removing a theme just means unmounting them.",
          "The cost is that each overlay needs a full copy of its folder, and some changes only appear after rest mode.",
        ],
      },
      {
        title: "The hardest part",
        paragraphs: [
          "Sometimes the console wouldn't wake from rest mode. Kernel logs pointed to a race: the home screen could close in about 100 ms, while removing around 100 icon overlays could take longer. If the system got there first, its cleanup could reach real folders.",
          "Making the removal faster wasn't enough. I found an earlier shutdown signal and used that instead. In the first test, it arrived 7 seconds before the home screen closed, and the icons were out in 123 ms.",
        ],
      },
      {
        title: "The result",
        paragraphs: [
          "More than 50 GitHub stars and about 5,000 release downloads. The 93 end-to-end tests run on every push, and each problem found on a console gets its own test.",
          "Another open-source PS5 theme manager, ProsperoThemes, ported the project's ATRAC9 audio encoder to C# for its home music feature, and credits it.",
          "Another developer rebuilt it for newer PS5 firmware (14.00 to 14.42), credited the original and sent the change back as a pull request.",
        ],
        links: [
          { text: "See the credit in ProsperoThemes", href: "https://github.com/Darkatek7/ProsperoThemes#license" },
          { text: "See the pull request", href: "https://github.com/Blaze414/ps5-theme/pull/5" },
        ],
      },
      {
        title: "What's still open",
        paragraphs: [
          "I've only tested it on one firmware version, and the rest-mode fix needs confirming on more consoles.",
        ],
      },
    ],
  },
  {
    slug: "hr-onboarding",
    project: "HR Onboarding",
    tagline: "One set of access rules for two apps",
    description:
      "How I built a proof-of-concept HR platform with a desktop workspace and a phone app that share one backend, with access rules enforced in the database.",
    sections: [
      {
        title: "The problem",
        paragraphs: [
          "HR records are sensitive, and people use them in different ways. Managers need a dense desktop workspace, while employees need a quick phone app. Both must follow the same access rules.",
        ],
      },
      {
        title: "What I built",
        paragraphs: [
          "A proof of concept with a Next.js desktop app and an Expo mobile app that share one TypeScript package and one Supabase backend. They cover onboarding, training, documents, pay records and Australian employment record-keeping.",
        ],
      },
      {
        title: "The key decision",
        paragraphs: [
          "I put the security boundary in the database. All 40 tables use row-level security, so a request that skips the interface still meets the same rules. The checks in the apps are only there to make them easier to use.",
        ],
      },
      {
        title: "The hardest part",
        paragraphs: [
          "Row-level security controls which rows someone can change, but not which columns. A policy meant to let employees update their training progress also let them mark their own required training as verified. I added a database trigger that protects every other field.",
          "Login limits had a similar gap. My first version ran in the web app, so it didn't cover the phone app. I moved it into the authentication service, where every password attempt passes through it.",
        ],
      },
      {
        title: "The result",
        paragraphs: [
          "An end-to-end suite of 628 assertions runs against a real database, including attempts to read another company's data and use tampered tokens.",
        ],
      },
      {
        title: "What I'd do next",
        paragraphs: ["Add multi-factor authentication, the largest remaining security gap."],
      },
    ],
  },
  {
    slug: "mame-nx-reborn",
    project: "MAME NX Reborn 2003 Plus",
    tagline: "Making old arcade games survive a save and load",
    description:
      "How I turned an arcade emulator core into a standalone Nintendo Switch app, and got save states working in the Mortal Kombat games.",
    sections: [
      {
        title: "The problem",
        paragraphs: [
          "MAME2003-Plus is an open-source arcade emulator that normally runs inside another app, RetroArch. I wanted it to run on a Nintendo Switch by itself, with an interface made for a controller.",
          "I also wanted to save anywhere in a game. The Mortal Kombat games couldn't, because the core had no save support for their arcade boards.",
        ],
      },
      {
        title: "What I built",
        paragraphs: [
          "The emulation comes from the MAME2003-Plus project, and the first Switch version of MAME was made by lantus and MVG. I replaced the parts that relied on RetroArch with a Switch layer for video, sound, input and files, then added a game library, a pause menu and ten save slots per game.",
        ],
      },
      {
        title: "The key decision",
        paragraphs: [
          "A bad save can corrupt a running game. Before loading one, the app checks that it belongs to the same game and the same version of the save format. If a game can't be saved, the menu says why instead of hiding the option.",
          "The cost is that a change to the save format makes older saves unusable, which happened in version 1.1.",
        ],
      },
      {
        title: "The hardest part",
        paragraphs: [
          "The first fault was in the graphics processor. It registered some memory for saving before that memory existed, which blocked saving in about 123 games.",
          "With that fixed, Mortal Kombat II and Ultimate Mortal Kombat 3 could save, but loading brought them back silent or frozen. The sound processor and its board had never been saved, the timer that drives the sound didn't restart, and a processor paused by a speed shortcut was never woken up. Each fault only showed once the one before it was fixed.",
          "One of my own fixes was also in the wrong file. The project had two copies, and I had edited the one that wasn't being compiled. It seemed to work only because an old build file was still being used.",
        ],
      },
      {
        title: "The result",
        paragraphs: [
          "Mortal Kombat, Mortal Kombat II and Ultimate Mortal Kombat 3 now save and load. I released the fix in August 2026.",
          "Two months later, the MAME2003-Plus project added save support for the same games in a separate change. It found the same faults in the graphics processor, sound processor and sound timer.",
        ],
        links: [
          {
            text: "See the MAME2003-Plus change",
            href: "https://github.com/libretro/mame2003-plus-libretro/pull/2073",
          },
        ],
      },
      {
        title: "What's still open",
        paragraphs: [
          "I tested the fix by playing, and the project has no automated tests. The MAME2003-Plus change also saves the first Mortal Kombat's sound board, which mine doesn't yet, so I'd bring that over next.",
        ],
      },
    ],
  },
  {
    slug: "hakios-xiaomi-12-pro",
    project: "HakiOS on the Xiaomi 12 Pro",
    tagline: "Getting Apple's open-source kernel to run on an Android phone",
    description:
      "How I ported HakiOS to the Xiaomi 12 Pro, with drivers in C, and tracked down a boot hang that seemed to move at random.",
    sections: [
      {
        title: "The problem",
        paragraphs: [
          "HakiOS is an open-source project that runs XNU, the kernel inside iOS and macOS, on Android phones. It had been brought up on a phone with a different Qualcomm chip.",
          "The Xiaomi 12 Pro has its own display, touch controller, graphics chip, cameras and Wi-Fi, so much of the existing driver code didn't fit.",
        ],
        links: [{ text: "See the HakiOS project", href: "https://github.com/oosexgang/hakios-xnu-kernel" }],
      },
      {
        title: "What I built",
        paragraphs: [
          "The kernel, the loader and much of the design come from HakiOS. I made the port for this phone. Some drivers, such as touch, are new. Others adapt HakiOS drivers to the new chip.",
          "The phone now starts to the iOS 16.5 home screen, with a working display, touch and buttons. The cameras take photos, and Wi-Fi joins a network.",
        ],
      },
      {
        title: "The key decision",
        paragraphs: [
          "Everything loads over USB and runs from memory. Nothing is written to the phone's storage, so a restart brings Android back. That made it safe to try a driver, watch it fail and try again.",
          "The cost is that nothing is kept after a restart, and every start needs a computer.",
        ],
      },
      {
        title: "The hardest part",
        video: {
          src: "/video/hakios-boot-hang.mp4",
          poster: "/video/hakios-boot-hang.webp",
          width: 1280,
          height: 900,
          caption: "How one driver's unfinished request hung another. 40 seconds, no sound.",
        },
        paragraphs: [
          "About one start in five hung, and not always in the same driver. The driver that hung wasn't the cause. An earlier one had asked the phone's secure firmware to do something, been told \"interrupted\" 100 times and given up. That left the firmware stuck for whichever driver came next. Now every driver keeps going until its request finishes.",
          "Recording video could also freeze the whole phone. The camera and video drivers could both pick the same hardware register before either had written to it. They now share a lock and claim the register as they write it. The video encoder also needed a protected memory setup, as it has on Android.",
        ],
      },
      {
        title: "The result",
        paragraphs: [
          "I added counters to the display driver, because a screenshot can't show tearing. In the same test of about 5,300 moving frames, torn updates fell from 779 to 90.",
        ],
      },
      {
        title: "What's still open",
        paragraphs: [
          "It's an experiment, not a phone for daily use. There is no mobile network, storage is read-only, and Bluetooth keyboards connect but don't type. The code for this phone is private.",
        ],
      },
    ],
  },
  {
    slug: "bbtube",
    project: "bbtube",
    tagline: "Playing YouTube on a phone from 2010",
    description:
      "How I built a native YouTube app for the BlackBerry Bold 9780, and got the phone to report its own bugs when I had no emulator.",
    sections: [
      {
        title: "The problem",
        paragraphs: [
          "The BlackBerry Bold 9780 came out in 2010, and it can't decode the video YouTube serves today. When I sent it a normal 360p file, it played the sound and said the video format wasn't supported.",
          "BlackBerry's compiler and libraries are also closed, and I wanted to build the app with open-source tools.",
        ],
      },
      {
        title: "What I built",
        paragraphs: [
          "An app for the phone, written in Java, and a Python server that runs on a Mac. The server searches YouTube through Invidious, an open-source front end, and converts each video to a format the phone can play. The app installs over Wi-Fi from the phone's own browser.",
          "I drew every screen by hand to look like BlackBerry's own apps. You search by typing, and skip through a video with the trackpad.",
        ],
      },
      {
        title: "The key decision",
        paragraphs: [
          "The phone does as little as possible. The Mac converts the video, lowers loud audio that made the speaker crackle, and even draws the length labels on thumbnails, because the phone's smallest font was too big for them.",
          "The cost is that the app only works on the same network as the Mac, and the first play of a video waits for the conversion. It starts when you open the video's page, so it's often done by the time you press play.",
        ],
      },
      {
        title: "The hardest part",
        paragraphs: [
          "I had no emulator for this phone, and it hid its errors. A failed button press or connection looked the same as nothing happening. So I made the app send its errors and key presses to the Mac, and checked the screens with screenshots taken over USB.",
          "That explained a bug where the trackpad stopped scrolling. I had told the app to ignore letter keys, but the trackpad reports its movements as key codes 1, 2, 5 and 6, and my filter was dropping those too. The same log showed that this phone treats Delete as a move to the right, which was skipping videos forward.",
        ],
        links: [{ text: "Read all the problems and fixes", href: "https://github.com/Blaze414/bbtube/blob/main/docs/CHALLENGES.md" }],
      },
      {
        title: "The result",
        paragraphs: [
          "My Bold 9780 now searches, plays, pauses and skips through YouTube videos over Wi-Fi, without a carrier data plan.",
          "I later built Barry Desktop, a Mac app for the same phone, on the USB tools I used for those screenshots.",
        ],
        links: [{ text: "See Barry Desktop", href: "https://github.com/Blaze414/barry-desktop" }],
      },
      {
        title: "What's still open",
        paragraphs: [
          "I've only tested it on one phone. The server has no login, so it should stay on a home network.",
        ],
      },
    ],
  },
];
