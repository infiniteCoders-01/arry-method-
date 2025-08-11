const numbers = [1,2,3,4,5,6,7,8,9,10,11,12,13]

const isEven = function(num){
    return num % 2 === 0 
}

const evenNum = numbers.filter(isEven)
console.log(evenNum)