export type Beer = {
  id: string;
  name: string;
  brewery: string;
  style: string;
  description: string;
};

export const sampleBeers: Beer[] = [
  {
    id: "pliny",
    name: "Pliny the Elder",
    brewery: "Russian River Brewing",
    style: "Double IPA",
    description: "A benchmark West Coast double IPA packed with pine and citrus aromas."
  },
  {
    id: "heady",
    name: "Heady Topper",
    brewery: "The Alchemist",
    style: "Double IPA",
    description: "Juicy, hazy, and bursting with tropical fruit from massive late hop additions."
  },
  {
    id: "orval",
    name: "Orval",
    brewery: "Abbaye Notre-Dame d'Orval",
    style: "Belgian Pale Ale",
    description: "Classic Trappist pale ale with Brett funk, firm bitterness, and a dry finish."
  },
  {
    id: "guinness",
    name: "Guinness Draught",
    brewery: "Guinness",
    style: "Irish Dry Stout",
    description: "Creamy, roasty, and sessionable with the iconic cascading nitrogen pour."
  },
  {
    id: "allagashwhite",
    name: "Allagash White",
    brewery: "Allagash Brewing Company",
    style: "Belgian Witbier",
    description: "Coriander and orange peel accent this soft, refreshing wheat ale."
  }
];
