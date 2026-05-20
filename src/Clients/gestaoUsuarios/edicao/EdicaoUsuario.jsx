import React from "react";
import { Button } from "../../../components/ui/button/Button";
import { ContainerInfo } from "../containerIfo/ContainerInfo";
import "./edicaousuario.scss";
import Tabs from "../../../components/ui/tab/Tabs";
import { EdicaoDadosPessoais } from "./edicaoDadosPessaos";
import { EdicaoContrato } from "./edicaoContrato";
import { EdicaoPermissionamento } from "./edicaoPermissionamento";
import { useGestaoAcessoContext } from "../context/useGestaoAcessoContext";
import { mask } from "../../../utils/mask";

export function EdicaoUsuario({ openModalInativar }) {
  const { userEdit } = useGestaoAcessoContext();
  if (!userEdit) return null;

  return (
    <div className="edicao-usuario-container d-flex flex-column gap-8">
      <ContainerInfo className={"d-flex flex-column gap-4"}>
        <div className="d-flex justify-content-between align-items-baseline">
          <div>
            <h1 className="f-size-6 fw-700">{userEdit.name}</h1>
            <p className="m-0 email-info">{userEdit.email}</p>
          </div>
          <Button
            onClick={openModalInativar}
            size="small"
            variant="danger"
            iconLeft="do_not_disturb_on"
          >
            Inativar
          </Button>
        </div>
        <div className="row">
          <div className="col-4">
            <p className="info-label">Status</p>
            <span
              className={`tag-status-user text-capitalize tag-status-user${userEdit.status === "pendente" && "__warning"} w-content`}
            >
              {userEdit.status}
            </span>
          </div>
          <div className="col-4">
            <p className="info-label">Papel</p>
            <p className="info-value text-nowrap">{userEdit.role}</p>
          </div>

          <div className="col-4">
            <p className="info-label">CPF</p>
            <p className="info-value">{mask.document(userEdit.cpf)}</p>
          </div>
        </div>
      </ContainerInfo>

      <div>
        <Tabs
          tabs={[
            {
              label: "Dados pessoais",
              content: <EdicaoDadosPessoais />,
            },
            {
              label: "Contrato",
              content: <EdicaoContrato />,
            },
            {
              label: "Permissionamento",
              content: <EdicaoPermissionamento />,
            },
          ]}
        />
      </div>
    </div>
  );
}
