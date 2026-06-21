import { useEffect, useState } from "react";

import SaleCard from "../components/SaleCard";

import LowStockCard from "../components/LowStockCard";

import { useNavigate } from "react-router-dom";
import { LogOut } from "lucide-react";



import {
  Wallet,
  Package,
  TrendingUp,
  ShoppingCart,
  Store,
} from "lucide-react";

function DashboardPage() {

  const [sales, setSales] = useState([]);

  const [lowStock, setLowStock] = useState([]);

  const [allSales, setAllSales] = useState([]);

  const navigate = useNavigate();

  const user = JSON.parse(
    localStorage.getItem("user")
  );

  const token = localStorage.getItem("token");

  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");

    navigate("/login");
  };

  const [productsCount, setProductsCount] = useState(0);

  const [stockCount, setStockCount] = useState(0);

  const [products, setProducts] = useState([]);

  useEffect(() => {

    const fetchSales = async () => {

      try {

        const response = await fetch(
          `${import.meta.env.VITE_API_URL}/api/products/sales/history`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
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
          `${import.meta.env.VITE_API_URL}/api/products/low-stock`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const data = await response.json();

        setLowStock(data);

      } catch (error) {
        console.log(error);
      }
    };

    const fetchProducts = async () => {
      try {
        const response = await fetch(
          `${import.meta.env.VITE_API_URL}/api/products`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const data = await response.json();

        setProducts(data);

        setProductsCount(data.length);

        const totalStock = data.reduce(
          (total, product) => total + product.quantity,
          0
        );

        setStockCount(totalStock);

      } catch (error) {
        console.log(error);
      }
    };



    const fetchAllSales = async () => {

      try {

        const response = await fetch(
          `${import.meta.env.VITE_API_URL}/api/sales`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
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
    fetchProducts();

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

  const monthlyCosts = currentMonthSales.reduce(
    (total, sale) =>
      total + (sale.costPrice || 0) * sale.quantity,
    0
  );

  const monthlyProfit = currentMonthSales.reduce(
    (total, sale) =>
      total + (sale.profit || 0),
    0
  );

  const totalRevenue = allSales.reduce(
    (total, sale) =>
      total + sale.price * sale.quantity,
    0
  );

  const totalCosts = allSales.reduce(
    (total, sale) =>
      total +
      (sale.costPrice || 0) *
        sale.quantity,
    0
  );

  const totalProfit = allSales.reduce(
    (total, sale) =>
      total + (sale.profit || 0),
    0
  );

  const totalSalesCount = allSales.reduce(
    (total, sale) =>
      total + sale.quantity,
    0
  );

  const inventoryValue = products.reduce(
    (total, product) =>
      total +
      (product.costPrice || 0) *
        product.quantity,
    0
  );

  const potentialProfit = products.reduce(
    (total, product) =>
      total +
      (
        (product.price || 0) -
        (product.costPrice || 0)
      ) *
        product.quantity,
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

  const totalSoldCount = allSales.reduce(
    (total, sale) => total + sale.quantity,
    0
  );

  return (
    <div className="px-5 pt-6 pb-28">

      <div className="flex items-start justify-between">

        <div>
          <h1 className="text-3xl font-light tracking-tight text-[#3f3a36]">
            Sveiki, {user?.name || "Lietotāj"} 
          </h1>

          <p className="text-sm text-[#7b736d] mt-1">
            Pārskats par tavu biznesu
          </p>
        </div>

        <button
          onClick={handleLogout}
          className="
            bg-white
            p-3
            rounded-2xl
            shadow-sm
            border
            border-[#ece6dc]
          "
        >
          <LogOut
            size={18}
            className="text-[#7b736d]"
          />
        </button>

      </div>

      <div className="grid grid-cols-2 gap-3 mt-6">

        <div className="bg-white rounded-3xl p-4">
          <div className="w-10 h-10 rounded-xl bg-[#f3eee6] flex items-center justify-center">
            <Wallet size={18} className="text-[#8c9a6d]" />
          </div>

          <p className="text-xs text-[#7b736d] mt-3">
            Ieņēmumi
          </p>

          <p className="text-[10px] text-[#a39b94]">
            {monthName}
          </p>

          <h2 className="text-xl font-medium">
            €{monthlyRevenue.toFixed(2)}
          </h2>

          <p className="text-[11px] text-[#8c9a6d] mt-2">
            Kopā €{totalRevenue.toFixed(2)}
          </p>

        </div>

        <div className="bg-white rounded-3xl p-4">
          <div className="w-10 h-10 rounded-xl bg-[#f3eee6] flex items-center justify-center">
            <Package size={18} className="text-[#8c9a6d]" />
          </div>

          <p className="text-xs text-[#7b736d] mt-3">
            Produktu pašizmaksa
          </p>

          <h2 className="text-xl font-medium">
            €{inventoryValue.toFixed(2)}
          </h2>

          <div className="mt-2">
            <p className="text-[10px] text-[#7b736d]">
              Potenciālā peļņa
            </p>

            <p className="text-[11px] text-[#8c9a6d] font-medium">
              €{potentialProfit.toFixed(2)}
            </p>
          </div>
          
        </div>

        <div className="bg-white rounded-3xl p-4">
          <div className="w-10 h-10 rounded-xl bg-[#f3eee6] flex items-center justify-center">
            <TrendingUp size={18} className="text-[#8c9a6d]" />
          </div>

          <p className="text-xs text-[#7b736d] mt-3">
            Peļņa
          </p>

          <p className="text-[10px] text-[#a39b94]">
            {monthName}
          </p>

          <h2 className="text-xl font-medium text-[#8c9a6d]">
            €{monthlyProfit.toFixed(2)}
          </h2>

          <p className="text-[11px] text-[#8c9a6d] mt-2">
            Kopā €{totalProfit.toFixed(2)}
          </p>
        </div>

        <div className="bg-white rounded-3xl p-4">
          <div className="w-10 h-10 rounded-xl bg-[#f3eee6] flex items-center justify-center">
            <ShoppingCart size={18} className="text-[#8c9a6d]" />
          </div>

          <p className="text-xs text-[#7b736d] mt-3">
            Pārdoti
          </p>

          <p className="text-[10px] text-[#a39b94]">
            {monthName}
          </p>

          <h2 className="text-xl font-medium">
            {monthlySalesCount}
          </h2>

          
          <p className="text-[11px] text-[#8c9a6d] mt-2">
            Kopā {totalSoldCount}
          </p>
          
        </div>

      </div>

      <div className="flex gap-3 mt-5 mb-6">

        <button
          onClick={() => navigate("/products")}
          className=" relative flex-1 bg-white rounded-2xl p-4 text-left shadow-sm"
        >
          <div className="w-10 h-10 rounded-xl bg-[#f3eee6] flex items-center justify-center">
            <Package size={18} className="text-[#8c9a6d]" />
          </div>
          <div
            className="absolute top-3 right-3 bg-[#8c9a6d] text-white text-xs font-medium min-w-[24px] h-6 px-2 rounded-full flex items-center justify-center"
          >
            {productsCount}
          </div>

          <div
            className="absolute top-10 right-3 bg-[#d9c49a] text-[#3f3a36] text-xs font-medium min-w-[24px] h-6 px-2 rounded-full flex items-center justify-center"
          >
            {stockCount}
          
          </div>

          <p className="text-sm font-medium text-[#3f3a36] mt-1">
            Produkti
          </p>
        </button>

        <button
          onClick={() => navigate("/events")}
          className="flex-1 bg-white rounded-2xl p-4 text-left shadow-sm"
        >
          <div className="w-10 h-10 rounded-xl bg-[#f3eee6] flex items-center justify-center">
            <Store size={18} className="text-[#8c9a6d]" />
          </div>

          <p className="text-sm font-medium text-[#3f3a36] mt-1">
            Tirdzniecība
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