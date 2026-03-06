const btnSin = document.getElementById("btnSim")
const btnNao = document. getElementById("btnNao")

function aceitar(){
    alert("Você aceitou namorar comigo!")
    location.href = "https://www.youtube.com/watch?v=Jpv9iR09sjc"
   
}

function desviar(){
     btnNao.Style.position = "absolute";
}

function geraPosicao(min, max){
    return (Math.random() * (max-main) + main) + "%";
}