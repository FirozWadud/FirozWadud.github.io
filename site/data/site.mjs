// Everything about the person and the site that is not a project.
// Edit this file (and projects.mjs / research.mjs / journey.mjs), then run: npm run build

export const site = {
  url: "https://firozwadud.github.io",
  name: "Md Firoz Wadud",
  short: "Firoz",
  email: { user: "mdfirozwadud", host: "gmail.com" },
  github: "https://github.com/FirozWadud",
  linkedin: "https://www.linkedin.com/in/firozwadud",
  cv: "assets/cv/Md-Firoz-Wadud-CV.pdf",
  portrait: { img: "portrait", alt: "Portrait of Md Firoz Wadud in a dark blazer against a dark grey backdrop", focus: "50% 22%" },
  role: "M.Sc. student, KTH Royal Institute of Technology",
  city: "Stockholm, Sweden",
  headline: "Computer vision, deep learning and autonomous systems",
  description:
    "Portfolio of Md Firoz Wadud: robots and vision systems built for the real world. Mars rover, rescue robots, a greenhouse harvester, edge AI for a CubeSat, and research papers. M.Sc. student at KTH Royal Institute of Technology.",
  availability: {
    now: "Open to a thesis internship (spring 2027) and part-time work",
    later: "PhD from autumn 2027",
  },
};

export const nav = [
  { key: "work", label: "Work", href: "projects/" },
  { key: "research", label: "Research", href: "research/" },
  { key: "skills", label: "Skills", href: "skills/" },
  { key: "journey", label: "Journey", href: "journey/" },
  { key: "about", label: "About", href: "about/" },
  { key: "contact", label: "Contact", href: "contact/" },
];

// Home: "where do I find what" tiles
export const signposts = [
  { key: "work", title: "Work", text: "A Mars rover, rescue robots, a harvesting robot and smaller builds.", href: "projects/", icon: "wrench" },
  { key: "research", title: "Research", text: "Three conference papers and a robotics thesis.", href: "research/", icon: "book" },
  { key: "skills", title: "Skills", text: "Tools and methods, and the coursework behind them.", href: "skills/", icon: "layers" },
  { key: "journey", title: "Journey", text: "A timeline and a map: where I studied, built and competed.", href: "journey/", icon: "compass" },
  { key: "about", title: "About", text: "The person behind the robots: teaching, sketches, guitar, garden.", href: "about/", icon: "user" },
  { key: "contact", title: "Contact", text: "Say hello, or download my CV.", href: "contact/", icon: "mail" },
];

// Home: credentials strip. Every line is taken from the CV or a linked source.
export const highlights = [
  { big: "4th of 5", small: "European Robotics League Emergency final, Poznań 2022, plus the Perseverance Award", href: "projects/dichari/" },
  { big: "3rd & 4th", small: "Virtual University Rover Challenge, 2020 and 2021 seasons, as team lead", href: "projects/mongol-tori/" },
  { big: "3 papers", small: "IEEE RAST 2023 and two at the International Astronautical Congress 2023", href: "research/" },
  { big: "7 countries", small: "Studied, built, tested and competed in seven countries beyond Bangladesh, across Asia, Europe and North America", href: "journey/" },
];

