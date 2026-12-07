import React, { Suspense } from 'react';
import { collection, getDocs } from 'firebase/firestore';
import { db } from '../firebaseConfig';
import FeedCliente from '../components/FeedCliente';

// 🚀 EL TRUCO MAGISTRAL: Caché Global de Next.js (Versión de Ruta)
export const revalidate = 300; // 🔥 El servidor guarda la página y la actualiza cada 5 minutos (300 segundos)

async function obtenerNoticias() {
  try {
    const q = collection(db, "noticias");
    const snapshot = await getDocs(q);
    const docs = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    
    // Ordenamos las notas por fecha desde el servidor
    docs.sort((a, b) => (b.timestamp || 0) - (a.timestamp || 0));
    return docs;
  } catch (error) {
    console.error("Error al conectar con Firebase desde el servidor:", error);
    return [];
  }
}

export default async function Home() {
  // El servidor de Vercel pide las noticias (o saca la copia congelada)
  const noticias = await obtenerNoticias();
  
  return (
    <Suspense fallback={<div className="text-lime-500 text-center py-32 font-black uppercase tracking-widest animate-pulse">Cargando la revista...</div>}>
      {/* Le pasamos la copia de las noticias a la parte visual (El Cliente) */}
      <FeedCliente noticias={noticias} />
    </Suspense>
  );
}