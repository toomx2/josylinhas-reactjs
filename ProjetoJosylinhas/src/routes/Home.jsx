//carregando dados
import { useFetch } from "../hooks/useFetch";

const url = "http://localhost:3000/produtos";

//rota dinâmica
import { Link } from "react-router-dom";


const Home = () => {

    const {data: items} = useFetch(url);

    return (
        <div>
            <h1>
                Home
            </h1>
            {/* carregamento de dados!*/}
            <ul className="produtos">
                {items &&
                items.map((item) => (
                    <li key={item.id}>
                        <h2>{item.name}</h2>
                        <p>R$: {item.price}</p>

                        {/* Rota dinâmica */}
                        <Link to={`/produtos/${item.id}`}>Detalhes</Link>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default Home;