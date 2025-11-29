import { useEffect, useState } from "react";
import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import interactionPlugin from "@fullcalendar/interaction";
import Card from "../components/ui/Card";
import { api } from "../api/apiClient";

export default function CalendarView() {
  const [events, setEvents] = useState([]);

  useEffect(() => {
    api("/calls/events").then((res) => setEvents(res.data));
  }, []);

  return (
    <Card>
      <h1 className="text-2xl font-semibold mb-4">Follow-Up Calendar</h1>

      <FullCalendar
        plugins={[dayGridPlugin, interactionPlugin]}
        initialView="dayGridMonth"
        events={events}
        height="80vh"
      />
    </Card>
  );
}
