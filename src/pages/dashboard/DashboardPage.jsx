import React, { useState, useEffect } from 'react';
import ApiService from '../../services/api';

const DashboardPage = () => {
  const [loading, setLoading] = useState(true);
  const [dashboardData, setDashboardData] = useState(null);
  const [dateRange, setDateRange] = useState('30');
  const [lastUpdated, setLastUpdated] = useState(new Date());

  useEffect(() => {
    loadDashboardData();
  }, [dateRange]);

  const loadDashboardData = async () => {
    setLoading(true);
    try {
      const endDate = new Date();
      const startDate = new Date();
      startDate.setDate(endDate.getDate() - parseInt(dateRange));

      const filters = {
        startDate: startDate.getTime().toString(),
        endDate: endDate.getTime().toString()
      };

      const orders = await ApiService.getOrders(filters);
      
      const metrics = calculateMetrics(orders || []);
      setDashboardData(metrics);
      setLastUpdated(new Date());
    } catch (error) {
      console.error('Failed to load dashboard data:', error);
      setDashboardData({
        revenue: 0,
        totalOrders: 0,
        averageOrderValue: 0,
        totalItems: 0
      });
    } finally {
      setLoading(false);
    }
  };

  const calculateMetrics = (orders) => {
    const totalRevenue = orders.reduce((sum, order) => sum + (order.totalAmount || 0), 0);
    const totalOrders = orders.length;
    const averageOrderValue = totalOrders > 0 ? totalRevenue / totalOrders : 0;
    const totalItems = orders.reduce((sum, order) => 
      sum + (order.items?.reduce((itemSum, item) => itemSum + (item.quantity || 0), 0) || 0), 0
    );

    return {
      revenue: totalRevenue,
      totalOrders,
      averageOrderValue,
      totalItems
    };
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const metrics = [
    {
      title: 'REVENUE',
      value: formatCurrency(dashboardData?.revenue || 0),
      color: 'border-l-blue-500',
      bg: 'bg-blue-50',
      icon: '💰'
    },
    {
      title: 'TOTAL PAID ORDERS',
      value: dashboardData?.totalOrders || 0,
      color: 'border-l-green-500',
      bg: 'bg-green-50',
      icon: '📦'
    },
    {
      title: 'AVERAGE ORDER VALUE',
      value: formatCurrency(dashboardData?.averageOrderValue || 0),
      color: 'border-l-orange-500',
      bg: 'bg-orange-50',
      icon: '📊'
    },
    {
      title: 'TOTAL ITEMS SOLD',
      value: dashboardData?.totalItems || 0,
      color: 'border-l-red-500',
      bg: 'bg-red-50',
      icon: '🛍️'
    },
  ];

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="text-xl">Loading dashboard...</div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
          <span className="text-gray-600">Select Date:</span>
          <select 
            value={dateRange}
            onChange={(e) => setDateRange(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg"
          >
            <option value="7">Last 7 Days</option>
            <option value="30">Last 30 Days</option>
            <option value="90">Last 90 Days</option>
          </select>
          <button 
            onClick={loadDashboardData}
            disabled={loading}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50"
          >
            🔄 Refresh
          </button>
        </div>
        <div className="text-sm text-gray-500">
          Last updated: {lastUpdated.toLocaleString()}
        </div>
      </div>

      {/* Metrics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        {metrics.map((metric, index) => (
          <div key={index} className={`${metric.bg} border-l-4 ${metric.color} p-4 sm:p-6 rounded-lg shadow`}>
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-medium text-gray-600">{metric.title}</h3>
              <span className="text-lg sm:text-xl">{metric.icon}</span>
            </div>
            <div className="text-xl sm:text-2xl font-bold text-gray-800">{metric.value}</div>
          </div>
        ))}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold mb-4">Revenue Trend</h3>
          <div className="h-64 flex items-center justify-center text-gray-400">
            <div className="text-center">
              <div className="text-4xl sm:text-6xl mb-4">📈</div>
              <p>Chart integration coming soon</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold mb-4">Order Status</h3>
          <div className="h-64 flex items-center justify-center text-gray-400">
            <div className="text-center">
              <div className="text-4xl sm:text-6xl mb-4">📊</div>
              <p>Order analytics coming soon</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;