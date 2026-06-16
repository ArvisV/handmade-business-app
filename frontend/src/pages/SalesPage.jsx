import { useEffect, useState } from "react";

function SalesPage() {

  const [sales, setSales] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedMonth, setSelectedMonth] = useState("");

  const currentDate = new Date();

  const availableMonths = [
    ...new Set(
      sales.map((sale) => {
        const date = new Date(sale.createdAt);

        return `${date.getFullYear()}-${String(
          date.getMonth() + 1
        ).padStart(2, "0")}`;
      })
    ),
  ].sort().reverse();

  const filteredSales = sales.filter((sale) => {
    if (!selectedMonth) return true;

    const saleDate = new Date(sale.createdAt);

    const saleMonth =
      `${saleDate.getFullYear()}-${String(
        saleDate.getMonth() + 1
      ).padStart(2, "0")}`;

    return saleMonth === selectedMonth;
  });

  const monthlyRevenue = filteredSales.reduce(
    (total, sale) => total + sale.price * sale.quantity,
    0
  );

  const monthlySalesCount = filteredSales.reduce(
    (total, sale) => total + sale.quantity,
    0
  );

  const productStats = {};

  filteredSales.forEach((sale) => {
    const title = sale.product?.title;

    if (!title) return;

    productStats[title] =
      (productStats[title] || 0) + sale.quantity;
  });

  const topProduct =
    Object.entries(productStats).sort(
      (a, b) => b[1] - a[1]
    )[0];

  const formatMonthName = (monthValue) => {
    const [year, month] = monthValue.split("-");

    const date = new Date(year, month - 1);

    return date.toLocaleDateString("lv-LV", {
      month: "long",
      year: "numeric",
    });
  };

  const monthName = currentDate.toLocaleDateString(
    "lv-LV",
    {
      month: "long",
      year: "numeric",
    }
  );

  useEffect(() => {

    const fetchSales = async () => {

      try {

        const token = localStorage.getItem("token");

        const response = await fetch(
          `${import.meta.env.VITE_API_URL}/api/sales`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const data = await response.json();

        if (!response.ok) {
          console.log(data);
          return;
        }

        setSales(data);

        if (data.length > 0) {

          const latestSale = new Date(
            data[0].createdAt
          );

          setSelectedMonth(
            `${latestSale.getFullYear()}-${String(
              latestSale.getMonth() + 1
            ).padStart(2, "0")}`
          );
        }

      } catch (error) {

        console.log(error);

      } finally {

        setLoading(false);
      }
    };

    fetchSales();

  }, []);

  return (
    <div className="px-5 pt-6 pb-28">

      <h1 className="text-3xl font-light tracking-tight text-[#3f3a36]">
        Sales
      </h1>

      <p className="text-sm text-[#7b736d] mt-1">
        Mēneša pārdošanas pārskats
      </p>

      <div className="mt-6">

        <label className="block text-sm text-[#7b736d] mb-2">
          Periods
        </label>

        <select
          value={selectedMonth}
          onChange={(e) =>
            setSelectedMonth(e.target.value)
          }
          className="w-full bg-white border border-[#ece6dc] rounded-2xl px-4 py-3 outline-none"
        >
          {availableMonths.map((month) => (
            <option
              key={month}
              value={month}
            >
              {formatMonthName(month)}
            </option>
          ))}
        </select>

      </div>

      <div className="bg-white rounded-2xl p-5 mt-6">

        <p className="text-sm text-[#7b736d]">
          {selectedMonth
            ? formatMonthName(selectedMonth)
            : monthName}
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

      <h2 className="text-lg text-[#3f3a36] mt-6 mb-3">
        Pārdošanas atskaite
      </h2>

      {loading && (
        <p className="mt-6">
          Loading...
        </p>
      )}

      <div className="mt-6 space-y-3">

        {filteredSales.map((sale) => (

          <div
            key={sale.id}
            className="bg-white rounded-2xl p-4"
          >

            <h3 className="text-[#3f3a36] font-medium">
              {sale.product?.title}
            </h3>

            <p className="text-sm text-[#7b736d] mt-1">
              {sale.quantity} gab.
            </p>

            <p className="text-sm text-[#7b736d]">
              €{sale.price}
            </p>

            <p className="text-xs text-[#7b736d] mt-2">
              {new Date(
                sale.createdAt
              ).toLocaleDateString("lv-LV")}
            </p>

          </div>

        ))}

      </div>

    </div>
  );
}

export default SalesPage;