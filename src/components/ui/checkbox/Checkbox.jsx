import React, { useEffect, useRef } from "react";
import "./checkbox.scss";

export const CheckBox = ({
  label,
  name,
  checked,
  isIndeterminate,
  onChange,
  tabIndex,
  props,
}) => {
  const checkboxRef = useRef();

  useEffect(() => {
    if (checkboxRef.current) {
      checkboxRef.current.indeterminate = isIndeterminate;
    }
  }, [isIndeterminate]);

  return (
    <div className="un-checkbox d-flex gap-2 align-items-center">
      <input
        type="checkbox"
        name={name}
        id={name}
        ref={checkboxRef}
        checked={checked}
        onChange={onChange}
        aria-checked={isIndeterminate ? "mixed" : checked}
        tabIndex={tabIndex}
        {...props}
      />
      {label && (
        <label htmlFor={name} className="label-checkbox m-0">
          {label}
        </label>
      )}
    </div>
  );
};
