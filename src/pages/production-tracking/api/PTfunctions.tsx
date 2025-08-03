import { WPItem, RefJson } from "./production-tracking.api-model";

export const insertWPItemCode = (
  json: RefJson[],
  e: React.KeyboardEvent<HTMLTextAreaElement>,
  newWPItem: WPItem[],
  idLine: string,
  itemsRef: React.RefObject<HTMLDivElement[]>
) => {
  const jsonfilter = json.filter((el) => el.Code.toString() === e.target.value);
  const newWPItemCurrent: WPItem[] = [...newWPItem];
  newWPItemCurrent[parseInt(idLine)] = {
    id: itemsRef.current[parseInt(idLine)].id,
    code: e.target.value.includes("/n")
      ? e.target.value.replace("/n", "")
      : e.target.value,
    product: jsonfilter[0].Product,
    format: jsonfilter[0].Format,
    unitWeight: jsonfilter[0].UnitWeight.toLocaleString("es", {
      minimumFractionDigits: 3,
    }),
    pax: jsonfilter[0].Pax,
    mountingCleaningTime: jsonfilter[0].MountingCleaningTime,
    UPHt: typeof jsonfilter[0].UPHt == "number" ? jsonfilter[0].UPHt : 0,
    /*trolley:
        typeof jsonfilter[0].Trolley == "number" ? jsonfilter[0].Trolley : 0,*/
    shortName: jsonfilter[0].Abreviado,
    packaging: jsonfilter[0].Packaging,
  };
  return newWPItemCurrent;
};

export const insertWPItemQuantity = (
  json: RefJson[],
  e: React.KeyboardEvent<HTMLTextAreaElement>,
  newWPItem: WPItem[],
  idLine: string
) => {
  const jsonfilter = json.filter(
    (el) => el.Code == newWPItem[parseInt(idLine) - 1000].code
  );
  const newWPItemCurrent: WPItem[] = [...newWPItem];
  newWPItemCurrent[parseInt(idLine) - 1000].quantity = parseFloat(
    e.target.value
  );
  newWPItemCurrent[parseInt(idLine) - 1000].timeProcess = Math.round(
    (0.01 * (100 * parseFloat(e.target.value) * 60)) /
      ((typeof jsonfilter[0].UPHt == "number" ? jsonfilter[0].UPHt : 0) *
        jsonfilter[0].Pax)
  );

  newWPItemCurrent[parseInt(idLine) - 1000].totalTime =
    jsonfilter[0].MountingCleaningTime +
    Math.round(
      (0.01 * (100 * parseFloat(e.target.value) * 60)) /
        ((typeof jsonfilter[0].UPHt == "number" ? jsonfilter[0].UPHt : 0) *
          jsonfilter[0].Pax)
    );
  newWPItemCurrent[parseInt(idLine) - 1000].kilograms =
    e.target.value && parseFloat(e.target.value) != null
      ? parseFloat(e.target.value) * jsonfilter[0].UnitWeight
      : 0;
  newWPItemCurrent[parseInt(idLine) - 1000].trolley =
    (typeof jsonfilter[0].Trolley == "number" ? jsonfilter[0].Trolley : 0) /
    (0.01 *
      Math.round(100 * parseFloat(e.target.value) * jsonfilter[0].UnitWeight));
  return newWPItemCurrent;
};

export const clearWPItemCode = (
  //e: React.KeyboardEvent<HTMLTextAreaElement>,
  newWPItem: WPItem[],
  idLine: string,
  itemsRef: React.RefObject<HTMLDivElement[]>
) => {
  //e.target.value = "";
  const clearItem = itemsRef.current[parseInt(idLine)].firstChild
    ?.firstChild as HTMLElement;
  clearItem.nodeValue = "";
  const newWPItemCurrent: WPItem[] = [...newWPItem];
  newWPItemCurrent[parseInt(idLine)] = {
    id: "",
    code: "",
    product: "",
    format: "",
    unitWeight: "",
    pax: NaN,
    mountingCleaningTime: NaN,
    UPHt: "",
    shortName: "",
    packaging: "",
  };
  return newWPItemCurrent;
};
