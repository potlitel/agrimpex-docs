# Design

## Context

Ver `proposal.md` — Why. El panel vive en `src/components/DocsAssistant/DocsAssistant.js` y se monta condicionalmente con `{open && (...)}` dentro de `.ag-assistant-root`, un contenedor `position: fixed` en la esquina inferior derecha. Hoy `src/css/docs-assistant.css` aplica una entrada de 200 ms al panel y otra a la burbuja, pero el cierre desmonta el nodo de inmediato, por lo que no existe salida animada. La burbuja y el panel comparten el mismo contenedor, así que el origen natural de la animación es la esquina inferior derecha.

## Goals / Non-Goals

**Goals:**

- Dar una apertura y un cierre perceptibles, coordinados y coherentes con la identidad azul del manual.
- Mantener el cierre animado sin bloquear foco, teclado, clic fuera ni la página de fondo.
- Respetar `prefers-reduced-motion` sin lógica duplicada.
- Evitar dependencias nuevas y mantener el coste de animación en transformaciones y opacidad.

**Non-Goals:**

- Convertir el panel en un `<dialog>` modal nativo, añadir backdrop de página o cambiar el modelo de foco existente.
- Animar la búsqueda, los mensajes individuales al llegar ni el indicador de escritura (ya tienen su propio tratamiento).
- Añadir View Transitions, Web Animations API o una librería de animación.
- Cambiar el diseño visual, el contenido, las rutas o el empaquetado.

## Decisions

### 1. Máquina de estados `open` + `closing` en React

El panel se mantiene montado mientras dura la salida:

```text
closed --abrir--> open --cerrar--> closing --animationend--> closed
                         ^            |
                         +--abrir-----+
```

- `mounted = open || closing`.
- Al cerrar se pone `open=false` y `closing=true`; el panel conserva el nodo y reproduce la salida.
- Al terminar la animación (o un temporizador de respaldo) se pone `closing=false` y el nodo se desmonta.
- Al reabrir durante el cierre se limpia el temporizador, `closing=false` y `open=true`; el cambio de clase reinicia la entrada sin duplicar el panel.

Alternativa descartada: desmontar inmediatamente y usar `@starting-style`/`display` discretos. Es elegante, pero el soporte de transiciones discretas de `display` es irregular (Firefox) y el proyecto ya tiene una máquina de estados simple; los keyframes con `animationend` funcionan en todos los navegadores objetivo.

### 2. Animaciones CSS declarativas por clase

Se añaden dos clases, `ag-assistant-panel--open` y `ag-assistant-panel--closing`, con keyframes independientes:

- Entrada (~320 ms): opacidad 0→1, `translate3d(12px, 24px, 0)`, escala 0.86→1.015→1 y `transform-origin: bottom right`. La curva `cubic-bezier(0.22, 1.35, 0.36, 1)` aporta el rebote sin keyframes adicionales.
- Salida (~180 ms): opacidad 1→0, `translate3d(8px, 16px, 0)` y escala 1→0.9, con una curva de aceleración más seca para que el cierre se sienta inmediato.

Solo se animan `transform` y `opacity` (propiedades de compositor). `will-change` se limita a las clases de animación y no se deja de forma permanente.

Alternativa descartada: Web Animations API. Obligaría a duplicar duraciones y curvas en JavaScript, y perdería la media query de movimiento reducido como única fuente de verdad.

### 3. Contenido interno escalonado

Cabecera, mensajes y formulario reciben una entrada corta con retardos de 0/60/120 ms cuando el panel tiene la clase `--open`. El objetivo es que la apertura no se perciba como un bloque rígido. Los retardos se mantienen por debajo de 150 ms para no retrasar la lectura ni la interacción, y se anulan con movimiento reducido.

### 4. Burbuja como disparador animado

