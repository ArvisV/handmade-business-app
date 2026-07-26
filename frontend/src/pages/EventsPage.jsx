import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function EventsPage() {

  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  const [showModal, setShowModal] = useState(false);

  const [name, setName] = useState("");

  const [startDate, setStartDate] = useState("");

  const navigate = useNavigate();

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

  const createEvent = async () => {
    try {

      const token = localStorage.getItem("token");

      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/api/events`,
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },

          body: JSON.stringify({
            name,
            startDate,
          }),
        }
      );

      const newEvent = await response.json();

      setEvents((prev) => [...prev, newEvent]);

      setShowModal(false);

      setName("");
      setStartDate("");

    } catch (error) {

      console.log(error);
    }
  };

  return (
    <div className="px-5 pt-6 pb-28">

      <div className="flex items-center justify-between">

        <h1 className="text-3xl font-light tracking-tight text-[#3f3a36]">
          Tirdzniecība
        </h1>

        <button
          onClick={() => setShowModal(true)}
          className="bg-[#8c9a6d] text-white px-4 py-2 rounded-xl text-sm"
        >
          + Jauna
        </button>

      </div>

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
            onClick={() => navigate(`/events/${event.id}`)}
            className="bg-white rounded-2xl p-4 border border-[#ece6dc] cursor-pointer"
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
     
     {showModal && (

       <div className="fixed inset-0 bg-black/30 flex items-center justify-center px-5">

         <div className="bg-white rounded-2xl p-5 w-full max-w-sm">

           <h2 className="text-xl mb-4">
             Jauna tirdzniecība
           </h2>

           <input
             type="text"
             placeholder="Nosaukums"
             value={name}
             onChange={(e) => setName(e.target.value)}
             className="w-full border border-[#ece6dc] rounded-xl px-4 py-3 mb-3"
           />

           <input
             type="date"
             value={startDate}
             onChange={(e) => setStartDate(e.target.value)}
             className="w-full border border-[#ece6dc] rounded-xl px-4 py-3 mb-4"
           />

           <div className="flex gap-2">

             <button
               onClick={() => setShowModal(false)}
               className="flex-1 border border-[#ece6dc] rounded-xl py-3"
             >
               Atcelt
             </button>

             <button
               onClick={createEvent}
               className="flex-1 bg-[#8c9a6d] text-white rounded-xl py-3"
             >
               Saglabāt
             </button>

           </div>

         </div>

       </div>

     )}
    </div>
  );
}

export default EventsPage;