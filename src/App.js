import React, { useState } from "react";
import "./App.css";

const API_KEY = "1eedb815";

function App() {
  const [busqueda, setBusqueda] = useState("");
  const [peliculas, setPeliculas] = useState([]);
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState("");

  const buscar = async () => {
    if (busqueda.trim() === "") return;
    setCargando(true);
    setError("");
    setPeliculas([]);

    try {
      const res = await fetch(
        `https://www.omdbapi.com/?s=${busqueda}&apikey=${API_KEY}`
      );
      const data = await res.json();

      if (data.Response === "True") {
        setPeliculas(data.Search);
      } else {
        setError("No se encontraron resultados.");
      }
    } catch (e) {
      setError("Error al conectar con la API.");
    }

    setCargando(false);
  };

  return (
    <div className="container">
      <h1>🎬 Buscador de Películas</h1>

      <div className="input-row">
        <input
          type="text"
          placeholder="Busca una película..."
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && buscar()}
        />
        <button onClick={buscar}>Buscar</button>
      </div>

      {cargando && <p className="mensaje">Buscando...</p>}
      {error && <p className="mensaje error">{error}</p>}

      <div className="grid">
        {peliculas.map((pelicula) => (
          <div key={pelicula.imdbID} className="card">
            <img
              src={
                pelicula.Poster !== "N/A"
                  ? pelicula.Poster
                  : "https://via.placeholder.com/200x300?text=Sin+imagen"
              }
              alt={pelicula.Title}
            />
            <div className="info">
              <h3>{pelicula.Title}</h3>
              <span>{pelicula.Year}</span>
              <span className="tipo">{pelicula.Type}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;