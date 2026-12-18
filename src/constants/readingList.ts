import type { ShowcaseBook } from "../components/BookShowcase";

const coverFromISBN = (isbn: string | null) =>
  isbn ? `https://covers.openlibrary.org/b/isbn/${isbn}-L.jpg?default=false` : null;

/* Reading list for the 3D shelf.
   ─────────────────────────────────────────────────────────────────────────────
   To add a book: append an entry, set `isbn` to an edition that Open Library
   actually has a cover for (check
   https://covers.openlibrary.org/b/isbn/<ISBN>-L.jpg?default=false — a 404 means
   no cover, and the shelf falls back to the procedural placeholder painter).

   The cloth colors below are the only per-item styling: `edge` is the board
   trim, `backBg`/`backInk` the back cover, `spineBg`/`spineInk`/`spineFont` the
   spine. All of them sit in the site's gold-on-near-black palette. */

const goodreads = (q: string) =>
  `https://www.goodreads.com/search?q=${encodeURIComponent(q)}`;

export const READING_LIST: ShowcaseBook[] = [
  {
    id: "yours-truly",
    title: "Yours Truly",
    author: "Abby Jimenez",
    status: "Reading",
    desc: "I gave my first romance novel a 10/10, so I’m sticking with Abby Jimenez for my second.",
    trackUrl: goodreads("Yours Truly Abby Jimenez"),
    isbn: "9781538704417",
    coverURL: "https://www.hachettebookgroup.com/wp-content/uploads/2024/01/9781538704417.jpg?w=424",
    coverFallbackURL: coverFromISBN("9781538704394"),
    edge: "#1c3938",
    backBg: "#183532",
    backInk: "255,244,226",
    spineBg: "#24625f",
    spineInk: "#fff4e2",
    spineFont: '500 34px "Jost", system-ui, sans-serif',
  },
  {
    id: "say-youll-remember-me",
    title: "Say You’ll Remember Me",
    author: "Abby Jimenez",
    status: "Finished",
    rating: 10,
    desc: "My first romance novel. I’m still thinking about that inside joke from 11 years ago.",
    review: "I was losing interest in self-help books, and I’ve always loved rom-coms, so I figured I’d try reading one. This was my first romance novel. I ended up taking pictures of pages I wanted to remember.\n\nSamantha and Xavier hit it off on their first date, but she’s about to move across the country to help care for her mom, who has dementia. The chapters switch between the two of them. I related to Xavier’s upbringing, but Samantha was the one who got me thinking about what I want in a relationship.\n\nShe talks about wanting someone who’s been there for so much of her life that she can say something completely random and they’ll both laugh at a stupid joke from 11 years ago. I want that too.\n\nThen I thought about what she’s going through with her mom. What happens when you tell that same joke one day and you’re the only one who remembers why it’s funny?",
    trackUrl: goodreads("Say You'll Remember Me Abby Jimenez"),
    isbn: "9781538774168",
    coverURL: "https://www.hachettebookgroup.com/wp-content/uploads/2025/03/9781538759196.jpg?w=420",
    coverFallbackURL: coverFromISBN("9781538759189"),
    edge: "#322239",
    backBg: "#31213d",
    backInk: "255,234,208",
    spineBg: "#603966",
    spineInk: "#fff0d8",
    spineFont: '500 34px "Jost", system-ui, sans-serif',
  },
  {
    id: "atomic-habits",
    title: "Atomic Habits",
    author: "James Clear",
    status: "Finished",
    desc: "Picked it up for the argument that systems beat goals and it stuck. The part that changed how I work is that you don't rise to the level of your goals, you fall to the level of your systems. So I stopped setting targets and started designing the small daily loop instead.",
    trackUrl: goodreads("Atomic Habits James Clear"),
    isbn: "9780735211292",
    coverURL: coverFromISBN("9780735211292"),
    edge: "#1c1a16",
    backBg: "#17150f",
    backInk: "240,237,232",
    spineBg: "#c9a84c",
    spineInk: "#17140f",
    spineFont: '500 34px "Jost", system-ui, sans-serif',
  },
  {
    id: "psychology-of-money",
    title: "The Psychology of Money",
    author: "Morgan Housel",
    status: "Finished",
    desc: "Read it expecting a finance book and got a behaviour book. The essays are short enough to put down easily and hard enough to forget slowly; the chapter on how much of a good outcome is luck and timing is the one I keep coming back to.",
    trackUrl: goodreads("The Psychology of Money Morgan Housel"),
    isbn: "9780857197689",
    coverURL: coverFromISBN("9780857197689"),
    edge: "#23201a",
    backBg: "#1d1a13",
    backInk: "240,237,232",
    spineBg: "#2a251b",
    spineInk: "#c9a84c",
    spineFont: '500 34px "Jost", system-ui, sans-serif',
  },
  {
    id: "autobiography-of-a-yogi",
    title: "Autobiography of a Yogi",
    author: "Paramahansa Yogananda",
    status: "Paused",
    desc: "I picked this up for the perspective and took it one chapter at a time.",
    trackUrl: goodreads("Autobiography of a Yogi Paramahansa Yogananda"),
    isbn: "9780876120798",
    /* The illustrated mandala edition is not on Open Library, so this one ships
       its own cover file. Open Library stays as the fallback if it is missing. */
    coverURL: "/covers/autobiography-of-a-yogi.jpg",
    coverFallbackURL: coverFromISBN("9780876120798"),
    edge: "#2a2118",
    backBg: "#241c12",
    backInk: "240,225,190",
    spineBg: "#8a6f2a",
    spineInk: "#f5eeda",
    spineFont: '500 34px "Jost", system-ui, sans-serif',
  },
  {
    id: "the-5am-club",
    title: "The 5 AM Club",
    author: "Robin Sharma",
    status: "Paused",
    desc: "The fable took some getting used to. What interested me was the idea of taking control of the first hour of my day.",
    trackUrl: goodreads("The 5 AM Club Robin Sharma"),
    isbn: "9781443456623",
    coverURL: coverFromISBN("9781443456623"),
    edge: "#191713",
    backBg: "#14120e",
    backInk: "240,237,232",
    spineBg: "#f0c060",
    spineInk: "#17140f",
    spineFont: '500 34px "Jost", system-ui, sans-serif',
  },
];
