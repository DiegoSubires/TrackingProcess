import React from "react";
import classes from "./cellItem.module.css";

interface Props {
  design?: string;
  clsOrder: string;
  clsName: string;
  clsDesign: string;
  content?: string;
}

export const CellItem: React.FC<Props> = (props) => {
  const { clsOrder, clsName, clsDesign, content } = props;

  return (
    <div
      className={`${classes.itemsList} ${classes[clsOrder]} ${classes[clsName]} ${classes[clsDesign]}`}
    >
      {content}
    </div>
  );
};
