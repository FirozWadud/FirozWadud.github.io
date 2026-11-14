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
    plain:
      "Drones often miss their landing spot because of sensing errors, control limits, wind and operator mistakes. We build a digital twin of the drone, a virtual copy that can be tested safely, and add an error-calculation and optimisation algorithm that helps the real drone land exactly where it should.",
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
    plain:
      "A drone that changes shape to move through the sky, over the ground and underwater, collecting data on water quality and marine debris. The data goes to an offshore station and is then uplinked to a nanosatellite for transmission to the ground.",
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
    plain:
      "How should a rover choose its path on rough ground? We analyse the surface to build detailed terrain maps, use an optimised deep-learning method to pick the path, and add vertical LiDAR for obstacles and elevation changes. Tested on varied terrain, including ground that resembles Mars, with few jerks and oscillations.",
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
  plain: "A tracked robot with a six-joint arm that uses ROS, A* path planning, inverse kinematics and deep-learning detection and tracking to find and reach ripe tomatoes in a greenhouse.",
  caseStudy: "projects/greenhouse-robot/",
};

export const interests = [
  { title: "Computer vision", text: "Detection, tracking and mapping that keep working outside the lab: poor light, rough ground, small hardware." },
  { title: "Edge AI", text: "Pruning, quantizing and benchmarking models until they fit the power and memory limits of the hardware, as with the CubeSat classifier." },
  { title: "Vision-language models", text: "An area I want to go deeper into: combining language and vision for robots." },
  { title: "Agricultural robotics", text: "Low-cost robots for greenhouses and farms, starting from my thesis." },
];
