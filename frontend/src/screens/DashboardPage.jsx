import React, { useState, useEffect, useCallback } from 'react';
import config from '../constants';

const DashboardPage = ({ user, onLogout, manifest }) => {
  const [restaurants, setRestaurants] = useState([]);
  const [menuItems, setMenuItems] = useState([]);
  const [selectedRestaurant, setSelectedRestaurant] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [formState, setFormState] = useState({ title: '', description: '', cuisine: 'Other' });
  const [menuItemForm, setMenuItemForm] = useState({ title: '', description: '', price: '0.00', category: 'Main' });

  const fetchRestaurants = useCallback(async () => {
    setIsLoading(true);
    try {
      const response = await manifest.from('Restaurant').find({ 
        filter: { ownerId: user.id },
        include: ['owner'],
        sort: { createdAt: 'desc' }
       });
      setRestaurants(response.data);
    } catch (error) {
      console.error('Failed to fetch restaurants:', error);
    } finally {
      setIsLoading(false);
    }
  }, [manifest, user.id]);

  useEffect(() => {
    fetchRestaurants();
  }, [fetchRestaurants]);

  const fetchMenuItems = async (restaurantId) => {
    try {
      const response = await manifest.from('MenuItem').find({ filter: { restaurantId } });
      setMenuItems(response.data);
    } catch (error) {
      console.error('Failed to fetch menu items:', error);
    }
  };

  const handleSelectRestaurant = (restaurant) => {
    setSelectedRestaurant(restaurant);
    fetchMenuItems(restaurant.id);
  };

  const handleCreateRestaurant = async (e) => {
    e.preventDefault();
    try {
      await manifest.from('Restaurant').create(formState);
      setFormState({ title: '', description: '', cuisine: 'Other' });
      fetchRestaurants();
    } catch (error) {
      console.error('Failed to create restaurant:', error);
      alert(`Error: ${error.message}`)
    }
  };
  
  const handleCreateMenuItem = async (e) => {
    e.preventDefault();
    if (!selectedRestaurant) return;
    try {
      await manifest.from('MenuItem').create({ 
        ...menuItemForm,
        price: parseFloat(menuItemForm.price),
        restaurantId: selectedRestaurant.id 
      });
      setMenuItemForm({ title: '', description: '', price: '0.00', category: 'Main' });
      fetchMenuItems(selectedRestaurant.id);
    } catch (error) {
      console.error('Failed to create menu item:', error);
      alert(`Error: ${error.message}`)
    }
  }

  const handleDeleteRestaurant = async (restaurantId) => {
    if (window.confirm('Are you sure you want to delete this restaurant?')) {
        try {
            await manifest.from('Restaurant').delete(restaurantId);
            fetchRestaurants();
            if(selectedRestaurant && selectedRestaurant.id === restaurantId) {
                setSelectedRestaurant(null);
                setMenuItems([]);
            }
        } catch (error) {
            console.error('Failed to delete restaurant:', error);
        }
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-blue-600">FlavorFleet</h1>
          <div className="flex items-center space-x-4">
            <span className="text-gray-600">Welcome, {user.name}!</span>
            <button onClick={onLogout} className="px-4 py-2 text-sm font-medium text-red-600 bg-red-100 rounded-md hover:bg-red-200 transition-colors">Logout</button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Left Column: Restaurants List & Creation */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-white p-6 rounded-lg shadow">
              <h2 className="text-xl font-bold mb-4">Add New Restaurant</h2>
              <form onSubmit={handleCreateRestaurant} className="space-y-4">
                <input type="text" placeholder="Restaurant Name" value={formState.title} onChange={e => setFormState({...formState, title: e.target.value})} className="w-full p-2 border rounded-md" required />
                <textarea placeholder="Description" value={formState.description} onChange={e => setFormState({...formState, description: e.target.value})} className="w-full p-2 border rounded-md" />
                <select value={formState.cuisine} onChange={e => setFormState({...formState, cuisine: e.target.value})} className="w-full p-2 border rounded-md bg-white">
                  {['Italian', 'Mexican', 'American', 'Asian', 'Other'].map(c => <option key={c} value={c}>{c}</option>)}
                </select>
                <button type="submit" className="w-full bg-blue-600 text-white font-bold py-2 px-4 rounded-md hover:bg-blue-700 transition-colors">Create Restaurant</button>
              </form>
            </div>

            <div className="bg-white p-6 rounded-lg shadow">
              <h2 className="text-xl font-bold mb-4">Your Restaurants</h2>
              {isLoading ? <p>Loading...</p> : (
                <ul className="space-y-2">
                  {restaurants.map(r => (
                    <li key={r.id} onClick={() => handleSelectRestaurant(r)} className={`p-3 rounded-md cursor-pointer flex justify-between items-center ${selectedRestaurant?.id === r.id ? 'bg-blue-100' : 'hover:bg-gray-50'}`}>
                      <span className="font-semibold">{r.title}</span>
                      <button onClick={(e) => { e.stopPropagation(); handleDeleteRestaurant(r.id); }} className='text-red-500 hover:text-red-700 text-xs'>Delete</button>
                    </li>
                  ))}
                  {restaurants.length === 0 && <p className='text-gray-500'>No restaurants found. Add one above!</p>}
                </ul>
              )}
            </div>
          </div>

          {/* Right Column: Menu Items for Selected Restaurant */}
          <div className="lg:col-span-2 bg-white p-6 rounded-lg shadow">
            {selectedRestaurant ? (
              <div className='space-y-6'>
                <h2 className="text-2xl font-bold">Menu for {selectedRestaurant.title}</h2>
                <div>
                  <h3 className="text-lg font-semibold mb-3">Add New Menu Item</h3>
                  <form onSubmit={handleCreateMenuItem} className="grid grid-cols-1 md:grid-cols-2 gap-4 items-end">
                     <input type="text" placeholder="Item Name" value={menuItemForm.title} onChange={e => setMenuItemForm({...menuItemForm, title: e.target.value})} className="w-full p-2 border rounded-md" required />
                     <input type="number" step="0.01" placeholder="Price" value={menuItemForm.price} onChange={e => setMenuItemForm({...menuItemForm, price: e.target.value})} className="w-full p-2 border rounded-md" required />
                     <textarea placeholder="Description" value={menuItemForm.description} onChange={e => setMenuItemForm({...menuItemForm, description: e.target.value})} className="w-full p-2 border rounded-md md:col-span-2" />
                    <div className='flex items-center gap-4 md:col-span-2'>
                      <select value={menuItemForm.category} onChange={e => setMenuItemForm({...menuItemForm, category: e.target.value})} className="w-full p-2 border rounded-md bg-white">
                        {['Appetizer', 'Main', 'Dessert', 'Drink'].map(c => <option key={c} value={c}>{c}</option>)}
                      </select>
                      <button type="submit" className="bg-green-600 text-white font-bold py-2 px-6 rounded-md hover:bg-green-700 transition-colors whitespace-nowrap">Add Item</button>
                    </div>
                  </form>
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-3">Current Menu</h3>
                   <ul className="space-y-3">
                      {menuItems.map(item => (
                        <li key={item.id} className="p-3 border rounded-md flex justify-between items-center">
                          <div>
                            <p className="font-bold">{item.title}</p>
                            <p className="text-sm text-gray-500">{item.description}</p>
                          </div>
                           <p className="font-semibold text-green-600">${parseFloat(item.price).toFixed(2)}</p>
                        </li>
                      ))}
                      {menuItems.length === 0 && <p className='text-gray-500'>No menu items yet. Add one above!</p>}
                   </ul>
                </div>
              </div>
            ) : (
              <div className="text-center py-20">
                <h2 className="text-xl font-semibold text-gray-700">Select a restaurant to view its menu</h2>
                <p className="text-gray-500">Or create a new restaurant to get started.</p>
              </div>
            )}
          </div>

        </div>
      </main>
    </div>
  );
};

export default DashboardPage;
