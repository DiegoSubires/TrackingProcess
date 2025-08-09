import React from "react";

import { useRef } from "react";

import classes from "./frontSheet.module.css";

import { RowHeader } from "./rowHeader";
import { RowBody } from "./rowBody";
import { PTHeader } from "./header";

import {
  WPItem,
  createEmptyWPItem,
} from "../api/production-tracking.api-model";

import {
  insertWPItemCode,
  insertWPItemQuantity,
  clearWPItemCode,
} from "../api/PTfunctions";

import json from "../../../productsReferenceList/ref.json";

export const FrontSheet: React.FC = () => {
  const [newWPItem, setNewWPItem] = React.useState<WPItem[]>([
    createEmptyWPItem(),
  ]);
  const [itemQuantity, setItemQuantity] = React.useState<
    (number | string | undefined)[]
  >([]);

  const [idLine, setIdLine] = React.useState<string>("");

  const itemsRef = useRef<HTMLDivElement[]>([]);

  const pushRef = (el: HTMLDivElement) => {
    itemsRef.current.push(el!);
  };

  const handleCodeChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    e.preventDefault();
    // Evitar el retorno de carro
    //e.target.value.includes("/n") ? e.target.value.replace("/n","") :  null
    //e.target.value.replace("/n", "");

    const jsonfilter = json.filter((el) => el.Code == e.target.value);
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

    setNewWPItem(newWPItemCurrent);

    console.log(newWPItem);
  };

  const handleQuantityChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    e.preventDefault();
    const jsonfilter = json.filter(
      (el) => el.Code == newWPItem[parseInt(idLine) - 1000].code
    );
    const newWPItemCurrent: WPItem[] = [...newWPItem];
    /*newWPItemCurrent[parseInt(idLine) - 1000] =
      newWPItem[parseInt(idLine) - 1000];*/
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
    console.log(newWPItem, e.target.value);

    /*const itemQuantityCurrent: (number | string | undefined)[] = [
      ...itemQuantity,
    ];
    itemQuantityCurrent[parseInt(idLine) - 1000] =
      newWPItemCurrent[parseInt(idLine) - 1000].quantity;

    setItemQuantity(
      itemQuantityCurrent
      /*.map((el) => (el == undefined ? 0 : el))**
    );

    console.log(
      newWPItem,
      itemQuantity,

      e.target.value
    );*/
  };

  const handleRowBodyChange = (e: React.ChangeEvent<HTMLDivElement>) => {
    setIdLine(e.target.id);
    //console.log(e.target, idLine);
    //console.log(itemsRef.current[parseInt(idLine)]);
    //console.log(itemsRef.current[parseInt(idLine)].firstChild?.firstChild);
  };
  const handleKeyDownCode = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" || e.key === "ArrowRight") {
      e.preventDefault();
      setNewWPItem(insertWPItemCode(json, e, newWPItem, idLine, itemsRef));
      document.getElementById((parseInt(idLine) + 1000).toString())?.focus();
    } else if (e.key === "ArrowDown") {
      console.log(idLine);
      setNewWPItem(clearWPItemCode(newWPItem, idLine, itemsRef));
      const nextItem = itemsRef.current[parseInt(idLine) + 1].firstChild
        ?.firstChild as HTMLElement;
      nextItem.focus();
    }
    console.log(e, e.key);
  };
  const handleKeyDownQuantity = (
    e: React.KeyboardEvent<HTMLTextAreaElement>
  ) => {
    if (e.key === "Enter" || e.key === "ArrowRight") {
      e.preventDefault();

      setNewWPItem(insertWPItemQuantity(json, e, newWPItem, idLine));
      const nextItem = itemsRef.current[parseInt(idLine) - 999].firstChild
        ?.firstChild as HTMLElement;
      nextItem.focus();

      console.log(newWPItem);
    }
  };

  const totalsQuantityNewWPItem = (arr: WPItem[]) =>
    arr
      .map((el) => (el && el != null && el != undefined ? el.quantity : 0))
      .filter((el) => typeof el == "number")
      .reduce((acc, curr) => acc + curr, 0);

  const averagePersonNewWPItem = (arr: WPItem[]) =>
    arr
      .map((el) => (el && el != null && el != undefined ? el.pax : 0))
      .filter((el) => typeof el == "number")
      .reduce((acc, curr) => acc + curr, 0);
  const totalsProcessTimeNewWPItem = (arr: WPItem[]) =>
    arr
      .map((el) => (el && el != null && el != undefined ? el.timeProcess : 0))
      .filter((el) => typeof el == "number")
      .reduce((acc, curr) => acc + curr, 0);

  const totalsMountingCleaningTimeNewWPItem = (arr: WPItem[]) =>
    arr
      .map((el) =>
        el && el != null && el != undefined ? el.mountingCleaningTime : 0
      )
      .filter((el) => typeof el == "number")
      .reduce((acc, curr) => acc + curr, 0);

  const totalsTimeNewWPItem = (arr: WPItem[]) =>
    arr
      .map((el) => (el && el != null && el != undefined ? el.totalTime : 0))
      .filter((el) => typeof el == "number")
      .reduce((acc, curr) => acc + curr, 0);

  const totalsKilogramsNewWPItem = (arr: WPItem[]) =>
    arr
      .map((el) => (el && el != null && el != undefined ? el.kilograms : 0))
      .filter((el) => typeof el == "number")
      .reduce((acc, curr) => acc + curr, 0);

  const totalsTrolleysNewWPItem = (arr: WPItem[]) =>
    arr
      .map((el) => (el && el != null && el != undefined ? el.trolley : 0))
      .filter((el) => typeof el == "number")
      .reduce((acc, curr) => acc + curr, 0);

  const handleClick = () => {
    console.log(newWPItem);
    //navigator.clipboard.writeText(JSON.stringify(newWPItem, undefined, 2))}
  };

  return (
    <>
      <div className={classes.frontPT}>
        <PTHeader
          type="design1"
          PTName="OBRADOR DE EMPANADO"
          shift="MAÑANA"
          Date={new Date()}
          WeekDay={new Date()}
          onClick={handleClick}
        />

        <div className={classes.PT_WorkPlanification}>
          <RowHeader score="WP" design="design1" />
          <div className={classes.WPBody}>
            <RowBody
              score="WP"
              clsRowName="WPBodyLine1"
              type="common"
              design="design1"
              //onInputCode={handleCodeChange}
              //onInputQuantity={handleQuantityChange}
              newWPItem={newWPItem[0]}
              idInputCode="000"
              idInputQuantity="1000"
              onKeyDownCode={handleKeyDownCode}
              onKeyDownQuantity={handleKeyDownQuantity}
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
              //onInputCode={handleCodeChange}
              //onInputQuantity={handleQuantityChange}
              newWPItem={newWPItem[1]}
              idInputCode="001"
              idInputQuantity="1001"
              onKeyDownCode={handleKeyDownCode}
              onKeyDownQuantity={handleKeyDownQuantity}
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
              //onInputCode={handleCodeChange}
              //onInputQuantity={handleQuantityChange}
              newWPItem={newWPItem[2]}
              idInputCode="002"
              idInputQuantity="1002"
              onKeyDownCode={handleKeyDownCode}
              onKeyDownQuantity={handleKeyDownQuantity}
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
              //onInputCode={handleCodeChange}
              //onInputQuantity={handleQuantityChange}
              newWPItem={newWPItem[3]}
              idInputCode="003"
              idInputQuantity="1003"
              onKeyDownCode={handleKeyDownCode}
              onKeyDownQuantity={handleKeyDownQuantity}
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
              //onInputCode={handleCodeChange}
              //onInputQuantity={handleQuantityChange}
              newWPItem={newWPItem[4]}
              idInputCode="004"
              idInputQuantity="1004"
              onKeyDownCode={handleKeyDownCode}
              onKeyDownQuantity={handleKeyDownQuantity}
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
              //onInputCode={handleCodeChange}
              //onInputQuantity={handleQuantityChange}
              newWPItem={newWPItem[5]}
              idInputCode="005"
              idInputQuantity="1005"
              onKeyDownCode={handleKeyDownCode}
              onKeyDownQuantity={handleKeyDownQuantity}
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
              //onInputCode={handleCodeChange}
              //onInputQuantity={handleQuantityChange}
              newWPItem={newWPItem[6]}
              idInputCode="006"
              idInputQuantity="1006"
              onKeyDownCode={handleKeyDownCode}
              onKeyDownQuantity={handleKeyDownQuantity}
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
              //onInputCode={handleCodeChange}
              //onInputQuantity={handleQuantityChange}
              newWPItem={newWPItem[7]}
              idInputCode="007"
              idInputQuantity="1007"
              onKeyDownCode={handleKeyDownCode}
              onKeyDownQuantity={handleKeyDownQuantity}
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
              //onInputCode={handleCodeChange}
              //onInputQuantity={handleQuantityChange}
              newWPItem={newWPItem[8]}
              idInputCode="008"
              idInputQuantity="1008"
              onKeyDownCode={handleKeyDownCode}
              onKeyDownQuantity={handleKeyDownQuantity}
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
              //onInputCode={handleCodeChange}
              //onInputQuantity={handleQuantityChange}
              newWPItem={newWPItem[9]}
              idInputCode="009"
              idInputQuantity="1009"
              onKeyDownCode={handleKeyDownCode}
              onKeyDownQuantity={handleKeyDownQuantity}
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
              //onInputCode={handleCodeChange}
              //onInputQuantity={handleQuantityChange}
              newWPItem={newWPItem[10]}
              idInputCode="010"
              idInputQuantity="1010"
              onKeyDownCode={handleKeyDownCode}
              onKeyDownQuantity={handleKeyDownQuantity}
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
              //onInputCode={handleCodeChange}
              //onInputQuantity={handleQuantityChange}
              newWPItem={newWPItem[11]}
              idInputCode="011"
              idInputQuantity="1011"
              onKeyDownCode={handleKeyDownCode}
              onKeyDownQuantity={handleKeyDownQuantity}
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
              totalQuantity={totalsQuantityNewWPItem(newWPItem)}
              averagePax={averagePersonNewWPItem(newWPItem)}
              totalProcessTime={totalsProcessTimeNewWPItem(newWPItem)}
              totalMountingCleaningTime={totalsMountingCleaningTimeNewWPItem(
                newWPItem
              )}
              totalTime={totalsTimeNewWPItem(newWPItem)}
              totalKilograms={totalsKilogramsNewWPItem(newWPItem)}
              totalTrolleys={totalsTrolleysNewWPItem(newWPItem)}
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
              startTime="8:00"
              hourDate={new Date(new Date().setHours(7, 0))}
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
