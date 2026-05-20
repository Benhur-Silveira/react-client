import { TextField } from "../../../../components/ui/textField/TextField";
import { ContainerInfo } from "../containerIfo/ContainerInfo";

export const DadosPessoais = () => {
  return (
    <ContainerInfo className={"c-px-8 c-py-8 d-flex flex-column gap-6"}>
      <h2 className="font-sans fw-700 line-height-150 c-f-size-18 text-dark">
        Dados Pessoais
      </h2>

      <div className="d-flex gap-6">
        <TextField
          label="Nome completo"
          required
          name="name"
          id="name"
          placeholder="Digite o nome completo"
        />
        <TextField
          label="Nome Social"
          name="nome_social"
          id="nome_social"
          placeholder="Digite o nome social"
        />
        <TextField
          label="CPF"
          required
          name="cpf"
          id="cpf"
          placeholder="Digite o CPF"
        />
      </div>
      <div className="d-flex gap-6">
        <TextField
          label="Celular"
          required
          name="celular"
          id="celular"
          placeholder="Digite o celular"
          helpText="Este número será utilizado para recuperar a senha"
        />

        <TextField
          label="E-mail corporativo"
          required
          name="email"
          id="email"
          placeholder="Digite o e-mail corporativo"
          helpText="Este e-mail será utilizado no login"
        />
      </div>
    </ContainerInfo>
  );
};
