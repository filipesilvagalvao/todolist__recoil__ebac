import React from 'react'
import { useSetRecoilState } from 'recoil'
import { todosAtom } from '../state/todos'

export default function TodoItem({ todo }) {
  const setTodos = useSetRecoilState(todosAtom)

  const toggle = () =>
    setTodos((prev) => prev.map((t) => (t.id === todo.id ? { ...t, completed: !t.completed } : t)))

  const remove = () => setTodos((prev) => prev.filter((t) => t.id !== todo.id))

  return (
    <li className={`todo-item ${todo.completed ? 'done' : ''}`}>
      <span className="text">{todo.text}</span>
      <div className="actions">
        <button onClick={toggle}>{todo.completed ? 'Desfazer' : 'Concluir'}</button>
        <button onClick={remove} className="remove">
          Remover
        </button>
      </div>
    </li>
  )
}
