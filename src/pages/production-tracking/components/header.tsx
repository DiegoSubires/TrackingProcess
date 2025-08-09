import React from "react";
import classes from "./header.module.css";

import { CellHeader } from "./cellHeader";
import { DIA_SEMANA, FECHA } from "../api/TimeFunctions";

interface Props {
  type: string;
  id?: string;
  srcLogo?: string;
  PTName: string;
  shift: string;
  Date: Date;
  WeekDay: Date;

  onClick?: React.MouseEventHandler<HTMLDivElement>;
}

export const PTHeader: React.FC<Props> = (props) => {
  const { type, srcLogo, PTName, shift, Date, WeekDay, onClick } = props;

  return type == "design1" ? (
    <div className={classes.PTHeader} onClick={onClick}>
      <CellHeader type="logo" srcLogo={srcLogo} />
      <CellHeader type="name" id="1854" mainContent={PTName} />
      <CellHeader type="shift" mainContent={shift} />
      <CellHeader
        type="date"
        mainContent={FECHA(Date)}
        secondaryContent={DIA_SEMANA(WeekDay)}
      />
    </div>
  ) : null;
};
