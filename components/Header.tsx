"use client";

import { useRouter } from "next/navigation";

export default function Header() {
  const router = useRouter();

  return (
    <header className="bg-purple-700">
      <div className="max-w-7xl mx-auto px-6 py-6 flex justify-between items-center">
        <h1 className="text-white text-2xl font-bold">
          Feira Delas
        </h1>

        <button
          onClick={() => router.push("/login")}
          className="bg-white text-purple-700 px-4 py-2 rounded-lg font-medium hover:bg-purple-100 transition"
        >
          Login
        </button>
      </div>
    </header>
  );
}
