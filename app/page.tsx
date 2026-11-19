"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Search,
  ShoppingBag,
  Heart,
  Menu,
  X,
  Plus,
  Minus,
  Trash2,
  ArrowUpLeft,
  ArrowLeft,
  Star,
  Cake,
  Croissant,
  Cookie,
  IceCreamBowl,
  Candy,
  Wheat,
  Clock3,
  Truck,
  ShieldCheck,
  Sparkles,
  ArrowDownLeft,
  Check,
} from "lucide-react";

const C = {
  cream: "#F7F5EF",
  paper: "#FFFEFA",
  dark: "#211D1A",
  brown: "#51463D",
  muted: "#887C70",
  line: "#E7DFD4",
  beige: "#EEE9E0",
  terracotta: "#B66A45",
  terracottaDark: "#945137",
  copper: "#D49A78",
  paleCopper: "#F1E4D9",
};

const categories = [
  {
    name: "کیک",
    image:
      "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=900&q=90",
    description: "برای شیرین‌ترین لحظه‌ها",
    icon: Cake,
  },
  {
    name: "شیرینی",
    image:
      "https://images.unsplash.com/photo-1558301211-0d8c8ddee6ec?w=900&q=90",
    description: "ظرافت در هر تکه",
    icon: Croissant,
  },
  {
    name: "کوکی",
    image:
      "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=900&q=90",
    description: "ترد، تازه و دوست‌داشتنی",
    icon: Cookie,
  },
  {
    name: "دسر",
    image:
      "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=900&q=90",
    description: "یک تجربه لطیف و متفاوت",
    icon: IceCreamBowl,
  },
  {
    name: "شکلات",
    image:
      "https://images.unsplash.com/photo-1511381939415-e44015466834?w=900&q=90",
    description: "لذت خالص شکلات",
    icon: Candy,
  },
  {
    name: "نان و کروسان",
    image:
      "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=900&q=90",
    description: "عطر نان تازه",
    icon: Wheat,
  },
];

const products = [
  {
    id: 1,
    name: "کیک شکلاتی بلژیکی",
    category: "کیک",
    price: 485000,
    oldPrice: 550000,
    rating: "۴.۹",
    tag: "پیشنهاد سرآشپز",
    image:
      "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=900&q=90",
    description: "گاناش شکلات تلخ، لایه‌های لطیف و خامه دست‌ساز",
  },
  {
    id: 2,
    name: "کیک ردولوت",
    category: "کیک",
    price: 420000,
    oldPrice: 470000,
    rating: "۵.۰",
    tag: "محبوب",
    image:
      "https://images.unsplash.com/photo-1586788680434-30d324b2d46f?w=900&q=90",
    description: "کیک مخملی با کرم پنیری مخصوص",
  },
  {
    id: 3,
    name: "کیک وانیلی توت‌فرنگی",
    category: "کیک",
    price: 390000,
    rating: "۴.۸",
    tag: "",
    image:
      "https://images.unsplash.com/photo-1562777717-dc6984f65a63?w=900&q=90",
    description: "ترکیب وانیل لطیف و توت‌فرنگی تازه",
  },
  {
    id: 4,
    name: "کیک کارامل",
    category: "کیک",
    price: 450000,
    rating: "۴.۹",
    tag: "جدید",
    image:
      "https://images.unsplash.com/photo-1542826438-bd32f43d626f?w=900&q=90",
    description: "لایه‌های نرم با کرم و سس کارامل",
  },
  {
    id: 5,
    name: "ماکارون فرانسوی",
    category: "شیرینی",
    price: 165000,
    rating: "۴.۹",
    tag: "تازه",
    image:
      "https://images.unsplash.com/photo-1569864358642-9d1684040f43?w=900&q=90",
    description: "پوسته لطیف با مغزی نرم و طعم‌های متنوع",
  },
  {
    id: 6,
    name: "شیرینی دانمارکی",
    category: "شیرینی",
    price: 115000,
    rating: "۴.۷",
    tag: "",
    image:
      "https://images.unsplash.com/photo-1509365465985-25d11c17e812?w=900&q=90",
    description: "خمیر لایه‌ای با کرم و عطر کره",
  },
  {
    id: 7,
    name: "تارت میوه‌ای",
    category: "شیرینی",
    price: 185000,
    rating: "۴.۸",
    tag: "محبوب",
    image:
      "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=900&q=90",
    description: "کرم وانیلی با میوه‌های تازه فصل",
  },
  {
    id: 8,
    name: "شیرینی خامه‌ای",
    category: "شیرینی",
    price: 135000,
    rating: "۴.۸",
    tag: "",
    image:
      "https://images.unsplash.com/photo-1558301211-0d8c8ddee6ec?w=900&q=90",
    description: "خامه تازه با بافتی سبک و لطیف",
  },
  {
    id: 9,
    name: "کوکی شکلات تلخ",
    category: "کوکی",
    price: 95000,
    rating: "۴.۷",
    tag: "",
    image:
      "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=900&q=90",
    description: "بافت نرم با تکه‌های شکلات دست‌ساز",
  },
  {
    id: 10,
    name: "کوکی ردولوت",
    category: "کوکی",
    price: 105000,
    rating: "۴.۸",
    tag: "جدید",
    image:
      "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=900&q=90",
    description: "کوکی لطیف با طعم شکلات و کرم پنیر",
  },
  {
    id: 11,
    name: "کوکی کره‌ای",
    category: "کوکی",
    price: 85000,
    rating: "۴.۶",
    tag: "",
    image:
      "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=900&q=90",
    description: "کوکی خوش‌عطر با کره تازه",
  },
  {
    id: 12,
    name: "چیزکیک کلاسیک",
    category: "دسر",
    price: 245000,
    rating: "۴.۸",
    tag: "",
    image:
      "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=900&q=90",
    description: "بافت خامه‌ای با پایه بیسکویتی کره‌ای",
  },
  {
    id: 13,
    name: "تیرامیسو ایتالیایی",
    category: "دسر",
    price: 225000,
    rating: "۴.۹",
    tag: "پیشنهاد ویژه",
    image:
      "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=900&q=90",
    description: "قهوه، ماسکارپونه و لایه‌های لطیف",
  },
  {
    id: 14,
    name: "پاناکوتا وانیلی",
    category: "دسر",
    price: 175000,
    rating: "۴.۷",
    tag: "",
    image:
      "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=900&q=90",
    description: "دسری لطیف با سس میوه‌ای",
  },
  {
    id: 15,
    name: "براونی شکلاتی",
    category: "شکلات",
    price: 145000,
    rating: "۴.۹",
    tag: "محبوب",
    image:
      "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=900&q=90",
    description: "شکلات غلیظ با مغز لطیف و مرطوب",
  },
  {
    id: 16,
    name: "ترافل شکلاتی",
    category: "شکلات",
    price: 155000,
    rating: "۴.۸",
    tag: "",
    image:
      "https://images.unsplash.com/photo-1511381939415-e44015466834?w=900&q=90",
    description: "توپک‌های شکلاتی با روکش کاکائو",
  },
  {
    id: 17,
    name: "شکلات دست‌ساز",
    category: "شکلات",
    price: 195000,
    rating: "۴.۹",
    tag: "ویژه",
    image:
      "https://images.unsplash.com/photo-1548907040-4d42c2e7e5b4?w=900&q=90",
    description: "شکلات مرغوب با طعمی عمیق و ماندگار",
  },
  {
    id: 18,
    name: "کروسان کره‌ای",
    category: "نان و کروسان",
    price: 125000,
    rating: "۴.۸",
    tag: "",
    image:
      "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=900&q=90",
    description: "لایه‌های ترد با عطر کره تازه",
  },
  {
    id: 19,
    name: "کروسان شکلاتی",
    category: "نان و کروسان",
    price: 155000,
    rating: "۴.۹",
    tag: "محبوب",
    image:
      "https://images.unsplash.com/photo-1530610476181-d83430b64dcd?w=900&q=90",
    description: "کروسان طلایی با مغزی شکلاتی",
  },
  {
    id: 20,
    name: "نان دارچینی",
    category: "نان و کروسان",
    price: 110000,
    rating: "۴.۷",
    tag: "",
    image:
      "https://images.unsplash.com/photo-1509365465985-25d11c17e812?w=900&q=90",
    description: "نان نرم با دارچین و عطر کره",
  },
];

