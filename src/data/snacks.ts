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
  | "cookie"
  | "sips"
  | "comfort"
  | "table"
  | "fizz"
  | "curio";

// One prize: what the coupon shows once a pack is unwrapped.
export type SnackItem = {
  medium: string; // e.g. "Recipe", "Drink recipe" (shown on the Warm Sips and Comfort Bites cards)
  badge: string; // big word in the Cookie Jar card's round stamp, e.g. "Bake"
  badgeSub: string; // small line under it, e.g. "COOKIES" (also on the Sips/Comfort cards)
  title: string;
  by: string; // creator + year line, e.g. "Truman Capote · 1956"
  description: string;
  cta: string; // link text, e.g. "Read it" (the title is added to its accessible name)
  href: string;
  // Kitchen Curiosities only: caption under the cookbook page's engraving,
  // after "Fig. 1 · ". Optional; no caption shows without it.
  figure?: string;
};

export type SnackCategory = {
  code: "A1" | "A2" | "A3" | "B1" | "B2" | "B3";
  kind: SnackKind;
  shelf: string; // category name, e.g. "Cookie Jar"
  // The shelf's two colors. Not read by the prize cards since the 2026-12
  // redesign (each card has its own palette, from the design); kept as the
  // shelf's reference colors.
  color: string;
  tint: string;
  items: SnackItem[];
};

