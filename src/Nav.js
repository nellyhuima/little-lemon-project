import './App.css';

function Nav() {
    return(
        <nav>
            <div>
                <img src="/logo.svg" alt='Little Lemon logo' className='nav-logo' />
            </div>
            <div>
                <ul className='nav-links'>
                    <li><a href='Home'>Home</a></li>
                    <li><a href='About'>About</a></li>
                    <li><a href='Menu'>Menu</a></li>
                    <li><a href='Reservations'>Reservations</a></li>
                    <li><a href='OrderOnline'>Order Online</a></li>
                    <li><a href='LogIn'>Log In</a></li>
                </ul>
            </div>
        </nav>
    )
}




export default Nav;