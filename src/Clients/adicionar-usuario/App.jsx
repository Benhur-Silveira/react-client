import { Button } from "../../components/ui/button/Button";
import { Contrato } from "./components/contrato/Contrato";
import { DadosPessoais } from "./components/dadosPessoas/DadosPessoais";
import { Permissionamento } from "./components/permissionamento/Permissionamento";

export const AppAdicionarUsuario = () => {
  return (
    <div className="m-auto d-flex flex-column gap-8">
      <div className="d-flex flex-column gap-4">
        <div className="d-flex justify-content-end">
          <p className="m-0 text-neutral-light c-f-size-14 fw-400 line-height-normal">
            *Campos obrigatórios
          </p>
        </div>
        <DadosPessoais />
      </div>
      <Contrato />
      <Permissionamento />

      <div className="d-flex justify-content-between gap-6">
        <Button variant="secondary" className="w-100">
          Cancelar
        </Button>
        <Button className="w-100">Adicionar usuário</Button>
      </div>
    </div>
  );
};
