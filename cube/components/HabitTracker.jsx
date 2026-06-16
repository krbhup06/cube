import React from "react";
import DateWise from "../components/DateWise";
import { FaRunning, FaReadme, FaCalendar, FaPlus } from "react-icons/fa";
import { CgGym } from "react-icons/cg";
import { GiProgression, GiNightSleep, GiMeditation } from "react-icons/gi";
import { LuGlassWater } from "react-icons/lu";
import {
  MdBreakfastDining,
  MdLunchDining,
  MdDinnerDining,
} from "react-icons/md";
import { SiMinds } from "react-icons/si";
import { Tooltip } from "bootstrap";

export default function HabitTracker() {
  const [date, setDate] = React.useState([]);
  const dateRef= React.useRef()
  const dateCount = React.useRef(0)

  function removeDate(num){
    setDate((prev) => prev.filter(item => item.id != num))
  }

  React.useEffect(() => {
    const toolTipTriggerList = document.querySelectorAll(
      '[data-bs-toggle="tooltip"]',
    );

    toolTipTriggerList.forEach((e) => new Tooltip(e));
  }, []);

  function addLine(){
    if (dateRef.current.value !== ""){
    const dateValue = new Date(dateRef.current.value)
    console.log(dateRef.current.value)
    const formattedDate = dateValue.toLocaleDateString("en-GB", {day: 'numeric', month: "long"})
    setDate(prev => [...prev, {"id": dateCount.current++,"date":formattedDate}])
  }}

  return (
    <div className="border border-secondary m-1">
      <h2 className="ps-3 bg-secondary text-white m-0">
        Habit Tracker Dashboard
      </h2>
      <div className="row m-4 ">
        <div className="col-1 m-0 mb-3 text-center">
          <FaCalendar /> Date
        </div>
        <div className="col-2 m-0 mb-3 text-center">
          <GiProgression /> Progress
        </div>
        <div className="col-9 mb-3 d-flex gap-5 justify-content-start align-items-center">
          <div
            className="fs-4 pe-1"
            data-bs-toggle="tooltip"
            data-bs-placement="top"
            data-bs-title="Outdoor/Walk-30 min"
          >
            <FaRunning />
          </div>
          <div
            className="fs-4"
            data-bs-toggle="tooltip"
            data-bs-placement="top"
            data-bs-title="Gym/Strength Training"
          >
            <CgGym />
          </div>
          <div
            className="fs-4"
            data-bs-toggle="tooltip"
            data-bs-placement="top"
            data-bs-title="Reading"
          >
            <FaReadme />
          </div>
          <div
            className="fs-4"
            data-bs-toggle="tooltip"
            data-bs-placement="top"
            data-bs-title="Water Intake"
          >
            <LuGlassWater />
          </div>
          <div
            className="fs-4 pe-1"
            data-bs-toggle="tooltip"
            data-bs-placement="top"
            data-bs-title="Sleep- 8 hrs"
          >
            <GiNightSleep />
          </div>
          <div
            className="fs-4"
            data-bs-toggle="tooltip"
            data-bs-placement="top"
            data-bs-title="Breakfast"
          >
            <MdBreakfastDining />
          </div>
          <div
            className="fs-4"
            data-bs-toggle="tooltip"
            data-bs-placement="top"
            data-bs-title="Lunch"
          >
            <MdLunchDining />
          </div>
          <div
            className="fs-4"
            data-bs-toggle="tooltip"
            data-bs-placement="top"
            data-bs-title="Dinner"
          >
            <MdDinnerDining />
          </div>
          <div
            className="fs-4"
            data-bs-toggle="tooltip"
            data-bs-placement="top"
            data-bs-title="Meditation - 30 min"
          >
            <GiMeditation />
          </div>
        </div>
        {date.map(item => {
          return <DateWise date={item.date} key={item.id} removeDate={removeDate} id={item.id}/>;
        })}
      </div>
      <div className="m-3 text-center">
        <input type="date" ref={dateRef}/>
        <FaPlus className="m-3" onClick={addLine}/>
      </div>
    </div>
  );
}
