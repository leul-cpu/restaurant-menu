import React, { useState } from 'react';
import { useDatabase } from '../context/DatabaseContext';
import Login from './Login';

export default function AdminDashboard({ onNavigateToCustomer }) {
  const {
    restaurantName,
    categories,
    menuItems,
    currencySymbol,
    adminUser,
    logout,
    updateRestaurantName,
    updateCurrencySymbol,
    addCategory,
    updateCategory,
    deleteCategory,
    addMenuItem,
    updateMenuItem,
    deleteMenuItem,
    toggleItemAvailability
  } = useDatabase();

  const [activeTabCat, setActiveTabCat] = useState('all');
  
  // Category CRUD states
  const [newCatName, setNewCatName] = useState('');
  const [editingCatId, setEditingCatId] = useState(null);
  const [editingCatName, setEditingCatName] = useState('');

  // Item form modal states
  const [showItemModal, setShowItemModal] = useState(false);
  const [editingItemId, setEditingItemId] = useState(null);
  const [itemForm, setItemForm] = useState({
    title: '',
    description: '',
    price: '',
    categoryId: '',
    imageUrl: '',
    dietaryTags: []
  });
  const [formError, setFormError] = useState('');

  // Protect Admin Dashboard Panel
  if (!adminUser) {
    return <Login onNavigateToCustomer={onNavigateToCustomer} />;
  }

  // Filter items in table
  const displayedItems = menuItems.filter(item => {
    if (activeTabCat === 'all') return true;
    return item.categoryId === activeTabCat;
  });

  const handleCreateCategory = (e) => {
    e.preventDefault();
    if (!newCatName.trim()) return;
    addCategory(newCatName.trim());
    setNewCatName('');
  };

  const handleStartEditCat = (cat) => {
    setEditingCatId(cat.id);
    setEditingCatName(cat.name);
  };

  const handleSaveEditCat = (id) => {
    if (!editingCatName.trim()) return;
    updateCategory(id, editingCatName.trim());
    setEditingCatId(null);
  };

  const openItemModal = (item = null) => {
    if (item) {
      setEditingItemId(item.id);
      setItemForm({
        title: item.title,
        description: item.description,
        price: item.price.toString(),
        categoryId: item.categoryId,
        imageUrl: item.imageUrl || '',
        dietaryTags: item.dietaryTags || []
      });
    } else {
      setEditingItemId(null);
      setItemForm({
        title: '',
        description: '',
        price: '',
        categoryId: activeTabCat !== 'all' ? activeTabCat : (categories[0]?.id || ''),
        imageUrl: '',
        dietaryTags: []
      });
    }
    setFormError('');
    setShowItemModal(true);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setItemForm(prev => ({ ...prev, [name]: value }));
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    // Prevent local storage from filling up too quickly by restricting size to 1.5MB
    if (file.size > 1.5 * 1024 * 1024) {
      setFormError('Image file is too large. Please select an image under 1.5MB.');
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      setItemForm(prev => ({ ...prev, imageUrl: reader.result }));
    };
    reader.onerror = () => {
      setFormError('Failed to read file. Please try another image.');
    };
    reader.readAsDataURL(file);
  };

  const handleDietaryToggle = (tag) => {
    setItemForm(prev => {
      const tags = prev.dietaryTags.includes(tag)
        ? prev.dietaryTags.filter(t => t !== tag)
        : [...prev.dietaryTags, tag];
      return { ...prev, dietaryTags: tags };
    });
  };

  const handleSaveItem = (e) => {
    e.preventDefault();
    const { title, description, price, categoryId, imageUrl, dietaryTags } = itemForm;

    if (!title.trim() || !description.trim() || !price || !categoryId) {
      setFormError('Please fill out all required fields.');
      return;
    }
    const numPrice = parseFloat(price);
    if (isNaN(numPrice) || numPrice <= 0) {
      setFormError('Please enter a valid positive price.');
      return;
    }

    const payload = {
      title: title.trim(),
      description: description.trim(),
      price: numPrice,
      categoryId,
      imageUrl: imageUrl.trim() || 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&q=80&w=400',
      dietaryTags
    };

    if (editingItemId) {
      updateMenuItem(editingItemId, payload);
    } else {
      addMenuItem(payload);
    }

    setShowItemModal(false);
  };

  return (
    <div className="admin-view">
      {/* Dynamic Name and CMS Control Bar */}
      <div className="admin-header-row">
        <div className="admin-title-area">
          <h2>Menu Management</h2>
          <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap', marginTop: '0.5rem' }}>
            <div className="restaurant-name-input-wrapper" style={{ margin: 0 }}>
              <span style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-sub)', textTransform: 'uppercase' }}>
                Restaurant Name:
              </span>
              <input
                type="text"
                className="restaurant-name-input"
                value={restaurantName}
                onChange={(e) => updateRestaurantName(e.target.value)}
                placeholder="e.g. Eleven Madison Park"
                title="Edit restaurant name here. It will update instantly on the customer menu!"
              />
            </div>
            <div className="restaurant-name-input-wrapper" style={{ margin: 0 }}>
              <span style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-sub)', textTransform: 'uppercase' }}>
                Currency:
              </span>
              <input
                type="text"
                className="restaurant-name-input"
                style={{ width: '80px' }}
                value={currencySymbol}
                onChange={(e) => updateCurrencySymbol(e.target.value)}
                placeholder="e.g. $"
                title="Edit currency symbol here. It will update instantly across the menu!"
              />
            </div>
          </div>
        </div>

        <div className="admin-actions">
          <button onClick={() => onNavigateToCustomer()} className="btn btn-secondary">
            📖 View Live Menu
          </button>
          <button onClick={() => openItemModal()} className="btn btn-primary" disabled={categories.length === 0}>
            + Add Menu Item
          </button>
          <button onClick={logout} className="btn btn-secondary danger" title="Log out of CMS panel">
            Logout
          </button>
        </div>
      </div>

      <div className="admin-panel-grid">
        {/* Sidebar categories */}
        <aside className="paper-card" style={{ padding: '1.5rem', alignSelf: 'start' }}>
          <div className="category-sidebar">
            <h4 className="form-label" style={{ borderBottom: '1px solid var(--border-warm)', paddingBottom: '0.5rem' }}>
              Menu Categories
            </h4>
            
            <div className="sidebar-category-list">
              <div 
                className={`sidebar-category-item ${activeTabCat === 'all' ? 'active' : ''}`}
                onClick={() => setActiveTabCat('all')}
              >
                <div className="sidebar-category-info">
                  <span>📂</span>
                  <span>All Items</span>
                </div>
                <span className="dietary-badge" style={{ background: 'var(--bg-subtle)', color: 'var(--text-sub)' }}>
                  {menuItems.length}
                </span>
              </div>

              {categories.map(cat => (
                <div 
                  key={cat.id} 
                  className={`sidebar-category-item ${activeTabCat === cat.id ? 'active' : ''}`}
                  onClick={() => setActiveTabCat(cat.id)}
                >
                  <div className="sidebar-category-info" style={{ flex: 1 }}>
                    <span>{cat.icon || '🍽️'}</span>
                    {editingCatId === cat.id ? (
                      <input
                        type="text"
                        className="add-category-input"
                        value={editingCatName}
                        onChange={(e) => setEditingCatName(e.target.value)}
                        onBlur={() => handleSaveEditCat(cat.id)}
                        onKeyDown={(e) => e.key === 'Enter' && handleSaveEditCat(cat.id)}
                        autoFocus
                        onClick={(e) => e.stopPropagation()}
                      />
                    ) : (
                      <span>{cat.name}</span>
                    )}
                  </div>
                  
                  <div className="sidebar-category-actions" onClick={(e) => e.stopPropagation()}>
                    {editingCatId !== cat.id && (
                      <button onClick={() => handleStartEditCat(cat)} className="icon-btn" title="Rename category">
                        ✏️
                      </button>
                    )}
                    <button onClick={() => deleteCategory(cat.id)} className="icon-btn danger" title="Delete category and all items inside it">
                      🗑️
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <form onSubmit={handleCreateCategory} className="add-category-box" style={{ marginTop: '1.25rem' }}>
              <input
                type="text"
                className="add-category-input"
                placeholder="Add category..."
                value={newCatName}
                onChange={(e) => setNewCatName(e.target.value)}
                required
              />
              <button type="submit" className="btn btn-primary" style={{ padding: '0.5rem 1rem' }}>
                +
              </button>
            </form>
          </div>
        </aside>

        {/* CMS Table Panel */}
        <main className="paper-card" style={{ padding: '2rem', overflowX: 'auto' }}>
          <div className="flex-between" style={{ marginBottom: '1.5rem' }}>
            <h3 style={{ textTransform: 'capitalize', fontSize: '1.5rem' }}>
              {activeTabCat === 'all' ? 'All Menu Items' : categories.find(c => c.id === activeTabCat)?.name}
            </h3>
            <span style={{ fontSize: '0.85rem', color: 'var(--text-sub)', fontWeight: 600 }}>
              {displayedItems.length} items listed
            </span>
          </div>

          {displayedItems.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '4rem 2rem', color: 'var(--text-sub)' }}>
              <p style={{ fontSize: '1.15rem', fontFamily: 'var(--font-serif)', fontWeight: 700 }}>No items in this category yet.</p>
              <p style={{ fontSize: '0.85rem', marginTop: '0.5rem' }}>Click "+ Add Menu Item" to list a new flavor/dish.</p>
            </div>
          ) : (
            <table className="items-table">
              <thead>
                <tr>
                  <th>Dish Details</th>
                  <th>Category</th>
                  <th>Price</th>
                  <th style={{ textAlign: 'center' }}>Live Switch</th>
                  <th style={{ textAlign: 'right' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {displayedItems.map(item => {
                  const cat = categories.find(c => c.id === item.categoryId);
                  return (
                    <tr key={item.id}>
                      <td>
                        <div className="item-row-cell-details">
                          {item.imageUrl && (
                            <img className="item-row-img" src={item.imageUrl} alt={item.title} />
                          )}
                          <div className="item-row-text">
                            <span className="item-row-title">{item.title}</span>
                            <span className="item-row-desc">{item.description}</span>
                            {item.dietaryTags && item.dietaryTags.length > 0 && (
                              <div style={{ display: 'flex', gap: '0.25rem', marginTop: '0.25rem' }}>
                                {item.dietaryTags.map(tag => (
                                  <span 
                                    key={tag} 
                                    className={`dietary-badge ${tag.toLowerCase().includes('vegan') ? 'vegan' : 'gluten-free'}`}
                                    style={{ fontSize: '0.625rem', padding: '0.15rem 0.4rem' }}
                                  >
                                    {tag}
                                  </span>
                                ))}
                              </div>
                            )}
                          </div>
                        </div>
                      </td>
                      <td>
                        <span className="dietary-badge" style={{ background: 'var(--bg-subtle)', color: 'var(--text-sub)' }}>
                          {cat?.icon} {cat?.name}
                        </span>
                      </td>
                      <td>
                        <span className="item-row-price" style={{ fontSize: '1rem' }}>
                          {currencySymbol}{item.price.toFixed(2)}
                        </span>
                      </td>
                      {/* CRUCIAL LIVE AVAILABILITY TOGGLE */}
                      <td style={{ textAlign: 'center' }}>
                        <div style={{ display: 'inline-flex', flexDirection: 'column', alignItems: 'center', gap: '0.35rem' }}>
                          <div 
                            className={`switch-track ${item.isAvailable ? 'active' : 'inactive'}`}
                            onClick={() => toggleItemAvailability(item.id)}
                            title={item.isAvailable ? "Set item to Out of Stock" : "Set item to Available"}
                            style={{ cursor: 'pointer' }}
                          >
                            <div className="switch-thumb" />
                          </div>
                          <span className={`status-indicator ${item.isAvailable ? 'active' : 'inactive'}`} style={{ fontSize: '0.65rem', padding: '0.15rem 0.4rem' }}>
                            <span className={`bullet-dot ${item.isAvailable ? 'active' : 'inactive'}`} />
                            {item.isAvailable ? 'Available' : 'Sold Out'}
                          </span>
                        </div>
                      </td>
                      <td style={{ textAlign: 'right' }}>
                        <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'flex-end' }}>
                          <button onClick={() => openItemModal(item)} className="icon-btn" title="Edit dish details">
                            ✏️
                          </button>
                          <button onClick={() => deleteMenuItem(item.id)} className="icon-btn danger" title="Delete dish">
                            🗑️
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}
        </main>
      </div>

      {/* Add/Edit Modal */}
      {showItemModal && (
        <div className="modal-overlay">
          <div className="paper-card modal-content">
            <div className="modal-header">
              <h3>{editingItemId ? 'Modify Menu Item' : 'Add New Menu Item'}</h3>
              <button className="modal-close-btn" onClick={() => setShowItemModal(false)}>×</button>
            </div>

            {formError && (
              <div className="error-banner">
                {formError}
              </div>
            )}

            <form onSubmit={handleSaveItem}>
              <div className="form-group">
                <label className="form-label">Dish/Flavor Name *</label>
                <input
                  type="text"
                  name="title"
                  className="form-input"
                  value={itemForm.title}
                  onChange={handleInputChange}
                  placeholder="e.g. Pistachio Rose Gelato"
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Description *</label>
                <textarea
                  name="description"
                  className="form-textarea"
                  value={itemForm.description}
                  onChange={handleInputChange}
                  placeholder="Describe ingredients, allergy alerts, sizes, etc."
                  required
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div className="form-group">
                  <label className="form-label">Price ({currencySymbol}) *</label>
                  <input
                    type="number"
                    step="0.01"
                    name="price"
                    className="form-input"
                    value={itemForm.price}
                    onChange={handleInputChange}
                    placeholder="e.g. 140.00"
                    required
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Category *</label>
                  <select
                    name="categoryId"
                    className="form-select"
                    value={itemForm.categoryId}
                    onChange={handleInputChange}
                    required
                  >
                    {categories.map(cat => (
                      <option key={cat.id} value={cat.id}>
                        {cat.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Dish / Flavor Picture</label>
                <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                  {itemForm.imageUrl && (
                    <div style={{ width: '64px', height: '64px', borderRadius: 'var(--radius-sm)', overflow: 'hidden', border: '1px solid var(--border-warm)', flexShrink: 0 }}>
                      <img src={itemForm.imageUrl} alt="Preview" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    </div>
                  )}
                  <div style={{ flex: 1 }}>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageUpload}
                      style={{ display: 'none' }}
                      id="item-file-upload"
                    />
                    <label 
                      htmlFor="item-file-upload" 
                      className="btn btn-secondary" 
                      style={{ fontSize: '0.8rem', padding: '0.5rem 1rem', width: 'auto', display: 'inline-flex', cursor: 'pointer', margin: 0 }}
                    >
                      📁 Upload Local Image
                    </label>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-sub)', marginLeft: '0.75rem', display: 'inline-block' }}>
                      (Max 1.5MB)
                    </span>
                  </div>
                </div>
                
                {/* Pasting URL alternative */}
                <div style={{ marginTop: '0.75rem' }}>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'block', marginBottom: '0.25rem' }}>
                    Or paste an external Image URL:
                  </span>
                  <input
                    type="url"
                    name="imageUrl"
                    className="form-input"
                    value={itemForm.imageUrl.startsWith('data:') ? '' : itemForm.imageUrl}
                    onChange={handleInputChange}
                    placeholder="https://images.unsplash.com/photo..."
                    style={{ padding: '0.55rem', fontSize: '0.85rem' }}
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Dietary Tags</label>
                <div className="checkbox-group">
                  <label className="checkbox-label">
                    <input
                      type="checkbox"
                      className="checkbox-input"
                      checked={itemForm.dietaryTags.includes('Vegan')}
                      onChange={() => handleDietaryToggle('Vegan')}
                    />
                    🌱 Vegan
                  </label>
                  <label className="checkbox-label">
                    <input
                      type="checkbox"
                      className="checkbox-input"
                      checked={itemForm.dietaryTags.includes('Gluten-Free')}
                      onChange={() => handleDietaryToggle('Gluten-Free')}
                    />
                    🌾 Gluten-Free
                  </label>
                  <label className="checkbox-label">
                    <input
                      type="checkbox"
                      className="checkbox-input"
                      checked={itemForm.dietaryTags.includes('Gluten-Free Option')}
                      onChange={() => handleDietaryToggle('Gluten-Free Option')}
                    />
                    🌾 Gluten-Free Option
                  </label>
                  <label className="checkbox-label">
                    <input
                      type="checkbox"
                      className="checkbox-input"
                      checked={itemForm.dietaryTags.includes('Vegan Option')}
                      onChange={() => handleDietaryToggle('Vegan Option')}
                    />
                    🌱 Vegan Option
                  </label>
                </div>
              </div>

              <div className="form-actions">
                <button type="button" className="btn btn-secondary" onClick={() => setShowItemModal(false)}>
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  {editingItemId ? 'Save Changes' : 'Publish Item'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
