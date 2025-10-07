import{
    getPelicula,
    createPelicula,
    updatePelicula,
    deletePeicula
} from "/services/PeliculaService.js";



document.addEventListener("DOMContentLoaded", ()=>{
const tableBody = document.querySelector("#TablaPeli tbody");
const form = document.querySelector("TablaPeli tbody");
const modal = new bootstrap.Modal(document.getElementById("peliculamodal"));
const lblModal = documen .getElementById("peliculamodal");
const btnAdd = document.getElementById("addPeliculas");

init();

btnAdd.addEventListener("click", () => {
    form.reset();
    form.peliculaId.value = "";
    lblModal.textContent = "Agregar Pelicula"
    modal.show();
});

form.addEventListener("submit", async (e) =>{
    e.preventDefault();
    const id = form.peliculaId.value;
    const data = {
        Titulo:form.peliculaname.value.trim(),
        Titulo:form.categoryName.value.trim(),
        nombrePelicula:form.categoryName.value.trim(),
        nombrePelicula:form.categoryName.value.trim(),
        nombrePelicula:form.categoryName.value.trim(),

        const data = {
            nombrePelicula:form.categoryName.value.trim(),
            descripcion:form.catego
        }
    }
});

});

