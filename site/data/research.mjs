// Research page: papers, thesis, interests. Authors are listed in the order printed on each paper.

export const me = "Md. Firoz Wadud";

export const papers = [
  {
    id: "rast",
    short: "IEEE RAST 2023, Istanbul",
    title: "Landing with Confidence: The Role of Digital Twin in UAV Precision Landing",
    authors: ["Jahir Uddin", "Md. Firoz Wadud", "Rezwana Ashrafi", "Md Golam Rabiul Alam", "Md Khalilur Rhaman"],
    venue: "2023 10th International Conference on Recent Advances in Air and Space Technologies (RAST)",
    publisher: "IEEE",
    place: "Istanbul, Turkey",
    year: 2023,
    doi: "10.1109/RAST57548.2023.10197983",
    link: { label: "doi.org/10.1109/RAST57548.2023.10197983", href: "https://doi.org/10.1109/RAST57548.2023.10197983" },
    doodle: "docLanding",
    plain: "Drones miss their landing spot. We built a virtual copy of the drone, a digital twin, and an algorithm that corrects the error, so the real one lands where it should.",
    keywords: ["UAV", "Digital twin", "Precision landing", "ROS"],
  },
  {
    id: "ocean",
    short: "International Astronautical Congress 2023, Baku",
    title: "Multi-Terrain Drones For End-To-End Ocean Monitoring And Protection",
    authors: ["Jahir Uddin", "Md. Mahbub Ul Haque", "MD Firoz Wadud", "Muntasir Ahad", "Sihab Sahariar", "Shams Fardous Arnab", "Rehnuma Binta Shahriar", "Rafi Musfiq Rahman", "Abdulla Hil Kafi"],
    venue: "74th International Astronautical Congress (IAC)",
    publisher: "International Astronautical Federation",
    place: "Baku, Azerbaijan, 2 to 6 October 2023",
    year: 2023,
    code: "IAC-23-B1.3.1.x79710",
    link: { label: "IAF directory entry", href: "https://iafastro.directory/iac/paper/id/79710/summary/" },
    doodle: "oceanDrone",
    plain: "A drone that changes shape to move through air, over ground and under water, collecting data on water quality and marine debris. The data goes up to a nanosatellite.",
    keywords: ["Multi-terrain drone", "Ocean monitoring", "Marine debris", "Satellite communication"],
  },
  {
    id: "ugv",
    short: "International Astronautical Congress 2023, Baku",
    title: "Optimizing Autonomous Navigation of Unmanned Ground Vehicles in Challenging Terrain through Surface Analysis and AI",
    authors: ["Jahir Uddin", "Md. Mahbub Ul Haque", "Sihab Sahariar", "MD Firoz Wadud", "Rehnuma Binta Shahriar", "Amanto Amin Chamon", "Abdulla Hil Kafi"],
    venue: "74th International Astronautical Congress (IAC)",
    publisher: "International Astronautical Federation",
    place: "Baku, Azerbaijan, 2 to 6 October 2023",
    year: 2023,
    code: "IAC-23-A3.IP.45.x79689",
    doodle: "terrainDoodle",
    plain: "How should a rover pick its path on rough ground? We map the terrain, choose the path with a deep-learning method, and add a vertical LiDAR for obstacles and slopes.",
    keywords: ["Autonomous navigation", "Terrain maps", "Surface classification", "LiDAR", "CNN"],
  },
];

export const thesis = {
  title: "Greenhouse monitoring and harvesting mobile robot with 6DOF manipulator utilizing ROS, inverse kinematics and deep learning models",
  authors: ["Md. Hashibul Islam", "Md. Firoz Wadud", "Md. Raihan Rahman", "A S M Hasibul Alam"],
  school: "B.Sc. thesis, Department of Computer Science and Engineering, BRAC University",
  date: "January 2022",
  short: "B.Sc. thesis, BRAC University",
  supervisors: "Supervised by Dr Md. Khalilur Rhaman, co-supervised by Dr Md. Golam Rabiul Alam",
  doodle: "thesisDoodle",
  plain: "A tracked robot with a six-joint arm that finds ripe tomatoes in a greenhouse and reaches out to pick them.",
  caseStudy: "projects/greenhouse-robot/",
  link: "https://hdl.handle.net/10361/21813",
};

// Questions I want to work on next. Shown as open boxes on the Research page.
export const interests = [
  { title: "Computer vision that works outside the lab", text: "Poor light, rough ground, small hardware." },
  { title: "Edge AI", text: "Models that fit the power and memory of the board." },
  { title: "Vision-language models for robots", text: "Language and vision together. The next thing I want to learn properly." },
  { title: "Agricultural robotics", text: "Low-cost robots for greenhouses and farms, starting from my thesis." },
];
