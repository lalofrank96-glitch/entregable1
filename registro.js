document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("formRegistro");

    form.addEventListener("submit", (e) => {
        e.preventDefault();

        const lote = document.getElementById("lote").value.trim();
        const fecha = document.getElementById("fecha").value;
        const alcohol = parseFloat(document.getElementById("alcohol").value);
        const operador = document.getElementById("operador").value.trim();
        const observaciones = document.getElementById("observaciones").value.trim();

        const nuevoLote = { lote, fecha, alcohol, operador, observaciones };
        const lotes = JSON.parse(localStorage.getItem("lotes")) || [];
        lotes.push(nuevoLote);
        localStorage.setItem("lotes", JSON.stringify(lotes));

        alert("✅ Lote registrado correctamente.");
        form.reset();
    });
});
