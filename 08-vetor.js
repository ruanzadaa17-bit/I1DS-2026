// Criando variaveis de o tipo Array (vetor)

var dinos = ["Tiranossauro Rex", "Estegosauro", "Brontossauro", "Tricerátops"];

//Imprimindo os dados em forma de linha
console.log(dinos);
//Imprimindo os dados em froma de tabelas
console.table(dinos);

//length -> "Tamanho" do Array (Quantidade de elementos)
console.log("O Vetor tem", dinos.length, "elementos");

// Imprimir Elememtos a partir do indice
console.log(dinos[2]);

// push -> Adiciona um novo elemento no final da fila
dinos.push("Anquilossauro");
console.table(dinos);
console.log("O vetor agora tem", dinos.length, "elementos");

//unshift -> Adiciona um novo elemento no inicio da fila
dinos.unshift("Velociraptor");
console.table(dinos);
console.log("O vetor agora tem", dinos.length, "elementos");

// Obter um Elemento a partir de indice
console.log("1ª posição: ", dinos[0]);
console.log("4ª posição: ", dinos[3]);
console.log("20 ª posição (não existe):", dinos[20]);
