function calcular(valor) {

  let result;


  let n1 = document.getElementById("primernumero").value;
  let n2 = document.getElementById("segundonumero").value;

  switch (valor) {
    case 0:
      result = Number(n1) + Number(n2)
      break;
    case 1:
      result = Number(n1) - Number(n2)
      break;
    case 2:
      result = Number(n1) * Number(n2)
      break;
    case 3:
      result = Number(n1) / Number(n2)
      break;
  }

  document.getElementById("output").innerHTML = result;
}





