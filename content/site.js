/**
 * Personal site content.
 *
 * This is the only file you need to edit when you finish new work.
 * Save it, then refresh the browser.
 *
 * Add an item by copying the template at the bottom of this file into
 * experience, research, projects, tutoring, or activities.
 * The order in each list is the order on the page. Put newer work first.
 *
 * Dates: "Month YYYY – Month YYYY", "Month YYYY", or "Ongoing".
 * current: true shows a Current label.
 * summary: one sentence. If you set it, the item also appears in Now.
 * links: url must start with https:// or mailto:
 * hidden: true keeps a draft off the page.
 * slug: optional stable id used in the page address. Leave it alone once shared.
 */
window.SITE = {
  name: "Ming Tsui, Nie (Beeno Nie)",
  preferredName: "",
  portrait: "images/profile.jpg",
  role: "Data Science Undergraduate",
  affiliation: "University of California San Diego",
  location: "",
  email: "m1nie@ucsd.edu",
  linkedin: "https://www.linkedin.com/in/ming-tsui-nie-67bb3b43a/",
  github: "https://github.com/beeno14",
  updated: "December 2026",

  blurb:
    "I am a freshman data science undergraduate at UC San Diego, and I love to build simulations and analyze research data to understand more about the world. In the future, I hope to join my computational skills with neuroscience knowledge to uncover more insights about how the brain works, and find inspirations for improving computing approaches by simulating the brain.",

  focus: ["Simulation", "Python", "Data Analysis"],

  education: [
    {
      slug: "ucsd",
      title: "University of California San Diego",
      role: "B.S. in Data Science",
      dates: "September 2026 – Present",
      bullets: [
        "MATH 18, Linear Algebra, with full overall score.",
        "DSC 10, Principles of Data Science, featuring python and pandas approaches to data analysis.",
        "COGS 9, Introduction to Data Science, featuring introductions to methods of data collection, exploratory data analysis, modeling, and visualization.",
      ],
    },
  ],

  // Jobs and internships. Newest first.
  experience: [
    {
      slug: "valuemap",
      title: "Full-Stack Software Engineer Intern",
      org: "ValueMap Global",
      dates: "July 2026 – September 2026",
      bullets: [
        "Developed DocMirror, a financial document parsing pipeline in Python, and published the community version on GitHub.",
        "Independently deployed the pipeline on a Linux GPU server, managing full environment setup and service integration.",
      ],
      tags: ["Python", "Linux", "Git"],
      links: [
        {
          label: "DocMirror on GitHub",
          url: "https://github.com/beeno14/DocMirror",
        },
      ],
    },
  ],

  // Studies, labs, and papers. Current work first.
  research: [
    {
      slug: "workout-study",
      title: "Workout Study",
      role: "Undergraduate Research Assistant",
      org: "ARMOR Lab, UC San Diego",
      orgDetail: "Active, Responsive, Multifunctional, and Ordered-materials Research.",
      current: true,
      summary: "Undergraduate research assistant at ARMOR Lab",
      bullets: [
        "Time-series analysis for a workout study.",
        "Currently designing the data processing pipeline written in Python.",
      ],
      tags: ["Time-Series Analysis", "Python"],
      links: [
        { label: "ARMOR Lab", url: "https://armor.ucsd.edu/" },
      ],
    },
    {
      slug: "usp-survey",
      title: "Survey Analysis for Ongoing Research",
      org: "Urban Studies and Planning, UC San Diego",
      current: true,
      summary:
        "Survey analysis for ongoing research with Urban Studies and Planning (USP) department.",
      bullets: [
        "Hand-built the data wrangling, plotting, and inference pipelines with Python and Pandas.",
      ],
      tags: ["Data Wrangling", "Python"],
      links: [
        {
          label: "Urban Studies and Planning",
          url: "https://usp.ucsd.edu/",
        },
      ],
    },
    {
      slug: "cold-plunge",
      title: "Cold-Plunge Study",
      role: "Data Science Consultant",
      org: "ARMOR Lab, UC San Diego",
      orgDetail:
        "Active, Responsive, Multifunctional, and Ordered-materials Research. Through the Data Science Student Society.",
      dates: "October 2026 – December 2026",
      bullets: [
        "Time-series analysis for a cold-plunge study, applying Fourier analysis and dynamic amplitude filters.",
        "Independently designed a data-cleaning pipeline from raw data to findings in MATLAB, and presented it at an internal consulting conference.",
      ],
      tags: ["Time-Series Analysis"],
      links: [
        { label: "ARMOR Lab", url: "https://armor.ucsd.edu/" },
        { label: "DS3", url: "https://www.ds3atucsd.com/" },
      ],
    },
    {
      slug: "basketball-trajectory",
      title: "Basketball Shooting Trajectory",
      role: "Researcher",
      org: "Pioneer Research Institute",
      dates: "May 2025 – August 2025",
      bullets: [
        "Built a physics engine in Python 3 and used Monte Carlo sampling with Gaussian perturbations to find ideal launch conditions for basketball shooting.",
        "Wrote the simulation design and findings with a physics professor from NYU in a 19-page paper.",
      ],
      tags: ["Computational Physics", "Python", "Monte Carlo"],
      links: [
        {
          label: "Paper",
          url: "https://drive.google.com/file/d/1Uz3_utnN1bdu1PqI_dTkcUXcDezMzGDl/view?usp=sharing",
        },
        {
          label: "Code",
          url: "https://github.com/beeno14/Basketball-Trajectory",
        },
      ],
    },
  ],

  // Builds that are not a job or a paper.
  projects: [
    {
      slug: "one-hand-joystick",
      title: "Inclusive Design: One-Hand Gaming Joystick",
      dates: "March 2024 – May 2024",
      bullets: [
        "Designed an accessible one-hand gaming joystick for Xbox, for users who can only play with one hand.",
        "Led user interviews and Tinkercad 3D modeling, then printed and iterated prototypes based on user testing.",
        "The project video was a finalist for Best Showcase of Empathy and Best Showcase of Customization in the Make:able Challenge 2024.",
      ],
      tags: ["Inclusive Design", "Tinkercad", "Prototyping"],
    },
  ],

  // Tutoring and teaching. Leave this empty until there is a course worth showing a lab.
  tutoring: [],

  // Clubs, programs, and leadership.
  activities: [
    {
      slug: "robotics-academy",
      title: "Robotics Academy for the Talented",
      role: "Team Leader",
      org: "University of Hong Kong",
      dates: "August 2025",
      bullets: [
        "Led a group of four in assembling the Scorpio robotic car and configuring ROS.",
        "Implemented an autonomous driving program to complete the race course in a program-wide competition.",
      ],
      tags: ["ROS", "Autonomous Driving"],
    },
  ],

  skills: [
    {
      group: "Methods",
      items: [
        "probabilistic simulation",
        "time-series analysis",
        "full data pipeline design",
        "autonomous systems programming",
      ],
    },
    { group: "Languages", items: ["Python", "Java", "C++"] },
    {
      group: "Tools and environments",
      items: ["Linux", "Git/GitHub", "MATLAB", "ROS"],
    },
  ],

  awards: [
    {
      title: "Physics Bowl, Division 2",
      detail: "Chinese National Gold (top 5%) in 2025",
      dates: "2025",
    },
    {
      title: "American Computer Science League, Senior Division",
      detail: "Individual Top Scores award (top 20%) in the 2023-24 competition",
      dates: "2023–24",
    },
  ],
};

/*
  Template. Copy this object into the list where it belongs.
  Delete any field you are not using.

  {
    slug: "short-name",
    title: "Name of the work",
    role: "Your role",
    org: "Organization",
    orgDetail: "One quieter line under the organization.",
    dates: "Month YYYY – Month YYYY",
    current: false,
    summary: "One sentence for the Now section. Omit this for older work.",
    bullets: [
      "What you did.",
      "What it produced, or who you worked with."
    ],
    tags: ["Python"],
    links: [
      { label: "GitHub", url: "https://github.com/..." }
    ],
    hidden: false
  }
*/
