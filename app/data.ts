export const navigation = [
  { label: "Story", href: "#story", index: "01" },
  { label: "Roadmap", href: "/roadmap/", index: "03" },
  { label: "Education", href: "#learning", index: "04" },
  { label: "Projects", href: "#projects", index: "05" },
  { label: "Contact", href: "#contact", index: "06" },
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
  email: "itzsanjaybasera@gmail.com",
  phone: "+91 82189 85624",
  location: "Khatima, Uttarakhand, India",
  linkedin: "https://www.linkedin.com/in/itzsanjaybasera",
  github: "https://github.com/Sanjaysinghbasera",
  leetcode: "https://leetcode.com/u/Sanjaysinghbasera",
  resume: "/Sanjay_Singh_Basera_CV.pdf?v=20261217",
};

const rawBasePath = (process.env.NEXT_PUBLIC_BASE_PATH ?? "").trim().replace(/\/+$/, "");

export const basePath = rawBasePath ? (rawBasePath.startsWith("/") ? rawBasePath : `/${rawBasePath}`) : "";
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").trim().replace(/\/+$/, "");

export function splitFullName(fullName: string) {
  const parts = fullName.trim().split(/\s+/);
  const lastName = parts.length > 1 ? parts.pop() ?? "" : "";
  return { firstNames: parts.join(" "), lastName };
}

export function publicPath(path: string) {
  return `${basePath}${path}`;
}
