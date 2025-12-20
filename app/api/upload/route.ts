import { put } from "@vercel/blob";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const formData = await req.formData();
    const file = formData.get("file") as File;

    if (!file) {
      return NextResponse.json(
        { error: "Nenhum arquivo enviado" },
        { status: 400 }
      );
    }

    const blob = await put(
      `logos/${Date.now()}-${file.name}`,
      file,
      {
        access: "public",
      }
    );

    return NextResponse.json({
      url: blob.url,
    });
  } catch (error) {
    console.error("Erro upload:", error);
    return NextResponse.json(
      { error: "Erro ao enviar imagem" },
      { status: 500 }
    );
  }
}
