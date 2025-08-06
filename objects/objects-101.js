let myBook = {
    title: '1984',
    author: 'George Orwell',
    pageCount: 326
}

console.log(myBook)
console.log(`${myBook.title} by ${myBook.author}`)

myBook.title = 'Animal Farm'

console.log(`${myBook.title} by ${myBook.author}`)


// Chalenge area

// name, age, location

// Andrew is 27 and lives in Kenya

// Increase age by 1 and print message again

let person = {
    firstName: 'Emmanuel',
    age: 23,
    location: 'Nairobi'
}

console.log(`${person.firstName} is ${person.age} and lives in ${person.location}`)

person.age += 1

console.log(`${person.firstName} is ${person.age} and lives in ${person.location}`)
