/*  ---VALOR DO DÓLAR--- */

const BotaoDeconversao = document.querySelector('.botao-conversor')
BotaoDeconversao.addEventListener('click', ConverterValores)

function ConverterValores(){
    const InputDeValor = document.querySelector('.valor-conversao').value
    const Dolartoday = 5.04
    const Eurotoday = 5.88

    const ValorconvertidoEmReal = document.querySelector('.valor-moeda')
    const ValorconvertidoEmDolar = document.querySelector('.valor-moeda-convertido')

    ValorconvertidoEmReal.innerHTML = new Intl.NumberFormat('pt-BR', {
        style: 'currency',
        currency: 'BRL'
    }).format(InputDeValor)

    if (TipoDeMoeda.value == 'dolar'){
         ValorconvertidoEmDolar.innerHTML = new Intl.NumberFormat('en-US', {
         style: 'currency',
         currency: 'USD'
    }).format(InputDeValor / Dolartoday)
    }

    /* ---EURO --- */

    if (TipoDeMoeda.value == 'euro'){
        ValorconvertidoEmDolar.innerHTML = new Intl.NumberFormat('de-DE',{
        style: 'currency',
        currency: 'EUR'
        }).format(InputDeValor / Eurotoday)
    }
}

/* ----Valor DO EURO---- */

const TipoDeMoeda = document.querySelector('.tipo-de-moeda')
TipoDeMoeda.addEventListener('change', TrocaDeMoeda)

function TrocaDeMoeda(){
    const NomeDaMoeda = document.getElementById('nome-da-moeda')
    const BandeiraDaMoeda = document.querySelector('.bandeira-da-moeda')

    if(TipoDeMoeda.value == 'dolar') {
        NomeDaMoeda.innerHTML = 'Dólar Americano'
        BandeiraDaMoeda.src = './assets/estados-unidos.png'
    }

    if(TipoDeMoeda.value == 'euro') {
        NomeDaMoeda.innerHTML = 'Euro'
        BandeiraDaMoeda.src = './assets/euro.png'
    }
}






