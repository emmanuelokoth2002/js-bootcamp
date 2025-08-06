// Global Scope (convertFahrenheitToCelcius, valueOne, valueTwo)
    // Local Scope (fahrenheit, celcius)
        // Local Scope (isFreezing)

let convertFahrenheitToCelcius = function (fahrenheit) {
    let celcius = (fahrenheit - 32) * 5 / 9

    if (celcius <= 0) {
        let isFreezing = true
    }

    return celcius
}

let valueOne = convertFahrenheitToCelcius(32)
let valueTwo = convertFahrenheitToCelcius(68)

console.log(valueOne)
console.log(valueTwo)