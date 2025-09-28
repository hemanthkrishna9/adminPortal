import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';

const ProfilePage = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('admin');
  const [profileData] = useState({
    name: 'NxT',
    pathName: 'nxt',
    mobile: '8008509026',
    email: 'maheshp.connects@gmail.com',
    gstin: ''
  });

  const tabs = [
    { id: 'admin', label: 'Admin' },
    { id: 'agent', label: 'Agent' },
    { id: 'manage', label: 'Manage' },
    { id: 'account', label: 'Account' }
  ];

  return (
    <div className="space-y-4 sm:space-y-6">
      {/* Responsive Tabs */}
      <div className="border-b overflow-x-auto">
        <nav className="flex space-x-4 sm:space-x-8 min-w-max">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-3 py-2 text-sm sm:text-base whitespace-nowrap ${
                activeTab === tab.id
                  ? 'bg-blue-600 text-white rounded-t-lg sm:bg-transparent sm:text-blue-600 sm:border-b-2 sm:border-blue-600'
                  : 'text-gray-600 hover:text-blue-600'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </nav>
      </div>

      {/* Logo Section */}
      <div className="bg-white rounded-lg shadow p-4 sm:p-6">
        <h2 className="text-lg sm:text-xl font-semibold mb-4">Logo</h2>
        <div className="text-center">
          <div className="w-16 h-16 sm:w-20 sm:h-20 mx-auto bg-amber-100 rounded-full flex items-center justify-center mb-4">
            <span className="text-amber-600 text-xl sm:text-2xl font-bold">A</span>
          </div>
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm sm:text-base">
            ✏️ Edit
          </button>
        </div>
      </div>

      {/* Profile Information */}
      <div className="space-y-3 sm:space-y-4">
        {[
          { icon: '👤', label: 'Name', value: profileData.name },
          { icon: '🏢', label: 'Path Name', value: profileData.pathName, hasInfo: true },
          { icon: '📱', label: 'Mobile', value: profileData.mobile },
          { icon: '📧', label: 'Email', value: profileData.email },
          { icon: '🏢', label: 'GSTIN', value: profileData.gstin || 'Not set' }
        ].map((field, index) => (
          <div key={index} className="bg-gray-100 p-3 sm:p-4 rounded-lg">
            <div className="flex items-center mb-2">
              <span className="text-lg sm:text-xl mr-2">{field.icon}</span>
              <span className="font-medium text-sm sm:text-base">{field.label}</span>
              {field.hasInfo && (
                <span className="ml-2 text-blue-600 cursor-pointer text-sm">ℹ️</span>
              )}
            </div>
            <p className={`text-sm sm:text-base ${field.value === 'Not set' ? 'text-gray-400' : 'text-gray-800'}`}>
              {field.value}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProfilePage;