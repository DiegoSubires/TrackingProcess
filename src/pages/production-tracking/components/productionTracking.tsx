import React from "react";

import { useRef } from "react";

import classes from "./frontSheet.module.css";

import { RowHeader } from "./rowHeader";
import { RowBody } from "./rowBody";
import { PTHeader } from "./header";

import json from "../productsReferenceList/ref.json";

interface WPItem {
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
const createEmptyWPItem = (): WPItem => ({
  id: "000",
  code: "",
  product: "",
  format: "",
  quantity: 0,
  shortName: "",
  UPHt: 0,
  packaging: "",
});

export const FrontSheet: React.FC = () => {
  const [newWPItem, setNewWPItem] = React.useState<WPItem[]>([
    createEmptyWPItem(),
  ]);
  //const [rowbodyRef, setRowBodyRef] = React.useState<string>("");
  const [idLine, setIdLine] = React.useState<string>("");

  const itemsRef = useRef<HTMLDivElement[]>([]);

  const pushRef = (el: HTMLDivElement) => {
    itemsRef.current.push(el!);
  };

  const handleCodeChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const jsonfilter = json.filter((el) => el.Code == e.target.value);
    const newWPItemCurrent: WPItem[] = [...newWPItem];
    newWPItemCurrent[parseInt(idLine)] = {
      id: itemsRef.current[parseInt(idLine)].id,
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
    };

    setNewWPItem(newWPItemCurrent);

    console.log(newWPItem);
  };

  const handleQuantityChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const jsonfilter = json.filter(
      (el) => el.Code == newWPItem[parseInt(idLine) - 1000].code
    );
    const newWPItemCurrent: WPItem[] = [...newWPItem];
    newWPItemCurrent[parseInt(idLine) - 1000] =
      newWPItem[parseInt(idLine) - 1000];
    newWPItemCurrent[parseInt(idLine) - 1000].quantity = parseInt(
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
        Math.round(
          100 * parseFloat(e.target.value) * jsonfilter[0].UnitWeight
        ));

