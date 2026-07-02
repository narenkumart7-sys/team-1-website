import { useState } from "react";
import {
  ShoppingBag, ShoppingCart, X, Plus, Minus,
  Tag, BookOpen, Package, Truck, Check, AlertCircle, ChevronDown,
} from "lucide-react";
import { clsx } from "clsx";

// ── Types ─────────────────────────────────────────────────────────────────────
type GradeGroup = "lower" | "upper";
type Section = "uniforms" | "books";

interface Product {
  id: string;
  name: string;
  subtitle?: string;
  price: number;
  description: string;
  emoji: string;
  gradeGroups: GradeGroup[];
  sizes?: string[];
  badge?: string;
  subject?: string;
  grade?: string;
  publisher?: string;
}

interface CartItem {
  key: string;        // id + size combo
  id: string;
  name: string;
  subtitle?: string;
  size?: string;
  price: number;
  quantity: number;
  emoji: string;
}

// ── Product Data ───────────────────────────────────────────────────────────────
const UNIFORMS: Product[] = [
  {
    id: "track-pant",
    name: "Sports Track Pant",
    price: 850,
    description: "Official ES track pant for PE & sports day. Navy blue with school crest. Machine washable.",
    emoji: "👖",
    gradeGroups: ["lower", "upper"],
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
  },
  {
    id: "bag-black",
    name: "ES School Bag",
    subtitle: "Black",
    price: 960,
    description: "Official school bag in Black. Water-resistant shell, padded back support, multiple pockets.",
    emoji: "🎒",
    gradeGroups: ["lower", "upper"],
  },
  {
    id: "bag-blue",
    name: "ES School Bag",
    subtitle: "Blue",
    price: 960,
    description: "Official school bag in Blue. Water-resistant shell, padded back support, multiple pockets.",
    emoji: "🎒",
    gradeGroups: ["lower", "upper"],
  },
  {
    id: "belt",
    name: "School Belt",
    price: 500,
    description: "Official ES leather belt in black with a silver buckle. Adjustable, durable.",
    emoji: "⬛",
    gradeGroups: ["lower", "upper"],
  },
  {
    id: "tie",
    name: "School Tie",
    price: 500,
    description: "Official woven ES tie with school crest. Standard length. One size fits all.",
    emoji: "🎗️",
    gradeGroups: ["lower", "upper"],
  },
  {
    id: "socks",
    name: "School Socks",
    price: 500,
    description: "Official white ES socks — pack of 3 pairs. Anti-skid sole. Please select your size.",
    emoji: "🧦",
    gradeGroups: ["lower", "upper"],
    sizes: ["UK 1–3", "UK 3–5", "UK 5–7", "UK 7–9", "UK 9–11"],
  },
  {
    id: "shirt-boys",
    name: "Formal Shirt",
    subtitle: "Boys",
    price: 800,
    description: "Official ES formal shirt for boys. White cotton blend with embroidered school emblem on chest pocket.",
    emoji: "👔",
    gradeGroups: ["lower", "upper"],
    sizes: ["XS", "S", "M", "L", "XL"],
    badge: "Boys",
  },
  {
    id: "shirt-girls",
    name: "Formal Shirt",
    subtitle: "Girls",
    price: 800,
    description: "Official ES formal shirt for girls. White cotton blend, fitted cut, with embroidered school emblem.",
    emoji: "👚",
    gradeGroups: ["lower", "upper"],
    sizes: ["XS", "S", "M", "L", "XL"],
    badge: "Girls",
  },
];

