import React from 'react'
import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <div style={{ padding: 24 }}>
      <h1 style={{ marginTop: 0 }}>Welcome to Tichu</h1>
      <p>Choose a table to join, or start a new one.</p>
      <div style={{ marginTop: 16 }}>
        <Link to="/game">Go to Game</Link>
      </div>
    </div>
  )
}


