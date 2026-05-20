/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useState } from "react";
import { useQueries } from "@tanstack/react-query";
import {
  getRoles,
  getUserTypes,
  getStatus,
  getContracts,
} from "../services/services";
import { capitalizeWord } from "../../../utils/textTransform";

const GestaoAcessoContext = createContext({
  rolesList: [],
  userTypesList: [],
  statusList: [],
  contractsList: [],
  userEdit: null,
  handleSelectUser: (user) => {
    console.log(user);
  },
  handleCloseUser: () => {},
  handleChangeUser: (event) => {
    console.log(event);
  },
  isAlterations: () => {},
});

export function GestaoAcessoProvider({ children }) {
  const [userEdit, setUserEdit] = useState(null);
  const [oldUser, setOldUser] = useState(null);

  const handleSelectUser = (user) => {
    setUserEdit(user);
    setOldUser(user);
  };

  const handleCloseUser = () => {
    setUserEdit(null);
  };

  const handleChangeUser = (event) => {
    const { name, value } = event.target;
    setUserEdit((prev) => ({ ...prev, [name]: value }));
  };

  const { rolesList, userTypesList, statusList, contractsList } = useQueries({
    queries: [
      {
        queryKey: ["roles"],
        queryFn: () => getRoles(),
      },
      {
        queryKey: ["userTypes"],
        queryFn: () => getUserTypes(),
      },
      {
        queryKey: ["status"],
        queryFn: () => getStatus(),
      },
      {
        queryKey: ["contracts"],
        queryFn: () => getContracts(),
      },
    ],
    combine: (results) => {
      if (!results.every((result) => result.status === "success")) {
        return {
          rolesList: [],
          userTypesList: [],
          statusList: [],
          contractsList: [],
        };
      }

      const [rolesData, userTypesData, statusData, contractsData] = results.map(
        (result) => result.data,
      );

      return {
        rolesList:
          rolesData?.map((value) => ({
            label: capitalizeWord(value),
            value: value,
          })) || [],
        userTypesList:
          userTypesData?.map((value) => ({
            label: capitalizeWord(value),
            value: value,
          })) || [],
        statusList:
          statusData?.map((value) => ({
            label: capitalizeWord(value),
            value: value,
          })) || [],
        contractsList:
          contractsData?.map((contract) => ({
            label: capitalizeWord(contract.nomeContrato),
            value: contract.numeroContrato,
          })) || [],
      };
    },
    staleTime: Infinity,
  });

  const isAlterations = () => {
    if (!userEdit || !oldUser) return false;

    const keys = Object.keys(userEdit);

    for (let i = 0; i < keys.length; i++) {
      const key = keys[i];
      if (userEdit[key] !== oldUser[key]) {
        return true;
      }
    }

    return false;
  };

  return (
    <GestaoAcessoContext.Provider
      value={{
        rolesList,
        userTypesList,
        statusList,
        contractsList,
        userEdit,
        handleSelectUser,
        handleCloseUser,
        handleChangeUser,
        isAlterations,
      }}
    >
      {children}
    </GestaoAcessoContext.Provider>
  );
}

export function useGestaoAcessoContext() {
  return useContext(GestaoAcessoContext);
}
