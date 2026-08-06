const idades = [12, 18, 25, 40, 16, 22];

console.log("Menores de 18:");
for (const idade of idades) {
  if (idade < 18) {
    console.log(idade);
  }
}

console.log("Maiores ou iguais a 18:");
for (const idade of idades) {
  if (idade >= 18) {
    console.log(idade);
  }
}