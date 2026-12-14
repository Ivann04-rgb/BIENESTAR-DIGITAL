import { loadCsvFile } from "./dataLoader.js";
import { validateRecord } from "./dataValidator.js";

const fileInput = document.getElementById("csvFile");

const totalElement = document.getElementById("totalRegistros");
const validElement = document.getElementById("registrosValidos");
const invalidElement = document.getElementById("registrosInvalidos");

const statusElement = document.getElementById("estadoCarga");
const resultsContainer = document.getElementById("tablaResultados");
const errorsContainer = document.getElementById("tablaErrores");

// Actualiza el contenido de texto de un elemento.
function updateText(element, value) {
    element.textContent = value;
}

// Construye una tabla HTML utilizando los datos recibidos.
function createTable(headers, rows) {
    const table = document.createElement("table");

    const thead = document.createElement("thead");
    const headerRow = document.createElement("tr");

    headers.forEach(header => {
        const th = document.createElement("th");
        th.textContent = header;
        th.scope = "col";
        headerRow.appendChild(th);
    });

    thead.appendChild(headerRow);

    const tbody = document.createElement("tbody");

    rows.forEach(row => {
        const tr = document.createElement("tr");

        row.forEach(value => {
            const td = document.createElement("td");
            td.textContent = String(value ?? "");
            tr.appendChild(td);
        });

        tbody.appendChild(tr);
    });

    table.append(thead, tbody);

    return table;
}

// Muestra los registros importados y su estado.
function renderRecords(records, validations) {
    resultsContainer.replaceChildren();

    if (records.length === 0) {
        resultsContainer.textContent = "No hay registros para mostrar.";
        return;
    }

    const headers = [
        ...Object.keys(records[0]),
        "Estado"
    ];

    const rows = records.map((record, index) => [
        ...Object.values(record),
        validations[index].valid ? "Válido" : "Inválido"
    ]);

    resultsContainer.appendChild(createTable(headers, rows));
}

// Muestra los errores encontrados durante la validación.
function renderErrors(invalidRecords) {
    errorsContainer.replaceChildren();

    if (invalidRecords.length === 0) {
        const message = document.createElement("p");
        message.className = "empty-state";
        message.textContent = "No se detectaron errores de validación.";

        errorsContainer.appendChild(message);
        return;
    }

    const rows = invalidRecords.map(item => [
        item.fila,
        item.registro.astronauta_id ?? "Sin identificar",
        item.errores.join(" | ")
    ]);

    errorsContainer.appendChild(
        createTable(
            ["Registro", "Astronauta ID", "Errores detectados"],
            rows
        )
    );
}

// Restablece los indicadores y resultados.
function resetDashboard() {
    updateText(totalElement, "0");
    updateText(validElement, "0");
    updateText(invalidElement, "0");

    resultsContainer.replaceChildren();
    errorsContainer.replaceChildren();
}

// Procesamiento principal del archivo CSV.
fileInput.addEventListener("change", async (event) => {
    const file = event.target.files[0];

    if (!file) {
        return;
    }

    resetDashboard();
    updateText(statusElement, "Procesando archivo...");

    try {
        const records = await loadCsvFile(file);

        const validations = records.map(record =>
            validateRecord(record)
        );

        const validRecords = [];
        const invalidRecords = [];

        validations.forEach((validation, index) => {
            if (validation.valid) {
                validRecords.push(records[index]);
            } else {
                invalidRecords.push({
                    fila: index + 1,
                    registro: records[index],
                    errores: validation.errors
                });
            }
        });

        updateText(totalElement, records.length);
        updateText(validElement, validRecords.length);
        updateText(invalidElement, invalidRecords.length);

        renderRecords(records, validations);
        renderErrors(invalidRecords);

        updateText(
            statusElement,
            `Archivo "${file.name}" procesado correctamente.`
        );
    } catch (error) {
        const errorMessage = error.message || "Error desconocido.";

        updateText(
            statusElement,
            `Error al procesar el archivo: ${errorMessage}`
        );

        resultsContainer.replaceChildren();
        errorsContainer.replaceChildren();

        const resultMessage = document.createElement("p");
        resultMessage.className = "empty-state";
        resultMessage.textContent = errorMessage;

        resultsContainer.appendChild(resultMessage);

        const errorTitle = document.createElement("p");
        errorTitle.className = "empty-state";
        errorTitle.textContent = "No se pudo completar la importación.";

        errorsContainer.appendChild(errorTitle);

        console.error("Error de ingesta:", errorMessage);

    } finally {
        // Permite volver a seleccionar el mismo archivo.
        fileInput.value = "";
    }
});
