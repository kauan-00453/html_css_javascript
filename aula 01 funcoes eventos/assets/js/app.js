const campo_input = document.querySelector("#campo-input");
const form_simples = document.querySelector("#form-simples");
const btnenviar = document.querySelector("#btn-enviar");
const resultado = document.querySelector("#resultado");


/*
EventSource:

cancelIdleCallback, focus, input, chaange, focusin, focusout, keyup, keydwn
*/


function mostrar_mensagem(valorunput){
    const msg = `
    nome do cliente é: ${valorunput}
    `;

    return resultado.innerHTML = msg;
}


btnenviar.addEventListener("click", (e) => {  
    e.preventDefault();
    const campo_input_valor = campo_input.value;
    console.log(campo_input_valor);
    // // innerHTML =>
    // resultado.innerHTML = campo_input_valor;
    mostrar_mensagem(campo_input_valor);
});







