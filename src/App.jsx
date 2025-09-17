import React, { useEffect, useState } from 'react'

export default function App() {
  const [tasks, setTasks] = useState(() => {
    try {
      const raw = localStorage.getItem('pwa-tasks')
      return raw ? JSON.parse(raw) : []
    } catch (e) {
      return []
    }
  })
  const [text, setText] = useState('')
  const [filter, setFilter] = useState('all')
  const [editingId, setEditingId] = useState(null)
  const [query, setQuery] = useState('')

  useEffect(() => {
    localStorage.setItem('pwa-tasks', JSON.stringify(tasks))
  }, [tasks])

  function addTask(e) {
    e.preventDefault()
    if (!text.trim()) return
    if (editingId) {
      setTasks(prev => prev.map(t => t.id === editingId ? { ...t, title: text } : t))
      setEditingId(null)
      setText('')
      return
    }
    const newTask = { id: Date.now().toString(), title: text.trim(), done: false, createdAt: Date.now() }
    setTasks(prev => [newTask, ...prev])
    setText('')
  }

  function removeTask(id) { setTasks(prev => prev.filter(t => t.id !== id)) }
  function toggleDone(id) { setTasks(prev => prev.map(t => t.id === id ? { ...t, done: !t.done } : t)) }
  function startEdit(t) { setEditingId(t.id); setText(t.title) }
  function clearDone() { setTasks(prev => prev.filter(t => !t.done)) }

  const filtered = tasks.filter(t => {
    if (filter === 'all') return true
    if (filter === 'done') return t.done
    if (filter === 'active') return !t.done
    return true
  }).filter(t => t.title.toLowerCase().includes(query.toLowerCase()))

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8 font-sans">
      <div className="max-w-3xl mx-auto">
        <header className="flex items-center justify-between mb-6">
          <h1 className="text-2xl md:text-3xl font-bold">PWA Task App</h1>
        </header>

        <main className="bg-white shadow-md rounded-lg p-4 md:p-6">
          <form onSubmit={addTask} className="flex gap-2 mb-4">
            <input className="flex-1 p-3 border rounded-md" placeholder="เพิ่มงานใหม่..." value={text} onChange={e => setText(e.target.value)} />
            <button className="px-4 py-3 bg-teal-500 text-white rounded-md" type="submit">{editingId ? 'บันทึก' : 'เพิ่ม'}</button>
          </form>

          <div className="flex gap-2 items-center mb-4">
            <input className="flex-1 p-2 border rounded-md" placeholder="ค้นหา..." value={query} onChange={e => setQuery(e.target.value)} />
            <select value={filter} onChange={e => setFilter(e.target.value)} className="p-2 border rounded-md">
              <option value="all">ทั้งหมด</option>
              <option value="active">ยังไม่เสร็จ</option>
              <option value="done">เสร็จแล้ว</option>
            </select>
            <button onClick={clearDone} className="p-2 border rounded-md">ลบที่เสร็จแล้ว</button>
          </div>

          <ul className="space-y-2 max-h-96 overflow-auto scrollbar-hide">
            {filtered.length === 0 && <li className="text-slate-500">ยังไม่มีงานที่ตรงกับเงื่อนไข</li>}
            {filtered.map(task => (
              <li key={task.id} className="flex items-center justify-between p-2 border rounded-md">
                <div className="flex items-center gap-3">
                  <input type="checkbox" checked={task.done} onChange={() => toggleDone(task.id)} />
                  <div>
                    <div className={"font-medium " + (task.done ? 'line-through text-slate-400' : '')}>{task.title}</div>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button onClick={() => startEdit(task)} className="px-2 py-1 border rounded">แก้ไข</button>
                  <button onClick={() => removeTask(task.id)} className="px-2 py-1 border rounded">ลบ</button>
                </div>
              </li>
            ))}
          </ul>
        </main>
      </div>
    </div>
  )
}