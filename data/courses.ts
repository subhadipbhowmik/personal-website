export interface CourseItem {
  id: number;
  courseTitle: string;
  organisationName: string;
  organisationLogo: string;
  issueDate: string;
  credentialId: string;
  credentialUrl: string;
  certificateImage: string;
  skillsGained: string[];
}

export const ALL_COURSES: CourseItem[] = [
  {
    id: 1,
    courseTitle: "The Complete 2024 Web Development Bootcamp",
    organisationName: "Udemy",
    organisationLogo: "/certifications/logos/udemy.png",
    issueDate: "January 2023",
    credentialId: "UC-f352fef7-dfaa-4412-8601-2bf6af5508a5",
    credentialUrl:
      "https://www.udemy.com/certificate/UC-f352fef7-dfaa-4412-8601-2bf6af5508a5/",
    certificateImage: "/certifications/certificates/complete-web-dev.png",
    skillsGained: ["HTML", "CSS", "JavaScript", "Node", "React"],
  },
  {
    id: 2,
    courseTitle: "Introduction to Front-End Development",
    organisationName: "Coursera",
    organisationLogo: "/certifications/logos/coursera.png",
    issueDate: "July 2023",
    credentialId: "3GZ8EA4SNADQ",
    credentialUrl: "https://edx.org/certificate",
    certificateImage: "/certifications/certificates/intro-to-web-dev.jpg",
    skillsGained: ["API", "SDLC", "Database"],
  },
  {
    id: 3,
    courseTitle: "Google Cloud Associate Engineer Track",
    organisationName: "Google Cloud",
    organisationLogo: "/certifications/logos/gcloud.png",
    issueDate: "Nov 2023",
    credentialId: "98765",
    credentialUrl:
      "https://drive.google.com/file/d/1PEquIfnhSRUEMFXjz9V67nSYsd_xYUyq/view",
    certificateImage: "/certifications/certificates/g-cloud-certification.jpg",
    skillsGained: ["Kubernetes", "Virtual Machines", "Networking"],
  },
  {
    id: 4,
    courseTitle: "JavaScript Specialist Certification",
    organisationName: "Infosys",
    organisationLogo: "/certifications/logos/infosys.png",
    issueDate: "June 2023",
    credentialId: "54321",
    credentialUrl:
      "https://infyspringboard.onwingspan.com/public-assets/infosysheadstart/cert/lex_18109698366332810000_shared/1-320ce22a-49bc-453b-a26b-8a87f038971a.pdf",
    certificateImage: "/certifications/certificates/js-specialist.jpg",
    skillsGained: ["Advanced JavaScript", "ES6", "Context Execution"],
  },
];
