// stories.ts — the day's news, researched on the evening of Thursday
// 26 November 2026 (JST) and cross-checked against at least two live
// sources each (Reuters, Al Jazeera, Japan Times, Channel News Asia,
// The Hindu, One Turn's 26 Nov digest). Every item below happened, or was
// first reported, on 26 November 2026 in some time zone. Plain ASCII only,
// so the bitmap font can render every character.

export interface Story {
  kicker: string;
  headline: string;
  body: string;
  motif: "tariffs" | "nukes" | "jets" | "oil" | "space" | "iran";
}

export const LEAD: Story = {
  kicker: "TRADE WAR",
  headline: "WASHINGTON HITS 14 NATIONS WITH NEW TARIFFS",
  body:
    "The United States proposed new tariffs on 14 trading partners on " +
    "Thursday, aiming at factory overcapacity abroad. China, the European " +
    "Union, Japan and India are among those named, and Tokyo protested " +
    "within hours. Shares fell around the world, with an AI sell-off pushing " +
    "the Nasdaq close to bear-market territory. The White House says the " +
    "duties defend American industry; allies call them a blow to open trade.",
  motif: "tariffs",
};

export const SUPPORTING: Story[] = [
  {
    kicker: "NORTH KOREA",
    headline: "KIM ORDERS WIDER SPREAD OF TACTICAL NUKES",
    body:
      "Kim Jong Un toured nuclear plants and ordered tactical nuclear weapons " +
      "spread across more domains and missions.",
    motif: "nukes",
  },
  {
    kicker: "UKRAINE WAR",
    headline: "UKRAINE HITS AIRBASE DEEP INSIDE RUSSIA",
    body:
      "Ukrainian forces struck the Savasleyka airbase east of Moscow, " +
      "damaging three MiG-31s and two Su-34 bombers.",
    motif: "jets",
  },
  {
    kicker: "ENERGY",
    headline: "OIL CLIMBS AS GULF FEARS GROW",
    body:
      "Brent crude neared $95 a barrel after Houthi strikes on a Saudi " +
      "refinery and mines hit ships in the Strait of Hormuz.",
    motif: "oil",
  },
  {
    kicker: "SPACE",
    headline: "PAKISTAN'S FIRST ASTRONAUT REACHES TIANGONG",
    body:
      "Muhammad Zeeshan Ali became the first foreign astronaut to board " +
      "China's Tiangong station, arriving on Shenzhou-24.",
    motif: "space",
  },
  {
    kicker: "MIDDLE EAST",
    headline: "US TELLS ITS PEOPLE: LEAVE IRAN NOW",
    body:
      "Washington urged Americans to leave Iran at once, warning that " +
      "hostilities could escalate fast.",
    motif: "iran",
  },
];

// One-line items: "PLACE: what happened." Each fits one full-width line.
export const IN_BRIEF: string[] = [
  "CAIRO: Fuel tanker fire on the ring road kills at least 31.",
  "WASHINGTON: Second judge blocks Trump's birthright citizenship order.",
  "BRUSSELS: EU leaders meet over a 45-billion-euro loan for Ukraine.",
  "NEW YORK: AI sell-off pushes the Nasdaq near bear market.",
  "WASHINGTON: FCC clears SpaceX plan for one million satellites.",
  "NEW YORK: Huawei found guilty of stealing US trade secrets.",
  "SAN JUAN: Puerto Rico's Jennifer Barreto wins Miss Universe 2026.",
  "NEW YORK: Storm puts off the Macy's parade to Saturday.",
  "HONIARA: Australia and Solomon Islands sign security treaty.",
  "MADRID: Spain votes on Sunday with the right ahead in polls.",
];
