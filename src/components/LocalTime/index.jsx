"use client";
import { useEffect, useState } from "react";
import { TIME_ZONE, TIME_ZONE_LABEL } from "@/data/site";

// Shows *my* local time (not the visitor's), so people know when I'm likely to reply.
export default function LocalTime() {
  const [time, setTime] = useState("");

  useEffect(() => {
    const update = () =>
      setTime(
        new Date().toLocaleTimeString("en-US", {
          hour: "2-digit",
          minute: "2-digit",
          timeZone: TIME_ZONE,
        }) + ` ${TIME_ZONE_LABEL}`
      );
    update();
    const id = setInterval(update, 10000);
    return () => clearInterval(id);
  }, []);

  return <p suppressHydrationWarning>{time}</p>;
}
