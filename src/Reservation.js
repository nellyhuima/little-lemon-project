function Reservation() {
  return (
    <div className="reservation">
        <div className="resInfo">
            <h1>Reserve a table</h1>
            <p>Lorem ipsum dolor sit amet, consectetur a
            dipiscing elit. Vestibulum facilisis ut velit at consequat.
            Maecenas tellus sem, venenatis nec odio at,
            pellentesque luctus erat. Integer placerat gravida.</p>
        </div>

        <div className="resForm">
            <form onSubmit={(e) => { e.preventDefault(); alert('Reservation received!'); }}>
            <div className="resQuiz">
                <div className="DateTime">
                    <p>Date & time</p>
                    <label><input type="date" required/></label>
                    <label><input type="time" required/></label>
                </div>
                <div className="Diners">
                    <p>Amount of diners</p>
                    <label><input type="number" min={1} required/></label>
                </div>
                <div className="seatPref">
                    <p>Seating preference</p>
                    <label>Indoors<input type="checkbox"/></label>
                    <label>Outdoors<input type="checkbox"/></label>
                </div>
                <div className="comments">
                    <p>Additional information</p>
                    <label><input type="text"/></label>
                </div>
                <div className="resCanc">
                    <button type="submit">Reserve</button>
                    <button type="reset">Cancel</button>
                </div>
            </div>
            </form>
        </div>
    </div>
  );
}

export default Reservation;