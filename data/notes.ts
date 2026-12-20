export interface NoteItem {
  id: number;
  subjectIcon: string;
  noteTitle: string;
  downloadText: string;
  noteUrl: string;
}

export const ALL_NOTES: NoteItem[] = [
  {
    id: 1,
    subjectIcon:
      "https://res.cloudinary.com/shubhadipbhowmik/image/upload/v1731511852/portfolio/notes/html_kzyn9q.png",
    noteTitle: "HTML Notes",
    downloadText: "Complete HTML interview & revision notes",
    noteUrl:
      "https://shubhadip.notion.site/HTML-Complete-Note-13d5dcf2e65580a08f1ad5b19717a603",
  },
  {
    id: 2,
    subjectIcon:
      "https://res.cloudinary.com/shubhadipbhowmik/image/upload/v1731508222/portfolio/notes/js_bhvtsq.png",
    noteTitle: "JavaScript Notes",
    downloadText: "Core JS, closures, async & ES6+ interview guide",
    noteUrl:
      "https://shubhadip.notion.site/JavaScript-Complete-Notes-1395dcf2e65580cfabacd2df26e26633",
  },
];