- La burbuja recibe una clase `--open` que dispara un pulso de escala (`1 → 0.94 → 1.03 → 1`) y un anillo expansivo con un pseudo-elemento (`transform` + `opacity`, sin afectar al layout).
- El icono se envuelve en un `<span>` con `key={open ? 'close' : 'open'}` para que React lo remonte y reproduzca un cruce girado entre `MessageCircle` y `X`.
- El icono y la etiqueta se mantienen dentro del botón existente; no cambia el área táctil ni el `aria-label`.

### 5. Cierre accesible

Durante `closing`:

- El panel recibe `inert` y `aria-hidden="true"`, y CSS le aplica `pointer-events: none`.
- El foco se devuelve inmediatamente al elemento que abrió el asistente (o a la burbuja si no existe), sin esperar a que termine la animación.
- Se conserva `role="dialog"` y `aria-modal="true"` mientras está abierto; el panel deja de ser anunciado en cuanto empieza a cerrarse.
- El manejador de `animationend` comprueba `event.target === event.currentTarget` y que el panel esté en estado `closing`, porque los eventos de animación de los hijos burbujean y el minificador de CSS renombra los keyframes en producción.
- Un temporizador de respaldo (~500 ms) desmonta el panel si `animationend` no llega (por ejemplo, si una extensión o el navegador cancela la animación). La operación de cierre es idempotente.

Se mantiene el cierre por Escape, por clic fuera y por el botón de cerrar; todos pasan por la misma función `closeAssistant`, de modo que todos animan igual.

### 6. Movimiento reducido

`@media (prefers-reduced-motion: reduce)` reduce las animaciones del panel a 1 ms (el sitio impone además un mínimo global de 0.01 ms), elimina el escalonado del contenido y desactiva el pulso y el giro de la burbuja. Se mantiene una duración mínima —en lugar de `animation: none`— para que `animationend` siga disparando el desmontaje sin depender del temporizador de respaldo. El foco se devuelve igual de rápido porque no espera a la animación.

### 7. Sin cambios de layout ni de scroll

El panel sigue dentro del contenedor fijo; las transformaciones no alteran el flujo y la burbuja no se desplaza al montar o desmontar el panel. No se bloquea el scroll de la página ni se añade un backdrop. La lista de mensajes conserva su scroll interno y su comportamiento actual.

### 8. Verificación

- Build de producción y `npm run check:docs`.
- Navegador: apertura, cierre por botón/Escape/clic fuera, reapertura durante el cierre, devolución de foco, scroll de la página durante la animación, tema claro/oscuro y viewport móvil.
- Emulación de `prefers-reduced-motion: reduce`: sin escala ni rebote, cierre inmediato y misma interacción.
- Smoke test en Electron y comprobación de consola sin errores.

## Risks / Trade-offs

- [El panel queda atrapado en `closing` si `animationend` no llega] → temporizador de respaldo idempotente y limpieza al reabrir/desmontar.
- [Reapertura durante el cierre produce un salto visual] → el cambio de clase reinicia la entrada desde el origen de la burbuja; se acepta como transición rápida y se verifica que no haya paneles duplicados ni foco atrapado.
- [El escalonado retrasa la lectura] → retardos ≤120 ms y anulación total con movimiento reducido.
- [Animación costosa en equipos modestos] → solo `transform`/`opacity`, `will-change` acotado y duraciones cortas; el contenido no se anima con filtros.
- [Doble cierre (Escape + clic fuera) reinicia la salida] → la función de cierre es idempotente y el temporizador se reinicia sin duplicar el nodo.
- [Electron y navegadores antiguos] → keyframes y `animationend` son ampliamente soportados; no se depende de `@starting-style` ni de transiciones discretas.

## Migration Plan

1. Añadir el estado `closing`, el montaje condicional y los manejadores de cierre en `DocsAssistant`.
2. Añadir keyframes, clases y variantes de tema/movimiento reducido en `docs-assistant.css`.
3. Verificar en navegador y Electron; ajustar duraciones si el rebote se percibe excesivo.
4. Rollback: retirar las clases de animación y volver al montaje directo con `{open && ...}`; no hay cambios de datos ni de API.
