import React, { createContext, useContext, useState, useEffect } from 'react';

const DatabaseContext = createContext();

// Eleven Madison Park seed data
const initialCategories = [
  { id: 'cat-1', name: 'Dining Experiences', sortOrder: 1, icon: '✨' },
  { id: 'cat-2', name: 'Appetizers & Starters', sortOrder: 2, icon: '🥗' },
  { id: 'cat-3', name: 'Main Courses', sortOrder: 3, icon: '🍽️' },
  { id: 'cat-4', name: 'Desserts', sortOrder: 4, icon: '🍰' },
  { id: 'cat-5', name: 'Wine & Beverages', sortOrder: 5, icon: '🍷' },
];

const initialMenuItems = [
  {
    id: 'item-1',
    categoryId: 'cat-1',
    title: 'Full Tasting Menu',
    description: 'A comprehensive seven- to eight-course culinary journey showcasing hyper-seasonal, plant-forward ingredients from our organic farm in Upstate New York.',
    price: 385.00,
    dietaryTags: ['Vegan Option'],
    imageUrl: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=400',
    isAvailable: true,
    sortOrder: 1,
  },
  {
    id: 'item-2',
    categoryId: 'cat-1',
    title: 'Bar Tasting Menu',
    description: 'An abbreviated four- to five-course tasting experience served exclusively in our elegant lounge.',
    price: 225.00,
    dietaryTags: ['Vegan Option'],
    imageUrl: 'https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?auto=format&fit=crop&q=80&w=400',
    isAvailable: true,
    sortOrder: 2,
  },
  {
    id: 'item-3',
    categoryId: 'cat-2',
    title: 'Tonburi Land Caviar',
    description: 'Smoked mountain-cypress seeds (tonburi) resembling caviar, served with whipped avocado cream, baby gem lettuce, and crispy sourdough chips.',
    price: 45.00,
    dietaryTags: ['Vegan', 'Gluten-Free Option'],
    imageUrl: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&q=80&w=400',
    isAvailable: true,
    sortOrder: 1,
  },
  {
    id: 'item-4',
    categoryId: 'cat-2',
    title: 'Golden Beet Salad',
    description: 'Heirloom golden beets with blood orange wedges, toasted hazelnut butter, wild baby chicory, and citrus-herb vinaigrette.',
    price: 38.00,
    dietaryTags: ['Vegan', 'Gluten-Free'],
    imageUrl: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&q=80&w=400',
    isAvailable: true,
    sortOrder: 2,
  },
  {
    id: 'item-5',
    categoryId: 'cat-2',
    title: 'Chilled Spring Pea Soup',
    description: 'A delicate soup of fresh spring peas, coconut yogurt micro-foam, and garden mint oil infusion.',
    price: 36.00,
    dietaryTags: ['Vegan', 'Gluten-Free'],
    imageUrl: 'https://images.unsplash.com/photo-1547592165-e1d17fed6005?auto=format&fit=crop&q=80&w=400',
    isAvailable: true,
    sortOrder: 3,
  },
  {
    id: 'item-6',
    categoryId: 'cat-3',
    title: 'Koji-Roasted Heirloom Carrots',
    description: 'Slow-roasted carrots glazed in carrot-koji reduction, served with creamy sunflower seed butter and fresh sea buckthorn.',
    price: 52.00,
    dietaryTags: ['Vegan', 'Gluten-Free'],
    imageUrl: 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&q=80&w=400',
    isAvailable: true,
    sortOrder: 1,
  },
  {
    id: 'item-7',
    categoryId: 'cat-3',
    title: 'Glazed Maine Lobster',
    description: 'Butter-poached Maine lobster tail with ginger-scallion emulsion, organic baby bok choy, and crispy rice paper shards.',
    price: 85.00,
    dietaryTags: ['Gluten-Free Option'],
    imageUrl: 'https://images.unsplash.com/photo-1533682805518-48d1f5b8cd3a?auto=format&fit=crop&q=80&w=400',
    isAvailable: true,
    sortOrder: 2,
  },
  {
    id: 'item-8',
    categoryId: 'cat-3',
    title: 'Honey-Lavender Glazed Duck',
    description: 'A signature dish return: Dry-aged roasted duck breast glazed with local wildflower honey and dried lavender buds, served with spiced beet puree.',
    price: 82.00,
    dietaryTags: [],
    imageUrl: 'https://images.unsplash.com/photo-1514944224746-6bba5b09e5c2?auto=format&fit=crop&q=80&w=400',
    isAvailable: true,
    sortOrder: 3,
  },
  {
    id: 'item-9',
    categoryId: 'cat-3',
    title: 'King Oyster Mushroom Scallops',
    description: 'Pan-seared oyster mushroom medallions glazed in rich dashi reduction, celery root puree, and pickled wild ramps.',
    price: 56.00,
    dietaryTags: ['Vegan', 'Gluten-Free'],
    imageUrl: 'https://images.unsplash.com/photo-1511690656952-34342bb7c2f2?auto=format&fit=crop&q=80&w=400',
    isAvailable: false, // Seeded as out of stock/sold out
    sortOrder: 4,
  },
  {
    id: 'item-10',
    categoryId: 'cat-4',
    title: 'Strawberry & Basil Sorbet',
    description: 'Frozen mountain strawberries infused with fresh sweet basil leaves, served over a delicate lime zest crumble.',
    price: 28.00,
    dietaryTags: ['Vegan', 'Gluten-Free'],
    imageUrl: 'https://images.unsplash.com/photo-1590080875515-8a3a8dc5735e?auto=format&fit=crop&q=80&w=400',
    isAvailable: true,
    sortOrder: 1,
  },
  {
    id: 'item-11',
    categoryId: 'cat-4',
    title: 'Chocolate Hazelnut Ganache Tart',
    description: '72% dark Belgian chocolate ganache, toasted Oregon hazelnut praline, and vanilla bean whipped coconut cream.',
    price: 32.00,
    dietaryTags: ['Vegan'],
    imageUrl: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&q=80&w=400',
    isAvailable: true,
    sortOrder: 2,
  },
  {
    id: 'item-12',
    categoryId: 'cat-5',
    title: 'Curated Sommelier Pairing',
    description: 'A premium selection of biodynamic and organic wines curated by our master sommelier to perfectly complement the tasting menu.',
    price: 195.00,
    dietaryTags: ['Vegan'],
    imageUrl: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&q=80&w=400',
    isAvailable: true,
    sortOrder: 1,
  },
  {
    id: 'item-13',
    categoryId: 'cat-5',
    title: 'Eleven Madison Pilsner',
    description: 'An exclusive collaborative pilsner brewed with organic local grains, heirloom hops, and wild botanicals.',
    price: 18.00,
    dietaryTags: ['Vegan'],
    imageUrl: 'https://images.unsplash.com/photo-1532634922-8fe0b757fb13?auto=format&fit=crop&q=80&w=400',
    isAvailable: true,
    sortOrder: 2,
  },
  {
    id: 'item-14',
    categoryId: 'cat-5',
    title: 'Hibiscus Rose Mocktail',
    description: 'Chilled organic hibiscus flower infusion, aromatic rosewater, light agave nectar, and sparkling spring water.',
    price: 22.00,
    dietaryTags: ['Vegan', 'Gluten-Free'],
    imageUrl: 'https://images.unsplash.com/photo-1536935338788-846bb9981813?auto=format&fit=crop&q=80&w=400',
    isAvailable: true,
    sortOrder: 3,
  },
];

