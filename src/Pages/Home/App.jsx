import { Link } from "react-router-dom";
import React from "react";  

function App() {

    const [valor, setValor] = React.useState(0); // Estado para armazenar o valor do input

    const handleChange = (e) => {
        setValor(e.target.value);
    } // Função para atualizar o estado quando o input mudar

    const handleKeyDown = (e) => {
        if (e.key === 'Enter') {
            <Link to={`/pokemon/${valor}`}></Link>
        }
    } // Função para detectar quando a tecla Enter é pressionada

};

return (
    <div className="home">
        <h1 className="title">Cards Pokemon</h1>
        <input
          type="text"
          value={valor}
          onChange={handleChange}
          placeholder="Digite algo..."
        />
        <Link to={`/pokemon/${valor}`}>
            <button onKeyDown={handleKeyDown}>Buscar</button>
        </Link>
    </div>
)

export default App;