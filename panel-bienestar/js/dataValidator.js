const REQUIRED_FIELDS = [
    "astronauta_id",
    "nombre",
    "fecha",
    "horas_sueno",
    "actividad_minutos",
    "meta_sueno_horas",
    "meta_actividad_minutos"
];

const NUMERIC_RULES = {
    horas_sueno: {
        min: 0,
        max: 24
    },
    actividad_minutos: {
        min: 0,
        max: 1440,
        integer: true
    },
    meta_sueno_horas: {
        min: 0,
        max: 24,
        exclusiveMin: true
    },
    meta_actividad_minutos: {
        min: 0,
        max: 1440,
        exclusiveMin: true,
        integer: true
    }
};

/**
 * Valida la estructura y los valores de un registro.
 * @param {Object} record
 * @returns {{ valid: boolean, errors: string[] }}
 */
export function validateRecord(record) {
    const errors = [];

    if (!record || typeof record !== "object" || Array.isArray(record)) {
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
 * Valida los campos numéricos del registro.
 * @param {Object} record
 * @returns {string[]}
 */
function validateNumericFields(record) {
    const errors = [];

    for (const [field, rule] of Object.entries(NUMERIC_RULES)) {
        const rawValue = record[field];

        // Los campos vacíos ya fueron informados como obligatorios.
        if (
            rawValue === undefined ||
            rawValue === null ||
            String(rawValue).trim() === ""
        ) {
            continue;
        }

        const normalizedValue = String(rawValue).trim();

        // Acepta números decimales con punto, sin aceptar notación hexadecimal.
        if (!/^-?(?:\d+\.?\d*|\.\d+)$/.test(normalizedValue)) {
            errors.push(`El campo ${field} debe ser numérico.`);
            continue;
        }

        const value = Number(normalizedValue);

        if (!Number.isFinite(value)) {
            errors.push(`El campo ${field} debe ser numérico.`);
            continue;
        }

        if (
            (rule.exclusiveMin ? value <= rule.min : value < rule.min) ||
            value > rule.max
        ) {
            errors.push(`El campo ${field} tiene un valor fuera de rango.`);
            continue;
        }

        if (rule.integer && !Number.isInteger(value)) {
            errors.push(`El campo ${field} debe ser un número entero.`);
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
    const date = record.fecha;

    if (date === undefined || date === null || String(date).trim() === "") {
        return [];
    }

    if (
        typeof date !== "string" ||
        !/^\d{4}-\d{2}-\d{2}$/.test(date)
    ) {
        return ["La fecha debe tener formato AAAA-MM-DD."];
    }

    const [year, month, day] = date.split("-").map(Number);

    const parsedDate = new Date(0);
    parsedDate.setUTCFullYear(year, month - 1, day);
    parsedDate.setUTCHours(0, 0, 0, 0);

    const isValidDate =
        parsedDate.getUTCFullYear() === year &&
        parsedDate.getUTCMonth() === month - 1 &&
        parsedDate.getUTCDate() === day;

    if (!isValidDate) {
        return ["La fecha ingresada no existe en el calendario."];
    }

    return [];
}
