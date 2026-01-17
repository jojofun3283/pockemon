import { useEffect, useState } from "react";
import './App.css';


function App() {
  const [pokemons, setPokemons] = useState([]);

  useEffect(() => {
    fetch("https://pokeapi.co/api/v2/pokemon/")
      .then(res => res.json())
      .then(data => {
        Promise.all(
          data.results.map(pokemon =>
            fetch(pokemon.url).then(res => res.json())
          )
        ).then(fullData => setPokemons(fullData));
      });
  }, []);

  return (
    <div className="container">
      {pokemons.map(pokemon => (
        <div className="card" key={pokemon.id}>
          <img
            src={pokemon.sprites.front_default}
            alt={pokemon.name}
          />
          <h3>{pokemon.name}</h3>
        </div>
      ))}
    </div>
  );
}

export default App;
