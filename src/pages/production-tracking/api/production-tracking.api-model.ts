export interface WPItem {
  id?: string | undefined;
  code: string;
  product: string;
  format: string;
  quantity?: number | string | undefined;
  unitWeight?: number | string;
  pax?: number;
  timeProcess?: number;
  mountingCleaningTime?: number;
  totalTime?: number;
  kilograms?: number | string | undefined;
  UPHt: number | string;
  trolley?: number | string;
  shortName: string;
  packaging: string;
}

export const createEmptyWPItem = (): WPItem => ({
  id: "000",
  code: "",
  product: "",
  format: "",
  quantity: 0,
  shortName: "",
  UPHt: 0,
  packaging: "",
});

export interface RefJson {
  Code: number | string;
  Product: string;
  Format: string;
  UnitWeight: number;
  Pax: number;
  Packaging: string;
  MountingCleaningTime: number;
  Trolley: number | string;
  "FORMATO/Cja": number | string;
  Abreviado: string;
  UPHt: number | string;
}
