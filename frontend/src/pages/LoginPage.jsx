function LoginPage() {
  return (
    <div className="min-h-screen bg-[#f7f4ef] flex justify-center">
     <div className="w-full max-w-sm min-h-screen px-6 flex flex-col justify-center">
      
      <div className="text-center mb-10">
        <div className="text-5xl mb-4">🌿</div>

        <h1 className="text-4xl font-serif text-[#3a332c]">
          StockNest
        </h1>

        <p className="mt-3 text-[#8a8175]">
          Tava digitālā darba telpa
          <br />
          tavam biznesam
        </p>
      </div>

      <div className="space-y-4">
        <input
          type="email"
          placeholder="E-pasts"
          className="
            w-full
            bg-white
            border
            border-[#e6dfd4]
            rounded-2xl
            px-4
            py-3
            outline-none
          "
        />

        <input
          type="password"
          placeholder="Parole"
          className="
            w-full
            bg-white
            border
            border-[#e6dfd4]
            rounded-2xl
            px-4
            py-3
            outline-none
          "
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
          Pieslēgties
        </button>
      </div>

      <div className="text-center mt-6">
        <button className="text-[#8c9a6d]">
          Izveidot kontu
        </button>
      </div>
    </div>
    </div>
  );
}

export default LoginPage;