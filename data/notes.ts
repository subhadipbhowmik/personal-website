export interface NoteItem {
  id: number;
  subjectIcon: string;
  noteTitle: string;
  downloadText: string;
  noteUrl: string;
  category: string;
  format: string;
  tone: "amber" | "violet";
  topics: string[];
}

export const ALL_NOTES: NoteItem[] = [
  {
    id: 1,
    subjectIcon: "/notes/html.png",
    noteTitle: "HTML Notes",
    downloadText: "Complete HTML interview & revision notes",
    noteUrl:
      "https://shubhadip.notion.site/HTML-Complete-Note-13d5dcf2e65580a08f1ad5b19717a603",
    category: "Frontend Markup",
    format: "Notion Guide",
    tone: "amber",
    topics: [
      "Semantic HTML5",
      "Forms & Validation",
      "SEO & Meta Tags",
      "Accessibility",
    ],
  },
  {
    id: 2,
    subjectIcon: "/notes/javascript.png",
    noteTitle: "JavaScript Notes",
    downloadText: "Core JS, closures, async & ES6+ interview guide",
    noteUrl:
      "https://shubhadip.notion.site/JavaScript-Complete-Notes-1395dcf2e65580cfabacd2df26e26633",
    category: "Core Language",
    format: "Notion Guide",
    tone: "violet",
    topics: [
      "Closures & Scope",
      "Async & Promises",
      "ES6+ Features",
      "Interview Prep",
    ],
  },
];
