import React from 'react'
import { useRecoilState } from 'recoil'
import { filterAtom, todosAtom } from '../state/todos'

export default function Filters() {
  const [filter, setFilter] = useRecoilState(filterAtom)
  const [, setTodos] = useRecoilState(todosAtom)

  return (
    <div className="filters">
      <div className="buttons">
        <button onClick={() => setFilter('all')} className={filter === 'all' ? 'active' : ''}>
          Todas
        </button>
        <button onClick={() => setFilter('completed')} className={filter === 'completed' ? 'active' : ''}>
          Concluídas
        </button>
        <button onClick={() => setFilter('pending')} className={filter === 'pending' ? 'active' : ''}>
          Pendentes
        </button>
      </div>
      <button className="clear" onClick={() => setTodos([])}>
        Limpar todas
      </button>
    </div>
  )
}
