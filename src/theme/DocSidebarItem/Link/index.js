import clsx from 'clsx';
import {ThemeClassNames} from '@docusaurus/theme-common';
import {isActiveSidebarItem} from '@docusaurus/plugin-content-docs/client';
import Link from '@docusaurus/Link';
import isInternalUrl from '@docusaurus/isInternalUrl';
import IconExternalLink from '@theme/Icon/ExternalLink';
import LucideIcon from '@site/src/components/icons/LucideIcon';

const DOC_ICON_RULES = [
  [/^autenticacion\/(login|recuperar-clave|nueva-clave)/, 'KeyRound'],
  [/^autenticacion/, 'LogIn'],
  [/usuarios|grupos/, 'Users'],
  [/^administracion/, 'ClipboardList'],
  [/contenedores|inbonds|entregas|importacion|fletes|desaduanes/, 'Package'],
  [/^logistica/, 'Truck'],
  [/^nomenclaturas/, 'Box'],
  [/^seguridad/, 'Shield'],
  [/^reportes/, 'BarChart3'],
  [/^calidad/, 'ClipboardCheck'],
  [/^configuracion/, 'Settings2'],
  [/^perfil/, 'UserRound'],
  [/^intro|^core/, 'BookOpen'],
];

function getDocIcon(item) {
  const key = item.docId ?? item.href ?? '';
  const rule = DOC_ICON_RULES.find(([pattern]) => pattern.test(key));
  return rule ? rule[1] : 'FileText';
}

export default function DocSidebarItemLink({
  item,
  onItemClick,
  activePath,
  level,
  index,
  ...props
}) {
  const {href, label, className, autoAddBaseUrl} = item;
  const isActive = isActiveSidebarItem(item, activePath);
  const isInternalLink = isInternalUrl(href);
  const showIcon = level > 1;

  return (
    <li
      className={clsx(
        ThemeClassNames.docs.docSidebarItemLink,
        ThemeClassNames.docs.docSidebarItemLinkLevel(level),
        'menu__list-item',
        className,
      )}
      key={label}>
      <Link
        className={clsx(
          'menu__link',
          !isInternalLink && 'menuExternalLink',
          showIcon && 'ag-sidebar-link',
          {
            'menu__link--active': isActive,
          },
        )}
        autoAddBaseUrl={autoAddBaseUrl}
        aria-current={isActive ? 'page' : undefined}
        to={href}
        {...(isInternalLink && {
          onClick: onItemClick ? () => onItemClick(item) : undefined,
        })}
        {...props}>
        {showIcon && (
          <span className="ag-sidebar-link-icon" aria-hidden="true">
            <LucideIcon name={getDocIcon(item)} size={15} />
          </span>
        )}
        <span className="ag-sidebar-link-label">{label}</span>
        {!isInternalLink && <IconExternalLink />}
      </Link>
    </li>
  );
}