const BOOKS_LOWER: Product[] = [
  // Pre-Nursery
  { id: "b-pn-1", name: "Jolly Phonics Workbook",  grade: "Pre-Nursery", subject: "English",     publisher: "Jolly Learning",   price: 220, emoji: "📖", gradeGroups: ["lower"] },
  { id: "b-pn-2", name: "Number Fun",               grade: "Pre-Nursery", subject: "Mathematics", publisher: "ES Publications",  price: 200, emoji: "📖", gradeGroups: ["lower"] },
  // Nursery
  { id: "b-nu-1", name: "English Primer",           grade: "Nursery",     subject: "English",     publisher: "Oxford",           price: 250, emoji: "📖", gradeGroups: ["lower"] },
  { id: "b-nu-2", name: "My First Maths",           grade: "Nursery",     subject: "Mathematics", publisher: "Macmillan",        price: 250, emoji: "📖", gradeGroups: ["lower"] },
  // KG
  { id: "b-kg-1", name: "Marigold English KG",      grade: "KG",          subject: "English",     publisher: "NCERT",            price: 280, emoji: "📖", gradeGroups: ["lower"] },
  { id: "b-kg-2", name: "Maths Magic KG",           grade: "KG",          subject: "Mathematics", publisher: "NCERT",            price: 280, emoji: "📖", gradeGroups: ["lower"] },
  // Grade 1
  { id: "b-g1-1", name: "English Marigold 1",       grade: "Grade 1",     subject: "English",     publisher: "NCERT",            price: 320, emoji: "📖", gradeGroups: ["lower"] },
  { id: "b-g1-2", name: "Maths Magic 1",            grade: "Grade 1",     subject: "Mathematics", publisher: "NCERT",            price: 320, emoji: "📖", gradeGroups: ["lower"] },
  { id: "b-g1-3", name: "EVS Looking Around 1",     grade: "Grade 1",     subject: "EVS",         publisher: "NCERT",            price: 300, emoji: "📖", gradeGroups: ["lower"] },
  // Grade 2
  { id: "b-g2-1", name: "English Marigold 2",       grade: "Grade 2",     subject: "English",     publisher: "NCERT",            price: 340, emoji: "📖", gradeGroups: ["lower"] },
  { id: "b-g2-2", name: "Maths Magic 2",            grade: "Grade 2",     subject: "Mathematics", publisher: "NCERT",            price: 340, emoji: "📖", gradeGroups: ["lower"] },
  // Grade 3
  { id: "b-g3-1", name: "English Marigold 3",       grade: "Grade 3",     subject: "English",     publisher: "NCERT",            price: 360, emoji: "📖", gradeGroups: ["lower"] },
  { id: "b-g3-2", name: "Maths Magic 3",            grade: "Grade 3",     subject: "Mathematics", publisher: "NCERT",            price: 360, emoji: "📖", gradeGroups: ["lower"] },
  { id: "b-g3-3", name: "EVS Looking Around 3",     grade: "Grade 3",     subject: "EVS",         publisher: "NCERT",            price: 340, emoji: "📖", gradeGroups: ["lower"] },
  // Grade 4
  { id: "b-g4-1", name: "English Marigold 4",       grade: "Grade 4",     subject: "English",     publisher: "NCERT",            price: 380, emoji: "📖", gradeGroups: ["lower"] },
  { id: "b-g4-2", name: "Maths Magic 4",            grade: "Grade 4",     subject: "Mathematics", publisher: "NCERT",            price: 380, emoji: "📖", gradeGroups: ["lower"] },
  { id: "b-g4-3", name: "Social Studies 4",         grade: "Grade 4",     subject: "Social",      publisher: "Orient BlackSwan", price: 360, emoji: "📖", gradeGroups: ["lower"] },
  // Grade 5
  { id: "b-g5-1", name: "English Marigold 5",       grade: "Grade 5",     subject: "English",     publisher: "NCERT",            price: 400, emoji: "📖", gradeGroups: ["lower"] },
  { id: "b-g5-2", name: "Maths Magic 5",            grade: "Grade 5",     subject: "Mathematics", publisher: "NCERT",            price: 400, emoji: "📖", gradeGroups: ["lower"] },
  { id: "b-g5-3", name: "Science — Our World 5",    grade: "Grade 5",     subject: "Science",     publisher: "Tata McGraw-Hill", price: 380, emoji: "📖", gradeGroups: ["lower"] },
];

