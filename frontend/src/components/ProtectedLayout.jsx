import { Navigate } from "react-router-dom";
import AppLayout from "./AppLayout";
import BottomNav from "./BottomNav";

function ProtectedLayout({ children }) {
  const user = localStorage.getItem("user");

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return (
    <AppLayout>
      {children}
      <BottomNav />
    </AppLayout>
  );
}

export default ProtectedLayout;