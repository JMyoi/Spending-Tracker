import React, { useState } from 'react';

function MonthButton({ month, index, onClick }) {
  return (
    <button
      onClick={onClick}
      className="bg-[#d9d9d9] w-full flex items-center justify-between px-6 py-5 hover:bg-[#c9c9c9] transition-colors cursor-pointer rounded-md"
    >
      <div className="flex-1 text-center text-[32px] text-black">{month.name}</div>
      <div className="w-[160px] text-right text-[20px] text-black">Transactions: {month.transactions.length}</div>
    </button>
  );
}

export default function YearSection({ yearData, calculateYTD, onRemoveYear, onMonthClick }) {
  const [confirming, setConfirming] = useState(false);

  return (
    <div className="bg-[#f9f9f9] w-full">
      <div className="overflow-clip rounded-[inherit] size-full max-w-[1100px] mx-auto my-6 px-6 py-6">
        <div className="flex flex-col gap-6 items-center">
          <div className="flex items-center justify-between w-full">
            <div className="bg-[#d9d9d9] px-4 py-2 rounded">
              <p className="text-[18px] text-black">YTD: ${calculateYTD(yearData).toFixed(2)}</p>
            </div>
            <p className="text-[48px] font-['Inter:Regular',sans-serif] text-black text-center flex-1">{yearData.year}</p>
            {!confirming ? (
              <button onClick={() => setConfirming(true)} className="bg-[#d9d9d9] px-3 py-2 hover:bg-[#c9c9c9] transition-colors cursor-pointer rounded">Remove Year</button>
            ) : (
              <div className="flex gap-2 items-center">
                <span className="text-sm text-red-600">Delete year?</span>
                <button onClick={() => { onRemoveYear(yearData.year); setConfirming(false); }} className="bg-red-600 text-white px-3 py-1 rounded">Yes</button>
                <button onClick={() => setConfirming(false)} className="px-3 py-1 rounded">Cancel</button>
              </div>
            )}
          </div>

          <div className="w-full flex flex-col gap-3 pt-4">
            {yearData.months.map((month, index) => (
              <MonthButton key={index} month={month} index={index} onClick={() => onMonthClick(yearData.year, index)} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
