import { FaBookmark, FaRegBookmark } from "react-icons/fa6";
import TaskList from "../components/TaskList";
import React from "react";

export default function ToDo() {
  const count = React.useRef(0);

  const [listItems, setListItems] = React.useState([]);

  const inputRef = React.useRef();

  function addTask() {
    const value = inputRef.current.value.trim()

    if (!value) {
      return;
    }
    setListItems((prevItems) => [
      ...prevItems,
      { title: value, id: count.current++ },
    ]);

    inputRef.current.value = ""
  }

  function complete(id) {
    setListItems((prevItem) => prevItem.filter((item) => item.id != id));
  }

  return (
    <div className="card-main border border-secondary rounded text-dark mt-1 ms-1 overflow-scroll">
      <p className="mb-1 p-1 fw-bold bg-secondary text-white text-center">To-Do</p>
      <div className="d-flex justify-content-between px-1">

        <input ref={inputRef} type="text" className="w-75" />

        <div type="button" className="btn btn-secondary" onClick={addTask}>
          &#10009;
        </div>
      </div>
      <div className="mt-0 p-0">
        {listItems.map((item) => (
          <TaskList
            title={item.title}
            key={item.id}
            id={item.id}
            complete={complete}
          />
        ))}
      </div>
    </div>
  );
}
