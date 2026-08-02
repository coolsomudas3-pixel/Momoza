import React, { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { MenuItemCard } from './components/MenuItemCard';
import { CustomizationModal } from './components/CustomizationModal';
import { CartDrawer } from './components/CartDrawer';
import { PaymentGatewayModal } from './components/PaymentGatewayModal';
import { LiveOrderTracker } from './components/LiveOrderTracker';
import { StoreLocator } from './components/StoreLocator';
import { LoyaltySection } from './components/LoyaltySection';
import { ReviewsSection } from './components/ReviewsSection';
import { PureVegModal } from './components/PureVegModal';
import { Footer } from './components/Footer';

import { 
  MENU_ITEMS, 
  MenuItem, 
  CartItem, 
  CustomizationOptions, 
  Order, 
  Coupon 
} from './data/momozaData';
import { Sparkles, Filter, SlidersHorizontal, CheckCircle2, ShieldCheck } from 'lucide-react';

export default function App() {
  // Navigation tab state
  const [activeTab, setActiveTab] = useState<'menu' | 'locator' | 'loyalty' | 'tracker' | 'about'>('menu');

  // Order Type (Delivery vs Takeaway)
  const [orderType, setOrderType] = useState<'delivery' | 'pickup' | 'dine_in'>('delivery');

  // Menu Search & Category Filters
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'momos' | 'teas' | 'coffees' | 'combos' | 'sides'>('all');
  const [onlyJain, setOnlyJain] = useState(false);
  const [sortBy, setSortBy] = useState<'popular' | 'rating' | 'price_low' | 'price_high'>('popular');

  // Modal States
  const [selectedMenuItem, setSelectedMenuItem] = useState<MenuItem | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isPaymentGatewayOpen, setIsPaymentGatewayOpen] = useState(false);
  const [isPureVegModalOpen, setIsPureVegModalOpen] = useState(false);

  // Cart State
  const [cartItems, setCartItems] = useState<CartItem[]>([]);

  // Loyalty Points State
  const [loyaltyPoints, setLoyaltyPoints] = useState<number>(280);

  // Orders History / Active Orders
  const [orders, setOrders] = useState<Order[]>([]);

  // Checkout payload state
  const [pendingOrderSummary, setPendingOrderSummary] = useState<{
    subtotal: number;
    discount: number;
    deliveryFee: number;
    tax: number;
    total: number;
    appliedCoupon: Coupon | null;
    deliveryAddress: {
      area: string;
      street: string;
      landmark: string;
      phone: string;
      name: string;
    };
    orderType: 'delivery' | 'pickup' | 'dine_in';
  }>({
    subtotal: 0,
    discount: 0,
    deliveryFee: 0,
    tax: 0,
    total: 0,
    appliedCoupon: null,
    deliveryAddress: {
      area: 'Malpani Chariali',
      street: 'KB Road',
      landmark: 'Near Malpani Complex',
      phone: '9854012345',
      name: 'Rahul Das'
    },
    orderType: 'delivery'
  });

  // Filtered & Sorted Menu Items
  const filteredMenuItems = MENU_ITEMS.filter((item) => {
    // Category match
    if (selectedCategory !== 'all' && item.category !== selectedCategory) return false;

    // Jain match
    if (onlyJain && !item.isJainAvailable) return false;

    // Search query match
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const nameMatch = item.name.toLowerCase().includes(q);
      const descMatch = item.description.toLowerCase().includes(q);
      const tagMatch = item.tags.some(t => t.toLowerCase().includes(q));
      if (!nameMatch && !descMatch && !tagMatch) return false;
    }

    return true;
  }).sort((a, b) => {
    if (sortBy === 'rating') return b.rating - a.rating;
    if (sortBy === 'price_low') return a.priceHalf - b.priceHalf;
    if (sortBy === 'price_high') return b.priceHalf - a.priceHalf;
    return b.reviewCount - a.reviewCount; // 'popular'
  });

  // Cart Actions
  const handleAddToCart = (
    item: MenuItem, 
    customization: CustomizationOptions, 
    quantity: number, 
    unitPrice: number
  ) => {
    const cartItemId = `${item.id}-${customization.portion}-${customization.cookingStyle}-${customization.spiceLevel}-${customization.extraDips.sort().join('_')}`;

    setCartItems((prev) => {
      const existing = prev.find((c) => c.id === cartItemId);
      if (existing) {
        return prev.map((c) =>
          c.id === cartItemId ? { ...c, quantity: c.quantity + quantity } : c
        );
      } else {
        return [...prev, { id: cartItemId, menuItem: item, customization, unitPrice, quantity }];
      }
    });

    setIsCartOpen(true);
  };

  const handleQuickAdd = (item: MenuItem) => {
    handleAddToCart(
      item,
      {
        portion: 'half',
        cookingStyle: 'steamed',
        spiceLevel: 'medium',
        extraDips: [],
        specialInstructions: ''
      },
      1,
      item.priceHalf
    );
  };

  const handleUpdateQuantity = (cartItemId: string, newQty: number) => {
    if (newQty <= 0) {
      handleRemoveItem(cartItemId);
      return;
    }
    setCartItems((prev) =>
      prev.map((item) => (item.id === cartItemId ? { ...item, quantity: newQty } : item))
    );
  };

  const handleRemoveItem = (cartItemId: string) => {
    setCartItems((prev) => prev.filter((item) => item.id !== cartItemId));
  };

  // Proceed to Payment Gateway
  const handleProceedToCheckout = (summary: typeof pendingOrderSummary) => {
    setPendingOrderSummary(summary);
    setIsCartOpen(false);
    setIsPaymentGatewayOpen(true);
  };

  // Payment Success Handler
  const handlePaymentSuccess = (newOrder: Order) => {
    setIsPaymentGatewayOpen(false);
    setCartItems([]);
    setOrders((prev) => [newOrder, ...prev]);
    setLoyaltyPoints((prev) => prev + newOrder.pointsEarned);
    setActiveTab('tracker');
  };

  const handleUpdateOrderStatus = (orderId: string, newStatus: Order['orderStatus']) => {
    setOrders((prev) =>
      prev.map((o) => (o.orderId === orderId ? { ...o, orderStatus: newStatus } : o))
    );
  };

  const handleRedeemReward = (cost: number, rewardTitle: string, couponCode: string) => {
    setLoyaltyPoints((prev) => Math.max(0, prev - cost));
  };

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-slate-800 font-['Plus_Jakarta_Sans',sans-serif] selection:bg-amber-500 selection:text-white flex flex-col justify-between">
      
      {/* Sticky Navigation Bar */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        cartCount={cartItems.reduce((acc, i) => acc + i.quantity, 0)}
        openCart={() => setIsCartOpen(true)}
        loyaltyPoints={loyaltyPoints}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        orderType={orderType}
        setOrderType={setOrderType}
        activeOrderCount={orders.filter(o => o.orderStatus !== 'delivered').length}
      />

      {/* Main Tab Views */}
      <main className="flex-1">
        
        {/* TAB 1: MENU & ORDERING */}
        {activeTab === 'menu' && (
          <div className="space-y-8">
            
            {/* Hero Brand Section */}
            <Hero
              onOrderNow={() => {
                const el = document.getElementById('menu-anchor');
                el?.scrollIntoView({ behavior: 'smooth' });
              }}
              onLocateStore={() => setActiveTab('locator')}
              onViewRewards={() => setActiveTab('loyalty')}
            />

            {/* Menu Filters Section */}
            <div id="menu-anchor" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 pt-4">
              
              {/* Categories Navigation Bar */}
              <div className="flex items-center justify-between gap-4 overflow-x-auto pb-2 border-b border-amber-900/10 scrollbar-none">
                <div className="flex items-center gap-2">
                  {[
                    { id: 'all', label: 'All Items 🥟' },
                    { id: 'momos', label: 'Pure Veg Momos 🥟' },
                    { id: 'teas', label: 'Assam Teas & Chai ☕' },
                    { id: 'coffees', label: 'Coffees & Coolers 🥤' },
                    { id: 'combos', label: 'Combos & Deals 🎁' },
                    { id: 'sides', label: 'Dips & Extras 🌶️' },
                  ].map((cat) => (
                    <button
                      key={cat.id}
                      onClick={() => setSelectedCategory(cat.id as any)}
                      className={`px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-bold transition-all shrink-0 ${
                        selectedCategory === cat.id
                          ? 'bg-amber-900 text-amber-100 shadow-md scale-102'
                          : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200/80'
                      }`}
                    >
                      {cat.label}
                    </button>
                  ))}
                </div>

                {/* Additional Quick Toggles */}
                <div className="flex items-center gap-3 shrink-0">
                  
                  {/* Jain Toggle */}
                  <label className="inline-flex items-center gap-1.5 bg-purple-50 hover:bg-purple-100 border border-purple-200 px-3 py-2 rounded-2xl text-xs font-bold text-purple-900 cursor-pointer transition-colors">
                    <input
                      type="checkbox"
                      checked={onlyJain}
                      onChange={(e) => setOnlyJain(e.target.checked)}
                      className="rounded text-purple-600 focus:ring-purple-500"
                    />
                    <span>Jain Friendly Only</span>
                  </label>

                  {/* Sort Selector */}
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as any)}
                    className="bg-white border border-slate-200 text-xs font-bold px-3 py-2 rounded-2xl text-slate-700 focus:ring-2 focus:ring-amber-500/30"
                  >
                    <option value="popular">Sort: Popularity</option>
                    <option value="rating">Sort: Rating (High to Low)</option>
                    <option value="price_low">Sort: Price (Low to High)</option>
                    <option value="price_high">Sort: Price (High to Low)</option>
                  </select>

                </div>
              </div>

              {/* Pure Veg Guarantee Ribbon Banner */}
              <div className="bg-emerald-950 text-emerald-100 p-3.5 rounded-2xl border border-emerald-500/30 flex items-center justify-between text-xs sm:text-sm">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0" />
                  <span>
                    <strong>100% Pure Veg Guarantee:</strong> All items prepared in a strictly vegetarian kitchen on KB Road, North Lakhimpur.
                  </span>
                </div>
                <button
                  onClick={() => setIsPureVegModalOpen(true)}
                  className="bg-emerald-500 text-slate-950 font-black text-xs px-3 py-1.5 rounded-xl hover:bg-emerald-400 transition-colors shrink-0"
                >
                  Learn More
                </button>
              </div>

              {/* Menu Grid */}
              {filteredMenuItems.length === 0 ? (
                <div className="bg-white rounded-3xl p-12 text-center border border-slate-200 max-w-md mx-auto space-y-3">
                  <span className="text-4xl">🔍</span>
                  <h3 className="text-lg font-bold font-['Outfit'] text-slate-800">No items found</h3>
                  <p className="text-xs text-slate-500">
                    Try adjusting your search terms or filter settings.
                  </p>
                  <button
                    onClick={() => { setSelectedCategory('all'); setSearchQuery(''); setOnlyJain(false); }}
                    className="bg-amber-600 text-white font-bold text-xs px-4 py-2 rounded-xl"
                  >
                    Reset Filters
                  </button>
                </div>
              ) : (
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredMenuItems.map((item) => (
                    <MenuItemCard
                      key={item.id}
                      item={item}
                      onSelect={(i) => setSelectedMenuItem(i)}
                      onQuickAdd={handleQuickAdd}
                    />
                  ))}
                </div>
              )}

            </div>

            {/* Customer Reviews Section */}
            <ReviewsSection />

          </div>
        )}

        {/* TAB 2: STORE LOCATOR */}
        {activeTab === 'locator' && <StoreLocator />}

        {/* TAB 3: LOYALTY REWARDS */}
        {activeTab === 'loyalty' && (
          <LoyaltySection
            loyaltyPoints={loyaltyPoints}
            onAddPoints={(pts) => setLoyaltyPoints(prev => prev + pts)}
            onRedeemReward={handleRedeemReward}
          />
        )}

        {/* TAB 4: LIVE ORDER TRACKER */}
        {activeTab === 'tracker' && (
          <LiveOrderTracker
            orders={orders}
            onUpdateOrderStatus={handleUpdateOrderStatus}
          />
        )}

      </main>

      {/* Footer */}
      <Footer
        setActiveTab={setActiveTab}
        openPureVegModal={() => setIsPureVegModalOpen(true)}
      />

      {/* Modals & Drawers */}
      
      {/* Item Customization Modal */}
      {selectedMenuItem && (
        <CustomizationModal
          item={selectedMenuItem}
          onClose={() => setSelectedMenuItem(null)}
          onAddToCart={handleAddToCart}
        />
      )}

      {/* Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onProceedToCheckout={handleProceedToCheckout}
        orderType={orderType}
        setOrderType={setOrderType}
      />

      {/* Integrated Payment Gateway Modal */}
      <PaymentGatewayModal
        isOpen={isPaymentGatewayOpen}
        onClose={() => setIsPaymentGatewayOpen(false)}
        orderSummary={pendingOrderSummary}
        cartItems={cartItems}
        onPaymentSuccess={handlePaymentSuccess}
      />

      {/* Pure Veg Guarantee Explanation Modal */}
      <PureVegModal
        isOpen={isPureVegModalOpen}
        onClose={() => setIsPureVegModalOpen(false)}
      />

    </div>
  );
}
