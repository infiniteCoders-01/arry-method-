let num = [1,24,33,42,56,61,73]

function multiplyBy2(number , index){
    // console.log(`index is ${index} `);
    console.log(`index is ${index} and number is ${number} `);
    // console.log(number*2);
    // console.log(`${number}*2 = ${number*2}`);
}


// multiplyBy2(num[0] , 0)

// for(let i = 0 ; i < num.length; i++){
//     multiplyBy2(num[i] , i)
// }


// num.forEach(multiplyBy2);


// num.forEach(function(num,index){
//     console.log(`index is ${index} and number is ${num}`)
// });


// num.forEach((num , b)=>{
//     console.log(` index is ${b} number is ${num}`)
// });

// num.forEach((num )=>{
//     console.log(`${num} * 2 = ${num*2}`)
// });



// real use case 

let users = [
    {firstname : "Ali" , age : 18 },
    {firstname : "Ahmad" , age : 45 },
    {firstname : "hamza" , age : 22 },
    {firstname : "Kashif" , age : 19 },
    {firstname : "Kamran" , age : 14 }
];


// users.forEach(function(user){
//     console.log(user.firstname)
// })


// with the use of for of loop 

for(data of users){
      console.log(data.firstname , data.age)
}
