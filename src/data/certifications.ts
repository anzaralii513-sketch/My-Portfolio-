export interface Certification {
  id: string;
  name: string;
  issuer: string;
  year: number;
  credentialUrl?: string;
}

export const certifications: Certification[] = [
  {
    id: "fullstack-aspnet-angular",
    name: "Full-Stack Development with ASP.NET Core and Angular",
    issuer: "Programmer's Den Online Professional Training Institute",
    year: 2025,
    credentialUrl: undefined, // TODO: Anzar — add credential URL
  },
  {
    id: "nextjs-vercel",
    name: "Next.js Certified Developer",
    issuer: "Vercel",
    year: 2025,
    credentialUrl: undefined, // TODO: Anzar — add credential URL
  },
  // TODO: Anzar — add your real certifications
];
