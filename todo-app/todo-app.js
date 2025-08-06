import { v4 as uuidv4 } from 'https://cdn.skypack.dev/uuid';

const todos = getSavedTodos()

const filter = {
    searchTodo: '',
    hideCompleted: false
}

renderTodos(todos, filter)

document.querySelector('#search-text').addEventListener('input', function (e) {
    filter.searchTodo = e.target.value
    renderTodos(todos, filter)
})

document.querySelector('#todo-form').addEventListener('submit', function (e) {
    e.preventDefault()
    todos.push({
        id: uuidv4(),
        completed: false,
        text: e.target.elements.newtodo.value
    })
    saveTodos(todos)
    e.target.elements.newtodo.value = ''
    renderTodos(todos, filter)
})

document.querySelector('#hide-completed').addEventListener('change', function (e) {
    filter.hideCompleted = e.target.checked
    renderTodos(todos, filter)
})