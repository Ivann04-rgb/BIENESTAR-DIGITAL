// Carga de datos desde el archivo CSV.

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

    const csvText = await file.text();

    return parseCsvText(csvText);
}

/**
 * Interpreta el contenido CSV y verifica sus encabezados.
 * @param {string} csvText
 * @returns {Array<Object>}
 */
export function parseCsvText(csvText) {
    if (typeof csvText !== "string" || csvText.trim() === "") {
        throw new Error("El archivo CSV está vacío.");
    }

    if (!globalThis.Papa) {
        throw new Error("No se encuentra cargado Papa Parse.");
    }

    const result = Papa.parse(csvText, {
        header: true,
        skipEmptyLines: "greedy",
        transformHeader: header =>
            header.replace(/^\uFEFF/, "").trim()
    });

    if (result.errors.length > 0) {
        throw new Error(
            `Error al interpretar el CSV: ${result.errors[0].message}`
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
