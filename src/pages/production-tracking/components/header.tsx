import React from "react";
import classes from "./header.module.css";

import { CellHeader } from "./cellHeader";

interface Props {
  type: string;
  id?: string;
  srcLogo?: string;
  PTName: string;
  shift: string;
  Date: string;
}

export const PTHeader: React.FC<Props> = (props) => {
  const { type, srcLogo, PTName, shift, Date } = props;

  return type == "design1" ? (
    <div className={classes.PTHeader}>
      <CellHeader type="logo" srcLogo={srcLogo} />
      <CellHeader type="name" id="1854" mainContent={PTName} />
      <CellHeader type="shift" mainContent={shift} />
      <CellHeader type="date" mainContent={Date} secondaryContent="sábado" />
    </div>
  ) : null;
};
