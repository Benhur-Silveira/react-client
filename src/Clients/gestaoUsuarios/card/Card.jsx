import "./card.scss";

export function CardInfo({ title, value, iconName }) {
  return (
    <div className="card-gestao-usuarios flex-grow-1">
      <div className="card-icon">
        <span className="material-symbols-outlined f-size-6">{iconName}</span>
      </div>
      <div>
        <h3 className="text-nowrap">{title}</h3>
        <p>{value}</p>
      </div>
    </div>
  );
}
