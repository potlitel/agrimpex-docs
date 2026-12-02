import Heading from '@theme/Heading';
import LucideIcon from '@site/src/components/icons/LucideIcon';
import styles from './styles.module.css';

const FEATURES = [
  {
    icon: 'Search',
    title: 'Búsqueda instantánea',
    description:
      'Abre el palette con Ctrl/Cmd+K o desde la cabecera y salta a cualquier página del manual.',
    tag: 'Teclado',
  },
  {
    icon: 'BookOpen',
    title: '113 pantallas',
    description:
      'Cada módulo incluye capturas reales, rutas y acciones para que sepas dónde estar.',
    tag: 'Cobertura',
  },
  {
    icon: 'Settings2',
    title: 'Claro y oscuro',
    description:
      'La misma lectura cómoda en ambos temas, con contraste reforzado en tablas y código.',
    tag: 'Temas',
  },
  {
    icon: 'Shield',
    title: 'Sin servicios externos',
    description:
      'Índice local y SVG inline: el manual funciona sin Algolia ni dependencias adicionales.',
    tag: 'Ligero',
  },
];

export default function HomepageFeatures() {
  return (
    <section className={styles.features}>
      <div className="container">
        <div className={styles.header}>
          <span className={styles.kicker}>Pensado para el día a día</span>
          <Heading as="h2">Pequeños detalles, gran diferencia</Heading>
          <p>
            Una documentación que se navega tan rápido como el sistema que
            explica.
          </p>
        </div>
        <div className={styles.grid}>
          {FEATURES.map((feature) => (
            <article className={styles.feature} key={feature.title}>
              <div className={styles.icon}>
                <LucideIcon name={feature.icon} size={20} />
              </div>
              <span className={styles.tag}>{feature.tag}</span>
              <Heading as="h3">{feature.title}</Heading>
              <p>{feature.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
