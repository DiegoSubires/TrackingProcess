import React from "react";
import classes from "./cellItemEsp.module.css";

interface Props {
  clsOrder: string;
  clsName: string;
  content1?: string;
  content2?: string;
}

export const CellItemEsp: React.FC<Props> = (props) => {
  const { clsOrder, clsName, content1, content2 } = props;

  return (
    <div
      className={`${classes.itemsList} ${classes[clsOrder]} ${classes[clsName]}`}
    >
      <div>{content1}</div>
      <div>{content2}</div>
    </div>
  );
};
