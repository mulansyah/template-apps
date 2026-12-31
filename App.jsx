import React, { useState, useEffect, useMemo, useRef, useId } from 'react';
import {
  House,
  ShoppingBag,
  UserRound,
  Bell,
  ChevronLeft,
  ChevronRight,
  Search,
  Plus,
  Minus,
  Trash2,
  CheckCircle2,
  Truck,
  ShieldCheck,
  CreditCard,
  Banknote,
  QrCode,
  Wallet,
  Building2,
  SlidersHorizontal,
  MapPin,
  Clock,
  Settings,
  HelpCircle,
  LogOut,
  X,
  Check,
  Sparkles,
  ShoppingCart
} from 'lucide-react';

// ============================================================================
// DESIGN TOKENS & CONSTANTS (From Blueprint)
// ============================================================================
const CATEGORIES = [
  { id: 'all', label: 'All' },
  { id: 'phones', label: 'Phones' },
  { id: 'audio', label: 'Audio' },
  { id: 'wearables', label: 'Wearables' },
  { id: 'accessories', label: 'Accessories' },
];

const PAYMENT_METHODS = [
  { id: 'qr_payment', label: 'DuitNow QR', desc: 'Instant scan & pay', icon: QrCode },
  { id: 'online_banking', label: 'FPX Online Banking', desc: 'Maybank, CIMB, Public Bank', icon: Building2 },
  { id: 'e_wallet', label: 'E-Wallet', desc: "Touch 'n Go, GrabPay", icon: Wallet },
  { id: 'bank_transfer', label: 'Bank Transfer', desc: 'Manual receipt upload', icon: CreditCard },
  { id: 'cash', label: 'Cash on Delivery', desc: 'Pay when item arrives', icon: Banknote },
];

const ORDER_STATUS_STEPS = ['pending', 'processing', 'shipped', 'completed'];

// ============================================================================
// PRODUCT ILLUSTRATION SVGs (Self-contained, crisp Apple-like product art)
// ============================================================================
function ProductArtwork({ type, color = '#1D1D1F', className = 'w-full h-full' }) {
  const accentFill = color;
  const gradientId = `phoneGrad-${useId().replace(/:/g, '')}`;
  switch (type) {
    case 'phone':
      return (
        <svg viewBox="0 0 200 200" className={className} fill="none">
          <defs>
            <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor={accentFill} />
              <stop offset="100%" stopColor="#3A3A3C" />
            </linearGradient>
          </defs>
          <rect x="58" y="20" width="84" height="160" rx="18" fill={`url(#${gradientId})`} />
          <rect x="62" y="24" width="76" height="152" rx="14" fill="#1C1C1E" />
          <rect x="66" y="28" width="68" height="144" rx="11" fill="#F2F2F7" fillOpacity="0.08" />
          <rect x="86" y="32" width="28" height="7" rx="3.5" fill="#000000" />
          <circle cx="100" cy="100" r="24" fill={accentFill} fillOpacity="0.2" />
          <circle cx="100" cy="100" r="10" fill={accentFill} fillOpacity="0.5" />
          <rect x="85" y="164" width="30" height="3" rx="1.5" fill="#FFFFFF" fillOpacity="0.35" />
        </svg>
      );
    case 'headphones':
      return (
        <svg viewBox="0 0 200 200" className={className} fill="none">
          <path d="M52 108C52 72.6538 73.4903 44 100 44C126.51 44 148 72.6538 148 108" stroke={accentFill} strokeWidth="14" strokeLinecap="round" />
          <path d="M58 104C58 74 76 50 100 50C124 50 142 74 142 104" stroke="#E5E5EA" strokeWidth="4" strokeLinecap="round" opacity="0.5" />
          <rect x="38" y="96" width="28" height="58" rx="14" fill={accentFill} />
          <rect x="134" y="96" width="28" height="58" rx="14" fill={accentFill} />
          <rect x="44" y="104" width="12" height="42" rx="6" fill="#000000" fillOpacity="0.18" />
          <rect x="144" y="104" width="12" height="42" rx="6" fill="#000000" fillOpacity="0.18" />
        </svg>
      );
    case 'earbuds':
      return (
        <svg viewBox="0 0 200 200" className={className} fill="none">
          <rect x="48" y="68" width="104" height="84" rx="28" fill="#FFFFFF" stroke="#D1D1D6" strokeWidth="2.5" />
          <line x1="48" y1="100" x2="152" y2="100" stroke="#E5E5EA" strokeWidth="2" />
          <rect x="86" y="96" width="28" height="8" rx="4" fill="#D1D1D6" />
          <circle cx="100" cy="120" r="3" fill="#248A3D" />
          <circle cx="78" cy="54" r="10" fill={accentFill} opacity="0.85" />
          <rect x="75" y="54" width="6" height="16" rx="3" fill={accentFill} opacity="0.85" />
          <circle cx="122" cy="54" r="10" fill={accentFill} opacity="0.85" />
          <rect x="119" y="54" width="6" height="16" rx="3" fill={accentFill} opacity="0.85" />
        </svg>
      );
    case 'watch':
      return (
        <svg viewBox="0 0 200 200" className={className} fill="none">
          <rect x="78" y="22" width="44" height="156" rx="14" fill={accentFill} fillOpacity="0.85" />
          <rect x="64" y="58" width="72" height="84" rx="20" fill="#1D1D1F" />
          <rect x="69" y="63" width="62" height="74" rx="16" fill="#000000" />
          <circle cx="100" cy="100" r="21" stroke="#0071E3" strokeWidth="4" strokeOpacity="0.3" />
          <path d="M100 79 A21 21 0 1 1 82 110" stroke="#0071E3" strokeWidth="4" strokeLinecap="round" />
          <path d="M100 86 V100 L110 106" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="136" y="84" width="6" height="18" rx="3" fill="#86868B" />
        </svg>
      );
    case 'charger':
    default:
      return (
        <svg viewBox="0 0 200 200" className={className} fill="none">
          <circle cx="100" cy="100" r="54" fill="#FFFFFF" stroke="#D1D1D6" strokeWidth="3" />
          <circle cx="100" cy="100" r="36" stroke={accentFill} strokeWidth="6" strokeOpacity="0.2" />
          <circle cx="100" cy="100" r="14" fill={accentFill} fillOpacity="0.15" />
          <path d="M98 86L90 102H100L96 116L110 96H100L104 86H98Z" fill="#0071E3" />
        </svg>
      );
  }
}

