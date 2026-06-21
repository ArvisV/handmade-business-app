import { useEffect, useState } from "react";

function EventsPage() {

  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {

    const fetchEvents = async () => {

      try {

        const token = localStorage.getItem("token");

        const response = await fetch(
          `${import.meta.env.VITE_API_URL}/api/events`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const data = await response.json();

        setEvents(data);

      } catch (error) {

        console.log(error);

      } finally {

        setLoading(false);
      }
    };

    fetchEvents();

  }, []);

  return (
    <div className="px-5 pt-6 pb-28">

      <h1 className="text-3xl font-light tracking-tight text-[#3f3a36]">
        Tirdzniecība
      </h1>

      <p className="text-sm text-[#7b736d] mt-1">
        {events.length} tirdzniecības
      </p>

      {loading && (
        <p className="mt-4 text-sm text-[#7b736d]">
          Loading...
        </p>
      )}

      <div className="space-y-3 mt-6">

        {events.map((event) => (

          <div
            key={event.id}
            className="bg-white rounded-2xl p-4 border border-[#ece6dc]"
          >

            <h3 className="font-medium text-[#3f3a36]">
              {event.name}
            </h3>

            <p className="text-sm text-[#7b736d] mt-1">
              {event.status}
            </p>

          </div>

        ))}

      </div>

    </div>
  );
}

export default EventsPage;