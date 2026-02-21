// mensaje de bienvenida en consola
console.log("Bienvenido a la página de Fórmula 1");

// alerta al cargar la página
function mostrarAlertaCarga() {
    alert("¡Arranca la emoción de la Fórmula 1!");
}

// interacción con botón de curiosidades
function mostrarDatoExtra() {
    alert("Dato extra: La primera carrera de F1 se celebró en 1950 en Silverstone, Reino Unido.");
}

// ejecutar alerta cuando el documento esté listo
window.addEventListener('DOMContentLoaded', (event) => {
    mostrarAlertaCarga();
    // vincular botón si existe
    const btn = document.getElementById('btnDatoExtra');
    if (btn) {
        btn.addEventListener('click', mostrarDatoExtra);
    }
});