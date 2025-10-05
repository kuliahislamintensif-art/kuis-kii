import React, {useState} from 'react';
import { motion } from 'framer-motion';

export default function Login({onStart}){
  const [name,setName]=useState('');
  const [kiiId,setKiiId]=useState('');
  const start = ()=>{
    if(!name.trim()||!kiiId.trim()){ alert('Isi Nama dan ID KII'); return; }
    localStorage.setItem('kii_name', name);
    localStorage.setItem('kii_id', kiiId);
    onStart({name, id:kiiId});
  };
  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <div className="w-full max-w-3xl">
        <motion.div initial={{opacity:0}} animate={{opacity:1}} className="bg-white/90 p-8 rounded-2xl shadow-lg">
          <div className="text-center mb-4">
            <img src={'/src/assets/Logo-KII-New.png'} alt="logo" className="mx-auto w-36 h-36 object-contain" />
            <motion.h1 initial={{scale:0.8, opacity:0}} animate={{scale:1, opacity:1}} transition={{delay:0.2}} className="text-4xl font-bold mt-4" style={{color:'var(--blue-600)'}}>Kuis Interaktif</motion.h1>
            <motion.p initial={{y:10,opacity:0}} animate={{y:0,opacity:1}} transition={{delay:0.5}} className="mt-2 text-gray-700">Kuliah Islam Ilmiah</motion.p>
          </div>

          <div className="space-y-4">
            <label className="block">
              <div className="text-sm text-gray-700 mb-1">Nama Peserta</div>
              <input value={name} onChange={(e)=>setName(e.target.value)} className="w-full rounded-xl border px-4 py-2" placeholder="Masukkan nama Anda" />
            </label>
            <label className="block">
              <div className="text-sm text-gray-700 mb-1">Nomor ID KII</div>
              <input value={kiiId} onChange={(e)=>setKiiId(e.target.value)} className="w-full rounded-xl border px-4 py-2" placeholder="Contoh: KII-00123" />
            </label>
            <div className="mt-4 text-center">
              <button onClick={start} className="px-8 py-3 rounded-2xl bg-blue-600 text-white font-semibold shadow">Mulai Kuis</button>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}