const BOOKS_UPPER: Product[] = [
  // Grade 6
  { id: "b-6-sc",  name: "Science Textbook",         grade: "Grade 6",  subject: "Science",     publisher: "NCERT",            price: 460, emoji: "📗", gradeGroups: ["upper"] },
  { id: "b-6-ma",  name: "Mathematics Textbook",     grade: "Grade 6",  subject: "Mathematics", publisher: "NCERT",            price: 440, emoji: "📗", gradeGroups: ["upper"] },
  { id: "b-6-ss",  name: "Social Science",           grade: "Grade 6",  subject: "Social",      publisher: "NCERT",            price: 420, emoji: "📗", gradeGroups: ["upper"] },
  { id: "b-6-en",  name: "English Honeysuckle",      grade: "Grade 6",  subject: "English",     publisher: "NCERT",            price: 400, emoji: "📗", gradeGroups: ["upper"] },
  // Grade 7
  { id: "b-7-sc",  name: "Science Textbook",         grade: "Grade 7",  subject: "Science",     publisher: "NCERT",            price: 480, emoji: "📗", gradeGroups: ["upper"] },
  { id: "b-7-ma",  name: "Mathematics Textbook",     grade: "Grade 7",  subject: "Mathematics", publisher: "NCERT",            price: 460, emoji: "📗", gradeGroups: ["upper"] },
  { id: "b-7-en",  name: "English Honeycomb",        grade: "Grade 7",  subject: "English",     publisher: "NCERT",            price: 440, emoji: "📗", gradeGroups: ["upper"] },
  // Grade 8
  { id: "b-8-sc",  name: "Science Textbook",         grade: "Grade 8",  subject: "Science",     publisher: "NCERT",            price: 500, emoji: "📗", gradeGroups: ["upper"] },
  { id: "b-8-ma",  name: "Mathematics Textbook",     grade: "Grade 8",  subject: "Mathematics", publisher: "NCERT",            price: 480, emoji: "📗", gradeGroups: ["upper"] },
  { id: "b-8-en",  name: "English Honeydew",         grade: "Grade 8",  subject: "English",     publisher: "NCERT",            price: 460, emoji: "📗", gradeGroups: ["upper"] },
  // Grade 9
  { id: "b-9-ph",  name: "Physics (Science Pt 1)",   grade: "Grade 9",  subject: "Physics",     publisher: "NCERT",            price: 520, emoji: "📘", gradeGroups: ["upper"] },
  { id: "b-9-ch",  name: "Chemistry (Science Pt 2)", grade: "Grade 9",  subject: "Chemistry",   publisher: "NCERT",            price: 520, emoji: "📘", gradeGroups: ["upper"] },
  { id: "b-9-bi",  name: "Biology (Science Pt 3)",   grade: "Grade 9",  subject: "Biology",     publisher: "NCERT",            price: 520, emoji: "📘", gradeGroups: ["upper"] },
  { id: "b-9-ma",  name: "Mathematics Textbook",     grade: "Grade 9",  subject: "Mathematics", publisher: "NCERT",            price: 540, emoji: "📘", gradeGroups: ["upper"] },
  { id: "b-9-en",  name: "English Beehive",          grade: "Grade 9",  subject: "English",     publisher: "NCERT",            price: 500, emoji: "📘", gradeGroups: ["upper"] },
  // Grade 10
  { id: "b-10-ph", name: "Physics Textbook",         grade: "Grade 10", subject: "Physics",     publisher: "NCERT",            price: 560, emoji: "📘", gradeGroups: ["upper"] },
  { id: "b-10-ch", name: "Chemistry Textbook",       grade: "Grade 10", subject: "Chemistry",   publisher: "NCERT",            price: 560, emoji: "📘", gradeGroups: ["upper"] },
  { id: "b-10-bi", name: "Biology Textbook",         grade: "Grade 10", subject: "Biology",     publisher: "NCERT",            price: 560, emoji: "📘", gradeGroups: ["upper"] },
  { id: "b-10-ma", name: "Mathematics Textbook",     grade: "Grade 10", subject: "Mathematics", publisher: "NCERT",            price: 580, emoji: "📘", gradeGroups: ["upper"] },
  { id: "b-10-en", name: "English First Flight",     grade: "Grade 10", subject: "English",     publisher: "NCERT",            price: 520, emoji: "📘", gradeGroups: ["upper"] },
  // Grade 11
  { id: "b-11-p1", name: "Physics Part 1",           grade: "Grade 11", subject: "Physics",     publisher: "NCERT",            price: 620, emoji: "📙", gradeGroups: ["upper"] },
  { id: "b-11-p2", name: "Physics Part 2",           grade: "Grade 11", subject: "Physics",     publisher: "NCERT",            price: 620, emoji: "📙", gradeGroups: ["upper"] },
  { id: "b-11-c1", name: "Chemistry Part 1",         grade: "Grade 11", subject: "Chemistry",   publisher: "NCERT",            price: 600, emoji: "📙", gradeGroups: ["upper"] },
  { id: "b-11-c2", name: "Chemistry Part 2",         grade: "Grade 11", subject: "Chemistry",   publisher: "NCERT",            price: 600, emoji: "📙", gradeGroups: ["upper"] },
  { id: "b-11-ma", name: "Mathematics Textbook",     grade: "Grade 11", subject: "Mathematics", publisher: "NCERT",            price: 640, emoji: "📙", gradeGroups: ["upper"] },
  { id: "b-11-bi", name: "Biology Textbook",         grade: "Grade 11", subject: "Biology",     publisher: "NCERT",            price: 600, emoji: "📙", gradeGroups: ["upper"] },
  // Grade 12
  { id: "b-12-p1", name: "Physics Part 1",           grade: "Grade 12", subject: "Physics",     publisher: "NCERT",            price: 680, emoji: "📙", gradeGroups: ["upper"] },
  { id: "b-12-p2", name: "Physics Part 2",           grade: "Grade 12", subject: "Physics",     publisher: "NCERT",            price: 680, emoji: "📙", gradeGroups: ["upper"] },
  { id: "b-12-c1", name: "Chemistry Part 1",         grade: "Grade 12", subject: "Chemistry",   publisher: "NCERT",            price: 660, emoji: "📙", gradeGroups: ["upper"] },
  { id: "b-12-c2", name: "Chemistry Part 2",         grade: "Grade 12", subject: "Chemistry",   publisher: "NCERT",            price: 660, emoji: "📙", gradeGroups: ["upper"] },
  { id: "b-12-ma", name: "Mathematics Textbook",     grade: "Grade 12", subject: "Mathematics", publisher: "NCERT",            price: 720, emoji: "📙", gradeGroups: ["upper"] },
  { id: "b-12-bi", name: "Biology Textbook",         grade: "Grade 12", subject: "Biology",     publisher: "NCERT",            price: 660, emoji: "📙", gradeGroups: ["upper"] },
  { id: "b-12-en", name: "English Flamingo",         grade: "Grade 12", subject: "English",     publisher: "NCERT",            price: 620, emoji: "📙", gradeGroups: ["upper"] },
];

