"use client";
import React, { useState } from 'react';
import { Send, Image as ImageIcon, CheckCircle, XCircle } from 'lucide-react';

export default function BananaChat({ dealId = "SAL-1002" }) {
  // Mock Messages State
  const [messages, setMessages] = useState([
    { id: 1, sender: 'System', type: 'system', text: 'Escrow initiated. Awaiting M-Pesa deposit.', time: '10:00 AM' },
    { id: 2, sender: 'Seller', type: 'seller', text: 'Hi! The item is ready to ship once payment is secured.', time: '10:02 AM' },
    { id: 3, sender: 'Buyer', type: 'buyer', text: 'Great, making the deposit now.', time: '10:05 AM' }
  ]);
  const [newMessage, setNewMessage] = useState('');

  // Admin triggers a Verification Card injection
  const injectAdminVerification = () => {
    setMessages(prev => [...prev, { 
      id: Date.now(), 
      sender: 'Salama Admin', 
      type: 'admin_verification', 
      text: 'Item received at Salama Hub and verified against listing photos. Awaiting Buyer Action.',
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      imageUrl: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=400'
    }]);
  };

  const handleSend = () => {
    if (!newMessage.trim()) return;
    setMessages([...messages, { 
      id: Date.now(), 
      sender: 'Buyer', 
      type: 'buyer', 
      text: newMessage, 
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) 
    }]);
    setNewMessage('');
  };

  const declineDeal = async () => {
    // Calling our next.js api handler to execute 50/50 protocol
    try {
        const response = await fetch(`/api/deals/${dealId}/decline`, { method: 'POST' });
        const result = await response.json();
        if (response.ok) {
           setMessages(prev => [...prev, {
             id: Date.now(),
             sender: 'System',
             type: 'system',
             text: `Transaction Cancelled. 50/50 protocol engaged. Fees split: KES ${result.data.buyerCharged} deducted from buyer refund.`,
             time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) 
           }]);
        }
    } catch(e) { console.error("Error declining", e) }
  };

  return (
    <div className="flex flex-col h-screen w-full max-w-md mx-auto bg-white border-x-2 border-black font-sans relative">
      
      {/* 🟢 TOP 50% - STICKY BANNER (Product & Escrow Details) */}
      <div className="h-[50vh] w-full border-b-[3px] border-black bg-black text-white flex flex-col relative overflow-hidden shrink-0">
        <div 
          className="absolute inset-0 opacity-50 bg-cover bg-center grayscale mix-blend-overlay"
          style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=800")' }}
        />
        
        <div className="relative z-10 p-5 pt-8 bg-gradient-to-b from-black/90 via-black/40 to-transparent flex-1">
          <div className="flex justify-between items-start mb-4">
            <div>
              <span className="bg-white text-black text-[10px] font-black uppercase px-2 py-1 tracking-widest mb-2 inline-block shadow-[2px_2px_0px_0px_rgba(30,177,78,1)]">
                Deal {dealId}
              </span>
              <h1 className="text-3xl font-black uppercase tracking-tighter leading-none mt-1">Air Jordan 1<br/>Retro High</h1>
            </div>
            <button className="bg-black/50 p-2 rounded-full backdrop-blur-sm border border-white/20">
              <ImageIcon size={20} className="text-white" />
            </button>
          </div>
          
          <div className="mt-8">
             <p className="text-xs font-bold uppercase tracking-widest text-[#1EB14E] mb-1">Escrow Balance (Locked)</p>
             <p className="text-4xl font-black text-[#1EB14E] tracking-tighter">KES 15,500</p>
          </div>
        </div>

        {/* Verification Status Banner */}
        <div className="relative z-10 bg-white text-black p-3 border-t-2 border-black flex justify-between items-center cursor-pointer" onClick={injectAdminVerification}>
          <div className="flex items-center space-x-2">
            <div className="h-3 w-3 rounded-full bg-[#1EB14E] animate-pulse shrink-0"></div>
            <p className="text-xs font-black uppercase tracking-widest">In Transit to Hub</p>
          </div>
          <span className="text-[10px] uppercase font-bold text-gray-500 underline">Simulate Admin</span>
        </div>
      </div>

      {/* ⚪ BOTTOM 50% - SCROLLABLE CHAT */}
      <div className="flex-1 overflow-y-auto bg-gray-50 flex flex-col">
        
        <div className="flex-1 p-4 space-y-4">
          {messages.map((msg) => (
            <div key={msg.id} className={`flex flex-col w-full ${msg.type === 'buyer' ? 'items-end' : 'items-start'}`}>
              
              {/* Normal Messages */}
              {msg.type !== 'admin_verification' && (
                <>
                  <div className="text-[10px] uppercase font-bold text-gray-400 mb-1 tracking-wider">
                    {msg.sender} • {msg.time}
                  </div>
                  <div className={`
                    p-3 text-sm font-medium border-2 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]
                    ${msg.type === 'buyer' ? 'bg-black text-white border-black ml-8' : 
                      msg.type === 'system' ? 'bg-gray-200 text-black border-gray-400 italic text-center text-xs mx-auto shadow-none' : 
                      'bg-white text-black border-black mr-8'}
                  `}>
                    {msg.text}
                  </div>
                </>
              )}

              {/* Admin Verification Card Injection */}
              {msg.type === 'admin_verification' && (
                <div className="w-full my-4 border-2 border-black bg-white shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] overflow-hidden">
                   <div className="bg-black text-white p-2 flex items-center space-x-2">
                      <CheckCircle size={16} className="text-[#1EB14E]" />
                      <span className="text-xs font-black uppercase tracking-widest">Admin Verification</span>
                   </div>
                   <div className="p-3">
                      <img src={msg.imageUrl} alt="QC Verification" className="w-full h-32 object-cover border-2 border-black mb-3 grayscale" />
                      <p className="text-sm font-bold mb-4">{msg.text}</p>
                      
                      <div className="flex space-x-2">
                        <button className="flex-1 bg-[#1EB14E] text-black font-black uppercase py-2 text-xs border-2 border-black hover:bg-[#199540] transition-colors flex items-center justify-center">
                          <CheckCircle size={14} className="mr-1"/> Release
                        </button>
                        <button onClick={declineDeal} className="flex-1 bg-white text-black font-black uppercase py-2 text-xs border-2 border-black hover:bg-black hover:text-white transition-colors flex items-center justify-center">
                          <XCircle size={14} className="mr-1"/> Decline
                        </button>
                      </div>
                      <p className="text-[9px] text-gray-500 uppercase mt-2 text-center">Note: Declining triggers the 50/50 fee split.</p>
                   </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Input Area */}
        <div className="p-3 border-t-2 border-black bg-white sticky bottom-0 z-20">
          <div className="flex space-x-2">
            <input 
              type="text" 
              placeholder="Message..." 
              className="flex-1 p-3 border-2 border-black outline-none text-sm font-medium placeholder-gray-400 focus:bg-gray-50 transition-colors"
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            />
            <button 
              onClick={handleSend}
              className="px-5 bg-black text-white border-2 border-black hover:bg-white hover:text-black transition-colors flex items-center justify-center"
            >
              <Send size={20} />
            </button>
          </div>
        </div>
        
      </div>
    </div>
  );
}