// Culinary holiday edition, restocked 2026-12-14 (39 items). NYT Cooking
// recipes use gift links (`unlocked_article_code`) so they open without a
// subscription; gift links can expire. "Contains alcohol" is noted in the
// description where it applies.
export const snackCategories: SnackCategory[] = [
  {
    code: "A1",
    kind: "cookie",
    shelf: "Cookie Jar",
    color: "#7A1F2B",
    tint: "#E9B9BE",
    items: [
      {
        medium: "Recipe · NYT",
        badge: "Bake",
        badgeSub: "COOKIES",
        title: "Gingerbread Cookies",
        by: "NYT Cooking",
        description:
          "Spiced gingerbread for a holiday baking afternoon. Cut out your favorite shapes and make a little mess.",
        cta: "Open gift recipe",
        href: "https://cooking.nytimes.com/recipes/1015813-gingerbread-cookies?unlocked_article_code=1.YFE.9b0F.mojS9Zhgha6_&smid=share-url",
      },
      {
        medium: "Recipe",
        badge: "Bake",
        badgeSub: "COOKIES",
        title: "Candy Bar Cookies",
        by: "The Homemade Hostess · Substack",
        description:
          "A candy-bar-inspired cookie for anyone who likes a little extra sweetness in their holiday baking.",
        cta: "Get recipe",
        href: "https://thehomemadehostess.substack.com/p/candy-bar-cookies",
      },
      {
        medium: "Recipe",
        badge: "Bake",
        badgeSub: "COOKIES",
        title: "My Perfect Peanut Butter Blossoms",
        by: "Sohla El-Waylly · Substack",
        description:
          "Sohla’s take on the classic peanut butter blossom. A little nostalgia for the cookie tin.",
        cta: "Get recipe",
        href: "https://sohla.substack.com/p/my-perfect-peanut-butter-blossoms",
      },
      {
        medium: "Recipe · NYT",
        badge: "Bake",
        badgeSub: "COOKIES",
        title: "Pistachio Snowballs",
        by: "NYT Cooking",
        description:
          "Little pistachio treats dusted in powdered sugar, just right for a winter cookie tin. Gift link provided; availability may change.",
        cta: "Open gift recipe",
        href: "https://cooking.nytimes.com/recipes/795627659-pistachio-snowballs?unlocked_article_code=1.YFE.m9Rl.Xdd9wdcrrJBU&smid=share-url",
      },
      {
        medium: "Recipe video",
        badge: "Bake",
        badgeSub: "COOKIES",
        title: "Peppermint Pinwheels",
        by: "Dan Pelosi · NYT Cooking",
        description:
          "Hypnotic candy-cane spirals for your holiday cookie tin. A cheerful slice-and-bake project that looks almost too pretty to eat.",
        cta: "Watch recipe",
        href: "https://www.youtube.com/watch?v=6v5JGP4jcDQ",
      },
      {
        medium: "Recipe video",
        badge: "Bake",
        badgeSub: "COOKIES",
        title: "Midnight Snack Cookie",
        by: "Samin Nosrat",
        description:
          "A cookie for the quiet hours after everyone has gone home, when the kitchen is yours and something sweet sounds just right.",
        cta: "Watch recipe",
        href: "https://www.youtube.com/watch?v=qqBWZdZFAjI",
      },
      {
        medium: "Recipe",
        badge: "Bake",
        badgeSub: "COOKIES",
        title: "Melomakarona",
        by: "My Greek Dish · Greece",
        description:
          "Greek Christmas cookies soaked in fragrant honey syrup and finished with walnuts. Make a batch and discover a new holiday tradition.",
        cta: "Get recipe",
        href: "https://www.mygreekdish.com/recipe/melomakarona-greek-christmas-honey-cookies/",
      },
      {
        medium: "Recipe video",
        badge: "Bake",
        badgeSub: "COOKIES",
        title: "Mortadella Cookies",
        by: "Claire Saffitz · NYT Cooking",
        description:
          "A wonderfully eccentric sweet treat disguised as a slice of mortadella. A little edible optical illusion for your next cookie swap.",
        cta: "Watch recipe",
        href: "https://www.youtube.com/watch?v=PGO3Jm7CV4A",
      },
    ],
  },
  {
    code: "A2",
    kind: "sips",
    shelf: "Warm Sips",
    color: "#1F5A73",
    tint: "#BFD9E2",
    items: [
      {
        medium: "Drink recipe",
        badge: "Sip",
        badgeSub: "HOT DRINK",
        title: "Hōjichai",
        by: "Julia Momose · Bon Appétit",
        description:
          "Roasted Japanese green tea meets toasted cardamom, star anise, cinnamon and pink peppercorns.",
        cta: "Get recipe",
        href: "https://www.bonappetit.com/recipe/hojichai",
      },
      {
        medium: "Drink recipe",
        badge: "Sip",
        badgeSub: "HOT DRINK",
        title: "A Pirate's Hot Chocolate",
        by: "Marissa Nicosia · Folger Shakespeare Library",
        description:
          "Travel back to a seventeenth-century kitchen with a hot chocolate recipe that comes with an unexpected pirate connection.",
        cta: "Get recipe",
        href: "https://www.folger.edu/blogs/shakespeare-and-beyond/the-american-nectar-william-hughess-hot-chocolate/",
      },
      {
        medium: "Drink recipe",
        badge: "Sip",
        badgeSub: "HOT DRINK",
        title: "Champurrado",
        by: "Pati Jinich · Mexico",
        description:
          "Mexican chocolate thickened with masa makes an especially comforting cup. Something substantial to sip on a chilly morning.",
        cta: "Get recipe",
        href: "https://patijinich.com/mexican-chocolate-and-masa-drink/",
      },
      {
        medium: "Drink recipe",
        badge: "Sip",
        badgeSub: "HOT DRINK",
        title: "Ponche Navideño",
        by: "Mely Martínez · México in My Kitchen",
        description:
          "A Mexican Christmas fruit punch simmered with cinnamon and seasonal fruit. Let the whole kitchen smell like the holidays.",
        cta: "Get recipe",
        href: "https://www.mexicoinmykitchen.com/christmas-punch-recipe/",
      },
      {
        medium: "Drink recipe",
        badge: "Sip",
        badgeSub: "HOT DRINK",
        title: "Sahlab",
        by: "Amira's Pantry · Egypt / Middle East",
        description:
          "Somewhere between a warm drink and a creamy pudding, this milky winter treat is a lovely departure from the usual hot chocolate.",
        cta: "Get recipe",
        href: "https://amiraspantry.com/sahlab-drink/",
      },
      {
        medium: "Drink recipe",
        badge: "Sip",
        badgeSub: "HOT DRINK",
        title: "Yuzu Cha",
        by: "Just One Cookbook · Japan",
        description:
          "Capture the fragrance of winter citrus in a sweet yuzu preserve, then stir a spoonful into hot water whenever you need warming up.",
        cta: "Get recipe",
        href: "https://www.justonecookbook.com/yuzu-cha/",
      },
    ],
  },
  {
    code: "A3",
    kind: "comfort",
    shelf: "Comfort Bites",
    color: "#A8322C",
    tint: "#F4D9C8",
    items: [
      {
        medium: "Recipe · NYT",
        badge: "Cook",
        badgeSub: "SAVORY",
        title: "Potatoes au Gratin",
        by: "NYT Cooking",
        description:
          "A dish of potatoes baked until golden. Just the thing for a cozy holiday table.",
        cta: "Open gift recipe",
        href: "https://cooking.nytimes.com/recipes/12831-potatoes-au-gratin?unlocked_article_code=1.YFE.IvIz.gEwTxadVuiBB&smid=share-url",
      },
      {
        medium: "Recipe · NYT",
        badge: "Cook",
        badgeSub: "SAVORY",
        title: "Crispy Chicken Thighs With Melty Leeks and Peas",
        by: "NYT Cooking",
        description:
          "Crispy chicken, soft leeks and bright green peas make a comforting winter dinner.",
        cta: "Open gift recipe",
        href: "https://cooking.nytimes.com/recipes/778706490-crispy-chicken-thighs-with-melty-leeks-and-peas?unlocked_article_code=1.YFE.yUD0.wvxg-3vwRzcA&smid=share-url",
      },
      {
        medium: "Recipe",
        badge: "Cook",
        badgeSub: "SAVORY",
        title: "Honeynut Squash and Leek Mac and Cheese",
        by: "Hochaberger · Substack",
        description:
          "A seasonal spin on macaroni and cheese with honeynut squash and leeks.",
        cta: "Get recipe",
        href: "https://hochaberger.substack.com/p/honeynut-squash-and-leek-mac-and",
      },
      {
        medium: "Recipe",
        badge: "Cook",
        badgeSub: "SAVORY",
        title: "Mushroom and Leek Galette with Gorgonzola",
        by: "America’s Test Kitchen",
        description:
          "A rustic savory pastry filled with mushrooms, leeks and Gorgonzola. Subscription may be required.",
        cta: "Get recipe",
        href: "https://www.americastestkitchen.com/recipes/6773-mushroom-and-leek-galette-with-gorgonzola",
      },
      {
        medium: "Recipe video",
        badge: "Cook",
        badgeSub: "SAVORY",
        title: "Hasselback Potato Gratin",
        by: "J. Kenji López-Alt · NYT Cooking",
        description:
          "Crispy potato edges meet the creamy interior of a gratin. An especially satisfying dish to pull from the oven on a cold evening.",
        cta: "Watch recipe",
        href: "https://www.youtube.com/watch?v=nZKWmo9wH3s",
      },
      {
        medium: "Recipe",
        badge: "Cook",
        badgeSub: "SAVORY",
        title: "Nigerian Meat Pie",
        by: "Chef Lola's Kitchen · Nigeria",
        description:
          "Golden, flaky handheld pastries with a savory meat filling. Make a batch for sharing or keep a few for your own afternoon snack.",
        cta: "Get recipe",
        href: "https://cheflolaskitchen.com/west-african-meat-pie/",
      },
      {
        medium: "Recipe video",
        badge: "Cook",
        badgeSub: "SAVORY",
        title: "Khachapuri",
        by: "Anna Olson · Georgian recipe",
        description:
          "An afternoon baking project dedicated to the pleasures of Georgian cheese bread. The culinary equivalent of a warm blanket.",
        cta: "Watch recipe",
        href: "https://www.youtube.com/watch?v=1sUFU204BOA",
      },
      {
        medium: "Recipe",
        badge: "Cook",
        badgeSub: "SAVORY",
        title: "Uszka",
        by: "Polonist · Poland",
        description:
          "Tiny handmade dumplings traditionally served with beet soup on Christmas Eve. A lovely invitation to try Polish holiday cooking.",
        cta: "Get recipe",
        href: "https://www.polonist.com/uszka-dumplings/",
      },
      {
        medium: "Recipe",
        badge: "Cook",
        badgeSub: "SAVORY",
        title: "Savory Hotteok",
        by: "Maangchi · South Korea",
        description:
          "Golden street-food pancakes stuffed with vegetables and noodles. Bring a little of the Korean street-food experience into your own kitchen.",
        cta: "Get recipe",
        href: "https://www.maangchi.com/recipe/yachae-hotteok",
      },
    ],
  },
  {
    code: "B1",
    kind: "table",
    shelf: "Around the Table",
    color: "#2F4A3A",
    tint: "#E5CC8E",
    items: [
      {
        medium: "Recipe",
        badge: "Cook",
        badgeSub: "TRADITION",
        title: "Lussekatter",
        by: "Linda Lomelino · Call Me Cupcake · Sweden",
        description:
          "Golden S-shaped saffron buns baked for Saint Lucia celebrations during the darkest days of December. A little sunshine from the oven.",
        cta: "Get recipe",
        href: "https://www.callmecupcake.se/2015/12/lussekatter-buttermilk-saffron-buns.html",
      },
      {
        medium: "Recipe",
        badge: "Cook",
        badgeSub: "TRADITION",
        title: "Royal Bibingka",
        by: "Kawaling Pinoy · Philippines",
        description:
          "A festive rice cake from Vigan with a wonderfully chewy texture. Discover a different sort of holiday baking through this Filipino favorite.",
        cta: "Get recipe",
        href: "https://www.kawalingpinoy.com/royal-bibingka/",
      },
      {
        medium: "Recipe",
        badge: "Cook",
        badgeSub: "TRADITION",
        title: "Pan de Jamón",
        by: "Laylita's Recipes · Venezuela",
        description:
          "Soft Christmas bread rolled around ham, sweet raisins and briny olives. Slice it open to reveal a little Venezuelan holiday tradition.",
        cta: "Get recipe",
        href: "https://www.laylita.com/recipes/pan-de-jamon-venezuelan-bread-ham/",
      },
      {
        medium: "Recipe",
        badge: "Cook",
        badgeSub: "TRADITION",
        title: "Rabanada",
        by: "Olivia's Cuisine · Brazil",
        description:
          "Brazilian holiday French toast, and a delicious reason to save yesterday's bread. A particularly good discovery for a slow December breakfast.",
        cta: "Get recipe",
        href: "https://www.oliviascuisine.com/rabanada-brazilian-french-toast/",
      },
      {
        medium: "Recipe",
        badge: "Cook",
        badgeSub: "TRADITION",
        title: "Black Sesame Tang Yuan",
        by: "Elaine · China Sichuan Food",
        description:
          "Soft glutinous rice dumplings with a fragrant black sesame filling. A sweet way to explore Chinese winter solstice traditions.",
        cta: "Get recipe",
        href: "https://www.chinasichuanfood.com/tang-yuan-recipe-black-sesame-filling/",
      },
    ],
  },
  {
    code: "B2",
    kind: "fizz",
    shelf: "Festive Fizz",
    color: "#9A3A5C",
    tint: "#E9B9BE",
    items: [
      {
        medium: "Drink recipe",
        badge: "Mix",
        badgeSub: "DRINK",
        title: "Sparkling Tangawizi",
        by: "Zaynab Issa · Bon Appétit",
        description:
          "An East African-inspired ginger soda with fresh lime, fiery ginger syrup and sparkling water.",
        cta: "Get recipe",
        href: "https://www.bonappetit.com/recipe/sparkling-tangawizi",
      },
      {
        medium: "Drink recipe",
        badge: "Mix",
        badgeSub: "DRINK",
        title: "Coquito",
        by: "Library of Congress · Puerto Rico",
        description:
          "A creamy coconut Christmas drink shared through a community foodways project. Discover a Puerto Rican holiday tradition. Contains alcohol.",
        cta: "Get recipe",
        href: "https://blogs.loc.gov/ofthepeople/2022/09/community-collections-grants-recipients-foodways-in-chicago-with-jorge-flix/",
      },
      {
        medium: "Drink recipe",
        badge: "Mix",
        badgeSub: "DRINK",
        title: "Jamaican Sorrel",
        by: "Jamaica Travel and Culture",
        description:
          "Ruby-red hibiscus and fragrant spices make this Jamaican festive drink a bright, tart addition to a holiday table.",
        cta: "Get recipe",
        href: "https://jamaicatravelandculture.com/food_and_drink/sorrel_drink.htm",
      },
      {
        medium: "Drink recipe",
        badge: "Mix",
        badgeSub: "DRINK",
        title: "Sujeonggwa",
        by: "Maangchi · South Korea",
        description:
          "A chilled cinnamon and ginger dessert punch with dried persimmons. A lovely alcohol-free alternative to the usual festive drinks.",
        cta: "Get recipe",
        href: "https://www.maangchi.com/recipe/sujeonggwa",
      },
      {
        medium: "Drink recipe",
        badge: "Mix",
        badgeSub: "DRINK",
        title: "Cranberry-Rosemary Spritz",
        by: "Yankee · New England",
        description:
          "A jewel-colored cranberry, ginger and rosemary drink for a celebratory glass. A little sparkle for the holiday table.",
        cta: "Get recipe",
        href: "https://newengland.com/food/beverages/cranberry-rosemary-spritz/",
      },
      {
        medium: "Drink recipe",
        badge: "Mix",
        badgeSub: "DRINK",
        title: "Colony Records",
        by: "Allen Katz · Liquor.com",
        description:
          "Cranberry syrup, grapefruit and aged rum make a sophisticated seasonal cocktail with a rather good name. Contains alcohol.",
        cta: "Get recipe",
        href: "https://www.liquor.com/recipes/colony-records/",
      },
    ],
  },
  {
    code: "B3",
    kind: "curio",
    shelf: "Kitchen Curiosities",
    color: "#6E5219",
    tint: "#E6CF9F",
    items: [
      {
        medium: "Recipe",
        badge: "Make",
        badgeSub: "CURIOUS",
        title: "Woodstreet Cake",
        by: "Folger Shakespeare Library",
        description:
          "A spiced holiday cake with a history reaching back centuries. A little culinary time travel for your next baking afternoon.",
        cta: "Get recipe",
        href: "https://www.folger.edu/blogs/shakespeare-and-beyond/the-woodstreet-cake-a-spiced-holiday-cake-with-a-spicy-history/",
      },
      {
        medium: "Recipe video",
        badge: "Make",
        badgeSub: "CURIOUS",
        title: "Bûche de Noël Cookies",
        by: "Claire Saffitz · NYT Cooking",
        description:
          "The elaborate French Yule log reimagined as a little cookie. A playful miniature baking project for the festive season.",
        cta: "Watch recipe",
        href: "https://www.youtube.com/watch?v=-9TyWxKekIY",
      },
      {
        medium: "Recipe",
        badge: "Make",
        badgeSub: "CURIOUS",
        title: "Sweet Hotteok",
        by: "Maangchi · South Korea",
        description:
          "Golden Korean winter street pancakes with a molten center of brown sugar, cinnamon and walnuts. Best enjoyed while still warm.",
        cta: "Get recipe",
        href: "https://www.maangchi.com/recipe/hotteok",
      },
      {
        medium: "Recipe",
        badge: "Make",
        badgeSub: "CURIOUS",
        title: "Japanese Strawberry Shortcake",
        by: "Just One Cookbook · Japan",
        description:
          "Airy sponge, whipped cream and fresh strawberries make up Japan's distinctive Christmas cake. A beautiful alternative to the usual spiced desserts.",
        cta: "Get recipe",
        href: "https://www.justonecookbook.com/japanese-strawberry-shortcake/",
      },
      {
        medium: "Recipe",
        badge: "Make",
        badgeSub: "CURIOUS",
        title: "Saffron Layer Cake",
        by: "Linda Lomelino · Call Me Cupcake",
        description:
          "A golden saffron cake with cream cheese frosting, inspired by Swedish December baking. A little burst of color in the middle of winter.",
        cta: "Get recipe",
        href: "https://www.callmecupcake.se/2025/11/easy-saffron-layer-cake.html",
      },
    ],
  },
];

