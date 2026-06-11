function RegisterPage() {
  return (
    <div className="min-h-screen bg-[#f7f4ef] flex flex-col justify-center px-6">
      <div className="text-center mb-10">
        <h1 className="text-4xl font-serif text-[#3a332c]">
          StockNest
        </h1>

        <p className="mt-3 text-[#8a8175]">
          Izveido savu digitālo darba telpu
        </p>
      </div>

      <div className="space-y-4">
        <input
          type="text"
          placeholder="Vārds"
          className="w-full bg-white border border-[#e6dfd4] rounded-2xl px-4 py-3"
        />

        <input
          type="text"
          placeholder="Uzņēmuma nosaukums"
          className="w-full bg-white border border-[#e6dfd4] rounded-2xl px-4 py-3"
        />

        <input
          type="email"
          placeholder="E-pasts"
          className="w-full bg-white border border-[#e6dfd4] rounded-2xl px-4 py-3"
        />

        <input
          type="password"
          placeholder="Parole"
          className="w-full bg-white border border-[#e6dfd4] rounded-2xl px-4 py-3"
        />

        <button
          className="
            w-full
            bg-[#8c9a6d]
            text-white
            rounded-2xl
            py-3
            font-medium
          "
        >
          Izveidot kontu
        </button>
      </div>
    </div>
  );
}

export default RegisterPage;