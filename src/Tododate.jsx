import React, { useEffect, useState } from "react";

function Tododate() {
  const [time, setTime] = useState("");

  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();
      const currentDate = now.toLocaleDateString();
      const currentTime = now.toLocaleTimeString();
      setTime(`${currentDate} - ${currentTime}`);
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <h2 className="date-time">{time}</h2>
    </>
  );
}

export default Tododate;
