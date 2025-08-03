import React from "react";
import classes from "./costSheet.module.css";

import { RowHeader } from "./rowHeader";
import { RowBody } from "./rowBody";

interface Props {
  type: string;
  id?: string;
}

export const CostSheet: React.FC<Props> = (props) => {
  const { type, id } = props;

  return type == "design1" ? (
    <div className={classes.PT_costSheet}>
      <div className={classes.CSTitle}>ESCANDALLO Nº{id}</div>
      <RowHeader score="CS" design="design1" />
      <div className={classes.CSBody}>
        <RowBody
          score="CS"
          clsRowName="CSBodyLine1"
          type="common"
          rawMaterial="Film sup. TFS200"
          unitRawMaterial="Bobinas"
          design="design1"
        />
        <RowBody
          score="CS"
          clsRowName="CSBodyLine1"
          type="common"
          rawMaterial="Film inf. TFS200"
          unitRawMaterial="Bobinas"
          design="design1"
        />
        <RowBody
          score="CS"
          clsRowName="CSBodyLine1"
          type="common"
          rawMaterial="Film sup. TFS500"
          unitRawMaterial="Bobinas"
          design="design1"
        />
        <RowBody
          score="CS"
          clsRowName="CSBodyLine1"
          type="common"
          rawMaterial="Film inf. TFS500"
          unitRawMaterial="Bobinas"
          design="design1"
        />
      </div>
    </div>
  ) : null;
};
