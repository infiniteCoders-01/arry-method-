//  premetive type 
let item1 = 7;
let item2 = item1;

console.log("item1 is" , item1)
console.log("item2 is" , item2)
item1++;
console.log("After incrementing item 1")
console.log("item1 is" , item1)
console.log("item2 is" , item2)

// Refrense type 

let ary1 = ["item1","item2"]; //,"item3"
let ary2 = ary1;
console.log("Array 1 is" , ary1)
console.log("Array 2 is" , ary2)
ary1.push("item3")
console.log("After pushing a value in ary1")
console.log("Array 1 is" , ary1)
console.log("Array 2 is" , ary2)