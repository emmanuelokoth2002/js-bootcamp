// Fetch existing todos from localStorage
const getSavedTodos = function () {
    const todoJSON = localStorage.getItem('todos')

    if (todoJSON !== null) {
        return JSON.parse(todoJSON)
    } else {
        return []
    }
}

// Save todos to localStorage
const saveTodos = function (todos) {
    localStorage.setItem('todos', JSON.stringify(todos))
}

// Render appliaction todos based on filters
const renderTodos = function (todos, filter) {
    let filterTodos = todos.filter(function (todo) {
        return todo.text.toLowerCase().includes(filter.searchTodo.toLowerCase())
    })

    filterTodos = filterTodos.filter(function (todo) {
        return !filter.hideCompleted || !todo.completed
    })

    const incompleteTodos = todos.filter(function (todo) {
        return !todo.completed
    })

    document.querySelector('#todos').innerHTML = ''
    
    const summary = generateSummaryDOM(incompleteTodos)
    document.querySelector('#todos').appendChild(summary)

    filterTodos.forEach(function (todo) {
        document.querySelector('#todos').appendChild(generateTodoDOM(todo))
    })
}

// Generate the DOM elements for an individual note
const generateTodoDOM = function(todo) {
    const todoEl = document.createElement('div')
    const checkbox = document.createElement('input')
    const todoText = document.createElement('span')
    const button = document.createElement('button')

    // setup todo checkbox
    checkbox.setAttribute('type', 'checkbox')
    todoEl.appendChild(checkbox)

    // Setup todo text
    todoEl.appendChild(todoText)
    todoText.textContent = `${todo.text}`

    // Setup todo delete button
    button.textContent = 'x'
    todoEl.appendChild(button)
    
    return todoEl
}

// Get the DOM elements for list summary
const generateSummaryDOM = function (incompleteTodos) {
    const summary = document.createElement('h2')
    summary.textContent = `You have ${incompleteTodos.length} todos left`
    return summary
}