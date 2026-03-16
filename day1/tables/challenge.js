let cources = [
  { name: "pain", price: 10 },
  { name: "lait", price: 15 },
  { name: "ouefs", price: 20 },
];

let total =0;
for(let i =0 ; i < cources.length; i++){
total += cources[i].price;
}

console.log(total);