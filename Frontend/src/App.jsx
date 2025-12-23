import { useState } from 'react';
import Header from './components/Header.jsx';
import YearSection from './components/YearSection.jsx';
import MonthDetailView from './components/MonthDetailView.jsx';

const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
];

export default function App() {
  const [years, setYears] = useState([
    {
      year: 2025,
      months: MONTHS.map(month => ({
        name: month,
        transactions: []
      }))
    }
  ]);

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
    setYears(prevYears => {
      if (prevYears.find(y => y.year === newYear)) {
        // Keep behavior: notify user and don't add duplicate
        alert('This year already exists');
        return prevYears;
      }
      const updated = [...prevYears, newYearData];
      // Sort descending so newer years appear at the top
      return updated.sort((a, b) => b.year - a.year);
    });
  };

  const handleRemoveYear = (yearToRemove) => {
    // Removal confirmation is handled by the UI in the YearSection component
    setYears(prevYears => prevYears.filter(y => y.year !== yearToRemove));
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
    setYears(prevYears => {
      return prevYears.map(y => {
        if (y.year === year) {
          return {
            ...y,
            months: y.months.map((m, idx) => {
              if (idx === monthIndex) {
                const newTransactions = [...m.transactions, transaction];
                // Sort by date
                newTransactions.sort((a, b) => new Date(a.date) - new Date(b.date));
                return { ...m, transactions: newTransactions };
              }
              return m;
            })
          };
        }
        return y;
      });
    });
  };

  const handleRemoveTransaction = (year, monthIndex, transactionId) => {
    setYears(prevYears => {
      return prevYears.map(y => {
        if (y.year === year) {
          return {
            ...y,
            months: y.months.map((m, idx) => {
              if (idx === monthIndex) {
                return {
                  ...m,
                  transactions: m.transactions.filter(t => t.id !== transactionId)
                };
              }
              return m;
            })
          };
        }
        return y;
      });
    });
  };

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


