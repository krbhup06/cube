import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";
import EventPalette from "../components/EventPalette";
import React from "react";

export default function Cal() {
  const [modelShow, setModelShow] = React.useState(false);
  const [date, setDate] = React.useState(new Date());


  function addEvent(value, event) {
    const dateValue = value;
    setModelShow((prevShow) => !prevShow);
    setDate(dateValue);
    console.log(dateValue.toLocaleDateString('en-gb'))
  }

  return (
    <div className="position-relative">
      <div className="card-main border border-secondary rounded text-dark mt-1 ms-1 h-auto">
        <Calendar
          onClickDay={addEvent}
        />
      </div>
      {modelShow && (
        <div className="position-absolute event-add-box">
          <EventPalette />
        </div>
      )}
    </div>
  );
}