// Skills, grouped as on the CV. "usedIn" links a group to the projects that prove it.
export const skills = [
  {
    key: "vision", title: "Computer vision", blurb: "Seeing, tracking and mapping, from a camera frame to a decision.",
    items: ["OpenCV", "dlib", "YOLO", "Detection and tracking", "Face recognition", "Point clouds"],
    usedIn: ["greenhouse-robot", "dichari", "mongol-tori"],
  },
  {
    key: "ml", title: "Machine and deep learning", blurb: "Training, benchmarking and shrinking models until they fit the hardware.",
    items: ["PyTorch", "TensorFlow and Keras", "ONNX", "Transformers and ViT", "Model benchmarking"],
    usedIn: ["greenhouse-robot"],
  },
  {
    key: "robotics", title: "Robotics and autonomy", blurb: "From simulation to a robot that drives, flies and picks things up.",
    items: ["ROS", "Gazebo", "SLAM", "LiDAR", "Intel RealSense", "6-DOF arms", "Inverse kinematics", "Kalman and particle filters", "PLC and industrial robot programming"],
    usedIn: ["mongol-tori", "dichari", "greenhouse-robot"],
  },
  {
    key: "edge", title: "Edge AI and IoT", blurb: "Making it run on small, power-limited hardware, in real time.",
    items: ["Edge TPU", "TensorFlow Lite", "Pruning and quantization", "Jetson Nano", "Raspberry Pi", "Real-time scheduling", "Sockets", "MQTT"],
    usedIn: ["greenhouse-robot", "mongol-tori"],
  },
  {
    key: "programming", title: "Programming", blurb: "The everyday toolbox.",
    items: ["Python", "C++", "C", "MATLAB", "Java", "Linux", "Git"],
    usedIn: [],
  },
  {
    key: "design", title: "Design and UAV", blurb: "Mechanics, electronics and flight hardware.",
    items: ["SolidWorks", "Proteus", "Pixhawk", "Mission Planner"],
    usedIn: ["mongol-tori", "dichari"],
  },
];

export const interests = ["Computer vision", "Vision-language models", "Edge AI", "Agricultural robotics"];

export const languages = [
  { name: "English", level: "fluent (IELTS 7.0)" },
  { name: "Bengali", level: "native" },
];

// Coursework at a glance. school: BRAC, BME, KTH. "now" marks courses of the current year.
// themes: math, ml, vision, robotics, embedded, software, research
export const schools = {
  BRAC: { name: "BRAC University", place: "Dhaka", span: "B.Sc. Computer Science, 2017–2022", note: "Foundations: mathematics, computing, electronics" },
  BME: { name: "Budapest University of Technology and Economics", place: "Budapest", span: "M.Sc. year 1, 2025–2026", note: "EIT Digital entry year: learning, vision, control" },
  KTH: { name: "KTH Royal Institute of Technology", place: "Stockholm", span: "M.Sc. year 2, 2026–2027", note: "EIT Digital exit year: estimation, scalable learning, embedded systems" },
};

export const themes = [
  { key: "math", label: "Maths and statistics" },
  { key: "ml", label: "Machine learning and AI" },
  { key: "vision", label: "Vision and perception" },
  { key: "robotics", label: "Robotics and control" },
  { key: "embedded", label: "Embedded and electronics" },
  { key: "software", label: "Computer science core" },
  { key: "research", label: "Research and management" },
];

export const courses = [
  // KTH (this year)
  { school: "KTH", title: "Applied Estimation", detail: "Kalman and particle filters", themes: ["vision", "robotics", "math"], now: true },
  { school: "KTH", title: "Scalable Machine Learning and Deep Learning", themes: ["ml"], now: true },
  { school: "KTH", title: "Embedded Systems", themes: ["embedded"], now: true },
  { school: "KTH", title: "Research Methodology", themes: ["research"], now: true },
  // BME
  { school: "BME", title: "Deep Learning", detail: "labs: Tacotron 2 vs FastPitch speech synthesis, a Vision Transformer written from scratch", themes: ["ml"] },
  { school: "BME", title: "Machine Learning", themes: ["ml"] },
  { school: "BME", title: "Embedded Artificial Intelligence", themes: ["ml", "embedded"] },
  { school: "BME", title: "Computer Vision Systems", themes: ["vision"] },
  { school: "BME", title: "Control Engineering and Image Processing Laboratory", themes: ["vision", "robotics"] },
  { school: "BME", title: "AI-Based Control", themes: ["robotics", "ml"] },
  { school: "BME", title: "V2X Communication Technologies of Autonomous Vehicles", themes: ["robotics", "embedded"] },
  { school: "BME", title: "Advanced Mathematics for Electrical Engineers: Linear Algebra", themes: ["math"] },
  { school: "BME", title: "Innovation and Entrepreneurship Basics", themes: ["research"] },
  { school: "BME", title: "Business Development Laboratory I and II", themes: ["research"] },
  { school: "BME", title: "Engineering Management", themes: ["research"] },
  { school: "BME", title: "Project Management", themes: ["research"] },
  // BRAC
  { school: "BRAC", title: "Mathematics I, II and IV", detail: "calculus, differential equations, linear algebra and Fourier analysis", themes: ["math"] },
  { school: "BRAC", title: "Statistics and Probability", themes: ["math"] },
  { school: "BRAC", title: "Artificial Intelligence", themes: ["ml"] },
  { school: "BRAC", title: "Introduction to Robotics", themes: ["robotics"] },
  { school: "BRAC", title: "Computer Graphics", themes: ["vision", "software"] },
  { school: "BRAC", title: "Circuits and Electronics", themes: ["embedded"] },
  { school: "BRAC", title: "Microprocessors", themes: ["embedded"] },
  { school: "BRAC", title: "Computer Interfacing", themes: ["embedded"] },
  { school: "BRAC", title: "Computer Architecture", themes: ["embedded", "software"] },
  { school: "BRAC", title: "Data Communications", themes: ["embedded"] },
  { school: "BRAC", title: "Programming Language I and II", themes: ["software"] },
  { school: "BRAC", title: "Data Structures", themes: ["software"] },
  { school: "BRAC", title: "Database Systems", themes: ["software"] },
  { school: "BRAC", title: "Automata and Computability", themes: ["software"] },
  { school: "BRAC", title: "Compiler Design", themes: ["software"] },
  { school: "BRAC", title: "Software Engineering", themes: ["software"] },
  { school: "BRAC", title: "Project and Thesis", detail: "the greenhouse robot", themes: ["robotics", "vision"], link: "projects/greenhouse-robot/" },
];

