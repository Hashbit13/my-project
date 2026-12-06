// Example projects. Replace these with your own before you publish.
//
// Copy an object, keep the same fields, and change `id`.
// The case study URL is project.html?id=your-id
//
// category must be one of the names in CATEGORIES.
// Write plain text. A blank line in problem, approach, built,
// outcome, or demonstrates starts a new paragraph.
// builtPoints is optional.

var CATEGORIES = ["Automation", "Coding", "CAD / SolidWorks"];

var PROJECTS = [
  {
    id: "quote-handoff",
    title: "Quote-to-Work-Order Handoff",
    category: "Automation",
    summary: "New quotes become work-order entries without retyping.",
    description:
      "A script that reads new quotes and creates shop work-order entries with the part numbers, quantities, and dates the floor actually uses.",
    tools: ["Python", "Excel", "Email"],
    problem:
      "Quotes came in by email and landed in a spreadsheet. A person then retyped part numbers, quantities, and due dates into the shop schedule. A missed row or a swapped digit showed up later as the wrong job on the floor.",
    approach:
      "I followed one real quote from the inbox to the schedule and wrote down only the fields that changed hands. The fix did not need a new system. It needed that handoff to happen the same way every time, with a check for missing information before anything was created.",
    built:
      "A Python script that watches for new quote rows, checks that the required fields are present, and writes a work-order entry the schedule already understands.",
    builtPoints: [
      "Reads the quote spreadsheet the team was already using",
      "Flags missing part numbers, quantities, or dates instead of guessing",
      "Creates the work-order line with the same columns the floor expects",
    ],
    outcome:
      "The retyping step dropped out of the routine, and bad rows got caught before they reached the floor.",
    demonstrates:
      "I can take a messy handoff between tools and turn it into a repeatable process people trust.",
  },
  {
    id: "parts-lookup",
    title: "Shop Parts Lookup",
    category: "Coding",
    summary: "Find a part in the bin list without leaving the bench.",
    description:
      "A fast, offline parts search built on the spreadsheet the shop already kept, so people can check size, material, and bin location without walking the shelves.",
    tools: ["JavaScript", "HTML", "JSON"],
    problem:
      "The parts list lived in a spreadsheet on one computer. Checking whether a fastener or plate was already on the shelf meant walking over, opening the file, and hoping the last edit was the right one.",
    approach:
      "I kept the spreadsheet as the source of truth and treated search as the problem. A new database would have been a second list to maintain. A simple page over a JSON export of the same columns was enough.",
    built:
      "A small browser page that loads the parts list and filters it as you type, including size, material, and bin location. It runs locally, with no account and no server.",
    builtPoints: [
      "Search across part name, size, and material at once",
      "Filters for bin location so you know where to look",
      "Uses an export of the existing spreadsheet, so the shop keeps one list",
    ],
    outcome:
      "Lookups that used to mean a walk and a shared computer now take a few keystrokes at the bench.",
    demonstrates:
      "I can build a focused tool around data people already have, and leave the workflow intact.",
  },
  {
    id: "bracket-redesign",
    title: "Weldment Bracket Redesign",
    category: "CAD / SolidWorks",
    summary: "A four-piece welded bracket, rebuilt as one bent plate.",
    description:
      "A mounting bracket redesigned from a four-piece weldment into one bent plate, with a flat pattern and a drawing the shop can cut from.",
    tools: ["SolidWorks", "Sheet Metal", "Drawings"],
    problem:
      "A mounting bracket was welded from four separate pieces. It took too long at the bench, and small differences in fit-up showed up when the bracket met the mating part.",
    approach:
      "I modeled the bracket in the assembly, checked how it was fixtured, and looked for a shape that could be cut from one sheet and bent. The goal was a part the shop could make the same way twice, with fewer setups.",
    built:
      "A sheet-metal model in SolidWorks with a flat pattern, bend notes, and an updated drawing. Hardware and hole positions match the mating part.",
    builtPoints: [
      "One plate instead of a four-piece weldment",
      "Flat pattern ready for cutting",
      "Drawing with bends, holes, and hardware called out",
    ],
    outcome:
      "The part is simpler to make and easier to keep consistent from one piece to the next.",
    demonstrates:
      "I use CAD to solve a manufacturing problem. The deliverable includes the drawing and flat pattern, not only the model.",
  },
];
