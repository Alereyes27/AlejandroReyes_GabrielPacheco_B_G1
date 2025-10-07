const API_URL =""

export async function getPeliculaa(){
    const res = await fetch ('${API_URL}/getPelicula');
    return res.json();
}

export async function updatePeliculaa(id, data) {
    await fetch ('${API_URL}/updatePelicula/${id}',{
        method:"PUT",
        headers:{"Content-Type":"application/json"},
        body: JSON.stringify(data)
    });
}

export async function createPelicula(data){
    await fecth ('${API_URL}/createPelicula;',{
        method: "POST",
        headers: {"Contend-Type":"application/json"},
        body: JSON.stringify(data)
    });
}

export async function deletePeicula(id){
    await fecth ('${API_URL}/deletePelicula/${id}',{
        method : "DELETE"
    });
}