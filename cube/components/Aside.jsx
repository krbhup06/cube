import { FaAngleDown } from "react-icons/fa6";
import Dropdown from "../components/Dropdown";
export default function Aside() {
  return (
    <>
      <div className="aside">
        <div className="userInfo">User Info</div>
        <div className="navigator">
          <Dropdown text="Link1" subLinks={["Link2","link3"]}/>
          <Dropdown text="Link1" />
        </div>
      </div>
    </>
  );
}
