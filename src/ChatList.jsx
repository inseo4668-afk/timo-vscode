import React from 'react';
import { useNavigate } from 'react-router-dom';

function ChatList({ chats }) {
  const navigate = useNavigate();

  // 과제 ID와 일치하는 채팅 목록 데이터 (App.jsx의 globalChats와 매칭)
  const chatRooms = [
    { id: "1", title: "Dyson 혁신 사례 분석 팀", subject: "조직관리론" },
    { id: "2", title: "3M 뷰티산업 진입 전략 팀", subject: "경영전략" },
    { id: "3", title: "Global Marketing 발표 팀", subject: "비즈니스 영어" },
    { id: "4", title: "아모레퍼시픽 브랜드 분석 팀", subject: "마케팅원론" },
  ];

  return (
    <div className="p-8 bg-gray-50 min-h-screen font-sans text-left">
      <div className="max-w-4xl mx-auto">
        <header className="mb-10">
          <button onClick={() => navigate('/')} className="text-gray-400 font-bold mb-4 flex items-center">
            <span className="mr-2">←</span> 대시보드
          </button>
          <h1 className="text-3xl font-black text-gray-900">팀 채팅방</h1>
          <p className="text-gray-500 mt-2 font-medium">참여 중인 팀 프로젝트 대화 목록입니다.</p>
        </header>

        <div className="space-y-3">
          {chatRooms.map((room) => {
            // App.jsx에서 넘어온 데이터 중 해당 방의 마지막 메시지 가져오기
            const roomMessages = chats[room.id] || [];
            const lastMessage = roomMessages.length > 0 
              ? roomMessages[roomMessages.length - 1].text 
              : "대화 내용이 없습니다.";
            const lastTime = roomMessages.length > 0 
              ? roomMessages[roomMessages.length - 1].time 
              : "";

            return (
              <div 
                key={room.id}
                onClick={() => navigate(`/chat/${room.id}`)} // 과제 상세와 동일한 ID 사용
                className="bg-white p-6 rounded-[2rem] border border-gray-100 shadow-sm hover:shadow-md hover:border-indigo-300 transition-all cursor-pointer flex items-center justify-between group"
              >
                <div className="flex items-center space-x-5 flex-1 overflow-hidden">
                  <div className="w-14 h-14 bg-indigo-50 rounded-2xl flex items-center justify-center text-2xl group-hover:bg-indigo-600 group-hover:text-white transition-all">
                    💬
                  </div>
                  <div className="flex-1 overflow-hidden text-left">
                    <div className="flex items-center space-x-2 mb-1">
                      <span className="text-[10px] font-black text-indigo-500 uppercase">{room.subject}</span>
                      <h3 className="text-lg font-black text-gray-800 truncate">{room.title}</h3>
                    </div>
                    <p className="text-sm text-gray-400 truncate font-medium">
                      {lastMessage}
                    </p>
                  </div>
                </div>
                <div className="text-right ml-4">
                  <p className="text-[10px] font-bold text-gray-300 mb-2 uppercase">{lastTime}</p>
                  <div className="inline-block w-2 h-2 bg-indigo-500 rounded-full"></div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default ChatList;