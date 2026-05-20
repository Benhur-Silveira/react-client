import { useState } from "react";
import { ToggleSwitch } from "../../../components/ui/toggleSwitch/ToggleSwitch";
import { ContainerInfo } from "../containerIfo/ContainerInfo";
import { AutoComplete } from "../../../components/ui/autocomplete/Autcomplete";
import { useGestaoAcessoContext } from "../context/useGestaoAcessoContext";
import DatePicker from "../../../components/ui/datepicker/DatePicker";
const servicesDefault = [
  {
    serviceName: "Comunicação",
    profile: "Consulta",
    enabled: true,
  },
  {
    serviceName: "Gestão de Saúde",
    profile: "Admin",
    enabled: true,
  },
  {
    serviceName: "Gestão de Usuários",
    profile: "Sem acesso",
    enabled: true,
  },
  {
    serviceName: "Gestão do Contrato",
    profile: "Consulta",
    enabled: true,
  },
  {
    serviceName: "Gestão Financeira",
    profile: "Edição",
    enabled: true,
  },
  {
    serviceName: "Movimentação Cadastral",
    profile: "Consulta",
    enabled: true,
  },
  {
    serviceName: "Rede Credenciada",
    profile: "Sem acesso",
    enabled: true,
  },
  {
    serviceName: "Relatórios",
    profile: "Edição",
    enabled: true,
  },
  {
    serviceName: "Serviços e Requerimentos",
    profile: "Consulta",
    enabled: true,
  },
  {
    serviceName: "Suporte e ajuda",
    profile: "Consulta",
    enabled: true,
  },
  {
    serviceName: "Consulta Beneficiário",
    profile: "Consulta",
    enabled: true,
  },
];

export function EdicaoPermissionamento() {
  const { rolesList } = useGestaoAcessoContext();

  const [services, setServices] = useState(servicesDefault);

  const handleToggleService = (idx) => {
    setServices((prev) =>
      prev.map((service, i) =>
        i === idx ? { ...service, enabled: !service.enabled } : service,
      ),
    );
  };

  return (
    <ContainerInfo className="d-flex flex-column p-0">
      <div className="c-p-8">
        <DatePicker />
        <AutoComplete
          autoComplete="off"
          label={"Papel"}
          required
          options={rolesList}
          placeholder="Selecione um papel"
          name="role"
        />
      </div>
      <table
        style={{
          borderCollapse: "collapse",
        }}
      >
        <thead>
          <tr
            className="font-sans text-neutral-dark line-height-100 fw-700 f-size-4"
            style={{
              borderBottom: "1px solid #e2e2e2",
            }}
          >
            <th className="c-p-8 text-nowrap">Nome do Serviço</th>
            <th className="c-p-8">Perfil</th>
            <th className="c-p-8">Ações</th>
          </tr>
        </thead>
        <tbody>
          {services.map((service, idx) => (
            <tr
              key={idx}
              className="font-sans text-neutral-dark line-height-150 f-size-4"
              style={{
                ...(idx < services.length - 1 && {
                  borderBottom: "1px solid #e2e2e2",
                }),
              }}
            >
              <td className="c-p-8 fw-600">{service.serviceName}</td>
              <td className="c-p-8">{service.profile}</td>
              <td className="c-p-8">
                <ToggleSwitch
                  checked={service.enabled}
                  label={service.enabled ? "Desabilitar" : "Habilitar"}
                  onChange={() => handleToggleService(idx)}
                />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </ContainerInfo>
  );
}
