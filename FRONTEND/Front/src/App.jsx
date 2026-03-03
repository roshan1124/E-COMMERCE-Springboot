import React from 'react'
import Navbar from './Components/Navbar/Navbar'
import AppRoutes from './routes/AppRoutes'
import Footer from './Components/Footer/Footer'
import './App.css'

function App() {
  return (
    <div className="App">
      <Navbar />
      <main className="main-content">
        <AppRoutes />
      </main>
      <Footer />
    </div>
  )
}

export default App