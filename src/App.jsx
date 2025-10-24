import React from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import HomeTerminal from './pages/HomeTerminal'
import Lab from './pages/Lab'

export default function App(){
  return (
    <div className="min-h-screen bg-black text-green-300">
      <header className="p-4 flex justify-between items-center max-w-6xl mx-auto">
        <div className="font-mono text-lg">M. Muhaimin • muhaimin.dev</div>
        <nav className="flex items-center gap-4">
          <Link to="/" className="font-mono text-sm hover:underline">Home</Link>
          <Link to="/lab" className="font-mono text-sm hover:underline">Lab</Link>
        </nav>
      </header>

      <main className="max-w-6xl mx-auto p-4">
        <Routes>
          <Route path='/' element={<HomeTerminal />} />
          <Route path='/lab' element={<Lab />} />
        </Routes>
      </main>
    </div>
  )
}
