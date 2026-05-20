import { GestaoUsuarios } from "./Gestaousuarios";
import { GestaoAcessoProvider } from "./context/useGestaoAcessoContext";

export const AppGestaoUsuarios = () => {
  return (
    <GestaoAcessoProvider>
      <GestaoUsuarios />
    </GestaoAcessoProvider>
  );
};
