"use client";
import { useState, useEffect, useRef } from "react";
import { db } from "@/lib/firebase";
import { 
  collection, 
  addDoc, 
  query, 
  orderBy, 
  onSnapshot, 
  serverTimestamp,
  doc,       // <--- New Import
  setDoc     // <--- New Import
} from "firebase/firestore";

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState<any[]>([]);
  const [guestId, setGuestId] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // 1. Identify the user
  useEffect(() => {
    let id = localStorage.getItem("shop_guest_id");
    if (!id) {
      id = "guest_" + Math.random().toString(36).substr(2, 9);
      localStorage.setItem("shop_guest_id", id);
    }
    setGuestId(id);

    // 2. Listen for messages
    const q = query(
      collection(db, "chats", id, "messages"),
      orderBy("createdAt", "asc")
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      setMessages(snapshot.docs.map(doc => doc.data()));
      setTimeout(() => messagesEndRef.current?.scrollIntoView({ behavior: "smooth" }), 100);
    });

    return () => unsubscribe();
  }, []);

  // 3. Send Message Function (UPDATED)
  const sendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;

    // A. Add the message to the conversation history
    await addDoc(collection(db, "chats", guestId, "messages"), {
      text: message,
      sender: "user",
      createdAt: serverTimestamp(),
    });

    // B. CRITICAL FIX: Create/Update the "Chat Room" document itself
    // This makes it visible in the Admin Panel list
    await setDoc(doc(db, "chats", guestId), {
      lastMessage: message,
      lastUpdated: serverTimestamp(),
      userId: guestId
    }, { merge: true });

    setMessage("");
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* The Chat Window */}
      {isOpen && (
        <div className="bg-white w-80 h-96 rounded-2xl shadow-2xl border-2 border-black flex flex-col mb-4 overflow-hidden">
          {/* Header */}
          <div className="bg-black text-white p-4 flex justify-between items-center">
            <h3 className="font-bold">Customer Support</h3>
            <button onClick={() => setIsOpen(false)} className="text-gray-300 hover:text-white font-bold">✕</button>
          </div>

          {/* Messages Area */}
          <div className="flex-1 p-4 overflow-y-auto bg-gray-50">
            {messages.length === 0 && (
              <p className="text-center text-gray-500 text-sm mt-4">Ask us anything!</p>
            )}
            {messages.map((msg, index) => (
              <div key={index} className={`flex mb-2 ${msg.sender === "user" ? "justify-end" : "justify-start"}`}>
                <div className={`max-w-[80%] p-2 rounded-lg text-sm font-medium ${
                  msg.sender === "user" 
                    ? "bg-black text-white rounded-br-none" 
                    : "bg-gray-200 text-black rounded-bl-none"
                }`}>
                  {msg.text}
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <form onSubmit={sendMessage} className="p-3 bg-white border-t-2 border-black flex gap-2">
            <input
              type="text"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Type..."
              className="flex-1 border-2 border-gray-300 rounded-full px-3 py-2 text-sm focus:outline-none focus:border-black text-black"
            />
            <button type="submit" className="bg-black text-white w-10 h-10 rounded-full flex items-center justify-center hover:scale-105 transition-transform">
              ➤
            </button>
          </form>
        </div>
      )}

      {/* The Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="bg-black text-white w-14 h-14 rounded-full shadow-lg flex items-center justify-center hover:scale-110 transition-transform border-2 border-white"
      >
        {!isOpen ? (
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
          </svg>
        ) : (
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        )}
      </button>
    </div>
  );
}