import { AutocompleteMultiselect } from "../../../../components/ui/autocompleteMultiSelect/AutocompleteMultiSelect";
import { ContainerInfo } from "../containerIfo/ContainerInfo";

export const Contrato = () => {
  return (
    <ContainerInfo className={"c-px-8 c-py-8 d-flex flex-column gap-6"}>
      <div className="d-flex flex-column gap-4">
        <h2 className="font-sans fw-700 line-height-150 c-f-size-18 text-dark">
          Contrato *
        </h2>
        <p className="font-sans fw-400 line-height-normal f-size-4 text-neutral m-0">
          Selecione o Grupo de Contratos ou o Contrato que o usuário deverá ter
          acesso.
        </p>
      </div>

      <div className="d-flex gap-6">
        <AutocompleteMultiselect
          label="Grupos de Contratos"
          name="grupo_contratos"
          multSelection={true}
          iconLeft="search"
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
        />
        <AutocompleteMultiselect
          label="Contratos"
          name="contratos"
          multSelection={true}
          options={[
            {
              label: "733",
              value: 733,
            },
            {
              label: "734",
              value: 734,
            },
            {
              label: "735",
              value: 735,
            },
            {
              label: "736",
              value: 736,
            },
            {
              label: "737",
              value: 737,
            },
            {
              label: "738",
              value: 738,
            },
          ]}
        />
      </div>
    </ContainerInfo>
  );
};
