export const navigation = [
  { label: "Story", href: "#story", index: "01" },
  { label: "Practice", href: "#practice", index: "02" },
  { label: "Learning", href: "#learning", index: "00" },
  { label: "Projects", href: "#projects", index: "04" },
  { label: "Contact", href: "#contact", index: "05" },
];

export const skillGroups = [
  {
    number: "01",
    title: "Programming",
    items: ["Python"],
    note: "A foundation in programming and problem solving.",
  },
  {
    number: "02",
    title: "Computer science",
    items: ["Data structures", "Algorithms"],
    note: "Building fluency through fundamentals and practice.",
  },
  {
    number: "03",
    title: "Development",
    items: ["Front-end development · developing"],
    note: "Growing from core concepts into practical interfaces.",
  },
  {
    number: "04",
    title: "Tools & environment",
    items: ["Linux", "GitHub"],
    note: "The working environment used for learning and building.",
  },
];

export const education = [
  {
    period: "2024 — Present",
    level: "Undergraduate",
    title: "B.Tech in Computer Science and Engineering",
    institution: "Nanhi Pari Seemant Engineering Institute",
    location: "Pithoragarh",
    result: "Working on it",
  },
  {
    period: "2023",
    level: "Class XII · CBSE",
    title: "Senior School Certificate Examination",
    institution: "Florence Pub Sch Nanak Matta Sahib US NGR UK",
    result: "65.80%",
  },
  {
    period: "2021",
    level: "Class X · CBSE",
    title: "Secondary School Examination",
    institution: "Kendriya Vidyalaya No. 1 Banbasa Cantt, Champawat (84014)",
    result: "72.83%",
  },
];

export const contact = {
  name: "Sanjay Singh Basera",
  email: "iamsanjaybasera@gmail.com",
  phone: "+91 82189 85624",
  location: "Khatima, Uttarakhand, India",
  linkedin: "https://www.linkedin.com/in/itzsanjaybasera",
  github: "https://github.com/Sanjaysinghbasera",
  leetcode: "https://leetcode.com/u/Sanjaysinghbasera",
  resume: "/Sanjay_Singh_Basera_CV.pdf",
};

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function publicPath(path: string) {
  return `${basePath}${path}`;
}
