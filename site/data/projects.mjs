// Projects. A project with page: true gets its own case-study page.
// Others appear as short entries on the Work page. To promote one, add the fields below and set page: true.
//
// How a case-study page is built, top to bottom:
//   head      title, tagline, chips, and the annotated photo (hero.marks names a drawing in lib/art.mjs)
//   facts     the small ruled card, plus the outcomes (red ticks)
//   plates    drawings and figures with one sentence each:  { id, title, text, art }  or  { id, title, log: [...] }
//   sections  the long version, folded away under "The full story"
//   gallery   photos as taped prints
//   links     press and code
//
// Content blocks inside a section: { p }, { ul }, { cards:[{title,text}] }, { stats:[{n,label}] },
// { table:{head,rows} }, { figure:{img,alt,caption} }, { steps:[{title,text}] }, { note }, { cols:[{title,ul}] }
// Inline markup in text: **bold**, *italic*, [label](url)
// Optional: ogLead (the line on the share-preview card, if the tagline is too long for it), hero.ogFocus (crop of the photo on that card)
// Write the way you talk. No em dashes.

export const projects = [
  // ───────────────────────────── Dichari ─────────────────────────────
  {
    slug: "dichari",
    page: true,
    featured: true,
    title: "Dichari",
    kicker: "Rescue robots, European Robotics League Emergency",
    tagline: "A rover and a drone that map a building and bring first-aid kits to survivors.",
    summary: "A rover and a drone that map a disaster scene together and deliver first-aid kits.",
    date: "2022",
    note: "first Bangladeshi team in the final",
    result: ["4th of 5", "invited teams at the final in Poland, and the Perseverance Award"],
    role: "Mapping, autonomous flight, payload release",
    years: "2022",
    tags: ["robotics", "vision", "competition"],
    chips: ["LiDAR", "Point clouds", "SLAM", "Object tracking", "UAV"],
    hero: { img: "dichari-rover", alt: "The Dichari tracked rescue rover with a mast and beacon on a grassy dune", focus: "50% 40%", marks: "dichari-rover" },
    card: { img: "dichari-rover", alt: "The Dichari tracked rescue rover with a mast and beacon on a grassy dune", focus: "50% 40%" },
    facts: [
      ["my part", "Mapping, autonomous flight, payload release, and the plan for what each robot does."],
      ["event", "European Robotics League (ERL) Emergency, final in Poznań, Poland, 20 to 24 June 2022"],
      ["team", "BRAC University students. Advisor: Abdulla Hil Kafi. Co-advisor: Dr Md. Khalilur Rhaman."],
      ["code", "[BRACU-DICHARI on GitHub](https://github.com/BRACU-DICHARI)"],
    ],
    outcomes: [
      { n: "1st", label: "Bangladeshi team to take part in the final" },
      { n: "4th of 5", label: "invited teams, after a weak first round" },
      { n: "Award", label: "Perseverance Award" },
    ],
    plates: [
      {
        id: "mission",
        title: "Two robots, one mission",
        art: "mission",
        text: "The drone maps the building from above. The rover goes in. Each mannequin gets a first-aid kit.",
      },
      {
        id: "how-it-went",
        title: "How it went",
        log: [
          { mark: "cross", label: "Trial 1", text: "A rough start. The weather, and a few wrong assumptions." },
          { mark: "arrow", label: "In between", text: "Stop, fix what we can, adjust." },
          { mark: "tick", label: "Last trial", text: "Every task done, by hand and on its own. The best score of the week." },
        ],
      },
    ],
    sections: [
      {
        id: "challenge", title: "The challenge",
        blocks: [
          { p: "ERL Emergency asks international teams to survey a disaster scene, collect data, search for specific objects and identify hazards, all against the clock. Dichari had to get through two rounds of qualification first: a written application with a system description and team CVs, then a video showing the rover and the drone completing small tasks set by the organisers." },
          {
            cards: [
              { title: "Mission A: deliver kits", text: "Find two mannequins, one outdoors and one indoors, and deliver a commercial first-aid kit (under 30 × 30 × 30 cm and 0.5 kg) to each." },
              { title: "Mission B: map the building", text: "Inspect and map a single-storey building before entering: find damage to the building and surroundings, and a suitable entrance. Robots must detect and avoid obstacles by themselves." },
            ],
          },
          { p: "Teams could work autonomously, semi-autonomously or by teleoperation. Each team had five trials over three days, 33 tasks in all, and the average of the trials counted." },
        ],
      },
      {
        id: "system", title: "The system",
        blocks: [
          { p: "A **rover** that crosses rough ground, maps its surroundings and detects obstacles, and a **drone** that surveys the scene from above and delivers payloads to survivors. Together they cover more than either could alone." },
          {
            cols: [
              { title: "Rover (UGV)", ul: ["Autonomous navigation", "Object detection and avoidance", "Simultaneous localisation and mapping (SLAM)", "Pick and drop, rescue mission"] },
              { title: "Drone (UAV)", ul: ["Autonomous navigation and SLAM", "Object detection and avoidance", "Pick and drop, up to 1 kg of payload", "Autonomous flights that cover a set area and return to the launch point, avoiding obstacles in windy weather"] },
            ],
          },
          { p: "My part was the technical side: indoor, outdoor and aerial mapping, the payload release mechanism, and the autonomous flights, using LiDAR, point clouds and object tracking." },
        ],
      },
      {
        id: "result", title: "How it went",
        blocks: [
          { p: "The first round went badly. The weather did not help, and a few things we had assumed turned out to be wrong. The team stopped, fixed what it could, and kept adjusting between trials. By the last trial the rover completed every task both manually and autonomously, the best-scoring trial of the week." },
          { p: "Dichari finished **4th of five invited teams**, was the first Bangladeshi team to compete at the final stage, and won the **Perseverance Award**. Other finalists included teams from Poznań University of Technology and Łódź University of Technology." },
        ],
      },
      {
        id: "learned", title: "What we took away",
        blocks: [
          { p: "After the competition the team wrote down what it learned, for the next group. Three lists that I still agree with:" },
          {
            cols: [
              { title: "What we learned", ul: ["How state-of-the-art equipment is used in practice", "Where we stood in robotics at international level", "Coordination, following instructions and punctuality matter", "Stay patient when conditions turn against you", "Our own strengths and limits"] },
              { title: "What we would improve", ul: ["The mechanical structure", "Newer approaches to autonomous traversal", "Plan around when components can actually be bought", "Research work and competitions have to run side by side"] },
              { title: "For the next team", ul: ["A learning mindset beats a competitive one", "Split the workload into small pieces", "Keep a Gantt chart and finish on time", "Respect every opinion in the team", "Make room for everyone to flourish"] },
            ],
          },
        ],
      },
    ],
    gallery: [
      { img: "dichari-poznan-2022", alt: "The Dichari team and the other finalists standing in a field in front of a hangar in Poznań, with their robots in front", caption: "All the finalists in Poznań, June 2022.", wide: true, focus: "30% 50%" },
      { img: "dichari-drone-prep", alt: "Team members kneeling under a blue tent preparing a drone with a radio controller", caption: "Preparing the drone before a trial." },
      { img: "dichari-team", alt: "The Dichari team in matching shirts holding a Bangladeshi flag in front of a hangar", caption: "The team in Poznań." },
      { img: "dichari-rover", alt: "The Dichari tracked rescue rover with a mast and beacon on a grassy dune", caption: "The rover." },
    ],
    links: [
      { label: "BracU Dichari: first Bangladeshi team to qualify for the European Robotics League", href: "https://www.tbsnews.net/bangladesh/education/bracu-dichari-first-bangladeshi-team-qualify-european-robotics-league-erl", note: "The Business Standard" },
      { label: "Team BRAC University makes it to the top 5 of the European Robotics League", href: "https://www.thedailystar.net/tech-startup/news/team-brac-university-makes-it-the-top-5-the-european-robotics-league-3019991", note: "The Daily Star" },
      { label: "BracU Dichari: A Bangladeshi robotics team on the world stage", href: "https://www.tbsnews.net/features/pursuit/bracu-dichari-bangladeshi-robotics-team-world-stage-479498", note: "The Business Standard, August 2022" },
      { label: "BRACU-DICHARI on GitHub", href: "https://github.com/BRACU-DICHARI", note: "Code and documentation" },
    ],
  },

  // ───────────────────────────── Greenhouse robot ─────────────────────────────
  {
    slug: "greenhouse-robot",
    page: true,
    featured: true,
    title: "Greenhouse harvesting robot",
    kicker: "B.Sc. thesis, ROS and deep learning",
    tagline: "A tracked robot with a six-joint arm that finds ripe tomatoes and reaches out to pick them.",
    summary: "My B.Sc. thesis with three teammates: a tracked robot that sees ripe tomatoes and picks them.",
    date: "2021 to 2022",
    note: "my B.Sc. thesis, with three teammates",
    result: ["0.85 mAP", "for the best detector on a Jetson Nano (YOLOR), at 2.5 frames per second"],
    role: "ROS integration and the vision models",
    years: "2021 to 2022",
    tags: ["robotics", "vision", "edge"],
    chips: ["ROS", "Gazebo", "A* path planning", "Inverse kinematics", "YOLO", "DeepSORT", "Jetson Nano"],
    hero: { img: "greenhouse-robot", alt: "The tracked greenhouse robot with its arm raised, holding a yellow fruit in its gripper", focus: "55% 40%", marks: "greenhouse-robot" },
    card: { img: "greenhouse-robot", alt: "The tracked greenhouse robot with its arm raised, holding a yellow fruit in its gripper", focus: "55% 40%" },
    facts: [
      ["my part", "The ROS side (nodes, topics, and the URDF model in Gazebo and RViz) and the vision models (dataset, detectors, tracking)."],
      ["what", "B.Sc. thesis, Computer Science and Engineering, BRAC University. [Read the full thesis](https://hdl.handle.net/10361/21813)."],
      ["team", "Md. Hashibul Islam, Md. Firoz Wadud, Md. Raihan Rahman and A S M Hasibul Alam"],
      ["supervisors", "Dr Md. Khalilur Rhaman (supervisor), Dr Md. Golam Rabiul Alam (co-supervisor)"],
      ["built from", "Parts you can buy in a local market: an Arduino, a Raspberry Pi, a Jetson Nano and linear actuators"],
    ],
    outcomes: [
      { n: "6-DOF", label: "arm, driven by inverse kinematics" },
      { n: "0.85 mAP", label: "best detector on a Jetson Nano (YOLOR), at 2.5 FPS" },
      { n: "14,346", label: "tomatoes in our own night-time dataset, after augmentation" },
    ],
    plates: [
      {
        id: "see-follow-reach",
        title: "See, follow, reach",
        art: "pipeline",
        text: "A camera finds a ripe tomato. Tracking keeps hold of it. Inverse kinematics turns its position into joint angles for the arm.",
      },
      {
        id: "accuracy-or-speed",
        title: "Accuracy or speed?",
        art: "tradeoff",
        text: "Four detectors on the robot's own Jetson Nano. YOLOR was the most accurate, at 2.5 frames per second.",
      },
    ],
    sections: [
      {
        id: "idea", title: "The idea",
        blocks: [
          { p: "Climate change and the loss of fertile land push farming into greenhouses. We wanted a robot that could live there: monitor the soil and the air, count the fruit, and pick it when it is ripe. We also wanted it to be cheap enough to matter, so every part is something you can buy in a local market: an Arduino, a Raspberry Pi, an NVIDIA Jetson Nano, feedback linear actuators and motor drivers." },
        ],
      },
      {
        id: "robot", title: "The robot",
        blocks: [
          {
            cards: [
              { title: "Moves", text: "A tracked base for mud and soil. The greenhouse is cut into a grid and an A* search finds the shortest path between plant beds, with ROS and Gazebo tying it together." },
              { title: "Reaches", text: "A six-degree-of-freedom arm built on feedback linear actuators. An Arduino reads the actuators' analog position, and we map those readings to joint angles in radians." },
              { title: "Solves", text: "Inverse kinematics (pseudo-inverse of the Jacobian) turns a target point in space into joint angles, so the gripper reaches the fruit." },
              { title: "Sees", text: "Cameras and a detection-and-tracking pipeline pick out ripe and unripe tomatoes, keep following each one, and check leaves for disease." },
            ],
          },
          { p: "Everything runs on ROS. I set up its nodes and topics, and a URDF model of the robot in Gazebo and RViz: the joint angles go to the model first, so each arm motion can be checked before the real arm moves. A Python GUI gives manual and automatic control, a **Raspberry Pi** or **Jetson Nano** runs the high-level software, and three motor drivers move the arm." },
        ],
      },
      {
        id: "vision", title: "Teaching it to see tomatoes",
        blocks: [
          { p: "No public dataset matched our greenhouse, so I collected one: tomatoes photographed at night with a 50-lumen flashlight, and at different times of day. I cropped, re-exposed, rotated and sheared the images to avoid underfitting: 332 night images grew to 4,782 images with 14,346 labelled tomatoes. I combined these with public tomato sets and trained several detectors by transfer learning." },
          { p: "For disease, we compared OpenAI's CLIP with ResNet-34 as classifiers on eight tomato leaf classes (9,978 images from a public plant-disease set). Detected fruit is then followed from frame to frame with DeepSORT." },
          {
            table: {
              head: ["Detector on a Jetson Nano", "mAP", "Frames per second"],
              rows: [["YOLOv5n", "0.65", "4"], ["YOLOv5s", "0.74", "3"], ["Detectron2", "0.78", "2.7"], ["YOLOR", "0.85", "2.5"]],
              caption: "Accuracy against speed on the robot's own computer. The thesis picked the Jetson Nano for its speed, size and flexibility, and YOLOR with DeepSORT as the best fit. For comparison, YOLOv5n runs at 23 FPS on a GTX 1650 GPU and 0.7 FPS on a Raspberry Pi 4.",
            },
          },
        ],
      },
      {
        id: "lessons", title: "What it taught us",
        blocks: [
          {
            ul: [
              "**ROS gets heavy as it grows.** With many nodes and topics, the stream of data from the controlling laptop to the robot's computer was slow. Sending data only when new data was produced, instead of continuously, fixed the latency.",
              "**Inference speed is the real budget.** Small boards run these models at a few frames per second, which shapes everything else: how fast the robot can move and how it tracks.",
              "**Kinematics is the hard part of picking.** Finding the 3D position of the end effector was one of the hardest parts, and converting actuator readings into joint angles needed care.",
            ],
          },
        ],
      },
    ],
    gallery: [
      { img: "greenhouse-robot", alt: "The tracked greenhouse robot with its arm raised, holding a yellow fruit in its gripper", caption: "The finished robot.", focus: "55% 40%" },
      { img: "greenhouse-electronics", alt: "The robot's control box opened to show an Arduino, a Raspberry Pi and motor drivers glowing under red lights", caption: "Inside the control box: a Raspberry Pi, an Arduino and three motor drivers." },
      { img: "greenhouse-rviz", alt: "The robot's arm and wheels shown as a 3D model with joint frames in the RViz visualiser", caption: "The arm in the RViz visualiser." },
      { img: "greenhouse-astar", alt: "A grid map where a path found by the A star algorithm routes around black obstacle cells", caption: "A* finding a path around obstacles on the greenhouse grid." },
      { img: "greenhouse-team", alt: "Four students from the thesis team crowding into a selfie in a university room", caption: "The thesis team." },
    ],
    links: [
      { label: "Greenhouse monitoring and harvesting mobile robot with 6DOF manipulator utilizing ROS, inverse kinematics and deep learning models", href: "https://hdl.handle.net/10361/21813", note: "The full thesis, BRAC University Institutional Repository" },
    ],
  },

  // ───────────────────────────── Mongol-Tori ─────────────────────────────
  {
    slug: "mongol-tori",
    page: true,
    featured: false,
    title: "Mongol-Tori",
    kicker: "Mars rover, University Rover Challenge",
    tagline: "BRAC University's Mars rover, built by students from three disciplines. I worked on its electronics, power system and autonomous navigation.",
    summary: "A student-built Mars rover that drives to waypoints on its own, avoids obstacles and runs a soil lab on board.",
    date: "2019 to 2021",
    note: "the team I now mentor",
    result: ["3rd and 4th", "at the virtual University Rover Challenge, 2020 and 2021 seasons"],
    role: "Electronics, power and autonomous navigation",
    years: "2019 to 2021, mentor since 2022",
    tags: ["robotics", "vision", "edge", "space", "competition"],
    chips: ["Pixhawk and ArduRover", "RPLidar", "OpenCV", "ROS", "Jetson Nano"],
    hero: { img: "mongoltori-rover-field", alt: "The Mongol-Tori rover on red soil with its robotic arm raised", focus: "50% 55%", marks: "mongoltori-rover-field" },
    card: { img: "mongoltori-rover-field", alt: "The Mongol-Tori rover on red soil with its robotic arm raised", focus: "50% 55%" },
    facts: [
      ["my part", "The electronics and power system first, then autonomous navigation from the 2020 season."],
      ["team", "Students from mechanical, electronics and computer science at BRAC University"],
      ["advisors", "Dr Md. Khalilur Rhaman and Abdulla Hil Kafi"],
      ["competitions", "University Rover Challenge (USA), Indian Rover Challenge"],
    ],
    outcomes: [
      { n: "22nd", label: "University Rover Challenge 2019, Utah" },
      { n: "5th", label: "Indian Rover Challenge 2020" },
      { n: "3rd & 4th", label: "virtual University Rover Challenge, 2020 and 2021 seasons" },
    ],
    plates: [
      {
        id: "driving-itself",
        title: "Driving itself",
        art: "autonomy",
        text: "GPS holds the path between waypoints, LiDAR steers around the boulder, and the camera reads the tag on the post.",
      },
    ],
    sections: [
      {
        id: "challenge", title: "The challenge",
        blocks: [
          { p: "The University Rover Challenge, run by the Mars Society at the Mars Desert Research Station in Utah, asks student teams to build a rover that would help early explorers on Mars. Four tasks decide the score: **retrieve and deliver** heavy objects over rough ground, **service equipment** with a robotic arm, **drive autonomously** to waypoints and tagged posts, and do **science** on soil samples." },
          { p: "Mongol-Tori is BRAC University's entry, a team that started in 2016. For the 2020 season we kept the four-wheel layout that had worked and put most of our effort into two things: making the rover drive itself, and rebuilding the science module. In 2020 and 2021 the University Rover Challenge ran online instead of in the desert." },
        ],
      },
      {
        id: "autonomy", title: "Driving itself",
        blocks: [
          { p: "In 2019 the rover scored zero in the autonomous task, so I took it over. I started from a flight-controller stack I knew from building drones, added vision on top, and later wrote my own stack." },
          {
            cards: [
              { title: "Waypoints", text: "A Pixhawk 4 running ArduRover with a GPS-compass module follows waypoints set in Mission Planner. An ATmega2560 maps its skid-steer outputs onto the motor drivers." },
              { title: "Obstacles", text: "A 360-degree RPLidar scans around the rover. When it sees something in the path, it tells the microcontroller to steer around it and then rejoin the waypoints." },
              { title: "Tags", text: "AR tags are recognised with OpenCV using contour detection and homography. In 2021 we added ArUco and ar_track_alvar detection." },
              { title: "My own stack", text: "In 2021 I wrote a second stack from scratch on a Raspberry Pi: a USB GPS and an MPU-9250 IMU with my own compass calibration, feeding a PID waypoint follower, with a map GUI on OpenStreetMap." },
              { title: "ROS", text: "I then connected the Raspberry Pi to ROS Melodic. The base station runs the master and sends manual driving and autonomous commands, and a node on the rover turns them into motor commands." },
            ],
          },
          { p: "To find hidden objects the AI sub-team ran pre-trained Single Shot Detectors on an NVIDIA Jetson Nano." },
        ],
      },
      {
        id: "science", title: "The science module",
        blocks: [
          { p: "For 2021 the science setup was rebuilt from scratch. The arm's claw digs up to 20 cm down and takes 80 to 100 g of soil, then feeds an onboard laboratory that works through the samples without a human touching them." },
          {
            cards: [
              { title: "Biomass", text: "A load cell and a small heater measure how much the sample weighs before and after heating." },
              { title: "Water capillary", text: "A servo pushes a syringe of water through the soil to measure how fast it absorbs." },
              { title: "Nutrients", text: "Raman spectroscopy for nitrogen, phosphorus and potassium." },
              { title: "Microscope", text: "A digital microscope examines rock and soil grains, next to an endoscopic camera for the trench." },
            ],
          },
          { p: "A sensor box adds air and soil temperature, humidity, soil moisture and pH, CO, CO2 and H2 gas, UV and light, and the magnetic field. Readings are saved to CSV for later analysis." },
        ],
      },
      {
        id: "electronics", title: "Electronics that survive mistakes",
        blocks: [
          { p: "A rover that crosses rough ground gets bumped, shorted and wired by tired students. The electronics were designed for that." },
          {
            ul: [
              "I designed, printed and wired the PCBs and the power distribution for four drive motors, six arm motors, two extender actuators, cameras and radio, GPS, IMU and LiDAR, and a science module with 14 sensors.",
              "Modular boards that plug in, so a faulty one can be swapped during a competition and debugged on the bench.",
              "Back-EMF-protected 30 A motor drivers for smooth wheel control, and a Schottky-diode reverse-polarity circuit that saves the devices from a wrongly connected battery.",
              "Over-current protection on the main board and a high-current kill switch for emergency shutdown.",
              "One centralised power system, so every part of the rover runs out of charge at the same time: about 45 to 48 minutes on a full set of batteries.",
              "In 2021, a redundant control link: two independent control stacks (ROS Melodic with Python nodes, and Python sockets) behind one PyQt5 GUI, with an Intel NUC as the main computer and a Raspberry Pi 4 as the backup.",
              "A point-to-point 2.4 GHz network with a rotating sector antenna at the base station gives control past one kilometre, with 5.8 GHz analog video for long range and a radio controller as a backup.",
            ],
          },
        ],
      },
      {
        id: "mechanics", title: "The machine",
        blocks: [
          { p: "The mechanical design was a team effort across the sub-teams. The parts that made the biggest difference:" },
          {
            table: {
              head: ["Part", "What it does"],
              rows: [
                ["H-shaped chassis, 0.7 m × 0.55 m", "Triangulated struts stop the frame twisting on rocky ground."],
                ["Modified rocker-bogie suspension", "The bogies extend from 0.76 m to 1.2 m on two feedback actuators, so the rover lands without flipping on a vertical drop."],
                ["0.3 m stainless-steel wheels", "Light, strong and shock absorbing, with rubber pads for grip on rock and sand."],
                ["6-DOF arm with a two-finger claw", "A worm gear at the base rotates it a full turn and locks if the motor fails. A feedback actuator in the claw gives a gentle grip, and a solenoid presses keys for equipment servicing."],
              ],
            },
          },
        ],
      },
      {
        id: "testing", title: "How we tested",
        blocks: [
          {
            steps: [
              { title: "Simulate", text: "Every subsystem was modelled and simulated in SolidWorks before anything was cut." },
              { title: "Integrate", text: "Subsystems were tested alone, then as a full rover: wheels on a custom ramp, the chassis and suspension for rigidity, the arm and claw grabbing tools such as a screwdriver and a hammer, and scooping soil." },
              { title: "Rehearse", text: "Each competition task was run against the clock on terrain similar to the Mars Desert Research Station, and the autonomous runs at a site with open sky for GPS." },
            ],
          },
        ],
      },
      {
        id: "since", title: "Since then",
        blocks: [{ p: "I have mentored the team since 2022. The routine we settled on (simulate each subsystem, test the whole system early, rehearse every task against the clock) is still how I like to work on a project." }],
      },
    ],
    gallery: [
      { img: "mongoltori-mdrs-2019", alt: "The Mongol-Tori team and rover beside the Mars Desert Research Station sign in the Utah desert, holding a Bangladeshi flag", caption: "At the Mars Desert Research Station, Utah, 2019.", focus: "50% 60%" },
      { img: "mongoltori-rover-2021", alt: "The Mongol-Tori rover in the workshop in 2021, with its robotic arm raised and a coloured light over the electronics box", caption: "The 2021 rover in the workshop, with the new science module." },
      { img: "mongoltori-rover-rocks", alt: "The Mongol-Tori rover on rocky ground", caption: "On rough terrain." },
      { img: "mongoltori-team", alt: "The Mongol-Tori team in matching shirts posing around the rover", caption: "The team." },
      { img: "mongoltori-team-field", alt: "The Mongol-Tori team standing in formation around the rover on a grass field, photographed from above", caption: "Team photo from above." },
    ],
    links: [
      { label: "Team website", href: "http://www.bracu-mongoltori.com/", note: "BRACU Mongol-Tori" },
      { label: "Brac University ranks 3rd globally in URC 2020", href: "https://www.tbsnews.net/bangladesh/education/brac-university-ranks-3rd-globally-urc-2020-competition-76612", note: "The Business Standard" },
      { label: "BRACU Mongol Tori ranks 3rd in University Rover Challenge 2020", href: "https://www.thedailystar.net/star-youth/news/bracu-mongol-tori-ranks-3rd-university-rover-challenge-2020-1901536", note: "The Daily Star" },
    ],
  },

  // ───────────────────────────── Fire alerts over SMS ─────────────────────────────
  {
    slug: "fire-alerts",
    page: true,
    featured: false,
    title: "Fire alerts over SMS",
    kicker: "IoT for disaster risk reduction, United Purpose, Dhaka",
    tagline: "Three low-cost boxes that raise a fire alarm: press a button, break the glass or let the sensors decide, and a text message does the rest.",
    ogLead: "Press a button, break the glass or let the sensors decide. A text message does the rest.",
    summary: "Three low-cost devices that raise a fire alarm by text message: an emergency button box, a break-glass detector and a siren box.",
    date: "2021 to 2022",
    note: "an Arduino Nano and a SIM800L in every box",
    result: ["3 devices", "that raise a fire alarm by text message"],
    role: "Student researcher",
    years: "November 2021 to March 2022",
    tags: ["edge"],
    chips: ["IoT", "Embedded", "Arduino", "GSM and SMS", "Sensors", "Relays"],
    hero: { img: "iot-all-devices", alt: "Five devices on a dark table: two white boxes with red push buttons, two long white boxes with mains sockets, and a red box marked FIRE with a glass panel", focus: "50% 50%", marks: "iot-all-devices" },
    card: { img: "iot-all-devices", alt: "Five devices on a dark table: two white boxes with red push buttons, two long white boxes with mains sockets, and a red box marked FIRE with a glass panel", focus: "50% 50%" },
    facts: [
      ["what", "Three IoT devices that raise a fire alarm by text message"],
      ["where", "United Purpose, Dhaka, November 2021 to March 2022, as a student researcher"],
      ["built from", "An Arduino Nano and a SIM800L modem in every box, with an MQ-4 gas sensor, an LM35 temperature sensor, push buttons, a buzzer and a relay"],
      ["code", "[Sketches and wiring drawings on GitHub](https://github.com/FirozWadud/IoT-Devices-For-Disasters-Risk-Reduction-Project)"],
    ],
    outcomes: [
      { n: "3 devices", label: "a button box, a break-glass detector and a siren box" },
      { n: "5 phones", label: "can be registered on the button box and the detector, by text message" },
      { n: "SMS", label: "carries every alert, so a mobile signal is all it needs" },
    ],
    plates: [
      {
        id: "press-text-sound",
        title: "Press, text, sound",
        art: "alerts",
        text: "Press a button and a text goes out to up to five phones. Text the siren box and it sounds.",
      },
      {
        id: "what-sets-it-off",
        title: "What sets off the detector",
        log: [
          { mark: "tick", label: "Glass broken", text: "It texts the registered numbers and sounds its own buzzer." },
          { mark: "tick", label: "Smoke and heat both high", text: "The same: a text goes out and the buzzer sounds." },
          { mark: "arrow", label: "Only one reading high", text: "The buzzer sounds, but no text goes out." },
          { mark: "cross", label: "A false alarm", text: "Press reset. Everyone gets a text saying it was reset." },
        ],
      },
    ],
    sections: [
      {
        id: "idea", title: "The idea",
        blocks: [
          { p: "These devices are for densely populated slum areas. When a fire starts there, the first job is telling people. The three boxes do that over the mobile network, with cheap, common parts: an Arduino Nano and a SIM800L modem in each, plus a few buttons, sensors and a relay." },
        ],
      },
      {
        id: "boxes", title: "The three boxes",
        blocks: [
          {
            cards: [
              { title: "Emergency buttons", text: "A box that takes up to five push buttons, wired out to wherever people can reach them. Press one and the box texts up to five phones. You set the numbers and the warning message by texting the box, and it keeps them in memory through a power cut." },
              { title: "Break-glass detector", text: "A red call point with a smoke sensor and a temperature sensor inside. Break the glass, or let smoke and heat both read high, and it texts the registered numbers. Its own buzzer sounds when either reading is high. A reset button deals with false alarms." },
              { title: "Siren box", text: "A relay behind a mains socket. Text the box and it switches a siren or strobe on, and a second text switches it off." },
            ],
          },
          { p: "Everything travels as SMS, so there is no wifi to set up. A mobile signal is enough." },
          { note: "There is also a GPRS version of the detector that sends over the internet, with SMS as the fallback. In the repo it is marked beta." },
        ],
      },
    ],
    gallery: [
      { img: "iot-callpoint", alt: "Two white boxes with a red push button each, wired by black cables to a longer white box with a mains inlet, on a dark table", caption: "The button box and two emergency buttons." },
      { img: "iot-alarm", alt: "A white box seen from above, with a black mains inlet and red switch and a two-pin socket on its lid", caption: "The siren box: mains in, a socket out." },
      { img: "iot-detector", alt: "A red call point box marked FIRE, with a glass panel on top and a USB cable", caption: "The break-glass detector." },
      { img: "iot-schematic-detector", alt: "Wiring drawing of the detector: a gas sensor, a temperature sensor, a buzzer and two switches around an Arduino Nano and a SIM800L modem", caption: "Wiring for the detector.", shape: "nat", cls: "schematic" },
      { img: "iot-schematic-buttons", alt: "Wiring drawing of the button box: five push buttons with resistors, an Arduino Nano and a SIM800L modem", caption: "Wiring for the button box: five buttons, a Nano and a SIM800L.", wide: true, shape: "nat", cls: "schematic" },
    ],
    links: [],
  },

  // ───────────────────────────── Short entries ─────────────────────────────
  {
    slug: "cubesat-edge-ai", page: false, featured: false,
    title: "A CubeSat image classifier",
    kicker: "BRAC University space-systems lab, 2024 to 2025",
    summary: "Real-time image classification on board a 1U CubeSat. A TensorFlow Lite CNN, pruned and quantized to fit an Edge TPU.",
    role: "Research assistant",
    tags: ["edge", "vision", "space"],
    chips: ["Edge TPU", "TensorFlow Lite", "Pruning", "Quantization"],
  },
  {
    slug: "tvc-flight-computer", page: false, featured: false,
    title: "Flight computer for thrust vector control",
    kicker: "BRAC University space-systems lab, 2024 to 2025",
    summary: "The filtering and control algorithms for the flight computer of a thrust vector control system.",
    role: "Research assistant",
    tags: ["edge", "robotics", "space"],
    chips: ["Control", "Filtering", "Embedded"],
  },
  {
    slug: "face-recognition", page: false, featured: false,
    title: "Live face recognition on IP cameras",
    kicker: "Lynkeus, Dhaka, January to June 2023",
    summary: "Face tracking and recognition on live video. I picked the model and metric by benchmarking, then kept it real time with a multithreaded frame buffer and ONNX inference.",
    role: "Junior computer vision engineer",
    tags: ["vision", "edge"],
    chips: ["Face recognition", "ONNX", "Real time", "Benchmarking"],
  },
  {
    slug: "digital-twin-landing", page: false, featured: false,
    title: "Digital twin for UAV precision landing",
    kicker: "IEEE RAST 2023, Istanbul",
    summary: "A digital twin of a drone, and an algorithm that corrects its landing errors. A conference paper.",
    role: "Co-author",
    tags: ["robotics", "space"],
    chips: ["UAV", "Digital twin", "ROS"],
    href: "research/#paper-rast",
  },
  {
    slug: "jaxa-kibo", page: false, featured: false,
    title: "JAXA Kibo Robot Programming Challenge",
    kicker: "BracU Scrutineer, 2021 to 2022",
    summary: "Programming the free-flying robots Astrobee and Int-Ball of the International Space Station. 4th in the local round.",
    role: "Robot programming",
    tags: ["robotics", "space", "competition"],
    chips: ["Astrobee", "Int-Ball", "ISS"],
  },
  {
    slug: "enigma-dashboard", page: false, featured: false,
    title: "Emissions dashboard",
    kicker: "Enigma Systems, 2021 to 2022",
    summary: "A web dashboard of CO2 and NO2 emissions by county, searchable by region and date.",
    role: "Programmer",
    tags: [],
    chips: ["Web", "Data"],
  },
];

// The two that get the big treatment on the Work page, then the rest.
export const bySlug = Object.fromEntries(projects.map((p) => [p.slug, p]));
