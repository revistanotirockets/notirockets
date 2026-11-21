"use client";

import React from 'react';
import Link from 'next/link'; 
import { colaboradores } from '../data/colaboradores'; 

const ArticuloHeader = ({ nota }) => {

  // Adaptar si es una nota vieja (string) o nota nueva (array)
  const listaAutores = Array.isArray(nota.autor) 
    ? nota.autor 
    : (nota.autor ? nota.autor.split(',').map(a => a.trim()) : ['Editorial']);

  // Extraer lista de fotógrafos
  const listaFotografos = Array.isArray(nota.fotografo) 
    ? nota.fotografo 
    : (nota.fotografo ? nota.fotografo.split(',').map(a => a.trim()) : []);

  return (
    <header className="mb-12">
      <Link href="/" prefetch={false} className="inline-flex text-lime-500 hover:text-white transition-colors text-sm font-bold uppercase tracking-widest items-center gap-2 mb-8 bg-[#16161a] px-4 py-2 rounded-full border border-gray-800 hover:border-lime-500">
        ← Volver al inicio
      </Link>
      
      <div>
        <span className="bg-lime-500 text-black text-xs font-black uppercase tracking-widest px-3 py-1.5 rounded-md shadow-lg shadow-lime-500/20">
          {nota.categoria}
        </span>
      </div>
      
      <h1 className="text-3xl md:text-5xl lg:text-6xl font-black text-white mt-6 uppercase leading-tight tracking-tighter">
        {nota.titulo}
      </h1>
      
      {/* CONTENEDOR REORGANIZADO: Autores arriba, fecha abajo */}
      <div className="flex flex-col gap-3 mt-8 border-b border-gray-800 pb-6">
        
        {/* NOMBRES EN EL MISMO RENGLÓN */}
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
           
           {/* RENDERIZADO DE REDACTORES */}
           {listaAutores.map((nombreAutor, index) => {
              const infoColab = colaboradores.find(c => c.nombre === nombreAutor);
              return (
                <Link key={`autor-${index}`} href={`/crew#${infoColab ? infoColab.id : 'staff'}`} prefetch={false} className="flex items-center gap-2 group cursor-pointer">
                   {infoColab ? (
                     <img src={infoColab.foto} alt={infoColab.nombre} className="w-7 h-7 rounded-full object-cover border border-gray-700 group-hover:border-lime-500 transition-colors" />
                   ) : (
                     <div className="w-7 h-7 rounded-full bg-gray-800 border border-gray-700 flex items-center justify-center text-[9px] text-white font-bold">NR</div>
                   )}
                   {/* Texto más pequeño, fuente media, sin uppercase */}
                   <span className="text-gray-300 group-hover:text-lime-500 transition-colors text-sm font-medium">
                      Redacción por {nombreAutor}
                   </span>
                </Link>
              )
           })}

           {/* RENDERIZADO DE FOTÓGRAFOS (SI LOS HAY) */}
           {listaFotografos.map((nombreFoto, index) => {
              const infoColab = colaboradores.find(c => c.nombre === nombreFoto);
              return (
                <Link key={`foto-${index}`} href={`/crew#${infoColab ? infoColab.id : 'staff'}`} prefetch={false} className="flex items-center gap-2 group cursor-pointer">
                   {infoColab ? (
                     <img src={infoColab.foto} alt={infoColab.nombre} className="w-7 h-7 rounded-full object-cover border border-gray-700 group-hover:border-lime-500 transition-colors" />
                   ) : (
                     <div className="w-7 h-7 rounded-full bg-gray-800 border border-gray-700 flex items-center justify-center text-[9px] text-white font-bold">📸</div>
                   )}
                   <span className="text-gray-300 group-hover:text-lime-500 transition-colors text-sm font-medium">
                      Foto por {nombreFoto}
                   </span>
                </Link>
              )
           })}
        </div>

        {/* FECHA ABAJO Y MÁS PEQUEÑA */}
        <div className="text-gray-500 text-[11px] font-semibold uppercase tracking-widest mt-1">
          {nota.fecha}
        </div>
      </div>
      
      {/* PORTADA TAMAÑO COMPLETO */}
      <div className="relative rounded-2xl overflow-hidden shadow-2xl mt-8 border border-gray-800 bg-[#0f0f12]">
        <img 
          src={nota.imagen} 
          alt={nota.titulo} 
          className="w-full h-auto max-h-[85vh] object-contain opacity-95 hover:opacity-100 transition-opacity duration-500"
        />
      </div>
    </header>
  );
};

export default ArticuloHeader;