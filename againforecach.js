

const ary = [1, 22, 13, 24, 54]

function mul(num, index) {
    //    console.log("the index is" +  " " +index)
    console.log(`the index is ${index}`)
    console.log(num * 2)
}


//  mul(ary[0] , 0)  
//  for(let i = 0 ; i < ary.length ; i++){
//     console.log(`the index is ${i} the number is ${ary[i]*2} `)
//  }



ary.forEach(mul)



let obj = [
    { name: "ali", class: 12 },
    { name: "ahmad", class: 10 },
    { name: "hamza", class: 12 },
    { name: "muzamil", class: 11 },
    { name: "huzaifa", class: 9 }
]


// obj.forEach(function (nam){
//       console.log(nam.name)
// })

obj.forEach(a => {
   console.log(`the name is ${a.name} the class is ${a.class} `)
} )


