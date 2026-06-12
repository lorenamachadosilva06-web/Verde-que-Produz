function mostrarMensagem() {
    alert(
        "A agricultura sustentável permite produzir mais alimentos preservando o meio ambiente para as futuras gerações."
    );
}

let producao = 0;
let ambiente = 0;
let energia = 0;

function animarContadores() {

    let intervalo = setInterval(() => {

        if(producao < 95){
            producao++;
            document.getElementById("producao").textContent = producao;
        }

        if(ambiente < 98){
            ambiente++;
            document.getElementById("ambiente").textContent = ambiente;
        }

        if(energia < 100){
            energia++;
            document.getElementById("energia").textContent = energia;
        }

        if(
            producao >= 95 &&
            ambiente >= 98 &&
            energia >= 100
        ){
            clearInterval(intervalo);
        }

    },20);
}

animarContadores();