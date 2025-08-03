import React, { Ref } from "react";
import classes from "./cellItem.module.css";

interface Props {
  design?: string;
  clsOrder: string;
  clsName: string;
  clsDesign: string;
  content?: string | number;
  disabled?: boolean;
  onInput?: (e: React.FormEvent<HTMLTextAreaElement>) => void;
  onChange?: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
  onKeyDown?: (e: React.KeyboardEvent<HTMLTextAreaElement>) => void;
  onSelect?: (e: React.SyntheticEvent<HTMLTextAreaElement, Event>) => void;
  ref?: Ref<HTMLTextAreaElement>;
  idInput?: string;
}

export const CellItemInput: React.FC<Props> = (props) => {
  const {
    clsOrder,
    clsName,
    clsDesign,
    content,
    disabled,
    onInput,
    onChange,
    onSelect,
    onKeyDown,
    ref,
    idInput,
  } = props;

  return (
    <div
      className={`${classes.itemsList} ${classes[clsOrder]} ${classes[clsName]} ${classes[clsDesign]}`}
    >
      <textarea
        name="text"
        id={idInput}
        title="input2"
        rows={1}
        cols={10}
        maxLength={7}
        disabled={disabled}
        onInput={onInput}
        ref={ref}
        onKeyDown={onKeyDown}
        onChange={onChange}
        onSelect={onSelect}
      >
        {content}
      </textarea>
    </div>
  );
};

/*
<input type="text" title="input1" placeholder={content}/>
      <textarea name="text" id="01" title="input2">
        {content}
      </textarea>

      <textarea name="text" id="01" title="input2" rows="4" cols="50">
        {content}
      </textarea>

      <label htmlFor="text">
        <input type="text" title="input1" />
      </label>

      <textarea
      className={`${classes.itemsList} ${classes[clsOrder]} ${classes[clsName]}`}
      name="text"
      id="01"
      title="input2"
      rows={1}
      cols={10}
      maxLength={7}
    >
      {content}
    </textarea>


    <input
      className={`${classes.itemsList} ${classes[clsOrder]} ${classes[clsName]}`}
      type="text"
      title="input1"
      placeholder={content}
      maxLength={7}
    />
*/
