/** Quantity packs for the test-organizer landing (Senegal, XOF). */
export interface Pack {
  quantity: number;
  priceXOF: number;
  label: string;
}

export const UNIT_PRICE_XOF = 22000;

export const PACKS: Pack[] = [
  { quantity: 1, priceXOF: 22000, label: "1 pièce" },
  { quantity: 2, priceXOF: 39000, label: "2 pièces" },
  { quantity: 3, priceXOF: 54000, label: "3 pièces" },
];

/** XOF per USD, same default as DEFAULT_CURRENCY_RATES.XOF */
export const XOF_PER_USD = 600;

export function packSavingsXOF(pack: Pack): number {
  return UNIT_PRICE_XOF * pack.quantity - pack.priceXOF;
}
