import { useMemo, useState } from "react";
import { AutoComplete } from "../../../../components/ui/autocomplete/Autcomplete";
import { ContainerInfo } from "../containerIfo/ContainerInfo";
import { Acordeon } from "../../../../components/ui/acordeon/Acordeon";
import { ToggleSwitch } from "../../../../components/ui/toggleSwitch/ToggleSwitch";

const listaPermissoes = [
  {
    nome: "Carências do beneficiário",
    permissoes: ["Edição"],
    enabled: true,
  },
  {
    nome: "Histórico de Cadastro",
    permissoes: ["Edição"],
    enabled: true,
  },
  {
    nome: "Consulta Família",
    permissoes: ["Edição"],
    enabled: true,
  },
  {
    nome: "Consulta de autorizações",
    permissoes: ["Edição"],
    enabled: true,
  },
  {
    nome: "Cálculo Término do Benefício",
    permissoes: ["Edição"],
    enabled: true,
  },
  {
    nome: "Cálculo Término do Benefício",
    permissoes: ["Edição"],
    enabled: true,
  },
  {
    nome: "Programas de Saúde Unimed",
    permissoes: ["Edição"],
    enabled: true,
  },
  {
    nome: "Consulta pedidos de reembolso",
    permissoes: ["Edição"],
    enabled: true,
  },
  {
    nome: "Extrato de Utilização",
    permissoes: ["Edição"],
    enabled: true,
  },
  {
    nome: "Solicitação Autorizações",
    permissoes: ["Edição"],
    enabled: true,
  },
  {
    nome: "Solicitação Autorizações",
    permissoes: ["Edição"],
    enabled: true,
  },
];

