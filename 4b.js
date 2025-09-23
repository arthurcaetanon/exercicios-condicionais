let idade = -9000;
if (idade < 0 || idade > 125){
    console.log('digite um dado valido')
} else {
    let status = idade >= 18 ? 'maior de idade' : 'menor'
    console.log(status);
}