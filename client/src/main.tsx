import { createRoot } from 'react-dom/client'
import './index.css'
import { BrowserRouter, Route, Routes } from 'react-router'
import MainLayout from './pages/MainLayout.tsx'
import Home from './pages/Home.tsx'
import About from './pages/About.tsx'

createRoot(document.getElementById('root')!).render(
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<MainLayout />}>
            <Route path="/" element={<Home/>} />
            <Route path="about" element={<About/>} />
      </Route>
    </Routes>
  </BrowserRouter>,
)
