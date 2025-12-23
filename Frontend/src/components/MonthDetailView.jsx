import React, { useState } from 'react';
import TransactionForm from './TransactionForm.jsx';
import TransactionItem from './TransactionItem.jsx';

export default function MonthDetailView({ year, monthData, onBack, onAddTransaction, onRemoveTransaction }) {
  const [showForm, setShowForm] = useState(false);

  const monthTotal = monthData?.transactions.reduce((sum, t) => sum + parseFloat(t.price || 0), 0) || 0;

  return (
    <div className="bg-white min-h-screen">
      <div className="flex flex-col items-center size-full py-[62px]">
        {/* Header */}
        <div className="flex gap-[355px] items-start mb-[60px]">
          <button onClick={onBack} className="bg-[#d9d9d9] h-[74px] w-[187px] flex items-center justify-center hover:bg-[#c9c9c9] transition-colors cursor-pointer">
            <p className="font-['Inter:Regular',sans-serif] font-normal not-italic text-[48px] text-black">Back</p>
          </button>
          <div className="bg-[#d9d9d9] h-[94px] w-[440px] flex items-center justify-center">
            <p className="font-['Inter:Regular',sans-serif] font-normal not-italic text-[48px] text-black">{monthData?.name} {year}</p>
          </div>
        </div>

        {/* Total */}
        <p className="font-['Inter:Regular',sans-serif] font-normal not-italic text-[48px] text-black mb-[90px]">Total: ${monthTotal.toFixed(2)}</p>

        {/* Add Transaction Button */}
        <button onClick={() => setShowForm(!showForm)} className="bg-[#d9d9d9] mb-[30px] px-[30px] py-[10px] hover:bg-[#c9c9c9] transition-colors cursor-pointer">
          <p className="font-['Inter:Regular',sans-serif] font-normal not-italic text-[24px] text-black">{showForm ? 'Cancel' : 'Add Transaction'}</p>
        </button>

        {showForm && (
          <TransactionForm onSubmit={(t) => { onAddTransaction(t); setShowForm(false); }} onCancel={() => setShowForm(false)} />
        )}

        {/* Transactions List */}
        <div className="bg-[#d9d9d9] w-[1250px] p-[30px] min-h-[670px]">
          <div className="flex flex-col gap-[25px]">
            {monthData?.transactions.length === 0 ? (
              <p className="font-['Inter:Regular',sans-serif] font-normal text-[24px] text-black text-center py-[50px]">No transactions yet. Add one to get started!</p>
            ) : (
              monthData?.transactions.map((transaction) => (
                <TransactionItem key={transaction.id} transaction={transaction} onRemove={(id) => {
                  if (confirm(`Delete transaction for ${transaction.item}?`)) {
                    onRemoveTransaction(id);
                  }
                }} />
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