// ============================================================================
// CATALOG DATA (MYR Pricing)
// ============================================================================
const PRODUCTS = [
  {
    id: 'p-1',
    title: 'Aether Phone 16 Pro',
    category: 'phones',
    price: 4999,
    salePrice: 4699,
    stock: 12,
    badge: 'New',
    artwork: 'phone',
    description: 'Precision-engineered titanium frame with an ultra-bright OLED display, all-day battery life, and pro-grade computational camera system.',
    delivery: 'Free express delivery in 1–2 business days.',
    variants: [
      { id: 'v1', label: 'Titanium Black', color: '#1D1D1F' },
      { id: 'v2', label: 'Natural Silver', color: '#86868B' },
      { id: 'v3', label: 'Pacific Blue', color: '#0071E3' },
    ],
    featured: true,
    recommended: true,
  },
  {
    id: 'p-2',
    title: 'Studio Buds Pro 2',
    category: 'audio',
    price: 1099,
    salePrice: 899,
    stock: 25,
    badge: 'Save RM200',
    artwork: 'earbuds',
    description: 'Active noise cancellation with adaptive transparency, spatial audio tracking, and up to 30 hours of listening time with the MagSafe case.',
    delivery: 'Same-day dispatch for orders before 3 PM.',
    variants: [
      { id: 'v1', label: 'Pearl White', color: '#86868B' },
      { id: 'v2', label: 'Midnight', color: '#1D1D1F' },
    ],
    featured: true,
    recommended: false,
  },
  {
    id: 'p-3',
    title: 'Over-Ear Acoustic Max',
    category: 'audio',
    price: 2499,
    salePrice: null,
    stock: 8,
    badge: 'Popular',
    artwork: 'headphones',
    description: 'Anodized aluminum cups with memory foam ear cushions delivering high-fidelity lossless audio and industry-leading silence.',
    delivery: 'Free express delivery in 1–2 business days.',
    variants: [
      { id: 'v1', label: 'Space Gray', color: '#3A3A3C' },
      { id: 'v2', label: 'Deep Blue', color: '#1B4F72' },
    ],
    featured: true,
    recommended: true,
  },
  {
    id: 'p-4',
    title: 'Chrono Watch Series X',
    category: 'wearables',
    price: 1899,
    salePrice: 1749,
    stock: 15,
    badge: 'Best Seller',
    artwork: 'watch',
    description: 'Our thinnest display yet. Advanced health sensing, dual-frequency GPS, and seamless 50m water resistance for every workout.',
    delivery: 'Free express delivery in 1–2 business days.',
    variants: [
      { id: 'v1', label: 'Obsidian', color: '#1D1D1F' },
      { id: 'v2', label: 'Slate Blue', color: '#0071E3' },
      { id: 'v3', label: 'Forest Green', color: '#248A3D' },
    ],
    featured: true,
    recommended: true,
  },
  {
    id: 'p-5',
    title: 'MagCharge 25W Pad',
    category: 'accessories',
    price: 249,
    salePrice: 199,
    stock: 40,
    badge: 'Essential',
    artwork: 'charger',
    description: 'Snap into fast wireless charging with perfectly aligned magnets and a woven 2-meter braided USB-C cable.',
    delivery: 'Standard delivery in 2–4 business days.',
    variants: [
      { id: 'v1', label: 'Pure White', color: '#0071E3' },
    ],
    featured: false,
    recommended: true,
  },
  {
    id: 'p-6',
    title: 'Aether Phone 16 Air',
    category: 'phones',
    price: 3899,
    salePrice: null,
    stock: 18,
    badge: null,
    artwork: 'phone',
    description: 'Incredibly light and impossibly capable. Featuring a vibrant edge-to-edge display and effortless everyday speed.',
    delivery: 'Free express delivery in 1–2 business days.',
    variants: [
      { id: 'v1', label: 'Graphite', color: '#48484A' },
      { id: 'v2', label: 'Azure', color: '#0071E3' },
    ],
    featured: false,
    recommended: false,
  },
];

const INITIAL_NOTIFICATIONS = [
  {
    id: 'n-1',
    title: 'Order #ORD-8821 Shipped',
    message: 'Your Studio Buds Pro 2 are on the way via express courier.',
    time: '2h ago',
    read: false,
  },
  {
    id: 'n-2',
    title: 'New Year Special: Save RM300',
    message: 'Enjoy special pricing on Aether Phone 16 Pro this week only.',
    time: '1d ago',
    read: false,
  },
  {
    id: 'n-3',
    title: 'Welcome to Atelier Store',
    message: 'Get free express shipping on all orders over RM500.',
    time: '3d ago',
    read: true,
  },
];

const INITIAL_ORDERS = [
  {
    id: 'ORD-8821',
    date: '30 Dec 2026',
    status: 'shipped',
    paymentMethod: 'qr_payment',
    shipping: {
      fullName: 'Daniel Tan',
      phone: '+60 12-345 6789',
      address: 'No. 18, Jalan Bukit Bintang, 55100 Kuala Lumpur',
    },
    items: [
      {
        productId: 'p-2',
        title: 'Studio Buds Pro 2',
        variantLabel: 'Pearl White',
        price: 899,
        quantity: 1,
        artwork: 'earbuds',
        color: '#86868B',
      },
    ],
    subtotal: 899,
    shippingFee: 0,
    total: 899,
  },
];

// ============================================================================
// UTILITY HELPERS
// ============================================================================
const ROUTE_NAMES = new Set([
  'home', 'shop', 'profile', 'product_detail', 'cart', 'checkout',
  'order_detail', 'notifications',
]);

function getRouteFromHash() {
  if (typeof window === 'undefined') return { name: 'home', params: {} };
  const parts = window.location.hash.replace(/^#\/?/, '').split('/').filter(Boolean);
  const name = ROUTE_NAMES.has(parts[0]) ? parts[0] : 'home';
  let id;
  try {
    id = parts[1] ? decodeURIComponent(parts[1]) : undefined;
  } catch {
    id = undefined;
  }
  return {
    name,
    params: id && ['product_detail', 'order_detail'].includes(name) ? { id } : {},
  };
}

function getRouteHash(name, params = {}) {
  const safeName = ROUTE_NAMES.has(name) ? name : 'home';
  const id = params.id && ['product_detail', 'order_detail'].includes(safeName)
    ? `/${encodeURIComponent(params.id)}`
    : '';
  return `#/${safeName}${id}`;
}

function readStoredCart() {
  try {
    const saved = JSON.parse(localStorage.getItem('atelier_cart') || '[]');
    if (!Array.isArray(saved)) return [];
    return saved.reduce((items, item) => {
      const product = PRODUCTS.find((entry) => entry.id === item?.productId);
      const variant = product?.variants.find((entry) => entry.id === item?.variantId);
      if (!product || !variant || !Number.isInteger(item.quantity) || item.quantity < 1) return items;
      const quantity = Math.min(item.quantity, product.stock);
      if (quantity < 1) return items;
      items.push({
        productId: product.id,
        variantId: variant.id,
        variantLabel: variant.label,
        color: variant.color,
        title: product.title,
        artwork: product.artwork,
        price: getEffectivePrice(product),
        quantity,
        stock: product.stock,
      });
      return items;
    }, []);
  } catch {
    return [];
  }
}

function readStoredOrders() {
  try {
    const saved = JSON.parse(localStorage.getItem('atelier_orders') || 'null');
    if (!Array.isArray(saved)) return INITIAL_ORDERS;
    return saved.filter((order) =>
      order && typeof order.id === 'string' &&
      Array.isArray(order.items) && order.shipping &&
      Number.isFinite(order.total)
    );
  } catch {
    return INITIAL_ORDERS;
  }
}

function formatRM(amount) {
  return `RM${Number(amount).toLocaleString('en-MY', {
    minimumFractionDigits: amount % 1 === 0 ? 0 : 2,
    maximumFractionDigits: 2,
  })}`;
}

function getEffectivePrice(product) {
  return product.salePrice !== null && product.salePrice < product.price
    ? product.salePrice
    : product.price;
}

// ============================================================================
// REUSABLE UI KIT COMPONENTS (From Blueprint)
// ============================================================================
function PrimaryButton({ children, onClick, disabled = false, className = '', type = 'button', fullWidth = true }) {
  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={`${fullWidth ? 'w-full' : ''} inline-flex items-center justify-center gap-2 rounded-full bg-[#0071E3] px-5 py-3.5 text-[15px] font-semibold text-white transition-all duration-150 ease-out hover:bg-[#0077ED] active:scale-[0.98] disabled:opacity-40 disabled:active:scale-100 ${className}`}
    >
      {children}
    </button>
  );
}

