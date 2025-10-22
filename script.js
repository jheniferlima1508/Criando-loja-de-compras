const cliente = {
    nome: "jhenifer",
    Cpf:  17016094278,
    saldo: 500
}

const produtos =[
    {
        nome : 'batom',
        preco : 24,

    },
    {
        nome : 'caneta',
        preco : 3,
    },
    {
       nome : 'celular',
       preco : 900, 
    },
    {
        nome : 'cama',
        preco : 2000,
    }
];
 
let produtoscliente = prompt("digite seu produto: ");

for(let indice = 0; indice <= produtos.length; indice++){
    let nomeproduto = produtos[indice].nome
    let precoproduto = produtos[indice].preco
   
    if(produtocliente == nomeproduto){
        console.log(nomeproduto + "esta em estoque!!");
        if(cliente.saldo >= precoproduto){
            console.log('parabens' + cliente.nome + "pela compra de um" + nomeproduto + "no valor de" + precoproduto)
        }

    }
     
}

