import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import BookingForm from "./BookingForm";

const times = ["17:00", "18:00"];

test("renders the available times passed from the parent", () => {
  render(<BookingForm availableTimes={times} dispatch={() => {}} />);
  expect(screen.getByRole("option", { name: "17:00" })).toBeInTheDocument();
  expect(screen.getByRole("option", { name: "18:00" })).toBeInTheDocument();
});

test("diners input has HTML5 validation attributes", () => {
  render(<BookingForm availableTimes={times} dispatch={() => {}} />);
  const guests = screen.getByLabelText("Amount of diners");
  expect(guests).toHaveAttribute("min", "1");
  expect(guests).toHaveAttribute("max", "10");
  expect(guests).toBeRequired();
});

test("submit button is disabled when the form is invalid", () => {
  render(<BookingForm availableTimes={times} dispatch={() => {}} />);
  expect(screen.getByRole("button", { name: "Reserve" })).toBeDisabled();
});

test("submit button is enabled when the form is valid", () => {
  render(<BookingForm availableTimes={times} dispatch={() => {}} />);
  fireEvent.change(screen.getByLabelText("Date"), { target: { value: "2099-01-01" } });
  fireEvent.change(screen.getByLabelText("Time"), { target: { value: "17:00" } });
  expect(screen.getByRole("button", { name: "Reserve" })).toBeEnabled();
});

test("shows an error for too many guests", () => {
  render(<BookingForm availableTimes={times} dispatch={() => {}} />);
  fireEvent.change(screen.getByLabelText("Amount of diners"), { target: { value: "20" } });
  expect(screen.getByRole("alert")).toHaveTextContent("Guests must be between 1 and 10.");
});

test("shows an error for a date in the past", () => {
  render(<BookingForm availableTimes={times} dispatch={() => {}} />);
  fireEvent.change(screen.getByLabelText("Date"), { target: { value: "2020-01-01" } });
  expect(screen.getByRole("alert")).toHaveTextContent("The date cannot be in the past.");
});

test("changing the date dispatches UPDATE_TIMES", () => {
  const dispatch = jest.fn();
  render(<BookingForm availableTimes={times} dispatch={dispatch} />);
  fireEvent.change(screen.getByLabelText("Date"), { target: { value: "2099-01-01" } });
  expect(dispatch).toHaveBeenCalledWith({ type: "UPDATE_TIMES", date: "2099-01-01" });
});