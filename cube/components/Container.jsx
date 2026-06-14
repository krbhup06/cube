import ToDo from "../components/ToDo";
import DateTime from "../components/DateTime";
import Cal from "../components/Calendar";
import EventList from "../components/EventList";

export default function Container() {
  return (
    <>
      <div className="container">
        <Cal />
        <EventList />
      </div>
    </>
  );
}
