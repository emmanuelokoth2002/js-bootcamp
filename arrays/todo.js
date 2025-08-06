const todos = [{
    completed: true,
    text: 'wash compound'
}, {
    completed: false,
    text: 'walk the dog'
}, {
    completed: true,
    text: 'wash clothes'
}, {
    completed: false,
    text: 'do some coding'
}, {
    completed: true,
    text: 'go to gym'
}]

const sortTodos = function (todos) {
    todos.sort(function (a) {
        if (!a.completed){
            return -1
        } 
    })
}

const deleteTodo = function (todos, todoText) {
    const index = todos.findIndex(function (todo) {
        return todo.text.toLowerCase() === todoText.toLowerCase()
    })

    if (index > -1) {
        todos.splice(index, 1)
    }
}

// deleteTodo(todos, '!!walk the dog')
// console.log(todos)

sortTodos(todos)
console.log(todos)