// Teaching and mentoring (from the CV; the Alter line follows the wording you asked for)
export const mentoring = [
  { name: "Kichu Kori", role: "Instructor", text: "Teaching robotics to school students.", since: "2023 to present" },
  { name: "Mongol-Tori", role: "Mentor", text: "BRAC University's Mars rover team, the one I led in 2020 and 2021.", since: "2022 to present", link: "projects/mongol-tori/" },
  { name: "RaptorX", role: "Co-advisor", text: "A VTOL drone team.", since: "2022 to present" },
  { name: "Alter", role: "Co-advisor", text: "A university rescue-robotics team.", since: "2023 to present" },
  { name: "Diganta", role: "Co-advisor", text: "A CanSat team. I travelled with them to CanSat 2025 in the USA.", since: "2024 to present" },
];

export const workshops = [
  { year: "2024", title: "Basics of Computer Vision for Robotics", where: "EEE department, BRAC University" },
  { year: "2024", title: "Basics of IoT and Embedded Systems", where: "EEE department, BRAC University" },
  { year: "2023", title: "Robotics and Intelligent Systems", where: "Workshop for school students, Kichu Kori, Saidpur" },
  { year: "2022", title: "UAVBuzz: Practical Approach to Build a UAV", where: "IEEE AESS Student Chapter, BRAC University" },
  { year: "2021", title: "Challenges of an Autonomous Mars Rover", where: "Mars Society Bangladesh" },
  { year: "2020", title: "Basics of Development Board Programming and ROS", where: "IEEE RAS BRAC University Student Chapter" },
];

export const awards = [
  { year: "2022", text: "4th place and Perseverance Award, European Robotics League Emergency, Poland" },
  { year: "2021", text: "3rd and 4th place, University Rover Challenge (virtual seasons 2020 and 2021)" },
  { year: "2021", text: "Global Finalist, NASA Earth Observation Hackathon" },
  { year: "2021", text: "4th place (local round), JAXA Kibo Robot Programming Challenge" },
  { year: "2020", text: "5th place, Indian Rover Challenge" },
  { year: "2019", text: "22nd place, University Rover Challenge, Utah, USA" },
  { year: "2018", text: "Runner-up, Model Ship Propulsion Competition, BUET, Bangladesh" },
];

