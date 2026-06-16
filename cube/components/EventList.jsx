import React from "react";
import Event from "../components/Event";
import FormContext from "../components/FormContext";

export default function EventList() {
  const { events, setEvents } = React.useContext(FormContext);

  const sortedEvents = [...events].sort((a, b) => {
    const [dayA, monthA, yearA] = a.date.split("/");
    const [dayB, monthB, yearB] = b.date.split("/");

    const dateA = new Date(yearA, monthA - 1, dayA);
    const dateB = new Date(yearB, monthB - 1, dayB);

    return dateA - dateB;
  });

  const eventElements = sortedEvents.map((event, index) => (
    <Event
      id={event.id}
      key={index}
      name={event.eventName}
      priority={event.priority}
      date={event.date}
      complete={completeEvent}
    />
  ));

  function completeEvent(id) {
    setEvents((prevItem) => prevItem.filter((item) => item.id != id));
  }

  return (
    <div className="card-main border border-secondary rounded text-dark mt-1 ms-1 overflow-scroll">
      <div className="m-0 p-1 bg-secondary text-white fw-bold text-center">
        Upcoming Events
      </div>
      <div className="m-0 ps-1">{eventElements}</div>
    </div>
  );
}
