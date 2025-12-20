"use client";

import { useEffect, useState } from "react";
import { collection, onSnapshot } from "firebase/firestore";
import { db } from "@/services/firebase";
import CompanyCard from "@/components/CompanyCard";
import Header from "@/components/Header";

/* Função para dividir em grupos de 20 */
function chunkArray<T>(array: T[], size: number) {
  const result: T[][] = [];
  for (let i = 0; i < array.length; i += size) {
    result.push(array.slice(i, i + size));
  }
  return result;
}

export default function Home() {
  const [empresas, setEmpresas] = useState<any[]>([]);
  const [search, setSearch] = useState("");
  const [categoria, setCategoria] = useState("");

  useEffect(() => {
    const unsub = onSnapshot(collection(db, "empresas"), (snap) => {
      setEmpresas(
        snap.docs.map((d) => ({ id: d.id, ...d.data() }))
      );
    });
    return () => unsub();
  }, []);

  const filtradas = empresas.filter(
    (e) =>
      e.nome?.toLowerCase().includes(search.toLowerCase()) &&
      (categoria === "" || e.categoria === categoria)
  );

  /* Grupos de 20 para o mobile */
  const grupos = chunkArray(filtradas, 20);

  return (
    <main className="min-h-screen bg-gray-100">
      <Header />

      {/* FILTROS */}
      <div className="bg-purple-700 pb-6">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-4">
          <input
            placeholder="Buscar empresa"
            className="p-3 rounded-lg outline-none"
            onChange={(e) => setSearch(e.target.value)}
          />

          <select
            className="p-3 rounded-lg"
            onChange={(e) => setCategoria(e.target.value)}
          >
            <option value="">Todas categorias</option>
            <option value="Moda">Moda</option>
            <option value="Beleza">Beleza</option>
            <option value="Artesanato">Artesanato</option>
            <option value="Culinaria">Culinária</option>
          </select>
        </div>
      </div>

      {/* ================= MOBILE ================= */}
      <div className="md:hidden space-y-6 px-4 py-6">
        {grupos.map((grupo, index) => (
          <div key={index}>
            <div className="flex gap-4 overflow-x-auto pb-2">
              {grupo.map((e) => (
                <div key={e.id} className="min-w-[140px]">
                  <CompanyCard
                    nome={e.nome}
                    categoria={e.categoria}
                    logo={e.logo}
                    whatsapp={e.whatsapp}
                  />
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* ================= DESKTOP ================= */}
      <section
        className="
          hidden md:grid
          max-w-7xl
          mx-auto
          px-6
          py-8
          grid-cols-3
          lg:grid-cols-5
          xl:grid-cols-6
          gap-4
        "
      >
        {filtradas.map((e) => (
          <CompanyCard
            key={e.id}
            nome={e.nome}
            categoria={e.categoria}
            logo={e.logo}
            whatsapp={e.whatsapp}
          />
        ))}
      </section>
    </main>
  );
}
