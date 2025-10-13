import React from 'react'
import { Link, Outlet } from 'react-router-dom'

export default function App() {
  return (
    <div style={{ minHeight: '100%', display: 'flex', flexDirection: 'column' }}>
      <header style={{ padding: 16, borderBottom: '1px solid #444', display: 'flex', gap: 16, background: '#111' }}>
        <Link to="/">Home</Link>
        <Link to="/game">Game</Link>
      </header>
      <main style={{ flex: 1 }}>
        <Outlet />
      </main>
    </div>
  )
}


