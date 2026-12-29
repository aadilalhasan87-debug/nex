export type ProjectStatus =
  | "ROBOT CONCEPT"
  | "ROBOTICS EXPERIMENT"
  | "CONNECTED-SYSTEM CONCEPT"
  | "ENGINEERING CONCEPT";

export type ProjectKey = "zintro" | "manro" | "nexus" | "kinetic-pure";

export interface ProjectItem {
  id: ProjectKey;
  index: string;
  name: string;
  status: ProjectStatus;
  category: string;
  tagline: string;
  summary: string;
  focusAreas: string[];
  honestScope: string;
  exploredTech: string[];
}

export interface DisciplineItem {
  index: string;
  title: string;
  description: string;
  tags: string[];
}

export interface SkillItem {
  name: string;
  level: "Learning" | "Developing" | "Demonstrated";
  group: "Hardware" | "Software" | "Creative";
}

export interface RoadmapStep {
  phase: string;
  index: string;
  title: string;
  detail: string;
}

export interface PillarItem {
  title: string;
  detail: string;
}

export interface PrincipleItem {
  index: string;
  title: string;
  detail: string;
}

export interface ContactLink {
  label: string;
  value: string;
  href: string;
  isPlaceholder: boolean;
}

export const FRAME_COUNT = 144;

export const getFramePath = (index: number) =>
  `/frames/f_${String(Math.min(FRAME_COUNT - 1, Math.max(0, index))).padStart(3, "0")}.webp`;

export const PROFILE = {
  name: "Aadil Al Hasan",
  first: "AADIL",
  last: "AL HASAN",
  eyebrow: "PERSONAL PROFILE / ENGINEERING / INNOVATION",
  subtitle: "Cinematic Innovator Portfolio",
  lead: "A student builder exploring the meeting point of engineering, robotics, software and entrepreneurship.",
  quote: "I don't want to follow the future. I want to build what comes next.",
  recordNote: "A record of my direction, work and developing capabilities.",
  thread:
    "The thread connecting my interests is simple: I want to move beyond only using technology and learn how to create it.",
  foundations: [
    {
      label: "Learning",
      detail: "Strengthening academic foundations while developing technical skills beyond the classroom.",
    },
    {
      label: "Engineering",
      detail: "Exploring Arduino, ESP32, motors, sensors, Bluetooth, Wi-Fi and embedded systems.",
    },
    {
      label: "Digital Creation",
      detail: "Learning web development, interface design, motion-led presentation and video editing.",
    },
    {
      label: "Entrepreneurship",
      detail: "Thinking about users, real problems, product value and viable businesses.",
    },
  ],
  mindsetDirections: [
    "Learn fundamentals before chasing complexity.",
    "Build prototypes to test ideas rather than relying only on imagination.",
    "Treat design, usability and reliability as part of engineering.",
    "Understand the user and the problem before choosing a solution.",
    "Improve through study, practice, feedback and iteration.",
  ],
  accuracyNote:
    "This portfolio distinguishes practical exploration from concepts and long-term ambitions. It does not claim commercial deployment, verified performance, patents, awards or completed product launches where those have not been established.",
  closingLine:
    "I am learning to connect ideas with engineering, and engineering with real-world value. My journey is still being built, one skill, experiment and finished project at a time.",
};