const formatPrice = (price: number) => price.toLocaleString("fa-IR") + " تومان";

function InstagramMark() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" aria-hidden="true">
      <rect
        x="3"
        y="3"
        width="18"
        height="18"
        rx="5"
        stroke="currentColor"
        strokeWidth="1.7"
      />
      <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.7" />
      <circle cx="17.5" cy="6.8" r="1.1" fill="currentColor" />
    </svg>
  );
}

export default function Home() {
  const [cart, setCart] = useState<{ id: number; quantity: number }[]>([]);
  const [favorites, setFavorites] = useState<number[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("همه");
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const savedCart = localStorage.getItem("hamix-cart");
      const savedFavorites = localStorage.getItem("hamix-favorites");

      if (savedCart) setCart(JSON.parse(savedCart));
      if (savedFavorites) setFavorites(JSON.parse(savedFavorites));
    } catch {
      localStorage.removeItem("hamix-cart");
      localStorage.removeItem("hamix-favorites");
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (ready) localStorage.setItem("hamix-cart", JSON.stringify(cart));
  }, [cart, ready]);

  useEffect(() => {
    if (ready)
      localStorage.setItem("hamix-favorites", JSON.stringify(favorites));
  }, [favorites, ready]);

  useEffect(() => {
    document.body.style.overflow = cartOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [cartOpen]);

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesCategory =
        category === "همه" || product.category === category;
      const matchesSearch = product.name
        .toLowerCase()
        .includes(search.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [category, search]);

  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);

  const cartTotal = cart.reduce((total, item) => {
    const product = products.find((p) => p.id === item.id);
    return total + (product?.price || 0) * item.quantity;
  }, 0);

  const navigateTo = (id: string) => {
    setMobileOpen(false);
    window.setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }, 180);
  };

  const addToCart = (id: number) => {
    setCart((previous) => {
      const existing = previous.find((item) => item.id === id);
      if (existing) {
        return previous.map((item) =>
          item.id === id ? { ...item, quantity: item.quantity + 1 } : item,
        );
      }
      return [...previous, { id, quantity: 1 }];
    });
  };

  const changeQuantity = (id: number, amount: number) => {
    setCart((previous) =>
      previous
        .map((item) =>
          item.id === id ? { ...item, quantity: item.quantity + amount } : item,
        )
        .filter((item) => item.quantity > 0),
    );
  };

  const toggleFavorite = (id: number) => {
    setFavorites((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id],
    );
  };

  const selectCategory = (name: string) => {
    setCategory(name);
    navigateTo("products");
  };

  const navItems = [
    { label: "خانه", id: "home" },
    { label: "دنیای حامیکس", id: "categories" },
    { label: "فروشگاه", id: "products" },
    { label: "داستان ما", id: "story" },
    { label: "ارتباط با ما", id: "contact" },
  ];

  return (
    <main
      dir="rtl"
      className="min-h-screen bg-[#f7f5ef] pt-[82px] text-[#211d1a]"
    >

      {/* HEADER */}
      <header className="fixed inset-x-0 top-0 z-50 border-b border-[#e8e2d8]/80 bg-[#f7f5ef]/90 shadow-sm backdrop-blur-2xl">
        <div className="mx-auto flex h-[76px] max-w-[1440px] items-center justify-between px-5 lg:h-[88px] lg:px-12">
          <button
            onClick={() => setMobileOpen((value) => !value)}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#DED7CC] text-[#51463D] transition hover:border-[#B66A45] hover:bg-[#F1E4D9] lg:hidden"
            aria-label="باز کردن منو"
          >
            <AnimatePresence mode="wait" initial={false}>
              {mobileOpen ? (
                <motion.span
                  key="close"
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                >
                  <X size={19} />
                </motion.span>
              ) : (
                <motion.span
                  key="menu"
                  initial={{ rotate: 90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: -90, opacity: 0 }}
                >
                  <Menu size={19} />
                </motion.span>
              )}
            </AnimatePresence>
          </button>

          <nav className="hidden items-center gap-7 text-[11px] font-semibold text-[#71665C] xl:gap-9 lg:flex">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  navigateTo(item.id);
                }}
                className="group relative py-2 transition hover:text-[#B66A45]"
              >
                {item.label}
                <span className="absolute inset-x-0 -bottom-1 h-px origin-right scale-x-0 bg-[#B66A45] transition-transform duration-300 group-hover:scale-x-100" />
              </a>
            ))}
          </nav>

          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              navigateTo("home");
            }}
            className="absolute left-1/2 -translate-x-1/2 text-center lg:static lg:translate-x-0"
          >
            <div className="text-[29px] font-black leading-none tracking-[-2px] text-[#211D1A] sm:text-[32px]">
              HAMIX<span className="text-[#B66A45]">.</span>
            </div>
            <div className="mt-1.5 text-[7px] font-medium tracking-[4px] text-[#887C70]">
              PATISSERIE
            </div>
          </a>

          <div className="flex items-center gap-2.5">
            <button
              onClick={() => navigateTo("products")}
              className="hidden h-11 w-11 items-center justify-center rounded-full border border-[#DED7CC] text-[#51463D] transition hover:border-[#B66A45] hover:bg-[#F1E4D9] hover:text-[#B66A45] sm:flex"
              aria-label="رفتن به جست‌وجوی محصولات"
            >
              <Search size={18} strokeWidth={1.7} />
            </button>

            <button
              onClick={() => setCartOpen(true)}
              className="group relative flex h-11 items-center gap-2 rounded-full border border-[#DED7CC] bg-[#FFFEFA] px-2.5 pl-3 text-[#211D1A] shadow-[0_3px_12px_rgba(33,29,26,0.04)] transition-all duration-300 hover:border-[#B66A45] hover:bg-[#211D1A] hover:text-white sm:gap-3 sm:pl-4"
              aria-label="باز کردن سبد خرید"
            >
              <span className="relative flex h-8 w-8 items-center justify-center rounded-full bg-[#F1E4D9] text-[#B66A45] transition group-hover:bg-[#B66A45] group-hover:text-white">
                <ShoppingBag size={17} strokeWidth={1.8} />
                {cartCount > 0 && (
                  <span className="absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full border-2 border-[#FFFEFA] bg-[#B66A45] group-hover:border-[#211D1A]" />
                )}
              </span>
              <span className="hidden text-[11px] font-bold sm:block">
                سبد خرید
              </span>
              <span className="flex h-7 min-w-7 items-center justify-center rounded-full bg-[#B66A45] px-2 text-[10px] font-bold text-white transition group-hover:bg-white group-hover:text-[#211D1A]">
                {cartCount.toLocaleString("fa-IR")}
              </span>
            </button>
          </div>
        </div>

        <AnimatePresence>
          {mobileOpen && (
            <motion.nav
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="overflow-hidden border-t border-[#E7DFD4] bg-[#F7F5EF] lg:hidden"
            >
              <div className="mx-auto flex max-w-[1440px] flex-col px-6 py-5">
                {navItems.map((item, index) => (
                  <motion.a
                    key={item.id}
                    href={`#${item.id}`}
                    initial={{ opacity: 0, x: 12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.045 }}
                    onClick={(e) => {
                      e.preventDefault();
                      navigateTo(item.id);
                    }}
                    className="flex items-center justify-between border-b border-[#E7DFD4] py-4 text-sm font-semibold text-[#51463D] transition hover:text-[#B66A45] last:border-0"
                  >
                    {item.label}
                    <ArrowUpLeft size={16} className="text-[#B66A45]" />
                  </motion.a>
                ))}
                <div className="mt-4 flex items-center justify-between rounded-xl bg-[#EEE9E0] px-4 py-3">
                  <span className="text-[10px] text-[#887C70]">
                    HAMIX PATISSERIE
                  </span>
                  <span className="text-[10px] font-bold tracking-widest text-[#B66A45]">
                    EST. WITH LOVE
                  </span>
                </div>
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>

      {/* HERO */}
      <section
        id="home"
        className="scroll-mt-28 mx-auto max-w-[1440px] px-5 pb-20 pt-7 lg:px-12 lg:pb-28 lg:pt-10"
      >
        <div className="relative grid min-h-[590px] overflow-hidden rounded-[26px] bg-[#EEE9E0] lg:grid-cols-[0.95fr_1.05fr] lg:rounded-[34px]">
          <div className="pointer-events-none absolute -right-32 -top-32 h-80 w-80 rounded-full border border-[#D49A78]/20" />
          <div className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full border border-[#D49A78]/20" />

          <div className="relative z-10 flex flex-col justify-center px-7 py-14 sm:px-12 lg:px-16 lg:py-20">
            <div className="mb-8 flex items-center gap-3 text-[9px] font-bold tracking-[3px] text-[#B66A45] sm:text-[10px]">
              <span className="h-px w-9 bg-[#B66A45]" />
              THE ART OF SWEETNESS
              <Sparkles size={14} />
            </div>

            <h1 className="max-w-[570px] text-[42px] font-black leading-[1.65] tracking-tight text-[#211D1A] sm:text-5xl lg:text-[66px]">
              طعم ظرافت،
              <br />
              <span className="relative inline-block text-[#B66A45]">
                هنر شیرینی.
                <span className="absolute -bottom-1 right-0 h-1 w-2/3 rounded-full bg-[#D49A78]/40" />
              </span>
            </h1>

            <p className="mt-7 max-w-[420px] text-[13px] leading-9 text-[#756B61] sm:text-sm">
              جایی که هنر، کیفیت و طعم در کنار هم قرار می‌گیرند. مجموعه‌ای از
              شیرینی‌های دست‌ساز برای لحظه‌هایی که ارزش متفاوت بودن دارند.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-5">
              <button
                onClick={() => navigateTo("products")}
                className="group flex items-center gap-5 rounded-full bg-[#B66A45] px-7 py-4 text-xs font-bold text-white shadow-[0_9px_24px_rgba(182,106,69,0.2)] transition duration-300 hover:-translate-y-1 hover:bg-[#945137] hover:shadow-[0_12px_28px_rgba(182,106,69,0.28)]"
              >
                کشف مجموعه
                <ArrowLeft
                  size={17}
                  className="transition group-hover:-translate-x-1"
                />
              </button>
              <button
                onClick={() => navigateTo("story")}
                className="border-b border-[#BDAE9F] pb-2 text-xs font-semibold text-[#51463D] transition hover:border-[#B66A45] hover:text-[#B66A45]"
              >
                بیشتر درباره ما
              </button>
            </div>

            <div className="mt-14 flex items-center gap-7 border-t border-[#D9D0C3] pt-7 sm:gap-9">
              <div>
                <p className="text-xl font-black text-[#211D1A]">۱۰۰٪</p>
                <p className="mt-1.5 text-[10px] text-[#887C70]">
                  تازه و روزانه
                </p>
              </div>
              <div className="h-10 w-px bg-[#D9D0C3]" />
              <div>
                <p className="text-xl font-black text-[#211D1A]">Premium</p>
                <p className="mt-1.5 text-[10px] text-[#887C70]">
                  کیفیت انتخاب‌شده
                </p>
              </div>
            </div>
          </div>

          <div className="relative min-h-[360px] overflow-hidden bg-[#D9C9B7] lg:min-h-[590px]">
            <img
              src="https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=1400&q=95"
              alt="کیک شکلاتی دست‌ساز"
              className="absolute inset-0 h-full w-full object-cover transition duration-[1200ms] hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#211D1A]/45 via-transparent to-[#211D1A]/10" />
            <div className="absolute inset-0 bg-gradient-to-l from-transparent to-[#211D1A]/10" />

            <div className="absolute bottom-8 right-7 flex items-center gap-4 text-white lg:bottom-12 lg:right-12">
              <div className="h-px w-12 bg-white/70" />
              <div>
                <p className="text-[9px] tracking-[3px]">
                  SIGNATURE COLLECTION
                </p>
                <p className="mt-2 text-lg font-bold">هنر در هر برش</p>
              </div>
            </div>

            <div className="absolute left-6 top-6 rounded-xl border border-white/50 bg-white/10 px-4 py-3 text-center text-white backdrop-blur-md">
              <p className="text-[8px] tracking-[3px]">EST.</p>
              <p className="mt-1 text-sm font-bold tracking-widest">HAMIX</p>
            </div>

            <div className="absolute bottom-7 left-7 hidden h-20 w-20 items-center justify-center rounded-full border border-white/40 text-white/90 backdrop-blur-sm lg:flex">
              <div className="text-center">
                <Sparkles size={18} className="mx-auto" />
                <span className="mt-1 block text-[7px] tracking-[2px]">
                  HANDMADE
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* INTRO */}
      <section className="mx-auto max-w-[1440px] px-5 pb-24 lg:px-12">
        <div className="grid gap-8 border-y border-[#E5DED3] py-10 md:grid-cols-3">
          {[
            {
              icon: ShieldCheck,
              title: "انتخاب مواد اولیه",
              desc: "کیفیت از اولین مرحله آغاز می‌شود.",
            },
            {
              icon: Clock3,
              title: "تازگی هر روز",
              desc: "تهیه تازه برای حفظ بهترین طعم.",
            },
            {
              icon: Truck,
              title: "ارسال با دقت",
              desc: "بسته‌بندی حرفه‌ای برای حفظ کیفیت.",
            },
          ].map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
              className="flex items-center gap-5"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[#DCD2C6] bg-[#FFFEFA] text-[#B66A45] shadow-sm">
                <item.icon size={21} strokeWidth={1.5} />
              </div>
              <div>
                <h3 className="text-sm font-bold">{item.title}</h3>
                <p className="mt-2 text-xs text-[#8A7F74]">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CATEGORIES */}
      <section
        id="categories"
        className="scroll-mt-28 mx-auto max-w-[1440px] px-5 pb-28 lg:px-12"
      >
        <div className="mb-12 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <p className="text-[10px] font-bold tracking-[3px] text-[#B66A45]">
              DISCOVER THE HAMIX WORLD
            </p>
            <h2 className="mt-4 text-3xl font-black tracking-tight sm:text-4xl">
              دنیای حامیکس
            </h2>
            <p className="mt-4 max-w-md text-xs leading-8 text-[#84796E]">
              از عطر کروسان تازه تا طعم عمیق شکلات؛ دنیای متنوعی از شیرینی‌های
              دست‌ساز منتظر توست.
            </p>
          </div>
          <button
            onClick={() => {
              setCategory("همه");
              navigateTo("products");
            }}
            className="group flex w-fit items-center gap-3 border-b border-[#C9B9A8] pb-2 text-xs font-bold text-[#51463D] transition hover:border-[#B66A45] hover:text-[#B66A45]"
          >
            مشاهده تمام محصولات
            <ArrowLeft
              size={15}
              className="transition group-hover:-translate-x-1"
            />
          </button>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6 lg:gap-4">
          {categories.map((item, index) => {
            const Icon = item.icon;
            const productCount = products.filter(
              (p) => p.category === item.name,
            ).length;

            return (
              <motion.button
                key={item.name}
                type="button"
                onClick={() => selectCategory(item.name)}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: index * 0.06 }}
                className="group relative isolate h-[245px] overflow-hidden rounded-[20px] bg-[#D9C9B7] text-right shadow-sm transition duration-500 hover:-translate-y-1 hover:shadow-xl sm:h-[290px] lg:h-[320px]"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="absolute inset-0 -z-20 h-full w-full object-cover transition duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#1C1512]/90 via-[#1C1512]/25 to-transparent transition duration-500 group-hover:from-[#211D1A]/95 group-hover:via-[#211D1A]/35" />

                <div className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full border border-white/40 bg-white/10 text-white backdrop-blur-md transition duration-500 group-hover:rotate-[-10deg] group-hover:bg-[#B66A45] group-hover:text-white">
                  <Icon size={19} strokeWidth={1.5} />
                </div>

                <div className="absolute left-4 top-5 rounded-full border border-white/30 bg-black/15 px-3 py-1.5 text-[9px] font-medium text-white backdrop-blur-md">
                  {productCount.toLocaleString("fa-IR")} محصول
                </div>

                <div className="absolute inset-x-0 bottom-0 p-4 text-white sm:p-5">
                  <p className="mb-2 text-[9px] tracking-[1.5px] text-white/65">
                    HAMIX COLLECTION
                  </p>
                  <h3 className="text-lg font-black sm:text-xl">{item.name}</h3>
                  <p className="mt-2 text-[10px] text-white/70">
                    {item.description}
                  </p>
                  <div className="mt-4 flex items-center justify-between border-t border-white/25 pt-3">
                    <span className="text-[10px] font-medium text-white/80">
                      مشاهده محصولات
                    </span>
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#211D1A] transition duration-300 group-hover:-translate-x-1 group-hover:bg-[#B66A45] group-hover:text-white">
                      <ArrowUpLeft size={16} />
                    </span>
                  </div>
                </div>
              </motion.button>
            );
          })}
        </div>

        <div className="mt-5 flex flex-col items-center justify-between gap-3 rounded-2xl border border-[#E7DFD4] bg-[#FFFEFA] px-6 py-5 sm:flex-row">
          <div>
            <p className="text-sm font-bold">هر سلیقه‌ای، یک انتخاب خاص</p>
            <p className="mt-1 text-[10px] text-[#95877B]">
              مجموعه محصولات حامیکس را کشف کن.
            </p>
          </div>
          <button
            onClick={() => {
              setCategory("همه");
              navigateTo("products");
            }}
            className="flex items-center gap-3 rounded-full bg-[#211D1A] px-5 py-3 text-[10px] font-bold text-white transition hover:bg-[#B66A45]"
          >
            دیدن فروشگاه
            <ArrowLeft size={14} />
          </button>
        </div>
      </section>


{/* PRODUCTS */}
<section
  id="products"
  className="relative scroll-mt-28 overflow-hidden bg-[#F3EFE8] py-24 sm:py-32"
>
  {/* DECORATIVE BACKGROUND */}
  <div className="pointer-events-none absolute -right-40 top-20 h-[420px] w-[420px] rounded-full bg-[#D9B99F]/10 blur-[100px]" />
  <div className="pointer-events-none absolute -left-40 bottom-20 h-[400px] w-[400px] rounded-full bg-[#B66A45]/[0.06] blur-[100px]" />

  <div className="relative mx-auto max-w-[1440px] px-5 lg:px-12">

    {/* HEADER */}
    <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
      <div>
        <div className="mb-6 flex items-center gap-3">
          <span className="h-[1px] w-10 bg-[#B66A45]" />
          <p className="text-[10px] font-bold tracking-[4px] text-[#B66A45]">
            THE HAMIX COLLECTION
          </p>
        </div>

        <h2 className="text-4xl font-black leading-[1.5] tracking-tight text-[#211D1A] sm:text-5xl lg:text-[58px]">
          انتخاب‌های خاص
        </h2>

        <p className="mt-4 max-w-md text-[11px] leading-8 text-[#887C70] sm:text-xs">
          هر محصول، ترکیبی از ظرافت، کیفیت و عشق به جزئیات؛
          برای ساختن لحظه‌هایی که فراموش نمی‌شوند.
        </p>
      </div>

      {/* SEARCH */}
      <div className="group relative flex h-[56px] w-full items-center rounded-full border border-[#E6DDD1] bg-[#FFFEFA] px-5 shadow-[0_5px_25px_rgba(33,29,26,0.035)] transition-all duration-300 focus-within:border-[#B66A45] focus-within:shadow-[0_8px_30px_rgba(182,106,69,0.10)] lg:w-[340px]">
        <Search
          size={19}
          strokeWidth={1.7}
          className="shrink-0 text-[#B66A45]"
        />

        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="جست‌وجوی طعم مورد علاقه..."
          className="h-full w-full bg-transparent px-3 text-xs text-[#211D1A] outline-none placeholder:text-[#B1A69A]"
        />

        {search && (
          <button
            type="button"
            onClick={() => setSearch("")}
            aria-label="پاک کردن جست‌وجو"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[#887C70] transition hover:bg-[#F3EFE8] hover:text-[#B66A45]"
          >
            <X size={16} />
          </button>
        )}
      </div>
    </div>

    {/* CATEGORY NAVIGATION */}
    <div className="mt-12 border-b border-[#DED5C9]">
      <div className="flex flex-nowrap items-center gap-8 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:gap-11">
        {["همه", ...categories.map((item) => item.name)].map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => setCategory(item)}
            className={`relative shrink-0 whitespace-nowrap pb-5 text-xs transition-all duration-300 sm:text-sm ${
              category === item
                ? "font-black text-[#211D1A]"
                : "font-medium text-[#96897D] hover:text-[#B66A45]"
            }`}
          >
            {item}

            {category === item && (
              <motion.span
                layoutId="hamix-active-category"
                className="absolute inset-x-0 bottom-[-1px] h-[3px] rounded-full bg-[#B66A45]"
                transition={{
                  type: "spring",
                  stiffness: 400,
                  damping: 32,
                }}
              />
            )}
          </button>
        ))}
      </div>
    </div>

    {/* PRODUCT COUNT */}
    <div className="mt-8 flex items-center justify-between">
      <p className="text-[10px] font-medium text-[#96897D]">
        نمایش محصولات منتخب حامیکس
      </p>

      <p className="text-[10px] text-[#96897D]">
        <span className="font-black text-[#B66A45]">
          {filteredProducts.length}
        </span>
        {" "}محصول
      </p>
    </div>

    {/* PRODUCTS GRID */}
    <motion.div
      layout
      className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-6 lg:grid-cols-4 lg:gap-7"
    >
      <AnimatePresence mode="popLayout">
        {filteredProducts.map((product) => (
          <motion.article
            layout
            key={product.id}
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94 }}
            transition={{ duration: 0.35 }}
            className="group relative overflow-hidden rounded-[25px] border border-[#E9E0D5] bg-[#FFFEFA] shadow-[0_6px_25px_rgba(45,35,27,0.035)] transition-all duration-500 hover:-translate-y-2 hover:border-[#DCC3AF] hover:shadow-[0_22px_55px_rgba(45,35,27,0.12)] sm:rounded-[30px]"
          >
            {/* IMAGE */}
            <div className="relative aspect-[4/4.35] overflow-hidden rounded-t-[25px] bg-[#E7DED3] sm:rounded-t-[30px]">
              <img
                src={product.image}
                alt={product.name}
                className="h-full w-full object-cover transition-transform duration-1000 ease-out group-hover:scale-110"
              />

              {/* IMAGE OVERLAY */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#211D1A]/20 via-transparent to-[#211D1A]/[0.04] opacity-70 transition-opacity duration-500 group-hover:opacity-100" />

              {/* TAG */}
              {product.tag && (
                <span className="absolute right-3 top-3 rounded-full border border-white/60 bg-[#FFFEFA]/95 px-3 py-2 text-[9px] font-bold text-[#A65D3D] shadow-sm backdrop-blur-md sm:right-4 sm:top-4">
                  {product.tag}
                </span>
              )}

              {/* FAVORITE */}
              <button
                type="button"
                onClick={() => toggleFavorite(product.id)}
                aria-label="افزودن به علاقه‌مندی‌ها"
                className={`absolute left-3 top-3 flex h-9 w-9 items-center justify-center rounded-full shadow-md backdrop-blur-md transition-all duration-300 hover:scale-110 sm:left-4 sm:top-4 sm:h-10 sm:w-10 ${
                  favorites.includes(product.id)
                    ? "bg-[#B66A45] text-white"
                    : "bg-[#FFFEFA]/95 text-[#51463D] hover:bg-[#B66A45] hover:text-white"
                }`}
              >
                <Heart
                  size={16}
                  strokeWidth={1.7}
                  fill={
                    favorites.includes(product.id)
                      ? "currentColor"
                      : "none"
                  }
                />
              </button>

              {/* ADD TO CART */}
              <button
                type="button"
                onClick={() => addToCart(product.id)}
                aria-label="افزودن به سبد خرید"
                className="absolute bottom-3 left-3 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-[#211D1A] text-white shadow-xl transition-all duration-300 hover:scale-110 hover:bg-[#B66A45] sm:bottom-4 sm:left-4 sm:h-12 sm:w-12"
              >
                <Plus size={20} strokeWidth={1.8} />
              </button>
            </div>

            {/* PRODUCT INFO */}
            <div className="p-4 sm:p-5">

              <div className="flex items-center justify-between gap-2">
                <span className="text-[9px] font-semibold tracking-wide text-[#A18F80] sm:text-[10px]">
                  {product.category}
                </span>

                <span className="flex items-center gap-1 rounded-full bg-[#F6F0E7] px-2 py-1 text-[9px] font-bold text-[#A47B48]">
                  <Star size={10} fill="currentColor" />
                  {product.rating}
                </span>
              </div>

              <h3 className="mt-3 truncate text-xs font-black text-[#211D1A] sm:text-sm">
                {product.name}
              </h3>

              <p className="mt-2 line-clamp-2 min-h-9 text-[9px] leading-5 text-[#998B7E] sm:text-[10px]">
                {product.description}
              </p>

              <div className="mt-4 flex items-end justify-between gap-2 border-t border-[#EEE8DF] pt-4">
                <div>
                  <p className="text-[11px] font-black text-[#211D1A] sm:text-sm">
                    {formatPrice(product.price)}
                  </p>

                  {product.oldPrice && (
                    <p className="mt-1 text-[9px] text-[#A99C90] line-through">
                      {formatPrice(product.oldPrice)}
                    </p>
                  )}
                </div>

                <span className="rounded-full bg-[#F5F0E9] px-2.5 py-1.5 text-[9px] text-[#988879]">
                  هر عدد
                </span>
              </div>
            </div>
          </motion.article>
        ))}
      </AnimatePresence>
    </motion.div>

    {/* EMPTY STATE */}
    {filteredProducts.length === 0 && (
      <div className="rounded-[30px] border border-[#E7DED2] bg-[#FFFEFA] px-5 py-20 text-center shadow-sm">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#F2E9DF] text-[#B66A45]">
          <Search size={25} strokeWidth={1.5} />
        </div>

        <h3 className="mt-6 text-sm font-black text-[#211D1A]">
          این طعم رو پیدا نکردیم!
        </h3>

        <p className="mt-3 text-xs leading-7 text-[#8A7C70]">
          جست‌وجو یا دسته‌بندی رو تغییر بده و دوباره امتحان کن.
        </p>

        <button
          type="button"
          onClick={() => {
            setSearch("");
            setCategory("همه");
          }}
          className="mt-7 rounded-full bg-[#211D1A] px-7 py-3.5 text-xs font-bold text-white transition-all duration-300 hover:bg-[#B66A45]"
        >
          مشاهده همه محصولات
        </button>
      </div>
    )}
  </div>
