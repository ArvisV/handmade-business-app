import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  Wallet,
  X,
  CalendarDays,
  MoreHorizontal,
  Circle,
  Trash2,
} from "lucide-react";
import marketBanner from "../assets/images/market-banner.png";

function EventDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [event, setEvent] = useState(null);
  const [expenses, setExpenses] = useState([]);
  const [showExpenseModal, setShowExpenseModal] = useState(false);
  const [expenseTitle, setExpenseTitle] = useState("");
  const [expenseAmount, setExpenseAmount] = useState("");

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

    const saveExpense = async () => {
      if (!expenseTitle.trim()) {
        alert("Lūdzu ievadi izmaksas nosaukumu.");
        return;
      }

      if (!expenseAmount || Number(expenseAmount) <= 0) {
        alert("Lūdzu ievadi derīgu summu.");
        return;
      }

      try {
        const token = localStorage.getItem("token");

        const response = await fetch(
          `${import.meta.env.VITE_API_URL}/api/events/${id}/expenses`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify({
              title: expenseTitle,
              amount: Number(expenseAmount),
            }),
          }
        );

        if (!response.ok) {
          throw new Error("Neizdevās saglabāt izmaksas");
        }

        setShowExpenseModal(false);
        setExpenseTitle("");
        setExpenseAmount("");

        await fetchExpenses();
      } catch (error) {
        console.log(error);
      }
    };

    const deleteExpense = async (expenseId) => {
      try {
        const token = localStorage.getItem("token");

        const response = await fetch(
          `${import.meta.env.VITE_API_URL}/api/events/expenses/${expenseId}`,
          {
            method: "DELETE",
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        if (!response.ok) {
          throw new Error("Neizdevās dzēst izmaksas");
        }

        await fetchExpenses();
      } catch (error) {
        console.log(error);
      }
    };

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
      <div className="relative mt-4 overflow-hidden rounded-3xl border border-[#F7DDB8] bg-gradient-to-r from-[#FFFDF9] via-[#FFF7EC] to-[#FFF3E3]">

        {/* Banner image */}
        <img
          src={marketBanner}
          alt="Market banner"
          className="absolute inset-0 h-full w-full object-cover object-right"
        />

        {/* Menu */}
        <button
          className="absolute top-5 right-5 z-20 flex h-10 w-10 items-center justify-center rounded-2xl bg-white/90 shadow-sm"
        >
          <MoreHorizontal size={20} />
        </button>

        {/* Content */}
        <div className="relative z-10 max-w-[55%] px-6 pt-8 pb-7">

          <h1 className="text-[2.05rem] font-medium leading-tight text-[#2F2926]">
            {event.name}
          </h1>

          <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#EEF8E8] px-3 py-1">

            <Circle
              size={10}
              fill="#63B64F"
              color="#63B64F"
            />

            <span className="text-sm font-medium text-[#4B8A3E]">
              Aktīvs
            </span>

          </div>

          <div className="mt-4 flex items-center gap-2 text-[#7B736D]">

            <CalendarDays size={18} />

            <span>
              {new Date(event.startDate).toLocaleDateString("lv-LV")}
            </span>

          </div>

        </div>

      </div>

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
      <div className="mt-6 rounded-3xl border border-[#F7DDB8] bg-[#FFF9F2] p-4">

        <div className="flex items-center justify-between mb-4">

          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white border border-[#F6D8AE] text-[#E58A00]">
              <Wallet size={20} />
            </div>

            <h2 className="text-xl font-medium text-[#2F2926]">
              Izmaksas
            </h2>
          </div>

          <button
            onClick={() => setShowExpenseModal(true)}
            className="rounded-full bg-[#FFF1DD] border border-[#F6D8AE] px-4 py-2 text-sm font-medium text-[#E58A00] transition hover:bg-[#FFE8C8]"
          >
            + Pievienot
          </button>

        </div>

        <div className="rounded-2xl bg-white border border-[#F8E7CF] p-5">

          {expenses.length === 0 ? (

            <p className="text-sm text-[#7b736d]">
              Pagaidām nav pievienotu izmaksu
            </p>

          ) : (

            <>
              {expenses.map((expense) => (
                <div
                  key={expense.id}
                  className="flex items-center justify-between py-3"
                >
                  <span className="text-[#2F2926]">
                    {expense.title}
                  </span>

                  <span className="text-[#2F2926]">
                    €{Number(expense.amount).toFixed(2)}
                  </span>

                  <button
                    onClick={() => deleteExpense(expense.id)}
                    className="text-red-500 hover:text-red-700 transition"
                  >
                    <Trash2 size={18} />
                  </button>

                </div>
              ))}

              <hr className="my-3 border-[#F3DFC3]" />

              <div className="flex items-center justify-between">

                <span className="font-semibold text-[#2F2926]">
                  Kopā
                </span>

                <span className="font-semibold text-[#E58A00]">
                  €
                  {expenses
                    .reduce((sum, expense) => sum + Number(expense.amount), 0)
                    .toFixed(2)}
                </span>

              </div>

            </>

          )}

        </div>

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
    
    {showExpenseModal && (

      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">

        <div className="w-[92%] max-w-[430px] max-h-[90vh] overflow-y-auto rounded-3xl border border-[#F7DDB8] bg-[#FFF9F2] shadow-xl">

          {/* Header */}
          <div className="flex items-center justify-between p-6">

            <div className="flex items-center gap-4">

              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white border border-[#F6D8AE] text-[#E58A00]">
                <Wallet size={28} />
              </div>

              <h2 className="text-2xl font-semibold text-[#2F2926]">
                Pievienot izmaksas
              </h2>

            </div>

            <button
              onClick={() => setShowExpenseModal(false)}
              className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white border border-[#F6D8AE] text-[#A35A00] hover:bg-[#FFF1DD]"
            >
              <X size={28} />
            </button>

          </div>

          {/* Forma */}
          <div className="px-6 pb-6">

            <div className="rounded-3xl border border-[#F7DDB8] bg-white p-6">

              <label className="block text-lg font-medium mb-3">
                Nosaukums
              </label>

              <input
                type="text"
                value={expenseTitle}
                onChange={(e) => setExpenseTitle(e.target.value)}
                placeholder="Ievadi izmaksas nosaukumu"
                className="w-full rounded-2xl border border-[#F6D8AE] px-5 py-4 outline-none focus:border-[#E58A00]"
              />

              <label className="block text-lg font-medium mt-6 mb-3">
                Summa (€)
              </label>

              <div className="flex rounded-2xl border border-[#F6D8AE] overflow-hidden">

                <div className="px-5 flex items-center bg-[#FFF7EC] text-2xl text-[#A35A00]">
                  €
                </div>

                <input
                  type="number"
                  value={expenseAmount}
                  onChange={(e) => setExpenseAmount(e.target.value)}
                  placeholder="0.00"
                  className="flex-1 px-5 py-4 outline-none"
                />

              </div>

            </div>

          </div>

          {/* Pogas */}
          <div className="border-t border-[#F4E2C8] px-6 py-5 flex justify-end gap-4">

            <button
              onClick={() => setShowExpenseModal(false)}
              className="rounded-2xl border border-[#D8D8D8] bg-white px-8 py-3 font-medium hover:bg-gray-50"
            >
              Atcelt
            </button>

            <button
              onClick={saveExpense}
              className="rounded-2xl bg-[#F28C00] px-8 py-3 font-medium text-white hover:bg-[#E57F00]"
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

export default EventDetailsPage;