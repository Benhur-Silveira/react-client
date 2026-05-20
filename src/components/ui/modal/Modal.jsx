/* eslint-disable react-hooks/refs */
import React, { useState, useEffect, useRef, useCallback, useId } from "react";
import { createPortal } from "react-dom";

import "./modal.scss";
import { css } from "../../../utils/css";

function usePortalContainer() {
  const containerRef = useRef(null);

  if (!containerRef.current && typeof document !== "undefined") {
    const el = document.createElement("div");
    el.setAttribute("data-un-modal-portal", "");
    containerRef.current = el;
  }

  useEffect(() => {
    const el = containerRef.current;
    document.body.appendChild(el);
    return () => {
      if (el.parentNode === document.body) document.body.removeChild(el);
    };
  }, []);

  return containerRef.current;
}

const FOCUSABLE =
  "a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), " +
  'textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

function trapFocus(panelEl, e) {
  if (e.key !== "Tab") return;
  const nodes = Array.from(panelEl.querySelectorAll(FOCUSABLE)).filter(
    (n) => n.offsetParent !== null,
  );
  if (!nodes.length) return;
  const first = nodes[0];
  const last = nodes[nodes.length - 1];
  if (e.shiftKey) {
    if (document.activeElement === first) {
      e.preventDefault();
      last.focus();
    }
  } else {
    if (document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }
}

function ModalButton({
  variant = "cancel",
  size = "md",
  fullWidth = false,
  children,
  className = "",
  ...props
}) {
  const cls = [
    "un-modal__btn",
    `un-modal__btn--${variant}`,
    `un-modal__btn--${size}`,
    fullWidth ? "un-modal__btn--full" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <button type="button" className={cls} {...props}>
      {children}
    </button>
  );
}

function ModalFooter({ actions = [], children }) {
  if (!actions.length && !children) return null;

  const startActions = actions.filter((a) => a.align === "start");
  const endActions = actions.filter((a) => a.align !== "start");

  return (
    <div className="un-modal__footer">
      {children ?? (
        <>
          {startActions.length > 0 && (
            <div className="un-modal__footer-start">
              {startActions.map(
                ({ label, variant, size, fullWidth, onClick, disabled }, i) => (
                  <ModalButton
                    key={i}
                    variant={variant}
                    size={size}
                    fullWidth={fullWidth}
                    onClick={onClick}
                    disabled={disabled}
                  >
                    {label}
                  </ModalButton>
                ),
              )}
            </div>
          )}
          <div className="un-modal__footer-end">
            {endActions.map(
              ({ label, variant, size, fullWidth, onClick, disabled }, i) => (
                <ModalButton
                  key={i}
                  variant={variant}
                  size={size}
                  fullWidth={fullWidth}
                  onClick={onClick}
                  disabled={disabled}
                >
                  {label}
                </ModalButton>
              ),
            )}
          </div>
        </>
      )}
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Modal — main component
// ─────────────────────────────────────────────────────────────────────────────

/**
 * @typedef {Object} ModalActionDescriptor
 * @property {string} label - Texto do botão.
 * @property {"primary" | "secondary" | "cancel" | "ghost" | "danger" | "danger-outline"} [variant] - Estilo visual do botão.
 * @property {"sm" | "md" | "lg"} [size] - Tamanho do botão.
 * @property {() => void} onClick - Função disparada ao clicar no botão.
 * @property {"start" | "end"} [align] - Alinhamento do botão no rodapé (end é o padrão).
 * @property {boolean} [fullWidth] - Se verdadeiro, o botão ocupa toda a largura disponível.
 * @property {boolean} [disabled] - Desabilita o botão.
 */

/**
 * Componente de Modal acessível e focado na usabilidade.
 *
 * Renderiza o modal fora da hierarquia atual do DOM através de Portals,
 * garantindo sobreposição correta e evitando problemas de z-index.
 * Suporta Focus Trap e navegação via teclado.
 *
 * @param {Object} props - Propriedades do componente.
 * @param {boolean} props.open - Controla se o modal está visível.
 * @param {() => void} props.onClose - Função chamada para fechar o modal.
 * @param {string} [props.title] - Título exibido no cabeçalho.
 * @param {string} [props.subtitle] - Subtítulo exibido logo abaixo do título.
 * @param {"sm" | "md" | "lg" | "xl"} [props.size="md"] - Tamanho da largura do modal.
 * @param {boolean} [props.closeOnOverlay=true] - Se verdadeiro, fecha o modal ao clicar fora dele (no fundo escuro).
 * @param {boolean} [props.showClose=true] - Exibe ou oculta o botão "X" de fechamento.
 * @param {string} [props.closeLabel="Fechar"] - Rótulo de acessibilidade (aria-label) do botão de fechamento.
 * @param {React.ReactNode} [props.children] - Conteúdo principal exibido no corpo do modal.
 * @param {React.ReactNode} [props.footer] - Conteúdo customizado para o rodapé. Se fornecido, ignora a prop `actions`.
 * @param {ModalActionDescriptor[]} [props.actions] - Lista de ações dinâmicas para renderização automática de botões no rodapé.
 */
export function Modal({
  open,
  onClose,
  title,
  subtitle,
  size = "md",
  closeOnOverlay = true,
  showClose = true,
  closeLabel = "Fechar",
  children,
  footer,
  actions,
  className = "",
}) {
  const uid = useId();
  const titleId = `un-modal-title-${uid}`;
  const panelRef = useRef(null);
  const prevFocus = useRef(null);
  const portal = usePortalContainer();

  const [state, setState] = useState(open ? "open" : "closed");

  useEffect(() => {
    if (open) {
      setState("open");
    } else if (state === "open") {
      setState("closing");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  const handleAnimationEnd = (e) => {
    if (e.target !== panelRef.current) return;
    if (state === "closing") setState("closed");
  };

  // Focus management
  useEffect(() => {
    if (state === "open") {
      prevFocus.current = document.activeElement;
      requestAnimationFrame(() => {
        const first = panelRef.current?.querySelector(FOCUSABLE);
        (first ?? panelRef.current)?.focus();
      });
    } else if (state === "closed") {
      prevFocus.current?.focus?.();
    }
  }, [state]);

  // Keyboard
  const handleKeyDown = useCallback(
    (e) => {
      if (e.key === "Escape") {
        e.stopPropagation();
        onClose?.();
      } else trapFocus(panelRef.current, e);
    },
    [onClose],
  );

  // Scroll lock
  useEffect(() => {
    if (state === "open") {
      const prev = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = prev;
      };
    }
  }, [state]);

  // Nothing to render while closed — portal container stays in DOM
  // but its contents are empty, so no visual or a11y impact.
  if (state === "closed" || !portal) return null;

  // Footer resolution: raw JSX > actions array > nothing
  const footerNode = footer ? (
    <div className="un-modal__footer">{footer}</div>
  ) : actions?.length ? (
    <ModalFooter actions={actions} />
  ) : null;

  const classNames = ["un-modal", `un-modal--${size}`, className].join(" ");

  return createPortal(
    <div
      className="un-modal-overlay"
      data-state={state}
      // overlay itself is presentational; dialog panel carries the a11y role
      aria-hidden="false"
      onClick={closeOnOverlay ? onClose : undefined}
    >
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        data-state={state}
        {...css(classNames)}
        tabIndex={-1}
        onKeyDown={handleKeyDown}
        onAnimationEnd={handleAnimationEnd}
        // Prevent overlay click from firing when clicking inside the panel
        onClick={(e) => e.stopPropagation()}
      >
        {showClose && (
          <button
            type="button"
            className="un-modal__close"
            aria-label={closeLabel}
            onClick={onClose}
          >
            <svg
              aria-hidden="true"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        )}

        {(title || subtitle) && (
          <div className="un-modal__header">
            {title && (
              <h2 id={titleId} className="un-modal__title">
                {title}
              </h2>
            )}
            {subtitle && <p className="un-modal__subtitle">{subtitle}</p>}
          </div>
        )}

        {children && <div className="un-modal__body">{children}</div>}

        {footerNode}
      </div>
    </div>,
    portal,
  );
}

Modal.Button = ModalButton;
Modal.Footer = ModalFooter;
