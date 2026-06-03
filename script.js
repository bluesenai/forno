
let temperatura = 0;


const tempTexto = document.getElementById("temp");
const nivel = document.getElementById("nivel");
const alerta = document.getElementById("alerta");

const btnAquecer =
document.getElementById("aquecer");

const btnReset =
document.getElementById("reset");


function atualizarSistema(){

    tempTexto.textContent = temperatura;

    let porcentagem =
    (temperatura / 1200) * 100;

    nivel.style.width =
    porcentagem + "%";


    if(temperatura <= 800){

        nivel.style.background =
        "#2ecc71";

        alerta.style.display =
        "none";

        btnAquecer.disabled =
        false;
    }


    else if(temperatura < 1200){

        nivel.style.background =
        "#f1c40f";

        alerta.style.display =
        "none";

        btnAquecer.disabled =
        false;
    }


    else{

        nivel.style.background =
        "#e74c3c";

        alerta.style.display =
        "block";

        btnAquecer.disabled =
        true;
    }
}


btnAquecer.addEventListener(
    "click",
    () => {

        temperatura += 200;

        if(temperatura > 1200){

            temperatura = 1200;
        }

        atualizarSistema();
    }
);


btnReset.addEventListener(
    "click",
    () => {

        temperatura = 0;

        atualizarSistema();
    }
);

atualizarSistema();