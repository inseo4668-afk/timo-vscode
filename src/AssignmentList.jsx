import React from 'react';
import { useNavigate } from 'react-router-dom';

function AssignmentList() {
  const navigate = useNavigate();

  // CPA를 제외하고 인서 님의 전공 과제 위주로 구성된 데이터
  const assignments = [
    { 
      id: 1, 
      title: "조직관리론: Dyson 혁신 사례 분석 보고서", 
      subject: "조직관리론 (English)", 
      dDay: "D-3", 
      progress: 75, 
      status: "자료 취합 중", 
      color: "bg-blue-600" 
    },
    { 
      id: 2, 
      title: "경영전략: 3M 뷰티산업 진입 전략 피드백", 
      subject: "경영전략", 
      dDay: "D-1", 
      progress: 90, 
      status: "최종 검토", 
      color: "bg-indigo-600" 
    },
    { 
      id: 3, 
      title: "비즈니스 영어: Global Marketing 사례 발표", 
      subject: "교양 영어", 
      dDay: "D-8", 
      progress: 25, 
      status: "기획 단계", 
      color: "bg-emerald-600" 
    },
    { 
      id: 4, 
      title: "마케팅원론: 아모레퍼시픽 브랜드 분석", 
      subject: "마케팅원론", 
      dDay: "D-12", 
      progress: 10, 
      status: "팀원 구성 완료", 
      color: "bg-amber-500" 
    },
  ];

  return (
    <div className="p-8 bg-gray-50 min-h-screen text-left font-sans">
      <div className="max-w-5xl mx-auto">
        {/* 상단 헤더 영역 */}
        <header className="mb-10">
          <button 
            onClick={() => navigate('/')} 
            className="group text-gray-400 mb-6 font-bold text-sm flex items-center hover:text-indigo-600 transition-colors"
          >
            <span className="mr-2 transition-transform group-hover:-translate-x-1">←</span> 
            대시보드로 돌아가기
          </button>
          <div className="flex justify-between items-end">
            <div>
              <h1 className="text-4xl font-black text-gray-900 mb-2">과제 현황</h1>
              <p className="text-gray-500 font-medium italic">팀 프로젝트 및 개인 과제의 진행률을 관리합니다.</p>
            </div>
            <div className="text-right hidden md:block">
              <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Active Projects</p>
              <p className="text-2xl font-black text-indigo-600">{assignments.length}</p>
            </div>
          </div>
        </header>

        {/* 과제 리스트 메인 영역 */}
        <main className="grid gap-4">
          {assignments.map((task) => (
            <div 
              key={task.id} 
              onClick={() => navigate(`/assignments/${task.id}`)}
              className="bg-white rounded-[2.5rem] p-8 border border-gray-100 shadow-sm hover:shadow-xl hover:border-indigo-200 transition-all cursor-pointer group flex flex-col md:flex-row md:items-center justify-between gap-8"
            >
              <div className="flex-1">
                <div className="flex items-center space-x-3 mb-3">
                  <span className={`text-[10px] font-black px-3 py-1 rounded-full text-white uppercase tracking-tighter ${task.color}`}>
                    {task.subject}
                  </span>
                  <span className="text-xs font-bold text-rose-500 bg-rose-50 px-2 py-1 rounded-lg italic">
                    {task.dDay}
                  </span>
                </div>
                <h3 className="text-2xl font-black text-gray-800 mb-5 group-hover:text-indigo-600 transition-colors">
                  {task.title}
                </h3>
                
                {/* 진행도 바 디자인 */}
                <div className="w-full bg-gray-100 h-3 rounded-full overflow-hidden relative">
                  <div 
                    className={`h-full transition-all duration-1000 ease-out ${task.color} opacity-80`} 
                    style={{ width: `${task.progress}%` }}
                  ></div>
                </div>
              </div>

              {/* 우측 정보 섹션 */}
              <div className="flex items-center justify-between md:justify-end md:space-x-12 border-t md:border-t-0 pt-4 md:pt-0 border-gray-50">
                <div className="md:text-right">
                  <p className="text-[10px] text-gray-400 font-bold uppercase mb-1">Status</p>
                  <p className="text-sm font-black text-gray-700">{task.status}</p>
                </div>
                <div className="md:text-right">
                  <p className="text-[10px] text-gray-400 font-bold uppercase mb-1">Progress</p>
                  <p className="text-2xl font-black text-indigo-600">{task.progress}%</p>
                </div>
                <div className="bg-gray-50 text-gray-400 p-4 rounded-2xl group-hover:bg-indigo-600 group-hover:text-white transition-all">
                  <span className="text-xl">→</span>
                </div>
              </div>
            </div>
          ))}

          {/* 추가 버튼 */}
          <button className="w-full py-8 border-2 border-dashed border-gray-200 rounded-[2.5rem] text-gray-400 font-bold hover:bg-white hover:border-indigo-300 hover:text-indigo-500 transition-all mt-4">
            + 새로운 과제 프로젝트 시작하기
          </button>
        </main>

        {/* 하단 팁 영역 */}
        <footer className="mt-12 p-6 bg-indigo-50 rounded-3xl border border-indigo-100 flex items-center space-x-4">
          <span className="text-2xl">💡</span>
          <p className="text-sm text-indigo-700 font-medium text-left">
            과제 카드를 클릭하면 <strong>팀원들과의 채팅방</strong> 및 <strong>공유 자료실</strong>로 바로 이동합니다.
          </p>
        </footer>
      </div>
    </div>
  );
}

export default AssignmentList;