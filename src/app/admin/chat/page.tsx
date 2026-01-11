"use client";
import { useState, useEffect, useRef } from "react";
import { db } from "@/lib/firebase";
import { collection, query, onSnapshot, orderBy, addDoc, serverTimestamp } from "firebase/firestore";
import Link from "next/link";

export default function AdminChatPage() {
  const [chats, setChats] = useState<any[]>([]);
  const [selectedChatId, setSelectedChatId] = useState<string | null>(null);
  const [messages, setMessages] = useState<any[]>([]);
  const [reply, setReply] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // 1. Fetch all active Chat Rooms (Guests)
  useEffect(() => {
    // Note: In a production app, you might want to order by last message time.
    // Here we just get all chat documents.
    const unsubscribe = onSnapshot(collection(db, "chats"), (snapshot) => {
      const chatList = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setChats(chatList);
    });
    return () => unsubscribe();
  }, []);

  // 2. Fetch Messages when a Chat is selected
  useEffect(() => {
    if (!selectedChatId) return;

    const q = query(
      collection(db, "chats", selectedChatId, "messages"),
      orderBy("createdAt", "asc")
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      setMessages(snapshot.docs.map(doc => doc.data()));
      // Scroll to bottom
      setTimeout(() => messagesEndRef.current?.scrollIntoView({ behavior: "smooth" }), 100);
    });

    return () => unsubscribe();
  }, [selectedChatId]);

  // 3. Send Reply as Admin
  const sendReply = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!reply.trim() || !selectedChatId) return;

    await addDoc(collection(db, "chats", selectedChatId, "messages"), {
      text: reply,
      sender: "admin", // Admin sender
      createdAt: serverTimestamp(),
    });

    setReply("");
  };

  return (
    <div className="flex h-screen bg-white text-black font-sans">
      
      {/* LEFT SIDEBAR: List of Customers */}
      <div className="w-1/3 border-r-2 border-black flex flex-col">
        <div className="p-6 border-b-2 border-black bg-gray-50">
          <Link href="/admin" className="text-sm font-bold underline mb-4 block text-gray-600">
            ← Back to Dashboard
          </Link>
          <h1 className="text-2xl font-black uppercase tracking-tight">Inbox</h1>
        </div>
        
        <div className="flex-1 overflow-y-auto">
          {chats.length === 0 && (
            <div className="p-6 text-gray-500 font-medium">No active chats yet.</div>
          )}
          {chats.map((chat) => (
            <div
              key={chat.id}
              onClick={() => setSelectedChatId(chat.id)}
              className={`p-4 border-b border-gray-200 cursor-pointer hover:bg-gray-100 transition-colors ${
                selectedChatId === chat.id ? "bg-black text-white" : ""
              }`}
            >
              <p className="font-bold text-sm">Guest Customer</p>
              <p className={`text-xs truncate ${selectedChatId === chat.id ? "text-gray-300" : "text-gray-500"}`}>
                ID: {chat.id}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* RIGHT MAIN AREA: The Conversation */}
      <div className="flex-1 flex flex-col bg-gray-50">
        {selectedChatId ? (
          <>
            {/* Chat Header */}
            <div className="p-6 border-b-2 border-black bg-white flex justify-between items-center">
              <h2 className="font-bold text-lg">Chatting with {selectedChatId}</h2>
            </div>

            {/* Messages Area */}
            <div className="flex-1 p-6 overflow-y-auto space-y-4">
              {messages.map((msg, index) => (
                <div key={index} className={`flex ${msg.sender === "admin" ? "justify-end" : "justify-start"}`}>
                  <div className={`max-w-[70%] p-4 rounded-xl text-sm font-medium ${
                    msg.sender === "admin" 
                      ? "bg-black text-white rounded-br-none" 
                      : "bg-white border-2 border-gray-200 text-black rounded-bl-none shadow-sm"
                  }`}>
                    {msg.text}
                  </div>
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <form onSubmit={sendReply} className="p-4 bg-white border-t-2 border-black flex gap-4">
              <input
                type="text"
                value={reply}
                onChange={(e) => setReply(e.target.value)}
                placeholder="Type your reply..."
                className="flex-1 border-2 border-black p-3 font-medium focus:outline-none focus:bg-gray-50"
              />
              <button 
                type="submit" 
                className="bg-black text-white px-8 py-3 font-bold uppercase tracking-wider hover:bg-gray-800 transition-colors"
              >
                Send
              </button>
            </form>
          </>
        ) : (
          // Empty State
          <div className="flex-1 flex items-center justify-center flex-col text-gray-400">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 13c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
            </svg>
            <p className="font-bold text-xl">Select a conversation to start chatting</p>
          </div>
        )}
      </div>
    </div>
  );
}