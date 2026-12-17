import { Link } from 'react-router-dom';
import './App.css';

function Nav() {
    return (
        <nav>
            <div>
                <img src="/logo.svg" alt="Little Lemon logo" className="nav-logo"/>
            </div>
            <div>
                <ul className="nav-links">
                    <li><Link to="/">Home</Link></li>
                    <li><Link to="/about">About</Link></li>
                    <li><Link to="/menu">Menu</Link></li>
                    <li><Link to="/reservations">Reservations</Link></li>
                    <li><Link to="/order-online">Order Online</Link></li>
                    <li><Link to="/login">Log In</Link></li>
                </ul>
            </div>
        </nav>
    );
}

export default Nav;