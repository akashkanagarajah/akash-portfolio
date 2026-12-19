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
    desc: "My first romance novel, and Abby Jimenez set the bar high. A beautifully written story about love, family and the importance of shared memories.",
    review: "After reading quite a few self-help books, I decided to switch things up. I've always enjoyed rom-coms, so I figured I'd give a romance novel a shot. Safe to say, Abby Jimenez set the bar pretty high for my first one.\n\nOne of my favourite things about this book was how each chapter alternated between Samantha and Xavier's perspectives. Getting to experience the same relationship through two different lenses made their connection feel incredibly genuine.\n\nWhat surprised me most was how much the story explored beyond romance. The way Jimenez intertwined love, family, sacrifice and the realities of dementia made me appreciate the significance of shared memories and the little moments that often go unnoticed.\n\nI found myself taking pictures of passages throughout the book, which probably says more about how much I enjoyed it than anything else. Already onto my second Abby Jimenez novel.",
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
