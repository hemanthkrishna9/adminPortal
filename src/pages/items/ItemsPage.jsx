import React, { useState, useEffect } from 'react';
import ApiService from '../../services/api';

const ItemsPage = () => {
  const [activeTab, setActiveTab] = useState('items');
  const [items, setItems] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    try {
      const [adminData] = await Promise.all([
        ApiService.getAdminData()
      ]);

      if (adminData) {
        setItems(adminData.items || []);
        setCategories(adminData.categories || []);
      }
    } catch (error) {
      console.error('Failed to load data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteCategory = async (categoryId) => {
    if (!window.confirm('Are you sure you want to delete this category?')) {
      return;
    }

    setActionLoading(true);
    try {
      await ApiService.deleteCategory(categoryId);
      await loadData(); // Reload data
    } catch (error) {
      console.error('Failed to delete category:', error);
      alert('Failed to delete category. Please try again.');
    } finally {
      setActionLoading(false);
    }
  };

  const handleDeleteItem = async (itemId) => {
    if (!window.confirm('Are you sure you want to delete this item?')) {
      return;
    }

    setActionLoading(true);
    try {
      await ApiService.deleteItem(itemId);
      await loadData(); // Reload data
    } catch (error) {
      console.error('Failed to delete item:', error);
      alert('Failed to delete item. Please try again.');
    } finally {
      setActionLoading(false);
    }
  };

  const groupItemsByCategory = (items) => {
    const grouped = {};
    items.forEach(item => {
      const category = item.category || 'Uncategorized';
      if (!grouped[category]) {
        grouped[category] = [];
      }
      grouped[category].push(item);
    });
    return grouped;
  };

  const ItemCard = ({ item }) => (
    <div className="bg-white rounded-lg shadow-md overflow-hidden w-full sm:w-48 group relative">
      <div className="aspect-square bg-gray-200 overflow-hidden">
        <img 
          src={ApiService.getImageUrl(item.image) || 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjE1MCIgdmlld0JveD0iMCAwIDIwMCAxNTAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIyMDAiIGhlaWdodD0iMTUwIiBmaWxsPSIjRjNGNEY2Ii8+CjxjaXJjbGUgY3g9IjEwMCIgY3k9Ijc1IiByPSIzMCIgZmlsbD0iI0QxRDVEQiIvPgo8L3N2Zz4K'}
          alt={item.name}
          className="w-full h-full object-cover"
        />
      </div>
      
      {/* Hover overlay with actions */}
      <div className="absolute inset-0 bg-black bg-opacity-50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
        <button 
          className="bg-blue-600 text-white px-3 py-1 rounded text-sm hover:bg-blue-700"
          onClick={() => {/* TODO: Edit item */}}
        >
          Edit
        </button>
        <button 
          className="bg-red-600 text-white px-3 py-1 rounded text-sm hover:bg-red-700"
          onClick={() => handleDeleteItem(item.itemId)}
          disabled={actionLoading}
        >
          Delete
        </button>
      </div>

      <div className="p-4">
        <h3 className="font-medium text-center text-sm sm:text-base">{item.name}</h3>
        <p className="text-gray-600 text-center text-sm">₹{item.price}</p>
        {item.description && (
          <p className="text-gray-500 text-xs text-center mt-1 truncate">{item.description}</p>
        )}
      </div>
    </div>
  );

  if (loading) {
    return <div className="flex justify-center items-center h-64">Loading items...</div>;
  }

  const groupedItems = groupItemsByCategory(items);

  return (
    <div className="space-y-4 sm:space-y-6">
      {/* Responsive Tabs */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="flex flex-wrap gap-2 sm:gap-0 sm:space-x-8 border-b w-full sm:w-auto">
          {['items', 'categories', 'kot'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-3 py-2 text-sm sm:text-base capitalize ${
                activeTab === tab 
                  ? 'bg-blue-600 text-white rounded sm:rounded-none sm:bg-transparent sm:text-blue-600 sm:border-b-2 sm:border-blue-600' 
                  : 'text-gray-600 hover:text-blue-600'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
        
        {(activeTab === 'items' || activeTab === 'categories') && (
          <button className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm sm:text-base">
            + Create {activeTab === 'items' ? 'Item' : 'Category'}
          </button>
        )}
      </div>

      {/* Items Tab */}
      {activeTab === 'items' && (
        <div className="space-y-6">
          {Object.keys(groupedItems).length === 0 ? (
            <div className="text-center py-16">
              <div className="text-4xl sm:text-6xl mb-4">🍽️</div>
              <h3 className="text-xl font-medium text-gray-500 mb-2">No items found</h3>
              <p className="text-gray-400">Start by creating your first menu item</p>
            </div>
          ) : (
            Object.entries(groupedItems).map(([category, categoryItems]) => (
              <div key={category}>
                <h3 className="text-base sm:text-lg font-medium mb-4 text-gray-600">
                  {category} ({categoryItems.length} Items)
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
                  {categoryItems.map(item => (
                    <ItemCard key={item.itemId} item={item} />
                  ))}
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* Categories Tab */}
      {activeTab === 'categories' && (
        <div className="bg-white rounded-lg shadow overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Category Name</th>
                  <th className="px-4 py-3 text-center text-sm font-medium text-gray-700">Items Count</th>
                  <th className="px-4 py-3 text-center text-sm font-medium text-gray-700">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {categories.length === 0 ? (
                  <tr>
                    <td colSpan="3" className="px-4 py-8 text-center text-gray-500">
                      <div className="text-4xl mb-2">📁</div>
                      <p>No categories found</p>
                    </td>
                  </tr>
                ) : (
                  categories.map((category, index) => {
                    const itemCount = items.filter(item => item.category === category.name).length;
                    return (
                      <tr key={category.categoryId || index} className="hover:bg-gray-50">
                        <td className="px-4 py-3 text-sm text-gray-600">{category.name}</td>
                        <td className="px-4 py-3 text-center text-sm text-gray-600">{itemCount}</td>
                        <td className="px-4 py-3 text-center">
                          <button 
                            className="text-red-600 hover:text-red-800 p-2 disabled:opacity-50"
                            onClick={() => handleDeleteCategory(category.categoryId)}
                            disabled={actionLoading}
                          >
                            🗑️
                          </button>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* KOT Tab */}
      {activeTab === 'kot' && (
        <div className="bg-white rounded-lg shadow p-6">
          <div className="text-center text-gray-500">
            <div className="text-4xl sm:text-6xl mb-4">📋</div>
            <p className="text-sm sm:text-base">KOT (Kitchen Order Ticket) management</p>
            <p className="text-sm text-gray-400 mt-2">Feature coming soon...</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default ItemsPage;