import { AutoComplete } from "../../components/ui/autocomplete/Autcomplete";
import { useGestaoAcessoContext } from "./context/useGestaoAcessoContext";

export const FormFiltro = ({ formFiltros, onSetFormFiltros }) => {
  const { rolesList, userTypesList, statusList, contractsList } =
    useGestaoAcessoContext();

  return (
    <div className="d-flex flex-column gap-6 w-100">
      <AutoComplete
        name="tipoUsuario"
        autoComplete="off"
        label="Tipo de Usuário"
        placeholder="Selecione o tipo de usuário"
        options={userTypesList}
        value={formFiltros.tipoUsuario}
        onChange={onSetFormFiltros}
      />

      <AutoComplete
        autoComplete="off"
        name="papel"
        label="Papel"
        placeholder="Selecione o papel"
        options={rolesList}
        value={formFiltros.papel}
        onChange={onSetFormFiltros}
      />

      <AutoComplete
        name="status"
        autoComplete="off"
        label="Status do Usuário"
        placeholder="Selecione o status do usuário"
        options={statusList}
        value={formFiltros.status}
        onChange={onSetFormFiltros}
      />

      <AutoComplete
        name="contrato"
        label="Contrato"
        placeholder="Selecione o contrato"
        options={contractsList}
        value={formFiltros.contrato}
        onChange={onSetFormFiltros}
        iconLeft={"search"}
      />
    </div>
  );
};