const KEY_RESTAURANT_NAME = 'menu_restaurant_name_v2';
const KEY_CATEGORIES = 'menu_categories_v2';
const KEY_ITEMS = 'menu_items_v2';
const KEY_ADMIN_USER = 'menu_admin_user_v2';
const KEY_CURRENCY_SYMBOL = 'menu_currency_symbol_v2';
const DB_EVENT_NAME = 'restaurant-menu-db-update';

export function DatabaseProvider({ children }) {
  const [categories, setCategories] = useState([]);
  const [menuItems, setMenuItems] = useState([]);
  const [restaurantName, setRestaurantName] = useState('');
  const [currencySymbol, setCurrencySymbol] = useState('$');
  const [adminUser, setAdminUser] = useState(null);
  const [authError, setAuthError] = useState('');

  // Initial load
  useEffect(() => {
    const storedName = localStorage.getItem(KEY_RESTAURANT_NAME);
    const storedCats = localStorage.getItem(KEY_CATEGORIES);
    const storedItems = localStorage.getItem(KEY_ITEMS);
    const storedUser = localStorage.getItem(KEY_ADMIN_USER);
    const storedCurrency = localStorage.getItem(KEY_CURRENCY_SYMBOL);

    // Force migration from the old default/Hyatt seed or short menu if present to show the beautiful new diverse Eleven Madison Park setup
    const needsMigration = !storedName || 
                           storedName === 'The Kitchen (Hyatt Regency)' || 
                           !storedCats || 
                           JSON.parse(storedCats).length < 5;

    if (!needsMigration) {
      setRestaurantName(storedName);
      if (storedCats) setCategories(JSON.parse(storedCats));
      if (storedItems) setMenuItems(JSON.parse(storedItems));
      if (storedCurrency) setCurrencySymbol(storedCurrency);
    } else {
      // Clean start or old template migration
      localStorage.setItem(KEY_RESTAURANT_NAME, 'Eleven Madison Park');
      setRestaurantName('Eleven Madison Park');

      localStorage.setItem(KEY_CATEGORIES, JSON.stringify(initialCategories));
      setCategories(initialCategories);

      localStorage.setItem(KEY_ITEMS, JSON.stringify(initialMenuItems));
      setMenuItems(initialMenuItems);

      localStorage.setItem(KEY_CURRENCY_SYMBOL, '$');
      setCurrencySymbol('$');
    }

    if (storedUser) {
      setAdminUser(JSON.parse(storedUser));
    }
  }, []);

  // Real-time synchronization handler
  useEffect(() => {
    const handleDbUpdate = () => {
      const storedName = localStorage.getItem(KEY_RESTAURANT_NAME);
      const storedCats = localStorage.getItem(KEY_CATEGORIES);
      const storedItems = localStorage.getItem(KEY_ITEMS);
      const storedCurrency = localStorage.getItem(KEY_CURRENCY_SYMBOL);
      if (storedName) setRestaurantName(storedName);
      if (storedCats) setCategories(JSON.parse(storedCats));
      if (storedItems) setMenuItems(JSON.parse(storedItems));
      if (storedCurrency) setCurrencySymbol(storedCurrency);
    };

    window.addEventListener(DB_EVENT_NAME, handleDbUpdate);
    return () => window.removeEventListener(DB_EVENT_NAME, handleDbUpdate);
  }, []);

  // Notify other tabs/components of changes
  const notifyDbUpdate = () => {
    window.dispatchEvent(new Event(DB_EVENT_NAME));
  };

  // Authentication Helpers (Mocking Firebase Auth / Supabase Auth)
  const login = (email, password) => {
    if (email === 'admin@bistro.com' && password === 'admin123') {
      const user = { email, role: 'admin', lastLogin: new Date().toISOString() };
      localStorage.setItem(KEY_ADMIN_USER, JSON.stringify(user));
      setAdminUser(user);
      setAuthError('');
      return true;
    } else {
      setAuthError('Invalid credentials. Use: admin@bistro.com / admin123');
      return false;
    }
  };

  const logout = () => {
    localStorage.removeItem(KEY_ADMIN_USER);
    setAdminUser(null);
  };

  // Update Restaurant Name
  const updateRestaurantName = (newName) => {
    localStorage.setItem(KEY_RESTAURANT_NAME, newName);
    setRestaurantName(newName);
    notifyDbUpdate();
  };

  // Update Currency Symbol
  const updateCurrencySymbol = (newSymbol) => {
    localStorage.setItem(KEY_CURRENCY_SYMBOL, newSymbol);
    setCurrencySymbol(newSymbol);
    notifyDbUpdate();
  };

  // Category CRUD
  const addCategory = (categoryName) => {
    const newCat = {
      id: `cat-${Date.now()}`,
      name: categoryName,
      sortOrder: categories.length + 1,
      icon: '🍽️',
      createdAt: new Date().toISOString(),
    };
    const updated = [...categories, newCat];
    localStorage.setItem(KEY_CATEGORIES, JSON.stringify(updated));
    setCategories(updated);
    notifyDbUpdate();
  };

  const updateCategory = (id, newName) => {
    const updated = categories.map(cat => cat.id === id ? { ...cat, name: newName } : cat);
    localStorage.setItem(KEY_CATEGORIES, JSON.stringify(updated));
    setCategories(updated);
    notifyDbUpdate();
  };

  const deleteCategory = (id) => {
    const updatedCats = categories.filter(cat => cat.id !== id);
    const updatedItems = menuItems.filter(item => item.categoryId !== id);
    localStorage.setItem(KEY_CATEGORIES, JSON.stringify(updatedCats));
    localStorage.setItem(KEY_ITEMS, JSON.stringify(updatedItems));
    setCategories(updatedCats);
    setMenuItems(updatedItems);
    notifyDbUpdate();
  };

  // Menu Item CRUD
  const addMenuItem = (itemData) => {
    const newItem = {
      ...itemData,
      id: `item-${Date.now()}`,
      sortOrder: menuItems.filter(i => i.categoryId === itemData.categoryId).length + 1,
      isAvailable: true,
      createdAt: new Date().toISOString(),
    };
    const updated = [...menuItems, newItem];
    localStorage.setItem(KEY_ITEMS, JSON.stringify(updated));
    setMenuItems(updated);
    notifyDbUpdate();
  };

  const updateMenuItem = (id, updatedData) => {
    const updated = menuItems.map(item => item.id === id ? { ...item, ...updatedData } : item);
    localStorage.setItem(KEY_ITEMS, JSON.stringify(updated));
    setMenuItems(updated);
    notifyDbUpdate();
  };

  const deleteMenuItem = (id) => {
    const updated = menuItems.filter(item => item.id !== id);
    localStorage.setItem(KEY_ITEMS, JSON.stringify(updated));
    setMenuItems(updated);
    notifyDbUpdate();
  };

  // Crucial Availability Toggle
  const toggleItemAvailability = (id) => {
    const updated = menuItems.map(item => {
      if (item.id === id) {
        return { ...item, isAvailable: !item.isAvailable };
      }
      return item;
    });
    localStorage.setItem(KEY_ITEMS, JSON.stringify(updated));
    setMenuItems(updated);
    notifyDbUpdate();
  };

  return (
    <DatabaseContext.Provider value={{
      restaurantName,
      categories,
      menuItems,
      currencySymbol,
      adminUser,
      authError,
      login,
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
    }}>
      {children}
    </DatabaseContext.Provider>
  );
}

export function useDatabase() {
  const context = useContext(DatabaseContext);
  if (!context) {
    throw new Error('useDatabase must be used within a DatabaseProvider');
  }
  return context;
}
