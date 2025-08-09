import React from "react";

import { CellItem } from "./cellItem";
import { CellItemEsp } from "./cellItemEsp";
import { CellItemInput } from "./cellItemInput";
import classes from "./rowBody.module.css";
import { HORA } from "../api/TimeFunctions";

interface WPItem {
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
interface Props {
  score: string;
  design?: string;
  clsRowName: string;
  type?: string;
  rawMaterial?: string;
  unitRawMaterial?: string;
  newWPItem?: WPItem;
  onInputCode?: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
  onInputQuantity?: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
  onKeyDownCode?: (e: React.KeyboardEvent<HTMLTextAreaElement>) => void;
  onKeyDownQuantity?: (e: React.KeyboardEvent<HTMLTextAreaElement>) => void;
  idInputCode?: string;
  idInputQuantity?: string;
  idRow?: string;
  onChange?: (e: React.ChangeEvent<HTMLDivElement>) => void;
  ref?: React.Ref<HTMLDivElement> | undefined;
  totalQuantity?: number;
  averagePax?: number;
  totalProcessTime?: number;
  totalMountingCleaningTime?: number;
  totalTime?: number;
  totalKilograms?: number;
  totalTrolleys?: number;
  startTime?: string;
  endTime?: string;
  hourDate?: Date;
}

export const RowBody: React.FC<Props> = (props) => {
  const {
    score,
    design,
    clsRowName,
    type,
    rawMaterial,
    unitRawMaterial,
    newWPItem,
    onInputCode,
    onInputQuantity,
    onKeyDownCode,
    onKeyDownQuantity,
    idInputCode,
    idInputQuantity,
    idRow,
    onChange,
    ref,
    totalQuantity,
    averagePax,
    totalProcessTime,
    totalMountingCleaningTime,
    totalTime,
    totalKilograms,
    totalTrolleys,
    startTime,
    endTime,
    hourDate,
  } = props;

  return design == "design1" &&
    score == "WP" &&
    type == "common" /* WP: WorkPlanification */ ? (
    <div
      className={`${classes.WPBodyLine} ${classes[clsRowName]}`}
      id={idRow}
      onChange={onChange}
      ref={ref}
    >
      <CellItemInput
        clsOrder="WPItem1"
        clsName="WPCode"
        clsDesign={design}
        content={newWPItem ? newWPItem.code : undefined}
        onInput={onInputCode}
        onKeyDown={onKeyDownCode}
        idInput={idInputCode}
      />
      <CellItem
        clsOrder="WPItem2"
        clsName="WPProduct"
        clsDesign={design}
        content={newWPItem ? newWPItem.product : undefined}
      />
      <CellItem
        clsOrder="WPItem3"
        clsName="WPUnit"
        clsDesign={design}
        content={newWPItem ? newWPItem.format : undefined}
      />
      <CellItemInput
        clsOrder="WPItem4"
        clsName="WPQuantity"
        clsDesign={design}
        onInput={onInputQuantity}
        onKeyDown={onKeyDownQuantity}
        idInput={idInputQuantity}
      />
      <CellItem
        clsOrder="WPItem5"
        clsName="WPUnitWeight"
        clsDesign={design}
        content={
          newWPItem
            ? newWPItem.unitWeight
              ? newWPItem.unitWeight.toLocaleString("es", {
                  maximumSignificantDigits: 3,
                  minimumSignificantDigits: 3,
                })
              : ""
            : undefined
        }
      />
      <CellItem
        clsOrder="WPItem6"
        clsName="WPPax"
        clsDesign={design}
        content={
          newWPItem
            ? newWPItem.pax
              ? newWPItem.pax.toString()
              : ""
            : undefined
        }
      />
      <CellItem
        clsOrder="WPItem7"
        clsName="WPTimeProcess"
        clsDesign={design}
        content={
          newWPItem
            ? newWPItem.timeProcess
              ? newWPItem.timeProcess.toLocaleString("es", {
                  maximumFractionDigits: 0,
                })
              : ""
            : undefined
        }
      />
      <CellItem
        clsOrder="WPItem8"
        clsName="WPMountingCleaningTime"
        clsDesign={design}
        content={
          newWPItem
            ? newWPItem.mountingCleaningTime
              ? newWPItem.mountingCleaningTime.toString()
              : ""
            : undefined
        }
      />
      <CellItem
        clsOrder="WPItem9"
        clsName="WPTotalTime"
        clsDesign={design}
        content={
          newWPItem
            ? newWPItem.totalTime
              ? newWPItem.totalTime.toLocaleString("es", {
                  maximumFractionDigits: 0,
                })
              : ""
            : undefined
        }
      />
      <CellItem
        clsOrder="WPItem10"
        clsName="WPKilogram"
        clsDesign={design}
        content={
          newWPItem
            ? newWPItem.kilograms
              ? newWPItem.kilograms.toLocaleString("es", {
                  maximumFractionDigits: 1,
                })
              : ""
            : undefined
        }
      />
      <CellItem
        clsOrder="WPItem11"
        clsName="WPTrolley"
        clsDesign={design}
        content={
          newWPItem
            ? newWPItem.trolley
              ? newWPItem.trolley.toLocaleString("es", {
                  maximumFractionDigits: 2,
                })
              : ""
            : undefined
        }
      />

      <CellItem
        clsOrder="WPItem12"
        clsName="WPAuxiliaryRawMaterials"
        clsDesign={design}
        content={newWPItem ? newWPItem.packaging : undefined}
      />
    </div>
  ) : design == "design1" &&
    score == "WP" &&
    type == "total" /* WP: WorkPlanification */ ? (
    <div
      className={`${classes.WPBodyLine} ${classes[clsRowName]}`}
      id={idRow}
      onChange={onChange}
      ref={ref}
    >
      <CellItem clsOrder="WPItem1" clsName="WPCode" clsDesign={design} />
      <CellItem
        clsOrder="WPItem2"
        clsName="WPProduct"
        clsDesign={design}
        content="Total"
      />
      <CellItem clsOrder="WPItem3" clsName="WPUnit" clsDesign={design} />
      <CellItem
        clsOrder="WPItem4"
        clsName="WPQuantity"
        clsDesign={design}
        content={totalQuantity?.toString()}
      />
      <CellItem clsOrder="WPItem5" clsName="WPUnitWeight" clsDesign={design} />
      <CellItem
        clsOrder="WPItem6"
        clsName="WPPax"
        clsDesign={design}
        content={averagePax?.toString()}
      />
      <CellItem
        clsOrder="WPItem7"
        clsName="WPTimeProcess"
        clsDesign={design}
        content={totalProcessTime?.toString()}
      />
      <CellItem
        clsOrder="WPItem8"
        clsName="WPMountingCleaningTime"
        clsDesign={design}
        content={totalMountingCleaningTime?.toString()}
      />
      <CellItem
        clsOrder="WPItem9"
        clsName="WPTotalTime"
        clsDesign={design}
        content={totalTime?.toString()}
      />
      <CellItem
        clsOrder="WPItem10"
        clsName="WPKilogram"
        clsDesign={design}
        content={totalKilograms?.toLocaleString("es", {
          maximumFractionDigits: 1,
        })}
      />
      <CellItem
        clsOrder="WPItem11"
        clsName="WPTrolley"
        clsDesign={design}
        content={totalTrolleys?.toLocaleString("es", {
          maximumFractionDigits: 2,
        })}
      />
      <CellItem
        clsOrder="WPItem12a"
        clsName="WPAuxiliaryRawMaterials"
        clsDesign={design}
      />
      <CellItem
        clsOrder="WPItem12b"
        clsName="WPAuxiliaryRawMaterials"
        clsDesign={design}
      />
    </div>
  ) : design == "design1" &&
    score == "WP" &&
    type == "time" /* WP: WorkPlanification */ ? (
    <div className={`${classes.WPBodyLine} ${classes[clsRowName]}`} id={idRow}>
      <CellItem
        clsOrder="WPItem14"
        clsName="WPStartText"
        clsDesign={design}
        content="Hora comienzo prevista:"
      />
      <CellItem
        clsOrder="WPItem15"
        clsName="WPStartTime"
        clsDesign={design}
        content="7:00"
      />
      <CellItem
        clsOrder="WPItem16"
        clsName="WPFinishText"
        clsDesign={design}
        content={startTime}
      />
      <CellItem
        clsOrder="WPItem17"
        clsName="WPFinishTime"
        clsDesign={design}
        content={endTime}
      />
      <CellItem
        clsOrder="WPItem18"
        clsName="WPDiferenceText"
        clsDesign={design}
        content="Diferencia:"
      />
      <CellItem
        clsOrder="WPItem19"
        clsName="WPDiferenceTime"
        clsDesign={design}
        content={hourDate ? HORA(hourDate) : ""}
      />
    </div>
  ) : design == "design1" &&
    score == "WP" &&
    type == "author" /* WP: WorkPlanification */ ? (
    <div className={`${classes.WPBodyLine} ${classes[clsRowName]}`} id={idRow}>
      <CellItemEsp
        clsOrder="WPItem20"
        clsName="WPAuthorityPerson"
        content1="Realizado por:"
        content2="DIEGO SUBIRES"
      />
      <CellItemEsp
        clsOrder="WPItem21"
        clsName="WPDate"
        content1="Fecha:"
        content2="28-06-2025"
      />
      <CellItemEsp
        clsOrder="WPItem22"
        clsName="WPTime"
        content1="Hora:"
        content2="00:00"
      />
    </div>
  ) : design == "design1" &&
    score == "DC" &&
    type == "common" /* WP: DataCollection */ ? (
    <div
      className={`${classes.WPBodyLine} ${classes[clsRowName]}`}
      id={idRow}
      ref={ref}
    >
      <CellItem clsOrder="DCItem1" clsName="DCStartTime" clsDesign={design} />
      <CellItem clsOrder="DCItem2" clsName="DCFinishTime" clsDesign={design} />
      <CellItem
        clsOrder="DCItem3"
        clsName="DCProduct"
        clsDesign={design}
        content={newWPItem ? newWPItem.shortName : undefined}
      />
      <CellItem clsOrder="DCItem4" clsName="DCBatch" clsDesign={design} />
      <CellItem clsOrder="DCItem5" clsName="DCQuantity" clsDesign={design} />

      <CellItem clsOrder="DCItem7" clsName="DCPax" clsDesign={design} />

      <CellItem clsOrder="DCItem11" clsName="DCPeople" clsDesign={design} />
    </div>
  ) : design == "design1" &&
    score == "DC" &&
    type == "total" /* WP: DataCollection */ ? (
    <div className={`${classes.WPBodyLine} ${classes[clsRowName]}`} id={idRow}>
      <CellItem clsOrder="DCItem1" clsName="DCStartTime" clsDesign={design} />
      <CellItem clsOrder="DCItem2" clsName="DCFinishTime" clsDesign={design} />
      <CellItem clsOrder="DCItem3" clsName="DCProduct" clsDesign={design} />
      <CellItem clsOrder="DCItem4" clsName="DCBatch" clsDesign={design} />
      <CellItem clsOrder="DCItem5" clsName="DCQuantity" clsDesign={design} />
      <CellItem clsOrder="DCItem6" clsName="DCEmpty" clsDesign={design} />
      <CellItem clsOrder="DCItem7" clsName="DCPax" clsDesign={design} />
      <CellItem clsOrder="DCItem8" clsName="DCMachine" clsDesign={design} />
      <CellItem
        clsOrder="DCItem9"
        clsName="DCTraceabilityCheck"
        clsDesign={design}
      />
      <CellItem
        clsOrder="DCItem10a"
        clsName="DCMountingCleaningTime"
        clsDesign={design}
      />
      <CellItem
        clsOrder="DCItem10b"
        clsName="DCMountingCleaningTime"
        clsDesign={design}
      />
      <CellItem clsOrder="DCItem11" clsName="DCPeople" clsDesign={design} />
    </div>
  ) : design == "design1" &&
    score == "CS" &&
    type == "common" /* CS: Costsheet */ ? (
    <div className={`${classes.CSBodyLine} ${classes[clsRowName]}`}>
      <CellItem
        clsOrder="CSItem1"
        clsName="CSRawMaterial"
        clsDesign={design}
        content={rawMaterial}
      />
      <CellItem
        clsOrder="CSItem2"
        clsName="CSRawMaterialUnit"
        clsDesign={design}
        content={unitRawMaterial}
      />
      <CellItem clsOrder="CSItem3" clsName="CSTheoretical" clsDesign={design} />
      <CellItem clsOrder="CSItem4" clsName="CSReal" clsDesign={design} />
      <CellItem clsOrder="CSItem4" clsName="CSDesviation" clsDesign={design} />
    </div>
  ) : null;
};

/*
<CellItem
        clsOrder="WPItem12"
        clsName="WPAuxiliaryRawMaterials"
        clsDesign={design}
        content={
          newWPItem.quantity && typeof newWPItem.quantity == "string"
            ? Math.round(parseFloat(newWPItem.quantity)).toLocaleString("es", {
                maximumFractionDigits: 0,
              })
            : ""
        }
      />*/
