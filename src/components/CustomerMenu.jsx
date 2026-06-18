import React, { useState, useMemo } from 'react';
import { useDatabase } from '../context/DatabaseContext';

export default function CustomerMenu({ onNavigateToAdmin }) {
  const { restaurantName, categories, menuItems, currencySymbol } = useDatabase();
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTag, setSelectedTag] = useState('All');
  const [hideSoldOut, setHideSoldOut] = useState(false);

  // Extract all unique dietary tags across items
  const allTags = useMemo(() => {
    const tags = new Set(['All']);
    menuItems.forEach(item => {
      item.dietaryTags?.forEach(tag => tags.add(tag));
    });
    return Array.from(tags);
  }, [menuItems]);

  // Filter items based on criteria
  const filteredItemsGrouped = useMemo(() => {
    const filtered = menuItems.filter(item => {
      // 1. Category Filter (for scrolling, all are rendered but this lets us check if we need sections)
      if (activeCategory !== 'all' && item.categoryId !== activeCategory) {
        return false;
      }
      // 2. Search Query Filter
      if (searchQuery.trim() !== '') {
        const query = searchQuery.toLowerCase();
        const matchesTitle = item.title.toLowerCase().includes(query);
        const matchesDesc = item.description.toLowerCase().includes(query);
        if (!matchesTitle && !matchesDesc) return false;
      }
      // 3. Dietary Tag Filter
      if (selectedTag !== 'All') {
        if (!item.dietaryTags?.includes(selectedTag)) return false;
      }
      // 4. Availability Filter
      if (hideSoldOut && !item.isAvailable) {
        return false;
      }
      return true;
    });

    // Group by category
    const grouped = {};
    categories.forEach(cat => {
      const itemsInCat = filtered.filter(item => item.categoryId === cat.id);
      if (itemsInCat.length > 0) {
        grouped[cat.id] = {
          category: cat,
          items: itemsInCat.sort((a, b) => a.sortOrder - b.sortOrder)
        };
      }
    });

    return grouped;
  }, [categories, menuItems, activeCategory, searchQuery, selectedTag, hideSoldOut]);

  // Smooth scroll to selected category section
  const handleCategoryClick = (catId) => {
    setActiveCategory(catId);
    if (catId === 'all') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      setTimeout(() => {
        const element = document.getElementById(`category-section-${catId}`);
        if (element) {
          const offset = 40; // Small padding offset for clean breathing room
          const elementPosition = element.getBoundingClientRect().top;
          const offsetPosition = elementPosition + window.pageYOffset - offset;
          window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
          });
        }
      }, 50);
    }
  };

  return (
    <div className="customer-view">
      {/* Dynamic Brand Hero */}
      <header className="customer-hero">
        <h2>{restaurantName}</h2>
        <div className="decorative-divider"></div>
        <p>Est. table menu • No. 04</p>
      </header>

      {/* Elegant Search & Filters */}
      <div className="search-filter-box">
        <div className="search-input-wrapper">
          <svg className="search-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="11" cy="11" r="8"></circle>
            <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
          </svg>
          <input
            type="text"
            className="search-input"
            placeholder="Search courses, ingredients, pairing..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        {/* Dietary Tag Slider */}
        <div className="tags-scroll-container">
          {allTags.map(tag => (
            <button
              key={tag}
              className={`tag-filter-pill ${selectedTag === tag ? 'active' : ''}`}
              onClick={() => setSelectedTag(tag)}
            >
              {tag}
            </button>
          ))}
        </div>

        {/* Toggle out of stock */}
        <div className="flex-between" style={{ padding: '0 0.5rem' }}>
          <span style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--text-sub)' }}>
            Only show available items
          </span>
          <div 
            className={`switch-track ${hideSoldOut ? 'active' : 'inactive'}`} 
            onClick={() => setHideSoldOut(!hideSoldOut)}
            style={{ width: '46px', height: '22px', cursor: 'pointer' }}
          >
            <div 
              className="switch-thumb" 
              style={{ 
                width: '14px', 
                height: '14px', 
                transform: hideSoldOut ? 'translateX(24px)' : 'translateX(0)' 
              }}
            />
          </div>
        </div>
      </div>

      {/* Menu Card Sections */}
      <div className="menu-sections-wrapper">
        {Object.keys(filteredItemsGrouped).length === 0 ? (
          <div className="paper-card" style={{ padding: '3.5rem 2rem', textAlign: 'center', color: 'var(--text-sub)' }}>
            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🍽️</div>
            <h3 style={{ marginBottom: '0.5rem' }}>No Menu Items Found</h3>
            <p style={{ fontSize: '0.9rem' }}>Try searching for a different course, ingredient, or resetting filters.</p>
          </div>
        ) : (
          Object.values(filteredItemsGrouped).map(({ category, items }) => (
            <section 
              key={category.id} 
              id={`category-section-${category.id}`} 
              className="category-section"
            >
              <h3 className="category-title">
                <span>{category.icon}</span>
                <span>{category.name}</span>
              </h3>

              <div className="menu-items-grid">
                {items.map(item => (
                  <div 
                    key={item.id} 
                    className={`paper-card menu-item-card ${!item.isAvailable ? 'sold-out' : ''}`}
                  >
                    {!item.isAvailable && (
                      <div className="sold-out-badge">Sold Out</div>
                    )}
                    
                    {item.imageUrl && (
                      <div className="menu-item-image-wrapper">
                        <img 
                          className="menu-item-image" 
                          src={item.imageUrl} 
                          alt={item.title} 
                          loading="lazy"
                        />
                      </div>
                    )}

                    <div className="menu-item-details">
                      <div className="menu-item-header">
                        <h4 className="menu-item-title">{item.title}</h4>
                        <span className="menu-item-price">{currencySymbol}{item.price.toFixed(2)}</span>
                      </div>
                      <p className="menu-item-description">{item.description}</p>
                      
                      {item.dietaryTags && item.dietaryTags.length > 0 && (
                        <div className="dietary-tags-row">
                          {item.dietaryTags.map(tag => (
                            <span 
                              key={tag} 
                              className={`dietary-badge ${tag.toLowerCase().includes('vegan') ? 'vegan' : 'gluten-free'}`}
                            >
                              {tag.toLowerCase().includes('vegan') ? '🌱' : '🌾'} {tag}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          ))
        )}
      </div>

      {/* Decorative Printed Footer with Backdoor Staff Link */}
      <footer className="footer-area">
        <div style={{ fontSize: '1.25rem' }}>🫖</div>
        <p className="footer-text">
          Thank you for dining with us at <strong>{restaurantName}</strong>.
        </p>
        <p className="footer-text" style={{ fontSize: '0.75rem' }}>
          All prices include local VAT and service charge.
        </p>
        <button 
          onClick={onNavigateToAdmin} 
          className="staff-link"
        >
          Staff Access
        </button>
      </footer>

      {/* Sticky Bottom Navigation Bar (QR Mobile-First Focus) */}
      <nav className="bottom-nav-bar">
        <button
          className={`bottom-nav-item ${activeCategory === 'all' ? 'active' : ''}`}
          onClick={() => handleCategoryClick('all')}
        >
          <span className="bottom-nav-icon">📖</span>
          <span className="bottom-nav-label">All</span>
        </button>
        {categories.map(cat => (
          <button
            key={cat.id}
            className={`bottom-nav-item ${activeCategory === cat.id ? 'active' : ''}`}
            onClick={() => handleCategoryClick(cat.id)}
          >
            <span className="bottom-nav-icon">{cat.icon || '🍽️'}</span>
            <span className="bottom-nav-label">{cat.name}</span>
          </button>
        ))}
      </nav>
    </div>
  );
}
