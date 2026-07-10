import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import App from './App'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
      <Toaster
        position="bottom-center"
        toastOptions={{
          style: {
            background: '#111111',
            color: '#F8F8F8',
            border: '1px solid rgba(255,255,255,0.12)',
          },
        }}
      />
    </BrowserRouter>
  </React.StrictMode>
)
