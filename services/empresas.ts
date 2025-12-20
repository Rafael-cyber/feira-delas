import { collection, getDocs } from "firebase/firestore";
import { db } from "./firebase";

export type Empresa = {
  id: string;
  nome: string;
  categoria: string;
  logo: string;
  whatsapp: string;
};

export async function getEmpresas(): Promise<Empresa[]> {
  const snapshot = await getDocs(collection(db, "empresas"));

  return snapshot.docs.map((doc) => ({
    id: doc.id,
    ...(doc.data() as Omit<Empresa, "id">),
  }));
}