function SaleCard({ title, price }) {
  return (
    <div className="bg-white rounded-2xl p-4 flex items-center justify-between">

      <div>
        <h3 className="text-[#3f3a36] font-medium">
          {title}
        </h3>

        <p className="text-sm text-[#7b736d] mt-1">
          Produkts pārdots
        </p>
      </div>

      <div className="text-right">
        <p className="text-lg text-[#3f3a36] font-medium">
          €{price}
        </p>
      </div>

    </div>
  );
}

export default SaleCard;