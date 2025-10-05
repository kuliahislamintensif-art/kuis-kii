import React from 'react';

export default function Result({user, onRestart, onLogout}){
  const idKey = `kii_history_${user.id||user.name}`;
  const metaKey = `kii_meta_${user.id||user.name}`;
  const hist = JSON.parse(localStorage.getItem(idKey) || '[]');
  const meta = JSON.parse(localStorage.getItem(metaKey) || '{}');
  const last = Number(localStorage.getItem('kii_last_score') || 0);
  const count = meta.count || hist.length || 0;
  const max = meta.max || (hist.length?Math.max(...hist):0);
  const min = meta.min || (hist.length?Math.min(...hist):0);
  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <div className="w-full max-w-3xl">
        <div className="bg-white p-8 rounded-2xl shadow-lg text-center">
          <h2 className="text-2xl font-bold mb-2">Hasil Kuis</h2>
          <p className="text-gray-600 mb-4">Terima kasih, <span className="font-semibold">{user.name}</span> ({user.id})</p>

          <div className="mx-auto w-48 h-48 rounded-full flex items-center justify-center shadow-md bg-blue-50 mb-4">
            <div>
              <div className="text-lg text-gray-500">Skor Terakhir</div>
              <div className="text-4xl font-bold">{last} / 9</div>
            </div>
          </div>

          <div className="text-left max-w-md mx-auto mb-4">
            <p>🔁 Jumlah Ulangan: <strong>{count}</strong></p>
            <p>🌟 Nilai Tertinggi: <strong>{max}</strong></p>
            <p>📉 Nilai Terendah: <strong>{min}</strong></p>
            <p>🎯 Nilai Sekarang: <strong>{last}</strong></p>
          </div>

          <div className="flex gap-3 justify-center">
            <button onClick={()=>{ onRestart(); }} className="px-6 py-2 rounded-2xl bg-blue-600 text-white">Ulangi Kuis</button>
            <button onClick={()=>{ onLogout(); }} className="px-6 py-2 rounded-2xl border">Keluar</button>
          </div>
        </div>
      </div>
    </div>
  );
}