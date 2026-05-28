import { Routes, Route } from "react-router-dom";

import AppLayout from "./components/AppLayout";
import BottomNav from "./components/BottomNav";

import DashboardPage from "./pages/DashboardPage";
import ProductsPage from "./pages/ProductsPage";
import AddProductPage from "./pages/AddProductPage";
import ProductDetailsPage from "./pages/ProductDetailsPage";
import SaleCard from "./components/SaleCard";
import EditProductPage from "./pages/EditProductPage";

function App() {
  return (
    <AppLayout>

      <Routes>

        <Route
          path="/"
          element={<DashboardPage />}
        />

        <Route
          path="/products"
          element={<ProductsPage />}
        />

        <Route
          path="/products/new"
          element={<AddProductPage />}
        />

        <Route
          path="/products/:id/edit"
          element={<EditProductPage />}
        />

        <Route
          path="/products/:id"
          element={<ProductDetailsPage />}
        />



      </Routes>

      <BottomNav />

    </AppLayout>
  );
}

export default App;