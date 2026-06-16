import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";
import EventPalette from "../components/EventPalette";
import FormContext from "../components/FormContext";
import React from "react";

export default function Cal() {
  const { setSelectedDate } = React.useContext(FormContext);
  const [modelShow, setModelShow] = React.useState(false);

  function addEvent(value, event) {
    const dateValue = value;
    setModelShow(prev => !prev);
    setSelectedDate(dateValue);
  }

  function close() {
    setModelShow(false);
  }

  return (
    <div className="position-relative">
      <div className="card-main border border-secondary rounded text-dark mt-1 ms-1 h-auto">
        <Calendar onClickDay={addEvent} className="border border-0"/>
      </div>
      {modelShow && (
        <div className="position-absolute event-add-box">
          <EventPalette closePalette={close} />
        </div>
      )}
    </div>
  );
}
