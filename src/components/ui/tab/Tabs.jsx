import { useState, useRef, useId } from "react";
import "./tabs.scss";

/**
 * Tabs component.
 *
 * @param {object} props
 * @param {Array<{label: string, content: JSX.Element}>} [props.tabs=[]] - Array de abas com label e conteúdo.
 * @param {number} [props.defaultIndex=0] - Índice da aba ativa por padrão.
 * @param {function(number): void} [props.onChange] - Callback chamado quando a aba ativa muda, recebendo o novo índice.
 *
 * @returns {JSX.Element}
 */
export default function Tabs({ tabs = [], defaultIndex = 0, onChange }) {
  const [active, setActive] = useState(defaultIndex);
  const tabRefs = useRef([]);
  const uid = useId();

  function handleSelect(index) {
    setActive(index);
    onChange?.(index);
  }

  function handleKeyDown(e, index) {
    const last = tabs.length - 1;
    const map = {
      ArrowRight: index === last ? 0 : index + 1,
      ArrowLeft: index === 0 ? last : index - 1,
      Home: 0,
      End: last,
    };

    if (e.key in map) {
      e.preventDefault();
      const next = map[e.key];
      handleSelect(next);
      tabRefs.current[next]?.focus();
    }
  }

  const tabId = (i) => `${uid}-tab-${i}`;
  const panelId = (i) => `${uid}-panel-${i}`;

  return (
    <div className="tabs ">
      {/* tablist precisa de aria-label para descrever o grupo ao leitor de tela */}
      <div className="tabs__nav" role="tablist" aria-label="Navegação por abas">
        {tabs.map((tab, i) => (
          <button
            key={i}
            ref={(el) => (tabRefs.current[i] = el)}
            role="tab"
            id={tabId(i)}
            aria-selected={active === i}
            aria-controls={panelId(i)}
            /* Roving tabindex: só a aba ativa entra no fluxo de Tab do teclado */
            className={`tabs__tab${active === i ? " tabs__tab--active" : ""} w-100`}
            onClick={() => handleSelect(i)}
            onKeyDown={(e) => handleKeyDown(e, i)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {tabs.map((tab, i) => (
        <div
          key={i}
          role="tabpanel"
          id={panelId(i)}
          aria-labelledby={tabId(i)}
          /* aria-hidden impede leitores de tela de ler painéis fora de foco */
          aria-hidden={active !== i}
          /* tabIndex=0 permite o painel em si receber foco via Tab após a aba */
          tabIndex={active === i ? 0 : undefined}
          className={`tabs__panel${active === i ? " tabs__panel--active" : ""}`}
        >
          {tab.content}
        </div>
      ))}
    </div>
  );
}
