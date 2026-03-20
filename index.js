function getCharacters(done){
    const results = fetch("https://rickandmortyapi.com/api/character");
    /*lanza una peticion por internet a la base de datos de rick y morty para pedir 
    la lista de los personajes*/
    results
    .then(Response => Response.json())
    /*una vez que esa base le responde traduce ese paquete (viene en lenguaje red) 
    da un formato de objeto que javascript pueda leer*/
    .then(data => {
        done(data)
    }
    );
}

getCharacters(data => {

    data.results.forEach(personaje => {
        /*toma la lista de personajes que se recibio y por cada uno de ellos impone 
        las instrucciones de la tarjeta para crear la suya*/

        const article = document.createRange().createContextualFragment(
            /*html*/`

        <article>

            <div class="imag-container">
                <img src="${personaje.image}" alt="personaje">
            </div>

            <h2>${personaje.name}</h2>
            <span>${personaje.status}</span>

        </article>
        `);

        const main = document.querySelector("main");
        
        main.append(article)
        /* toma lo que acabamos de construir y lo coloca en el contenedor main que se definio en el html*/
    });
    
});