// ===== Rare finds =====
// Every vend has a small chance of dropping one of these instead of the
// slot's snack: the tray glows, the sign's bulbs chase, and the find's own
// card shows in place of the coupon. `odds` is the "1 in N" chance per vend
// (also printed on the card). Rolled in order, so with 25 and 30 about 7% of
// vends are rare. Neither is shown without JS: they only exist as surprises.
export type RareKind = "coal" | "fortune";

export type CoalFind = {
  name: string; // what the tray button calls it, e.g. "Take your Lump of Coal…"
  odds: number;
  // The consolation prize inside.
  title: string;
  by: string;
  description: string;
  cta: string;
  href: string;
};

export type FortuneFind = {
  name: string;
  odds: number;
  fortune: string;
  luckyNumbers: string;
  note: string; // small line under the slip
};

export const rareFinds: { coal: CoalFind; fortune: FortuneFind } = {
  coal: {
    name: "Lump of Coal",
    odds: 25,
    title: "How to Boil Water",
    by: "wikiHow",
    description: "A fully illustrated, multi-step guide. You will get there.",
    cta: "Learn it",
    href: "https://www.wikihow.com/Boil-Water",
  },
  fortune: {
    name: "Fortune Cookie",
    odds: 30,
    fortune: "In 2027 your sourdough will finally rise.",
    luckyNumbers: "4 · 12 · 19 · 23 · 31",
    note: "No link inside, just a fortune. Screenshot it for luck.",
  },
};