    setNewWPItem(newWPItemCurrent);
    console.log(newWPItem);
  };

  const handleRowBodyChange = (e: React.ChangeEvent<HTMLDivElement>) => {
    setIdLine(e.target.id);
    console.log(idLine);
  };

  return (
    <>
      <div className={classes.frontPT}>
        <PTHeader
          type="design1"
          PTName="OBRADOR DE EMPANADO"
          shift="MAÑANA"
          Date="28/06/2025"
        />

        <div className={classes.PT_WorkPlanification}>
          <RowHeader score="WP" design="design1" />
          <div className={classes.WPBody}>
            <RowBody
              score="WP"
              clsRowName="WPBodyLine1"
              type="common"
              design="design1"
              onInputCode={handleCodeChange}
              onInputQuantity={handleQuantityChange}
              newWPItem={newWPItem[0]}
              idInputCode="000"
              idInputQuantity="1000"
              idRow="000"
              key={0}
              onChange={handleRowBodyChange}
              ref={pushRef}
            />
            <RowBody
              score="WP"
              clsRowName="WPBodyLine2"
              type="common"
              design="design1"
              onInputCode={handleCodeChange}
              onInputQuantity={handleQuantityChange}
              newWPItem={newWPItem[1]}
              idInputCode="001"
              idInputQuantity="1001"
              idRow="001"
              key={1}
              onChange={handleRowBodyChange}
              ref={pushRef}
            />
            <RowBody
              score="WP"
              clsRowName="WPBodyLine3"
              type="common"
              design="design1"
              onInputCode={handleCodeChange}
              onInputQuantity={handleQuantityChange}
              newWPItem={newWPItem[2]}
              idInputCode="002"
              idInputQuantity="1002"
              idRow="002"
              key={2}
              onChange={handleRowBodyChange}
              ref={pushRef}
            />
            <RowBody
              score="WP"
              clsRowName="WPBodyLine4"
              type="common"
              design="design1"
              onInputCode={handleCodeChange}
              onInputQuantity={handleQuantityChange}
              newWPItem={newWPItem[3]}
              idInputCode="003"
              idInputQuantity="1003"
              idRow="003"
              key={3}
              onChange={handleRowBodyChange}
              ref={pushRef}
            />
            <RowBody
              score="WP"
              clsRowName="WPBodyLine5"
              type="common"
              design="design1"
              onInputCode={handleCodeChange}
              onInputQuantity={handleQuantityChange}
              newWPItem={newWPItem[4]}
              idInputCode="004"
              idInputQuantity="1004"
              idRow="004"
              key={4}
              onChange={handleRowBodyChange}
              ref={pushRef}
            />
            <RowBody
              score="WP"
              clsRowName="WPBodyLine6"
              type="common"
              design="design1"
              onInputCode={handleCodeChange}
              onInputQuantity={handleQuantityChange}
              newWPItem={newWPItem[5]}
              idInputCode="005"
              idInputQuantity="1005"
              idRow="005"
              key={5}
              onChange={handleRowBodyChange}
              ref={pushRef}
            />
            <RowBody
              score="WP"
              clsRowName="WPBodyLine7"
              type="common"
              design="design1"
              onInputCode={handleCodeChange}
              onInputQuantity={handleQuantityChange}
              newWPItem={newWPItem[6]}
              idInputCode="006"
              idInputQuantity="1006"
              idRow="006"
              key={6}
              onChange={handleRowBodyChange}
              ref={pushRef}
            />
            <RowBody
              score="WP"
              clsRowName="WPBodyLine8"
              type="common"
              design="design1"
              onInputCode={handleCodeChange}
              onInputQuantity={handleQuantityChange}
              newWPItem={newWPItem[7]}
              idInputCode="007"
              idInputQuantity="1007"
              idRow="007"
              key={7}
              onChange={handleRowBodyChange}
              ref={pushRef}
            />
            <RowBody
              score="WP"
              clsRowName="WPBodyLine9"
              type="common"
              design="design1"
              onInputCode={handleCodeChange}
              onInputQuantity={handleQuantityChange}
              newWPItem={newWPItem[8]}
              idInputCode="008"
              idInputQuantity="1008"
              idRow="008"
              key={8}
              onChange={handleRowBodyChange}
              ref={pushRef}
            />
            <RowBody
              score="WP"
              clsRowName="WPBodyLine10"
              type="common"
              design="design1"
              onInputCode={handleCodeChange}
              onInputQuantity={handleQuantityChange}
              newWPItem={newWPItem[9]}
              idInputCode="009"
              idInputQuantity="1009"
              idRow="009"
              key={9}
              onChange={handleRowBodyChange}
              ref={pushRef}
            />
            <RowBody
              score="WP"
              clsRowName="WPBodyLine11"
              type="common"
              design="design1"
              onInputCode={handleCodeChange}
              onInputQuantity={handleQuantityChange}
              newWPItem={newWPItem[10]}
              idInputCode="010"
              idInputQuantity="1010"
              idRow="010"
              key={10}
              onChange={handleRowBodyChange}
              ref={pushRef}
            />
            <RowBody
              score="WP"
              clsRowName="WPBodyLine12"
              type="common"
              design="design1"
              onInputCode={handleCodeChange}
              onInputQuantity={handleQuantityChange}
              newWPItem={newWPItem[11]}
              idInputCode="011"
              idInputQuantity="1011"
              idRow="011"
              key={11}
              onChange={handleRowBodyChange}
              ref={pushRef}
            />
            <RowBody
              score="WP"
              clsRowName="WPBodyLineTotal"
              type="total"
              design="design1"
              onInputCode={handleCodeChange}
              onInputQuantity={handleQuantityChange}
              newWPItem={newWPItem[12]}
              idInputCode="012"
              idInputQuantity="1012"
              idRow="012"
              key={12}
              onChange={handleRowBodyChange}
              ref={pushRef}
            />
            <RowBody
              score="WP"
              clsRowName="WPBodyLineTime"
              type="time"
              design="design1"
              onInputCode={handleCodeChange}
              onInputQuantity={handleQuantityChange}
              newWPItem={newWPItem[13]}
              idInputCode="013"
              idInputQuantity="1013"
              idRow="013"
              key={13}
              onChange={handleRowBodyChange}
              ref={pushRef}
            />
            <RowBody
              score="WP"
              clsRowName="WPBodyLineAuthority"
              type="author"
              design="design1"
              onInputCode={handleCodeChange}
              onInputQuantity={handleQuantityChange}
              newWPItem={newWPItem[14]}
              idInputCode="014"
              idInputQuantity="1014"
              idRow="014"
              key={14}
              onChange={handleRowBodyChange}
              ref={pushRef}
            />
          </div>
          <div className={classes.WPFooter}></div>
        </div>
        <div className={classes.PT_DataCollection}>
          <RowHeader score="DC" design="design1" />
          <div className={classes.DCBody}>
            <RowBody
              score="DC"
              clsRowName="DCBodyLine1"
              type="common"
              design="design1"
              newWPItem={newWPItem[0]}
              idRow="000"
            />
            <RowBody
              score="DC"
              clsRowName="DCBodyLine2"
              type="common"
              design="design1"
              newWPItem={newWPItem[1]}
              idRow="001"
            />
            <RowBody
              score="DC"
              clsRowName="DCBodyLine3"
              type="common"
              design="design1"
              newWPItem={newWPItem[2]}
              idRow="002"
            />
            <RowBody
              score="DC"
              clsRowName="DCBodyLine4"
              type="common"
              design="design1"
              newWPItem={newWPItem[3]}
              idRow="003"
            />
            <RowBody
              score="DC"
              clsRowName="DCBodyLine5"
              type="common"
              design="design1"
              newWPItem={newWPItem[4]}
              idRow="004"
            />
            <RowBody
              score="DC"
              clsRowName="DCBodyLine6"
              type="common"
              design="design1"
              newWPItem={newWPItem[5]}
              idRow="005"
            />
            <RowBody
              score="DC"
              clsRowName="DCBodyLine7"
              type="common"
              design="design1"
              newWPItem={newWPItem[6]}
              idRow="006"
            />
            <RowBody
              score="DC"
              clsRowName="DCBodyLine8"
              type="common"
              design="design1"
              newWPItem={newWPItem[7]}
              idRow="007"
            />
          </div>
          <div className={classes.DCFooter}></div>
        </div>
      </div>
    </>
  );
};
