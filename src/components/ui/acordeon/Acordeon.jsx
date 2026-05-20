import { useState, useRef, useEffect, useId } from "react";
import "./acordeon.scss";

/**
 * Acordeon component.
 *
 * @param {object} props
 * @param {JSX.Element | string | import("react").ReactNode} props.header - Conteúdo do cabeçalho clicável do acordeão.
 * @param {JSX.Element | string | import("react").ReactNode | function(boolean): JSX.Element} props.children - Conteúdo exibido dentro do acordeão; pode ser um nó React ou uma função que recebe o estado `isOpen`.
 *
 * @returns {JSX.Element}
 */
export const Acordeon = ({ header, children }) => {
  const [isOpen, setIsOpen] = useState(false);
  const contentRef = useRef(null);
  const headerId = useId();
  const contentId = useId();

  useEffect(() => {
    const content = contentRef.current;
    if (!content) return;

    if (isOpen) {
      const fullHeight = content.scrollHeight;
      content.style.height = `${fullHeight}px`;
      content.style.opacity = "1";
    } else {
      const fullHeight = content.scrollHeight;
      content.style.height = `${fullHeight}px`;
      requestAnimationFrame(() => {
        content.style.height = "0px";
        content.style.opacity = "0";
      });
    }
  }, [isOpen, children]);

  const handleTransitionEnd = () => {
    if (isOpen && contentRef.current) {
      contentRef.current.style.height = "auto";
    }
  };

  return (
    <div className="un-acordeon w-100 gap-4 d-flex flex-column">
      <button
        id={headerId}
        type="button"
        className="acordeon-summary d-flex align-items-center w-100"
        aria-expanded={isOpen}
        aria-controls={contentId}
        onClick={() => setIsOpen((prev) => !prev)}
      >
        <div className="flex-grow-1">{header}</div>
        <span
          aria-hidden="true"
          className={`icon-arrow material-symbols-rounded d-flex justify-content-end ml-3 ${
            isOpen ? "is-open" : ""
          }`}
        >
          expand_less
        </span>
      </button>

      <div
        ref={contentRef}
        id={contentId}
        role="region"
        aria-labelledby={headerId}
        className="acordeon-content"
        onTransitionEnd={handleTransitionEnd}
        style={{ height: "0px", opacity: 0 }}
      >
        {children instanceof Function ? children(isOpen) : children}
      </div>
    </div>
  );
};
