import "./alert.scss";

export function Alert() {
  return (
    <div className="alert-gestao-usuarios d-flex align-items-center">
      <span className="material-symbols-outlined f-size-5">info</span>
      <p className="m-0">
        <b>Dica de Segurança:</b> revise constantemente a lista de usuários e
        inative contas que não deveriam ter acesso ao sistema.
      </p>
    </div>
  );
}
