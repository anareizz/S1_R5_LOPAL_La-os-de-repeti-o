let preferencia
do {
    preferencia = Number(prompt("opte por uma opção: 1 - insira o produto \ 2 - lista de produtos \ 3 - sair"));

    switch (preferencia) {
        case 1:
            // o menu ainda está aparecendo
            break;
        case 2:
            // o menu ainda está aparecendo
            break;
        case 3:
            alert("O sistema foi encerrado");
            break;
        default:
            alert("Opção inválida");
    }
} while (preferencia !== 3);
