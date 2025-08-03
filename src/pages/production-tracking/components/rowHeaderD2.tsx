import React from "react";
import { CellItem } from "./cellItem";

import classes from "./rowHeader.module.css";

interface Props {
  score: string;
  design?: string;
}

export const RowHeader: React.FC<Props> = (props) => {
  const { design, score } = props;

  return design == "design2" && score == "WP" /* WP: WorkPlanification */ ? (
    <div className={classes.WPHeader}>
      <CellItem
        clsOrder="WPItem1"
        clsName="WPHCode"
        clsDesign={design}
        content="Código"
      />
      <CellItem
        clsOrder="WPItem2"
        clsName="WPHProduct"
        clsDesign={design}
        content="PRODUCTO / TAREA"
      />
      <CellItem
        clsOrder="WPItem3"
        clsName="WPHUnit"
        clsDesign={design}
        content="FORMATO"
      />
      <CellItem
        clsOrder="WPItem4"
        clsName="WPHQuantity"
        clsDesign={design}
        content="Cantidad"
      />
      <CellItem
        clsOrder="WPItem5"
        clsName="WPHUnitWeight"
        clsDesign={design}
        content="PESO UNIDAD"
      />
      <CellItem
        clsOrder="WPItem6"
        clsName="WPHPax"
        clsDesign={design}
        content="PAX"
      />
      <CellItem
        clsOrder="WPItem7"
        clsName="WPHTimeProcess"
        clsDesign={design}
        content="Minutos de Fabricación"
      />
      <CellItem
        clsOrder="WPItem8"
        clsName="WPHMountingCleaningTime"
        clsDesign={design}
        content="Montaje y Limpieza"
      />
      <CellItem
        clsOrder="WPItem9"
        clsName="WPHTotalTime"
        clsDesign={design}
        content="Total Minutos"
      />
      <CellItem
        clsOrder="WPItem10"
        clsName="WPHBascket"
        clsDesign={design}
        content="Cajas"
      />
      <CellItem
        clsOrder="WPItem11"
        clsName="WPHPalet"
        clsDesign={design}
        content="Palet"
      />
      <CellItem
        clsOrder="WPItem12"
        clsName="WPHCart"
        clsDesign={design}
        content="Carros / Bocoy"
      />
      <CellItem clsOrder="WPItem13" clsName="WPHEmpty" clsDesign={design} />
    </div>
  ) : design == "design2" && score == "DC" /* DC: DataCollection */ ? (
    <div className={classes.DCHeader}>
      <CellItem
        clsOrder="DCItem1"
        clsName="DCHStartTime"
        clsDesign={design}
        content="Hora Inicio"
      />
      <CellItem
        clsOrder="DCItem2"
        clsName="DCHFinishTime"
        clsDesign={design}
        content="Hora Fin"
      />
      <CellItem
        clsOrder="DCItem3"
        clsName="DCHProduct"
        clsDesign={design}
        content="Producto / Tarea"
      />
      <CellItem
        clsOrder="DCItem4"
        clsName="DCHBatch"
        clsDesign={design}
        content="Lote"
      />
      <CellItem
        clsOrder="DCItem5"
        clsName="DCHQuantity"
        clsDesign={design}
        content="Unidades / Cajas"
      />
      <CellItem clsOrder="DCItem6" clsName="DCHEmpty" clsDesign={design} />
      <CellItem
        clsOrder="DCItem7"
        clsName="DCHPax"
        clsDesign={design}
        content="Nº Personas"
      />
      <CellItem
        clsOrder="DCItem8"
        clsName="DCHMachine"
        clsDesign={design}
        content="Máquina"
      />
      <CellItem
        clsOrder="DCItem9"
        clsName="DCHTraceabilityCheck"
        clsDesign={design}
        content="Matrícula OK / KO"
      />
      <CellItem
        clsOrder="DCItem10"
        clsName="DCHMountingCleaningTime"
        clsDesign={design}
        content="PREPARACIÓN INICIO FIN"
      />
      <CellItem
        clsOrder="DCItem11"
        clsName="DCHPeople"
        clsDesign={design}
        content="Personas"
      />
    </div>
  ) : design == "design2" && score == "CS" /* CS: Costsheet */ ? (
    <div className={classes.CSHeader}>
      <CellItem
        clsOrder="CSItem1"
        clsName="CSHType"
        clsDesign={design}
        content="Mat. Prima"
      />
      <CellItem
        clsOrder="CSItem2"
        clsName="CSHUnit"
        clsDesign={design}
        content="Unidad"
      />
      <CellItem
        clsOrder="CSItem3"
        clsName="CSHTheoretical"
        clsDesign={design}
        content="Teóricos"
      />
      <CellItem
        clsOrder="CSItem4"
        clsName="CSHReal"
        clsDesign={design}
        content="Real"
      />
      <CellItem
        clsOrder="CSItem5"
        clsName="CSHDesviation"
        clsDesign={design}
        content="Desviación"
      />
    </div>
  ) : null;
};
