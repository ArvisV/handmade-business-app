import { Routes, Route } from "react-router-dom";
import AppLayout from "./components/AppLayout";
import BottomNav from "./components/BottomNav";
import DashboardPage from "./pages/DashboardPage";
import ProductsPage from "./pages/ProductsPage";
import AddProductPage from "./pages/AddProductPage";
import ProductDetailsPage from "./pages/ProductDetailsPage";
import SaleCard from "./components/SaleCard";
import EditProductPage from "./pages/EditProductPage";
import CategoriesPage from "./pages/CategoriesPage";
import ToolsPage from "./pages/ToolsPage";
import SalesPage from "./pages/SalesPage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import ProtectedLayout from "./components/ProtectedLayout";
import ArchivedProductsPage from "./pages/ArchivedProductsPage";
import EventsPage from "./pages/EventsPage";
import EventDetailsPage from "./pages/EventDetailsPage";

function App() {
return (
  <Routes>

    <Route
      path="/login"
      element={<LoginPage />}
    />

    <Route
      path="/register"
      element={<RegisterPage />}
    />

    <Route
      path="/"
      element={
        <ProtectedLayout>
          <DashboardPage />
        </ProtectedLayout>
      }
    />

    <Route
      path="/products"
      element={
        <ProtectedLayout>
          <ProductsPage />
        </ProtectedLayout>
      }
    />

    <Route
      path="/products/new"
      element={
        <ProtectedLayout>
          <AddProductPage />
        </ProtectedLayout>
      }
    />

    <Route
      path="/products/:id/edit"
      element={
        <ProtectedLayout>
          <EditProductPage />
        </ProtectedLayout>
      }
    />

    <Route
      path="/products/archived"
      element={
        <ProtectedLayout>
          <ArchivedProductsPage />
        </ProtectedLayout>
      }
    />

    <Route
      path="/products/:id"
      element={
        <ProtectedLayout>
          <ProductDetailsPage />
        </ProtectedLayout>
      }
    />

    <Route
      path="/categories"
      element={
        <ProtectedLayout>
          <CategoriesPage />
        </ProtectedLayout>
      }
    />

    <Route
      path="/sales"
      element={
        <ProtectedLayout>
          <SalesPage />
        </ProtectedLayout>
      }
    />

    <Route
      path="/tools"
      element={
        <ProtectedLayout>
          <ToolsPage />
        </ProtectedLayout>
      }
    />

    <Route
      path="/events"
      element={
        <ProtectedLayout>
          <EventsPage />
        </ProtectedLayout>
      }
    />

    <Route
      path="/events/:id"
      element={
        <ProtectedLayout>
          <EventDetailsPage />
        </ProtectedLayout>
      }
    />

  </Routes>
);
  
}

export default App;