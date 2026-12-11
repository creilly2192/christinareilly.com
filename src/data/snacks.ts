// Internet Snacks (/internet-snacks/) — the vending machine's stock.
//
// Six categories, one per slot (A1–B3). Each slot has a fixed wrapper design
// and colors, plus a pool of items: every time someone vends from a slot, the
// page's script picks an item from that pool it hasn't shown yet this visit
// (no repeats until the pool runs out, then it starts over).
//
// To restock: add items to a category's `items` array. Nothing else changes.

// The six wrapper designs. SnackPack renders one per kind.
export type SnackKind =
  | "brain"
  | "jingle"
  | "snowed"
  | "nostalgia"
  | "web"
  | "mystery";

// One prize: what the coupon shows once a pack is unwrapped.
export type SnackItem = {
  medium: string; // e.g. "Short story", "Album" — shown after the shelf name
  badge: string; // big word in the coupon's round badge, e.g. "Read", "LP"
  badgeSub: string; // small line under it, e.g. "20 MIN", "1965"
  title: string;
  by: string; // creator + year line, e.g. "Truman Capote · 1956"
  description: string;
  cta: string; // link text, e.g. "Read it" (the title is added to its accessible name)
  href: string;
};

export type SnackCategory = {
  code: "A1" | "A2" | "A3" | "B1" | "B2" | "B3";
  kind: SnackKind;
  shelf: string; // category name, e.g. "Brain Candy"
  color: string; // coupon header, badge, CTA background
  tint: string; // coupon art panel background
  items: SnackItem[];
};

// TODO(Christina): real URLs and more items per category. Each pool holds
// just the design's sample item for now, with `href: "#"` as a placeholder.
export const snackCategories: SnackCategory[] = [
  {
    code: "A1",
    kind: "brain",
    shelf: "Brain Candy",
    color: "#7A1F2B",
    tint: "#E9B9BE",
    items: [
      {
        medium: "Short story",
        badge: "Read",
        badgeSub: "20 MIN",
        title: "A Christmas Memory",
        by: "Truman Capote · 1956",
        description:
          "A boy and his elderly cousin bake fruitcakes for people they barely know. Twenty minutes of reading, and the best kind of quiet ache.",
        cta: "Read it",
        href: "#",
      },
    ],
  },
  {
    code: "A2",
    kind: "jingle",
    shelf: "Jingle Jams",
    color: "#1F5A73",
    tint: "#BFD9E2",
    items: [
      {
        medium: "Album",
        badge: "LP",
        badgeSub: "1965",
        title: "A Charlie Brown Christmas",
        by: "Vince Guaraldi Trio · 1965",
        description:
          "Unhurried piano jazz that somehow sounds exactly like snow. Put it on while you wrap.",
        cta: "Listen",
        href: "#",
      },
    ],
  },
  {
    code: "A3",
    kind: "snowed",
    shelf: "Snowed In",
    color: "#A8322C",
    tint: "#F4D9C8",
    items: [
      {
        medium: "Short film",
        badge: "26",
        badgeSub: "MINUTES",
        title: "The Snowman",
        by: "Dianne Jackson · 1982",
        description:
          "Twenty-six wordless, hand-drawn minutes adapted from Raymond Briggs. Best watched with the lights off.",
        cta: "Watch",
        href: "#",
      },
    ],
  },
  {
    code: "B1",
    kind: "nostalgia",
    shelf: "Nostalgia Bites",
    color: "#2F4A3A",
    tint: "#E5CC8E",
    items: [
      {
        medium: "Archive",
        badge: "Wish",
        badgeSub: "CATALOGUES",
        title: "The Sears Wish Book",
        by: "Sears, Roebuck & Co. · from 1933",
        description:
          "Decades of holiday toy catalogues, scanned page by page. An hour of time travel down the toy aisle.",
        cta: "Browse",
        href: "#",
      },
    ],
  },
  {
    code: "B2",
    kind: "web",
    shelf: "Web Wonders",
    color: "#9A3A5C",
    tint: "#E9B9BE",
    items: [
      {
        medium: "Website",
        badge: "Visit",
        badgeSub: "WEBSITE",
        title: "Window Swap",
        by: "Sonali Ranjit & Vaishnav Balasubramaniam",
        description:
          "Look out of a stranger's window somewhere in the world, ten quiet minutes at a time.",
        cta: "Explore",
        href: "#",
      },
    ],
  },
  {
    code: "B3",
    kind: "mystery",
    shelf: "Mystery Mix",
    color: "#6E5219",
    tint: "#E6CF9F",
    items: [
      {
        medium: "Surprise",
        badge: "?!",
        badgeSub: "SURPRISE",
        title: "Radio Garden",
        by: "An interactive globe of live radio",
        description:
          "Spin a little green globe and listen to whichever live station your cursor lands on. Tonight: somewhere snowing.",
        cta: "Tune in",
        href: "#",
      },
    ],
  },
];
