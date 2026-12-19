// Posts for the homepage Writing section, from Christina's Substack, Tabbed
// Out. Kept by hand: add the new post at the top when one goes out. The
// section shows the first three, so older entries can stay or go.
// (It used to fetch the Substack feed at build time, but the fetch came back
// empty on GitHub's build servers while working locally.)

export type WritingPost = {
  title: string;
  subtitle?: string; // the post's subtitle on Substack
  url: string;
};

// Newest first.
export const writing: WritingPost[] = [
  {
    title: "Something Got Rewired",
    subtitle:
      "on motherhood ~ transformation ~ finally putting yourself out there.",
    url: "https://tabbedout.substack.com/p/something-got-rewired",
  },
  {
    title: "The Website I Built for Me",
    subtitle:
      "a personal tour of newish website ~ carving out a new piece of the internet ~ coding and creativity ~ my fav personal sites",
    url: "https://tabbedout.substack.com/p/the-website-i-built-for-me",
  },
];
