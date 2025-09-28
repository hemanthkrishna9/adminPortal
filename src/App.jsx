import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/layout/ProtectedRoute';
import LoginPage from './pages/auth/LoginPage';
import DashboardPage from './pages/dashboard/DashboardPage';
import ProfilePage from './pages/profile/ProfilePage';
import ItemsPage from './pages/items/ItemsPage';

// Placeholder components for other pages
const ConfigurePage = () => <div className="p-4 sm:p-6 bg-white rounded-lg shadow"><h2 className="text-xl sm:text-2xl font-bold">Configure Menu</h2><p className="text-gray-600 mt-2">Menu configuration coming soon...</p></div>;
const ChargesPage = () => <div className="p-4 sm:p-6 bg-white rounded-lg shadow"><h2 className="text-xl sm:text-2xl font-bold">Taxes & Charges</h2><p className="text-gray-600 mt-2">Settings coming soon...</p></div>;
const TablesPage = () => <div className="p-4 sm:p-6 bg-white rounded-lg shadow"><h2 className="text-xl sm:text-2xl font-bold">Tables Management</h2><p className="text-gray-600 mt-2">Tables coming soon...</p></div>;
const HistoryPage = () => <div className="p-4 sm:p-6 bg-white rounded-lg shadow"><h2 className="text-xl sm:text-2xl font-bold">Order History</h2><p className="text-gray-600 mt-2">Order history coming soon...</p></div>;
const ReportsPage = () => <div className="p-4 sm:p-6 bg-white rounded-lg shadow"><h2 className="text-xl sm:text-2xl font-bold">Reports</h2><p className="text-gray-600 mt-2">Reports coming soon...</p></div>;

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="App">
          <Routes>
            <Route path="/login" element={<LoginPage />} />
            <Route path="/" element={<ProtectedRoute />}>
              <Route index element={<DashboardPage />} />
              <Route path="profile" element={<ProfilePage />} />
              <Route path="configure" element={<ConfigurePage />} />
              <Route path="items" element={<ItemsPage />} />
              <Route path="charges" element={<ChargesPage />} />
              <Route path="tables" element={<TablesPage />} />
              <Route path="history" element={<HistoryPage />} />
              <Route path="reports" element={<ReportsPage />} />
            </Route>
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;