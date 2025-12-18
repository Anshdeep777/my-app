"use client";
import { FaTruckFast } from "react-icons/fa6";
import { FaArrowRight } from "react-icons/fa";
import { useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

const page = () => {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("WAREHOUSE");
  const [loading, setLoading] = useState(false);

  // submit
  const handleSubmit = async () => {
    try {
      setLoading(true);

      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          username,
          email,
          password,
          role,
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message);
      toast.success("Account created", {
        duration: 3000, 
      });

      router.push("/login");
    } catch (err) {
      alert(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex h-screen w-full bg-white overflow-hidden font-sans">
      {/* left */}
      <div className="w-full lg:w-1/2 h-full flex flex-col justify-center px-12 xl:px-24 py-10 relative z-10 bg-white">
        {/* brand */}
        <div className="absolute top-6 left-12 xl:left-24 flex items-center gap-3">
          <div className="w-10 h-10 bg-red-600 text-white rounded-xl flex items-center justify-center shadow-lg shadow-red-200">
            <FaTruckFast className="text-lg" />
          </div>
          <h1 className="font-bold text-xl tracking-tight text-slate-900">
            FitFleet
          </h1>
        </div>

        {/* content */}
        <div className="max-w-md w-full mx-auto">
          <h1 className="text-4xl font-bold text-slate-900 mb-3 mt-[80px] tracking-tight">
            Create account
          </h1>
          <p className="text-slate-500 mb-8 text-lg">
            Start optimizing your fleet logistics today.
          </p>

          {/* toggle */}
          <div className="flex p-1 bg-slate-100 rounded-full mb-8">
            <button
              onClick={() => setRole("WAREHOUSE")}
              className={`flex-1 py-2.5 rounded-full text-sm transition-all ${
                role === "WAREHOUSE"
                  ? "bg-white text-slate-900 font-semibold shadow-sm border border-slate-200"
                  : "text-slate-500 font-medium hover:text-slate-700"
              }`}
            >
              Warehouse User
            </button>

            <button
              onClick={() => setRole("TRUCK_DEALER")}
              className={`flex-1 py-2.5 rounded-full text-sm transition-all ${
                role === "TRUCK_DEALER"
                  ? "bg-white text-slate-900 font-semibold shadow-sm border border-slate-200"
                  : "text-slate-500 font-medium hover:text-slate-700"
              }`}
            >
              Truck Dealer
            </button>
          </div>

          {/* form */}
          <div className="flex flex-col gap-5">
            <div className="group">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5 block">
                Full Name
              </label>
              <input
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                type="text"
                placeholder="Ansh"
                className="w-full rounded-xl bg-slate-50 border border-slate-200 px-4 py-3.5 text-slate-900 outline-none transition-all focus:bg-white focus:border-red-500 focus:ring-4 focus:ring-red-500/10"
              />
            </div>

            <div className="group">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5 block">
                Email Address
              </label>
              <input
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                type="email"
                placeholder="abc@gmail.com"
                className="w-full rounded-xl bg-slate-50 border border-slate-200 px-4 py-3.5 text-slate-900 outline-none transition-all focus:bg-white focus:border-red-500 focus:ring-4 focus:ring-red-500/10"
              />
            </div>

            <div className="group">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5 block">
                Password
              </label>
              <input
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                type="password"
                placeholder="••••••••"
                className="w-full rounded-xl bg-slate-50 border border-slate-200 px-4 py-3.5 text-slate-900 outline-none transition-all focus:bg-white focus:border-red-500 focus:ring-4 focus:ring-red-500/10"
              />
            </div>
          </div>

          {/* action */}
          <button
            onClick={handleSubmit}
            disabled={loading}
            className="group w-full mt-6 bg-red-600 hover:bg-red-700 disabled:opacity-70 text-white py-4 rounded-xl font-bold transition-all shadow-lg shadow-red-600/30 flex items-center justify-center gap-2"
          >
            {loading ? "Creating..." : "Create Account"}
            <FaArrowRight className="group-hover:translate-x-1 transition-transform" />
          </button>

          {/* footer */}
          <p className="text-sm text-slate-500 text-center mt-2">
            Already have an account?{" "}
            <span className="text-red-600 font-bold cursor-pointer hover:underline">
              Sign in
            </span>
          </p>
        </div>
      </div>

      {/* right */}
      <div className="hidden lg:flex w-1/2 h-full relative p-12 items-end justify-start overflow-hidden rounded-l-[30px]">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=2070&auto=format&fit=crop"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/60 to-slate-900/10 mix-blend-multiply" />
          <div className="absolute inset-0 bg-gradient-to-tr from-red-900/40 to-transparent" />
        </div>

        <div className="relative z-10 text-white max-w-lg">
          <h2 className="text-5xl font-bold mb-6 leading-tight">
            Maximizing efficiency, <br />
            <span className="text-red-400">minimizing miles.</span>
          </h2>
        </div>
      </div>
    </div>
  );
};

export default page;
