let mes = 2;
let result;

if (mes <= 0 || mes >= 13) {
    result = 'digite um mes valido';
}
else {
    switch (mes) {
        case 1:
            result = 'janeiro';
            break;
        case 2:
            result = 'fevereiro';
            break;
        case 3:
            result = 'marco';
            break;
        case 4:
            result = 'abril';
            break;
        case 5:
            result = 'maio';
            break;
        case 6:
            result = 'junho';
            break;
        case 7:
            result = 'julho';
            break;
        case 8:
            result = 'agosto';
            break;
        case 9:
            result = 'setembro';
            break;
        case 10:
            result = 'outubro';
            break;
    }
}