import React, { useState } from 'react';

export default function TransactionItem({ transaction, onRemove }) {
  const [confirming, setConfirming] = useState(false);
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const month = date.getMonth() + 1;
    const day = date.getDate();
    const yearShort = date.getFullYear().toString().slice(-2);
    return `${month}/${day}/${yearShort}`;
  };

  return (
    <div className="bg-[#f1f1f1] flex items-center px-4 py-3 gap-4 rounded">
      <p className="font-['Inter:Regular',sans-serif] font-normal text-[16px] text-black w-[100px]">{formatDate(transaction.date)}</p>
      <p className="font-['Inter:Regular',sans-serif] font-normal text-[16px] text-black flex-1">{transaction.item}</p>
      <p className="font-['Inter:Regular',sans-serif] font-normal text-[16px] text-black w-[100px] text-right">${parseFloat(transaction.price).toFixed(2)}</p>
      {!confirming ? (
        <button onClick={() => setConfirming(true)} className="font-['Inter:Regular',sans-serif] font-normal text-[16px] text-black w-[40px] hover:text-red-600 cursor-pointer">X</button>
      ) : (
        <div className="flex gap-2 items-center">
          <span className="text-sm text-red-600">Delete?</span>
          <button onClick={() => { onRemove(transaction.id); setConfirming(false); }} className="bg-red-600 text-white px-2 py-1 rounded text-sm">Yes</button>
          <button onClick={() => setConfirming(false)} className="px-2 py-1 rounded text-sm">Cancel</button>
        </div>
      )}
    </div>
  );
}
