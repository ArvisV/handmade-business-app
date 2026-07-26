import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

function EventDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [event, setEvent] = useState(null);
  const [expenses, setExpenses] = useState([]);

  useEffect(() => {
    const fetchEvent = async () => {
      try {
        const token = localStorage.getItem("token");

        const response = await fetch(
          `${import.meta.env.VITE_API_URL}/api/events/${id}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const data = await response.json();
        setEvent(data);
      } catch (error) {
        console.log(error);
      }
    };

    const fetchExpenses = async () => {
      try {
        const token = localStorage.getItem("token");

        const response = await fetch(
          `${import.meta.env.VITE_API_URL}/api/events/${id}/expenses`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const data = await response.json();
        setExpenses(data);
      } catch (error) {
        console.log(error);
      }
    };

    fetchEvent();
    fetchExpenses();
  }, [id]);

  if (!event) {
    return (
      <div className="px-5 pt-6">
        Loading...
      </div>
    );
  }

  return (
    <div className="px-5 pt-6 pb-28 bg-[#f8f6f3] min-h-screen">

      {/* Atpakaļ */}
      <button
        onClick={() => navigate("/events")}
        className="flex items-center gap-2 text-[#7b736d] hover:text-[#3f3a36] mb-6"
      >
        ← Atpakaļ
      </button>

      {/* Nosaukums */}
      <h1 className="text-4xl font-light text-[#3f3a36]">
        {event.name}
      </h1>

      <p className="text-[#7b736d] mt-2">
        {new Date(event.startDate).toLocaleDateString("lv-LV")}
      </p>

      {/* Statistika */}
      <div className="grid grid-cols-2 gap-4 mt-8">

        <div className="bg-white rounded-2xl shadow-sm p-5">
          <p className="text-sm text-[#7b736d]">
            Ieņēmumi
          </p>

          <p className="text-3xl font-light mt-3">
            €0.00
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-sm p-5">
          <p className="text-sm text-[#7b736d]">
            Peļņa
          </p>

          <p className="text-3xl font-light mt-3">
            €0.00
          </p>
        </div>

      </div>

      {/* Izmaksas */}
      <div className="bg-white rounded-2xl shadow-sm p-5 mt-6">

        <div className="flex justify-between items-center mb-4">

          <h2 className="text-lg font-medium">
            Izmaksas
          </h2>

          <button className="text-sm text-[#6d8a60] font-medium">
            + Pievienot
          </button>

        </div>

        {expenses.length === 0 ? (

          <p className="text-sm text-[#7b736d]">
            Pagaidām nav pievienotu izmaksu
          </p>

        ) : (

          expenses.map((expense) => (
            <div
              key={expense.id}
              className="flex justify-between items-center py-3 border-b last:border-b-0"
            >
              <span>{expense.title}</span>

              <span>
                €{Number(expense.amount).toFixed(2)}
              </span>
            </div>
          ))

        )}

      </div>
            {/* Pārdotie produkti */}
      <div className="bg-white rounded-2xl shadow-sm p-5 mt-6">

        <div className="flex justify-between items-center mb-4">

          <h2 className="text-lg font-medium">
            Pārdotie produkti
          </h2>

          <button className="text-sm text-[#6d8a60] font-medium">
            + Pārdot
          </button>

        </div>

        <p className="text-sm text-[#7b736d]">
          Pagaidām nav pārdošanu
        </p>

      </div>

    </div>
  );
}

export default EventDetailsPage;