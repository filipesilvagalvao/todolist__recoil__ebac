import React from 'react'
import TodoInput from './TodoInput'
import TodoList from './TodoList'
import Filters from './Filters'

export default function TodoApp() {
  return (
    <div className="todo-app">
      <h1>To Do</h1>
      <TodoInput />
      <Filters />
      <TodoList />
    </div>
  )
}
