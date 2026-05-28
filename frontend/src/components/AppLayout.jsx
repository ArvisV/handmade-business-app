function AppLayout({ children }) {
  return (
    <div className="min-h-screen bg-[#f7f4ef] flex justify-center">
      <div className="w-full max-w-sm min-h-screen bg-[#f7f4ef] flex flex-col border-x border-[#ece6dc]">
        {children}
      </div>
    </div>
  );
}

export default AppLayout;