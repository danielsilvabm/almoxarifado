import { Link, useLocation } from "react-router-dom";
import "./Navbar.css";


export default function Navbar(){
const loc = useLocation();
return (
<header className="navbar">
    <div className="container nav-inner">
    <div className="brand">Almoxarifado</div>
        <nav>
            <ul>
                <li className={loc.pathname === "/" ? "active" : ""}><Link to="/">Home</Link></li>
                <li className={loc.pathname === "/estoque" ? "active" : ""}><Link to="/estoque">Estoque</Link></li>
                <li className={loc.pathname === "/ferramentas" ? "active" : ""}><Link to="/ferramentas">Ferramentas</Link></li>
                <li className={loc.pathname === "/equipamentos" ? "active" : ""}><Link to="/equipamentos">Equipamentos</Link></li>
                <li className={loc.pathname === "/relatorios" ? "active" : ""}><Link to="/relatorios">Relatórios</Link></li>
                <li className={loc.pathname === "/config" ? "active" : ""}><Link to="/config">Config</Link></li>
            </ul>
        </nav>
    </div>
</header>
);
}