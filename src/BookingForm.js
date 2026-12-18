import { useState } from "react";

function BookingForm({ availableTimes, dispatch }) {
    const [date, setDate] = useState("");
    const [time, setTime] = useState("");
    const [guests, setGuests] = useState(1);
    const [indoors, setIndoors] = useState(false);
    const [outdoors, setOutdoors] = useState(false);
    const [comments, setComments] = useState("");
    const handleReset = () => {
    setDate(""); setTime(""); setGuests(1);
    setIndoors(false); setOutdoors(false); setComments("");
    };

    const today = new Date().toISOString().split("T")[0];

    const errors = {};
    if (!date) errors.date = "Please choose a date.";
    else if (date < today) errors.date = "The date cannot be in the past.";
    if (!time) errors.time = "Please choose a time.";
    if (!guests || guests < 1 || guests > 10) errors.guests = "Guests must be between 1 and 10.";

    const isValid = Object.keys(errors).length === 0;

        return (
            <form
                onSubmit={(e) => {
                e.preventDefault();
                if (!isValid) return;
                alert('Reservation received!');
                }}
            >
            <div className="resQuiz">
                <div className="DateTime">
                    <label htmlFor="res-date">Date</label>
                    <input type="date" id="res-date" required min={today} value={date} onChange={(e) => {
                            setDate(e.target.value);
                            setTime("");
                            dispatch({ type: "UPDATE_TIMES", date: e.target.value });
                        }}
                    />
                    {date && errors.date && <span role="alert">{errors.date}</span>}
                    <label htmlFor="res-time">Time</label>
                    <select id="res-time" required value={time} onChange={(e) => setTime(e.target.value)}>
                        <option value="">Select a time</option>
                        {availableTimes.map((t) => (
                        <option key={t} value={t}>{t}</option>
                        ))}
                    </select>
                </div>
                <div className="Diners">
                    <label htmlFor="guests">Amount of diners</label>
                    <input
                        type="number" id="guests" min={1} max={10} required
                        value={guests} onChange={(e) => setGuests(Number(e.target.value))}
                    />
                    {errors.guests && <span role="alert">{errors.guests}</span>}
                </div>

                <div className="seatPref">
                    <p>Seating preference</p>
                    <label>Indoors
                        <input type="checkbox" checked={indoors} onChange={(e) => setIndoors(e.target.checked)} />
                    </label>
                    <label>Outdoors
                        <input type="checkbox" checked={outdoors} onChange={(e) => setOutdoors(e.target.checked)} />
                    </label>
                </div>

                <div className="comments">
                    <label htmlFor="comments">Additional information</label>
                    <input type="text" id="comments" value={comments} onChange={(e) => setComments(e.target.value)} />
                </div>
                <div className="resCanc">
                    <button type="submit" disabled={!isValid}>Reserve</button>
                    <button type="reset">Cancel</button>
                </div>
            </div>
            </form>
        );
}

export default BookingForm;