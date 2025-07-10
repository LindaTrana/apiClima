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

    fetch(url)
            .then(respuesta => respuesta.json())
            .then(datos =>{
                if(datos.cod === "404"){
                    mostrarMensaje('Ciudad no encontrada');
                    return;
                }

                mostrarClima();
            })
}

function mostrarClima(){
    const {} = datos;
}