function SecondaryButton({ children, onClick, disabled = false, className = '', type = 'button', fullWidth = true }) {
  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={`${fullWidth ? 'w-full' : ''} inline-flex items-center justify-center gap-2 rounded-full bg-[#F5F5F7] px-5 py-3.5 text-[15px] font-semibold text-[#1D1D1F] transition-all duration-150 ease-out hover:bg-[#E5E5EA] active:scale-[0.98] disabled:opacity-40 ${className}`}
    >
      {children}
    </button>
  );
}

function ProductPrice({ price, salePrice, size = 'sm' }) {
  const hasSale = salePrice !== null && salePrice < price;
  const mainClass =
    size === 'lg'
      ? 'text-[22px] font-semibold text-[#1D1D1F]'
      : 'text-[14px] font-semibold text-[#1D1D1F]';
  const strikeClass =
    size === 'lg'
      ? 'text-[15px] text-[#86868B] line-through'
      : 'text-[12px] text-[#86868B] line-through';

  return (
    <div className="flex items-baseline gap-1.5 flex-wrap">
      <span className={mainClass}>{formatRM(hasSale ? salePrice : price)}</span>
      {hasSale && <span className={strikeClass}>{formatRM(price)}</span>}
    </div>
  );
}

function ProductCard({ product, onSelect }) {
  return (
    <button
      type="button"
      onClick={() => onSelect(product.id)}
      className="group flex flex-col text-left transition-transform duration-150 ease-out active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0071E3] rounded-[12px]"
    >
      <div className="relative aspect-square w-full overflow-hidden rounded-[12px] bg-[#F5F5F7] p-3">
        {product.badge && (
          <span className="absolute left-2.5 top-2.5 z-10 rounded-full bg-white/90 backdrop-blur-sm px-2.5 py-0.5 text-[11px] font-medium text-[#1D1D1F] shadow-sm">
            {product.badge}
          </span>
        )}
        <div className="h-full w-full transition-transform duration-250 ease-out group-hover:scale-[1.04]">
          <ProductArtwork
            type={product.artwork}
            color={product.variants[0]?.color || '#1D1D1F'}
          />
        </div>
      </div>
      <div className="mt-2.5 space-y-0.5 px-0.5">
        <h3 className="text-[14px] font-medium leading-snug text-[#1D1D1F] line-clamp-1">
          {product.title}
        </h3>
        <ProductPrice price={product.price} salePrice={product.salePrice} size="sm" />
      </div>
    </button>
  );
}

function SectionHeader({ title, actionLabel, onAction }) {
  return (
    <div className="mb-3.5 flex items-center justify-between">
      <h2 className="text-[19px] font-semibold tracking-tight text-[#1D1D1F]">{title}</h2>
      {actionLabel && onAction && (
        <button
          type="button"
          onClick={onAction}
          className="inline-flex items-center gap-0.5 text-[14px] font-medium text-[#0071E3] transition-opacity hover:opacity-80"
        >
          {actionLabel}
          <ChevronRight className="h-4 w-4" />
        </button>
      )}
    </div>
  );
}

