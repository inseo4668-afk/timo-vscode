import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './Home';
import ChatList from './ChatList'; 
import Chat from './Chat';
import Market from './Market';
import AssignmentList from './AssignmentList'; 
import ProjectDetail from './ProjectDetail';
import MyLibrary from './MyLibrary';

function App() {
  const [globalChats, setGlobalChats] = useState({
    "1": [
      { user: "김철수", text: "인서 님, Dyson 혁신 사례 분석 자료 공유해드렸어요!", type: "other", time: "오후 2:00" },
      { user: "나", text: "확인했습니다! 바로 분석 들어갈게요.", type: "me", time: "오후 2:05" }
    ],
    "2": [
      { user: "박지민", text: "3M 뷰티 쪽 진입 장벽이 생각보다 높네요.", type: "other", time: "오전 11:10" },
      { user: "나", text: "아모레퍼시픽이랑 비교 분석 해봐야겠어요.", type: "me", time: "오전 11:15" }
    ],
    "3": [
      { user: "James", text: "When is the next meeting?", type: "other", time: "Yesterday" },
      { user: "나", text: "How about tomorrow 2PM?", type: "me", time: "Yesterday" }
    ],
    "4": [
      { user: "홍길동", text: "인서 님, 팀 매칭 확인했습니다! 잘 부탁드려요.", type: "other", time: "Monday" },
      { user: "나", text: "네! 브랜드 분석 방향성 먼저 잡아볼까요?", type: "me", time: "Monday" }
    ]
  });

  const addMessage = (projectId, newMessage) => {
    setGlobalChats(prev => ({
      ...prev,
      [projectId]: [...(prev[projectId] || []), newMessage]
    }));
  };

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/assignments" element={<AssignmentList />} />
        <Route path="/assignments/:id" element={<ProjectDetail chats={globalChats} onSendMessage={addMessage} />} />
        <Route path="/chat" element={<ChatList chats={globalChats} />} />
        <Route path="/chat/:id" element={<Chat chats={globalChats} onSendMessage={addMessage} />} />
        <Route path="/market" element={<Market />} />
        <Route path="/library" element={<MyLibrary />} />
      </Routes>
    </Router>
  );
}

export default App;