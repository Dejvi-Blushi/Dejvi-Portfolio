const navLinks = [
  {
    name: "Projects",
    link: "#projects"
  },
  {
    name: "Skills",
    link: "#skills"
  }
];

const words = ["Web Apps", "UIs", "Features"];

const projects = {
  ttRealEstate: {
    name: "T&T Real Estate",
    description: `A full-stack real estate platform where users can log in, post
                  listings, and browse homes. Built with Next.js, Clerk, and
                  Supabase for backend data, using Shadcn UI for a clean, modern
                  interface.`,
    url: "https://real-estate-app-dejvi.vercel.app",
    thumbnailPath: `${import.meta.env.BASE_URL}images/project1.png`
  },
  cryptoApp: {
    name: "CryptoApp",
    description: `A dashboard where users can search for cryptocurrencies and
                  click on them to view real-time market updates, utilizing
                  WebSockets to stream data on demand.`,
    url: "https://crypto-app-dejvi.vercel.app",
    thumbnailPath: `${import.meta.env.BASE_URL}images/project2.png`
  },
  narutoStorm2WebDebug: {
    name: "Naruto Storm 2 Web Debug Viewer",
    description: `A nostalgic web experiment replicating the PS3 boot sequence
                  and title screen, featuring a fully interactive in-browser 3D
                  model viewer powered by React.js and Three.js.`,
    url: "https://dejvi-blushi.github.io/Naruto-Storm-2-Web-Debug-Viewer",
    thumbnailPath: `${import.meta.env.BASE_URL}images/project3.png`
  }
};

const SkillsLogos = [
  {
    name: "Next.js",
    modelPath: `${import.meta.env.BASE_URL}models/nextjs-logo.glb`,
    scale: 1,
    rotation: [0, 0, 0]
  },
  {
    name: "React",
    modelPath: `${import.meta.env.BASE_URL}models/react-logo.glb`,
    scale: 1,
    rotation: [0, 0, 0]
  },
  {
    name: "TypeScript",
    modelPath: `${import.meta.env.BASE_URL}models/typescript-logo.glb`,
    scale: 1,
    rotation: [0, 0, 0]
  },
  {
    name: "JavaScript",
    modelPath: `${import.meta.env.BASE_URL}models/javascript-logo.glb`,
    scale: 1,
    rotation: [0, 0, 0]
  },
  {
    name: "Tailwind CSS",
    modelPath: `${import.meta.env.BASE_URL}models/tailwind-logo.glb`,
    scale: 1,
    rotation: [0, 0, 0]
  },
  {
    name: "Blender",
    modelPath: `${import.meta.env.BASE_URL}models/blender-logo.glb`,
    scale: 1,
    rotation: [0, 0, 0]
  },
  {
    name: "Photoshop",
    modelPath: `${import.meta.env.BASE_URL}models/photoshop-logo.glb`,
    scale: 1,
    rotation: [0, 0, 0]
  }
];

const socials = [
  {
    name: "github",
    imgPath: `${import.meta.env.BASE_URL}images/github.svg`,
    url: "https://github.com/Dejvi-Blushi"
  },
  {
    name: "linkedin",
    imgPath: `${import.meta.env.BASE_URL}images/linkedin.svg`,
    url: "https://www.linkedin.com/in/dejvi-blushi/"
  }
];

export {words, projects, socials, SkillsLogos, navLinks};
