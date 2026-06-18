import React, { useState } from 'react';
import { DatabaseProvider } from './context/DatabaseContext';
import CustomerMenu from './components/CustomerMenu';
import AdminDashboard from './components/AdminDashboard';

function AppContent() {
  const [activeView, setActiveView] = useState('customer'); // 'customer' or 'admin'

  return (
    <div className="app-container">
      {/* View router */}
      <main className="main-content">
        {activeView === 'customer' ? (
          <CustomerMenu onNavigateToAdmin={() => setActiveView('admin')} />
        ) : (
          <AdminDashboard onNavigateToCustomer={() => setActiveView('customer')} />
        )}
      </main>
    </div>
  );
}

export default function App() {
  return (
    <DatabaseProvider>
      <AppContent />
    </DatabaseProvider>
  );
}
