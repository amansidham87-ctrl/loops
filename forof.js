// for of loop 


//using array


const car=["bmw", "ford","audi","honda"];




for(let x of car){
    console.log(` ${x}`);

};


//using string


let laguage="javascript";

for(let x of laguage){
    console.log(`${x}`);
};



//using map method


const fastfood=new Map([
    ["burger",500],
    ["pizza",400],
    ["fries",200],
]);



for(let[key,value]of fastfood){
    console.log(`${key}: ${value}`);
};


//using set method


const letters=new Set(["a","b","c","d"]);


for(let x of letters){
    console.log(`${x}`);
};


//using object and property with iterating

let person={
    name:"navjot",
    age:20,
    city:"jalanndhar",
};

for(let x of Object.keys(person)){
    console.log(`${x}: ${person[x]}`);
};