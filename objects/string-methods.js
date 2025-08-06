let name = ' Emmanuel Otieno '

// Length property
console.log(name.length)

// convert to upper case
console.log(name.toUpperCase())

// convert to lowercase
console.log(name.toLowerCase())

// Includes method
let password = 'abc123098'
console.log(password.includes('password'))

// trim
console.log(name.trim())

// challenge

// isValidPassword
// length is more than 8 - and it doesnt contain the word password

let isValidPassword = function(stringpassword) {
    return (stringpassword.length >= 8) && (!stringpassword.includes('password'))
}

console.log(isValidPassword('asdfp'))
console.log(isValidPassword('abc123!@#$%^&'))
console.log(isValidPassword('asdfpasswordfpoi'))