function QuantitySelector({ value, onChange, min = 1, max = 99 }) {
  return (
    <div className="inline-flex items-center rounded-full bg-[#F5F5F7] p-0.5">
      <button
        type="button"
        aria-label="Decrease quantity"
        disabled={value <= min}
        onClick={() => onChange(Math.max(min, value - 1))}
        className="flex h-7 w-7 items-center justify-center rounded-full text-[#1D1D1F] transition-colors hover:bg-white disabled:opacity-30"
      >
        <Minus className="h-3.5 w-3.5" />
      </button>
      <span className="min-w-[26px] text-center text-[13px] font-semibold text-[#1D1D1F]">
        {value}
      </span>
      <button
        type="button"
        aria-label="Increase quantity"
        disabled={value >= max}
        onClick={() => onChange(Math.min(max, value + 1))}
        className="flex h-7 w-7 items-center justify-center rounded-full text-[#1D1D1F] transition-colors hover:bg-white disabled:opacity-30"
      >
        <Plus className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}

function Toast({ message, visible }) {
  if (!visible) return null;
  return (
    <div role="status" aria-live="polite" aria-atomic="true" className="absolute left-1/2 top-16 z-50 w-max max-w-[90vw] -translate-x-1/2 animate-bounce-in">
      <div className="flex items-center gap-2 rounded-full bg-[#1D1D1F]/95 px-4 py-2.5 text-[13px] font-medium text-white shadow-lg backdrop-blur-md">
        <CheckCircle2 className="h-4 w-4 text-[#34C759]" />
        <span>{message}</span>
      </div>
    </div>
  );
}

function OrderStatusBadge({ status }) {
  const styles = {
    pending: 'bg-[#FFF4E5] text-[#B26A00]',
    processing: 'bg-[#E5F1FF] text-[#0071E3]',
    shipped: 'bg-[#E5F1FF] text-[#0071E3]',
    completed: 'bg-[#E8F5E9] text-[#248A3D]',
    cancelled: 'bg-[#FFEBEE] text-[#D70015]',
  };
  return (
    <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-semibold capitalize ${styles[status] || styles.pending}`}>
      {status}
    </span>
  );
}

// ============================================================================
// MAIN APPLICATION
// ============================================================================
export default function App() {
  // URL-backed navigation state
  const [route, setRoute] = useState(getRouteFromHash);

  // Prototype persistence: browser storage only, not a production data store.
  const [cart, setCart] = useState(readStoredCart);
  const [orders, setOrders] = useState(readStoredOrders);

  // Notifications State
  const [notifications, setNotifications] = useState(INITIAL_NOTIFICATIONS);

  // Toast State
  const [toast, setToast] = useState({ visible: false, message: '' });

  // Shop Filters
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortBy, setSortBy] = useState('featured');

  // Product Detail Variant State
  const [selectedVariantId, setSelectedVariantId] = useState(null);

  // Checkout Form State
  const [shippingForm, setShippingForm] = useState({
    fullName: 'Daniel Tan',
    phone: '+60 12-345 6789',
    address: 'No. 18, Jalan Bukit Bintang, 55100 Kuala Lumpur',
  });
  const [shippingErrors, setShippingErrors] = useState({});
  const [selectedPayment, setSelectedPayment] = useState('qr_payment');
  const [isPlacingOrder, setIsPlacingOrder] = useState(false);

  // Keep prototype data resilient when browser storage is unavailable.
  useEffect(() => {
    try {
      localStorage.setItem('atelier_cart', JSON.stringify(cart));
    } catch (error) {
      console.warn('Unable to persist cart in browser storage.', error);
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem('atelier_orders', JSON.stringify(orders));
    } catch (error) {
      console.warn('Unable to persist demo orders in browser storage.', error);
    }
  }, [orders]);

  const toastTimerRef = useRef(null);
  const checkoutTimerRef = useRef(null);

  useEffect(() => {
    if (!window.history.state?.atelierApp) {
      window.history.replaceState(
        { ...(window.history.state || {}), atelierApp: true },
        '',
        window.location.hash || getRouteHash('home')
      );
    }
    const syncRoute = () => {
      setRoute(getRouteFromHash());
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('popstate', syncRoute);
    return () => {
      window.removeEventListener('popstate', syncRoute);
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
      if (checkoutTimerRef.current) window.clearTimeout(checkoutTimerRef.current);
    };
  }, []);

  // Helper: Show toast with one managed timer.
  const showToast = (message) => {
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    setToast({ visible: true, message });
    toastTimerRef.current = window.setTimeout(() => {
      setToast({ visible: false, message: '' });
      toastTimerRef.current = null;
    }, 2200);
  };

  // URL-backed navigation helpers.
  const navigate = (name, params = {}) => {
    const nextRoute = ROUTE_NAMES.has(name) ? { name, params } : { name: 'home', params: {} };
    window.history.pushState({ atelierApp: true }, '', getRouteHash(nextRoute.name, nextRoute.params));
    setRoute(nextRoute);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const goBack = () => {
    if (window.history.state?.atelierApp && window.history.length > 1) {
      window.history.back();
      return;
    }
    navigate('home');
  };

  // Computed counts
  const cartCount = useMemo(() => cart.reduce((sum, item) => sum + item.quantity, 0), [cart]);
  const unreadCount = useMemo(() => notifications.filter((n) => !n.read).length, [notifications]);
  const cartSubtotal = useMemo(
    () => cart.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [cart]
  );
  const shippingFee = cartSubtotal >= 500 || cartSubtotal === 0 ? 0 : 15;
  const cartTotal = cartSubtotal + shippingFee;

  // Cart Actions
  const addToCart = (product, variant, qty = 1, openCart = false) => {
    if (!product || !variant || product.stock < 1) {
      showToast('This product is currently unavailable');
      return;
    }
    const requestedQty = Number.isFinite(qty) ? Math.floor(qty) : 1;
    const safeQty = Math.max(1, Math.min(product.stock, requestedQty));
    const effectivePrice = getEffectivePrice(product);
    setCart((prev) => {
      const existingIdx = prev.findIndex(
        (i) => i.productId === product.id && i.variantId === variant.id
      );
      if (existingIdx >= 0) {
        const updated = [...prev];
        updated[existingIdx] = {
          ...updated[existingIdx],
          quantity: Math.min(product.stock, updated[existingIdx].quantity + safeQty),
        };
        return updated;
      }
      return [
        ...prev,
        {
          productId: product.id,
          variantId: variant.id,
          variantLabel: variant.label,
          color: variant.color,
          title: product.title,
          artwork: product.artwork,
          price: effectivePrice,
          quantity: safeQty,
          stock: product.stock,
        },
      ];
    });
    if (openCart) {
      navigate('cart');
    } else {
      showToast(`Added ${product.title} to bag`);
    }
  };

  const updateCartQty = (productId, variantId, newQty) => {
    const product = PRODUCTS.find((item) => item.id === productId);
    if (!product) return;
    const quantity = Math.max(1, Math.min(product.stock, Math.floor(Number(newQty) || 1)));
    setCart((prev) =>
      prev.map((item) =>
        item.productId === productId && item.variantId === variantId
          ? { ...item, quantity, stock: product.stock, price: getEffectivePrice(product) }
          : item
      )
    );
  };

  const removeFromCart = (productId, variantId) => {
    setCart((prev) =>
      prev.filter((item) => !(item.productId === productId && item.variantId === variantId))
    );
    showToast('Item removed from bag');
  };

  // Place Order Action
  const handlePlaceOrder = () => {
    if (isPlacingOrder) return;
    const errors = {};
    if (!shippingForm.fullName.trim()) errors.fullName = 'Full name is required';
    if (!/^\+?[0-9][0-9\s()-]{7,18}$/.test(shippingForm.phone.trim())) {
      errors.phone = 'Enter a valid phone number';
    }
    if (!shippingForm.address.trim()) errors.address = 'Delivery address is required';
    if (!PAYMENT_METHODS.some((method) => method.id === selectedPayment)) {
      showToast('Select a valid payment method');
      return;
    }
    if (cart.length === 0) {
      showToast('Your bag is empty');
      navigate('cart');
      return;
    }
    const unavailableItem = cart.find((item) => {
      const product = PRODUCTS.find((entry) => entry.id === item.productId);
      const variant = product?.variants.find((entry) => entry.id === item.variantId);
      return !product || !variant || item.quantity > product.stock || product.stock < 1;
    });
    if (unavailableItem) {
      showToast('Review unavailable items in your bag');
      navigate('cart');
      return;
    }
    setShippingErrors(errors);

    if (Object.keys(errors).length > 0) {
      showToast('Please check your shipping details');
      return;
    }

    setIsPlacingOrder(true);
    checkoutTimerRef.current = window.setTimeout(() => {
      const orderId = `ORD-${Date.now()}`;
      const newOrder = {
        id: orderId,
        date: new Date().toLocaleDateString('en-GB', {
          day: '2-digit',
          month: 'short',
          year: 'numeric',
        }),
        status: 'processing',
        paymentMethod: selectedPayment,
        shipping: { ...shippingForm },
        items: cart.map((item) => ({ ...item })),
        subtotal: cartSubtotal,
        shippingFee,
        total: cartTotal,
      };
      setOrders((prev) => [newOrder, ...prev]);
      setNotifications((prev) => [
        {
          id: `n-${Date.now()}`,
          title: `Order #${orderId} Confirmed`,
          message: `We have received your order totalling ${formatRM(cartTotal)}.`,
          time: 'Just now',
          read: false,
        },
        ...prev,
      ]);
      setCart([]);
      setIsPlacingOrder(false);
      showToast('Order placed successfully!');
      navigate('order_detail', { id: orderId });
      checkoutTimerRef.current = null;
    }, 650);
  };

  // Filtered Shop Products
  const filteredProducts = useMemo(() => {
    let list = [...PRODUCTS];
    if (selectedCategory !== 'all') {
      list = list.filter((p) => p.category === selectedCategory);
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      list = list.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q)
      );
    }
    if (sortBy === 'price_asc') {
      list.sort((a, b) => getEffectivePrice(a) - getEffectivePrice(b));
    } else if (sortBy === 'price_desc') {
      list.sort((a, b) => getEffectivePrice(b) - getEffectivePrice(a));
    } else if (sortBy === 'featured') {
      list.sort((a, b) => Number(b.featured) - Number(a.featured));
    }
    return list;
  }, [selectedCategory, searchQuery, sortBy]);

  // Determine active bottom tab & chrome visibility
  const isMainTab = ['home', 'shop', 'profile'].includes(route.name);
  const showBack = !isMainTab;
  const headerTitles = {
    home: 'Atelier',
    shop: 'Shop',
    profile: 'Profile',
    product_detail: 'Product',
    cart: 'Bag',
    checkout: 'Checkout',
    order_detail: 'Order Details',
    notifications: 'Notifications',
  };

  // ============================================================================
  // PAGE RENDERERS
  // ============================================================================
  const renderHome = () => {
    const featured = PRODUCTS.filter((p) => p.featured);
    const recommended = PRODUCTS.filter((p) => p.recommended);

    return (
      <div className="space-y-7 pb-6">
        {/* Hero Banner */}
        <section className="relative overflow-hidden rounded-[20px] bg-[#1D1D1F] p-6 text-white">
          <div className="relative z-10 max-w-[65%] space-y-2.5">
            <span className="inline-flex items-center gap-1 rounded-full bg-white/15 px-2.5 py-0.5 text-[11px] font-medium backdrop-blur-sm">
              <Sparkles className="h-3 w-3" /> New Release
            </span>
            <h1 className="text-[24px] font-semibold leading-tight tracking-tight">
              Aether Phone 16 Pro
            </h1>
            <p className="text-[13px] leading-relaxed text-white/75">
              Titanium. So strong. So light. So Pro. Now from {formatRM(4699)}.
            </p>
            <div className="pt-1">
              <button
                type="button"
                onClick={() => navigate('product_detail', { id: 'p-1' })}
                className="inline-flex items-center gap-1 rounded-full bg-[#0071E3] px-4 py-2 text-[13px] font-semibold text-white transition-transform active:scale-95"
              >
                Buy Now <ChevronRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
          <div className="pointer-events-none absolute -right-4 -bottom-4 h-44 w-44 opacity-95">
            <ProductArtwork type="phone" color="#0071E3" />
          </div>
        </section>

        {/* Featured Categories */}
        <section>
          <SectionHeader title="Categories" />
          <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => {
                  setSelectedCategory(cat.id);
                  navigate('shop');
                }}
                className="shrink-0 rounded-full bg-[#F5F5F7] px-4 py-2 text-[13px] font-medium text-[#1D1D1F] transition-colors hover:bg-[#E5E5EA] active:scale-95"
              >
                {cat.label}
              </button>
            ))}
          </div>
        </section>

        {/* Featured Products */}
        <section>
          <SectionHeader
            title="Featured"
            actionLabel="View all"
            onAction={() => {
              setSelectedCategory('all');
              navigate('shop');
            }}
          />
          <div className="grid grid-cols-2 gap-3.5">
            {featured.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onSelect={(id) => {
                  setSelectedVariantId(null);
                  navigate('product_detail', { id });
                }}
              />
            ))}
          </div>
        </section>

        {/* Promotional Banner */}
        <section className="rounded-[18px] bg-[#F5F5F7] p-5">
          <div className="flex items-center justify-between gap-4">
            <div className="space-y-1">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[#0071E3]">
                Free Delivery
              </p>
              <h3 className="text-[17px] font-semibold text-[#1D1D1F]">
                Express shipping over RM500
              </h3>
              <p className="text-[13px] text-[#86868B]">
                Fast, insured doorstep delivery across Malaysia.
              </p>
            </div>
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white text-[#0071E3] shadow-sm">
              <Truck className="h-6 w-6" />
            </div>
          </div>
        </section>

        {/* Recommended Products */}
        <section>
          <SectionHeader title="Recommended for you" />
          <div className="grid grid-cols-2 gap-3.5">
            {recommended.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onSelect={(id) => {
                  setSelectedVariantId(null);
                  navigate('product_detail', { id });
                }}
              />
            ))}
          </div>
        </section>
      </div>
    );
  };

  const renderShop = () => (
    <div className="space-y-4 pb-6">
      {/* Search Bar */}
      <div className="relative">
        <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#86868B]" />
        <input
          type="text"
          aria-label="Search products"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search products..."
          className="w-full rounded-full bg-[#F5F5F7] py-2.5 pl-10 pr-9 text-[14px] text-[#1D1D1F] placeholder-[#86868B] outline-none transition-shadow focus:ring-2 focus:ring-[#0071E3]"
        />
        {searchQuery && (
          <button
            type="button"
            onClick={() => setSearchQuery('')}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-[#86868B]"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      {/* Category & Sort */}
      <div className="flex items-center justify-between gap-2">
        <div className="flex flex-1 gap-2 overflow-x-auto pb-1 no-scrollbar">
          {CATEGORIES.map((cat) => {
            const active = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`shrink-0 rounded-full px-3.5 py-1.5 text-[13px] font-medium transition-colors ${
                  active
                    ? 'bg-[#1D1D1F] text-white'
                    : 'bg-[#F5F5F7] text-[#1D1D1F] hover:bg-[#E5E5EA]'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex items-center justify-between text-[13px] text-[#86868B]">
        <span>{filteredProducts.length} items</span>
        <div className="inline-flex items-center gap-1.5">
          <SlidersHorizontal className="h-3.5 w-3.5" />
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="bg-transparent font-medium text-[#1D1D1F] outline-none"
          >
            <option value="featured">Featured</option>
            <option value="price_asc">Price: Low to High</option>
            <option value="price_desc">Price: High to Low</option>
          </select>
        </div>
      </div>

      {/* Product Grid */}
      {filteredProducts.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-[16px] bg-[#F5F5F7] py-14 text-center">
          <Search className="mb-3 h-8 w-8 text-[#86868B]" />
          <p className="text-[15px] font-semibold text-[#1D1D1F]">No products found</p>
          <p className="mt-1 text-[13px] text-[#86868B]">Try adjusting your search or filter.</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-3.5">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onSelect={(id) => {
                setSelectedVariantId(null);
                navigate('product_detail', { id });
              }}
            />
          ))}
        </div>
      )}
    </div>
  );

  const renderProductDetail = () => {
    const product = PRODUCTS.find((p) => p.id === route.params.id);
    if (!product) {
      return (
        <div className="py-16 text-center">
          <p className="text-[14px] text-[#86868B]">Product not found.</p>
          <SecondaryButton className="mt-4" onClick={() => navigate('shop')}>Back to Shop</SecondaryButton>
        </div>
      );
    }
    const activeVariant =
      product.variants.find((v) => v.id === selectedVariantId) || product.variants[0];
    const related = PRODUCTS.filter((p) => p.id !== product.id).slice(0, 2);

    return (
      <div className="space-y-6 pb-24">
        {/* Product Gallery */}
        <div className="relative aspect-square w-full overflow-hidden rounded-[20px] bg-[#F5F5F7] p-8">
          {product.badge && (
            <span className="absolute left-4 top-4 rounded-full bg-white px-3 py-1 text-[12px] font-medium text-[#1D1D1F] shadow-sm">
              {product.badge}
            </span>
          )}
          <ProductArtwork type={product.artwork} color={activeVariant.color} />
        </div>

        {/* Product Info */}
        <div className="space-y-2">
          <p className="text-[12px] font-semibold uppercase tracking-wider text-[#86868B]">
            {product.category}
          </p>
          <h1 className="text-[24px] font-semibold leading-tight tracking-tight text-[#1D1D1F]">
            {product.title}
          </h1>
          <ProductPrice price={product.price} salePrice={product.salePrice} size="lg" />
          <p className="text-[12px] font-medium text-[#248A3D]">
            In stock ({product.stock} available)
          </p>
        </div>

        {/* Variant Selector */}
        <div className="space-y-2.5 border-t border-[#E5E5EA] pt-5">
          <p className="text-[13px] font-medium text-[#1D1D1F]">
            Finish: <span className="text-[#86868B]">{activeVariant.label}</span>
          </p>
          <div className="flex flex-wrap gap-2.5">
            {product.variants.map((variant) => {
              const selected = variant.id === activeVariant.id;
              return (
                <button
                  key={variant.id}
                  type="button"
                  onClick={() => setSelectedVariantId(variant.id)}
                  className={`flex items-center gap-2 rounded-full border px-3.5 py-2 text-[13px] font-medium transition-all ${
                    selected
                      ? 'border-[#0071E3] bg-[#0071E3]/5 text-[#1D1D1F]'
                      : 'border-[#E5E5EA] bg-white text-[#1D1D1F]'
                  }`}
                >
                  <span
                    className="h-3.5 w-3.5 rounded-full border border-black/10"
                    style={{ backgroundColor: variant.color }}
                  />
                  {variant.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Description */}
        <div className="space-y-2 border-t border-[#E5E5EA] pt-5">
          <h3 className="text-[15px] font-semibold text-[#1D1D1F]">Overview</h3>
          <p className="text-[14px] leading-relaxed text-[#86868B]">{product.description}</p>
        </div>

        {/* Delivery Info */}
        <div className="space-y-3 rounded-[16px] bg-[#F5F5F7] p-4">
          <div className="flex items-start gap-3">
            <Truck className="mt-0.5 h-4 w-4 text-[#0071E3]" />
            <div>
              <p className="text-[13px] font-semibold text-[#1D1D1F]">Fast Delivery</p>
              <p className="text-[12px] text-[#86868B]">{product.delivery}</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <ShieldCheck className="mt-0.5 h-4 w-4 text-[#248A3D]" />
            <div>
              <p className="text-[13px] font-semibold text-[#1D1D1F]">1-Year Official Warranty</p>
              <p className="text-[12px] text-[#86868B]">14-day hassle-free return policy.</p>
            </div>
          </div>
        </div>

        {/* Related Products */}
        <div className="border-t border-[#E5E5EA] pt-5">
          <SectionHeader title="You may also like" />
          <div className="grid grid-cols-2 gap-3.5">
            {related.map((item) => (
              <ProductCard
                key={item.id}
                product={item}
                onSelect={(id) => {
                  setSelectedVariantId(null);
                  navigate('product_detail', { id });
                }}
              />
            ))}
          </div>
        </div>

      </div>
    );
  };

  const renderCart = () => (
    <div className="space-y-5 pb-24">
      {cart.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-[20px] bg-[#F5F5F7] py-16 text-center">
          <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-white text-[#86868B] shadow-sm">
            <ShoppingCart className="h-6 w-6" />
          </div>
          <h2 className="text-[17px] font-semibold text-[#1D1D1F]">Your bag is empty</h2>
          <p className="mt-1 max-w-[220px] text-[13px] text-[#86868B]">
            Explore our latest collection and add items to get started.
          </p>
          <div className="mt-5">
            <PrimaryButton fullWidth={false} onClick={() => navigate('shop')}>
              Start Shopping
            </PrimaryButton>
          </div>
        </div>
      ) : (
        <>
          <div className="divide-y divide-[#E5E5EA] rounded-[16px] bg-white">
            {cart.map((item) => (
              <div key={`${item.productId}-${item.variantId}`} className="flex gap-3.5 py-4 first:pt-0">
                <div className="h-20 w-20 shrink-0 rounded-[12px] bg-[#F5F5F7] p-2">
                  <ProductArtwork type={item.artwork} color={item.color} />
                </div>
                <div className="flex flex-1 flex-col justify-between">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="text-[14px] font-semibold text-[#1D1D1F]">{item.title}</h3>
                      <p className="text-[12px] text-[#86868B]">{item.variantLabel}</p>
                    </div>
                    <button
                      type="button"
                      aria-label="Remove item"
                      onClick={() => removeFromCart(item.productId, item.variantId)}
                      className="text-[#86868B] transition-colors hover:text-[#D70015]"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                  <div className="mt-2 flex items-center justify-between">
                    <span className="text-[14px] font-semibold text-[#1D1D1F]">
                      {formatRM(item.price * item.quantity)}
                    </span>
                    <QuantitySelector
                      value={item.quantity}
                      max={item.stock}
                      onChange={(qty) => updateCartQty(item.productId, item.variantId, qty)}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="space-y-2.5 rounded-[16px] bg-[#F5F5F7] p-4 text-[14px]">
            <h3 className="text-[15px] font-semibold text-[#1D1D1F]">Order Summary</h3>
            <div className="flex justify-between text-[#86868B]">
              <span>Subtotal</span>
              <span className="font-medium text-[#1D1D1F]">{formatRM(cartSubtotal)}</span>
            </div>
            <div className="flex justify-between text-[#86868B]">
              <span>Shipping</span>
              <span className="font-medium text-[#1D1D1F]">
                {shippingFee === 0 ? 'Free' : formatRM(shippingFee)}
              </span>
            </div>
            <div className="flex justify-between border-t border-[#E5E5EA] pt-2.5 text-[16px] font-semibold text-[#1D1D1F]">
              <span>Total</span>
              <span>{formatRM(cartTotal)}</span>
            </div>
          </div>

        </>
      )}
    </div>
  );

  const renderCheckout = () => (
    <div className="space-y-6 pb-24">
      {/* Shipping Info */}
      <section className="space-y-3">
        <h2 className="text-[16px] font-semibold text-[#1D1D1F]">Shipping Information</h2>
        <div className="space-y-3 rounded-[16px] bg-[#F5F5F7] p-4">
          <div>
            <label htmlFor="shipping-full-name" className="mb-1 block text-[12px] font-medium text-[#86868B]">Full Name</label>
            <input
              id="shipping-full-name"
              type="text"
              autoComplete="name"
              required
              value={shippingForm.fullName}
              onChange={(e) => setShippingForm({ ...shippingForm, fullName: e.target.value })}
              className="w-full rounded-[12px] border border-[#E5E5EA] bg-white px-3.5 py-2.5 text-[14px] text-[#1D1D1F] outline-none focus:border-[#0071E3]"
            />
            {shippingErrors.fullName && (
              <p className="mt-1 text-[12px] text-[#D70015]">{shippingErrors.fullName}</p>
            )}
          </div>
          <div>
            <label htmlFor="shipping-phone" className="mb-1 block text-[12px] font-medium text-[#86868B]">Phone Number</label>
            <input
              id="shipping-phone"
              type="tel"
              autoComplete="tel"
              inputMode="tel"
              required
              value={shippingForm.phone}
              onChange={(e) => setShippingForm({ ...shippingForm, phone: e.target.value })}
              className="w-full rounded-[12px] border border-[#E5E5EA] bg-white px-3.5 py-2.5 text-[14px] text-[#1D1D1F] outline-none focus:border-[#0071E3]"
            />
            {shippingErrors.phone && (
              <p className="mt-1 text-[12px] text-[#D70015]">{shippingErrors.phone}</p>
            )}
          </div>
          <div>
            <label htmlFor="shipping-address" className="mb-1 block text-[12px] font-medium text-[#86868B]">Delivery Address</label>
            <textarea
              id="shipping-address"
              autoComplete="street-address"
              required
              rows={2}
              value={shippingForm.address}
              onChange={(e) => setShippingForm({ ...shippingForm, address: e.target.value })}
              className="w-full rounded-[12px] border border-[#E5E5EA] bg-white px-3.5 py-2.5 text-[14px] text-[#1D1D1F] outline-none focus:border-[#0071E3]"
            />
            {shippingErrors.address && (
              <p className="mt-1 text-[12px] text-[#D70015]">{shippingErrors.address}</p>
            )}
          </div>
        </div>
      </section>

      {/* Payment Methods */}
      <section className="space-y-3">
        <h2 className="text-[16px] font-semibold text-[#1D1D1F]">Payment Method</h2>
        <div className="space-y-2">
          {PAYMENT_METHODS.map((pm) => {
            const Icon = pm.icon;
            const active = selectedPayment === pm.id;
            return (
              <button
                key={pm.id}
                type="button"
                onClick={() => setSelectedPayment(pm.id)}
                aria-pressed={active}
                className={`flex w-full items-center justify-between rounded-[14px] border p-3.5 text-left transition-all ${
                  active
                    ? 'border-[#0071E3] bg-[#0071E3]/5'
                    : 'border-[#E5E5EA] bg-white hover:bg-[#FAFAFA]'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className={`flex h-9 w-9 items-center justify-center rounded-full ${active ? 'bg-[#0071E3] text-white' : 'bg-[#F5F5F7] text-[#1D1D1F]'}`}>
                    <Icon className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-[14px] font-semibold text-[#1D1D1F]">{pm.label}</p>
                    <p className="text-[12px] text-[#86868B]">{pm.desc}</p>
                  </div>
                </div>
                <div className={`flex h-5 w-5 items-center justify-center rounded-full border ${active ? 'border-[#0071E3] bg-[#0071E3] text-white' : 'border-[#D1D1D6]'}`}>
                  {active && <Check className="h-3 w-3" />}
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Order Summary */}
      <section className="space-y-2.5 rounded-[16px] bg-[#F5F5F7] p-4 text-[14px]">
        <h3 className="text-[15px] font-semibold text-[#1D1D1F]">
          Order Summary ({cartCount} {cartCount === 1 ? 'item' : 'items'})
        </h3>
        <div className="flex justify-between text-[#86868B]">
          <span>Subtotal</span>
          <span className="font-medium text-[#1D1D1F]">{formatRM(cartSubtotal)}</span>
        </div>
        <div className="flex justify-between text-[#86868B]">
          <span>Shipping</span>
          <span className="font-medium text-[#1D1D1F]">
            {shippingFee === 0 ? 'Free' : formatRM(shippingFee)}
          </span>
        </div>
        <div className="flex justify-between border-t border-[#E5E5EA] pt-2.5 text-[16px] font-semibold text-[#1D1D1F]">
          <span>Total</span>
          <span>{formatRM(cartTotal)}</span>
        </div>
      </section>

    </div>
  );

  const renderOrderDetail = () => {
    const order = orders.find((o) => o.id === route.params.id);
    if (!order) {
      return (
        <div className="py-16 text-center text-[14px] text-[#86868B]">Order not found.</div>
      );
    }
    const stepIndex = ORDER_STATUS_STEPS.indexOf(order.status);
    const pmObj = PAYMENT_METHODS.find((m) => m.id === order.paymentMethod);

    return (
      <div className="space-y-5 pb-8">
        <div className="rounded-[18px] bg-[#F5F5F7] p-5 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[12px] text-[#86868B]">Order ID</p>
              <h2 className="text-[17px] font-semibold text-[#1D1D1F]">#{order.id}</h2>
            </div>
            <OrderStatusBadge status={order.status} />
          </div>

          {/* Progress Steps */}
          {order.status === 'cancelled' ? (
            <p className="rounded-xl bg-[#FFEBEE] px-3 py-2 text-[12px] font-medium text-[#D70015]">
              This order was cancelled.
            </p>
          ) : (
          <div className="flex items-center justify-between pt-2">
            {ORDER_STATUS_STEPS.map((st, idx) => {
              const done = stepIndex >= 0 && idx <= stepIndex;
              return (
                <div key={st} className="flex flex-1 flex-col items-center">
                  <div className={`flex h-6 w-6 items-center justify-center rounded-full text-[11px] font-semibold ${done ? 'bg-[#0071E3] text-white' : 'bg-white text-[#86868B]'}`}>
                    {done ? <Check className="h-3.5 w-3.5" /> : idx + 1}
                  </div>
                  <span className={`mt-1.5 text-[10px] font-medium capitalize ${done ? 'text-[#1D1D1F]' : 'text-[#86868B]'}`}>
                    {st}
                  </span>
                </div>
              );
            })}
          </div>
          )}
        </div>

        {/* Shipping Info */}
        <div className="space-y-2 rounded-[16px] border border-[#E5E5EA] p-4">
          <div className="flex items-center gap-2 text-[14px] font-semibold text-[#1D1D1F]">
            <MapPin className="h-4 w-4 text-[#0071E3]" /> Delivery Address
          </div>
          <p className="text-[13px] font-medium text-[#1D1D1F]">{order.shipping.fullName}</p>
          <p className="text-[13px] text-[#86868B]">{order.shipping.phone}</p>
          <p className="text-[13px] text-[#86868B]">{order.shipping.address}</p>
        </div>

        {/* Payment Info */}
        <div className="flex items-center justify-between rounded-[16px] border border-[#E5E5EA] p-4">
          <div className="flex items-center gap-2 text-[14px] font-semibold text-[#1D1D1F]">
            <CreditCard className="h-4 w-4 text-[#0071E3]" /> Payment
          </div>
          <span className="text-[13px] text-[#86868B]">{pmObj?.label || order.paymentMethod}</span>
        </div>

        {/* Ordered Items */}
        <div className="space-y-3 rounded-[16px] border border-[#E5E5EA] p-4">
          <h3 className="text-[14px] font-semibold text-[#1D1D1F]">Items</h3>
          {order.items.map((item, idx) => (
            <div key={idx} className="flex items-center gap-3">
              <div className="h-14 w-14 shrink-0 rounded-[10px] bg-[#F5F5F7] p-1.5">
                <ProductArtwork type={item.artwork} color={item.color} />
              </div>
              <div className="flex-1">
                <p className="text-[13px] font-semibold text-[#1D1D1F]">{item.title}</p>
                <p className="text-[12px] text-[#86868B]">
                  {item.variantLabel} · Qty {item.quantity}
                </p>
              </div>
              <span className="text-[13px] font-semibold text-[#1D1D1F]">
                {formatRM(item.price * item.quantity)}
              </span>
            </div>
          ))}
          <div className="flex justify-between border-t border-[#E5E5EA] pt-3 text-[15px] font-semibold text-[#1D1D1F]">
            <span>Total Paid</span>
            <span>{formatRM(order.total)}</span>
          </div>
        </div>

        <SecondaryButton onClick={() => navigate('home')}>Continue Shopping</SecondaryButton>
      </div>
    );
  };

  const renderNotifications = () => (
    <div className="space-y-3 pb-6">
      <div className="flex items-center justify-between">
        <span className="text-[13px] text-[#86868B]">{unreadCount} unread</span>
        {unreadCount > 0 && (
          <button
            type="button"
            onClick={() => setNotifications((prev) => prev.map((n) => ({ ...n, read: true })))}
            className="text-[13px] font-medium text-[#0071E3]"
          >
            Mark all as read
          </button>
        )}
      </div>

      {notifications.length === 0 && (
        <div className="rounded-[16px] bg-[#F5F5F7] py-12 text-center text-[14px] text-[#86868B]">
          No notifications yet.
        </div>
      )}
      {notifications.map((n) => (
        <button
          key={n.id}
          type="button"
          aria-label={`${n.read ? 'Read' : 'Mark as read'} notification: ${n.title}`}
          onClick={() =>
            setNotifications((prev) =>
              prev.map((item) => (item.id === n.id ? { ...item, read: true } : item))
            )
          }
          className={`block w-full cursor-pointer rounded-[16px] border p-4 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0071E3] ${
            n.read ? 'border-[#E5E5EA] bg-white' : 'border-[#0071E3]/30 bg-[#0071E3]/5'
          }`}
        >
          <div className="flex items-start justify-between gap-2">
            <h3 className="text-[14px] font-semibold text-[#1D1D1F]">{n.title}</h3>
            <span className="shrink-0 text-[11px] text-[#86868B]">{n.time}</span>
          </div>
          <p className="mt-1 text-[13px] text-[#86868B]">{n.message}</p>
        </button>
      ))}
    </div>
  );

  const renderProfile = () => (
    <div className="space-y-6 pb-6">
      {/* User Card */}
      <div className="flex items-center gap-4 rounded-[18px] bg-[#F5F5F7] p-5">
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#1D1D1F] text-[18px] font-semibold text-white">
          DT
        </div>
        <div>
          <h2 className="text-[17px] font-semibold text-[#1D1D1F]">Daniel Tan</h2>
          <p className="text-[13px] text-[#86868B]">daniel.tan@example.com</p>
        </div>
      </div>

      {/* Order History */}
      <section className="space-y-3">
        <SectionHeader title="Order History" />
        <div className="space-y-2.5">
          {orders.length === 0 && (
            <p className="rounded-[16px] bg-[#F5F5F7] px-4 py-8 text-center text-[13px] text-[#86868B]">
              No orders yet.
            </p>
          )}
          {orders.map((order) => (
            <button
              key={order.id}
              type="button"
              onClick={() => navigate('order_detail', { id: order.id })}
              className="flex w-full items-center justify-between rounded-[16px] border border-[#E5E5EA] bg-white p-4 text-left transition-colors hover:bg-[#FAFAFA]"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="text-[14px] font-semibold text-[#1D1D1F]">#{order.id}</span>
                  <OrderStatusBadge status={order.status} />
                </div>
                <p className="flex items-center gap-1.5 text-[12px] text-[#86868B]">
                  <Clock className="h-3.5 w-3.5" /> {order.date} · {order.items.length}{' '}
                  {order.items.length === 1 ? 'item' : 'items'}
                </p>
              </div>
              <div className="flex items-center gap-1 text-[14px] font-semibold text-[#1D1D1F]">
                {formatRM(order.total)}
                <ChevronRight className="h-4 w-4 text-[#86868B]" />
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Account Menu */}
      <section className="divide-y divide-[#E5E5EA] rounded-[16px] border border-[#E5E5EA] bg-white">
        {[
          { label: 'Saved Addresses', icon: MapPin, action: () => showToast('Default address active') },
          { label: 'App Settings', icon: Settings, action: () => showToast('Theme: Light (iOS)') },
          { label: 'Help & Support', icon: HelpCircle, action: () => showToast('Support hours: 9AM–9PM MYT') },
          { label: 'Sign Out', icon: LogOut, action: () => showToast('Demo session active'), danger: true },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.label}
              type="button"
              onClick={item.action}
              className="flex w-full items-center justify-between px-4 py-3.5 text-left transition-colors hover:bg-[#FAFAFA]"
            >
              <div className={`flex items-center gap-3 text-[14px] font-medium ${item.danger ? 'text-[#D70015]' : 'text-[#1D1D1F]'}`}>
                <Icon className="h-4 w-4" />
                {item.label}
              </div>
              <ChevronRight className="h-4 w-4 text-[#86868B]" />
            </button>
          );
        })}
      </section>
    </div>
  );

  // Page Router Switch
  const renderPage = () => {
    switch (route.name) {
      case 'home':
        return renderHome();
      case 'shop':
        return renderShop();
      case 'product_detail':
        return renderProductDetail();
      case 'cart':
        return renderCart();
      case 'checkout':
        return renderCheckout();
      case 'order_detail':
        return renderOrderDetail();
      case 'notifications':
        return renderNotifications();
      case 'profile':
        return renderProfile();
      default:
        return renderHome();
    }
  };

  const showBottomAction = ['product_detail', 'cart', 'checkout'].includes(route.name);
  const activeProduct = route.name === 'product_detail'
    ? PRODUCTS.find((product) => product.id === route.params.id)
    : null;
  const activeVariant = activeProduct
    ? activeProduct.variants.find((variant) => variant.id === selectedVariantId) || activeProduct.variants[0]
    : null;

  return (
    <div className="h-dvh w-full overflow-hidden bg-[#F5F5F7] font-sans text-[#1D1D1F] antialiased">
      {/* Custom scrollbar hiding helper */}
      <style>{`
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>

      {/* AppLayout: fixed viewport shell; only MainContent scrolls. */}
      <div className="relative mx-auto flex h-full w-full max-w-[500px] flex-col overflow-hidden bg-white shadow-sm sm:border-x sm:border-[#E5E5EA]">
        <Toast message={toast.message} visible={toast.visible} />

        {/* Header stays outside MainContent. */}
        <header className="z-30 flex h-[56px] shrink-0 items-center justify-between border-b border-[#E5E5EA]/70 bg-white/85 px-5 backdrop-blur-md">
          <div className="flex items-center gap-2">
            {showBack ? (
              <button
                type="button"
                aria-label="Go back"
                onClick={goBack}
                className="-ml-1.5 flex h-9 w-9 items-center justify-center rounded-full text-[#1D1D1F] transition-colors hover:bg-[#F5F5F7]"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
            ) : (
              <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#1D1D1F] text-[12px] font-bold text-white">
                A
              </div>
            )}
            <span className="text-[17px] font-semibold tracking-tight text-[#1D1D1F]">
              {headerTitles[route.name] || 'Atelier'}
            </span>
          </div>

          <div className="flex items-center gap-1">
            <button
              type="button"
              aria-label="Notifications"
              onClick={() => navigate('notifications')}
              className="relative flex h-9 w-9 items-center justify-center rounded-full text-[#1D1D1F] transition-colors hover:bg-[#F5F5F7]"
            >
              <Bell className="h-5 w-5" />
              {unreadCount > 0 && (
                <span className="absolute right-1.5 top-1.5 flex h-2 w-2 rounded-full bg-[#D70015]" />
              )}
            </button>

            <button
              type="button"
              aria-label="Shopping Bag"
              onClick={() => navigate('cart')}
              className="relative flex h-9 w-9 items-center justify-center rounded-full text-[#1D1D1F] transition-colors hover:bg-[#F5F5F7]"
            >
              <ShoppingBag className="h-5 w-5" />
              {cartCount > 0 && (
                <span className="absolute right-0.5 top-0.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#0071E3] px-1 text-[10px] font-semibold text-white">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </header>

        {/* Main Scrollable Content */}
        <main
          key={route.name === 'product_detail' || route.name === 'order_detail'
            ? `${route.name}:${route.params.id || ''}`
            : route.name}
          className="min-h-0 flex-1 overflow-x-hidden overflow-y-auto overscroll-contain px-5 pb-6 pt-5"
        >
          {renderPage()}
        </main>

        {/* Fixed Bottom Navigation (Only on main tabs) */}
        {isMainTab && (
          <nav
            aria-label="Bottom navigation"
            className="z-30 flex w-full shrink-0 items-center justify-around border-t border-[#E5E5EA]/80 bg-white/85 px-4 pb-3 pt-2.5 backdrop-blur-md"
          >
            {[
              { id: 'home', label: 'Home', icon: House },
              { id: 'shop', label: 'Shop', icon: ShoppingBag },
              { id: 'profile', label: 'Profile', icon: UserRound },
            ].map((item) => {
              const Icon = item.icon;
              const active = route.name === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => navigate(item.id)}
                  aria-current={active ? 'page' : undefined}
                  className={`flex flex-col items-center gap-1 px-5 py-0.5 transition-colors ${
                    active ? 'text-[#0071E3]' : 'text-[#86868B] hover:text-[#1D1D1F]'
                  }`}
                >
                  <Icon className="h-5 w-5" strokeWidth={active ? 2.25 : 1.75} />
                  <span className="text-[11px] font-medium">{item.label}</span>
                </button>
              );
            })}
          </nav>
        )}

        {/* BottomAction stays outside MainContent and is shown only on checkout. */}
        {showBottomAction && (
          <div className="z-40 flex w-full shrink-0 gap-2.5 border-t border-[#E5E5EA] bg-white/95 px-5 py-3 backdrop-blur-md">
            {route.name === 'product_detail' && activeProduct && activeVariant && (
              <>
                <SecondaryButton onClick={() => addToCart(activeProduct, activeVariant, 1, false)}>
                  Add to Bag
                </SecondaryButton>
                <PrimaryButton onClick={() => addToCart(activeProduct, activeVariant, 1, true)}>
                  Buy Now
                </PrimaryButton>
              </>
            )}
            {route.name === 'cart' && cart.length > 0 && (
              <PrimaryButton onClick={() => navigate('checkout')}>
                Checkout · {formatRM(cartTotal)}
              </PrimaryButton>
            )}
            {route.name === 'checkout' && (
              <PrimaryButton disabled={isPlacingOrder || cart.length === 0} onClick={handlePlaceOrder}>
                {isPlacingOrder ? 'Processing Order...' : `Place Order · ${formatRM(cartTotal)}`}
              </PrimaryButton>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
