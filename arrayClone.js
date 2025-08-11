
let ary1 = ["item1" , "item2"];
let ary2 = ary1;
//  ================first way to clone array================
// let ary2 = ary1.slice(0)
// let ary2 = [ary1.slice(0).concat("item3","item4","item5"])
//  ==================second way to clone array================== 
// ary2 = [].concat(ary1)
ary1.push("item3")
console.log(ary1===ary2);

console.log(ary1)
console.log(ary2)

// =====================  for loop in array =================
let fruits = ["Apple","mango","banana","peach", "cheary"];
console.log(fruits.length);


for(let i = 0 ; i <= fruits.length -1; i++){
    console.log(fruits[i].toUpperCase());
}

// print result in new arry 

let newfruits = [];


for(let i = 0 ; i < fruits.length; i++){
    newfruits.push(fruits[i].toUpperCase());
}

console.log(newfruits);