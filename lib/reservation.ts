import type { TourPackage } from "@/data/packages";

type PriceValues = {
  adults: number;
  children: number;
  atvs: number;
  mode: "Compartida" | "Individual";
};

export function getMinDate() {
  return new Date().toISOString().split("T")[0];
}

export function calculateTotal(pkg: TourPackage, values: PriceValues) {
  const base = pkg.promoPrice ?? pkg.price ?? 0;
  const childPrice = Math.round(base * 0.75);
  const individualFee = values.mode === "Individual" ? 35 * values.atvs : 0;
  return values.adults * base + values.children * childPrice + individualFee;
}
