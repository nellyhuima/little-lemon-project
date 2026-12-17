import './App.css';

function Footer() {
    return(
        <div className='footer'>
            <div>
                <img src='/icons_assets/Logo.svg' alt='logo'/>
            </div>
            <div className='footerCont'>
                <div className='footerNav'>
                    <h2>Doormat Navigation</h2>
                    <ul>
                        <li><a href='Home'>Home</a></li>
                        <li><a href='About'>About</a></li>
                        <li><a href='Menu'>Menu</a></li>
                        <li><a href='Reservations'>Reservations</a></li>
                        <li><a href='OrderOnline'>Order Online</a></li>
                        <li><a href='LogIn'>Log In</a></li>
                    </ul>
                </div>
                <div>
                    <h2>Contact</h2>
                    <ul>
                        <li>Address</li>
                        <li>Phone Number</li>
                        <li>Email</li>
                    </ul>
                </div>
                <div>
                    <h2>Social Media Links</h2>
                    <ul>
                        <li><a href='https://www.instagram.com/'>Instagram</a></li>
                        <li><a href='https://www.facebook.com/'>Facebook</a></li>
                        <li><a href='https://x.com/'>X</a></li>
                    </ul>
                </div>
            </div>
        </div>
    )
}

export default Footer;