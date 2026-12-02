# Tasks

## 1. Ciclo de vida del panel

- [x] 1.1 Añadir el estado `closing` y el montaje `open || closing` en `DocsAssistant`, con las clases `ag-assistant-panel--open` y `ag-assistant-panel--closing`; verificar en navegador que la apertura sigue mostrando el saludo y que el panel se desmonta solo después de la salida
- [x] 1.2 Implementar el cierre único para botón, Escape y clic fuera, con devolución inmediata del foco y limpieza del temporizador; verificar que reabrir durante la salida no duplica el panel ni deja el foco atrapado
- [x] 1.3 Añadir `animationend` con guarda de `target` y estado de cierre y un temporizador de respaldo idempotente; verificar que el panel se desmonta aunque la animación se cancele o no dispare el evento
- [x] 1.4 Marcar el panel como `inert` y `aria-hidden` durante el cierre y desactivar su interacción con `pointer-events: none`; verificar con teclado y el árbol de accesibilidad que no se puede tabular ni anunciar mientras sale
- [x] 1.5 Verificar que el scroll de la página y el scroll interno de mensajes siguen funcionando durante la apertura y el cierre

## 2. Coreografía visual

- [x] 2.1 Añadir los keyframes de entrada y salida del panel, `transform-origin: bottom right`, duraciones y curva de rebote; verificar visualmente que emerge y regresa hacia la burbuja sin desplazar el layout
- [x] 2.2 Escalonar cabecera, mensajes y formulario al abrir y animar el pulso de la burbuja con cruce girado del icono; verificar que el contenido no se recorta, que el icono cambia entre abrir/cerrar y que el tema claro y oscuro se ven correctos
- [x] 2.3 Añadir las variantes de `prefers-reduced-motion: reduce` (animación mínima del panel, sin escalonado ni pulso) manteniendo `animationend`; verificar con la emulación del navegador que no hay escala ni rebote y que el cierre no se queda montado
- [x] 2.4 Documentar en `README.md` la animación de apertura/cierre y el respeto a movimiento reducido; verificar que el texto coincide con el comportamiento observable

## 3. Integración y verificación

- [x] 3.1 Ejecutar `npm run build` y `npm run check:docs`; verificar que el build termina sin errores y que la cobertura documental sigue pasando
- [x] 3.2 Probar apertura, cierre, reapertura rápida, Escape, clic fuera, foco y consola sin errores en Chromium y, si está disponible, Firefox/Safari, incluido un viewport móvil
- [x] 3.3 Ejecutar un smoke test de la app Electron empaquetada; verificar que la animación y el asistente funcionan igual que en el sitio web
- [x] 3.4 Revisar el diff final para confirmar que solo se tocaron el componente del asistente, sus estilos y su documentación, sin cambios en contenido, rutas, índice ni empaquetado

## Workflow follow-up

- Archive the change after the project's review requirements are satisfied.
