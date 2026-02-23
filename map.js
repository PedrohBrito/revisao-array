const precosEmReais = [10, 20, 30];

const precosEmDolares = precosEmReais.map(preco => preco * 5);
console.log(precosEmDolares); 


const precosEmRublos = precosEmReais.map(preco => preco * 14.85);
console.log(precosEmRublos);


const temperaturasEmCelsius = [0, 20, 30, 40];

const temperaturasEmFahrenheit = temperaturasEmCelsius.map(temp => (temp * 9/5) + 32);
console.log(temperaturasEmFahrenheit);