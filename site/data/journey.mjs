// The timeline on the Journey page. kind: study, build, compete, work, teach, research
// Sources: CV and the answers document. Add a line here and rebuild.
// Keep each entry to a title and, at most, one short line of text.
// A year can also carry one picture in the margin: pic: { img, alt, caption } for a photo, or pic: { art, caption } for a pen drawing from lib/art.mjs.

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
    items: [{ kind: "study", title: "Started B.Sc. Computer Science", place: "BRAC University, Dhaka" }],
  },
  {
    year: "2018",
    items: [{ kind: "compete", title: "Runner-up, Model Ship Propulsion Competition", place: "BUET, Bangladesh" }],
  },
  {
    year: "2019",
    pic: { img: "mongoltori-mdrs-2019", alt: "The Mongol-Tori team and rover beside the Mars Desert Research Station sign in the Utah desert", focus: "50% 60%", caption: "Utah, 2019" },
    items: [
      { kind: "compete", title: "22nd at the University Rover Challenge", place: "Utah, USA", text: "At the Mars Desert Research Station.", href: "projects/mongol-tori/" },
    ],
  },
  {
    year: "2020",
    items: [
      { kind: "build", title: "Mongol-Tori rover, 2020 season", place: "BRAC University", text: "Autonomous driving and a new science module.", href: "projects/mongol-tori/" },
      { kind: "compete", title: "5th at the Indian Rover Challenge", place: "Chennai, India" },
      { kind: "teach", title: "Workshop: development boards and ROS", place: "IEEE RAS student chapter, BRAC" },
    ],
  },
  {
    year: "2021",
    items: [
      { kind: "compete", title: "3rd and 4th at the virtual University Rover Challenge", place: "Online", text: "Seasons 2020 and 2021.", href: "projects/mongol-tori/" },
      { kind: "compete", title: "Global Finalist, NASA Earth Observation Hackathon" },
      { kind: "compete", title: "4th in the JAXA Kibo Robot Programming Challenge, local round", text: "Programming the Astrobee and Int-Ball robots." },
      { kind: "work", title: "Student researcher at United Purpose", place: "Dhaka, Bangladesh", text: "IoT devices for slum areas, including a text-message fire alarm.", href: "projects/fire-alerts/" },
      { kind: "teach", title: "Talk: Challenges of an Autonomous Mars Rover", place: "Mars Society Bangladesh" },
    ],
  },
  {
    year: "2022",
    pic: { img: "dichari-poznan-2022", alt: "The Dichari team and the other finalists standing in a field in front of a hangar in Poznań, with their rescue robots in front", focus: "30% 50%", caption: "Poznań, 2022" },
    items: [
      { kind: "compete", title: "4th of five at the ERL Emergency final, and the Perseverance Award", place: "Poznań, Poland", text: "Dichari, the first Bangladeshi team to take part.", href: "projects/dichari/" },
      { kind: "build", title: "Greenhouse harvesting robot", text: "B.Sc. thesis, with three teammates.", href: "projects/greenhouse-robot/" },
      { kind: "study", title: "Finished the B.Sc." },
      { kind: "teach", title: "Began mentoring Mongol-Tori and co-advising RaptorX" },
    ],
  },
  {
    year: "2023",
    pic: { art: "docLanding", caption: "a drone and its digital twin" },
    items: [
      { kind: "work", title: "Junior computer vision engineer at Lynkeus", place: "Dhaka, Bangladesh", text: "Live face recognition on IP-camera video." },
      { kind: "research", title: "Three conference papers", place: "Istanbul and Baku", text: "Digital twins, ocean drones and rover navigation.", href: "research/" },
      { kind: "teach", title: "Began teaching robotics with Kichu Kori, and co-advising a rescue-robotics team" },
    ],
  },
  {
    year: "2024",
    pic: { img: "japan-kyutech-lab", alt: "Firoz taking a selfie in a Kyutech laboratory with test equipment and a laptop behind him", focus: "60% 40%", caption: "Kyutech lab, Fukuoka" },
    items: [
      { kind: "research", title: "Research assistant in a space-systems lab", place: "BRAC University, Dhaka", text: "Edge AI for a 1U CubeSat and flight algorithms for thrust vector control. Models tested at Kyutech, Japan.", href: "projects/#more" },
      { kind: "teach", title: "Co-advisor of the Diganta CanSat team" },
    ],
  },
  {
    year: "2025",
    items: [
      { kind: "compete", title: "CanSat 2025", place: "Virginia, USA", text: "As a mentor of the Diganta team." },
      { kind: "study", title: "EIT Digital M.Sc. in Autonomous Systems and Intelligent Robotics, year one", place: "BME, Budapest, Hungary", href: "skills/#courses" },
      { kind: "study", title: "EIT Digital kick-off event", place: "Bari, Italy" },
    ],
  },
  {
    year: "2026",
    items: [
      { kind: "study", title: "EIT Digital summer school", place: "METU, Ankara, Turkey", text: "Design thinking and a startup concept." },
      { kind: "study", title: "Moved to KTH for year two", place: "Stockholm, Sweden", text: "Estimation, scalable learning, embedded systems.", href: "skills/#courses" },
    ],
  },
  {
    year: "2027",
    upcoming: true,
    items: [
      { kind: "work", title: "30-credit thesis with industry", place: "Spring 2027", text: "Looking for a thesis internship in computer vision, deep learning and autonomous systems.", href: "contact/" },
      { kind: "research", title: "PhD from autumn 2027", text: "Looking for PhD positions in the same areas." },
    ],
  },
];
