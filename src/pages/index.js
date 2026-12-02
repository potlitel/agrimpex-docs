import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import LucideIcon from '@site/src/components/icons/LucideIcon';
import HomepageFeatures from '@site/src/components/HomepageFeatures';
import styles from './index.module.css';

const CATEGORIES = [
  {
    label: 'Autenticación',
    icon: 'LogIn',
    to: '/docs/autenticacion/',
    description: 'Ingreso, claves y recuperación de acceso.',
  },
  {
    label: 'Administración',
    icon: 'ClipboardList',
    to: '/docs/administracion/',
    description: 'Usuarios, grupos y asistente inteligente.',
  },
  {
    label: 'Logística',
    icon: 'Truck',
    to: '/docs/logistica/',
    description: 'Importaciones, contenedores y entregas.',
  },
  {
    label: 'Nomenclaturas',
    icon: 'Boxes',
    to: '/docs/nomenclaturas/',
    description: 'Catálogos base y datos maestros.',
  },
  {
    label: 'Seguridad',
    icon: 'Shield',
    to: '/docs/seguridad/',
    description: 'Trazabilidad, documentos y avisos.',
  },
  {
    label: 'Reportes',
    icon: 'BarChart3',
    to: '/docs/reportes/',
    description: 'Consultas, indicadores y exportaciones.',
  },
  {
    label: 'Calidad',
    icon: 'Info',
    to: '/docs/calidad/',
    description: 'Permisos, preliberaciones y controles.',
  },
  {
    label: 'Configuración',
    icon: 'Settings2',
    to: '/docs/configuracion/',
    description: 'Parámetros, preferencias y sincronización.',
  },
  {
    label: 'Perfil',
    icon: 'UserRound',
    to: '/docs/perfil/',
    description: 'Datos personales y experiencia de usuario.',
  },
  {
    label: 'Acerca del Sistema',
    icon: 'BookOpen',
    to: '/docs/intro',
    description: 'Arquitectura, contacto y referencias legales.',
  },
];

const STEPS = [
  {
    icon: 'LogIn',
    title: 'Entra al sistema',
    text: 'Conoce el panel de acceso, la recuperación de clave y tus primeras acciones.',
    to: '/docs/autenticacion/login',
    cta: 'Ver acceso',
  },
  {
    icon: 'BookOpen',
    title: 'Recorre los módulos',
    text: 'Explora las diez áreas del manual con capturas reales de cada pantalla.',
    to: '/docs/intro',
    cta: 'Abrir el manual',
  },
  {
    icon: 'Search',
    title: 'Encuentra al instante',
    text: 'Pulsa Ctrl/Cmd+K o usa el botón Buscar para ir a cualquier página.',
    action: 'search',
    cta: 'Probar búsqueda',
  },
];

const WINDOW_MENU = ['Inicio', 'Autenticación', 'Logística', 'Reportes'];

function SearchAction({className, children}) {
  return (
    <button
      type="button"
      className={className}
      onClick={() =>
        window.dispatchEvent(new CustomEvent('ag:open-command-palette'))
      }>
      {children}
    </button>
  );
}

