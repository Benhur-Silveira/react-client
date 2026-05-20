import "./containerInfo.scss";

export function ContainerInfo({ children, className }) {
  const classNames = ["un-container-info", className].join(" ");
  return <div className={classNames}>{children}</div>;
}
