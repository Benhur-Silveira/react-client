import { useState } from "react";
import { useGestaoAcessoContext } from "../context/useGestaoAcessoContext";
import { AutocompleteMultiselect } from "../../../components/ui/autocompleteMultiSelect/AutocompleteMultiSelect";

export function EdicaoContrato() {
  const { userEdit, contractsList } = useGestaoAcessoContext();
  const [contratos, setContratos] = useState([]);

  return (
    <div className="d-flex flex-column">
      <p>
        Selecione apenas o grupo de contrato e contratos que a pessoa deverá ter
        acesso.
      </p>

      <div className="d-flex flex-column gap-6">
        <AutocompleteMultiselect
          label="Grupos de Contratos"
          name="grupo_contratos"
          multSelection={true}
          iconLeft="search"
          value={contratos}
          onChange={setContratos}
          options={[
            {
              label: "IV TRANSPORTES E LOCAÇÕES LTDA - 733",
              value: 733,
            },
            {
              label: "A CASTING SERV EFETIVOS E TEMP - 1595",
              value: 734,
            },
            {
              label: "A GERADORA - 977",
              value: 735,
            },
            {
              label: "IV TRANSPORTES E LOCAÇÕES LTDA - 736",
              value: 736,
            },
            {
              label: "C LOGÍSTICA E SUPRIMENTOS - 817",
              value: 737,
            },
            {
              label: "Ambev - 8653",
              value: 738,
            },
          ]}
          placeholder="Selecione os grupos de contratos"
        />

        <AutocompleteMultiselect
          label="Contratos"
          name="contratos"
          multSelection={true}
          iconLeft="search"
          value={contratos}
          onChange={setContratos}
          options={contractsList}
          placeholder="Selecione os grupos de contratos"
        />
      </div>
    </div>
  );
}
