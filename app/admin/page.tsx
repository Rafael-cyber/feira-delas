"use client";

import { useState } from "react";
import { addDoc, collection } from "firebase/firestore";
import { db } from "@/services/firebase";
import Image from "next/image";

export default function Admin() {
  const [nome, setNome] = useState("");
  const [categoria, setCategoria] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [logo, setLogo] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function salvar() {
    if (!nome || !categoria || !whatsapp || !logo) {
      alert("Preencha todos os campos");
      return;
    }

    try {
      setLoading(true);

      // 🔹 Upload da logo
      const form = new FormData();
      form.append("file", logo);

      const res = await fetch("/api/upload", {
        method: "POST",
        body: form,
      });

      const data = await res.json();

      if (!data.url) {
        throw new Error("Erro ao enviar imagem");
      }

      // 🔹 Salvar no Firebase
      await addDoc(collection(db, "empresas"), {
        nome,
        categoria,
        whatsapp,
        logo: data.url,
        createdAt: new Date(),
      });

      alert("Empresa cadastrada com sucesso!");

      // Reset
      setNome("");
      setCategoria("");
      setWhatsapp("");
      setLogo(null);
      setPreview(null);
    } catch (err) {
      console.error(err);
      alert("Erro ao cadastrar empresa");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-gray-100 flex items-center justify-center px-4">
      <div className="bg-white w-full max-w-xl rounded-2xl shadow-lg p-6">
        <h1 className="text-2xl font-bold mb-6 text-purple-700">
          Cadastrar Empresa
        </h1>

        {/* NOME */}
        <div className="mb-4">
          <label className="text-sm text-gray-600">Nome da empresa</label>
          <input
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            className="w-full border rounded-lg p-3 mt-1 focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
        </div>

        {/* CATEGORIA */}
        <div className="mb-4">
          <label className="text-sm text-gray-600">Categoria</label>
          <select
            value={categoria}
            onChange={(e) => setCategoria(e.target.value)}
            className="w-full border rounded-lg p-3 mt-1 focus:outline-none focus:ring-2 focus:ring-purple-500"
          >
            <option value="">Selecione</option>
            <option value="Moda">Moda</option>
            <option value="Beleza">Beleza</option>
            <option value="Artesanato">Artesanato</option>
            <option value="Culinaria">Culinária</option>
            <option value="Acessorios">Acessórios</option>
          </select>
        </div>

        {/* WHATSAPP */}
        <div className="mb-4">
          <label className="text-sm text-gray-600">WhatsApp</label>
          <input
            value={whatsapp}
            onChange={(e) => setWhatsapp(e.target.value)}
            placeholder="85999999999"
            className="w-full border rounded-lg p-3 mt-1 focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
        </div>

        {/* LOGO */}
        <div className="mb-6">
          <label className="text-sm text-gray-600">Logo da empresa</label>
          <input
            type="file"
            accept="image/*"
            className="w-full mt-2"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) {
                setLogo(file);
                setPreview(URL.createObjectURL(file));
              }
            }}
          />

          {/* PREVIEW */}
          {preview && (
            <div className="mt-4 flex justify-center">
              <div className="relative w-32 h-32 bg-gray-50 rounded-xl border">
                <Image
                  src={preview}
                  alt="Preview da logo"
                  fill
                  className="object-contain p-2"
                />
              </div>
            </div>
          )}
        </div>

        {/* BOTÃO */}
        <button
          onClick={salvar}
          disabled={loading}
          className="w-full bg-purple-600 text-white py-3 rounded-xl font-semibold hover:bg-purple-700 transition disabled:opacity-60"
        >
          {loading ? "Salvando..." : "Cadastrar Empresa"}
        </button>
      </div>
    </main>
  );
}
