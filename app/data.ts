export const navigation = [
  { label: "Story", href: "#story", index: "01" },
  { label: "Practice", href: "#practice", index: "02" },
  { label: "Learning", href: "#learning", index: "00" },
  { label: "Projects", href: "#projects", index: "04" },
  { label: "Contact", href: "#contact", index: "05" },
];

type SkillGroup = {
  number: string;
  title: string;
  items: string[];
  note: string;
  summary: string;
  details: string;
  courseUrl: string;
};

export const skillGroups: SkillGroup[] = [
  {
    number: "05",
    title: "DSA for AI · CampusX",
    courseUrl: "https://learnwith.campusx.in/courses/DSA-69527ab734c0815fe15a08d9",
    items: ["Python", "Complexity analysis", "Data structures", "Algorithms", "Problem solving"],
    note: "Completed CampusX course.",
    summary: "Use Python to break problems into steps, choose suitable data structures, and build efficient solutions.",
    details: "Course topics include Python fundamentals, time and space complexity, arrays and lists, strings, linked lists, stacks, queues, recursion, hashing, trees, graphs, searching, sorting, and interview-style problem-solving patterns.",
  },
  {
    number: "06",
    title: "Data Science Mentorship Program · 1.0",
    courseUrl: "https://learnwith.campusx.in/courses/CampusX-Data-Science-Mentorship-Program-637339afe4b0615a1bbed390",
    items: ["Python", "NumPy", "Pandas", "SQL", "EDA", "Statistics", "Visualization", "Machine learning"],
    note: "Completed CampusX course.",
    summary: "Work through the data analysis process, from preparing and exploring data to visualizing it and evaluating machine-learning models.",
    details: "Course topics include Python, NumPy, Pandas, SQL, data acquisition, cleaning, wrangling and exploratory data analysis, statistics, Matplotlib and Seaborn, core machine-learning algorithms, model metrics, feature preparation, and end-to-end case studies.",
  },
  {
    number: "07",
    title: "Data Science Mentorship Program · 2.0",
    courseUrl: "https://learnwith.campusx.in/courses/Data-Science-Mentorship-Program-DSMP-20-653f50d1e4b0d2eae855480a",
    items: ["Pandas", "Scikit-learn", "Feature engineering", "Model evaluation", "Case studies", "Deployment"],
    note: "Completed CampusX course.",
    summary: "Connect practical machine-learning workflows with case studies, model evaluation, and deployment concepts.",
    details: "Course topics include feature transformation and selection, pipelines, cross-validation, model tuning, imbalanced data, clustering, and end-to-end case studies. Tools covered include Jupyter, Pandas, scikit-learn, Plotly, Flask, Streamlit, MySQL, Tableau, AWS, Git and GitHub, Docker, and Jenkins CI/CD.",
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
    title: "Senior Secondary School Examination",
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
