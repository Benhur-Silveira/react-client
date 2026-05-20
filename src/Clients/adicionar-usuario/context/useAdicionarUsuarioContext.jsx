import { createContext, useContext, useState } from "react";

const AdicionarUsuarioContextContext = createContext(undefined);

const AdicionarUsuarioContextProvider = ({ children }) => {
  const [state, setState] = useState();

  return (
    <AdicionarUsuarioContextContext.Provider value={{ state, setState }}>
      {children}
    </AdicionarUsuarioContextContext.Provider>
  );
};

const useAdicionarUsuarioContext = () => {
  const context = useContext(AdicionarUsuarioContextContext);
  if (!context) {
    throw new Error(
      "useAdicionarUsuarioContext deve ser usado dentro de um AdicionarUsuarioContextProvider",
    );
  }
  return context;
};

// eslint-disable-next-line react-refresh/only-export-components
export { AdicionarUsuarioContextProvider, useAdicionarUsuarioContext };
