import { useState, useEffect } from 'react';
import Header from './components/Header.jsx';
import YearSection from './components/YearSection.jsx';
import MonthDetailView from './components/MonthDetailView.jsx';

const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
];

export default function App() {
  const API = import.meta.env.VITE_API_BASE || 'http://localhost:3000';
  const [years, setYears] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const [currentView, setCurrentView] = useState('home'); // 'home' or 'month'
  const [selectedYear, setSelectedYear] = useState(null);
  const [selectedMonthIndex, setSelectedMonthIndex] = useState(null);

  const calculateMonthTotal = (transactions) => {
    return transactions.reduce((sum, t) => sum + parseFloat(t.price || 0), 0);
  };

  const calculateYTD = (yearData) => {
    return yearData.months.reduce((sum, month) => {
      return sum + calculateMonthTotal(month.transactions);
    }, 0);
  };

  const handleAddYear = (yearInput) => {
    if (!yearInput) return;

    const newYear = parseInt(String(yearInput).trim());
    if (isNaN(newYear)) {
      alert('Please enter a valid year');
      return;
    }

    const newYearData = {
      year: newYear,
      months: MONTHS.map(month => ({
        name: month,
        transactions: []
      }))
    };

    // Use functional update and check inside to avoid race conditions
    // Call backend to create year and refresh list
    (async () => {
      try {
        setLoading(true);
        const res = await fetch(`${API}/api/years`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ year: newYear })
        });
        const body = await res.json();
        if (!res.ok) throw new Error(body.message || 'Failed to create year');
        await fetchYears();
      } catch (err) {
        console.error(err);
        alert(err.message || 'Error creating year');
      } finally {
        setLoading(false);
      }
    })();
  };

  const handleRemoveYear = (yearToRemove) => {
    // Call backend to remove year then refresh
    (async () => {
      try {
        setLoading(true);
        const res = await fetch(`${API}/api/years/${yearToRemove}`, { method: 'DELETE' });
        const body = await res.json();
        if (!res.ok) throw new Error(body.message || 'Failed to delete year');
        await fetchYears();
      } catch (err) {
        console.error(err);
        alert(err.message || 'Error deleting year');
      } finally {
        setLoading(false);
      }
    })();
  };

  const handleMonthClick = (year, monthIndex) => {
    setSelectedYear(year);
    setSelectedMonthIndex(monthIndex);
    setCurrentView('month');
  };

  const handleBackToHome = () => {
    setCurrentView('home');
    setSelectedYear(null);
    setSelectedMonthIndex(null);
  };

  const handleAddTransaction = (year, monthIndex, transaction) => {
    // Post to backend then refresh
    (async () => {
      try {
        setLoading(true);
        const monthName = MONTHS[monthIndex];
        const res = await fetch(`${API}/api/years/${year}/months/${encodeURIComponent(monthName)}/transactions`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ date: transaction.date, item: transaction.item, price: transaction.price })
        });
        const body = await res.json();
        if (!res.ok) throw new Error(body.message || 'Failed to add transaction');
        await fetchYears();
      } catch (err) {
        console.error(err);
        alert(err.message || 'Error adding transaction');
      } finally {
        setLoading(false);
      }
    })();
  };

  const handleRemoveTransaction = (year, monthIndex, transactionId) => {
    (async () => {
      try {
        setLoading(true);
        const monthName = MONTHS[monthIndex];
        const res = await fetch(`${API}/api/years/${year}/months/${encodeURIComponent(monthName)}/transactions/${transactionId}`, { method: 'DELETE' });
        const body = await res.json();
        if (!res.ok) throw new Error(body.message || 'Failed to delete transaction');
        await fetchYears();
      } catch (err) {
        console.error(err);
        alert(err.message || 'Error deleting transaction');
      } finally {
        setLoading(false);
      }
    })();
  };

  // Fetch years from backend
  const fetchYears = async () => {
    try {
      setLoading(true);
      setError(null);
      const res = await fetch(`${API}/api/years`);
      const body = await res.json();
      if (!res.ok) throw new Error(body.message || 'Failed to fetch years');
      setYears(body.data || []);
    } catch (err) {
      console.error(err);
      setError(err.message || 'Error fetching years');
    } finally {
      setLoading(false);
    }
  };

  // Load on mount
  useEffect(() => { fetchYears(); }, []);

  if (currentView === 'month') {
    const yearData = years.find(y => y.year === selectedYear);
    const monthData = yearData?.months[selectedMonthIndex];

    return (
      <MonthDetailView
        year={selectedYear}
        monthData={monthData}
        onBack={handleBackToHome}
        onAddTransaction={(transaction) => handleAddTransaction(selectedYear, selectedMonthIndex, transaction)}
        onRemoveTransaction={(transactionId) => handleRemoveTransaction(selectedYear, selectedMonthIndex, transactionId)}
      />
    );
  }

  return (
    <div className="bg-white">
      <div className="flex flex-col items-center size-full">
        <div className="content-stretch flex flex-col gap-[28px] items-center px-6 py-10 max-w-[1200px] w-full mx-auto">
          {loading && <p className="text-gray-600">Loading...</p>}
          {error && <p className="text-red-600">{error}</p>}
          {/* Header */}
          <Header onAddYear={handleAddYear} existingYears={years.map(y => y.year)} />

          {/* Years List */}
          {years.map((yearData) => (
            <YearSection key={yearData.year} yearData={yearData} calculateYTD={calculateYTD} onRemoveYear={handleRemoveYear} onMonthClick={handleMonthClick} />
          ))}
        </div>
      </div>
    </div>
  );
}


