import React, { useState } from 'react';

export default function Header({ onAddYear, existingYears = [] }) {
  const [showInput, setShowInput] = useState(false);
  const [yearValue, setYearValue] = useState('');
  const [touched, setTouched] = useState(false);

  const submit = (e) => {
    e.preventDefault();
    if (!yearValue) return;
    const parsed = parseInt(String(yearValue).trim());
    if (isNaN(parsed)) return;
    if (existingYears.includes(parsed)) return;
    onAddYear(parsed);
    setYearValue('');
    setTouched(false);
    setShowInput(false);
  };

  const parsedYear = yearValue ? parseInt(String(yearValue).trim()) : NaN;
  const isValidNumber = !isNaN(parsedYear) && parsedYear >= 1900 && parsedYear <= 2100;
  const isDuplicate = !isNaN(parsedYear) && existingYears.includes(parsedYear);

  return (
    <div className="content-stretch flex flex-col gap-[31px] items-center w-[482px]">
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[normal] min-w-full not-italic text-[48px] text-black w-[min-content]">
        My Spending Tracker
      </p>
      <div className="content-stretch flex flex-col items-start">
        {!showInput ? (
          <button
            onClick={() => setShowInput(true)}
            className="bg-[#d9d9d9] content-stretch flex items-start overflow-clip pb-[5px] pl-[25px] pr-[19px] pt-[8px] w-[131px] hover:bg-[#c9c9c9] transition-colors cursor-pointer"
          >
            <p className="basis-0 font-['Inter:Regular',sans-serif] font-normal grow leading-[normal] min-h-px min-w-px not-italic text-[20px] text-black">Add Year</p>
          </button>
        ) : (
          <form onSubmit={submit} className="flex flex-col gap-2">
            <div className="flex gap-2 items-center">
              <input
                type="number"
                min="1900"
                max="2100"
                value={yearValue}
                onChange={(e) => { setYearValue(e.target.value); setTouched(true); }}
                placeholder="Year"
                className="px-3 py-2 border-2 border-gray-300 text-[16px]"
                aria-invalid={!isValidNumber || isDuplicate}
              />
              <button type="submit" disabled={!isValidNumber || isDuplicate} className="bg-[#d9d9d9] px-3 py-2 hover:bg-[#c9c9c9] transition-colors cursor-pointer disabled:opacity-50">Add</button>
              <button type="button" onClick={() => { setShowInput(false); setYearValue(''); setTouched(false); }} className="px-3 py-2">Cancel</button>
            </div>
            <div className="text-sm text-red-600 h-4">
              {touched && !isValidNumber && yearValue !== '' && <span>Enter a valid year between 1900 and 2100.</span>}
              {touched && isDuplicate && <span>That year already exists.</span>}
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
