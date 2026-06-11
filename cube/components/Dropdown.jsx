import { FaAngleDown } from "react-icons/fa6";
import React from "react";

export default function Dropdown(props) {
  const [open, setOpen] = React.useState(false);

  const subLinks = props.subLinks || []
  const displaySubLinks = subLinks.map(link => (
  <p key={link}>{link}</p>
));

  return (
    <>
      <div
        onClick={() =>setOpen(prevOpen => !prevOpen) }
      >
        <div className="nav-link">
          <p>{props.text}</p>
          <FaAngleDown className={open ? "arrow up" : "arrow"} />
        </div>
        <div className={open ? "sub-link open" : "sub-link"}>
          {displaySubLinks}
        </div>
      </div>
    </>
  );
}
