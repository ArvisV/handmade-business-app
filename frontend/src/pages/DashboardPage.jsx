import { useEffect, useState } from "react";

import SaleCard from "../components/SaleCard";

import LowStockCard from "../components/LowStockCard";

import { useNavigate } from "react-router-dom";

function DashboardPage() {

  const [sales, setSales] = useState([]);

  const [lowStock, setLowStock] = useState([]);

  const [allSales, setAllSales] = useState([]);

  const navigate = useNavigate();

  useEffect(() => {

    const fetchSales = async () => {

      try {

        const response = await fetch(
          `${import.meta.env.VITE_API_URL}/api/products/sales/history`
        );

        const data = await response.json();

        setSales(data);

      } catch (error) {
        console.log(error);
      }
    };

    const fetchLowStock = async () => {

      try {

        const response = await fetch(
          `${import.meta.env.VITE_API_URL}/api/products/low-stock`
        );

        const data = await response.json();

        setLowStock(data);

      } catch (error) {
        console.log(error);
      }
    };

    const fetchAllSales = async () => {

      try {

        const response = await fetch(
          `${import.meta.env.VITE_API_URL}/api/sales`
        );

        const data = await response.json();

        setAllSales(data);

      } catch (error) {

        console.log(error);
      }
    };

    fetchSales();
    fetchLowStock();
    fetchAllSales();

  }, []);

  const currentDate = new Date();

  const currentMonthSales = allSales.filter((sale) => {
    const saleDate = new Date(sale.createdAt);

    return (
      saleDate.getMonth() === currentDate.getMonth() &&
      saleDate.getFullYear() === currentDate.getFullYear()
    );
  });

  const monthlyRevenue = currentMonthSales.reduce(
    (total, sale) => total + sale.price * sale.quantity,
    0
  );

  const monthlySalesCount = currentMonthSales.reduce(
    (total, sale) => total + sale.quantity,
    0
  );

  const productStats = {};

  currentMonthSales.forEach((sale) => {
    const title = sale.product?.title;

    if (!title) return;

    productStats[title] =
      (productStats[title] || 0) + sale.quantity;
  });

  const topProduct =
    Object.entries(productStats).sort(
      (a, b) => b[1] - a[1]
    )[0];

  const monthName = currentDate.toLocaleDateString(
    "lv-LV",
    {
      month: "long",
      year: "numeric",
    }
  );

  return (
    <div className="px-5 pt-6 pb-28">

      <h1 className="text-3xl font-light tracking-tight text-[#3f3a36]">
        Dashboard
      </h1>

      <p className="text-sm text-[#7b736d] mt-1">
        Pārskats par tavu biznesu
      </p>

      <div className="bg-white rounded-2xl p-5 mt-6">

        <p className="text-sm text-[#7b736d]">
          {monthName}
        </p>

        <div className="mt-4 space-y-4">

          <div>
            <p className="text-xs text-[#7b736d]">
              Ieņēmumi
            </p>

            <p className="text-3xl text-[#3f3a36] font-medium">
              €{monthlyRevenue.toFixed(2)}
            </p>
          </div>

          <div>
            <p className="text-xs text-[#7b736d]">
              Pārdoti
            </p>

            <p className="text-xl text-[#3f3a36] font-medium">
              {monthlySalesCount}
            </p>
          </div>

          <div>
            <p className="text-xs text-[#7b736d]">
              Top produkts
            </p>

            <p className="text-lg text-[#3f3a36] font-medium">
              {topProduct?.[0] || "-"}
            </p>

            <p className="text-xs text-[#7b736d]">
              {topProduct?.[1] || 0} pārdošanas
            </p>
          </div>

        </div>

      </div>

      <div className="flex gap-3 mt-5 mb-6">

        <button
          onClick={() => navigate("/products")}
          className="flex-1 bg-white rounded-2xl p-4 text-left shadow-sm"
        >
          <p className="text-lg">📦</p>

          <p className="text-sm font-medium text-[#3f3a36] mt-1">
            Produkti
          </p>
        </button>

        <button
          className="flex-1 bg-white rounded-2xl p-4 text-left shadow-sm opacity-60"
        >
          <p className="text-lg">🏪</p>

          <p className="text-sm font-medium text-[#3f3a36] mt-1">
            Tirdziņi
          </p>
        </button>

    </div>

    <div className="mt-8">

        <h2 className="text-lg text-[#3f3a36] mb-4">
          ⚠️ Drīz beigsies
        </h2>

        <div className="space-y-3">

          {lowStock.map((product) => (

            <LowStockCard
              key={product.id}
              title={product.title}
              quantity={product.quantity}
            />

          ))}
        </div>
      </div>

      {/* Recent Sales */}
      <div className="mt-8">

        <h2 className="text-lg text-[#3f3a36] mb-4">
          Pēdējie pārdošanas ieraksti
        </h2>

        <div className="space-y-3">

          {sales.map((sale) => (

            <SaleCard
              key={sale.id}
              title={sale.product.title}
              price={sale.price}
            />

          ))}

        </div>

      </div>


    </div>
  );
}

export default DashboardPage;