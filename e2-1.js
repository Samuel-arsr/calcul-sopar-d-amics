function calculo(){
    let x = document.getElementById("cuenta").value; 
    let y = document.getElementById("personas").value;
    let result = x/y;

    document.getElementById("output").innerHTML = `Cada uno tiene que pagar ${result}€ `;
}

