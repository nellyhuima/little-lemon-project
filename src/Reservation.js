import { useReducer } from "react";
import BookingForm from "./BookingForm";

export const initializeTimes = () => [
    "17:00", "18:00", "19:00", "20:00", "21:00", "22:00",
];

export const updateTimes = (state, action) => {
  switch (action.type) {
    case "UPDATE_TIMES":
      return initializeTimes();
    default:
      return state;
  }
};

function Reservation() {
    const [availableTimes, dispatch] = useReducer(updateTimes, [], initializeTimes);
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
            <BookingForm availableTimes={availableTimes} dispatch={dispatch} />
        </div>
    </div>
  );
}

export default Reservation;