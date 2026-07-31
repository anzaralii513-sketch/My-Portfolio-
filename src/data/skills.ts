import type { SkillGroup } from "@/types";

export const skillGroups: SkillGroup[] = [
  {
    category: "Frontend",
    skills: [
      { name: "HTML" },
      { name: "CSS" },
      { name: "JavaScript" },
      { name: "TypeScript" },
      { name: "Angular" },
      { name: "React" },
      { name: "Next.js" },
      { name: "Tailwind CSS" },
    ],
  },
  {
    category: "Backend",
    skills: [
      { name: "C#" },
      { name: "ASP.NET Core" },
      { name: "REST APIs" },
    ],
  },
  {
    category: "Database",
    skills: [
      { name: "SQL Server" },
      { name: "T-SQL" },
    ],
  },
  {
    category: "Tools",
    skills: [
      { name: "Git" },
      { name: "GitHub" },
      { name: "VS Code" },
      { name: "Visual Studio" },
      { name: "SSMS" },
    ],
  },
];
