const restaurantExamples = [
  {
    name: "Alger Centre",
    counterSales: 64300,
    onlineSales: 22100,
    inventory: [
      { product: "Pommes de terre", grams: 3400, minimum: 5000 },
      { product: "Tomates", grams: 2700, minimum: 3000 },
      { product: "Poulet", grams: 12200, minimum: 6000 },
    ],
    waste: [
      { product: "Pommes de terre", grams: 1500, reason: "Préparation" },
      { product: "Tomates", grams: 900, reason: "Produits abîmés" },
    ],
    shifts: [
      { role: "Chef de cuisine", scheduled: "08 h 00", arrived: "07 h 54" },
      { role: "Cuisinier", scheduled: "08 h 30", arrived: "08 h 28" },
      { role: "Commis", scheduled: "09 h 00", arrived: "08 h 57" },
      { role: "Caisse", scheduled: "09 h 00", arrived: "09 h 03" },
      { role: "Salle 1", scheduled: "09 h 30", arrived: "09 h 24" },
      { role: "Salle 2", scheduled: "09 h 30", arrived: "09 h 29" },
      { role: "Plonge", scheduled: "09 h 30", arrived: null },
    ],
  },
  {
    name: "Oran",
    counterSales: 58700,
    onlineSales: 13900,
    inventory: [
      { product: "Pommes de terre", grams: 8100, minimum: 5000 },
      { product: "Tomates", grams: 1400, minimum: 3000 },
      { product: "Poulet", grams: 6900, minimum: 6000 },
    ],
    waste: [
      { product: "Pain", grams: 850, reason: "Invendus" },
      { product: "Tomates", grams: 450, reason: "Préparation" },
    ],
    shifts: [
      { role: "Chef de cuisine", scheduled: "08 h 00", arrived: "07 h 58" },
      { role: "Commis", scheduled: "08 h 30", arrived: "08 h 23" },
      { role: "Caisse", scheduled: "09 h 00", arrived: "08 h 58" },
      { role: "Salle", scheduled: "09 h 30", arrived: "09 h 25" },
      { role: "Plonge", scheduled: "09 h 30", arrived: "09 h 30" },
    ],
  },
  {
    name: "Constantine",
    counterSales: 49500,
    onlineSales: 13500,
    inventory: [
      { product: "Pommes de terre", grams: 3700, minimum: 5000 },
      { product: "Tomates", grams: 2200, minimum: 3000 },
      { product: "Poulet", grams: 4100, minimum: 6000 },
    ],
    waste: [
      { product: "Pommes de terre", grams: 1200, reason: "Préparation" },
      { product: "Poulet", grams: 600, reason: "Invendus" },
    ],
    shifts: [
      { role: "Chef de cuisine", scheduled: "08 h 00", arrived: "07 h 56" },
      { role: "Commis", scheduled: "08 h 30", arrived: "08 h 33" },
      { role: "Caisse", scheduled: "09 h 00", arrived: "08 h 57" },
      { role: "Salle", scheduled: "09 h 30", arrived: "09 h 28" },
      { role: "Plonge", scheduled: "09 h 30", arrived: null },
    ],
  },
] as const;

export const restaurants = restaurantExamples.map((example) => ({
  ...example,
  sales: example.counterSales + example.onlineSales,
  stockAlerts: example.inventory.filter(({ grams, minimum }) => grams < minimum).length,
  wasteGrams: example.waste.reduce((total, { grams }) => total + grams, 0),
  present: example.shifts.filter(({ arrived }) => arrived !== null).length,
  scheduled: example.shifts.length,
}));

export type Restaurant = (typeof restaurants)[number];
