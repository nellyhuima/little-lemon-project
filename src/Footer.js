import './App.css';

function Footer() {
    return(
        <div className='footer'>
            <div>
                <p>Logo image</p>
            </div>
            <div>
                <div>
                    <h3>Doormat Navigation</h3>
                    <ul>
                        <li>Home</li>
                        <li>About</li>
                        <li>Menu</li>
                        <li>Reservations</li>
                        <li>Order Online</li>
                        <li>Log In</li>
                    </ul>
                </div>
                <div>
                    <h3>Contact</h3>
                    <ul>
                        <li>Address</li>
                        <li>Phone Number</li>
                        <li>Email</li>
                    </ul>
                </div>
                <div>
                    <h3>Social Media Links</h3>
                    <ul>
                        <li>Instagram</li>
                        <li>Facebook</li>
                        <li>X</li>
                    </ul>
                </div>
            </div>
        </div>
    )
}

export default Footer;