// subject badge colors
const SUBJ_COLOR: Record<string, string> = {
  Physics:     "bg-blue-500/15 text-blue-400 border-blue-500/25",
  Chemistry:   "bg-violet-500/15 text-violet-400 border-violet-500/25",
  Mathematics: "bg-cyan-500/15 text-cyan-400 border-cyan-500/25",
  English:     "bg-amber-500/15 text-amber-400 border-amber-500/25",
  Biology:     "bg-emerald-500/15 text-emerald-400 border-emerald-500/25",
  Science:     "bg-teal-500/15 text-teal-400 border-teal-500/25",
  EVS:         "bg-green-500/15 text-green-400 border-green-500/25",
  Social:      "bg-orange-500/15 text-orange-400 border-orange-500/25",
};

// ── Sub-components ─────────────────────────────────────────────────────────────
function ProductCard({ p, cart, onAdd, onQty }: {
  p: Product;
  cart: CartItem[];
  onAdd: (p: Product, size?: string) => void;
  onQty: (key: string, delta: number) => void;
}) {
  const [selSize, setSelSize] = useState<string | null>(null);
  const needsSize = !!(p.sizes && p.sizes.length > 0);
  const cartKey = needsSize && selSize ? `${p.id}__${selSize}` : p.id;
  const inCart = cart.find(c => c.key === cartKey);

  const handleAdd = () => {
    if (needsSize && !selSize) return;
    onAdd(p, selSize ?? undefined);
  };

  return (
    <div className="flex flex-col p-4 rounded-2xl border border-zinc-800 bg-zinc-900/50 hover:border-zinc-700 transition-colors space-y-3">
      {/* Icon row */}
      <div className="flex items-start justify-between">
        <div className="text-3xl leading-none">{p.emoji}</div>
        <div className="flex flex-col items-end gap-1">
          {p.badge && (
            <span className="px-2 py-0.5 rounded-full bg-violet-500/15 border border-violet-500/25 text-violet-400 text-[9px] font-bold tracking-wider uppercase">{p.badge}</span>
          )}
          {p.subtitle && (
            <span className="px-2 py-0.5 rounded-full bg-zinc-800 text-zinc-400 text-[9px] font-semibold">{p.subtitle}</span>
          )}
        </div>
      </div>

      {/* Name + desc */}
      <div className="flex-1 space-y-1">
        <p className="font-semibold text-zinc-100 text-sm leading-tight">{p.name}{p.subtitle ? ` — ${p.subtitle}` : ""}</p>
        <p className="text-[11px] text-zinc-500 leading-relaxed">{p.description}</p>
      </div>

      {/* Size picker */}
      {p.sizes && (
        <div className="space-y-1.5">
          <p className="text-[10px] text-zinc-600 font-semibold uppercase tracking-wider">Size</p>
          <div className="flex flex-wrap gap-1.5">
            {p.sizes.map(sz => (
              <button key={sz} onClick={() => setSelSize(sz === selSize ? null : sz)}
                className={clsx("px-2.5 py-1 rounded-lg text-[10px] font-semibold border transition-all", selSize === sz ? "bg-violet-500/20 border-violet-500/40 text-violet-300" : "border-zinc-700 text-zinc-500 hover:border-zinc-600 hover:text-zinc-300")}>
                {sz}
              </button>
            ))}
          </div>
          {needsSize && !selSize && (
            <p className="text-[10px] text-amber-500 flex items-center gap-1">
              <AlertCircle size={10} /> Select a size to add to cart
            </p>
          )}
        </div>
      )}

      {/* Price + cart button */}
      <div className="flex items-center justify-between gap-3 pt-1 border-t border-zinc-800">
        <div>
          <p className="text-lg font-bold text-white">₹{p.price.toLocaleString("en-IN")}</p>
          <p className="text-[9px] text-zinc-600">incl. all taxes</p>
        </div>

        {inCart ? (
          <div className="flex items-center gap-1.5 bg-zinc-800 rounded-xl px-1">
            <button onClick={() => onQty(inCart.key, -1)} className="w-7 h-7 flex items-center justify-center text-zinc-400 hover:text-zinc-200 transition-colors">
              <Minus size={13} />
            </button>
            <span className="text-sm font-bold text-zinc-200 w-5 text-center">{inCart.quantity}</span>
            <button onClick={() => onQty(inCart.key, 1)} className="w-7 h-7 flex items-center justify-center text-zinc-400 hover:text-zinc-200 transition-colors">
              <Plus size={13} />
            </button>
          </div>
        ) : (
          <button onClick={handleAdd} disabled={needsSize && !selSize}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-violet-600 hover:bg-violet-500 disabled:opacity-30 disabled:cursor-not-allowed text-white text-xs font-semibold transition-colors whitespace-nowrap">
            <Plus size={13} /> Add
          </button>
        )}
      </div>
    </div>
  );
}

