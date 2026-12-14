# BIENESTAR DIGITAL — Orbital Biosphere

Plataforma experimental de ingesta, procesamiento y validación de datos de bienestar de tripulaciones espaciales.

## Descripción

Aplicación web desarrollada con JavaScript que permite importar archivos CSV, interpretar sus registros y validar la calidad de los datos.

Utiliza un escenario espacial ficticio como contexto para practicar procesamiento de datos y desarrollo frontend.

## Funcionalidades

- Importación de archivos CSV desde el navegador.
- Lectura de datos mediante PapaParse.
- Verificación de columnas obligatorias.
- Validación de campos requeridos.
- Validación de valores numéricos y rangos.
- Comprobación del formato y la validez de fechas.
- Clasificación de registros válidos e inválidos.
- Visualización de indicadores y tablas de resultados.
- Reporte de incidencias detectadas.

## Tecnologías

- HTML5
- CSS3
- JavaScript (ES Modules)
- PapaParse 5.7.0

## Ejecución local

Requisitos: navegador web moderno y Python 3.

Desde la carpeta raíz del proyecto, ejecutá:

    python3 -m http.server 8000

Abrí en el navegador:

    http://localhost:8000/panel-bienestar/

Seleccioná un archivo CSV desde la sección de importación.

No se requiere instalar dependencias mediante npm.

## Archivos de prueba

- `03_bienestar_tripulacion.csv`: datos ficticios para probar una importación correcta.
- `prueba_validaciones.csv`: registros válidos e inválidos para comprobar las reglas de validación.

## Estructura

    BIENESTAR DIGITAL/
    ├── .gitignore
    ├── README.md
    └── panel-bienestar/
        ├── index.html
        ├── css/estilos.css
        ├── data/
        ├── js/
        │   ├── app.js
        │   ├── dataLoader.js
        │   └── dataValidator.js
        └── vendor/
            ├── papaparse.min.js
            └── LICENSE-papaparse.txt

## Alcance y limitaciones

Esta versión funciona íntegramente en el navegador. Los archivos se procesan localmente.

No incluye almacenamiento persistente, backend, conexión con sistemas médicos ni monitoreo de salud en tiempo real.

## Licencia

Proyecto de carácter educativo.

PapaParse se distribuye bajo licencia MIT. Su aviso se encuentra en `panel-bienestar/vendor/LICENSE-papaparse.txt`.
