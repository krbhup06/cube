import React from "react";
import FormContext from "../components/FormContext";

export default function EventPalette({ closePalette }) {
  const { setEvents, selectedDate } = React.useContext(FormContext);

  function handleSubmit(event) {
    event.preventDefault();

    const data = new FormData(event.target);

    const newEvent = {
      eventName: data.get("eventName"),
      priority: data.get("priority"),
      date: selectedDate.toLocaleDateString("en-GB"),
      id: Date.now(),
    };

    setEvents((prev) => [...prev, newEvent]);
    closePalette();
  }

  return (
    <div className="event-form bg-white border border-secondary rounded text-dark mt-1 ms-1 p-1">
      <div className="w-100">
        <div className="d-flex justify-content-between">
          <h5>New Event</h5>
          <button onClick={()=>{closePalette()}} type="button" className="btn btn-secondary py-1 m-0">X</button>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="eventName" className="col-form-label m-0 p-0">
              Name:
            </label>
            <input
              type="text"
              className="form-control m-0 p-0"
              id="eventName"
              name="eventName"
            />
          </div>
          <div>
            <p className="p-0 m-0">Priority of task:</p>

            <div className="d-flex gap-1">
              <input
                type="radio"
                id="normal"
                name="priority"
                value="normal"
                defaultChecked
              />
              <label htmlFor="normal" className="col-form-label">
                Normal
              </label>

              <input type="radio" id="high" name="priority" value="high" />
              <label htmlFor="high" className="col-form-label">
                High
              </label>
            </div>
          </div>
          <button type="submit" className="btn btn-secondary p-1">
            Add
          </button>
        </form>
      </div>
    </div>
  );
}
