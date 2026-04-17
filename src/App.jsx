import React, { useState } from 'react'
import './App.css'

function App() {
  // Definimos un "estado" para el tema (Claro u Oscuro)
  // darkMode es la variable, setDarkMode es la función para cambiarla
  const [darkMode, setDarkMode] = useState(false);

  return (
    // Usamos una plantilla de cadena para cambiar la clase CSS según el estado
    <div className={darkMode ? "app-container dark" : "app-container light"}>
      <header>
        <h1>🚀 Tutor de Idiomas IA</h1>
        {/* Botón para cambiar el tema */}
        <button onClick={() => setDarkMode(!darkMode)}>
          {darkMode ? '☀️ Modo Claro' : '🌙 Modo Oscuro'}
        </button>
      </header>

      <main>
        <p>Bienvenido, Jony. Aquí construiremos tu profesor nativo.</p>
        <div className="card">
          <p>Estado del proyecto: <strong>Estructura Base Lista</strong></p>
        </div>
      </main>
    </div>
  )
}

export default App