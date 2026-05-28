function StatCard({ title, value }) {
  return (
    <div className="bg-[#f7f4ef] rounded-2xl p-4">
      <p className="text-sm text-[#7b736d]">
        {title}
      </p>

      <h3 className="text-2xl mt-2 text-[#3f3a36] font-medium">
        {value}
      </h3>
    </div>
  );
}

export default StatCard;