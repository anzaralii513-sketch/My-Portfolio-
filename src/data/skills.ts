import type { SkillGroup } from "@/types";

export const skillGroups: SkillGroup[] = [
  {
    category: "Frontend",
    skills: [
      { name: "HTML" },
      { name: "CSS" },
      { name: "JavaScript" },
      { name: "TypeScript" },
      { name: "React" },
      { name: "Next.js" },
      { name: "Tailwind CSS" },
    ],
  },
  {
    category: "Backend",
    skills: [
      { name: "Node.js" },
      { name: "Express" },
    ],
  },
  {
    category: "Database",
    skills: [
      { name: "MongoDB" },
      { name: "PostgreSQL" },
    ],
  },
  {
    category: "AI",
    skills: [
      { name: "OpenAI API" },
      { name: "Claude API" },
      { name: "LangChain" },
    ],
  },
  {
    category: "Tools",
    skills: [
      { name: "Git" },
      { name: "GitHub" },
      { name: "Docker" },
      { name: "VS Code" },
    ],
  },
];
