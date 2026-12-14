import { useState } from 'react'

export default function App() {
  const [count, setCount] = useState(0)
  const [tasks, setTasks] = useState(['Say hello to Mach'])
  const [text, setText] = useState('')

  const add = (e) => {
    e.preventDefault()
    const t = text.trim()
    if (!t) return
    setTasks([...tasks, t])
    setText('')
  }

  return (
    <main className="app">
      <h1>React Starter</h1>
      <p className="sub">React + Vite, built and hosted by Mach.</p>

      <section className="card">
        <h2>Counter</h2>
        <button onClick={() => setCount(count + 1)}>Clicked {count} times</button>
      </section>

      <section className="card">
        <h2>Tasks</h2>
        <form onSubmit={add}>
          <input value={text} onChange={(e) => setText(e.target.value)} placeholder="Add a task" />
          <button type="submit">Add</button>
        </form>
        <ul>
          {tasks.map((t, i) => (
            <li key={i}>{t}</li>
          ))}
        </ul>
      </section>
    </main>
  )
}
