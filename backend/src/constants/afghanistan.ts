/** Major cities and provinces across Afghanistan for marketplace listings. */
export const AFGHAN_PROVINCES = [
  "Badakhshan",
  "Badghis",
  "Baghlan",
  "Balkh",
  "Bamyan",
  "Daykundi",
  "Farah",
  "Faryab",
  "Ghazni",
  "Ghor",
  "Helmand",
  "Herat",
  "Jowzjan",
  "Kabul",
  "Kandahar",
  "Kapisa",
  "Khost",
  "Kunar",
  "Kunduz",
  "Laghman",
  "Logar",
  "Nangarhar",
  "Nimroz",
  "Nuristan",
  "Paktia",
  "Paktika",
  "Panjshir",
  "Parwan",
  "Samangan",
  "Sar-e Pol",
  "Takhar",
  "Uruzgan",
  "Wardak",
  "Zabul",
] as const;

export type AfghanProvince = (typeof AFGHAN_PROVINCES)[number];

export const DEFAULT_CURRENCY = "AFN" as const;

export const CAR_STATUSES = ["active", "pending", "sold", "archived"] as const;
export type CarStatus = (typeof CAR_STATUSES)[number];

export const FUEL_TYPES = ["petrol", "diesel", "hybrid", "electric", "lpg", "cng"] as const;
export const TRANSMISSION_TYPES = ["manual", "automatic", "semi-automatic"] as const;

export function isAfghanProvince(value: string): value is AfghanProvince {
  return (AFGHAN_PROVINCES as readonly string[]).includes(value);
}
