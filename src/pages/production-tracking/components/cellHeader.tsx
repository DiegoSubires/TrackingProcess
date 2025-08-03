import React from "react";
import classes from "./cellHeader.module.css";

interface Props {
  type: string;
  srcLogo?: string;
  clsOrder?: string;
  clsName?: string;
  id?: string;
  mainContent?: string;
  secondaryContent?: string;
}

export const CellHeader: React.FC<Props> = (props) => {
  const { type, srcLogo, id, mainContent, secondaryContent } = props;

  return type == "logo" ? (
    <div className={classes.logoContainer}>
      <img src={srcLogo} alt="logo"></img>
    </div>
  ) : type == "name" ? (
    <div className={classes.PTName}>
      <div className={classes.PTnameHeader}>LÍNEA</div>
      <div className={classes.PTnameContainer}>
        {id} {mainContent}
      </div>
    </div>
  ) : type == "shift" ? (
    <div className={classes.PTWorkShift}>
      <div className={classes.WSContainerHeader}>TURNO</div>
      <div className={classes.WSContainer}>{mainContent}</div>
    </div>
  ) : type == "date" ? (
    <div className={classes.PTDate}>
      <div className={classes.PTDateHeader}>
        <div className={classes.PTDay}>FECHA</div>
        <div className={classes.PTDayWeek}>{secondaryContent}</div>
      </div>
      <div className={classes.dateDisplayContainer}>{mainContent}</div>
    </div>
  ) : null;
};
