import React, { useState, useMemo } from 'react';

const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
];

export default function TransactionForm({ onSubmit, onCancel, monthName, monthYear }) {
  const [formData, setFormData] = useState({ date: '', item: '', price: '' });
  const [error, setError] = useState('');

  // Compute min/max date strings for the month if monthName and monthYear are provided
  const { minDate, maxDate } = useMemo(() => {
    if (!monthName || !monthYear) return { minDate: undefined, maxDate: undefined };
    const monthIndex = MONTHS.findIndex(m => m.toLowerCase() === String(monthName).toLowerCase());
    if (monthIndex === -1) return { minDate: undefined, maxDate: undefined };
    const start = new Date(Number(monthYear), monthIndex, 1);
    const end = new Date(Number(monthYear), monthIndex + 1, 0); // last day of month
    const pad = (n) => String(n).padStart(2, '0');
    const min = `${start.getFullYear()}-${pad(start.getMonth() + 1)}-${pad(start.getDate())}`;
    const max = `${end.getFullYear()}-${pad(end.getMonth() + 1)}-${pad(end.getDate())}`;
    return { minDate: min, maxDate: max };
  }, [monthName, monthYear]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    if (!formData.date || !formData.item || !formData.price) {
      setError('Please fill in date, item, and price');
      return;
    }

    // If month constraints are given, ensure the selected date falls in the month/year
    if (minDate && maxDate) {
      if (formData.date < minDate || formData.date > maxDate) {
        setError(`Date must be between ${minDate} and ${maxDate} (${monthName} ${monthYear}).`);
        return;
      }
    }

    const transaction = {
      id: Date.now() + Math.random(),
      date: formData.date,
      item: formData.item,
      price: parseFloat(formData.price)
    };
    onSubmit(transaction);
    setFormData({ date: '', item: '', price: '' });
  };

  return (
    <form onSubmit={handleSubmit} className="bg-[#f1f1f1] p-6 mb-6 w-full">
      <div className="flex gap-[20px] mb-[20px]">
        <div className="flex flex-col gap-[10px] flex-1">
          <label className="font-['Inter:Regular',sans-serif] font-normal text-[20px] text-black">Date *</label>
          <input type="date" value={formData.date} min={minDate} max={maxDate} onChange={(e) => { setFormData({ ...formData, date: e.target.value }); setError(''); }} className="px-[15px] py-[10px] text-[20px] border-2 border-gray-300" required />
        </div>
        <div className="flex flex-col gap-[10px] flex-1">
          <label className="font-['Inter:Regular',sans-serif] font-normal text-[20px] text-black">Item *</label>
          <input type="text" value={formData.item} onChange={(e) => setFormData({ ...formData, item: e.target.value })} className="px-[15px] py-[10px] text-[20px] border-2 border-gray-300" required />
        </div>
        <div className="flex flex-col gap-[10px] flex-1">
          <label className="font-['Inter:Regular',sans-serif] font-normal text-[20px] text-black">Price *</label>
          <input type="number" step="0.01" value={formData.price} onChange={(e) => setFormData({ ...formData, price: e.target.value })} className="px-[15px] py-[10px] text-[20px] border-2 border-gray-300" required />
        </div>
      </div>
      {/* notes field removed per request */}
      <div className="flex gap-[10px]">
        <button type="submit" className="bg-[#d9d9d9] px-[30px] py-[10px] hover:bg-[#c9c9c9] transition-colors cursor-pointer">
          <p className="font-['Inter:Regular',sans-serif] font-normal text-[20px] text-black">Save Transaction</p>
        </button>
        <button type="button" onClick={onCancel} className="bg-gray-300 px-[20px] py-[10px] hover:bg-gray-400 transition-colors cursor-pointer">
          Cancel
        </button>
      </div>
      {error && <p className="text-red-600 mt-2">{error}</p>}
    </form>
  );
}
