let carrinho = 0
let vazio = "Carrinho vazio"
let cheio = "Carrinho cheio"

const add = {
    add1(){
        if (carrinho == 0) {
            carrinho += 1
            console.log(carrinho)
        }
        else {
            console.log("Produto já adicionado");
        }
    },

    add2(){

        if (carrinho + 2 <= 10) {
            carrinho += 2;
            console.log("Mais dois produtos adicionados ao carrinho")
        }
        else {
            console.log(cheio);
        }
    },
    add3(){
        if (carrinho + 3 <= 10){
            carrinho += 3;
            console.log("Mais três produtos adicionados ao carrinho.")

        }
        else{
            console.log(cheio);
        }
    },
    add4(){
        if (carrinho + 4 <= 10){
            carrinho += 4;
            console.log("Mais quatro produtos adicionado ao carrinho.")
        }
        else{
            console.log(cheio);
        }
    },
    add5(){
        if (carrinho + 5 <= 10){
            carrinho += 5;
            console.log("Mais cinco produtos adicionados ao carrinho.")
        }
        else{
            console.log(cheio);
        }
    }
}
const remover = {
    remover1(){
        if (carrinho - 1 >= 0){
            carrinho -= 1;
            console.log("Um item removido do carrinho com sucesso.")
        }
        else{
            console.log(vazio)
        }
    },
    remover2(){
        if (carrinho - 2 >= 0){
            carrinho -= 2;
            console.log("Dois itens retirados do carrinho com sucesso.")
        }
        else{
            console.log(vazio)
        }
    },
    remover3(){
        if (carrinho - 3 >= 0){
            carrinho -= 3;
            console.log("Três itens retirados do carrinho com sucesso.")
        }
        else{
            console.log(vazio)
        }
    }
}
const quantidade = () => {
    if (carrinho > 0){
        console.log(`Quantidade de produtos no carrinho: ${carrinho}`)
    }
    else{
        console.log("O carrinho está vazio")
    }
}

