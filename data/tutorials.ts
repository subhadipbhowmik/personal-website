export interface VideoItem {
  vidId: number;
  vidUrl: string;
  vidTitle: string;
  vidViews: string;
  vidCreated: string;
}

export const ALL_VIDEOS: VideoItem[] = [
  {
    vidId: 1,
    vidUrl: "https://youtu.be/PD2_Qk37DGY",
    vidTitle:
      "How to Host and Deploy a Website on Azure Complete Tutorial Guide",
    vidViews: "149 views",
    vidCreated: "Jul 4, 2024",
  },
  {
    vidId: 2,
    vidUrl: "https://youtu.be/3TLe3H_GgV8",
    vidTitle:
      "Frontend Interview || HTML, CSS and JavaScript || Mock Interview",
    vidViews: "1K views",
    vidCreated: "June 24, 2024",
  },
  {
    vidId: 3,
    vidUrl: "https://youtu.be/tL9CM5uz6bk",
    vidTitle: "SQL VS MySQL | Know The Key Difference Between SQL and MySQL",
    vidViews: "78 views",
    vidCreated: "May 26, 2024",
  },
  {
    vidId: 4,
    vidUrl: "https://youtu.be/PRtvv7t2iqA",
    vidTitle: "SQL Complete Beginner Course 2024",
    vidViews: "35 views",
    vidCreated: "May 23, 2024",
  },
  {
    vidId: 5,
    vidUrl: "https://youtu.be/vl7wUkTkQeA",
    vidTitle: "C++ Complete Beginner Course 2024",
    vidViews: "18 views",
    vidCreated: "Jan 3, 2024",
  },
];
