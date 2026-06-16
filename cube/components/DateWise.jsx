import React from "react";
import {MdDelete} from 'react-icons/md'

export default function DateWise(props) {
  const [active, setActive] = React.useState([]);
  const [progress, setProgress] = React.useState(0)

  function handleClick(index) {
    setActive(prev => ({
      ...prev,
      [index]: !prev[index]
    })) 
    }

  React.useEffect(()=>{
    const completed = Object.values(active).filter(Boolean)
    setProgress(Math.ceil((completed.length/9)*100))
  }, [active])



  return (
    <div className="row m-0 mb-1">
      <div className="col-1">{props.date}</div>
      <div className="col-2 p-0 overflow-hidden">
        <div
          className="bg-secondary text-white text-center"
          style={{ width: `${progress}%`, transition: "width 0.3s ease"}}
        >
        {progress}%
        </div>
      </div>
      <div className="col d-flex gap-5 justify-content-start align-items-center">
        {Array.from({length :9},(_, index) => (
          <div
            key={index}
            onClick={() => handleClick(index)}
            className="tickBox border border-secondary rounded"
            style={{
              backgroundColor: active[index] ? "#6c757d" : 'white'
            }}
          ></div>
        ))}
      <button onClick={()=>{props.removeDate(props.id)}} className="btn btn-dark"><MdDelete /></button>
      </div>
    </div>
  );
}
