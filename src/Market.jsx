import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

function Market() {
  const navigate = useNavigate();

  // 1. 초기값 설정: 저장된 데이터가 있으면 가져오고, 없으면 기본값(25000P, 빈 배열) 사용
  const [myPoint, setMyPoint] = useState(() => Number(localStorage.getItem('userPoint')) || 25000);
  const [purchasedIds, setPurchasedIds] = useState(() => JSON.parse(localStorage.getItem('purchasedIds')) || []);
  
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isBuyModalOpen, setIsBuyModalOpen] = useState(false);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);

  // 2. [추가] 초기화 기능: 테스트를 위해 데이터를 싹 비우고 싶을 때만 사용하세요.
  const resetAllData = () => {
    localStorage.removeItem('userPoint');
    localStorage.removeItem('purchasedIds');
    localStorage.removeItem('myLibrary');
    setMyPoint(25000);
    setPurchasedIds([]);
    alert("모든 데이터가 초기화되었습니다.");
  };

  const [products] = useState([
    { id: 1, title: "3M 뷰티 산업 진입 전략 보고서 (A+)", author: "정인서", price: 5000, category: "경영전략", preview: "3M의 핵심 기술인 점착제를 활용한 뷰티 패치 시장 진입 전략입니다." },
    { id: 2, title: "아모레퍼시픽 vs LG생활건강 재무 분석", author: "FinanceMaster", price: 6500, category: "경영전략", preview: "K-Beauty 양대 산맥의 실적 분석 및 향후 전망 자료입니다." },
    { id: 3, title: "Organization Management 발표 스크립트", author: "Hanyang1st", price: 4500, category: "매니지먼트", preview: "영어 전용 강의용 발표 스크립트 및 Q&A 예상 질문지입니다." },
    { id: 4, title: "React 기반 대시보드 UI 설계 가이드", author: "DevLee", price: 8000, category: "컴공", preview: "Tailwind CSS를 활용한 현대적인 대시보드 구조화 방법입니다." },
    { id: 5, title: "현대 사회의 고독사 분석 보고서", author: "사회학도", price: 4000, category: "사회학", preview: "1인 가구 증가에 따른 사회적 고찰 및 해결 방안 리포트입니다." },
    { id: 6, title: "Dyson의 혁신 사례와 경영 철학", author: "GlobalAce", price: 5500, category: "경영전략", preview: "기술 중심 경영이 주는 시사점과 다이슨의 성공 요인 분석입니다." },
    { id: 7, title: "파이썬을 활용한 주식 자동매매 입문", author: "QuantBoy", price: 7000, category: "IT/금융", preview: "API 연결부터 기초 전략 백테스팅까지 포함된 과제용 코드 공유입니다." },
    { id: 8, title: "MZ세대의 소비 트렌드: '미닝아웃' 분석", author: "MarketingGenius", price: 4800, category: "마케팅", preview: "가치 소비를 중시하는 MZ세대의 특성과 브랜드 사례 분석 리포트입니다." },
    { id: 9, title: "경영 통계학 핵심 공식 요약집 (중간/기말)", author: "StatKing", price: 3500, category: "경영학", preview: "복잡한 통계 공식과 가설 검정 과정을 한눈에 보기 쉽게 정리했습니다." },
    { id: 10, title: "심리학 입문: 인지 부조화 이론의 실제 사례", author: "PsychoLab", price: 4200, category: "심리학", preview: "일상생활 속 인지 부조화 현상을 실험 사례와 함께 정리한 과제물입니다." }
  ]);

  const confirmPurchase = () => {
    if (myPoint >= selectedProduct.price) {
      const newPoint = myPoint - selectedProduct.price;
      const newPurchasedIds = [...purchasedIds, selectedProduct.id];
      
      // 상태 업데이트
      setMyPoint(newPoint);
      setPurchasedIds(newPurchasedIds);

      // 브라우저 저장소에 데이터 영구 저장
      localStorage.setItem('userPoint', newPoint);
      localStorage.setItem('purchasedIds', JSON.stringify(newPurchasedIds));
      
      const libraryData = JSON.parse(localStorage.getItem('myLibrary') || '[]');
      localStorage.setItem('myLibrary', JSON.stringify([...libraryData, { ...selectedProduct, date: new Date().toLocaleDateString() }]));

      setIsBuyModalOpen(false);
      alert("구매가 성공적으로 완료되었습니다!");
      navigate('/library'); // 라이브러리 페이지로 이동
    } else {
      alert("포인트가 부족하여 구매할 수 없습니다.");
      setIsBuyModalOpen(false);
    }
  };

  return (
    <div className="p-6 md:p-10 bg-white min-h-screen font-sans text-gray-900">
      <div className="max-w-[1200px] mx-auto">
        
        {/* HEADER */}
        <header className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-6">
          <div>
            <h1 className="text-5xl font-black italic tracking-tighter leading-none mb-2">KNOWLEDGE MARKET.</h1>
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest cursor-pointer" onClick={resetAllData}>
              Selected Student Assets (Click to Reset)
            </p>
          </div>
          <div className="bg-gray-50 px-8 py-5 rounded-3xl border border-gray-100 text-right">
            <p className="text-[9px] font-black text-gray-400 uppercase mb-1">My Balance</p>
            <p className="text-2xl font-black">{myPoint.toLocaleString()}<span className="text-sm ml-1 text-indigo-600">P</span></p>
          </div>
        </header>

        {/* GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product) => {
            const isPurchased = purchasedIds.includes(product.id);
            return (
              <div key={product.id} className={`group p-8 rounded-[2.5rem] border-2 transition-all flex flex-col justify-between min-h-[380px] overflow-hidden ${isPurchased ? 'bg-gray-50 border-transparent opacity-60 grayscale' : 'bg-white border-gray-100 hover:border-black'}`}>
                <div>
                  <span className={`text-[9px] font-black px-3 py-1 rounded-lg uppercase ${isPurchased ? 'bg-gray-200 text-gray-400' : 'bg-indigo-50 text-indigo-600'}`}>
                    {product.category}
                  </span>
                  <h3 className={`text-xl font-black mt-4 leading-tight mb-3 ${isPurchased ? 'text-gray-400' : 'text-gray-900'}`}>{product.title}</h3>
                  <p className="text-gray-400 text-[11px] font-bold italic">by {product.author}</p>
                </div>

                <div className="mt-10 pt-6 border-t border-gray-50">
                  <div className="flex justify-between items-center mb-4">
                    <p className="text-[10px] font-black text-gray-300 uppercase">Price</p>
                    <p className={`text-lg font-black ${isPurchased ? 'text-gray-300' : 'text-gray-900'}`}>{product.price.toLocaleString()}P</p>
                  </div>
                  
                  <div className="flex gap-2 w-full">
                    <button onClick={() => {setSelectedProduct(product); setIsPreviewOpen(true);}} className="w-12 h-12 flex-shrink-0 bg-gray-100 rounded-xl flex items-center justify-center hover:bg-black hover:text-white transition-all text-lg">🔍</button>
                    <button disabled={isPurchased} onClick={() => {setSelectedProduct(product); setIsBuyModalOpen(true);}} className={`h-12 flex-1 min-w-0 rounded-xl font-black text-[10px] uppercase tracking-widest transition-all ${isPurchased ? 'bg-gray-200 text-gray-400 cursor-not-allowed' : 'bg-black text-white hover:bg-indigo-600'}`}>
                      <span className="truncate block px-2">{isPurchased ? "Purchased" : "Buy Now"}</span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 모달: 미리보기 & 구매 확인 (기능 유지) */}
      {isPreviewOpen && selectedProduct && (
        <div className="fixed inset-0 bg-black/90 flex items-center justify-center z-[100] p-6" onClick={() => setIsPreviewOpen(false)}>
          <div className="bg-white rounded-[3rem] p-10 max-w-lg w-full" onClick={e => e.stopPropagation()}>
            <h2 className="text-2xl font-black mb-6 italic leading-tight">{selectedProduct.title}</h2>
            <div className="bg-gray-50 p-6 rounded-2xl text-sm italic text-gray-600 mb-8 border-l-4 border-indigo-600">"{selectedProduct.preview}"</div>
            <button onClick={() => setIsPreviewOpen(false)} className="w-full py-4 bg-black text-white rounded-xl font-black text-xs uppercase tracking-widest">Close</button>
          </div>
        </div>
      )}

      {isBuyModalOpen && selectedProduct && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-[100] p-6">
          <div className="bg-white rounded-[3rem] p-10 max-w-sm w-full text-center">
            <h2 className="text-2xl font-black mb-6 italic">Confirm Purchase?</h2>
            <div className="flex flex-col gap-2">
              <button onClick={confirmPurchase} className="py-4 bg-indigo-600 text-white rounded-xl font-black text-xs uppercase tracking-widest">Yes, Purchase</button>
              <button onClick={() => setIsBuyModalOpen(false)} className="py-4 bg-gray-50 text-gray-400 rounded-xl font-black text-xs uppercase tracking-widest">Cancel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Market;