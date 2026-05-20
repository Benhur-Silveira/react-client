import { TextField } from "../../../components/ui/textField/TextField";
import { mask } from "../../../utils/mask";
import { useGestaoAcessoContext } from "../context/useGestaoAcessoContext";

export function EdicaoDadosPessoais() {
  const { userEdit, handleChangeUser } = useGestaoAcessoContext();

  if (!userEdit) return null;

  return (
    <div className="d-flex flex-column gap-6">
      <div className="d-flex gap-8">
        <TextField
          label="Nome completo"
          required
          value={userEdit.name}
          name="name"
          id="name"
          onChange={handleChangeUser}
          placeholder="Digite o nome"
        />
        <TextField
          label="Nome Social"
          value={userEdit.socialName || ""}
          name="socialName"
          id="socialName"
          onChange={handleChangeUser}
          placeholder="Digite o nome social"
        />
      </div>
      <TextField
        label="CPF"
        required
        value={mask.document(userEdit.cpf)}
        name="cpf"
        id="cpf"
        onChange={handleChangeUser}
        placeholder="Digite o cpf"
      />
      <TextField
        label="E-mail corporativo"
        disabled
        defaultValue={userEdit.email}
      />
    </div>
  );
}