</section>


      {/* EDITORIAL BANNER */}
      <section className="mx-auto max-w-[1440px] px-5 py-24 lg:px-12">
        <div className="grid overflow-hidden rounded-[28px] bg-[#211D1A] md:grid-cols-2">
          <div className="relative flex flex-col justify-center overflow-hidden px-8 py-14 text-white lg:px-16">
            <div className="pointer-events-none absolute -left-20 -top-20 h-64 w-64 rounded-full border border-[#D49A78]/15" />
            <div className="pointer-events-none absolute -left-10 -top-10 h-44 w-44 rounded-full border border-[#D49A78]/15" />
            <p className="relative text-[10px] tracking-[3px] text-[#D49A78]">
              A MOMENT OF INDULGENCE
            </p>
            <h2 className="relative mt-6 text-3xl font-black leading-[1.8] lg:text-5xl">
              بعضی لحظه‌ها
              <br />
              <span className="text-[#D49A78]">طعم دیگری دارند.</span>
            </h2>
            <p className="relative mt-5 max-w-sm text-xs leading-8 text-white/55">
              برای جشن‌ها، دورهمی‌ها و لحظه‌های کوچک روزمره، انتخابی که تفاوتش
              را از اولین لقمه احساس می‌کنی.
            </p>
            <button
              onClick={() => navigateTo("products")}
              className="relative mt-9 flex w-fit items-center gap-4 border-b border-[#B66A45] pb-3 text-xs font-bold text-white transition hover:text-[#D49A78]"
            >
              کشف محصولات
              <ArrowLeft size={16} />
            </button>
          </div>

          <div className="min-h-[350px] overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=1200&q=90"
              alt="مجموعه دسرهای حامیکس"
              className="h-full w-full object-cover transition duration-700 hover:scale-105"
            />
          </div>
        </div>
      </section>

      {/* BRAND STORY */}
      <section
        id="story"
        className="scroll-mt-28 mx-auto grid max-w-[1440px] items-center gap-12 px-5 pb-28 lg:grid-cols-2 lg:px-12"
      >
        <div className="group relative aspect-[5/4] overflow-hidden rounded-[28px] bg-[#E4DBD0]">
          <img
            src="https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=1200&q=90"
            alt="کیک شکلاتی و هنر شیرینی‌پزی"
            className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#211D1A]/35 to-transparent" />
          <div className="absolute bottom-5 right-5 rounded-xl border border-white/50 bg-black/20 px-5 py-3 text-white backdrop-blur-md">
            <p className="text-[9px] tracking-[2px]">MADE WITH LOVE</p>
            <p className="mt-1 text-sm font-bold">HAMIX PATISSERIE</p>
          </div>
          <div className="absolute left-5 top-5 flex h-16 w-16 items-center justify-center rounded-full border border-white/60 bg-white/10 text-white backdrop-blur-md">
            <Sparkles size={23} />
          </div>
        </div>

        <div className="lg:pr-10">
          <p className="text-[10px] font-bold tracking-[3px] text-[#B66A45]">
            THE HAMIX PHILOSOPHY
          </p>
          <h2 className="mt-5 text-3xl font-black leading-[1.8] sm:text-4xl">
            زیبایی در جزئیات است؛
            <br />
            <span className="text-[#B66A45]">طعم در خاطره می‌ماند.</span>
          </h2>
          <p className="mt-7 text-sm leading-9 text-[#81766B]">
            حامیکس با یک باور شکل گرفته است: یک شیرینی خوب فقط یک طعم نیست؛
            تجربه‌ای است که از انتخاب مواد اولیه آغاز می‌شود و با ظرافت در تهیه
            و ارائه کامل می‌شود.
          </p>
          <p className="mt-4 text-sm leading-9 text-[#81766B]">
            ما به کیفیت، زیبایی و جزئیاتی اهمیت می‌دهیم که یک تجربه ساده را به
            خاطره‌ای ماندگار تبدیل می‌کنند.
          </p>
          <div className="mt-9 flex items-center gap-4">
            <div className="h-px w-12 bg-[#B66A45]" />
            <span className="text-xs font-bold tracking-widest text-[#B66A45]">
              HAMIX PATISSERIE
            </span>
          </div>
        </div>
      </section>

      {/* TESTIMONIAL */}
      <section className="bg-[#EEE9E0] px-5 py-24 text-center">
        <div className="mx-auto max-w-[780px]">
          <p className="text-[10px] font-bold tracking-[3px] text-[#B66A45]">
            WORDS OF APPRECIATION
          </p>
          <h2 className="mt-4 text-3xl font-black">
            تجربه‌ای که به یاد می‌ماند
          </h2>

          <div className="mt-12 rounded-[24px] border-y border-[#DCD3C7] py-12">
            <div className="flex justify-center gap-1 text-[#A47B48]">
              {[1, 2, 3, 4, 5].map((item) => (
                <Star key={item} size={15} fill="currentColor" />
              ))}
            </div>
            <p className="mt-8 text-lg font-medium leading-[2.3] text-[#51463D]">
              «کیفیت و ظرافت محصولات واقعاً قابل توجه بود. از طعم شیرینی‌ها تا
              بسته‌بندی، همه‌چیز حس یک تجربه متفاوت را منتقل می‌کرد.»
            </p>
            <p className="mt-8 text-xs font-bold">مشتری حامیکس</p>
            <p className="mt-2 text-[10px] text-[#918477]">
              بازخورد نمونه طراحی
            </p>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer
        id="contact"
        className="scroll-mt-28 bg-[#211D1A] px-5 pb-8 pt-16 text-white lg:px-12"
      >
        <div className="mx-auto grid max-w-[1440px] gap-12 border-b border-white/10 pb-14 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <h2 className="text-4xl font-black tracking-[-2px]">
              HAMIX<span className="text-[#D49A78]">.</span>
            </h2>
            <p className="mt-5 max-w-xs text-xs leading-8 text-white/50">
              هنر شیرینی‌پزی، کیفیت انتخاب‌شده و طعمی برای لحظه‌هایی که ارزش
              ماندگار شدن دارند.
            </p>
            <a
              href="#"
              aria-label="اینستاگرام حامیکس"
              className="mt-6 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white/70 transition hover:border-[#D49A78] hover:bg-[#B66A45] hover:text-white"
            >
              <InstagramMark />
            </a>
          </div>

          <div>
            <h3 className="text-sm font-bold">دسترسی سریع</h3>
            <div className="mt-7 flex flex-col gap-5 text-xs text-white/50">
              {navItems.slice(0, 4).map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    navigateTo(item.id);
                  }}
                  className="transition hover:text-[#D49A78]"
                >
                  {item.label === "خانه"
                    ? "صفحه اصلی"
                    : item.label === "داستان ما"
                      ? "درباره حامیکس"
                      : item.label}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-sm font-bold">راهنمای مشتریان</h3>
            <div className="mt-7 flex flex-col gap-5 text-xs text-white/50">
              <span>نحوه ثبت سفارش</span>
              <span>شرایط ارسال</span>
              <span>پرسش‌های متداول</span>
              <span>حریم خصوصی</span>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-bold">ارتباط با ما</h3>
            <p className="mt-7 text-xs leading-8 text-white/50">
              برای اطلاع از محصولات و مجموعه‌های جدید، شبکه‌های اجتماعی حامیکس
              را دنبال کنید.
            </p>
          </div>
        </div>

        <div className="mx-auto flex max-w-[1440px] flex-col items-center justify-between gap-4 pt-7 text-[10px] text-white/35 sm:flex-row">
          <p>© ۲۰۲۶ HAMIX. تمامی حقوق محفوظ است.</p>
          <p>ساخته شده برای تجربه‌ای متفاوت.</p>
        </div>
      </footer>

      {/* CART DRAWER */}
      <AnimatePresence>
        {cartOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setCartOpen(false)}
              className="fixed inset-0 z-50 bg-[#17130F]/60 backdrop-blur-sm"
            />

            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 260 }}
              dir="rtl"
              className="fixed right-0 top-0 z-[60] flex h-full w-full max-w-[440px] flex-col bg-[#F7F5EF] shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-[#E5DED3] px-6 py-7">
                <div>
                  <div className="flex items-center gap-2">
                    <h2 className="text-xl font-black">سبد خرید</h2>
                    <ShoppingBag size={18} className="text-[#B66A45]" />
                  </div>
                  <p className="mt-2 text-[10px] text-[#8B8075]">
                    {cartCount.toLocaleString("fa-IR")} محصول
                  </p>
                </div>
                <button
                  onClick={() => setCartOpen(false)}
                  className="rounded-full border border-[#E1D9CD] p-3 transition hover:border-[#B66A45] hover:bg-[#B66A45] hover:text-white"
                  aria-label="بستن سبد خرید"
                >
                  <X size={19} />
                </button>
              </div>

              <div className="flex-1 space-y-4 overflow-y-auto p-5">
                {cart.length === 0 ? (
                  <div className="flex h-full flex-col items-center justify-center text-center">
                    <div className="flex h-20 w-20 items-center justify-center rounded-full bg-[#F1E4D9] text-[#B66A45]">
                      <ShoppingBag size={32} strokeWidth={1.3} />
                    </div>
                    <h3 className="mt-6 font-bold">سبد خرید خالی است</h3>
                    <p className="mt-3 text-xs text-[#8B8075]">
                      محصولات مورد علاقه‌ات را به سبد اضافه کن.
                    </p>
                    <button
                      onClick={() => setCartOpen(false)}
                      className="mt-7 rounded-full bg-[#211D1A] px-7 py-3 text-xs font-bold text-white transition hover:bg-[#B66A45]"
                    >
                      ادامه خرید
                    </button>
                  </div>
                ) : (
                  cart.map((item) => {
                    const product = products.find((p) => p.id === item.id);
                    if (!product) return null;

                    return (
                      <motion.div
                        layout
                        key={item.id}
                        className="flex gap-4 border-b border-[#E5DED3] pb-5"
                      >
                        <img
                          src={product.image}
                          alt={product.name}
                          className="h-24 w-24 rounded-xl object-cover"
                        />
                        <div className="flex flex-1 flex-col justify-between">
                          <div className="flex justify-between gap-2">
                            <h3 className="text-sm font-bold">
                              {product.name}
                            </h3>
                            <button
                              onClick={() =>
                                setCart((previous) =>
                                  previous.filter((p) => p.id !== item.id),
                                )
                              }
                              className="text-[#96877B] transition hover:text-[#B66A45]"
                              aria-label="حذف محصول"
                            >
                              <Trash2 size={16} />
                            </button>
                          </div>
                          <p className="text-xs font-bold text-[#B66A45]">
                            {formatPrice(product.price)}
                          </p>
                          <div className="flex items-center gap-3">
                            <button
                              onClick={() => changeQuantity(item.id, -1)}
                              className="rounded-lg border border-[#DED5C9] p-1.5 transition hover:border-[#B66A45] hover:text-[#B66A45]"
                              aria-label="کاهش تعداد"
                            >
                              <Minus size={13} />
                            </button>
                            <span className="text-xs font-bold">
                              {item.quantity.toLocaleString("fa-IR")}
                            </span>
                            <button
                              onClick={() => changeQuantity(item.id, 1)}
                              className="rounded-lg border border-[#DED5C9] p-1.5 transition hover:border-[#B66A45] hover:text-[#B66A45]"
                              aria-label="افزایش تعداد"
                            >
                              <Plus size={13} />
                            </button>
                          </div>
                        </div>
                      </motion.div>
                    );
                  })
                )}
              </div>

              {cart.length > 0 && (
                <div className="border-t border-[#E5DED3] bg-[#FFFEFA] p-6">
                  <div className="mb-6 flex items-center justify-between">
                    <span className="text-xs text-[#81766B]">مجموع سفارش</span>
                    <span className="text-lg font-black">
                      {formatPrice(cartTotal)}
                    </span>
                  </div>
                  <button
                    onClick={() =>
                      alert("اتصال سیستم سفارش‌گیری در مرحله بعد انجام می‌شود.")
                    }
                    className="w-full rounded-full bg-[#B66A45] py-4 text-xs font-bold text-white transition hover:bg-[#945137]"
                  >
                    ادامه و ثبت سفارش
                  </button>
                  <button
                    onClick={() => setCart([])}
                    className="mt-5 w-full text-[10px] text-[#95877B] transition hover:text-[#B66A45]"
                  >
                    حذف تمام محصولات
                  </button>
                </div>
              )}
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </main>
  );
}
