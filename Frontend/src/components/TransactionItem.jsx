import React from 'react';

export default function TransactionItem({ transaction, onRemove }) {
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const month = date.getMonth() + 1;
    const day = date.getDate();
    const yearShort = date.getFullYear().toString().slice(-2);
    return `${month}/${day}/${yearShort}`;
  };

  return (
    <div className="bg-[#f1f1f1] h-[70px] flex items-center px-[47px] gap-[20px]">
      <p className="font-['Inter:Regular',sans-serif] font-normal text-[32px] text-black w-[150px]">{formatDate(transaction.date)}</p>
      <p className="font-['Inter:Regular',sans-serif] font-normal text-[32px] text-black flex-1">{transaction.item}</p>
      <p className="font-['Inter:Regular',sans-serif] font-normal text-[32px] text-black w-[120px] text-right">${parseFloat(transaction.price).toFixed(2)}</p>
      <button onClick={() => onRemove(transaction.id)} className="font-['Inter:Regular',sans-serif] font-normal text-[32px] text-black w-[40px] hover:text-red-600 cursor-pointer">X</button>
    </div>
  );
}
