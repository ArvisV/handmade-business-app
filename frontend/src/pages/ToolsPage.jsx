import { useNavigate } from "react-router-dom";

function ToolsPage() {

  const navigate = useNavigate();

  return (
    <div className="px-5 pt-6 pb-28">

      <h1 className="text-3xl font-light tracking-tight text-[#3f3a36]">
        Tools
      </h1>

      <p className="text-sm text-[#7b736d] mt-1">
        Biznesa pārvaldības rīki
      </p>

      <div className="mt-6 space-y-3">

        <button
          onClick={() => navigate("/sales")}
          className="w-full bg-white rounded-2xl p-4 text-left"
        >
          <h3 className="text-[#3f3a36] font-medium">
            Sales
          </h3>

          <p className="text-sm text-[#7b736d] mt-1">
            Pārdošanas vēsture
          </p>
        </button>

        <button
          onClick={() => navigate("/categories")}
          className="w-full bg-white rounded-2xl p-4 text-left"
        >
          <h3 className="text-[#3f3a36] font-medium">
            Categories
          </h3>

          <p className="text-sm text-[#7b736d] mt-1">
            Pārvaldīt produktu kategorijas
          </p>
        </button>

        <div className="bg-white rounded-2xl p-4 opacity-60">
          <h3 className="text-[#3f3a36] font-medium">
            Markets
          </h3>

          <p className="text-sm text-[#7b736d] mt-1">
            Drīzumā
          </p>
        </div>

        <div className="bg-white rounded-2xl p-4 opacity-60">
          <h3 className="text-[#3f3a36] font-medium">
            Reports
          </h3>

          <p className="text-sm text-[#7b736d] mt-1">
            Drīzumā
          </p>
        </div>

        <div className="bg-white rounded-2xl p-4 opacity-60">
          <h3 className="text-[#3f3a36] font-medium">
            Settings
          </h3>

          <p className="text-sm text-[#7b736d] mt-1">
            Drīzumā
          </p>
        </div>

      </div>

    </div>
  );
}

export default ToolsPage;