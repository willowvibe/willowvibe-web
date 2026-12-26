/** Where to tap on a screen, in percent of its width and height. */
export type TapArea = { x: number; y: number; w: number; h: number; label: string };

export type DemoStep = {
  image: string;
  alt: string;
  title: string;
  caption: string;
  /** Left out when the next screen is not reached by a single tap in the app. */
  tap?: TapArea;
};

export type Demo = { slug: string; app: string; steps: DemoStep[] };

/** Guided tours. Screens are 720x1600 captures of the real app with sample data. */
export const DEMOS: Demo[] = [
  {
    slug: "construction-ledger",
    app: "Construction Ledger",
    steps: [
      {
        image: "/demos/construction-ledger/01-home.webp",
        alt: "Project home screen: 18,28,000 rupees spent of a 45,00,000 rupee estimate, money received, money left and this month's budget",
        title: "See where the money stands",
        caption: "The home screen shows what the build has cost so far, how much money is left, and which expenses still need a bill. Tap Add expense.",
        tap: { x: 54.7, y: 83.4, w: 41.4, h: 6.1, label: "Tap Add expense" },
      },
      {
        image: "/demos/construction-ledger/02-add-expense.webp",
        alt: "Add expense form with an empty amount and a number keypad",
        title: "Log a payment",
        caption: "You have just paid for cement. The form opens on the amount, with the number keys ready.",
        tap: { x: 3.9, y: 12.9, w: 92.2, h: 11.5, label: "Fill in the amount" },
      },
      {
        image: "/demos/construction-ledger/03-amount.webp",
        alt: "Add expense form with 18,500 rupees entered, buttons for the bill and a list of categories",
        title: "Add the bill, pick a category",
        caption: "Attach the bill from the camera, the gallery or a PDF. For now, tap Cement.",
        tap: { x: 65.4, y: 49.8, w: 26.9, h: 9.6, label: "Choose Cement" },
      },
      {
        image: "/demos/construction-ledger/04-category.webp",
        alt: "Add expense form with the Cement category and today's date selected",
        title: "The date is set for you",
        caption: "Today is already selected. Change it if you are catching up on older payments.",
      },
      {
        image: "/demos/construction-ledger/05-vendor.webp",
        alt: "Vendor field with Sunrise Cement typed and Sunrise Cement Depot suggested",
        title: "Pick the vendor",
        caption: "Type a few letters and the app suggests vendors you have paid before.",
        tap: { x: 7.8, y: 46.8, w: 84.4, h: 5.2, label: "Choose Sunrise Cement Depot" },
      },
      {
        image: "/demos/construction-ledger/06-stage.webp",
        alt: "Add expense form with vendor Sunrise Cement Depot and stage Ground floor slab selected",
        title: "Link it to a stage",
        caption: "Choose the part of the build this was for, then save. It is saved on the phone first and sent when there is a signal.",
        tap: { x: 3.9, y: 90.6, w: 92.2, h: 5.7, label: "Save the expense" },
      },
      {
        image: "/demos/construction-ledger/07-home-updated.webp",
        alt: "Project home screen after saving: 18,46,500 rupees spent across 16 expenses",
        title: "Every total updates",
        caption: "The new expense is counted in the total, the money left and this month's budget. One more bill is now marked missing.",
        tap: { x: 20.0, y: 92.6, w: 20.0, h: 6.5, label: "Open Expenses" },
      },
      {
        image: "/demos/construction-ledger/08-expenses.webp",
        alt: "List of 16 expenses grouped by day, with search and filters",
        title: "Find any payment",
        caption: "Search by vendor or notes, or filter by category. Expenses without a bill are marked.",
        tap: { x: 40.0, y: 92.6, w: 20.0, h: 6.5, label: "Open Diary" },
      },
      {
        image: "/demos/construction-ledger/09-diary.webp",
        alt: "Site diary entries with weather, number of workers and stage",
        title: "Keep a site diary",
        caption: "Write down what happened each day, who was on site and the weather. Everyone on the project can read it.",
        tap: { x: 60.0, y: 92.6, w: 20.0, h: 6.5, label: "Open Funding" },
      },
      {
        image: "/demos/construction-ledger/10-funding.webp",
        alt: "Funding list showing family savings and two home loan payments, 24,00,000 rupees in total",
        title: "Record money coming in",
        caption: "Savings and loan payments are listed next to your spending, so you know what is left.",
        tap: { x: 80.0, y: 92.6, w: 20.0, h: 6.5, label: "Open More" },
      },
      {
        image: "/demos/construction-ledger/11-more.webp",
        alt: "More screen listing budgets, stages, vendors, materials, timeline, members and the PDF report",
        title: "Everything else is here",
        caption: "Vendors, materials, a timeline and project members are all on this screen. Tap Budgets.",
        tap: { x: 3.9, y: 33.8, w: 92.2, h: 7.0, label: "Open Budgets" },
      },
      {
        image: "/demos/construction-ledger/12-budgets.webp",
        alt: "December budget: 4,50,500 of 5,50,000 rupees spent, with a bar for each category",
        title: "Compare budget and spending",
        caption: "Set a budget for each category every month. The bars show which ones are close to the limit.",
      },
      {
        image: "/demos/construction-ledger/13-stages.webp",
        alt: "Five building stages with planned and spent amounts for each",
        title: "Follow each stage",
        caption: "See what the foundation, columns and slab have cost against the plan, and what comes next.",
      },
      {
        image: "/demos/construction-ledger/14-report.webp",
        alt: "Statement screen with sections to include and a Create PDF button",
        title: "Share a report",
        caption: "Choose the sections you want and create a PDF for your family, bank or engineer. It works offline.",
      },
    ],
  },
];

export function getDemo(slug: string): Demo | undefined {
  return DEMOS.find((demo) => demo.slug === slug);
}
