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
    title: "Longitudinal Discontinuity in a Pipe",
    category: "Inspection",
    summary:
      "Automated ultrasonic testing found a subsurface longitudinal discontinuity. I confirmed it, removed it, and released the pipe only after the remaining wall was thick enough.",
    description:
      "An automated ultrasonic unit found a subsurface longitudinal discontinuity in a pipe. I revealed it with magnetic particle testing, ground it out, and used a pulse-echo check to decide if the remaining wall was still acceptable.",
    tools: [
      "Automated ultrasonic unit",
      "AC electromagnetic yoke",
      "Dry ferromagnetic powder",
      "Handheld grinder",
      "Pulse-echo transducer",
    ],
    problem:
      "An automated ultrasonic unit found a subsurface longitudinal discontinuity in a pipe. The finding was not yet a decision. The pipe had to stay until the defect could be seen, removed, and the remaining body wall proved thick enough.",
    approach:
      "Ultrasonic testing found what could not be seen. Magnetic particle testing showed where it was. I used an AC electromagnetic yoke and dry ferromagnetic powder to reveal the defect, then removed it with a handheld grinder. I did not release the pipe from the grind alone. I measured the remaining body wall with a pulse-echo transducer and couplant, and I held the pipe until that reading was within the acceptable thickness.",
    built:
      "The job was a closed inspection: find the discontinuity, expose it, remove it, and prove the wall that was left.",
    builtPoints: [
      "Automated ultrasonic testing located the subsurface longitudinal discontinuity",
      "An AC yoke and dry ferromagnetic powder revealed the defect for removal",
      "A handheld grinder removed the defect",
      "A pulse-echo transducer and couplant measured the remaining body wall",
      "The pipe was released only after that thickness was acceptable",
    ],
    outcome:
      "The discontinuity was removed and the remaining body wall was within the acceptable thickness, so I sent the pipe on. If the wall had been under the limit, the pipe would have stayed.",
    demonstrates:
      "I do not stop at the first indication. I confirm it with a second method, remove the defect, and check the remaining thickness before I release the part.",
  },
];
