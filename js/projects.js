// Your projects. Copy an object, keep the same fields, and change `id`.
// The case study URL is project.html?id=your-id
//
// category must be one of the names in CATEGORIES.
// Write plain text. A blank line in problem, approach, built,
// outcome, or demonstrates starts a new paragraph.
// builtPoints is optional.

var CATEGORIES = ["Inspection", "Automation", "Coding", "CAD / SolidWorks"];

var PROJECTS = [
  {
    id: "pipe-longitudinal-discontinuity",
    title: "Lap in a 5.5 in Pipe",
    category: "Inspection",
    summary:
      "Automated ultrasonic testing found a subsurface longitudinal lap in 5.5 in × 0.361 in pipe. I removed it and released the pipe with about 0.325 in of wall left.",
    description:
      "On 5.5 in × 0.361 in pipe, an automated ultrasonic unit found a subsurface longitudinal lap. I revealed it, ground it out, and accepted the pipe when about 0.325 in of wall remained.",
    tools: [
      "Automated ultrasonic unit",
      "AC electromagnetic yoke",
      "Dry ferromagnetic powder",
      "Handheld grinder",
      "Pulse-echo transducer",
    ],
    problem:
      "An automated ultrasonic unit found a subsurface longitudinal lap in 5.5 in × 0.361 in pipe. The finding was not yet a decision. The lap had to be seen and removed, and the remaining body wall had to stay at or above 87.5% of the 0.361 in nominal thickness.",
    approach:
      "Ultrasonic testing found what could not be seen. Magnetic particle testing showed where the lap was. I used an AC electromagnetic yoke and dry ferromagnetic powder to reveal it, then removed it with a handheld grinder. I did not release the pipe from the grind alone. I measured the remaining body wall with a pulse-echo transducer and couplant. The allowed wall is 0.361 × 0.875, which is 0.315875 in, rounded up to 0.316 in. The pipe stayed until the reading was above that.",
    built:
      "The job was a closed inspection: find the lap, expose it, remove it, and prove the wall that was left against the 0.316 in minimum.",
    builtPoints: [
      "Automated ultrasonic testing located the subsurface longitudinal lap",
      "An AC yoke and dry ferromagnetic powder revealed the lap for removal",
      "A handheld grinder removed the lap",
      "A pulse-echo transducer and couplant measured the remaining body wall",
      "The pipe was released only after the remaining wall cleared 0.316 in",
    ],
    outcome:
      "About 0.325 in of wall remained. That is 0.009 in above the 0.316 in minimum, so I sent the pipe on. A reading at or under 0.316 in would have held it.",
    demonstrates:
      "I do not stop at the first indication. I confirm the lap, remove it, and check the remaining thickness against the allowed limit before I release the pipe.",
  },
];
