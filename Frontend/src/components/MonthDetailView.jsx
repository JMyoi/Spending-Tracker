import React, { useState } from 'react';
import TransactionForm from './TransactionForm.jsx';
import TransactionItem from './TransactionItem.jsx';

export default function MonthDetailView({ year, monthData, onBack, onAddTransaction, onRemoveTransaction }) {
  const [showForm, setShowForm] = useState(false);

  const monthTotal = monthData?.transactions.reduce((sum, t) => sum + parseFloat(t.price || 0), 0) || 0;

  return (
    <div className="bg-white min-h-screen">
      <div className="flex flex-col items-center size-full py-16">
        {/* Header */}
        <div className="flex items-center justify-between w-full max-w-[1100px] mb-8 px-4">
          <button onClick={onBack} className="bg-[#d9d9d9] px-4 py-3 flex items-center justify-center hover:bg-[#c9c9c9] transition-colors cursor-pointer rounded">
            <p className="font-['Inter:Regular',sans-serif] font-normal not-italic text-[24px] text-black">Back</p>
          </button>
          <div className="flex-1 text-center">
            <p className="font-['Inter:Regular',sans-serif] font-normal not-italic text-[32px] text-black">{monthData?.name} {year}</p>
          </div>
          <div className="w-24" />
        </div>

        {/* Total */}
        <p className="font-['Inter:Regular',sans-serif] font-normal not-italic text-[32px] text-black mb-8">Total: ${monthTotal.toFixed(2)}</p>

        {/* Add Transaction Button */}
        <button onClick={() => setShowForm(!showForm)} className="bg-[#d9d9d9] mb-6 px-4 py-2 hover:bg-[#c9c9c9] transition-colors cursor-pointer rounded">
          <p className="font-['Inter:Regular',sans-serif] font-normal not-italic text-[18px] text-black">{showForm ? 'Cancel' : 'Add Transaction'}</p>
        </button>

        {showForm && (
          <div className="w-full max-w-[1100px] px-4">
            <TransactionForm monthName={monthData?.name} monthYear={year} onSubmit={(t) => { onAddTransaction(t); setShowForm(false); }} onCancel={() => setShowForm(false)} />
          </div>
        )}

        {/* Transactions List */}
        <div className="bg-[#d9d9d9] w-full max-w-[1100px] p-6 min-h-[300px]">
          <div className="flex flex-col gap-4">
            {monthData?.transactions.length === 0 ? (
              <p className="font-['Inter:Regular',sans-serif] font-normal text-[18px] text-black text-center py-8">No transactions yet. Add one to get started!</p>
            ) : (
              monthData?.transactions.map((transaction) => (
                <TransactionItem key={transaction.id} transaction={transaction} onRemove={(id) => onRemoveTransaction(id)} />
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