export const PROJECTS: ProjectItem[] = [
  {
    id: "zintro",
    index: "01",
    name: "ZINTRO",
    status: "ROBOT CONCEPT",
    category: "Service Robotics · HRI",
    tagline: "Welcome and assistance robot concept for customer-facing environments.",
    summary:
      "A welcome and assistance robot concept designed for environments such as jewellery stores, malls and larger retail spaces. It focuses on a clear introduction, welcoming gestures and a recognisable physical identity—reflecting an interest in human-robot interaction and service robotics.",
    focusAreas: [
      "Clear voice and visual first impression",
      "Welcoming gestures and human-friendly pacing",
      "Recognisable physical silhouette for retail spaces",
    ],
    honestScope:
      "Stated clearly as a concept—focused on interaction design and physical direction, not a commercially deployed unit.",
    exploredTech: ["Human-Robot Interaction", "Servo Gestures", "Audio Playback", "Retail Experience"],
  },
  {
    id: "manro",
    index: "02",
    name: "MANRO",
    status: "ROBOTICS EXPERIMENT",
    category: "Humanoid Control · Wireless",
    tagline: "Bluetooth voice-command humanoid robot exploration with motor-driven actions.",
    summary:
      "A Bluetooth voice-command humanoid robot exploration involving multiple motor-driven actions. It connects command input, wireless communication and physical movement, and has helped shape a hands-on interest in interactive robotics.",
    focusAreas: [
      "Voice-command input mapped to physical routines",
      "Wireless HC-05 / Bluetooth command pipeline",
      "Coordinating multi-motor and servo movement",
    ],
    honestScope:
      "An active robotics learning experiment exploring command-driven motion—not presented as a finished consumer robot.",
    exploredTech: ["Arduino Uno", "HC-05 Bluetooth", "Motor Drivers", "Servos", "Command Logic"],
  },
  {
    id: "nexus",
    index: "03",
    name: "NEXUS",
    status: "CONNECTED-SYSTEM CONCEPT",
    category: "IoT Bridge · Hardware UI",
    tagline: "A proposed software and hardware layer for controlling Arduino or ESP32 devices.",
    summary:
      "A proposed software and hardware connection layer for communicating with Arduino or ESP32 devices, exploring Bluetooth and Wi-Fi connectivity. It represents an ambition to make physical devices simpler to inspect and control through clean digital interfaces.",
    focusAreas: [
      "Unified Bluetooth & Wi-Fi messaging layer",
      "Digital interface controlling physical hardware states",
      "Approachable abstraction over microcontroller I/O",
    ],
    honestScope:
      "Proposed connected-system concept—guiding future embedded-plus-web prototyping rather than a shipped SDK.",
    exploredTech: ["ESP32 / ESP8266", "Arduino", "Wi-Fi", "Bluetooth", "Interface Layer"],
  },
  {
    id: "kinetic-pure",
    index: "04",
    name: "KINETIC PURE",
    status: "ENGINEERING CONCEPT",
    category: "Applied Mechanics · Clean Water",
    tagline: "Exploring whether kinetic energy could support water purification without grid power.",
    summary:
      "A water-purification concept exploring whether kinetic energy could support a purification mechanism without conventional electrical power. It reflects a willingness to frame practical, real-world problems through engineering inquiry.",
    focusAreas: [
      "Off-grid mechanical energy translation",
      "Evaluating physical feasibility and flow constraints",
      "Problem-first research before prototyping",
    ],
    honestScope:
      "Requires engineering research and validation; it is not presented as a verified or certified purification product.",
    exploredTech: ["Kinetic Mechanics", "Problem Framing", "Feasibility Study", "Off-Grid Design"],
  },
];

export const DISCIPLINES: DisciplineItem[] = [
  {
    index: "01",
    title: "Mechatronics & Robotics",
    description:
      "Integrating mechanical systems, electronics, sensors, actuators and control software—aiming to design complete systems rather than isolated circuits.",
    tags: ["Robot Behaviour", "Motor Control", "Command Systems", "System Integration"],
  },
  {
    index: "02",
    title: "Electronics & Embedded Systems",
    description:
      "Hands-on learning and prototyping experiences with boards, sensors and actuators—shared honestly as foundation building, not claims of professional mastery.",
    tags: [
      "Arduino Uno",
      "ESP32",
      "ESP8266",
      "HC-05 Bluetooth",
      "Motor Drivers",
      "Servos",
      "IR / PIR Sensing",
      "LCD Displays",
      "Buzzers",
      "Audio & Amp Circuits",
    ],
  },
  {
    index: "03",
    title: "Software & Digital Products",
    description:
      "Building responsive digital interfaces, visual systems, interaction and motion—learning how a considered design becomes a reliable, functioning website.",
    tags: ["HTML / CSS / JS", "Responsive UI", "GSAP & Motion", "Deployment Workflows"],
  },
  {
    index: "04",
    title: "Creative Technology",
    description:
      "Using visual storytelling, video editing and AI-assisted creative tools to communicate technical ideas clearly—supporting real products, never concealing gaps.",
    tags: ["Visual Storytelling", "Video Editing", "VN Editor", "DaVinci Resolve"],
  },
];

export const SKILLS_MATRIX: SkillItem[] = [
  { name: "Arduino Uno", level: "Developing", group: "Hardware" },
  { name: "ESP32 / ESP8266", level: "Learning", group: "Hardware" },
  { name: "Electronics & Circuits", level: "Developing", group: "Hardware" },
  { name: "Robotics & Servos", level: "Learning", group: "Hardware" },
  { name: "Bluetooth (HC-05)", level: "Developing", group: "Hardware" },
  { name: "HTML / CSS", level: "Developing", group: "Software" },
  { name: "JavaScript", level: "Developing", group: "Software" },
  { name: "React & Motion", level: "Learning", group: "Software" },
  { name: "Python", level: "Learning", group: "Software" },
  { name: "VN Editor", level: "Demonstrated", group: "Creative" },
  { name: "DaVinci Resolve", level: "Developing", group: "Creative" },
  { name: "Visual Direction", level: "Developing", group: "Creative" },
];