// Where I have been. Only places confirmed in the answers document. lon/lat for the map.
// "zoom" decides which map view shows the pin without crowding.
export const places = [
  {
    key: "dhaka", name: "Dhaka", country: "Bangladesh", lon: 90.4125, lat: 23.8103, when: "2017 to 2025",
    text: "Home base. B.Sc. at BRAC University, then research assistant in its space-systems lab. This is where Mongol-Tori, Dichari and the CubeSat work happened.",
    links: [{ label: "Mongol-Tori", href: "projects/mongol-tori/" }, { label: "Dichari", href: "projects/dichari/" }],
  },
  {
    key: "utah", name: "Utah", country: "USA", lon: -110.7919, lat: 38.4064, when: "2019 and 2025",
    text: "The University Rover Challenge is held at the Mars Desert Research Station, where Mongol-Tori finished 22nd in 2019. I returned to the USA in 2025 with the Diganta CanSat team, as their co-advisor.",
    links: [{ label: "Mongol-Tori", href: "projects/mongol-tori/" }],
    photo: { img: "mongoltori-mdrs-2019", alt: "The Mongol-Tori team and rover beside the Mars Desert Research Station sign in the Utah desert", focus: "50% 60%" },
  },
  {
    key: "india", name: "India", country: "India", lon: 78.96, lat: 22.8, when: "January 2020",
    text: "The Indian Rover Challenge, where Mongol-Tori placed 5th.",
    links: [{ label: "Mongol-Tori", href: "projects/mongol-tori/" }],
  },
  {
    key: "poznan", name: "Poznań", country: "Poland", lon: 16.9252, lat: 52.4064, when: "June 2022",
    text: "The European Robotics League Emergency final. Dichari was the first Bangladeshi team to take part, finished 4th of five invited teams and won the Perseverance Award.",
    links: [{ label: "Dichari", href: "projects/dichari/" }],
    photo: { img: "dichari-poznan-2022", alt: "The Dichari team and the other finalists standing in a field in front of a hangar in Poznań, with their rescue robots in front", focus: "30% 50%" },
  },
  {
    key: "budapest", name: "Budapest", country: "Hungary", lon: 19.0402, lat: 47.4979, when: "2025 to 2026",
    text: "First year of the EIT Digital M.Sc. at the Budapest University of Technology and Economics: deep learning, machine learning, computer vision, embedded AI and control.",
    links: [{ label: "Coursework", href: "skills/#courses" }],
  },
  {
    key: "ankara", name: "Ankara", country: "Turkey", lon: 32.8597, lat: 39.9334, when: "Summer 2026",
    text: "EIT Digital summer school at Middle East Technical University: design thinking workshops and a property tech startup concept.",
    links: [],
  },
  {
    key: "stockholm", name: "Stockholm", country: "Sweden", lon: 18.0686, lat: 59.3293, when: "2026 to 2027",
    text: "Second year of the M.Sc. at KTH Royal Institute of Technology, with a 30-credit thesis in spring 2027.",
    links: [{ label: "Coursework", href: "skills/#courses" }],
  },
  {
    key: "kyutech", name: "Fukuoka Prefecture", country: "Japan", lon: 130.838, lat: 33.892, when: "",
    text: "Visited the Kyushu Institute of Technology (Kyutech) to test CubeSat models under orbital conditions.",
    links: [],
    photo: { img: "japan-kyutech-lab", alt: "Firoz taking a selfie in a Kyutech laboratory with test equipment and a laptop behind him", focus: "60% 40%" },
  },
];

// Country names exactly as in the world-atlas data set (used to tint the map)
export const visitedCountries = ["Bangladesh", "Turkey", "Hungary", "Sweden", "Japan", "United States of America", "Poland", "India"];

// Sketches (About page and Home teaser)
export const sketches = [
  { img: "sketch-guitarist", alt: "Pencil drawing of a long-haired man sitting on wide steps playing an acoustic guitar, with trees and buildings fading into the distance", caption: "A guitarist on the steps. Pencil, one-point perspective." },
  { img: "sketch-desk", alt: "Pencil drawing of a person working at a laptop on a folding desk in a bright room, with a stack of books on the floor", caption: "A desk by the window. Pencil." },
  { img: "sketch-colour-figure", alt: "A standing human figure filled with a pattern of colourful leaves, flowers and hearts", caption: "Leaves and flowers. Colour pens on paper." },
  { img: "sketch-corridor", alt: "Pencil drawing of a long corridor in strong one-point perspective with arched openings along its side", caption: "A corridor in one-point perspective." },
  { img: "sketch-pavilion", alt: "Pencil drawing of a two-storey modern house with a flat roof in two-point perspective", caption: "A house in two-point perspective." },
];
