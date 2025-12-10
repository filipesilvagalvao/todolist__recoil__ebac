import { atom, selector } from 'recoil'

const TODOS_KEY = 'todos_v1'
const FILTER_KEY = 'todos_filter_v1'

const localStorageEffect = (key) => ({ setSelf, onSet }) => {
  try {
    const saved = localStorage.getItem(key)
    if (saved != null) setSelf(JSON.parse(saved))
  } catch (e) {
    
  }
  onSet((newValue) => {
    try {
      if (newValue === undefined) {
        localStorage.removeItem(key)
      } else {
        localStorage.setItem(key, JSON.stringify(newValue))
      }
    } catch (e) {
      
    }
  })
}

export const todosAtom = atom({
  key: 'todosAtom',
  default: [],
  effects_UNSTABLE: [localStorageEffect(TODOS_KEY)],
})

export const filterAtom = atom({
  key: 'filterAtom',
  default: 'all',
  effects_UNSTABLE: [localStorageEffect(FILTER_KEY)],
})

export const filteredTodosSelector = selector({
  key: 'filteredTodosSelector',
  get: ({ get }) => {
    const todos = get(todosAtom)
    const filter = get(filterAtom)
    if (filter === 'all') return todos
    if (filter === 'completed') return todos.filter((t) => t.completed)
    return todos.filter((t) => !t.completed)
  },
})
