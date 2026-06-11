import AppLayout from "./AppLayout";
import BottomNav from "./BottomNav";

function ProtectedLayout({ children }) {
  return (
    <AppLayout>
      {children}
      <BottomNav />
    </AppLayout>
  );
}

export default ProtectedLayout;