document.addEventListener('DOMContentLoaded', function() {

    const SPEC_TARGET = 5.0; 
    const LSL = 4.8;
    const USL = 5.2;

    // Leer datos guardados o usar simulados
    let lotesGuardados = JSON.parse(localStorage.getItem("lotes")) || [];

    const dataAlcohol = lotesGuardados.length > 0
        ? lotesGuardados.map(l => parseFloat(l.alcohol))
        : [5.08, 5.12, 5.05, 4.95, 4.75, 5.02, 5.09, 5.10, 5.00, 4.98, 5.01, 5.25, 5.06, 5.03, 4.99];

    const lotes = lotesGuardados.length > 0
        ? lotesGuardados.map(l => l.lote)
        : ['Lote 1', 'Lote 2', 'Lote 3', 'Lote 4', 'Lote 5', 'Lote 6', 'Lote 7', 'Lote 8', 'Lote 9', 'Lote 10', 'Lote 11', 'Lote 12', 'Lote 13', 'Lote 14', 'Lote 15'];

    // Calcular media
    const sum = dataAlcohol.reduce((a, b) => a + b, 0);
    const LC = (sum / dataAlcohol.length).toFixed(3);
    const LSC_CONTROL = 5.18;
    const LIC_CONTROL = 4.88;

    const lcArray = Array(lotes.length).fill(LC);
    const lscArray = Array(lotes.length).fill(LSC_CONTROL);
    const licArray = Array(lotes.length).fill(LIC_CONTROL);

    const ctx = document.getElementById('controlChart').getContext('2d');
    const controlChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: lotes,
            datasets: [
                {
                    label: '% Alcohol Lote (X̄)',
                    data: dataAlcohol,
                    borderColor: 'rgba(0, 123, 255, 1)',
                    backgroundColor: 'rgba(0, 123, 255, 0.8)',
                    pointRadius: 6,
                    pointHoverRadius: 8,
                    pointBackgroundColor: dataAlcohol.map(v =>
                        (v < LSL || v > USL) ? 'rgba(220,53,69,1)' : 'rgba(0,123,255,1)'
                    ),
                    fill: false,
                    tension: 0.1
                },
                { label: `LC: ${LC}`, data: lcArray, borderColor: 'rgba(40,167,69,0.8)', borderDash: [5,5], borderWidth: 2, pointRadius: 0, fill: false },
                { label: `LSC: ${LSC_CONTROL}`, data: lscArray, borderColor: 'rgba(220,53,69,1)', borderWidth: 2, pointRadius: 0, fill: false },
                { label: `LIC: ${LIC_CONTROL}`, data: licArray, borderColor: 'rgba(220,53,69,1)', borderWidth: 2, pointRadius: 0, fill: false },
                { label: `USL (5.2%)`, data: Array(lotes.length).fill(USL), borderColor: 'rgba(255,193,7,0.6)', borderDash: [10,5], borderWidth: 1, pointRadius: 0, fill: false },
                { label: `LSL (4.8%)`, data: Array(lotes.length).fill(LSL), borderColor: 'rgba(255,193,7,0.6)', borderDash: [10,5], borderWidth: 1, pointRadius: 0, fill: false }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: { y: { title: { display: true, text: 'Porcentaje de Alcohol (%)' }, min: 4.6, max: 5.4 } },
            plugins: { legend: { display: true, position: 'bottom' }, title: { display: true, text: 'Gráfica de Control X̄ (Media) para % de Alcohol', font: { size: 16 } } }
        }
    });

    // Calcular métricas
    const n = dataAlcohol.length;
    const varianza = dataAlcohol.reduce((acc, val) => acc + Math.pow(val - LC, 2), 0) / n;
    const desviacion = Math.sqrt(varianza).toFixed(3);
    const conformes = dataAlcohol.filter(v => v >= LSL && v <= USL).length;
    const porcentajeConforme = ((conformes / n) * 100).toFixed(1);

    document.getElementById("mediaValor").textContent = LC;
    document.getElementById("desvValor").textContent = desviacion;
    document.getElementById("conformidadValor").textContent = porcentajeConforme + "%";

    if (porcentajeConforme < 90) {
        document.getElementById("alertaCalidad").style.display = "block";
    }

    // Botón para borrar datos
    document.getElementById("clearData").addEventListener("click", () => {
        if (confirm("¿Seguro que deseas eliminar todos los registros?")) {
            localStorage.removeItem("lotes");
            alert("Datos eliminados. Se recargará la página.");
            location.reload();
        }
    });
});