function BooksSection({ books, cart, onAdd, onQty }: {
  books: Product[];
  cart: CartItem[];
  onAdd: (p: Product) => void;
  onQty: (key: string, delta: number) => void;
}) {
  const grades = [...new Set(books.map(b => b.grade!))];

  return (
    <div className="space-y-6">
      {grades.map(grade => (
        <div key={grade} className="space-y-3">
          <div className="flex items-center gap-3">
            <div className="px-3 py-1 rounded-full bg-zinc-800 border border-zinc-700 text-zinc-300 text-xs font-bold">{grade}</div>
            <div className="flex-1 h-px bg-zinc-800" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {books.filter(b => b.grade === grade).map(book => {
              const inCart = cart.find(c => c.key === book.id);
              return (
                <div key={book.id} className="flex items-center gap-3 p-3 rounded-xl border border-zinc-800 bg-zinc-900/50 hover:border-zinc-700 transition-colors">
                  <span className="text-2xl shrink-0">{book.emoji}</span>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-semibold text-zinc-200 leading-tight truncate">{book.name}</p>
                    <div className="flex items-center gap-1.5 mt-1 flex-wrap">
                      {book.subject && (
                        <span className={clsx("px-1.5 py-0.5 rounded text-[9px] font-semibold border", SUBJ_COLOR[book.subject] ?? "bg-zinc-800 text-zinc-400 border-zinc-700")}>{book.subject}</span>
                      )}
                      {book.publisher && <span className="text-[9px] text-zinc-600">{book.publisher}</span>}
                    </div>
                    <p className="text-sm font-bold text-violet-400 mt-1">₹{book.price.toLocaleString("en-IN")}</p>
                  </div>
                  {inCart ? (
                    <div className="flex items-center gap-1 bg-zinc-800 rounded-lg">
                      <button onClick={() => onQty(book.id, -1)} className="w-6 h-6 flex items-center justify-center text-zinc-400 hover:text-zinc-200">
                        <Minus size={11} />
                      </button>
                      <span className="text-xs font-bold text-zinc-200 w-4 text-center">{inCart.quantity}</span>
                      <button onClick={() => onQty(book.id, 1)} className="w-6 h-6 flex items-center justify-center text-zinc-400 hover:text-zinc-200">
                        <Plus size={11} />
                      </button>
                    </div>
                  ) : (
                    <button onClick={() => onAdd(book)} className="w-8 h-8 rounded-lg bg-violet-600 hover:bg-violet-500 text-white flex items-center justify-center shrink-0 transition-colors">
                      <Plus size={14} />
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}

// ── Main Component ─────────────────────────────────────────────────────────────
export function Store() {
  const [gradeGroup, setGradeGroup] = useState<GradeGroup>("lower");
  const [section, setSection] = useState<Section>("uniforms");
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [ordered, setOrdered] = useState(false);

  const addToCart = (p: Product, size?: string) => {
    const key = size ? `${p.id}__${size}` : p.id;
    setCart(prev => {
      const exists = prev.find(c => c.key === key);
      if (exists) return prev.map(c => c.key === key ? { ...c, quantity: c.quantity + 1 } : c);
      return [...prev, { key, id: p.id, name: p.name, subtitle: p.subtitle, size, price: p.price, quantity: 1, emoji: p.emoji }];
    });
  };

  const updateQty = (key: string, delta: number) => {
    setCart(prev => {
      const updated = prev.map(c => c.key === key ? { ...c, quantity: c.quantity + delta } : c);
      return updated.filter(c => c.quantity > 0);
    });
  };

  const cartCount = cart.reduce((a, c) => a + c.quantity, 0);
  const cartTotal = cart.reduce((a, c) => a + c.price * c.quantity, 0);

  const visibleUniforms = UNIFORMS.filter(u => u.gradeGroups.includes(gradeGroup));
  const visibleBooks = gradeGroup === "lower" ? BOOKS_LOWER : BOOKS_UPPER;

  return (
    <div className="relative min-h-full" style={{ fontFamily: "'Manrope', sans-serif" }}>

      {/* ── Header ── */}
      <div className="sticky top-0 z-20 bg-zinc-950/90 backdrop-blur-md border-b border-zinc-800">
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <ShoppingBag size={24} className="text-violet-400" />
            <div>
              <h1 className="text-xl font-bold text-white">ScholarCart</h1>
              <p className="text-[10px] text-zinc-500">Official uniforms &amp; books · Delivery on school premises</p>
            </div>
          </div>
          <button onClick={() => setCartOpen(true)}
            className="relative flex items-center gap-2 px-4 py-2 rounded-xl bg-violet-600 hover:bg-violet-500 text-white text-sm font-semibold transition-colors">
            <ShoppingCart size={16} />
            <span>Cart</span>
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 w-5 h-5 rounded-full bg-amber-500 text-[10px] font-bold text-white flex items-center justify-center">{cartCount}</span>
            )}
          </button>
        </div>

        {/* Grade group tabs */}
        <div className="max-w-5xl mx-auto px-6 pb-3 flex gap-2">
          {([
            { id: "lower" as GradeGroup, label: "Pre-Nursery – Grade 5", emoji: "🌱" },
            { id: "upper" as GradeGroup, label: "Grade 6 – Grade 12",    emoji: "🎓" },
          ]).map(g => (
            <button key={g.id} onClick={() => setGradeGroup(g.id)}
              className={clsx("flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold border transition-all", gradeGroup === g.id ? "bg-violet-500/15 border-violet-500/35 text-violet-300" : "border-zinc-800 text-zinc-500 hover:border-zinc-700 hover:text-zinc-300")}>
              <span>{g.emoji}</span>{g.label}
            </button>
          ))}
        </div>

        {/* Section tabs */}
        <div className="max-w-5xl mx-auto px-6 pb-3 flex gap-2 border-t border-zinc-800 pt-3">
          {([
            { id: "uniforms" as Section, label: "Uniforms", icon: Package },
            { id: "books"    as Section, label: "Books",    icon: BookOpen },
          ]).map(s => (
            <button key={s.id} onClick={() => setSection(s.id)}
              className={clsx("flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all", section === s.id ? "bg-zinc-800 text-zinc-100" : "text-zinc-500 hover:text-zinc-300")}>
              <s.icon size={15} />{s.label}
            </button>
          ))}
        </div>
      </div>

      {/* ── Main content ── */}
      <div className="max-w-5xl mx-auto px-6 py-6 pb-24">

        {/* Uniforms section */}
        {section === "uniforms" && (
          <div className="space-y-6">
            {/* Formal shirts — Boys & Girls split */}
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <span className="text-xs font-bold text-zinc-400 uppercase tracking-widest">Formal Shirts</span>
                <div className="flex-1 h-px bg-zinc-800" />
                <span className="text-[10px] text-zinc-600">Boys & Girls · ₹800 each</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {visibleUniforms.filter(u => u.id.startsWith("shirt")).map(p => (
                  <ProductCard key={p.id} p={p} cart={cart} onAdd={addToCart} onQty={updateQty} />
                ))}
              </div>
            </div>

            {/* All other uniform items */}
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <span className="text-xs font-bold text-zinc-400 uppercase tracking-widest">All Uniform Items</span>
                <div className="flex-1 h-px bg-zinc-800" />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {visibleUniforms.filter(u => !u.id.startsWith("shirt")).map(p => (
                  <ProductCard key={p.id} p={p} cart={cart} onAdd={addToCart} onQty={updateQty} />
                ))}
              </div>
            </div>

            {/* Price summary strip */}
            <div className="p-4 rounded-2xl border border-zinc-800 bg-zinc-900/30">
              <p className="text-xs font-bold text-zinc-400 uppercase tracking-wider mb-3">Quick Price Reference</p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {[
                  { name: "Track Pant", price: "₹850" },
                  { name: "ES Bag (each)", price: "₹960" },
                  { name: "Belt / Tie (each)", price: "₹500" },
                  { name: "Socks (3 pairs)", price: "₹500" },
                  { name: "Formal Shirt — Boys", price: "₹800" },
                  { name: "Formal Shirt — Girls", price: "₹800" },
                ].map(r => (
                  <div key={r.name} className="flex items-center justify-between gap-2 text-xs p-2 rounded-lg bg-zinc-800/50">
                    <span className="text-zinc-400 truncate">{r.name}</span>
                    <span className="font-bold text-violet-400 shrink-0">{r.price}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Books section */}
        {section === "books" && (
          <BooksSection books={visibleBooks} cart={cart} onAdd={p => addToCart(p)} onQty={updateQty} />
        )}
      </div>

      {/* ── Cart drawer ── */}
      {cartOpen && (
        <div className="fixed inset-0 z-50 flex">
          {/* Backdrop */}
          <div className="flex-1 bg-black/50 backdrop-blur-sm" onClick={() => setCartOpen(false)} />

          {/* Panel */}
          <div className="w-full max-w-sm bg-zinc-950 border-l border-zinc-800 flex flex-col h-full overflow-hidden">
            {/* Cart header */}
            <div className="flex items-center justify-between px-5 py-4 border-b border-zinc-800">
              <div className="flex items-center gap-2">
                <ShoppingCart size={18} className="text-violet-400" />
                <h2 className="font-bold text-zinc-200">Your Cart</h2>
                {cartCount > 0 && <span className="px-2 py-0.5 rounded-full bg-violet-500/20 text-violet-400 text-[10px] font-bold">{cartCount} items</span>}
              </div>
              <button onClick={() => setCartOpen(false)} className="w-8 h-8 rounded-full bg-zinc-800 flex items-center justify-center text-zinc-400 hover:text-zinc-200 transition-colors">
                <X size={16} />
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {cart.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full gap-3 text-center py-16">
                  <ShoppingCart size={36} className="text-zinc-700" />
                  <p className="text-sm text-zinc-500">Your cart is empty</p>
                  <p className="text-xs text-zinc-600">Browse uniforms and books to get started</p>
                </div>
              ) : ordered ? (
                <div className="flex flex-col items-center justify-center h-full gap-4 text-center py-16">
                  <div className="w-16 h-16 rounded-full bg-emerald-500/20 flex items-center justify-center">
                    <Check size={28} className="text-emerald-400" />
                  </div>
                  <p className="font-semibold text-zinc-200">Order Placed!</p>
                  <p className="text-xs text-zinc-400 max-w-[220px]">Your order has been sent to the school office. Items will be ready for collection within 3–5 school days.</p>
                  <button onClick={() => { setOrdered(false); setCart([]); setCartOpen(false); }} className="mt-2 px-4 py-2 rounded-xl bg-zinc-800 text-zinc-300 text-sm font-medium hover:bg-zinc-700 transition-colors">Continue Shopping</button>
                </div>
              ) : (
                cart.map(item => (
                  <div key={item.key} className="flex items-start gap-3 p-3 rounded-xl bg-zinc-900 border border-zinc-800">
                    <span className="text-2xl shrink-0">{item.emoji}</span>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-semibold text-zinc-200 leading-tight">{item.name}{item.subtitle ? ` — ${item.subtitle}` : ""}</p>
                      {item.size && <p className="text-[10px] text-zinc-500 mt-0.5">Size: {item.size}</p>}
                      <p className="text-sm font-bold text-violet-400 mt-1">₹{(item.price * item.quantity).toLocaleString("en-IN")}</p>
                    </div>
                    <div className="flex items-center gap-1 bg-zinc-800 rounded-lg shrink-0">
                      <button onClick={() => updateQty(item.key, -1)} className="w-7 h-7 flex items-center justify-center text-zinc-400 hover:text-zinc-200 transition-colors"><Minus size={12} /></button>
                      <span className="text-xs font-bold text-zinc-200 w-5 text-center">{item.quantity}</span>
                      <button onClick={() => updateQty(item.key, 1)} className="w-7 h-7 flex items-center justify-center text-zinc-400 hover:text-zinc-200 transition-colors"><Plus size={12} /></button>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Cart footer */}
            {cart.length > 0 && !ordered && (
              <div className="p-4 border-t border-zinc-800 space-y-3">
                <div className="flex items-center gap-2 text-xs text-emerald-400">
                  <Truck size={13} /> Free delivery on school premises
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-zinc-400 text-sm">Subtotal</span>
                  <span className="text-lg font-bold text-white">₹{cartTotal.toLocaleString("en-IN")}</span>
                </div>
                <button onClick={() => setOrdered(true)} className="w-full py-3 rounded-xl bg-violet-600 hover:bg-violet-500 text-white font-bold text-sm transition-colors">
                  Place Order — ₹{cartTotal.toLocaleString("en-IN")}
                </button>
                <p className="text-[10px] text-zinc-600 text-center">Order processed by school accounts office</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
