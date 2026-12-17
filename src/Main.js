function Main() {
    return(
        <main>
            <div className="heading">
                <h1>This weeks specials!</h1>
                <button>Online menu</button>
            </div>
            <div className="specials">
                <div className="firstSpec">
                    <img src="/icons_assets/greek salad.jpg" alt="greek salad"/>
                    <div className="foodDesc">
                        <div className="foodDescTitle">
                            <h4>Greek Salad</h4>
                            <h4 className="price"> $ 12.99</h4>
                        </div>
                        <p>Lorem ipsum dolor sit amet, consectetur a
                            dipiscing elit. Vestibulum facilisis ut velit at consequat.
                            Maecenas tellus sem, venenatis nec odio at,
                            pellentesque luctus erat. Integer placerat gravida.</p>
                        <h4>Order a delivery</h4>
                    </div>
                </div>
                <div className="secondSpec">
                    <img src="/icons_assets/bruchetta.svg" alt="bruchetta"/>
                    <div className="foodDesc">
                        <div className="foodDescTitle">
                            <h4>Bruchetta</h4>
                            <h4 className="price">$ 5.99</h4>
                        </div>
                        <p>Lorem ipsum dolor sit amet, consectetur a
                            dipiscing elit. Vestibulum facilisis ut velit at consequat.
                            Maecenas tellus sem, venenatis nec odio at,
                            pellentesque luctus erat. Integer placerat gravida.</p>
                        <h4>Order a delivery</h4>
                    </div>
                </div>
                <div className="thirdSpec">
                    <img src="/icons_assets/lemon dessert.jpg" alt="lemon dessert"/>
                    <div className="foodDesc">
                        <div className="foodDescTitle">
                            <h4>Lemon dessert</h4>
                            <h4 className="price">$ 5.00</h4>
                        </div>
                        <p>Lorem ipsum dolor sit amet, consectetur a
                            dipiscing elit. Vestibulum facilisis ut velit at consequat.
                            Maecenas tellus sem, venenatis nec odio at,
                            pellentesque luctus erat. Integer placerat gravida.</p>
                        <h4>Order a delivery</h4>
                    </div>
                </div>
            </div>
        </main>
    )
}

export default Main;