import React from "react";
import "./link.scss";

/**
 * @typedef {Object} LinkProps
 * @property {string} href - URL para onde o link deve apontar.
 * @property {('secondary'|'tertiary')} variant - Variação do link.
 * @property {('small'|'large')} size - Variação do link.
 * @property {string} iconLeft - Ícone à esquerda do link.
 * @property {string} iconRight - Ícone à direita do link.
 * @property {React.ReactNode} children - Conteúdo do link.
 */

/**
 * @param {LinkProps} props - Propriedades do componente.
 * @returns {JSX.Element}
 */
export const Link = ({
  href,
  variant,
  size,
  className,
  iconLeft,
  iconRight,
  children,
  props,
}) => {
  const classNames = ["un-link", className].join(" ");

  return (
    <a
      tabIndex={0}
      data-variant={variant}
      data-size={size}
      href={href}
      className={classNames}
      {...props}
    >
      {iconLeft && (
        <span className="material-symbols-outlined">{iconLeft}</span>
      )}
      {children}
      {iconRight && (
        <span className="material-symbols-outlined">{iconRight}</span>
      )}
    </a>
  );
};
