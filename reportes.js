document.addEventListener("DOMContentLoaded", () => {
    const tbody = document.querySelector("#tablaLotes tbody");
    const lotes = JSON.parse(localStorage.getItem("lotes")) || [];

    if (lotes.length === 0) {
        tbody.innerHTML = `<tr><td colspan="5" style="text-align:center;">No hay registros disponibles.</td></tr>`;
        return;
    }

    lotes.forEach(lote => {
        const fila = document.createElement("tr");
        const clase = (lote.alcohol < 4.8 || lote.alcohol > 5.2) ? "status-red" : "";
        fila.className = clase;
        fila.innerHTML = `
            <td>${lote.lote}</td>
            <td>${lote.fecha}</td>
            <td>${lote.alcohol.toFixed(2)}%</td>
            <td>${lote.operador}</td>
            <td>${lote.observaciones || "-"}</td>
        `;
        tbody.appendChild(fila);
    });
});
