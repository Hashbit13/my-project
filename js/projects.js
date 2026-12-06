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
      "Automated ultrasonic testing found a subsurface longitudinal discontinuity. It was revealed, removed, and the remaining wall was checked before the pipe went on.",
    description:
      "An automated ultrasonic unit found a subsurface longitudinal discontinuity in a pipe. Magnetic particle testing revealed it, grinding removed it, and a pulse-echo check showed the remaining wall was acceptable.",
    tools: [
      "Automated ultrasonic unit",
      "AC electromagnetic yoke",
      "Dry ferromagnetic powder",
      "Handheld grinder",
      "Pulse-echo transducer",
      "Couplant",
    ],
    problem:
      "An automated ultrasonic unit found a subsurface longitudinal discontinuity in a pipe. The pipe could not go on until the defect was located, removed, and the remaining body wall was checked.",
    approach:
      "I started from the ultrasonic finding. I used an AC electromagnetic yoke and dry ferromagnetic powder to reveal the defect so it could be removed. After grinding, I measured the remaining body wall with a pulse-echo transducer and couplant and checked that reading against the acceptable thickness.",
    built:
      "I revealed the discontinuity, removed it, and verified the wall that was left before releasing the pipe.",
    builtPoints: [
      "Magnetic particle test with an AC yoke and dry ferromagnetic powder",
      "Removal of the defect with a handheld grinder",
      "Remaining-wall reading with a pulse-echo transducer and couplant",
      "Release of the pipe after the thickness was acceptable",
    ],
    outcome:
      "The defect was removed and the remaining body wall was within the acceptable thickness. I sent the pipe on.",
    demonstrates:
      "I can take an ultrasonic finding through magnetic particle inspection, removal, and a thickness check, then make the call on whether the pipe is fit to continue.",
  },
];
