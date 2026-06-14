import React from "react";

export default function DateTime() {
  const [time, setTime] = React.useState(new Date());

  React.useEffect(() => {
    const interval = setInterval(() => {
      setTime(new Date());
    }, 1000);
  });

  return (
    <div className="card-sm border border-secondary rounded text-dark mt-1 ms-1">
      <div className="h-50 bg-secondary text-light d-flex justify-content-center align-items-center fs-3">
        {time.toLocaleTimeString("en-IN", {
          hour12: false,
        })}
      </div>
      <div className="h-50 bg-white text-secondary d-flex justify-content-center  align-items-center fs-4">
        {time.toLocaleDateString("en-IN", {
          day: "numeric",
          month: "long",
          year: "numeric",
        })}
      </div>
    </div>
  );
}
