import React, { useState, useEffect } from 'react'; // useEffect 추가
import { useNavigate } from 'react-router-dom';

function Home() {
  const navigate = useNavigate();
  const [selectedFile, setSelectedFile] = useState(null);
  
  // 1. [변경] 가짜 데이터를 상태값으로 바꾸고 초기값은 빈 배열로 설정
  const [purchasedMaterials, setPurchasedMaterials] = useState([]);

  // 2. [추가] 페이지가 로드될 때 마켓에서 산 데이터를 가져오는 로직
  useEffect(() => {
    const savedLibrary = JSON.parse(localStorage.getItem('myLibrary') || '[]');
    // 최신 구매순으로 보여주기 위해 reverse() 사용
    setPurchasedMaterials(savedLibrary.reverse());
  }, []);

  return (
    <div className="p-10 bg-gray-50 min-h-screen font-sans text-left relative">
      <div className="max-w-7xl mx-auto">
        
        {/* 🏛️ 헤더 영역 (기존과 동일) */}
        <header className="mb-16 border-b-2 border-gray-100 pb-12">
          <div className="flex flex-col space-y-4 mb-8">
            <div className="flex items-center space-x-2">
              <span className="bg-black text-white text-[12px] font-black px-4 py-2 rounded-lg uppercase tracking-[0.2em] shadow-md">
                Hanyang University
              </span>
              <span className="bg-indigo-50 text-indigo-700 text-[12px] font-black px-4 py-2 rounded-lg uppercase tracking-[0.1em] border border-indigo-100">
                School of Business
              </span>
            </div>
            <h1 className="text-5xl font-black tracking-tighter text-black">
              정인서 <span className="text-gray-400 font-bold ml-3 text-3xl">JEONG IN SEO</span>
            </h1>
          </div>
          <div className="flex items-center gap-4 text-gray-500 font-bold text-sm">
            <span className="flex items-center bg-white px-5 py-2.5 rounded-2xl shadow-sm border border-gray-100 italic">2026 1st Sem</span>
            <span className="flex items-center bg-white px-5 py-2.5 rounded-2xl shadow-sm border border-gray-100 italic">3rd Year</span>
          </div>
        </header>

        {/* 🚀 메인 컨텐츠 영역 */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mb-12">
          
          {/* 왼쪽 카드 섹션 (기존과 동일) */}
          <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-8">
            <div onClick={() => navigate('/assignments')} className="group bg-white p-10 rounded-[3rem] border border-gray-100 shadow-sm hover:shadow-2xl hover:border-blue-400 transition-all cursor-pointer overflow-hidden">
              <div className="flex justify-between items-start mb-8"><span className="text-4xl group-hover:scale-110 transition-transform">📝</span><span className="text-4xl font-black text-blue-600 opacity-20">03</span></div>
              <h3 className="text-2xl font-black mb-1 italic">Assignments</h3>
              <p className="text-[10px] text-gray-400 font-black uppercase tracking-widest mb-6">과제 및 프로젝트 현황</p>
              <div className="py-3 px-6 bg-blue-50 text-blue-600 rounded-xl text-[10px] font-black inline-block group-hover:bg-blue-600 group-hover:text-white">ENTER →</div>
            </div>

            <div onClick={() => navigate('/chat')} className="group bg-indigo-600 p-10 rounded-[3rem] shadow-xl shadow-indigo-100 hover:shadow-2xl transition-all cursor-pointer text-white overflow-hidden">
              <div className="flex justify-between items-start mb-8"><span className="text-4xl group-hover:rotate-12 transition-transform">💬</span><span className="text-4xl font-black text-white opacity-30">12</span></div>
              <h3 className="text-2xl font-black mb-1 italic">Team Chat</h3>
              <p className="text-[10px] text-indigo-100 font-black uppercase tracking-widest mb-6">실시간 협업 채널</p>
              <div className="py-3 px-6 bg-white/20 backdrop-blur-md text-white rounded-xl text-[10px] font-black group-hover:bg-white group-hover:text-indigo-600">OPEN →</div>
            </div>

            <div onClick={() => navigate('/market')} className="md:col-span-2 group bg-white p-10 rounded-[3rem] border border-gray-100 shadow-sm hover:shadow-2xl hover:border-emerald-400 transition-all cursor-pointer overflow-hidden">
              <div className="flex justify-between items-start mb-6"><span className="text-4xl">🛒</span><span className="text-3xl font-black text-emerald-500">KNOWLEDGE MARKET</span></div>
              <div className="flex justify-between items-center"><p className="text-[10px] text-gray-400 font-black uppercase tracking-widest text-left">경영학 자료 공유 마켓</p><div className="py-3 px-8 bg-emerald-50 text-emerald-600 rounded-xl text-[10px] font-black group-hover:bg-emerald-500 group-hover:text-white">EXPLORE →</div></div>
            </div>
          </div>

          {/* 📂 오른쪽: My Library (실제 데이터와 동기화됨) */}
          <div className="lg:col-span-4 flex flex-col">
            <div className="bg-white rounded-[3rem] p-8 border border-gray-100 shadow-sm flex-1 flex flex-col">
              <div className="flex justify-between items-center mb-8 px-2 text-left">
                <h3 className="text-lg font-black italic tracking-tight">My Library</h3>
                <span className="text-[10px] font-black text-indigo-500 bg-indigo-50 px-2 py-1 rounded">PURCHASED</span>
              </div>
              
              <div className="space-y-4 overflow-y-auto max-h-[400px] pr-2 text-left">
                {purchasedMaterials.length > 0 ? (
                  purchasedMaterials.map((file) => (
                    <div 
                      key={file.id} 
                      onClick={() => setSelectedFile(file)}
                      className="p-4 bg-gray-50 rounded-2xl hover:bg-indigo-50 cursor-pointer transition-colors group"
                    >
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-sm group-hover:bg-indigo-600 group-hover:text-white transition-all font-bold text-[10px]">DOC</div>
                        <div className="overflow-hidden">
                          <p className="text-xs font-bold text-gray-800 truncate">{file.title}</p>
                          <span className="text-[9px] font-black text-indigo-400 uppercase">{file.category}</span>
                        </div>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="py-10 text-center">
                    <p className="text-gray-300 text-xs font-bold italic">구매한 자료가 없습니다.</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* 💳 하단 배너 (기존과 동일) */}
        <div className="bg-gradient-to-r from-blue-900 to-black rounded-[3rem] p-10 text-white flex flex-col md:flex-row justify-between items-center group cursor-pointer border border-gray-800 shadow-2xl overflow-hidden relative">
          <div className="absolute right-0 top-0 opacity-10 text-[10rem] font-black italic select-none">COFFEE</div>
          <div className="text-left relative z-10">
            <p className="text-amber-400 text-[10px] font-black tracking-[0.3em] mb-2 uppercase">Campus Promotion</p>
            <h4 className="text-2xl font-black mb-1">인서 님, 밤샘 과제엔 이 카페가 정답 ☕️</h4>
            <p className="text-gray-400 text-sm font-medium italic">한양대 정문 앞 'A-BITE' 아메리카노 1+1 쿠폰 도착 (학생증 제시 필수)</p>
          </div>
          <button className="mt-6 md:mt-0 relative z-10 bg-amber-500 hover:bg-white text-black px-8 py-4 rounded-2xl font-black text-[11px] transition-all uppercase tracking-widest shadow-lg">
            Get Coupon
          </button>
        </div>
      </div>

      {/* 📑 파일 열람 모달 (기존 로직 유지) */}
      {selectedFile && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-6" onClick={() => setSelectedFile(null)}>
          <div className="bg-white w-full max-w-2xl rounded-[3rem] p-10 shadow-2xl relative animate-in fade-in zoom-in duration-300" onClick={e => e.stopPropagation()}>
            <button onClick={() => setSelectedFile(null)} className="absolute top-8 right-8 text-gray-400 hover:text-black font-black text-2xl">×</button>
            <div className="text-left">
              <span className="bg-indigo-100 text-indigo-600 text-[10px] font-black px-3 py-1 rounded-lg uppercase tracking-widest">{selectedFile.category}</span>
              <h2 className="text-3xl font-black mt-4 mb-2 text-black leading-tight">{selectedFile.title}</h2>
              <p className="text-gray-400 text-xs font-bold mb-8">Purchase Date: {selectedFile.date}</p>
              <div className="bg-gray-50 p-8 rounded-3xl border border-gray-100 min-h-[200px] text-gray-700 leading-relaxed">
                {selectedFile.preview || selectedFile.content} {/* 마켓 데이터는 preview 필드를 사용함 */}
                <div className="mt-8 pt-8 border-t border-gray-200 text-center">
                  <p className="text-[11px] text-gray-300 italic font-medium">This is a preview of your purchased material.</p>
                </div>
              </div>
              <button className="w-full mt-8 bg-black text-white py-4 rounded-2xl font-black text-xs hover:bg-indigo-600 transition-colors uppercase tracking-widest">DOWNLOAD FULL FILE (PDF)</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Home;