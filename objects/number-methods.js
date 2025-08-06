let num = 103.941

// console.log(num.toFixed(2))
console.log(num.toFixed(1))

console.log(Math.round(num))
console.log(Math.floor(num))
console.log(Math.ceil(num))

let min = 10
let max= 20
let randomNum = Math.floor(Math.random() * (max - min + 1)) + min
console.log(randomNum)

// Challenge area
// 1 - 5 - true if correct - false if not correct
let makeGuess = function (number) {
    minVal = 1
    maxVal = 5
    let randomVal = Math.floor(Math.random() * (maxVal - minVal + 1)) + minVal
    console.log(randomVal)
    return number === randomVal
}

console.log(makeGuess(1))