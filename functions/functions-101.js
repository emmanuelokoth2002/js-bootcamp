// Function - input (argument), code, output (return value)

let greetUser = function () {
    console.log('Welcome user!')
}

greetUser()

let square = function (num) {
    let result = num * num
    return result
}

let value = square(3)
let otherValue = square(10)
console.log(value)
console.log(otherValue)

// Chgallenge area

// convertFahrenheitToCelcius
let convertFahrenheitToCelcius = function (fahrenheit) {
    let celcius = (fahrenheit - 32) * 5 / 9
    return celcius
}

// Call a couple of times (32 -> 0) (68 -> 20)
let valueOne = convertFahrenheitToCelcius(32)
let valueTwo = convertFahrenheitToCelcius(68)

// Print the converted values
console.log(valueOne)
console.log(valueTwo)