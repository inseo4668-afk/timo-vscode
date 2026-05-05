import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

function ProjectDetail({ chats, onSendMessage }) {
  const navigate = useNavigate();
  const { id } = useParams();
  const [text, setText] = useState("");

  const projects = {
    "1": { title: "Dyson 혁신 사례", sub: "조직관리론", files: [{name: "Dyson_Case.pdf", date: "04.10"}, {name: "Chart.xlsx", date: "04.12"}] },
    "2": { title: "3M 진입 전략", sub: "경영전략", files: [{name: "3M_Market.pptx", date: "04.15"}] },
    "3": { title: "Global Marketing", sub: "비즈니스 영어", files: [{name: "Script.docx", date: "04.20"}] },
    "4": { title: "아모레퍼시픽 분석", sub: "마케팅원론", files: [{name: "Brand_ID.pdf", date: "04.22"}] }
  };

  const project = projects[id] || { title: "프로젝트", sub: "-", files: [] };
  const currentChats = (chats && chats[id]) ? chats[id] : [];

  const handleSend = () => {
    if (!text.trim()) return;
    onSendMessage(id, { user: "나", text: text, type: "me", time: "방금" });
    setText("");
  };

  return (
    <div className="flex flex-col h-screen bg-white text-left text-gray-900 font-sans overflow-hidden">
      <header className="px-8 py-4 border-b border-gray-100 flex items-center justify-between bg-white">
        <div className="flex items-center space-x-6">
          <button onClick={() => navigate(-1)} className="p-2 hover:bg-gray-50 rounded-full transition-colors text-gray-400 font-bold text-xl">←</button>
          <h1 className="text-xl font-black">{project.title} <span className="ml-2 text-xs font-bold text-indigo-500 bg-indigo-50 px-2 py-1 rounded uppercase">{project.sub}</span></h1>
        </div>
      </header>
      <main className="flex-1 flex overflow-hidden">
        <section className="w-80 border-r border-gray-50 bg-gray-50/30 p-6 overflow-y-auto">
          <h2 className="text-[10px] font-black text-gray-400 uppercase mb-6 tracking-widest text-left">Files ({project.files.length})</h2>
          <div className="space-y-3 text-left">
            {project.files.map((file, i) => (
              <div key={i} className="p-4 bg-white rounded-2xl border border-gray-100 shadow-sm">
                <p className="text-sm font-bold text-gray-700 truncate">{file.name}</p>
                <p className="text-[10px] text-gray-400 mt-1">{file.date} 업로드</p>
              </div>
            ))}
          </div>
        </section>
        <section className="flex-1 flex flex-col bg-white">
          <div className="flex-1 p-8 overflow-y-auto space-y-6">
            {currentChats.map((chat, i) => (
              <div key={i} className={`flex ${chat.type === 'me' ? 'justify-end' : 'justify-start'}`}>
                <div className={`flex flex-col ${chat.type === 'me' ? 'items-end' : 'items-start'} max-w-[70%]`}>
                  <span className="text-[10px] font-black text-gray-300 mb-1 px-1 uppercase">{chat.user} • {chat.time}</span>
                  <div className={`px-5 py-3 rounded-2xl text-sm shadow-sm ${chat.type === 'me' ? 'bg-indigo-600 text-white' : 'bg-gray-100 text-gray-800'}`}>{chat.text}</div>
                </div>
              </div>
            ))}
          </div>
          <div className="p-6 bg-white border-t border-gray-100">
            <div className="flex items-center bg-gray-50 rounded-2xl px-4 py-2">
              <input className="flex-1 bg-transparent border-none py-2 outline-none text-sm" value={text} onChange={(e) => setText(e.target.value)} onKeyPress={(e) => e.key === 'Enter' && handleSend()} placeholder="메시지를 입력하세요..." />
              <button onClick={handleSend} className="bg-indigo-600 text-white px-4 py-2 rounded-xl font-black text-xs">SEND</button>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default ProjectDetail;