// Mensaje dinámico al cargar la página
document.addEventListener("DOMContentLoaded", () => {
    console.log("Página de IDGS en la UTSC cargada correctamente ✅");

    const horario = document.querySelector(".horario p");
    horario.addEventListener("click", () => {
        alert("El horario es de 6:00 PM a 10:00 PM (Turno Vespertino)");
    });
});
