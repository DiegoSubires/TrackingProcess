import React from "react";
import { CellItem } from "./cellItem";
import { CellItemEsp } from "./cellItemEsp";
import { CellItemInput } from "./cellItemInput";
import classes from "./rowBody.module.css";

interface Props {
  score: string;
  design?: string;
  clsRowName: string;
  type?: string;
  rawMaterial?: string;
  unitRawMaterial?: string;
}

export const RowBody: React.FC<Props> = (props) => {
  const { score, design, clsRowName, type, rawMaterial, unitRawMaterial } =
    props;

  /*function pulsar(e : any) {
  if (e && e!= undefined && e.which === 13 && !e.shiftKey) {
    e.preventDefault();
    console.log('prevented');
    return false;
  }
}*/

  return design == "design1" &&
    score == "WP" &&
    type == "common" /* WP: WorkPlanification */ ? (
    <div className={`${classes.WPBodyLine} ${classes[clsRowName]}`}>
      <CellItemInput clsOrder="WPItem1" clsName="WPCode" clsDesign={design} />
      <CellItem clsOrder="WPItem2" clsName="WPProduct" clsDesign={design} />
      <CellItem clsOrder="WPItem3" clsName="WPUnit" clsDesign={design} />
      <CellItemInput
        clsOrder="WPItem4"
        clsName="WPQuantity"
        clsDesign={design}
      />
      <CellItem clsOrder="WPItem5" clsName="WPUnitWeight" clsDesign={design} />
      <CellItem clsOrder="WPItem6" clsName="WPPax" clsDesign={design} />
      <CellItem clsOrder="WPItem7" clsName="WPTimeProcess" clsDesign={design} />
      <CellItem
        clsOrder="WPItem8"
        clsName="WPMountingCleaningTime"
        clsDesign={design}
      />
      <CellItemInput
        clsOrder="WPItem9"
        clsName="WPTotalTime"
        clsDesign={design}
      />
      <CellItem clsOrder="WPItem10" clsName="WPBascket" clsDesign={design} />
      <CellItem clsOrder="WPItem11" clsName="WPPalet" clsDesign={design} />
      <CellItem clsOrder="WPItem12" clsName="WPCart" clsDesign={design} />
      <CellItem clsOrder="WPItem13" clsName="WPEmpty" clsDesign={design} />
    </div>
  ) : design == "design1" &&
    score == "WP" &&
    type == "total" /* WP: WorkPlanification */ ? (
    <div className={`${classes.WPBodyLine} ${classes[clsRowName]}`}>
      <CellItem clsOrder="WPItem1" clsName="WPCode" clsDesign={design} />
      <CellItem
        clsOrder="WPItem2"
        clsName="WPProduct"
        clsDesign={design}
        content="Totales"
      />
      <CellItem clsOrder="WPItem3" clsName="WPUnit" clsDesign={design} />
      <CellItem
        clsOrder="WPItem4"
        clsName="WPQuantity"
        clsDesign={design}
        content="0"
      />
      <CellItem clsOrder="WPItem5" clsName="WPUnitWeight" clsDesign={design} />
      <CellItem clsOrder="WPItem6" clsName="WPPax" clsDesign={design} />
      <CellItem
        clsOrder="WPItem7"
        clsName="WPTimeProcess"
        clsDesign={design}
        content="0"
      />
      <CellItem
        clsOrder="WPItem8"
        clsName="WPMountingCleaningTime"
        clsDesign={design}
        content="0"
      />
      <CellItem
        clsOrder="WPItem9"
        clsName="WPTotalTime"
        clsDesign={design}
        content="0"
      />
      <CellItem
        clsOrder="WPItem10"
        clsName="WPBascket"
        clsDesign={design}
        content="0"
      />
      <CellItem
        clsOrder="WPItem11"
        clsName="WPPalet"
        clsDesign={design}
        content="0,00"
      />
      <CellItem
        clsOrder="WPItem12"
        clsName="WPCart"
        clsDesign={design}
        content="0,00"
      />
      <CellItem clsOrder="WPItem13" clsName="WPEmpty" clsDesign={design} />
    </div>
  ) : design == "design1" &&
    score == "WP" &&
    type == "time" /* WP: WorkPlanification */ ? (
    <div className={`${classes.WPBodyLine} ${classes[clsRowName]}`}>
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
        content="Hora de fin prevista:"
      />
      <CellItem
        clsOrder="WPItem17"
        clsName="WPFinishTime"
        clsDesign={design}
        content="7:30"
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
      />
    </div>
  ) : design == "design1" &&
    score == "WP" &&
    type == "author" /* WP: WorkPlanification */ ? (
    <div className={`${classes.WPBodyLine} ${classes[clsRowName]}`}>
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
    <div className={`${classes.WPBodyLine} ${classes[clsRowName]}`}>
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
    score == "DC" &&
    type == "total" /* WP: DataCollection */ ? (
    <div className={`${classes.WPBodyLine} ${classes[clsRowName]}`}>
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
