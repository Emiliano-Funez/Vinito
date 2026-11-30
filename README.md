# Sistema Vinito

La aplicación está hecha como una sola página: el archivo index.html contiene la estructura común y JavaScript muestra las vistas de Mesas, Cocina, Productos, Arqueo y Ticket.

## Dónde encontrar cada cosa

- index.html: estructura general y enlaces a los archivos.
- styles/: estilos separados por base, componentes, Productos, Arqueo, lectura y pantallas chicas. styles/styles.css es el archivo principal que los importa; para cambiar un estilo, editá el archivo de su tema.
- assets/js/data/demo-data.js: mesas y productos de muestra.
- assets/js/helpers/caja.js: aperturas, cierres e historial de arqueos guardados en este navegador.
- assets/js/helpers/common.js: funciones compartidas de formato, estado y encabezados.
- assets/js/app/inventario.js: reposición de stock y eliminación de productos.
- assets/logo/: logo del bodegón usado como ícono de la pestaña.
- assets/js/components/: elementos reutilizables, como ventanas y avisos.
- assets/js/views/: contenido que dibuja cada pantalla.
- assets/js/app/: estado de navegación, pedidos, acciones y eventos.

## Cómo abrirla

Abrí index.html en el navegador. No requiere instalar herramientas ni iniciar un servidor local.

Mesas y productos siguen siendo datos de muestra y se guardan solo mientras la página está abierta. El historial de arqueos se conserva en el almacenamiento local de este navegador; luego se reemplazará al aprender a conectar la base de datos.
