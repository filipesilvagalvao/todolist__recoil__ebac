import React, { useState } from 'react'
import { useSetRecoilState } from 'recoil'
import { todosAtom } from '../state/todos'

export default function TodoInput() {
  const [text, setText] = useState('')
  const setTodos = useSetRecoilState(todosAtom)

  const add = (e) => {
    e.preventDefault()
    const v = text.trim()
    if (!v) return
    setTodos((prev) => [
      { id: Date.now().toString(), text: v, completed: false },
      ...prev,
    ])
    setText('')
  }

  return (
    <form className="todo-input" onSubmit={add}>
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Adicionar tarefa..."
        aria-label="Nova tarefa"
      />
      <button type="submit">Adicionar</button>
    </form>
  )
}
