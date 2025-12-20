"use client";

import Image from "next/image";

interface Props {
  nome: string;
  categoria: string;
  logo: string;
  whatsapp: string;
}

export default function CompanyCard({
  nome,
  categoria,
  logo,
  whatsapp,
}: Props) {
  return (
    <div className="bg-white rounded-2xl shadow hover:shadow-lg transition p-4 flex flex-col">
      
      {/* CATEGORIA */}
      <span className="inline-block mb-2 w-fit bg-purple-600 text-white text-xs font-semibold px-3 py-1 rounded-full">
        {categoria}
      </span>

      {/* LOGO */}
      <div className="relative w-full h-32 flex items-center justify-center bg-gray-50 rounded-xl">
        <Image
          src={logo}
          alt={nome}
          width={140}
          height={140}
          className="object-contain"
          unoptimized
        />
      </div>

      {/* NOME */}
      <h3 className="mt-4 text-sm font-semibold text-gray-800 line-clamp-2">
        {nome}
      </h3>

      {/* BOTÃO WHATSAPP */}
      <a
        href={`https://wa.me/55${whatsapp}`}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-4 flex items-center justify-center gap-2 border border-green-500 text-green-600 rounded-lg py-2 text-sm font-semibold hover:bg-green-50 transition"
      >
        {/* SVG WHATSAPP */}
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          className="w-5 h-5 fill-green-600"
        >
          <path d="M12 2C6.48 2 2 6.11 2 11.6c0 2.05.62 3.95 1.69 5.54L2 22l4.98-1.63A9.87 9.87 0 0 0 12 21c5.52 0 10-4.11 10-9.6S17.52 2 12 2zm0 17.3c-1.63 0-3.14-.45-4.43-1.22l-.32-.19-2.95.97.96-2.81-.21-.34A7.4 7.4 0 0 1 4.6 11.6c0-4.05 3.34-7.35 7.4-7.35s7.4 3.3 7.4 7.35-3.34 7.35-7.4 7.35z" />
        </svg>

        WhatsApp
      </a>
    </div>
  );
}
