import { Fragment, useState } from "react";
import { Button } from "../../components/ui/button/Button";
import { Alert } from "./alert/Alert";
import { CardInfo } from "./card/Card";
import { TextField } from "../../components/ui/textField/TextField";
import { Tabela } from "../../components/ui/tabela/Tabela";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useDebounce } from "../../hooks/useDebounce";
import {
  getUsers,
  toogleStatus,
  builkStatus,
  getAllUsers,
} from "./services/services";
import { Pagination } from "../../components/ui/pagination/Pagination";

import "./gestaoUsuarios.scss";
import { Drawer } from "../../components/ui/drawer/Drawer";
import { FormFiltro } from "./FiltroContent";
import { Link } from "../../components/ui/link/Link";
import { mask } from "../../utils/mask";
import { Modal } from "../../components/ui/modal/Modal";
import { useExportExcel } from "../../hooks/useExportExcel";
import { date } from "../../utils/date";
import { EdicaoUsuario } from "./edicao/EdicaoUsuario";
import { useGestaoAcessoContext } from "./context/useGestaoAcessoContext";

export function GestaoUsuarios() {
  const { handleSelectUser, isAlterations, handleCloseUser, userEdit } =
    useGestaoAcessoContext();
  const [search, setSearch] = useState("");

  const [openFilterMenu, setOpenFilterMenu] = useState(false);
  const [openEditUser, setOpenEditUser] = useState(false);

  const [exitEditModal, setExitEditModal] = useState(false);

  const [filtros, setFiltros] = useState({
    tipoUsuario: "",
    papel: "",
    status: "",
    contrato: "",
  });

  const [formFiltros, setFormFiltros] = useState({
    tipoUsuario: "",
    papel: "",
    status: "",
    contrato: "",
  });

  const [pagination, setPagination] = useState({
    page: 1,
    pageSize: 5,
  });

  const [modalInativar, setModalInativar] = useState(false);
  const [modalReativar, setModalReativar] = useState(false);
  const [selectedUsers, setSelectedUsers] = useState([]);
  const [userToEffect, setUserToEffect] = useState(null);
  const [isExporting, setIsExporting] = useState(false);

  const { exportToExcel } = useExportExcel({
    columns: [
      { label: "Nome", key: "name" },
      { label: "E-mail", key: "email" },
      { label: "CPF / CNPJ", key: "cpf" },
      { label: "Contrato", key: "contract" },
      { label: "Papel", key: "role" },
      { label: "Status", key: "status" },
      { label: "Último acesso", key: "lastLogin" },
    ],
    fileName: "Gestão de usuários.xlsx",
    sheetName: "Gestão de usuários",
  });

  const COLUMNS = [
    {
      key: "name",
      header: "Nome e e-mail",
      align: "left",
      style: { maxWidth: 330, width: "100%" },
      render: (value, row) => (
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
      render: (value) => mask.document(value),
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
      render: (value) => (
        <span
          className={`tag-status-user text-capitalize ${
            value === "pendente"
              ? "tag-status-user__warning"
              : value === "inativo"
                ? "tag-status-user__muted"
                : ""
          }`}
        >
          {value}
        </span>
      ),
    },
    {
      key: "actions",
      header: "Ações",
      align: "center",
      classes: "",
      render: (value, row,selectedIds) => {
        console.log({row,selectedIds})
        return(
        <div>
          {row.status !== "inativo" ? (
            <Button
              iconLeft="edit"
              size="small"
              variant="tertiary"
              className="text-neutral-dark"
              onClick={() => {
                handleSelectUser(row);
                setOpenEditUser(true);
              }}
              disabled={selectedIds.includes(row.id)}
            >
              Editar
            </Button>
          ) : (
            <Button
              size="small"
              variant="tertiary"
              iconLeft="autorenew"
              className="text-neutral-dark"
              onClick={() => {
                setUserToEffect(row);
                setModalReativar(true);
              }}
            >
              Reativar
            </Button>
          )}
        </div>
      )},
    },
  ];

  const debouncedSearch = useDebounce(search, 400);
  const searchTerm = debouncedSearch.length >= 3 ? debouncedSearch : "";
  const queryFilter = { ...filtros, ...pagination, search: searchTerm };

  const {
    data: usersData,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["listaUsuarios", queryFilter],
    queryFn: () => getUsers(queryFilter),
  });

  const queryClient = useQueryClient();

  const { mutate: toggleUserStatus, isPending: isToggling } = useMutation({
    mutationFn: ({ id, status }) => toogleStatus({ id, status }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["listaUsuarios"] });
      setModalInativar(false);
      setModalReativar(false);
      setUserToEffect(null);
    },
    onError: () => {
      setModalInativar(false);
      setModalReativar(false);
      setUserToEffect(null);
    },
  });

  const { mutate: bulkToggleStatus, isPending: isBulkToggling } = useMutation({
    mutationFn: ({ ids, status }) => builkStatus({ ids, status }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["listaUsuarios"] });
      setModalInativar(false);
      setSelectedUsers([]);
    },
    onError: () => {
      setModalInativar(false);
      setSelectedUsers([]);
    },
  });

  const handleChangeFormFiltros = (event) => {
    const { name, value } = event.target;
    setFormFiltros((prev) => ({ ...prev, [name]: value }));
  };

  const handleExportUsers = async () => {
    setIsExporting(true);
    try {
      const { data } = await getAllUsers();
      const parseData = data.map((user) => {
        return {
          name: user.name,
          email: user.email,
          cpf: mask.document(user.cpf),
          contract: user.contract,
          role: user.role,
          status: user.status,
          lastLogin: user.lastLogin
            ? date.format(user.lastLogin, "DD/MM/YYYY HH:mm")
            : "-",
        };
      });

      exportToExcel(parseData);
    } catch (error) {
      console.error("Erro ao exportar:", error);
    } finally {
      setIsExporting(false);
    }
  };

  const handleCloseEditUser = () => {
    if (isAlterations()) {
      setExitEditModal(true);
      return;
    }

    setOpenEditUser(false);
  };

  const handleInativar = () => {
    if (userEdit) {
      toggleUserStatus({ id: userEdit.id, status: "inativo" });

      return;
    }

    if (selectedUsers.length > 0) {
      bulkToggleStatus({ ids: selectedUsers, status: "inativo" });
    }
  };

  return (
    <div className="gestao-usuarios pt-5 m-auto d-flex flex-column gap-6">
      <Modal
        open={exitEditModal}
        onClose={() => setExitEditModal(false)}
        title="Você ainda não salvou as alterações"
        subtitle="Se você sair sem salvar, perderá as informações alteradas."
        footer={
          <div className="d-flex gap-3 justify-content-end">
            <Button
              size="small"
              variant="danger"
              onClick={() => {
                setExitEditModal(false);
                setOpenEditUser(false);
                handleCloseUser();
              }}
            >
              Sair e não salvar
            </Button>
            <Button
              size="small"
              variant="secondary"
              className="text-neutral-dark"
              onClick={() => setExitEditModal(false)}
            >
              Voltar
            </Button>
          </div>
        }
      />

      <Modal
        open={modalReativar}
        title="Reativar conta?"
        subtitle="Quem você selecionou voltará a ter acesso às funcionalidades do Portal Empresas."
        className="max-w-[538px]"
        onClose={() => setModalReativar(false)}
        footer={
          <div className="d-flex gap-3 justify-content-end">
            <Button
              size="small"
              variant="primary"
              loading={isToggling}
              disabled={isToggling}
              onClick={() => {
                if (userToEffect) {
                  toggleUserStatus({ id: userToEffect.id, status: "ativo" });
                }
              }}
            >
              Sim, reativar
            </Button>
            <Button
              size="small"
              variant="secondary"
              className="text-neutral-dark"
              disabled={isToggling}
              onClick={() => setModalReativar(false)}
            >
              Cancelar
            </Button>
          </div>
        }
      />

      <Modal
        open={modalInativar}
        title={`Inativar conta${userEdit || selectedUsers.length === 1 ? "" : "s"}?`}
        subtitle={`Esta ação suspenderá o uso do Portal Empresas para ${userEdit || selectedUsers.length === 1 ? "a pessoa" : "as pessoas"} selecionada${userEdit || selectedUsers.length === 1 ? "" : "s"}.`}
        className="max-w-[528px]"
        onClose={() => setModalInativar(false)}
        footer={
          <div className="d-flex gap-3 justify-content-end">
            <Button
              size="small"
              variant="danger"
              loading={userEdit ? isToggling : isBulkToggling}
              disabled={userEdit ? isToggling : isBulkToggling}
              onClick={handleInativar}
            >
              Sim, inativar
            </Button>
            <Button
              size="small"
              variant="secondary"
              className="text-neutral-dark"
              disabled={isBulkToggling}
              onClick={() => setModalInativar(false)}
            >
              Cancelar
            </Button>
          </div>
        }
      />

      <div className="d-flex gap-4 flex-wrap">
        <div className="d-flex gap-4 flex-grow-1">
          <CardInfo
            title="Total de pessoas"
            value={usersData?.counts?.total || 0}
            iconName="person"
          />
          <CardInfo
            title="Ativos"
            value={usersData?.counts?.ativos || 0}
            iconName="check"
          />
        </div>
        <div className="d-flex gap-4 flex-grow-1">
          <CardInfo
            title="Pendente de ativação"
            value={usersData?.counts?.pendentes || 0}
            iconName="hourglass_disabled"
          />
          <CardInfo
            title="Inativo"
            value={usersData?.counts?.inativos || 0}
            iconName="person_off"
          />
        </div>
      </div>

      <Alert />

      <div>
        <Tabela
          columns={COLUMNS}
          data={usersData?.users}
          isChecked
          loading={isLoading}
          error={isError}
          onActionSelection={(selectedIds) => (
            <Button
              tabIndex={selectedIds.length > 0 ? 0 : -1}
              size="small"
              variant="danger"
              iconLeft="do_not_disturb_on"
              onClick={() => {
                setSelectedUsers(selectedIds);
                setModalInativar(true);
              }}
            >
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
                  <Button
                    size="small"
                    variant="tertiary"
                    iconLeft="filter_alt"
                    onClick={() => setOpenFilterMenu(true)}
                    className="text-neutral-dark"
                  >
                    Filtrar
                  </Button>
                  <Button
                    variant="secondary"
                    iconLeft="download"
                    className="text-nowrap"
                    loading={isExporting}
                    disabled={isExporting}
                    onClick={handleExportUsers}
                  >
                    Baixar relatório completo
                  </Button>
                  <Link iconLeft="person_add" className="text-nowrap">
                    Adicionar novo usuário
                  </Link>
                </div>
              </div>
            </>
          }
          filtros={
            (searchTerm ||
              Object.entries(filtros).some(([, value]) => value)) && (
              <div className="d-flex align-items-center justify-content-between">
                <div className="d-flex align-items-center gap-3">
                  <p className="m-0">
                    {usersData?.users?.length || 0} resultados encontrados para{" "}
                    <b>{searchTerm && <q>{searchTerm}</q>}</b>
                  </p>
                  {searchTerm &&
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
                                onClick={() => {
                                  setFiltros({ ...filtros, [key]: "" });
                                  setFormFiltros({ ...formFiltros, [key]: "" });
                                }}
                              >
                                <span className="material-symbols-outlined">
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
                      setFiltros({
                        contrato: "",
                        status: "",
                        papel: "",
                        tipoUsuario: "",
                      });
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

      <div>
        {!isLoading && usersData && (
          <Pagination
            page={usersData.page}
            totalPages={usersData.totalPages}
            pageSize={pagination.pageSize}
            totalItems={usersData.totalItems}
            onPageChange={(p) => setPagination((f) => ({ ...f, page: p }))}
            onPageSizeChange={(size) =>
              setPagination((f) => ({ ...f, pageSize: size, page: 1 }))
            }
          />
        )}
      </div>

      <Drawer
        open={openFilterMenu}
        onClose={() => setOpenFilterMenu(false)}
        title={"Filtros"}
        footer={
          <div className="d-flex gap-4 w-100">
            <Button
              className="w-100"
              onClick={() => {
                setOpenFilterMenu(false);
                setFormFiltros({
                  contrato: "",
                  papel: "",
                  statusUsuario: "",
                  tipoUsuario: "",
                });
              }}
              variant="secondary"
            >
              Cancelar
            </Button>
            <Button
              disabled={
                Object.entries(formFiltros).length === 0 ||
                !Object.entries(formFiltros).some(([, value]) => value)
              }
              className="w-100"
              onClick={() => {
                setFiltros({ ...formFiltros });
                setOpenFilterMenu(false);
              }}
            >
              Aplicar filtros
            </Button>
          </div>
        }
      >
        <FormFiltro
          formFiltros={formFiltros}
          onSetFormFiltros={handleChangeFormFiltros}
        />
      </Drawer>

      <Drawer
        open={openEditUser}
        onClose={handleCloseEditUser}
        title={"Editar usuário"}
        footer={
          <div className="d-flex gap-4 w-100">
            <Button
              className="w-100"
              onClick={handleCloseEditUser}
              variant="secondary"
            >
              Voltar
            </Button>
            <Button
              disabled={!isAlterations()}
              className="w-100"
              onClick={() => {
                setFiltros({ ...formFiltros });
                setOpenFilterMenu(false);
              }}
            >
              Salvar alterações
            </Button>
          </div>
        }
      >
        <EdicaoUsuario
          openModalInativar={() => {
            setUserToEffect(userEdit);
            setModalInativar(true);
          }}
        />
      </Drawer>
    </div>
  );
}
