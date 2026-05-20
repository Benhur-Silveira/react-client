import { Fragment, useState } from "react";
import { Button } from "../../components/ui/button/Button";
import { Tabela } from "../../components/ui/tabela/Tabela";
import { TextField } from "../../components/ui/textField/TextField";
import "./poslogin.scss";

export function PosLogin() {
  const [search, setSearch] = useState("");

  const [filtros, setFiltros] = useState({
    tipoUsuario: "Administradora",
    papel: "",
    status: "",
    contrato: "",
  });

  const USERS = [
    {
      id: "1",
      name: "Joana Carvalho Dias Nascimento",
      email: "joanacarvalhodias_franca@gmail.com",
      cpf: "012.345.678-90",
      contract: "012345",
      role: "Administradora",
      status: "ativo",
    },
    {
      id: "2",
      name: "Maria Clara de Sousa Alves",
      email: "maria.clara@gmail.com",
      cpf: "098.765.432-10",
      contract: "012345",
      role: "PJ",
      status: "ativo",
    },
    {
      id: "3",
      name: "Ricardo Alcides Carvalho",
      email: "r.a.carvalho@gmail.com",
      cpf: "987.654.321-01",
      contract: "012345",
      role: "Central de Atendimento",
      status: "pendente",
    },
    {
      id: "4",
      name: "Douglas Alves de Carvalho",
      email: "joanacarvalhodias_francamuitogrande@gmail.com",
      cpf: "321.654.987-01",
      contract: "012345",
      role: "Relacionamento",
      status: "ativo",
    },
    {
      id: "5",
      name: "José dos Santos",
      email: "jose.santos@gmail.com",
      cpf: "789.654.321-09",
      contract: "012345",
      role: "Médico",
      status: "inativo",
    },
    {
      id: "6",
      name: "Ana Paula Ferreira",
      email: "ana.ferreira@gmail.com",
      cpf: "456.123.789-00",
      contract: "012345",
      role: "Administradora",
      status: "ativo",
    },
    {
      id: "7",
      name: "Carlos Eduardo Melo",
      email: "c.melo@empresa.com",
      cpf: "321.987.654-11",
      contract: "012345",
      role: "PJ",
      status: "ativo",
    },
  ];

  const COLUMNS = [
    {
      key: "name",
      header: "Nome e e-mail",
      align: "left",
      style: { maxWidth: 330 },
      render: (row) => (
        <div className="d-flex flex-column">
          <span className="text-truncate" title={row.name}>
            {row.name}
          </span>
          <span className="text-truncate" title={row.email}>
            {row.email}
          </span>
        </div>
      ),
    },
    {
      key: "cpf",
      header: "CPF / CNPJ",
      align: "left",
      classes: "text-nowrap",
      style: {},
    },
    {
      key: "contract",
      header: "Contrato",
      align: "right",
      classes: "",
    },
    {
      key: "role",
      header: "Papel",
      align: "left",
      classes: "",
    },
    {
      key: "status",
      header: "Status",
      align: "left",
      classes: "",
    },
    {
      key: "actions",
      header: "Ações",
      align: "center",
      classes: "",
      render: (row) => (
        <div>
          {row.status === "ativo" ? (
            <Button iconLeft="edit" size="small" variant="tertiary">
              Editar
            </Button>
          ) : (
            <Button size="small" variant="tertiary" iconLeft="autorenew">
              Reativar
            </Button>
          )}
        </div>
      ),
    },
  ];

  return (
    <div className="container pt-5 d-flex flex-column">
      <Tabela
        columns={COLUMNS}
        data={USERS}
        isChecked
        onActionSelection={() => (
          <Button size="small" variant="danger" iconLeft="do_not_disturb_on">
            Inativar
          </Button>
        )}
        headerActions={
          <>
            <div className="d-flex flex-column gap-3 c-px-6 c-pt-8 c-pb-8">
              <div className="d-flex w-100 flex-wrap gap-3 align-items-center">
                <div className="flex-grow-1">
                  <TextField
                    iconLeft="search"
                    placeholder="Busque por nome, e-mail, CPF ou contrato"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                  />
                </div>
                <Button size="small" variant="tertiary" iconLeft="filter_alt">
                  Filtrar
                </Button>
                <Button
                  variant="secondary"
                  iconLeft="download"
                  className="text-nowrap"
                >
                  Baixar relatório completo
                </Button>
                <Button iconLeft="person_add" className="text-nowrap">
                  Adicionar novo usuário
                </Button>
              </div>
            </div>
          </>
        }
        filtros={
          (search || Object.entries(filtros).some(([, value]) => value)) && (
            <div className="d-flex align-items-center justify-content-between">
              <div className="d-flex align-items-center gap-3">
                <p className="m-0">
                  {USERS?.length || 0} resultados encontrados para{" "}
                  <b>{search && <q>{search}</q>}</b>
                </p>
                {search &&
                  Object.entries(filtros).some(([, value]) => value) && (
                    <span className="material-symbols-outlined f-size-4">
                      add
                    </span>
                  )}
                <div className="d-flex align-items-center">
                  {Object.entries(filtros)
                    .filter(([, value]) => value)
                    .map(([key, value], index, array) => {
                      return (
                        <Fragment key={key}>
                          <div className="tag-filtro d-flex align-items-center  gap-2">
                            <p className="m-0 ">{value}</p>
                            <button
                              className="btn-unstyled d-flex b-radius-3"
                              type="button"
                              onClick={() =>
                                setFiltros({ ...filtros, [key]: "" })
                              }
                            >
                              <span class="material-symbols-outlined">
                                close
                              </span>
                            </button>
                          </div>
                          {index < array.length - 1 && (
                            <span className="material-symbols-outlined f-size-4">
                              add
                            </span>
                          )}
                        </Fragment>
                      );
                    })}
                </div>
              </div>

              <div className="d-flex justify-content-end">
                <Button
                  variant="tertiary"
                  size="small"
                  iconLeft="filter_alt_off"
                  className=""
                  onClick={() => {
                    setFiltros({});
                    setSearch("");
                  }}
                >
                  Limpar filtros
                </Button>
              </div>
            </div>
          )
        }
      />
    </div>
  );
}
