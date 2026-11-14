// The timeline on the Journey page. kind: study, build, compete, work, teach, research
// Sources: CV and the answers document. Add a line here and rebuild.

export const kinds = {
  study: "Study",
  build: "Build",
  compete: "Compete",
  work: "Work",
  teach: "Teach",
  research: "Research",
};

export const timeline = [
  {
    year: "2017",
    items: [{ kind: "study", title: "Started B.Sc. Computer Science at BRAC University", place: "Dhaka, Bangladesh", text: "September 2017." }],
  },
  {
    year: "2018",
    items: [{ kind: "compete", title: "Runner-up, Model Ship Propulsion Competition", place: "BUET, Bangladesh" }],
  },
  {
    year: "2019",
    items: [
      { kind: "compete", title: "22nd at the University Rover Challenge", place: "Utah, USA", text: "With Mongol-Tori at the Mars Desert Research Station.", href: "projects/mongol-tori/" },
    ],
  },
  {
    year: "2020",
    items: [
      { kind: "build", title: "Led Mongol-Tori through its 2020 season", place: "BRAC University", text: "Autonomous navigation and a new science module were the big upgrades.", href: "projects/mongol-tori/" },
      { kind: "compete", title: "5th at the Indian Rover Challenge", place: "India", text: "January 2020." },
      { kind: "teach", title: "Workshop: Basics of Development Board Programming and ROS", place: "IEEE RAS BRAC University Student Chapter" },
    ],
  },
  {
    year: "2021",
    items: [
      { kind: "compete", title: "3rd and 4th at the virtual University Rover Challenge", place: "Online", text: "The 2020 and 2021 seasons.", href: "projects/mongol-tori/" },
      { kind: "compete", title: "Global Finalist, NASA Earth Observation Hackathon" },
      { kind: "compete", title: "4th in the local round of the JAXA Kibo Robot Programming Challenge", text: "As team lead, programming the free-flying robots Astrobee and Int-Ball." },
      { kind: "work", title: "Student researcher at United Purpose", place: "Dhaka, Bangladesh", text: "From November 2021: IoT devices that anticipate fire and waterlogging risk in slum areas." },
      { kind: "teach", title: "Talk: Challenges of an Autonomous Mars Rover", place: "Mars Society Bangladesh" },
    ],
  },
  {
    year: "2022",
    items: [
      { kind: "compete", title: "4th of five at the ERL Emergency final, and the Perseverance Award", place: "Poznań, Poland", text: "Technical lead of Dichari, the first Bangladeshi team to take part.", href: "projects/dichari/" },
      { kind: "build", title: "Built the greenhouse harvesting robot", text: "B.Sc. thesis with three teammates, accepted in January 2022.", href: "projects/greenhouse-robot/" },
      { kind: "study", title: "Finished the B.Sc.", text: "September 2022." },
      { kind: "teach", title: "Began mentoring Mongol-Tori and co-advising RaptorX", text: "Plus the UAVBuzz workshop for the IEEE AESS Student Chapter." },
    ],
  },
  {
    year: "2023",
    items: [
      { kind: "work", title: "Junior computer vision engineer at Lynkeus", place: "Dhaka, Bangladesh", text: "January to June: live face recognition on IP-camera video." },
      { kind: "research", title: "Three conference papers", place: "Istanbul and Baku", text: "A digital twin for UAV precision landing, multi-terrain ocean drones, and terrain-aware navigation for rovers.", href: "research/" },
      { kind: "teach", title: "Started teaching robotics with Kichu Kori, and co-advising a rescue-robotics team", text: "Including a workshop for school students in Saidpur." },
    ],
  },
  {
    year: "2024",
    items: [
      { kind: "research", title: "Research assistant, BRAC University space-systems lab", place: "Dhaka, Bangladesh", text: "February 2024 to August 2025. An Edge-TPU image classifier for a 1U CubeSat, and the flight-computer algorithms for a thrust vector control system. Part of the CubeSat work took me to Kyutech in Japan, to test models under orbital conditions.", href: "projects/#more" },
      { kind: "teach", title: "Co-advisor of the Diganta CanSat team", text: "Plus two workshops for the EEE department: computer vision for robotics, and IoT and embedded systems." },
    ],
  },
  {
    year: "2025",
    items: [
      { kind: "compete", title: "CanSat 2025", place: "USA", text: "Travelled with the Diganta team as co-advisor." },
      { kind: "study", title: "Began the EIT Digital M.Sc. in Autonomous Systems and Intelligent Robotics", place: "Budapest, Hungary", text: "Year one at the Budapest University of Technology and Economics, September 2025 to June 2026.", href: "skills/#courses" },
    ],
  },
  {
    year: "2026",
    items: [
      { kind: "study", title: "EIT Digital summer school", place: "Ankara, Turkey", text: "At Middle East Technical University: design thinking and a property tech startup concept." },
      { kind: "study", title: "Moved to KTH Royal Institute of Technology", place: "Stockholm, Sweden", text: "Year two: estimation, scalable machine learning, embedded systems and research methodology.", href: "skills/#courses" },
    ],
  },
  {
    year: "2027",
    upcoming: true,
    items: [
      { kind: "work", title: "30-credit thesis with industry", place: "Spring 2027", text: "Looking for a thesis internship in computer vision, deep learning and autonomous systems.", href: "contact/" },
      { kind: "research", title: "PhD from autumn 2027", text: "Looking for PhD positions in computer vision, deep learning and autonomous systems." },
    ],
  },
];
