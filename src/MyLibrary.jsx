import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

function Library() {
  const navigate = useNavigate();
  const [items, setItems] = useState([]);

  useEffect(() => {
    // 마켓과 동일한 키('myLibrary')를 참조
    const savedItems = JSON.parse(localStorage.getItem('myLibrary') || '[]');
    setItems(savedItems);
  }, []);

  return (
    <div className="p-8 md:p-12 bg-gray-50 min-h-screen font-sans text-gray-900">
      <div className="max-w-[1200px] mx-auto">
        <header className="flex justify-between items-center mb-20">
          <h1 className="text-6xl font-black italic tracking-tighter">MY SHELF.</h1>
          <button onClick={() => navigate('/market')} className="text-xs font-black uppercase tracking-widest border-b-2 border-black pb-1 hover:text-indigo-600 hover:border-indigo-600 transition-all">Go Shopping</button>
        </header>

        {items.length === 0 ? (
          <div className="text-center py-40 border-4 border-dashed border-gray-200 rounded-[4rem] bg-white">
            <p className="text-gray-300 font-black text-xl italic uppercase tracking-widest">아직 소장 중인 자료가 없습니다.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {items.map((item, idx) => (
              <div key={idx} className="bg-white p-10 rounded-[3.5rem] shadow-sm border border-gray-100 flex flex-col justify-between hover:shadow-xl transition-shadow">
                <div>
                  <div className="flex justify-between items-center mb-8">
                    <span className="text-[10px] font-black bg-indigo-50 text-indigo-600 px-4 py-1.5 rounded-full uppercase">{item.category}</span>
                    <span className="text-[10px] font-bold text-gray-300 italic">{item.date} 소장</span>
                  </div>
                  <h3 className="text-2xl font-black mb-6 leading-tight">{item.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed italic border-l-4 border-indigo-100 pl-6 mb-10">{item.preview}</p>
                </div>
                <div className="flex gap-4">
                  <button className="flex-1 py-5 bg-black text-white rounded-2xl font-black text-[10px] uppercase tracking-[0.2em] hover:bg-indigo-600 transition-colors">Open Document</button>
                  <button className="w-16 h-16 bg-gray-50 text-gray-400 rounded-2xl flex items-center justify-center text-xl hover:text-red-500 transition-all">↓</button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Library;