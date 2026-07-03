import React, { useState, useMemo } from 'react';
import { menuData } from '../data/menuData';

export default function CustomerMenu() {
  const [activeTab, setActiveTab] = useState('foods'); // 'foods', 'drinks', 'extras'
  const [searchQuery, setSearchQuery] = useState('');

  // Main Categories definition
  const mainTabs = [
    { id: 'foods', name: 'Foods', icon: '🍽️' },
    { id: 'drinks', name: 'Drinks', icon: '🍹' },
    { id: 'extras', name: 'Extras & Takeaway', icon: '🥡' }
  ];

  // Helper to filter items based on search query
  const filteredData = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const categoriesList = menuData.categories[activeTab] || [];

    if (!query) return categoriesList;

    return categoriesList.map(cat => {
      const filteredItems = cat.items.filter(item => 
        item.name.toLowerCase().includes(query) || 
        (item.desc && item.desc.toLowerCase().includes(query))
      );
      return {
        ...cat,
        items: filteredItems
      };
    }).filter(cat => cat.items.length > 0);
  }, [activeTab, searchQuery]);

  return (
    <div className="customer-view">
      {/* Brand Hero */}
      <header className="customer-hero">
        <h2>{menuData.restaurantName}</h2>
        <div className="decorative-divider"></div>
        <p>Menu Card</p>
      </header>

      {/* Main Tab Navigation */}
      <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.5rem', justifyContent: 'center' }}>
        {mainTabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => {
              setActiveTab(tab.id);
              setSearchQuery('');
            }}
            style={{
              flex: 1,
              padding: '0.75rem 0.5rem',
              borderRadius: 'var(--radius-sm)',
              border: activeTab === tab.id ? '1px solid var(--color-gold)' : '1px solid var(--border-warm)',
              backgroundColor: activeTab === tab.id ? 'var(--color-gold-bg)' : 'var(--bg-card)',
              color: activeTab === tab.id ? 'var(--color-gold)' : 'var(--text-main)',
              fontFamily: 'var(--font-sans)',
              fontWeight: '600',
              fontSize: '0.9rem',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.35rem',
              boxShadow: activeTab === tab.id ? 'var(--shadow-warm-sm)' : 'none',
              transition: 'all var(--transition-normal)'
            }}
          >
            <span>{tab.icon}</span>
            <span>{tab.name}</span>
          </button>
        ))}
      </div>

      {/* Search Input */}
      <div className="search-filter-box" style={{ marginBottom: '2rem' }}>
        <div className="search-input-wrapper" style={{ margin: 0 }}>
          <svg className="search-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="11" cy="11" r="8"></circle>
            <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
          </svg>
          <input
            type="text"
            className="search-input"
            placeholder={`Search ${activeTab}...`}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      {/* Menu Categories & Items */}
      <div className="menu-sections-wrapper">
        {filteredData.length === 0 ? (
          <div className="paper-card" style={{ padding: '3.5rem 2rem', textAlign: 'center', color: 'var(--text-sub)' }}>
            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🍽️</div>
            <h3 style={{ marginBottom: '0.5rem' }}>No Items Found</h3>
            <p style={{ fontSize: '0.9rem' }}>Try adjusting your search query.</p>
          </div>
        ) : (
          filteredData.map(category => (
            <section key={category.id} className="category-section" style={{ marginBottom: '2.5rem' }}>
              <h3 className="category-title" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.25rem', borderBottom: '1px solid var(--border-warm)', paddingBottom: '0.5rem' }}>
                <span style={{ fontSize: '1.5rem' }}>{category.icon}</span>
                <span style={{ fontSize: '1.4rem' }}>{category.name}</span>
              </h3>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {category.items.map((item, idx) => (
                  <div key={idx} className="paper-card" style={{ padding: '1.25rem', transition: 'all var(--transition-normal)' }}>
                    <div style={{ display: 'flex', gap: '1.25rem', alignItems: 'center' }}>
                      {item.image && (
                        <div style={{ flexShrink: 0, width: '80px', height: '80px', borderRadius: 'var(--radius-sm)', overflow: 'hidden', border: '1px solid var(--border-warm)' }}>
                          <img 
                            src={item.image} 
                            alt={item.name} 
                            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                            loading="lazy"
                          />
                        </div>
                      )}
                      
                      <div style={{ flexGrow: 1 }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '1rem', marginBottom: item.desc ? '0.35rem' : '0' }}>
                          <h4 style={{ fontSize: '1.1rem', fontWeight: '600', color: 'var(--text-main)', fontFamily: 'var(--font-sans)', lineHeight: '1.2' }}>
                            {item.name}
                          </h4>
                          {item.price !== undefined && item.price !== null && (
                            <span style={{ fontSize: '1.1rem', fontWeight: '700', color: 'var(--color-gold)', fontFamily: 'var(--font-sans)', whiteSpace: 'nowrap' }}>
                              {item.price.toFixed(2)} <span style={{ fontSize: '0.75rem', fontWeight: '500' }}>ETB</span>
                            </span>
                          )}
                        </div>
                        {item.desc && (
                          <p style={{ fontSize: '0.85rem', color: 'var(--text-sub)', lineHeight: '1.4' }}>
                            {item.desc}
                          </p>
                        )}
                        {item.type && (
                          <span className={`dietary-badge ${item.type === 'Extra' ? 'vegan' : 'gluten-free'}`} style={{ marginTop: '0.5rem', display: 'inline-block' }}>
                            {item.type}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          ))
        )}
      </div>

      {/* Footer */}
      <footer className="footer-area" style={{ marginTop: '3rem', borderTop: '1px solid var(--border-warm)', paddingTop: '2rem' }}>
        <p className="footer-text" style={{ fontSize: '0.95rem', fontWeight: '600', color: 'var(--text-main)', marginBottom: '0.25rem' }}>
          {menuData.vatNote}
        </p>
        <p className="footer-text" style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
          Scan QR code to view this menu anytime.
        </p>
      </footer>
    </div>
  );
}