function HomepageHeader() {
  const {siteConfig} = useDocusaurusContext();

  return (
    <header className={styles.hero}>
      <div className={styles.heroGridPattern} aria-hidden="true" />
      <div className={styles.heroGlow} aria-hidden="true" />
      <div className="container">
        <div className={styles.heroGrid}>
          <div className={styles.heroContent}>
            <span className={styles.eyebrow}>
              <LucideIcon name="BookOpen" size={14} />
              Manual oficial · EICMA Soft
            </span>
            <Heading as="h1" className={styles.heroTitle}>
              Documentación de <span>Agrimpex</span>
            </Heading>
            <p className={styles.heroSubtitle}>
              {siteConfig.tagline}. Guías claras, capturas reales y respuestas
              rápidas para cada módulo del sistema.
            </p>
            <div className={styles.heroActions}>
              <Link
                className={clsx('button button--primary button--lg', styles.primaryButton)}
                to="/docs/intro">
                Empezar a explorar
              </Link>
              <SearchAction
                className={clsx('button button--outline button--lg', styles.searchButton)}>
                <LucideIcon name="Search" size={18} />
                Buscar
                <kbd className={styles.kbd}>Ctrl K</kbd>
              </SearchAction>
            </div>
            <div className={styles.heroMeta}>
              <span>10 módulos</span>
              <span aria-hidden="true">·</span>
              <span>113 pantallas documentadas</span>
              <span aria-hidden="true">·</span>
              <span>sin servicios externos</span>
            </div>
          </div>

          <div className={styles.heroVisual} aria-hidden="true">
            <div className={styles.window}>
              <div className={styles.windowBar}>
                <span className={styles.windowDots}>
                  <i />
                  <i />
                  <i />
                </span>
                <span>manual / inicio</span>
              </div>
              <div className={styles.windowBody}>
                <aside className={styles.windowSidebar}>
                  {WINDOW_MENU.map((item) => (
                    <span key={item} className={styles.windowMenuItem}>
                      <LucideIcon name={item === 'Inicio' ? 'BookOpen' : item === 'Autenticación' ? 'LogIn' : item === 'Logística' ? 'Truck' : 'BarChart3'} size={13} />
                      {item}
                    </span>
                  ))}
                </aside>
                <div className={styles.windowMain}>
                  <div className={styles.windowSearch}>
                    <LucideIcon name="Search" size={14} />
                    Buscar en el manual
                    <kbd>⌘K</kbd>
                  </div>
                  <div className={styles.windowCards}>
                    {['LogIn', 'Truck', 'BarChart3'].map((icon, index) => (
                      <div className={styles.windowCard} key={icon}>
                        <LucideIcon name={icon} size={18} />
                        <span />
                        <small>{['Acceso', 'Logística', 'Reportes'][index]}</small>
                      </div>
                    ))}
                  </div>
                  <div className={styles.windowLines}>
                    <span />
                    <span />
                    <span />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

function CategoryCard({label, icon, to, description}) {
  return (
    <Link className={styles.categoryCard} to={to}>
      <span className={styles.categoryIcon}>
        <LucideIcon name={icon} size={22} />
      </span>
      <span className={styles.categoryTitle}>{label}</span>
      <span className={styles.categoryText}>{description}</span>
      <span className={styles.categoryArrow} aria-hidden="true">
        <LucideIcon name="ArrowRight" size={16} />
      </span>
    </Link>
  );
}

function Steps() {
  return (
    <section className={styles.section} id="primeros-pasos">
      <div className="container">
        <div className={styles.sectionHeader}>
          <span className={styles.sectionKicker}>Primeros pasos</span>
          <Heading as="h2">Empieza en tres pasos</Heading>
          <p>De la pantalla de acceso a cualquier respuesta, sin perderte.</p>
        </div>
        <div className={styles.stepGrid}>
          {STEPS.map((step, index) => (
            <div className={styles.stepCard} key={step.title}>
              <span className={styles.stepNumber}>0{index + 1}</span>
              <span className={styles.stepIcon}>
                <LucideIcon name={step.icon} size={20} />
              </span>
              <Heading as="h3">{step.title}</Heading>
              <p>{step.text}</p>
              {step.action === 'search' ? (
                <SearchAction className={styles.stepLink}>
                  {step.cta} <span aria-hidden="true">→</span>
                </SearchAction>
              ) : (
                <Link className={styles.stepLink} to={step.to}>
                  {step.cta} <span aria-hidden="true">→</span>
                </Link>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FinalCta() {
  const {siteConfig} = useDocusaurusContext();
  const backofficeUrl =
    siteConfig.customFields?.backofficeUrl ?? 'https://agrimpex.eicma.cu';

  return (
    <section className={styles.ctaSection}>
      <div className="container">
        <div className={styles.ctaCard}>
          <div>
            <Heading as="h2">¿Todo listo para trabajar?</Heading>
            <p>
              Vuelve al sistema cuando lo necesites o sigue explorando el manual
              en cualquier momento.
            </p>
          </div>
          <div className={styles.ctaActions}>
            <a className={clsx('button button--secondary button--lg', styles.ctaButton)} href={backofficeUrl}>
              Volver al sistema
            </a>
            <Link className={clsx('button button--outline button--lg', styles.ctaGhost)} to="/docs/intro">
              Seguir leyendo
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  const {siteConfig} = useDocusaurusContext();

  return (
    <Layout
      title={`Manual de usuario | ${siteConfig.title}`}
      description="Documentación oficial de Agrimpex: guías, capturas reales y búsqueda global de los módulos del sistema.">
      <HomepageHeader />
      <main>
        <section className={styles.section} id="modulos">
          <div className="container">
            <div className={styles.sectionHeader}>
              <span className={styles.sectionKicker}>Explora por módulo</span>
              <Heading as="h2">Todo el manual, organizado</Heading>
              <p>Diez áreas con capturas reales y pasos accionables para cada pantalla.</p>
            </div>
            <div className={styles.categoryGrid}>
              {CATEGORIES.map((category) => (
                <CategoryCard key={category.label} {...category} />
              ))}
            </div>
          </div>
        </section>

        <Steps />
        <HomepageFeatures />
        <FinalCta />
      </main>
    </Layout>
  );
}
