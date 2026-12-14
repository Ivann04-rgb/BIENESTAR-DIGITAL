// Carga y procesamiento inicial de archivos CSV.

const REQUIRED_COLUMNS = [
    "astronauta_id",
    "nombre",
    "fecha",
    "horas_sueno",
    "actividad_minutos",
    "meta_sueno_horas",
    "meta_actividad_minutos"
];

/**
 * Lee un archivo CSV y devuelve sus registros.
 * @param {File} file
 * @returns {Promise<Array<Object>>}
 */
export async function loadCsvFile(file) {
    if (!file || typeof file.text !== "function") {
        throw new Error("El archivo seleccionado no es válido.");
    }

    if (!file.name.toLowerCase().endsWith(".csv")) {
        throw new Error("El archivo seleccionado debe tener extensión .csv.");
    }

    const csvText = await file.text();

    return parseCsvText(csvText);
}

/**
 * Interpreta el contenido CSV y verifica su estructura.
 * @param {string} csvText
 * @returns {Array<Object>}
 */
export function parseCsvText(csvText) {
    if (typeof csvText !== "string" || csvText.trim() === "") {
        throw new Error("El archivo CSV está vacío.");
    }

    if (!globalThis.Papa) {
        throw new Error("No se encuentra cargado PapaParse.");
    }

    const result = Papa.parse(csvText, {
        header: true,
        skipEmptyLines: "greedy",
        transformHeader: header =>
            header.replace(/^\uFEFF/, "").trim()
    });

    if (result.meta.renamedHeaders) {
        throw new Error(
            "El CSV contiene encabezados duplicados. Revisá los nombres de las columnas."
        );
    }

    const fatalErrors = result.errors.filter(
        error => error.code !== "UndetectableDelimiter"
    );

    if (fatalErrors.length > 0) {
        throw new Error(
            `Error al interpretar el CSV: ${fatalErrors[0].message}`
        );
    }

    const headers = result.meta.fields ?? [];

    const missingColumns = REQUIRED_COLUMNS.filter(
        column => !headers.includes(column)
    );

    if (missingColumns.length > 0) {
        throw new Error(
            `Faltan columnas obligatorias: ${missingColumns.join(", ")}`
        );
    }

    if (result.data.length === 0) {
        throw new Error("El CSV no contiene registros.");
    }

    return result.data;
}
