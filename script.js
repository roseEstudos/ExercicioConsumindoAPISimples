const botaoAleatorio = document.getElementById('btn-random')
const imagemGato = document.getElementById('cat-image')
const botaoAutomatico = document.getElementById('btn-auto')
const textAux = document.getElementById('text-aux')
const loading = document.getElementById('load')
let intervalo = null

function buscarImagemGatoAutomatica() {
    if (intervalo != null){
        clearInterval(intervalo)
        intervalo = null
        botaoAutomatico.textContent = "Gerar a cada 10s"
    } else {
        intervalo = setInterval(buscarImagemGato, 5000)
        botaoAutomatico.textContent = "Parar de gerar"
    }
    
}

// DIZENDO PARA O JS QUE É UMA FUNÇÃO ASSÍCRONA
async function buscarImagemGato(){
    textAux.style.display = 'none'
    loading.style.display = 'block'
    imagemGato.style.display = 'none'
    imagemGato.src = ''
    imagemGato.alt = "Carregando..."
    try{
        const resposta = await fetch('https://api.thecatapi.com/v1/images/search')

        const dados = await resposta.json()

        imagemGato.src = dados[0].url
        imagemGato.alt = "Imagem gato"

        console.log(resposta)
        console.log(dados[0].url)

        loading.style.display = 'none'
        imagemGato.style.display = 'block'
    }
    catch(erro){
        console.log('Ocorreu um erro ao chamar a API: ', erro);
        
    }
}

botaoAleatorio.addEventListener('click', buscarImagemGato)
botaoAutomatico.addEventListener('click', buscarImagemGatoAutomatica)