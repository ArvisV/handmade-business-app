function LowStockCard({ title, quantity }) {
  return (
    <div className="bg-[#fff8f2] border border-[#f1d8bf] rounded-2xl p-4 flex items-center justify-between">

      <div>

        <h3 className="text-[#3f3a36] font-medium">
          {title}
        </h3>

        <p className="text-sm text-[#a06a3b] mt-1">
          Drīz beigsies noliktavā
        </p>

      </div>

      <div>

        <p className="text-xl text-[#a06a3b] font-semibold">
          {quantity}
        </p>

      </div>

    </div>
  );
}

export default LowStockCard;