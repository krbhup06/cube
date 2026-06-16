import ToDo from "../components/ToDo";
import DateTime from "../components/DateTime";
import Cal from "../components/Calendar";
import EventList from "../components/EventList";
import FormContext from "../components/FormContext";
import HabitTracker from "../components/HabitTracker";
import React from "react";

export default function Container() {
  const [events, setEvents] = React.useState([]);
  const [selectedDate, setSelectedDate] = React.useState(new Date());

  return (
    <>
      <div className="container d-flex flex-column justify-content-center gap-3">
        <div className="container">
          <HabitTracker />
        </div>
        <div className="container d-flex justify-content-evenly">
          <DateTime />
          {
            <FormContext.Provider
              value={{ events, setEvents, selectedDate, setSelectedDate }}
            >
              <Cal />
              <EventList />
            </FormContext.Provider>
          }
          <ToDo />
        </div>
      </div>
    </>
  );
}
