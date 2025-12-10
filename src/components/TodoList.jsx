import React from 'react'
import { useRecoilValue } from 'recoil'
import { filteredTodosSelector } from '../state/todos'
import TodoItem from './TodoItem'

export default function TodoList() {
  const todos = useRecoilValue(filteredTodosSelector)

  if (!todos || todos.length === 0) return <p className="empty">Nenhuma tarefa</p>

  return (
    <ul className="todo-list">
      {todos.map((t) => (
        <TodoItem key={t.id} todo={t} />
      ))}
    </ul>
  )
}
