const inputMonto = document.querySelector('input[type="number"]')
const inputValor = document.querySelector('#valorDolar')
const checkActualizar = document.querySelector('#actualizacion')
const spanActualizacion = document.querySelector('#actualizado')
let actualizacion
let montoValorDolar
let ultimaActualizacion
const url = 'https://api.bluelytics.com.ar/v2/latest'



function representarMonto () {
    inputMonto.addEventListener('input', e=>{
        e.preventDefault()
        const monto = parseFloat(inputMonto.value)
       
    
        const resultado = document.querySelector('#resultado')
        resultado.innerText = parseFloat(monto)
    })
}


function valorDolar(){
    const xhr = new XMLHttpRequest()
    

    xhr.open('get',url)
    
    xhr.addEventListener('load',()=>{
        if(xhr.status == 200){
            const respuesta = xhr.response
            
            const valorDolar = JSON.parse(respuesta)
            montoValorDolar = valorDolar.blue.value_sell
            ultimaActualizacion = valorDolar.last_update
            
            //console.log(montoValorDolar)
            //console.log(ultimaActualizacion)
            
            actualizarValor()
            
            checkActualizar.addEventListener('change',()=>{
                if(checkActualizar.checked){
                    
                    actualizarValor()
                    actualizacion = setInterval(actualizarValor,2000)
                    spanActualizacion.innerText = new Date (ultimaActualizacion).toLocaleString()
                    spanActualizacion.style.fontWeight = 'bold'
                    spanActualizacion.style.display = 'inline'
                } else {
                    
                    clearInterval(actualizacion)
                    spanActualizacion.style.display = 'none'
                }
            })            
        }
        else{
            console.error('Error en status http: ' +xhr.status)
        }
        
    })
    xhr.send()
    
}


function actualizarValor(){
    console.error('Valor Actualizado')
    inputValor.value = montoValorDolar
}



representarMonto()
valorDolar()

const montoInput = document.getElementById('monto');
const valorDolarInput = document.getElementById('valorDolar');
const resultadoSpan = document.getElementById('resultado');

function convertir() {
    const monto = parseFloat(montoInput.value);
    const valorDolar = parseFloat(valorDolarInput.value);

    if (!isNaN(monto) && !isNaN(valorDolar) && valorDolar > 0) {
        const convertido = monto / valorDolar;
        resultadoSpan.textContent = convertido.toFixed(2);
    } else {
        resultadoSpan.textContent = '';
    }
}

montoInput.addEventListener('input', convertir);
valorDolarInput.addEventListener('input', convertir);