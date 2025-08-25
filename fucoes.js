function calcularMedia(){
    let v1 = parseInt(document.getElementById("n1").value);
    let v2 = parseInt(document.getElementById("n2").value);
    let v3 = parseInt(document.getElementById("n3").value);

    let media = (v1 + v2 + v3) / 3;
    document.getElementById("resultado").innerHTML = media.toFixed(2);
}