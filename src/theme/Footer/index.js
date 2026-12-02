import React from 'react';
import Link from '@docusaurus/Link';
import {useThemeConfig} from '@docusaurus/theme-common';
import {useBaseUrlUtils} from '@docusaurus/useBaseUrl';
import LucideIcon from '@site/src/components/icons/LucideIcon';

const LINK_ICONS = {
  GitLab: 'Gitlab',
  'EICMA Soft': 'ExternalLink',
  'Volver al sistema': 'ExternalLink',
  'Buscar en el manual': 'Search',
};

const SOCIAL_LINKS = [
  {
    label: 'GitLab',
    href: 'https://gitlab.eicma.cu/eicma/agrimpex',
    icon: 'Gitlab',
  },
  {
    label: 'Correo de contacto',
    href: 'mailto:contacto@agrimpex.cu',
    icon: 'Mail',
  },
];

function FooterLink({item}) {
  const icon = LINK_ICONS[item.label];
  const content = (
    <>
      {icon ? (
        <LucideIcon
          name={icon}
          size={15}
          className="ag-footer__link-icon"
        />
      ) : null}
      <span>{item.label}</span>
    </>
  );

  if (item.to) {
    return (
      <Link className="ag-footer__link" to={item.to}>
        {content}
      </Link>
    );
  }

  return (
    <a
      className="ag-footer__link"
      href={item.href}
      target={item.target ?? '_blank'}
      rel="noopener noreferrer">
      {content}
    </a>
  );
}

function FooterColumn({column}) {
  return (
    <div className="ag-footer__col">
      <h2 className="ag-footer__title">{column.title}</h2>
      <ul className="ag-footer__list">
        {column.items.map((item) => (
          <li key={item.label}>
            <FooterLink item={item} />
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Footer() {
  const {footer} = useThemeConfig();
  const {withBaseUrl} = useBaseUrlUtils();

  if (!footer) {
    return null;
  }

  const {copyright, links = [], logo} = footer;
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    window.scrollTo({top: 0, behavior: reduceMotion ? 'auto' : 'smooth'});
  };

  return (
    <footer className="footer ag-footer">
      <div className="container">
        <div className="ag-footer__grid">
          <div className="ag-footer__brand">
            {logo ? (
              <Link className="ag-footer__brand-link" to={logo.href ?? '/'}>
                <img
                  className="ag-footer__logo"
                  src={withBaseUrl(logo.src)}
                  alt={logo.alt ?? 'Agrimpex Caribe'}
                  width="332"
                  height="236"
                />
                <span className="ag-footer__brand-text">
                  <strong>Agrimpex Caribe</strong>
                  <small>Manual de Usuario · Gestión de Importaciones</small>
                </span>
              </Link>
            ) : null}

            <div className="ag-footer__social" aria-label="Redes y contacto">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.label}
                  className="ag-footer__social-link"
                  href={social.href}
                  target={social.href.startsWith('mailto:') ? undefined : '_blank'}
                  rel={
                    social.href.startsWith('mailto:')
                      ? undefined
                      : 'noopener noreferrer'
                  }
                  aria-label={social.label}
                  title={social.label}>
                  <LucideIcon name={social.icon} size={18} />
                </a>
              ))}
            </div>
          </div>

          <nav className="ag-footer__links" aria-label="Enlaces del pie de página">
            {links.map((column) => (
              <FooterColumn key={column.title} column={column} />
            ))}
          </nav>
        </div>

        <div className="ag-footer__bottom">
          <p className="ag-footer__copyright">
            {copyright ??
              `Copyright © ${currentYear} EICMA Soft. Sistema Agrimpex - Gestión de Importaciones.`}
          </p>
          <button
            type="button"
            className="ag-footer__top"
            onClick={scrollToTop}
            aria-label="Volver arriba">
            <LucideIcon name="ArrowUp" size={16} />
            <span>Volver arriba</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
