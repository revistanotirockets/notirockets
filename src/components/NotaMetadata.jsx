import React from 'react';
import { colaboradores } from '../data/colaboradores';

export default function NotaMetadata({ nota, setNota }) {
  const categoriaActual = nota.categoria || 'Noticias (Música)';
  
  // Procesar autores para que siempre sea un array
  const autoresActuales = Array.isArray(nota.autor) 
    ? nota.autor 
    : (nota.autor ? nota.autor.split(',').map(a => a.trim()) : []);

  // Procesar fotógrafos
  const fotografosActuales = Array.isArray(nota.fotografo) 
    ? nota.fotografo 
    : (nota.fotografo ? nota.fotografo.split(',').map(a => a.trim()) : []);

  const manejarAutor = (nombreAutor) => {
    if (autoresActuales.includes(nombreAutor)) {
      setNota({ ...nota, autor: autoresActuales.filter(a => a !== nombreAutor) });
    } else {
      setNota({ ...nota, autor: [...autoresActuales, nombreAutor] });
    }
  };

  const manejarFotografo = (nombreFotografo) => {
    if (fotografosActuales.includes(nombreFotografo)) {
      setNota({ ...nota, fotografo: fotografosActuales.filter(a => a !== nombreFotografo) });
    } else {
      setNota({ ...nota, fotografo: [...fotografosActuales, nombreFotografo] });
    }
  };

  // Identificar autores legacy
  const autoresLegacy = autoresActuales.filter(
    (nombre) => nombre !== 'Editorial' && !colaboradores.some((c) => c.nombre === nombre)
  );

  return (
    <div className="space-y-6">
      
      {/* TÍTULO */}
      <div>
        <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-1.5 ml-1">
          Título del Artículo
        </label>
        <input 
          type="text" 
          placeholder="Escribe el título..." 
          value={nota.titulo || ''} 
          onChange={(e) => setNota({...nota, titulo: e.target.value})} 
          className="w-full bg-[#16161a] p-3 rounded border border-gray-700 text-white outline-none focus:border-lime-500 transition-colors shadow-inner" 
          required 
        />
      </div>
      
      {/* CONTENEDOR FLEX PARA DIVIDIR REDACCIÓN Y FOTOGRAFÍA EN DOS COLUMNAS */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* MULTI-SELECTOR DE REDACTORES */}
        <div className="bg-[#121216] border border-gray-800 p-4 rounded-xl shadow-inner">
          <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-3 border-b border-gray-800 pb-2">
            Redacción Por:
          </label>
          <div className="flex flex-wrap gap-2">
            {colaboradores.map(colab => {
               const estaSeleccionado = autoresActuales.includes(colab.nombre);
               return (
                 <button
                   key={`autor-${colab.id}`}
                   type="button"
                   onClick={() => manejarAutor(colab.nombre)}
                   className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer border ${
                     estaSeleccionado 
                       ? 'bg-lime-500/20 text-lime-400 border-lime-500 shadow-md' 
                       : 'bg-[#16161a] text-gray-400 border-gray-700 hover:border-gray-500'
                   }`}
                 >
                   {estaSeleccionado && '✓ '} {colab.nombre}
                 </button>
               );
            })}
            <button
               type="button"
               onClick={() => manejarAutor('Editorial')}
               className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer border ${
                 autoresActuales.includes('Editorial') 
                   ? 'bg-gray-700 text-white border-gray-500' 
                   : 'bg-[#16161a] text-gray-400 border-gray-700 hover:border-gray-500'
               }`}
             >
               Editorial
             </button>

             {autoresLegacy.map((nombreViejo, idx) => (
               <button
                 key={`legacy-${idx}`}
                 type="button"
                 onClick={() => manejarAutor(nombreViejo)}
                 className="px-3 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer border bg-red-900/40 text-red-400 border-red-500 shadow-md hover:bg-red-900/60"
                 title="Autor antiguo. Haz clic para removerlo."
               >
                 ✕ {nombreViejo}
               </button>
             ))}
          </div>
          {autoresActuales.length === 0 && (
            <p className="text-red-500 text-xs mt-3 font-bold animate-pulse">Debes seleccionar al menos un redactor.</p>
          )}
        </div>

        {/* MULTI-SELECTOR DE FOTÓGRAFOS */}
        <div className="bg-[#121216] border border-gray-800 p-4 rounded-xl shadow-inner">
          <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-3 border-b border-gray-800 pb-2">
            Foto Por (Opcional):
          </label>
          <div className="flex flex-wrap gap-2">
            {colaboradores.map(colab => {
               const estaSeleccionado = fotografosActuales.includes(colab.nombre);
               return (
                 <button
                   key={`foto-${colab.id}`}
                   type="button"
                   onClick={() => manejarFotografo(colab.nombre)}
                   className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer border ${
                     estaSeleccionado 
                       ? 'bg-lime-500/20 text-lime-400 border-lime-500 shadow-md' 
                       : 'bg-[#16161a] text-gray-400 border-gray-700 hover:border-gray-500'
                   }`}
                 >
                   {estaSeleccionado && '📸 '} {colab.nombre}
                 </button>
               );
            })}
             <button
               type="button"
               onClick={() => manejarFotografo('Cortesía')}
               className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer border ${
                 fotografosActuales.includes('Cortesía') 
                   ? 'bg-gray-700 text-white border-gray-500' 
                   : 'bg-[#16161a] text-gray-400 border-gray-700 hover:border-gray-500'
               }`}
             >
               Cortesía
             </button>
          </div>
        </div>

      </div>
      
      {/* EXTRACTO */}
      <div>
        <div className="flex justify-between items-center mb-1.5 px-1">
          <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-widest">
            Extracto (Resumen SEO)
          </label>
          <span className={`text-[10px] font-bold tracking-widest transition-colors ${
            (nota.extracto || '').length >= 150 ? 'text-lime-500 animate-pulse' : 'text-gray-500'
          }`}>
            {(nota.extracto || '').length} / 160
          </span>
        </div>
        <textarea 
          placeholder="Un breve resumen de la nota (Atrapa al lector en Google)..." 
          value={nota.extracto || ''} 
          maxLength={160}
          onChange={(e) => setNota({...nota, extracto: e.target.value})} 
          className="w-full h-20 bg-[#16161a] border border-gray-700 rounded p-3 text-white outline-none focus:border-lime-500 transition-colors shadow-inner resize-none" 
        />
      </div>
      
      {/* CATEGORÍA Y FECHA */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-1.5 ml-1">
              Categoría
            </label>
            <select 
              value={categoriaActual} 
              onChange={(e) => setNota({...nota, categoria: e.target.value})} 
              className="w-full bg-[#16161a] border border-gray-700 rounded p-3 text-white outline-none focus:border-lime-500 transition-colors shadow-inner"
            >
                <option value="Inicio">Inicio</option>

                <optgroup label="── MÚSICA ──" className="font-bold text-lime-500 bg-black">
                  <option value="Noticias (Música)" className="text-white font-normal bg-[#16161a]">Noticias</option>
                  <option value="Entrevistas (Música)" className="text-white font-normal bg-[#16161a]">Entrevistas</option>
                  <option value="Conciertos" className="text-white font-normal bg-[#16161a]">Conciertos</option>
                  <option value="Artículos (Música)" className="text-white font-normal bg-[#16161a]">Artículos</option>
                  <option value="Coberturas especiales" className="text-white font-normal bg-[#16161a]">Coberturas especiales</option>
                  <option value="Reseñas (Música)" className="text-white font-normal bg-[#16161a]">Reseñas</option>
                </optgroup>

                <optgroup label="── CINE ──" className="font-bold text-lime-500 bg-black">
                  <option value="Noticias (Cine)" className="text-white font-normal bg-[#16161a]">Noticias</option>
                  <option value="Reseñas (Cine)" className="text-white font-normal bg-[#16161a]">Reseñas</option>
                  <option value="Entrevistas (Cine)" className="text-white font-normal bg-[#16161a]">Entrevistas</option>
                  <option value="Artículos (Cine)" className="text-white font-normal bg-[#16161a]">Artículos</option>
                  <option value="Coberturas (Cine)" className="text-white font-normal bg-[#16161a]">Coberturas</option>
                </optgroup>

                <optgroup label="── TEATRO ──" className="font-bold text-lime-500 bg-black">
                  <option value="Noticias (Teatro)" className="text-white font-normal bg-[#16161a]">Noticias</option>
                  <option value="Reseñas (Teatro)" className="text-white font-normal bg-[#16161a]">Reseñas</option>
                  <option value="Cartelera" className="text-white font-normal bg-[#16161a]">Cartelera</option>
                  <option value="Artículos (Teatro)" className="text-white font-normal bg-[#16161a]">Artículos</option>
                  <option value="Entrevistas (Teatro)" className="text-white font-normal bg-[#16161a]">Entrevistas</option>
                </optgroup>

                <option value="Arte" className="font-normal">Arte</option>
                <option value="Danza" className="font-normal">Danza</option>
                <option value="Cultura" className="font-normal">Cultura</option>
                <option value="Misceláneo" className="font-normal">Misceláneo</option>
                <option value="Agenda" className="font-normal">Agenda</option>
            </select>
          </div>
          
          <div>
              <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-1.5 ml-1">
                Publicar en (Fecha/Hora)
              </label>
              <input 
                type="datetime-local" 
                value={nota.fechaPublicacion || ''} 
                onChange={(e) => setNota({...nota, fechaPublicacion: e.target.value})} 
                className="w-full bg-[#16161a] border border-gray-700 rounded p-3 text-white outline-none focus:border-lime-500 transition-colors scheme-dark shadow-inner" 
                title="Deja vacío para publicar ahora mismo"
              />
          </div>
      </div>
      
    </div>
  );
}