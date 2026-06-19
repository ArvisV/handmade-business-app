import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import logo from "../assets/logo/stocknest-logo.png";
import background from "../assets/backgrounds/login-background.png";

function LoginPage() {

const navigate = useNavigate();

const [email, setEmail] = useState("");
const [password, setPassword] = useState("");

const [error, setError] = useState("");

const handleLogin = async () => {
  setError("");

  if (!email.trim()) {
    setError("Ievadi e-pastu");
    return;
  }

  if (!password.trim()) {
    setError("Ievadi paroli");
    return;
  }

  try {
    const response = await fetch(
      `${import.meta.env.VITE_API_URL}/api/auth/login`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          password,
        }),
      }
    );

    const data = await response.json();

    if (!response.ok) {
      setError("Nepareizs e-pasts vai parole");
      return;
    }

    localStorage.setItem(
      "token",
      data.token
    );
    
    localStorage.setItem("token", data.token);

    localStorage.setItem(
      "user",
      JSON.stringify(data.user)
    );

    navigate("/");
    
  } catch (error) {
    console.log(error);

    setError("Neizdevās pieslēgties");
  }
};

  return (
    <div className="min-h-screen bg-[#f7f4ef] flex justify-center">

      <div
        className="
          relative
          w-full
          max-w-sm
          min-h-screen
          px-8
          flex
          flex-col
          justify-center
          overflow-hidden
        "
      >

        {/* Dekoratīvais fons */}
        <img
          src={background}
          alt=""
          className="
            absolute
            top-0
            right-0
            w-[320px]
            opacity-40
            pointer-events-none
            select-none
          "
        />

        <div className="relative z-10">

          <div className="text-center mb-14">

            <img
              src={logo}
              alt="StockNest"
              className="w-[140px] mx-auto mb-6"
            />

            <h1 className="text-5xl font-serif text-[#3a332c]">
              StockNest
            </h1>

            <p className="mt-4 text-[#8a8175] leading-relaxed">
              Tava digitālā darba telpa
              <br />
              tavam biznesam
            </p>

          </div>

          <div className="space-y-5">

            <input
              type="email"
              placeholder="E-pasts"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);

                if (error) {
                  setError("");
                }
              }}
              className="
                w-full
                bg-white
                border
                border-[#e6dfd4]
                rounded-2xl
                px-5
                py-4
                outline-none
                shadow-sm
              "
            />

            <input
              type="password"
              placeholder="Parole"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);

                if (error) {
                  setError("");
                }
              }}
              className="
                w-full
                bg-white
                border
                border-[#e6dfd4]
                rounded-2xl
                px-5
                py-4
                outline-none
                shadow-sm
              "
            />

            {error && (
              <p className="text-red-500 text-sm ml-2">
                {error}
              </p>
            )}

            <button
              onClick={handleLogin}
              className="
                w-full
                bg-[#8c9a6d]
                hover:bg-[#7f8d62]
                text-white
                rounded-2xl
                py-4
                font-medium
                transition
              "
            >
              Pieslēgties
            </button>

          </div>

          <div className="text-center mt-8">
            <Link
              to="/register"
              className="text-[#8c9e6d]"
            >
              Izveidot kontu
            </Link>
          </div>

        </div>

      </div>

    </div>
  );
}

export default LoginPage;