export const MARQUEE_ITEMS = [
  "Mechatronics",
  "Arduino Uno",
  "ESP32",
  "Robotics",
  "HC-05 Bluetooth",
  "Motor Drivers",
  "IR / PIR Sensing",
  "Interface Design",
  "Motion Systems",
  "Visual Storytelling",
  "DaVinci Resolve",
  "Problem Solving",
];

export const INNOVATA = {
  eyebrow: "06 / ENTREPRENEURIAL DIRECTION",
  title: "INNOVATA",
  subtitle: "A long-term platform vision connecting real problems with useful innovations.",
  body: [
    "I want to build more than individual projects. Innovata is my broader platform vision: a place where problem discovery and practical solutions become part of one connected process.",
    "The model begins with feedback and reports from people—revealing problems at global, national, community and individual scales—then organises and analyses who is affected and matches real needs with relevant skills, products or innovators.",
  ],
  demands: [
    "A clear method for collecting and organising problem reports.",
    "Careful validation to separate real needs from assumptions.",
    "A way to match problems with relevant skills, products or innovators.",
    "Trust, usability and a sustainable business model.",
    "A small, testable first version before attempting a large platform.",
  ],
  disclaimer:
    "Innovata is a long-term entrepreneurial ambition. This portfolio does not present it as an already launched or fully operating service.",
  principle:
    "Start with a real problem. Understand the people affected. Build the smallest useful solution. Test it. Improve it. Only then scale it.",
  cycle: [
    { step: "01", label: "Observe & Collect", detail: "Reports across individual to global scales." },
    { step: "02", label: "Validate Need", detail: "Separate real friction from assumptions." },
    { step: "03", label: "Match Builders", detail: "Connect skills, concepts and innovators." },
    { step: "04", label: "Test & Scale", detail: "Ship the smallest useful solution first." },
  ],
};

export const PILLARS: PillarItem[] = [
  {
    title: "Engineering",
    detail:
      "Develop strong academic and technical fundamentals, pursue mechatronics, and design, build and test integrated robotic and electronic systems.",
  },
  {
    title: "Product Development",
    detail:
      "Move from experiments to reliable prototypes—learning testing, documentation, safety, manufacturing constraints and evidence-based iteration.",
  },
  {
    title: "Entrepreneurship",
    detail:
      "Identify meaningful problems, validate demand, understand costs, communicate value and build a sustainable business represented by Innovata.",
  },
  {
    title: "Creative & Digital Skills",
    detail:
      "Continue developing software and design capabilities to present ideas, build digital tools and communicate technical work effectively.",
  },
];

export const ROADMAP: RoadmapStep[] = [
  {
    index: "01",
    phase: "NOW",
    title: "Build rock-solid foundations",
    detail:
      "Strengthen school fundamentals—especially mathematics and science—practise electronics and programming consistently, and document every build.",
  },
  {
    index: "02",
    phase: "NEXT",
    title: "Ship small, reliable prototypes",
    detail:
      "Complete small, dependable robotics projects, learn systematic debugging, and publish a clear project portfolio with photos, diagrams and honest results.",
  },
  {
    index: "03",
    phase: "THEN",
    title: "Collaborate & validate with users",
    detail:
      "Deepen mechatronics knowledge, collaborate with other builders, test a focused product idea and learn directly from real users.",
  },
  {
    index: "04",
    phase: "LONG TERM",
    title: "Create enduring technology ventures",
    detail:
      "Pursue advanced engineering capability and build a technology business around validated problems and useful solutions.",
  },
];

export const PRINCIPLES: PrincipleItem[] = [
  {
    index: "01",
    title: "Curiosity with discipline",
    detail: "Explore widely, but return to fundamentals and finish what I start.",
  },
  {
    index: "02",
    title: "Evidence over exaggeration",
    detail: "Say what has been tested, what is uncertain and what needs improvement.",
  },
  {
    index: "03",
    title: "Useful over impressive",
    detail: "Build for a real purpose, not only for appearance or attention.",
  },
  {
    index: "04",
    title: "Learning through making",
    detail: "Use prototypes, experiments and setbacks as honest feedback.",
  },
  {
    index: "05",
    title: "Long-term thinking",
    detail: "Develop real skills and judgement before chasing titles or scale.",
  },
  {
    index: "06",
    title: "Respect for the user",
    detail: "Consider safety, reliability, accessibility and the actual human experience.",
  },
];

export const CONTACT_LINKS: ContactLink[] = [
  { label: "Email", value: "Add in src/data/portfolio.ts", href: "#", isPlaceholder: true },
  { label: "GitHub", value: "Add in src/data/portfolio.ts", href: "#", isPlaceholder: true },
  { label: "LinkedIn", value: "Add in src/data/portfolio.ts", href: "#", isPlaceholder: true },
  { label: "Instagram", value: "Add in src/data/portfolio.ts", href: "#", isPlaceholder: true },
];
