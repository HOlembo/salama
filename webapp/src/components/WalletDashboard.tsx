import React from 'react';
import { Wallet, ArrowUpRight, ArrowDownLeft, Clock, Search } from 'lucide-react';

const mockDeals = [
  { id: 'SAL-1002', item: 'Air Jordan 1 High', status: 'In Escrow', amount: 15500, date: 'Today' },
  { id: 'SAL-1001', item: 'iPhone 13 Pro', status: 'Completed', amount: 75000, date: 'Yesterday' },
];

export default function WalletDashboard() {
  return (
    <div className="min-h-screen bg-white text-black font-sans pb-20">
      {/* Header */}
      <header className="flex justify-between items-center p-6 border-b-2 border-black sticky top-0 bg-white z-10">
        <h1 className="text-2xl font-black tracking-tighter uppercase">Salama Escrow</h1>
        <div className="h-10 w-10 bg-black rounded-full flex items-center justify-center text-white font-bold">JD</div>
      </header>

      <main className="max-w-md mx-auto p-4 space-y-6">
        
        {/* Balances Card */}
        <section className="border-2 border-black p-5 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] bg-white space-y-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-1">Available Balance</p>
            <h2 className="text-4xl font-black tracking-tight text-[#1EB14E]">KES 12,500</h2>
          </div>
          
          <div className="h-px w-full bg-gray-200"></div>
          
          <div className="flex justify-between items-center">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-gray-500">In Escrow (Locked)</p>
              <p className="text-xl font-bold">KES 15,500</p>
            </div>
            <Wallet className="text-gray-400" size={24} />
          </div>

          <div className="grid grid-cols-2 gap-3 pt-2">
            <button className="flex items-center justify-center space-x-2 bg-black text-white font-bold uppercase py-3 px-4 border-2 border-transparent hover:bg-gray-800 transition-colors">
              <ArrowDownLeft size={18} />
              <span>Deposit</span>
            </button>
            <button className="flex items-center justify-center space-x-2 bg-white text-black font-bold uppercase py-3 px-4 border-2 border-black hover:bg-gray-100 transition-colors shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] active:translate-y-[2px] active:translate-x-[2px] active:shadow-none">
              <ArrowUpRight size={18} />
              <span>Withdraw</span>
            </button>
          </div>
        </section>

        {/* Start Deal CTA */}
        <button className="w-full bg-[#1EB14E] text-black font-black uppercase text-lg py-4 border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:-translate-y-1 transition-transform active:translate-y-1 active:shadow-none">
          + Start New Deal
        </button>

        {/* Active Deals Feed */}
        <section>
          <div className="flex justify-between items-end mb-4">
            <h3 className="text-sm font-black uppercase tracking-widest">Recent Deals</h3>
            <button className="text-xs font-bold underline">View All</button>
          </div>
          
          <div className="space-y-3">
            {mockDeals.map((deal) => (
              <a href={`/deal/${deal.id}`} key={deal.id} className="block border-2 border-black p-4 hover:bg-gray-50 transition-colors cursor-pointer group">
                <div className="flex justify-between items-start mb-2">
                  <span className="text-xs font-bold bg-black text-white px-2 py-1 uppercase">{deal.id}</span>
                  <span className={`text-xs font-bold px-2 py-1 uppercase border-2 ${deal.status === 'Completed' ? 'border-[#1EB14E] text-[#1EB14E]' : 'border-black text-black'}`}>
                    {deal.status}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <p className="font-bold group-hover:underline">{deal.item}</p>
                  <p className="font-black">KES {deal.amount.toLocaleString()}</p>
                </div>
                <div className="flex items-center space-x-1 mt-2 text-gray-500">
                  <Clock size={12} />
                  <span className="text-xs font-medium uppercase">{deal.date}</span>
                </div>
              </a>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
