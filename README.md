# BIENESTAR DIGITAL — Orbital Biosphere

Aplicación web experimental para importar, procesar y validar datos ficticios de bienestar de tripulaciones espaciales mediante archivos CSV.

## Descripción

BIENESTAR DIGITAL es un proyecto educativo desarrollado con HTML, CSS y JavaScript. Permite cargar archivos CSV desde el navegador, analizar sus registros y detectar datos que no cumplen las reglas de validación definidas.

El escenario espacial es ficticio y se utiliza como contexto para practicar procesamiento de datos y desarrollo frontend.

## Funcionalidades

- Importación de archivos CSV desde el navegador.
- Procesamiento de datos mediante PapaParse.
- Verificación de columnas obligatorias.
- Validación de campos requeridos.
- Comprobación de valores numéricos y rangos permitidos.
- Validación de formato y existencia de fechas.
- Clasificación de registros válidos e inválidos.
- Visualización de indicadores y tablas de resultados.
- Identificación de incidencias por registro.

## Tecnologías

- HTML5
- CSS3
- JavaScript (ES Modules)
- PapaParse 5.7.0

## Demo en línea

[Abrir BIENESTAR DIGITAL](https://ivann04-rgb.github.io/BIENESTAR-DIGITAL/)

## Ejecución local

Requisitos:
- Python 3.
- Un navegador web moderno.

Cloná el repositorio:

    git clone https://github.com/Ivann04-rgb/BIENESTAR-DIGITAL.git

Ingresá al proyecto:

    cd BIENESTAR-DIGITAL

Iniciá un servidor local:

    python3 -m http.server 8000

Abrí esta dirección en el navegador:

    http://localhost:8000/panel-bienestar/

Seleccioná un archivo CSV desde la sección de importación.

No se requiere instalar dependencias mediante npm.

## Archivos de prueba

Dentro de `panel-bienestar/data/` se incluyen dos archivos:

- `03_bienestar_tripulacion.csv`: contiene datos ficticios para probar una importación con registros válidos.
- `prueba_validaciones.csv`: contiene registros válidos e inválidos para comprobar las reglas de validación.

## Estructura del proyecto

    BIENESTAR-DIGITAL/
    ├── .gitignore
    ├── README.md
    └── panel-bienestar/
        ├── index.html
        ├── css/
        │   └── estilos.css
        ├── data/
        │   ├── 03_bienestar_tripulacion.csv
        │   └── prueba_validaciones.csv
        ├── js/
        │   ├── app.js
        │   ├── dataLoader.js
        │   └── dataValidator.js
        └── vendor/
            ├── papaparse.min.js
            └── LICENSE-papaparse.txt

## Alcance y limitaciones

Esta versión funciona íntegramente en el navegador. Los archivos seleccionados se procesan localmente.

El proyecto no incluye backend, almacenamiento persistente, conexión con sistemas médicos ni monitoreo de salud en tiempo real.

Los datos incluidos son ficticios y no representan información médica real.

## Licencia

Proyecto de carácter educativo.

PapaParse se distribuye bajo licencia MIT. Su aviso de licencia se encuentra en `panel-bienestar/vendor/LICENSE-papaparse.txt`.
