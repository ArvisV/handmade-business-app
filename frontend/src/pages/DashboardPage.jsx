import { useEffect, useState } from "react";

import SaleCard from "../components/SaleCard";

import LowStockCard from "../components/LowStockCard";

function DashboardPage() {

  const [sales, setSales] = useState([]);

  const [lowStock, setLowStock] = useState([]);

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

    fetchSales();
    fetchLowStock();

  }, []);

  return (
    <div className="px-5 pt-6 pb-28">

      <h1 className="text-3xl font-light tracking-tight text-[#3f3a36]">
        Dashboard
      </h1>

      <p className="text-sm text-[#7b736d] mt-1">
        Pārskats par tavu biznesu
      </p>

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

    </div>
  );
}

export default DashboardPage;