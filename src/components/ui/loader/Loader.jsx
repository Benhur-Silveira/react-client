import React from "react";
import "./loader.scss";

export const Loader = ({ className, size = "small", ...props }) => {
  const classNames = [
    "material-symbols-outlined",
    `spinner-loading ${size}`,
    "text-dark-green",
    className,
  ].join(" ");
  return (
    <div className="un-loader">
      <span {...props} className={classNames}>
        progress_activity
      </span>
    </div>
  );
};
