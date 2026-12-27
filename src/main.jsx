import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter, MemoryRouter } from 'react-router-dom'
import App from './App'
import { ProgressProvider } from './hooks/useGameProgress'
import './styles/global.css'

const Router = typeof __MEMORY__ !== 'undefined' ? MemoryRouter : BrowserRouter
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode><Router><ProgressProvider><App /></ProgressProvider></Router></React.StrictMode>
)
