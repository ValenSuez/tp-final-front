

let personajes = [];



const container = document.getElementById('personajesContainer');
const filtroEstado = document.getElementById('filtroEstado');
const filtroEspecie = document.getElementById('filtroEspecie');




fetch('https://rickandmortyapi.com/api/character')

    .then(response => response.json())

    .then(data => {

        personajes = data.results;

        console.log('Personajes cargados desde la API:');
        console.log(personajes);

        actualizarFiltros();

        mostrarPersonajes();

    })

    .catch(error => {

        console.error('Error al cargar los personajes:', error);

        container.textContent = 'No se pudieron cargar los personajes.';

    });




function mostrarPersonajes() {

    container.innerHTML = '';

    const personajesFiltrados = personajes.filter(personaje => {

        const coincideEstado =
            filtroEstado.value === '' ||
            personaje.status === filtroEstado.value;

        const coincideEspecie =
            filtroEspecie.value === '' ||
            personaje.species === filtroEspecie.value;

        return coincideEstado && coincideEspecie;

    });


    personajesFiltrados.forEach(personaje => {

        const card = document.createElement('div');


        
        const imagen = document.createElement('img');

        imagen.src = personaje.image;
        imagen.alt = personaje.name;

        card.appendChild(imagen);


  

        const titulo = document.createElement('h2');

        titulo.textContent = personaje.name;

        card.appendChild(titulo);


     

        const estado = document.createElement('p');

        estado.innerHTML = '<strong>Estado:</strong> ';
        estado.append(personaje.status);

        card.appendChild(estado);


        

        const especie = document.createElement('p');

        especie.innerHTML = '<strong>Especie:</strong> ';
        especie.append(personaje.species);

        card.appendChild(especie);


       

        const genero = document.createElement('p');

        genero.innerHTML = '<strong>Género:</strong> ';
        genero.append(personaje.gender);

        card.appendChild(genero);



        const origen = document.createElement('p');

        origen.innerHTML = '<strong>Origen:</strong> ';
        origen.append(personaje.origin.name);

        card.appendChild(origen);


        container.appendChild(card);

    });


  

    if (personajesFiltrados.length === 0) {

        container.textContent =
            'No hay personajes que coincidan con los filtros.';

    }

}




function actualizarFiltros() {



    const especieSeleccionada = filtroEspecie.value;


  
    const especies = [
        ...new Set(personajes.map(personaje => personaje.species))
    ];


  

    filtroEspecie.innerHTML =
        '<option value="">Todas</option>';


    

    especies.forEach(especie => {

        const opcion = document.createElement('option');

        opcion.value = especie;
        opcion.textContent = especie;

        filtroEspecie.appendChild(opcion);

    });



    filtroEspecie.value = especieSeleccionada;

}




filtroEstado.addEventListener('change', mostrarPersonajes);

filtroEspecie.addEventListener('change', mostrarPersonajes);

