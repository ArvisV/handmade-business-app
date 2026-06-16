import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import logo from "../assets/logo/stocknest-logo.png";
import background from "../assets/backgrounds/login-background.png";

function RegisterPage() {
  const [name, setName] = useState("");
  const [businessName, setBusinessName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [errors, setErrors] = useState({});

  const navigate = useNavigate();

  const [successMessage, setSuccessMessage] =
    useState("");

  const validateForm = () => {
    const newErrors = {};

    if (!name.trim()) {
      newErrors.name = "Obligāts lauks";
    }

    if (!businessName.trim()) {
      newErrors.businessName = "Obligāts lauks";
    }

    if (!email.trim()) {
      newErrors.email = "Obligāts lauks";
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = "Nepareizs e-pasta formāts";
    }

    if (!password) {
      newErrors.password = "Obligāts lauks";
    } else if (
      password.length < 6 ||
      !/\d/.test(password)
    ) {
      newErrors.password =
        "Vismaz 6 simboli un 1 cipars";
    }

    if (!confirmPassword) {
      newErrors.confirmPassword = "Obligāts lauks";
    } else if (password !== confirmPassword) {
      newErrors.confirmPassword =
        "Paroles nesakrīt";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleRegister = async () => {
    const isValid = validateForm();

    if (!isValid) {
      return;
    }

    try {
      const response = await fetch(
        "http://localhost:5000/api/auth/register",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            name,
            businessName,
            email,
            password,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        alert(data.message);
        return;
      }

      setSuccessMessage(
        "Konts veiksmīgi izveidots. Pāradresējam uz pieslēgšanos..."
      );

      setTimeout(() => {
        navigate("/login");
      }, 2000);

    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="min-h-screen bg-[#f7f4ef] flex justify-center">
      <div className="relative w-full max-w-sm min-h-screen overflow-hidden">

        <img
          src={background}
          alt=""
          className="
            absolute
            top-0
            right-0
            w-[320px]
            opacity-20
            pointer-events-none
            select-none
          "
        />

        <div className="relative z-10 px-8 py-12">

          <div className="text-center mb-10">

            <img
              src={logo}
              alt="StockNest"
              className="w-[140px] mx-auto mb-4"
            />

            <h1 className="text-4xl font-serif text-[#3a332c]">
              StockNest
            </h1>

            <p className="mt-3 text-[#8a8175]">
              Izveido savu kontu
            </p>
            {successMessage && (
              <div
                className="
                  mt-4
                  bg-green-100
                  text-green-700
                  text-sm
                  rounded-xl
                  p-3
                "
              >
                {successMessage}
              </div>
            )}

          </div>

          <div className="space-y-4">

            <div>
              <input
                type="text"
                placeholder="Vārds"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);

                  if (errors.name) {
                    setErrors((prev) => ({
                      ...prev,
                      name: "",
                    }));
                  }
                }}
                className="w-full bg-white border border-[#e6dfd4] rounded-2xl px-5 py-4 outline-none shadow-sm"
              />

              {errors.name && (
                <p className="text-red-500 text-xs mt-1 ml-2">
                  {errors.name}
                </p>
              )}
            </div>

            <div>
              <input
                type="text"
                placeholder="Uzņēmuma nosaukums"
                value={businessName}
                onChange={(e) => {
                  setBusinessName(e.target.value);

                  if (errors.businessName) {
                    setErrors((prev) => ({
                      ...prev,
                      businessName: "",
                    }));
                  }
                }}
                className="w-full bg-white border border-[#e6dfd4] rounded-2xl px-5 py-4 outline-none shadow-sm"
              />

              {errors.businessName && (
                <p className="text-red-500 text-xs mt-1 ml-2">
                  {errors.businessName}
                </p>
              )}
            </div>

            <div>
              <input
                type="email"
                placeholder="E-pasts"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);

                  if (errors.email) {
                    setErrors((prev) => ({
                      ...prev,
                      email: "",
                    }));
                  }
                }}
                className="w-full bg-white border border-[#e6dfd4] rounded-2xl px-5 py-4 outline-none shadow-sm"
              />

              {errors.email && (
                <p className="text-red-500 text-xs mt-1 ml-2">
                  {errors.email}
                </p>
              )}
            </div>

            <div>
              <input
                type="password"
                placeholder="Parole"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);

                  if (errors.password) {
                    setErrors((prev) => ({
                      ...prev,
                      password: "",
                    }));
                  }
                }}                                    
                className="w-full bg-white border border-[#e6dfd4] rounded-2xl px-5 py-4 outline-none shadow-sm"
              />

              {errors.password && (
                <p className="text-red-500 text-xs mt-1 ml-2">
                  {errors.password}
                </p>
              )}
            </div>

            <div>
              <input
                type="password"
                placeholder="Atkārtot paroli"
                value={confirmPassword}
                onChange={(e) => {
                  setConfirmPassword(e.target.value);

                  if (errors.confirmPassword) {
                    setErrors((prev) => ({
                      ...prev,
                      confirmPassword: "",
                    }));
                  }
                }}
                className="w-full bg-white border border-[#e6dfd4] rounded-2xl px-5 py-4 outline-none shadow-sm"
              />

              {errors.confirmPassword && (
                <p className="text-red-500 text-xs mt-1 ml-2">
                  {errors.confirmPassword}
                </p>
              )}
            </div>

            <button
              onClick={handleRegister}
              className="
                w-full
                bg-[#8c9a6d]
                hover:bg-[#7f8d62]
                text-white
                rounded-2xl
                py-4
                font-medium
              "
            >
              Izveidot kontu
            </button>

          </div>

          <div className="text-center mt-8">
            <Link
              to="/login"
              className="text-[#8c9a6d]"
            >
              Jau ir konts? Pieslēgties
            </Link>
          </div>

        </div>
      </div>
    </div>
  );
}

export default RegisterPage;