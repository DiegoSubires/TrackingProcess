import React from "react";

import classes from "./backSheet.module.css";

import { RowHeader } from "./rowHeader";
import { RowBody } from "./rowBody";
import { CostSheet } from "./costSheet";

import json from "../../../productsReferenceList/ref.json";

interface WPItem {
  code: string;
  product: string;
  format: string;
  quantity: number | string | undefined;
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
const createEmptyWPItem = (): WPItem => ({
  code: "",
  product: "",
  format: "",
  quantity: 0,
  shortName: "",
  UPHt: 0,
  packaging: "",
});

export const BackSheet: React.FC = () => {
  const [newWPItem, setNewWPItem] = React.useState<WPItem>(createEmptyWPItem());

  const handleCodeChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const jsonfilter = json.filter((el) => el.Code == e.target.value);
    setNewWPItem({
      ...newWPItem,
      code: e.target.value,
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
    });
    console.log(newWPItem);
  };

  return (
    <>
      <div className={classes.backPT}>
        <div className={classes.PT_DataCollection}>
          <RowHeader score="DC" design="design1" />
          <div className={classes.DCBody}>
            <RowBody
              score="DC"
              clsRowName="DCBodyLine9"
              type="common"
              design="design1"
              onInputCode={handleCodeChange}
              newWPItem={newWPItem}
              id="009"
            />
            <RowBody
              score="DC"
              clsRowName="DCBodyLine10"
              type="common"
              design="design1"
              onInputCode={handleCodeChange}
              newWPItem={newWPItem}
              id="010"
            />
            <RowBody
              score="DC"
              clsRowName="DCBodyLine11"
              type="common"
              design="design1"
              onInputCode={handleCodeChange}
              newWPItem={newWPItem}
              id="011"
            />
            <RowBody
              score="DC"
              clsRowName="DCBodyLine12"
              type="common"
              design="design1"
              onInputCode={handleCodeChange}
              newWPItem={newWPItem}
              id="012"
            />
            <RowBody
              score="DC"
              clsRowName="DCBodyLine13"
              type="common"
              design="design1"
              onInputCode={handleCodeChange}
              newWPItem={newWPItem}
              id="013"
            />
            <RowBody
              score="DC"
              clsRowName="DCBodyLine14"
              type="common"
              design="design1"
              onInputCode={handleCodeChange}
              newWPItem={newWPItem}
              id="014"
            />
            <RowBody
              score="DC"
              clsRowName="DCBodyLine15"
              type="common"
              design="design1"
              onInputCode={handleCodeChange}
              newWPItem={newWPItem}
              id="015"
            />
            <RowBody
              score="DC"
              clsRowName="DCBodyLine16"
              type="common"
              design="design1"
              onInputCode={handleCodeChange}
              newWPItem={newWPItem}
              id="016"
            />
            <RowBody
              score="DC"
              clsRowName="DCBodyLine17"
              type="common"
              design="design1"
              id="0017"
            />
            <RowBody
              score="DC"
              clsRowName="DCBodyLine18"
              type="common"
              design="design1"
              id="018"
            />
            <RowBody
              score="DC"
              clsRowName="DCBodyLine19"
              type="common"
              design="design1"
              id="019"
            />
            <RowBody
              score="DC"
              clsRowName="DCBodyLine20"
              type="common"
              design="design1"
              id="020"
            />
            <RowBody
              score="DC"
              clsRowName="DCBodyLine21"
              type="common"
              design="design1"
              id="021"
            />
            <RowBody
              score="DC"
              clsRowName="DCBodyLine22"
              type="common"
              design="design1"
              id="022"
            />
            <RowBody
              score="DC"
              clsRowName="DCBodyLine23"
              type="common"
              design="design1"
              id="023"
            />
            <RowBody
              score="DC"
              clsRowName="DCBodyLine24"
              type="common"
              design="design1"
              id="024"
            />
          </div>
          <div className={classes.DCFooter}></div>
        </div>
        <div className={classes.PT_wasteShrinkage}>MERMAS (kg)</div>
        <div className={classes.PT_footer}>
          <CostSheet type="design1" id="001" />
          <div className={classes.PT_observations}>Observaciones</div>
        </div>
      </div>
    </>
  );
};
