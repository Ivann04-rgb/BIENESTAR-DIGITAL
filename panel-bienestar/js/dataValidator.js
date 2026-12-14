
const REQUIRED_FIELDS = [
    "astronauta_id",
    "nombre",
    "fecha",
    "horas_sueno",
    "actividad_minutos",
    "meta_sueno_horas",
    "meta_actividad_minutos"
];

/**
 * Valida la estructura y los valores de un registro.
 * @param {Object} record
 * @returns {{ valid: boolean, errors: string[] }}
 */
export function validateRecord(record) {
    const errors = [];

    if (!record || typeof record !== "object") {
        return {
            valid: false,
            errors: ["El registro no es un objeto válido."]
        };
    }

    for (const field of REQUIRED_FIELDS) {
        if (
            record[field] === undefined ||
            record[field] === null ||
            String(record[field]).trim() === ""
        ) {
            errors.push(`El campo ${field} es obligatorio.`);
        }
    }

    errors.push(...validateNumericFields(record));
    errors.push(...validateDateField(record));

    return {
        valid: errors.length === 0,
        errors
    };
}

/**
 * Valida los campos numéricos de un registro.
 * @param {Object} record
 * @returns {string[]}
 */
function validateNumericFields(record) {
    const errors = [];

    const numericRules = {
        horas_sueno: { min: 0 },
        actividad_minutos: { min: 0 },
        meta_sueno_horas: { min: 0, exclusive: true },
        meta_actividad_minutos: { min: 0, exclusive: true }
    };

    for (const [field, rule] of Object.entries(numericRules)) {
        const value = Number(record[field]);

        if (!Number.isFinite(value)) {
            errors.push(`El campo ${field} debe ser numérico.`);
            continue;
        }

        if (
            rule.exclusive
                ? value <= rule.min
                : value < rule.min
        ) {
            errors.push(`El campo ${field} tiene un valor fuera de rango.`);
        }
    }

    return errors;
}

/**
 * Valida que la fecha exista y tenga formato AAAA-MM-DD.
 * @param {Object} record
 * @returns {string[]}
 */
function validateDateField(record) {
    const errors = [];
    const date = record.fecha;

    if (
        typeof date !== "string" ||
        !/^\d{4}-\d{2}-\d{2}$/.test(date)
    ) {
        return ["La fecha debe tener formato AAAA-MM-DD."];
    }

    const [year, month, day] = date.split("-").map(Number);

    const parsedDate = new Date(Date.UTC(year, month - 1, day));

    const isValidDate =
        parsedDate.getUTCFullYear() === year &&
        parsedDate.getUTCMonth() === month - 1 &&
        parsedDate.getUTCDate() === day;

    if (!isValidDate) {
        errors.push("La fecha ingresada no existe en el calendario.");
    }

    return errors;
}
