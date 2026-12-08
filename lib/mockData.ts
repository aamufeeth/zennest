export interface Article {
  id: string;
  slug: string;
  title: string;
  summary: string;
  topic: string;
  readTime: string;
  publishedAt: string;
  status: "Published" | "Scheduled" | "Draft";
  coverImage: string;
  takeaways: string[];
  content: string;
}

export const TOPICS = [
  "All",
  "Tech Culture",
  "Wellness & Focus",
  "Career & AI Era",
  "Urban Shifts",
];

export const INITIAL_ARTICLES: Article[] = [
  {
    id: "1",
    slug: "quiet-shifts-in-indian-tech-hubs",
    title: "The Quiet Shift in How Tech Teams Measure Output in 2027",
    summary:
      "Beyond hybrid mandates, engineering teams across Bengaluru and Hyderabad are rethinking async rhythms and deep-work blocks.",
    topic: "Tech Culture",
    readTime: "4 min read",
    publishedAt: "Jan 1, 2027",
    status: "Published",
    coverImage: "https://unsplash.com",
    takeaways: [
      "Teams are replacing daily status calls with written Friday digests.",
      "AI-assisted coding has shifted code-review bottlenecks toward architecture clarity.",
      "Smaller, autonomous product pods are outperforming large matrixed squads.",
    ],
    content: `As the initial rush of AI tooling settles into everyday workflows, the real transformation happening on the ground isn't just about which model writes faster boilerplate.\n\nIt is about how teams protect attention. Across mid-sized product companies, engineering leads are quietly dismantling meeting-heavy calendars in favor of structured async check-ins.\n\nWhen clarity is written down first, friction drops—and both remote and in-office engineers gain back hours of uninterrupted focus.`,
  },
  {
    id: "2",
    slug: "designing-calm-mornings-before-standup",
    title:
      "Designing a 30-Minute Morning Buffer Before Your First Notification",
    summary:
      "Small, practical adjustments to separate personal headspace from immediate work demands.",
    topic: "Wellness & Focus",
    readTime: "3 min read",
    publishedAt: "Jan 8, 2027",
    status: "Scheduled",
    coverImage: "https://unsplash.com",
    takeaways: [
      "Delaying Slack and email checks by 30 minutes reduces reactive stress.",
      "A short walk or analog notebook session anchors daily priorities.",
    ],
    content: `Most workdays begin on someone else's terms—a ping, an urgent ticket, or an overnight build alert.\n\nCreating a lightweight buffer doesn't require an elaborate routine. Even twenty minutes of screen-free stillness before opening a laptop changes how calmly you respond to the rest of the afternoon.`,
  },
];
