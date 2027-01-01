# Desarrollo automático

Este sector es una vitrina personal de investigación y desarrollo. No es una tienda ni un catálogo de aplicaciones ya terminadas.

La categoría se alimenta de `src/data/automatic-development.js`. GENESIS se muestra como **Demo educativa disponible**: una simulación interactiva de autómatas celulares cuyo motor Zig se ejecuta como WebAssembly. CereJAX y VisionLab continúan **En desarrollo** y sin enlace público. La demo no constituye una validación de inteligencia general ni de una teoría física.

## Flujo de incorporación

1. Identificar una oportunidad y revisar literatura técnica.
2. Diseñar e implementar una solución.
3. Validar su comportamiento y sus límites con pruebas reproducibles y revisión independiente.
4. Si la publicación está autorizada, desplegarla con un enlace público HTTPS y comprobarlo desde un cliente externo.
5. Actualizar la ficha con un resultado verificable, sin publicar repositorios privados, rutas locales, credenciales ni datos de clientes.

Para una entrega que ya pasó el proceso, agregar en su ficha `release: { url, verifiedOn, verification }`. Para una demo educativa, incluir además `kind: 'educational-demo'`, que distingue su alcance del estado general de una aplicación publicada. La fecha debe ser ISO (AAAA-MM-DD), la URL debe corresponder a una aplicación pública HTTPS sin credenciales y la verificación debe ser una descripción pública concisa, basada en evidencia. El guard de datos comprueba formato, no la accesibilidad de la URL ni la veracidad de la evidencia: esas comprobaciones siguen siendo responsabilidad de la revisión de publicación. No incorporar propuestas comerciales o cobros sin el entorno de alojamiento y permisos correspondientes.

Mientras no exista `release`, la interfaz fuerza `status: 'En desarrollo'` y anula los enlaces. No convierte objetivos o avances del código en una aplicación publicada.

## Pruebas

Con las dependencias ya disponibles:

```
npm run build
node verify-automatic.mjs
```

La segunda prueba utiliza Chrome headless con aceleración GPU y WebGL desactivadas, comprueba las fichas y sus modales a 390 px y 1280 px, los enlaces de los tres medios anteriores, y los controles positivos/negativos de los datos de publicación. El entorno 3D completo requiere una validación adicional con GPU disponible.
