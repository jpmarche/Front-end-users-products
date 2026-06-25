import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import {RouterApp} from './Router/RouterApp'
import "./styles/styles.css"

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterApp />
  </StrictMode>,
)
