import React, { useState, useEffect, useRef, useCallback, useId } from "react";
import "./drawer.scss";

// ─────────────────────────────────────────────────────────────────────────────
// Focus trap
// ─────────────────────────────────────────────────────────────────────────────
const FOCUSABLE =
  "a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), " +
  'textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

function trapFocus(panelEl, e) {
  const nodes = Array.from(panelEl.querySelectorAll(FOCUSABLE));
  if (!nodes.length) return;
  const first = nodes[0];
  const last = nodes[nodes.length - 1];
  if (e.key !== "Tab") return;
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

// ─────────────────────────────────────────────────────────────────────────────
// Drawer.Button — standalone button, also used inside Drawer.Footer
// ─────────────────────────────────────────────────────────────────────────────

/**
 * @param {"primary"|"secondary"|"cancel"|"danger"|"ghost"} variant
 * @param {"sm"|"md"|"lg"} size
 * @param {boolean} fullWidth
 */
function DrawerButton({
  variant = "secondary",
  size = "md",
  fullWidth = false,
  children,
  className = "",
  ...props
}) {
  const cls = [
    "un-drawer__btn",
    `un-drawer__btn--${variant}`,
    `un-drawer__btn--${size}`,
    fullWidth ? "un-drawer__btn--full" : "",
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

function DrawerFooter({ actions = [], children }) {
  if (!actions.length && !children) return null;

  const startActions = actions.filter((a) => a.align === "start");
  const endActions = actions.filter((a) => a.align !== "start");

  return (
    <footer className="un-drawer__footer">
      {/* Custom JSX slot takes full control */}
      {children ?? (
        <>
          {startActions.length > 0 && (
            <div className="un-drawer__footer-start">
              {startActions.map(
                ({ label, variant, fullWidth, onClick, disabled, icon }, i) => (
                  <DrawerButton
                    key={i}
                    variant={variant}
                    fullWidth={fullWidth}
                    onClick={onClick}
                    disabled={disabled}
                  >
                    {icon && (
                      <span className="un-drawer__btn-icon" aria-hidden="true">
                        {icon}
                      </span>
                    )}
                    {label}
                  </DrawerButton>
                ),
              )}
            </div>
          )}
          <div className="un-drawer__footer-end">
            {endActions.map(
              ({ label, variant, fullWidth, onClick, disabled, icon }, i) => (
                <DrawerButton
                  key={i}
                  variant={variant}
                  fullWidth={fullWidth}
                  onClick={onClick}
                  disabled={disabled}
                >
                  {icon && (
                    <span className="un-drawer__btn-icon" aria-hidden="true">
                      {icon}
                    </span>
                  )}
                  {label}
                </DrawerButton>
              ),
            )}
          </div>
        </>
      )}
    </footer>
  );
}

/**
 * @typedef {Object} ActionDescriptor
 * @property {string} label - Texto do botão.
 * @property {"primary" | "secondary" | "cancel" | "danger" | "ghost"} [variant] - Estilo visual do botão.
 * @property {() => void} [onClick] - Função disparada ao clicar.
 * @property {"start" | "end"} [align] - Alinhamento do botão no rodapé (end é o padrão).
 * @property {boolean} [fullWidth] - Se verdadeiro, o botão ocupa toda a largura disponível.
 * @property {boolean} [disabled] - Desabilita o botão.
 * @property {React.ReactNode} [icon] - Ícone exibido ao lado do texto.
 */

/**
 * Componente de Drawer (painel lateral) acessível e animado.
 *
 * Oferece suporte a Focus Trap (mantém o foco dentro do painel), fechamento por tecla ESC,
 * bloqueio de scroll do body e animações de entrada/saída.
 *
 * @param {Object} props - Propriedades do componente.
 * @param {boolean} props.open - Controla se o drawer está visível.
 * @param {() => void} props.onClose - Função chamada para fechar o drawer (clique no overlay, X ou ESC).
 * @param {string} props.title - Título exibido no cabeçalho (utilizado também para acessibilidade via aria-labelledby).
 * @param {React.ReactNode} props.children - Conteúdo principal exibido no corpo do drawer.
 * @param {React.ReactNode} [props.footer] - Conteúdo customizado para o rodapé. Se fornecido, ignora a prop `actions`.
 * @param {ActionDescriptor[]} [props.actions] - Lista de ações para gerar automaticamente botões no rodapé.
 * @param {string} [props.closeLabel="Fechar drawer"] - Rótulo de acessibilidade para o botão de fechar.
 */
export function Drawer({
  open,
  onClose,
  title,
  children,
  footer,
  actions,
  closeLabel = "Fechar drawer",
}) {
  const uid = useId();
  const titleId = `un-drawer-title-${uid}`;
  const panelRef = useRef(null);
  const previousFocus = useRef(null);

  const [state, setState] = useState(open ? "open" : "closed");

  useEffect(() => {
    if (open) {
      setState("open");
    } else if (state === "open") {
      setState("closing");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  const handleAnimationEnd = () => {
    if (state === "closing") setState("closed");
  };

  useEffect(() => {
    if (state === "open") {
      previousFocus.current = document.activeElement;
      requestAnimationFrame(() => {
        const first = panelRef.current?.querySelector(FOCUSABLE);
        (first ?? panelRef.current)?.focus();
      });
    } else if (state === "closed") {
      previousFocus.current?.focus?.();
    }
  }, [state]);

  const handleKeyDown = useCallback(
    (e) => {
      if (e.key === "Escape") {
        e.stopPropagation();
        onClose?.();
      } else trapFocus(panelRef.current, e);
    },
    [onClose],
  );

  useEffect(() => {
    if (state === "open") {
      const prev = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = prev;
      };
    }
  }, [state]);

  if (state === "closed") return null;

  const footerContent = footer ? (
    <footer className="un-drawer__footer">{footer}</footer>
  ) : actions?.length ? (
    <DrawerFooter actions={actions} />
  ) : null;

  return (
    <>
      <div
        className="un-drawer-overlay"
        data-state={state}
        aria-hidden="true"
        onClick={onClose}
        onAnimationEnd={handleAnimationEnd}
      />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        data-state={state}
        className="un-drawer"
        tabIndex={-1}
        onKeyDown={handleKeyDown}
        onAnimationEnd={handleAnimationEnd}
      >
        <header className="un-drawer__header">
          <div className="un-drawer__title-group">
            <h2 id={titleId} className="un-drawer__title">
              {title}
            </h2>
          </div>
          <button
            type="button"
            className="un-drawer__close"
            aria-label={closeLabel}
            onClick={onClose}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
            >
              <mask
                id="mask0_2824_613"
                style={{
                  maskType: "alpha",
                }}
                maskUnits="userSpaceOnUse"
                x="1"
                y="1"
                width="14"
                height="14"
              >
                <path
                  d="M9.28797 7.90008L14.4942 2.69383C15.4192 1.76883 14.0317 0.378208 13.1067 1.30633L7.90047 6.51258L2.69422 1.30633C1.76922 0.378208 0.378597 1.76883 1.30672 2.69383L6.51297 7.90008L1.30672 13.1063C0.378597 14.0345 1.7661 15.422 2.69422 14.4938L7.90047 9.28758L13.1067 14.4938C14.0348 15.422 15.4223 14.0345 14.4942 13.1063L9.28797 7.90008Z"
                  fill="#6B6C7E"
                />
              </mask>
              <g mask="url(#mask0_2824_613)">
                <rect width="16" height="16" fill="#6B6C7E" />
              </g>
            </svg>
          </button>
        </header>

        <div className="un-drawer__body">{children}</div>

        {footerContent}
      </div>
    </>
  );
}

Drawer.Button = DrawerButton;
Drawer.Footer = DrawerFooter;