export const Permissionamento = () => {
  const [permisionamento, setPermissionamento] = useState({
    tipo_usuario: "",
    papel: "",
  });

  const [gestaoAll, setGestaoAll] = useState(true);

  const handleChangeTipoUsuario = ({ target: { value, name } }) => {
    setPermissionamento((prev) => ({ ...prev, [name]: value, papel: "" }));
  };

  const handleChangePapel = ({ target: { value, name } }) => {
    setPermissionamento((prev) => ({ ...prev, [name]: value }));
  };

  const renderPapelOptions = () => {
    if (permisionamento.tipo_usuario === "interno") {
      return [
        {
          label: "Central de atendimento",
          value: "Central de atendimento",
        },
        {
          label: "Faturamento/Financeiro",
          value: "Faturamento/Financeiro",
        },
        {
          label: "Cadastro",
          value: "Cadastro",
        },
        {
          label: "Relacionamento",
          value: "Relacionamento",
        },
        {
          label: "TI (ADM master)",
          value: "TI (ADM master)",
        },
      ];
    } else if (permisionamento.tipo_usuario === "externo") {
      return [
        {
          label: "Corretoras",
          value: "Corretoras",
        },
        {
          label: "PME",
          value: "PME",
        },
        {
          label: "PJ",
          value: "PJ",
        },
        {
          label: "Cliente Master",
          value: "Cliente Master",
        },
      ];
    } else {
      return [];
    }
  };

  const splitPermissoes = useMemo(() => {
    if (listaPermissoes.length <= 6) return [listaPermissoes];
    return [listaPermissoes.slice(0, 6), listaPermissoes.slice(6)];
  }, []);

  return (
    <ContainerInfo className={"c-px-8 c-py-8 d-flex flex-column gap-6"}>
      <h2 className="font-sans fw-700 line-height-150 c-f-size-18 text-dark">
        Permissionamento
      </h2>
      <div className="d-flex gap-6 w-100">
        <AutoComplete
          label={"Tipo de Usuário"}
          name={"tipo_usuario"}
          className="w-100"
          required
          autoComplete="off"
          placeholder="Selecione o tipo de usuário"
          options={[
            {
              label: "Interno",
              value: "interno",
            },
            { label: "Externo", value: "externo" },
          ]}
          onChange={handleChangeTipoUsuario}
        />
        <AutoComplete
          className="w-100"
          label={"Papel"}
          name={"papel"}
          required
          autoComplete="off"
          placeholder="Selecione o papel"
          onChange={handleChangePapel}
          options={renderPapelOptions()}
        />
      </div>

      <div className="d-flex flex-column gap-4">
        <Acordeon
          header={
            <div className="d-flex justify-content-between align-items-center w-100">
              <h3 className="c-f-size-18 fw-700 text-dark c-line-height-32px">
                Gestão de Saúde
              </h3>
              <div className="d-flex align-items-center gap-4">
                <ToggleSwitch
                  label="Desabilitar"
                  checked={gestaoAll}
                  onChange={(event) => setGestaoAll(event.target.value)}
                />
              </div>
            </div>
          }
        >
          {(isOpen) => {
            return (
              <div className="d-flex w-100 gap-4">
                {splitPermissoes.map((permissoes, index) => {
                  return (
                    <div
                      key={index}
                      className="d-flex flex-column flex-grow-1"
                      style={{
                        border: "1px solid #D9DBDE",
                        height: "fit-content",
                      }}
                    >
                      {permissoes.map((permissao, index, array) => (
                        <div
                          className="d-flex justify-content-between c-px-8 py-3 align-items-center"
                          key={index}
                          style={{
                            ...(index < array.length - 1 && {
                              borderBottom: "1px solid #D9DBDE",
                            }),
                          }}
                        >
                          <span
                            style={{ maxWidth: 141 }}
                            className="text-neutral-dark f-size-4"
                          >
                            {permissao.nome}
                          </span>
                          <span className="text-neutral-dark f-size-4">
                            {permissao.permissoes.join(", ")}
                          </span>
                          <ToggleSwitch
                            label="Desabilitar"
                            checked={permissao.enabled}
                            tabIndex={isOpen ? 0 : -1}
                          />
                        </div>
                      ))}
                    </div>
                  );
                })}
              </div>
            );
          }}
        </Acordeon>

        <Acordeon
          header={
            <div className="d-flex justify-content-between align-items-center w-100">
              <h3 className="c-f-size-18 fw-700 text-dark c-line-height-32px">
                Gestão de Usuários
              </h3>
              <div className="d-flex align-items-center gap-4">
                <ToggleSwitch
                  label="Desabilitar"
                  checked={gestaoAll}
                  onChange={(event) => setGestaoAll(event.target.value)}
                />
              </div>
            </div>
          }
        >
          <div className="d-flex w-100 gap-4">
            {splitPermissoes.map((permissoes, index) => {
              return (
                <div
                  key={index}
                  className="d-flex flex-column flex-grow-1"
                  style={{ border: "1px solid #D9DBDE", height: "fit-content" }}
                >
                  {permissoes.map((permissao, index, array) => (
                    <div
                      className="d-flex justify-content-between c-px-8 py-3 align-items-center"
                      key={index}
                      style={{
                        ...(index < array.length - 1 && {
                          borderBottom: "1px solid #D9DBDE",
                        }),
                      }}
                    >
                      <span
                        style={{ maxWidth: 141 }}
                        className="text-neutral-dark f-size-4"
                      >
                        {permissao.nome}
                      </span>
                      <span className="text-neutral-dark f-size-4">
                        {permissao.permissoes.join(", ")}
                      </span>
                      <ToggleSwitch
                        label="Desabilitar"
                        checked={permissao.enabled}
                      />
                    </div>
                  ))}
                </div>
              );
            })}
          </div>
        </Acordeon>

        <Acordeon
          header={
            <div className="d-flex justify-content-between align-items-center w-100">
              <h3 className="c-f-size-18 fw-700 text-dark c-line-height-32px">
                Comunicação
              </h3>
              <div className="d-flex align-items-center gap-4">
                <ToggleSwitch
                  label="Desabilitar"
                  checked={gestaoAll}
                  onChange={(event) => setGestaoAll(event.target.value)}
                />
              </div>
            </div>
          }
        >
          <div className="d-flex w-100 gap-4">
            {splitPermissoes.map((permissoes, index) => {
              return (
                <div
                  key={index}
                  className="d-flex flex-column flex-grow-1"
                  style={{ border: "1px solid #D9DBDE", height: "fit-content" }}
                >
                  {permissoes.map((permissao, index, array) => (
                    <div
                      className="w-100 d-flex justify-content-between c-px-8 py-3 align-items-center"
                      key={index}
                      style={{
                        ...(index < array.length - 1 && {
                          borderBottom: "1px solid #D9DBDE",
                        }),
                      }}
                    >
                      <span
                        style={{ maxWidth: 141 }}
                        className="text-neutral-dark f-size-4"
                      >
                        {permissao.nome}
                      </span>
                      <span className="text-neutral-dark f-size-4">
                        {permissao.permissoes.join(", ")}
                      </span>
                      <ToggleSwitch
                        label="Desabilitar"
                        checked={permissao.enabled}
                      />
                    </div>
                  ))}
                </div>
              );
            })}
          </div>
        </Acordeon>
      </div>
    </ContainerInfo>
  );
};
