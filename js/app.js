const container = document.querySelector('.container');
const resultado = document.querySelector('#resultado');
const formulario = document.querySelector('#formulario');

window.addEventListener('load', ()=>{
    formulario.addEventListener('submit', buscarClima);
})

function buscarClima(e){
    e.preventDefault();

    let ciudad  = document.querySelector('#ciudad').value;
    let pais = document.querySelector('#pais').value;

    if(ciudad === '' || pais === ''){
        mostrarMensaje('Ambos campos son abligatorios');
        return;
    }
    
    consultarAPI(ciudad,pais);
}

function mostrarMensaje(mensaje){

    const alerta = document.querySelector('.bg-red-100');
    
    if(!alerta){

        let error = document.createElement('DIV');
        error.classList.add('bg-red-100','border-red-400','text-red-700','px-4','py-3','rounded','max-w-md','mx-auto','mt-6','text-center');
        error.innerHTML = `<strong class="font-bold">ERROR</strong>
                           <span class="block">${mensaje}</span>
        `
    
        container.appendChild(error);

        setTimeout(() =>{
            container.removeChild(error);
        },3000)
    }
}

function consultarAPI(ciudad, pais){

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${ciudad},${pais}&appid=${apiKey}`

    spinner();

    fetch(url)
            .then(respuesta => respuesta.json())
            .then(datos =>{
                console.log(datos)
                limpiarHtml();
                if(datos.cod === "404"){
                    mostrarMensaje('Ciudad no encontrada');
                    return;
                }

                mostrarClima(datos);
            })
}

function mostrarClima(datos){
    const {name,main:{temp,temp_max,temp_min}} = datos;

    let centigrados = kelvin_Centigrado(temp);
    let max = kelvin_Centigrado(temp_max);
    let min = kelvin_Centigrado(temp_min);

    const nombreCiudad = document.createElement('p');
    nombreCiudad.classList.add('text-xl');
    nombreCiudad.innerHTML = `Clima en ${name}`;

    const actual = document.createElement('p');
    actual.classList.add('font-bold','text-2xl');
    actual.innerHTML = `${centigrados} &#8451`;


    const maxTemp = document.createElement('p');
    maxTemp.classList.add('text-xl');
    maxTemp.innerHTML = `Max: ${max} &#8451`;

    const minTemp = document.createElement('p');
    minTemp.classList.add('text-xl');
    minTemp.innerHTML = `Max: ${min} &#8451`;

    const resultadoDiv = document.createElement('div');
    resultadoDiv.classList.add('text-center','text-white');
    resultadoDiv.appendChild(nombreCiudad);
    resultadoDiv.appendChild(actual);
    resultadoDiv.appendChild(maxTemp);
    resultadoDiv.appendChild(minTemp);

    resultado.appendChild(resultadoDiv);
}

const kelvin_Centigrado = grado => parseInt(grado-273.15)

function limpiarHtml(){
    while(resultado.firstChild){
        resultado.removeChild(resultado.firstChild);
    }
}

function spinner(){

    limpiarHtml();

    let divSpinner = document.createElement('div');
    divSpinner.classList.add('fk-fading-circle');

    divSpinner.innerHTML = `
        <div class="sk-chase-dot"></div>
        <div class="sk-chase-dot"></div>
        <div class="sk-chase-dot"></div>
        <div class="sk-chase-dot"></div>
        <div class="sk-chase-dot"></div>
        <div class="sk-chase-dot"></div>
    `

    resultado.appendChild(divSpinner);
}