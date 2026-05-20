import "./card.scss";

export const Card = ({ children, className, ...props }) => {
  const classNames = ["un-card", className].join(" ");
  return (
    <div className={classNames} {...props}>
      {children}
    </div>
  );
};
