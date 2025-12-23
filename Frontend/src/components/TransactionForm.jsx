import React, { useState } from 'react';

export default function TransactionForm({ onSubmit, onCancel }) {
  const [formData, setFormData] = useState({ date: '', item: '', price: '', notes: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.date || !formData.item || !formData.price) {
      alert('Please fill in date, item, and price');
      return;
    }
    const transaction = {
      id: Date.now() + Math.random(),
      date: formData.date,
      item: formData.item,
      price: parseFloat(formData.price),
      notes: formData.notes
    };
    onSubmit(transaction);
    setFormData({ date: '', item: '', price: '', notes: '' });
  };

  return (
    <form onSubmit={handleSubmit} className="bg-[#f1f1f1] p-[30px] mb-[30px] w-[1250px]">
      <div className="flex gap-[20px] mb-[20px]">
        <div className="flex flex-col gap-[10px] flex-1">
          <label className="font-['Inter:Regular',sans-serif] font-normal text-[20px] text-black">Date *</label>
          <input type="date" value={formData.date} onChange={(e) => setFormData({ ...formData, date: e.target.value })} className="px-[15px] py-[10px] text-[20px] border-2 border-gray-300" required />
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
      <div className="flex flex-col gap-[10px] mb-[20px]">
        <label className="font-['Inter:Regular',sans-serif] font-normal text-[20px] text-black">Notes</label>
        <input type="text" value={formData.notes} onChange={(e) => setFormData({ ...formData, notes: e.target.value })} className="px-[15px] py-[10px] text-[20px] border-2 border-gray-300" />
      </div>
      <div className="flex gap-[10px]">
        <button type="submit" className="bg-[#d9d9d9] px-[30px] py-[10px] hover:bg-[#c9c9c9] transition-colors cursor-pointer">
          <p className="font-['Inter:Regular',sans-serif] font-normal text-[20px] text-black">Save Transaction</p>
        </button>
        <button type="button" onClick={onCancel} className="bg-gray-300 px-[20px] py-[10px] hover:bg-gray-400 transition-colors cursor-pointer">
          Cancel
        </button>
      </div>
    </form>
  );
}
