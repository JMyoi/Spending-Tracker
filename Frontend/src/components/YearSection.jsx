import React from 'react';

function MonthButton({ month, index, onClick }) {
  return (
    <button
      onClick={onClick}
      className="bg-[#d9d9d9] content-stretch flex font-['Inter:Regular',sans-serif] font-normal items-center justify-between leading-[normal] not-italic overflow-clip pb-[30px] pl-[425px] pr-[111px] pt-[21px] w-[996px] hover:bg-[#c9c9c9] transition-colors cursor-pointer"
    >
      <p className="basis-0 grow min-h-px min-w-px text-[32px] text-black">{month.name}</p>
      <p className="text-[20px] text-black w-[180px]">Transactions: {month.transactions.length}</p>
    </button>
  );
}

export default function YearSection({ yearData, calculateYTD, onRemoveYear, onMonthClick }) {
  return (
    <div className="bg-[#f9f9f9] w-full">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col gap-[31px] items-start pb-[126px] pl-[58px] pr-[43px] pt-[19px]">
          <div className="content-stretch flex gap-[158px] h-[48px] items-center w-[996px]">
            <div className="bg-[#d9d9d9] content-stretch flex items-start overflow-clip pb-[8px] pl-[26px] pr-[25px] pt-[6px] w-[194px]">
              <p className="font-['Inter:Regular',sans-serif] font-normal leading-[normal] not-italic text-[20px] text-black w-[143px]">YTD: ${calculateYTD(yearData).toFixed(2)}</p>
            </div>
            <div className="content-stretch flex items-center justify-between w-[509px]">
              <p className="basis-0 font-['Inter:Regular',sans-serif] font-normal grow leading-[normal] min-h-px min-w-px not-italic text-[48px] text-black">{yearData.year}</p>
              <button
                onClick={() => onRemoveYear(yearData.year)}
                className="bg-[#d9d9d9] content-stretch flex items-start overflow-clip pb-0 pl-[13px] pr-[12px] pt-[9px] w-[162px] hover:bg-[#c9c9c9] transition-colors cursor-pointer"
              >
                <p className="basis-0 font-['Inter:Regular',sans-serif] font-normal grow h-[26px] leading-[normal] min-h-px min-w-px not-italic text-[16px] text-black">Remove Year</p>
              </button>
            </div>
          </div>

          {yearData.months.map((month, index) => (
            <MonthButton key={index} month={month} index={index} onClick={() => onMonthClick(yearData.year, index)} />
          ))}
        </div>
      </div>
    </div>
  );
}
