import React, { useState, useEffect, useRef } from "react";
import {
  ShoppingCart,
  LayoutDashboard,
  User,
  LogOut,
  Package,
  Search,
  Sparkles,
  X,
  Plus,
  Trash2,
  CheckCircle2,
  Upload,
  ShieldCheck,
  Crown,
  ArrowRight,
  Star,
  Bell,
  Info,
  AlertTriangle,
  Bold,
  Italic,
  List,
  ListOrdered,
  Type as TypeIcon,
  GraduationCap,
  Briefcase,
  History,
  ShieldAlert,
  UserPlus,
  LogIn,
  FileCode,
  FileArchive,
  Download,
  FolderPlus,
  FolderCode,
  CreditCard,
  ShieldEllipsis,
  Loader2,
  Receipt,
  SearchCheck,
} from "lucide-react";
import {
  Project,
  ProjectCategory,
  CartItem,
  User as AppUser,
  PaymentStatus,
  Transaction,
} from "./types";
import {
  INITIAL_PROJECTS,
  ADMIN_CREDENTIALS,
  STUDENT_CREDENTIALS,
} from "./constants";
import { getAIProjectAdvice } from "./services/geminiService";

// --- Types for Notifications ---
interface AppNotification {
  id: string;
  type: "success" | "error" | "info" | "warning";
  message: string;
  timestamp: Date;
}

// --- Rich Text Editor Component ---
const RichTextEditor = ({
  name,
  placeholder,
}: {
  name: string;
  placeholder: string;
}) => {
  const editorRef = useRef<HTMLDivElement>(null);
  const [html, setHtml] = useState("");

  const execCommand = (command: string, value: string = "") => {
    document.execCommand(command, false, value);
    if (editorRef.current) {
      setHtml(editorRef.current.innerHTML);
    }
  };

  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center gap-1 p-2 bg-black/60 rounded-t-2xl border-b border-white/5 overflow-x-auto">
        <button
          type="button"
          onClick={() => execCommand("bold")}
          className="p-2 hover:bg-white/10 rounded-lg text-amber-400/60 hover:text-amber-400 transition-all"
          title="Bold"
        >
          <Bold className="w-4 h-4" />
        </button>
        <button
          type="button"
          onClick={() => execCommand("italic")}
          className="p-2 hover:bg-white/10 rounded-lg text-amber-400/60 hover:text-amber-400 transition-all"
          title="Italic"
        >
          <Italic className="w-4 h-4" />
        </button>
        <div className="w-px h-4 bg-white/10 mx-1" />
        <button
          type="button"
          onClick={() => execCommand("insertUnorderedList")}
          className="p-2 hover:bg-white/10 rounded-lg text-amber-400/60 hover:text-amber-400 transition-all"
          title="Bullet List"
        >
          <List className="w-4 h-4" />
        </button>
        <button
          type="button"
          onClick={() => execCommand("insertOrderedList")}
          className="p-2 hover:bg-white/10 rounded-lg text-amber-400/60 hover:text-amber-400 transition-all"
          title="Numbered List"
        >
          <ListOrdered className="w-4 h-4" />
        </button>
      </div>
      <div
        ref={editorRef}
        contentEditable
        className="w-full min-h-[150px] p-5 rounded-b-2xl bg-black/40 focus:ring-2 focus:ring-amber-400 outline-none text-white font-light text-sm placeholder:text-red-200/20"
        onInput={(e) => setHtml(e.currentTarget.innerHTML)}
      />
      <input type="hidden" name={name} value={html} />
      <style>{`
        [contenteditable]:empty:before {
          content: '${placeholder}';
          color: rgba(254, 202, 202, 0.2);
          pointer-events: none;
          display: block;
        }
        [contenteditable] ul { list-style-type: disc; padding-left: 1.5rem; }
        [contenteditable] ol { list-style-type: decimal; padding-left: 1.5rem; }
      `}</style>
    </div>
  );
};

const Navbar = ({
  cartCount,
  user,
  onLogout,
  onShowCart,
  onGoHome,
  onShowAdmin,
  onShowLogin,
  onShowVerifier,
}: {
  cartCount: number;
  user: AppUser | null;
  onLogout: () => void;
  onShowCart: () => void;
  onGoHome: () => void;
  onShowAdmin: () => void;
  onShowLogin: () => void;
  onShowVerifier: () => void;
}) => (
  <nav className="sticky top-0 z-50 bg-red-950/60 backdrop-blur-xl border-b border-white/5">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex justify-between items-center h-20">
        <div
          className="flex items-center gap-3 cursor-pointer group"
          onClick={onGoHome}
        >
          <div className="bg-gradient-to-br from-red-600 to-red-900 p-2.5 rounded-xl shadow-lg border border-white/10 group-hover:scale-110 transition-transform">
            <Crown className="w-6 h-6 text-amber-400" />
          </div>
          <span className="text-2xl font-royal font-black tracking-tighter text-white">
            Project<span className="text-amber-400">Hub</span>
          </span>
        </div>

        <div className="flex items-center gap-4 sm:gap-6">
          <button
            onClick={onShowVerifier}
            className="hidden sm:flex items-center gap-2 text-xs font-black uppercase tracking-widest text-red-200/50 hover:text-amber-400 transition-colors"
          >
            <SearchCheck className="w-4 h-4" /> Verify Payment
          </button>
          <button
            onClick={onShowCart}
            className="relative p-2 text-red-100 hover:text-amber-400 transition-all hover:-translate-y-0.5"
          >
            <ShoppingCart className="w-6 h-6" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-amber-500 text-red-950 text-[10px] font-black px-1.5 py-0.5 rounded-full ring-2 ring-red-950">
                {cartCount}
              </span>
            )}
          </button>

          {user ? (
            <div className="flex items-center gap-4">
              {user.role === "admin" ? (
                <button
                  onClick={onShowAdmin}
                  className="hidden sm:flex items-center gap-2 px-5 py-2.5 text-sm font-bold text-red-950 bg-amber-400 rounded-xl hover:bg-white transition-all shadow-xl shadow-black/20"
                >
                  <LayoutDashboard className="w-4 h-4" /> Console
                </button>
              ) : (
                <div className="flex items-center gap-2 px-4 py-2 bg-white/5 rounded-xl border border-white/10">
                  <GraduationCap className="w-4 h-4 text-amber-400" />
                  <span className="text-xs font-bold text-red-100/70 hidden sm:block">
                    Scholar Access
                  </span>
                </div>
              )}
              <button
                onClick={onLogout}
                className="p-2 text-red-300 hover:text-white transition-colors"
              >
                <LogOut className="w-5 h-5" />
              </button>
            </div>
          ) : (
            <button
              onClick={onShowLogin}
              className="flex items-center gap-2 px-6 py-2.5 text-sm font-bold text-amber-400 border border-amber-400/30 rounded-xl hover:bg-amber-400 hover:text-red-950 transition-all"
            >
              <User className="w-4 h-4" /> Sign In
            </button>
          )}
        </div>
      </div>
    </div>
  </nav>
);

const App = () => {
  const [projects, setProjects] = useState<Project[]>(() => {
    const saved = localStorage.getItem("ph_projects");
    return saved ? JSON.parse(saved) : INITIAL_PROJECTS;
  });
  const [user, setUser] = useState<AppUser | null>(() => {
    const saved = localStorage.getItem("ph_user");
    return saved ? JSON.parse(saved) : null;
  });
  const [view, setView] = useState<
    | "catalog"
    | "admin"
    | "login"
    | "cart"
    | "checkout"
    | "processing"
    | "verify-payment"
    | "checkout-success"
  >("catalog");
  const [loginRole, setLoginRole] = useState<"admin" | "student">("student");
  const [isRegistering, setIsRegistering] = useState(false);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<
    ProjectCategory | "All"
  >("All");
  const [notifications, setNotifications] = useState<AppNotification[]>([]);
  const [notificationHistory, setNotificationHistory] = useState<
    AppNotification[]
  >([]);

  const [registeredStudents, setRegisteredStudents] = useState<
    { email: string; password: string }[]
  >(() => {
    const saved = localStorage.getItem("ph_students");
    return saved ? JSON.parse(saved) : [STUDENT_CREDENTIALS];
  });

  const [transactions, setTransactions] = useState<Transaction[]>(() => {
    const saved = localStorage.getItem("ph_transactions");
    return saved ? JSON.parse(saved) : [];
  });

  const [activeTransactionId, setActiveTransactionId] = useState<string | null>(
    null,
  );
  const [verificationId, setVerificationId] = useState("");
  const [verificationResult, setVerificationResult] =
    useState<Transaction | null>(null);

  const [aiAdvice, setAiAdvice] = useState("");
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [aiPrompt, setAiPrompt] = useState("");

  // Admin File states
  const [adminImagePreview, setAdminImagePreview] = useState<string | null>(
    null,
  );
  const [adminFileMetadata, setAdminFileMetadata] = useState<{
    name: string;
    size: string;
    count?: number;
    isFolder: boolean;
    data?: string;
  } | null>(null);
  const imageInputRef = useRef<HTMLInputElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const folderInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    localStorage.setItem("ph_projects", JSON.stringify(projects));
  }, [projects]);

  useEffect(() => {
    localStorage.setItem("ph_students", JSON.stringify(registeredStudents));
  }, [registeredStudents]);

  useEffect(() => {
    localStorage.setItem("ph_transactions", JSON.stringify(transactions));
  }, [transactions]);

  const addNotification = (
    message: string,
    type: AppNotification["type"] = "info",
  ) => {
    const id = Date.now().toString();
    const newNotification: AppNotification = {
      id,
      message,
      type,
      timestamp: new Date(),
    };
    setNotifications((prev) => [...prev, newNotification]);
    setNotificationHistory((prev) => [newNotification, ...prev].slice(0, 50));
    setTimeout(() => {
      setNotifications((prev) => prev.filter((n) => n.id !== id));
    }, 5000);
  };

  const handleAddToCart = (project: Project) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.project.id === project.id);
      if (existing) {
        return prev.map((item) =>
          item.project.id === project.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        );
      }
      return [...prev, { project, quantity: 1 }];
    });
    addNotification(`"${project.title}" added to selections.`, "info");
  };

  const handleRemoveFromCart = (id: string) => {
    const item = cart.find((i) => i.project.id === id);
    setCart((prev) => prev.filter((item) => item.project.id !== id));
    if (item) {
      addNotification(
        `Removed "${item.project.title}" from selections.`,
        "warning",
      );
    }
  };

  const handleLogin = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;

    if (isRegistering) {
      if (registeredStudents.some((s) => s.email === email)) {
        addNotification(
          "Identity already archived. Please connect with your existing code.",
          "warning",
        );
        return;
      }
      const newStudent = { email, password };
      setRegisteredStudents((prev) => [...prev, newStudent]);
      const newUser: AppUser = { email, role: "student" };
      setUser(newUser);
      localStorage.setItem("ph_user", JSON.stringify(newUser));
      setView("catalog");
      addNotification(
        "Legacy established. Welcome to the Scholar Repository.",
        "success",
      );
      return;
    }

    if (loginRole === "admin") {
      if (
        email === ADMIN_CREDENTIALS.email &&
        password === ADMIN_CREDENTIALS.password
      ) {
        const newUser: AppUser = { email, role: "admin" };
        setUser(newUser);
        localStorage.setItem("ph_user", JSON.stringify(newUser));
        setView("admin");
        addNotification(
          "Imperial clearance granted. Welcome, Architect.",
          "success",
        );
      } else {
        addNotification(
          "Unauthorized administrator entry denied. Identity mismatch.",
          "error",
        );
      }
    } else {
      const student = registeredStudents.find(
        (s) => s.email === email && s.password === password,
      );
      if (student) {
        const newUser: AppUser = { email, role: "student" };
        setUser(newUser);
        localStorage.setItem("ph_user", JSON.stringify(newUser));
        setView("catalog");
        addNotification("Scholar entry verified. Vault unlocked.", "success");
      } else {
        addNotification(
          "Academic credentials could not be verified in the ledger.",
          "error",
        );
      }
    }
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem("ph_user");
    setView("catalog");
    addNotification("Identity disconnected from the repository.", "info");
  };

  const askAI = async () => {
    if (!aiPrompt.trim()) return;
    setIsAiLoading(true);
    const advice = await getAIProjectAdvice(aiPrompt, projects);
    setAiAdvice(advice || "");
    setIsAiLoading(false);
    addNotification("The Oracle has processed your inquiry.", "info");
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setAdminImagePreview(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      if (files.length === 1 && !e.target.webkitEntries) {
        const file = files[0];
        const reader = new FileReader();
        reader.onloadend = () => {
          setAdminFileMetadata({
            name: file.name,
            size: (file.size / 1024).toFixed(2) + " KB",
            isFolder: false,
            data: reader.result as string,
          });
        };
        reader.readAsDataURL(file);
      } else {
        let totalSize = 0;
        for (let i = 0; i < files.length; i++) {
          totalSize += files[i].size;
        }
        const firstFile = files[0];
        const folderName = firstFile.webkitRelativePath
          ? firstFile.webkitRelativePath.split("/")[0]
          : "Project Folder";
        setAdminFileMetadata({
          name: folderName,
          size: (totalSize / (1024 * 1024)).toFixed(2) + " MB",
          count: files.length,
          isFolder: true,
        });
      }
    }
  };

  const addProject = (p: Project) => {
    setProjects([p, ...projects]);
    addNotification(
      `Artifact "${p.title}" successfully archived with ${p.fileName}.`,
      "success",
    );
  };

  const deleteProject = (id: string) => {
    const p = projects.find((item) => item.id === id);
    setProjects(projects.filter((p) => p.id !== id));
    if (p) {
      addNotification(
        `Artifact "${p.title}" purged from existence.`,
        "warning",
      );
    }
  };

  const filteredProjects = projects.filter((p) => {
    const matchesSearch =
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.techStack.some((t) =>
        t.toLowerCase().includes(searchQuery.toLowerCase()),
      );
    const matchesCategory =
      selectedCategory === "All" || p.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const cartTotal = cart.reduce(
    (acc, item) => acc + item.project.price * item.quantity,
    0,
  );

  const handleCheckoutInit = () => {
    if (!user) {
      addNotification(
        "Identity verification required for acquisition. Please sign in.",
        "warning",
      );
      setView("login");
      return;
    }
    setView("checkout");
  };

  const processSimulatedPayment = (e: React.FormEvent) => {
    e.preventDefault();
    const transId =
      "TXN-" + Math.random().toString(36).substr(2, 9).toUpperCase();
    setActiveTransactionId(transId);

    const newTransaction: Transaction = {
      id: transId,
      userEmail: user?.email || "Anonymous",
      amount: cartTotal,
      items: cart.map((i) => i.project.title),
      status: PaymentStatus.PENDING,
      timestamp: new Date().toISOString(),
    };

    setTransactions((prev) => [newTransaction, ...prev]);
    setView("processing");

    // Step 1: Simulated Communication with Bank
    setTimeout(() => {
      setTransactions((prev) =>
        prev.map((t) =>
          t.id === transId ? { ...t, status: PaymentStatus.VERIFYING } : t,
        ),
      );

      // Step 2: Simulated Security Check
      setTimeout(() => {
        setTransactions((prev) =>
          prev.map((t) =>
            t.id === transId ? { ...t, status: PaymentStatus.COMPLETED } : t,
          ),
        );
        setCart([]);
        setView("checkout-success");
        addNotification(
          "Transaction authorized and verified. Resources unlocked.",
          "success",
        );
      }, 3000);
    }, 2000);
  };

  const verifyPayment = (e: React.FormEvent) => {
    e.preventDefault();
    const result = transactions.find(
      (t) => t.id.trim().toUpperCase() === verificationId.trim().toUpperCase(),
    );
    setVerificationResult(result || null);
    if (!result) {
      addNotification("Transaction sequence not found in the ledger.", "error");
    } else {
      addNotification("Transaction record retrieved successfully.", "info");
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar
        cartCount={cart.reduce((acc, item) => acc + item.quantity, 0)}
        user={user}
        onLogout={handleLogout}
        onShowCart={() => setView("cart")}
        onGoHome={() => setView("catalog")}
        onShowAdmin={() => setView("admin")}
        onShowLogin={() => setView("login")}
        onShowVerifier={() => setView("verify-payment")}
      />

      {/* Real-time Toast Notifications Area */}
      <div className="fixed bottom-8 right-8 z-[100] flex flex-col gap-4 max-w-sm w-full pointer-events-none">
        {notifications.map((n) => (
          <div
            key={n.id}
            className={`pointer-events-auto glass-dark p-5 rounded-2xl shadow-2xl border flex gap-4 animate-in slide-in-from-right-8 fade-in duration-300 ${
              n.type === "success"
                ? "border-emerald-500/30"
                : n.type === "error"
                  ? "border-rose-500/30"
                  : n.type === "warning"
                    ? "border-amber-500/30"
                    : "border-white/10"
            }`}
          >
            <div
              className={`shrink-0 w-10 h-10 rounded-xl flex items-center justify-center ${
                n.type === "success"
                  ? "bg-emerald-500/10 text-emerald-400"
                  : n.type === "error"
                    ? "bg-rose-500/10 text-rose-400"
                    : n.type === "warning"
                      ? "bg-amber-500/10 text-amber-400"
                      : "bg-red-500/10 text-red-200"
              }`}
            >
              {n.type === "success" && <CheckCircle2 className="w-6 h-6" />}
              {n.type === "error" && <AlertTriangle className="w-6 h-6" />}
              {n.type === "warning" && <Bell className="w-6 h-6" />}
              {n.type === "info" && <Info className="w-6 h-6" />}
            </div>
            <div className="flex-grow">
              <p className="text-sm font-bold text-white leading-snug">
                {n.message}
              </p>
              <p className="text-[10px] text-red-100/30 mt-1 uppercase tracking-widest font-black">
                {n.type === "success"
                  ? "Vault Confirmed"
                  : n.type === "error"
                    ? "Security Notice"
                    : n.type === "warning"
                      ? "Action Required"
                      : "Ledger Update"}
              </p>
            </div>
            <button
              onClick={() =>
                setNotifications((prev) =>
                  prev.filter((item) => item.id !== n.id),
                )
              }
              className="text-white/20 hover:text-white transition-colors self-start"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>

      <main className="flex-grow">
        {view === "catalog" && (
          <div className="max-w-7xl mx-auto px-4 py-16">
            <header className="mb-20 text-center max-w-4xl mx-auto">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-red-900/40 rounded-full text-amber-400 text-xs font-black mb-10 border border-amber-400/20 uppercase tracking-[0.2em]">
                <Star className="w-3 h-3 fill-amber-400" /> Professional Elite
                Repository
              </div>
              <h1 className="text-6xl md:text-8xl font-royal font-black text-white mb-8 leading-[1.05] tracking-tight">
                Refined <span className="text-amber-400">Excellence</span> for
                Modern Developers
              </h1>
              <p className="text-xl text-red-100/60 mb-12 leading-relaxed font-light">
                Curated collection of high-performance source code,
                documentation, and architecture.
              </p>

              <div className="flex flex-col md:flex-row gap-4 glass-dark p-4 rounded-3xl shadow-2xl">
                <div className="relative flex-grow">
                  <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-amber-400/40 w-5 h-5" />
                  <input
                    type="text"
                    placeholder="Search premium artifacts..."
                    className="w-full pl-14 pr-4 py-4 rounded-2xl border-none bg-red-950/40 focus:ring-2 focus:ring-amber-500 outline-none transition-all text-white placeholder:text-red-300/20 font-medium"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
                <select
                  className="px-8 py-4 rounded-2xl border-none bg-red-950/60 font-bold text-amber-400 outline-none focus:ring-2 focus:ring-amber-500 cursor-pointer appearance-none shadow-inner"
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value as any)}
                >
                  <option value="All">All Categories</option>
                  {Object.values(ProjectCategory).map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>
            </header>

            {/* Catalog Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
              {filteredProjects.map((project) => (
                <div
                  key={project.id}
                  className="group glass-dark rounded-[3rem] overflow-hidden hover:bg-red-900/20 hover:border-amber-400/30 transition-all duration-700 flex flex-col relative shadow-2xl"
                >
                  <div className="relative h-80 overflow-hidden">
                    <img
                      src={project.imageUrl}
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-red-950 to-transparent opacity-80 group-hover:opacity-40 transition-opacity"></div>
                    <div className="absolute top-8 left-8">
                      <span className="px-5 py-2 bg-amber-400 text-red-950 text-[10px] font-black uppercase tracking-widest rounded-xl shadow-2xl border border-white/20">
                        {project.category}
                      </span>
                    </div>
                  </div>
                  <div className="p-10 flex flex-col flex-grow">
                    <h3 className="text-3xl font-royal font-bold text-white mb-2 group-hover:text-amber-400 transition-colors leading-tight">
                      {project.title}
                    </h3>
                    <div className="text-3xl font-black text-amber-400 mb-4">
                      ${project.price.toFixed(2)}
                    </div>
                    <div
                      className="text-red-50/50 mb-6 leading-relaxed line-clamp-3 text-base font-light prose prose-invert prose-sm"
                      dangerouslySetInnerHTML={{ __html: project.description }}
                    ></div>

                    <div className="flex flex-wrap gap-2 mb-6">
                      {project.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="text-[10px] font-bold text-red-200 bg-white/5 px-3 py-1.5 rounded-lg border border-white/5"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <button
                      onClick={() => handleAddToCart(project)}
                      className="mt-auto w-full py-5 bg-white text-red-950 rounded-2xl font-black text-lg hover:bg-amber-400 transition-all flex items-center justify-center gap-3 shadow-xl active:scale-95"
                    >
                      <Plus className="w-5 h-5" /> Acquire Artifact
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {view === "checkout" && (
          <div className="max-w-4xl mx-auto px-4 py-24">
            <div className="glass-dark rounded-[4rem] overflow-hidden shadow-2xl border border-white/10 flex flex-col md:flex-row">
              <div className="md:w-1/2 p-12 bg-red-950/60">
                <h2 className="text-4xl font-royal font-black text-white mb-8">
                  Acquisition <span className="text-amber-400">Ledger</span>
                </h2>
                <div className="space-y-6 mb-12">
                  {cart.map((item) => (
                    <div
                      key={item.project.id}
                      className="flex justify-between items-start"
                    >
                      <div>
                        <h4 className="text-white font-bold text-sm">
                          {item.project.title}
                        </h4>
                        <p className="text-red-200/40 text-xs">
                          Quantity: {item.quantity}
                        </p>
                      </div>
                      <span className="text-amber-400 font-bold text-sm">
                        ${(item.project.price * item.quantity).toFixed(2)}
                      </span>
                    </div>
                  ))}
                </div>
                <div className="pt-8 border-t border-white/10 flex justify-between items-end">
                  <span className="text-red-100/50 uppercase tracking-widest font-black text-[10px]">
                    Settlement Amount
                  </span>
                  <span className="text-5xl font-royal font-black text-white">
                    ${cartTotal.toFixed(2)}
                  </span>
                </div>
              </div>
              <div className="md:w-1/2 p-12 bg-black/40">
                <div className="flex items-center gap-3 mb-10">
                  <CreditCard className="w-6 h-6 text-amber-400" />
                  <h3 className="text-xl font-bold text-white uppercase tracking-wider">
                    Vault Gateway
                  </h3>
                </div>
                <form onSubmit={processSimulatedPayment} className="space-y-6">
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase font-black text-red-200/40 ml-4">
                      Imperial Card Number
                    </label>
                    <input
                      type="text"
                      placeholder="XXXX XXXX XXXX XXXX"
                      required
                      className="w-full px-8 py-5 rounded-2xl bg-black/60 border-none outline-none focus:ring-2 focus:ring-amber-400 transition-all text-white font-bold text-center tracking-[0.3em]"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-[10px] uppercase font-black text-red-200/40 ml-4">
                        Expiry
                      </label>
                      <input
                        type="text"
                        placeholder="MM/YY"
                        required
                        className="w-full px-8 py-5 rounded-2xl bg-black/60 border-none outline-none focus:ring-2 focus:ring-amber-400 transition-all text-white font-bold text-center"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] uppercase font-black text-red-200/40 ml-4">
                        Security Code
                      </label>
                      <input
                        type="password"
                        placeholder="***"
                        required
                        className="w-full px-8 py-5 rounded-2xl bg-black/60 border-none outline-none focus:ring-2 focus:ring-amber-400 transition-all text-white font-bold text-center"
                      />
                    </div>
                  </div>
                  <div className="pt-6">
                    <button
                      type="submit"
                      className="w-full py-6 bg-amber-400 text-red-950 rounded-[2rem] font-black text-xl hover:bg-white transition-all shadow-2xl active:scale-95 flex items-center justify-center gap-3"
                    >
                      <ShieldEllipsis className="w-6 h-6" /> Authorize & Pay
                    </button>
                  </div>
                </form>
                <p className="text-[10px] text-red-200/20 text-center mt-10 leading-relaxed uppercase tracking-widest">
                  Securely processed by ProjectHub Imperial Vaults. 256-bit
                  Royal Encryption active.
                </p>
              </div>
            </div>
          </div>
        )}

        {view === "processing" && (
          <div className="min-h-[80vh] flex flex-col items-center justify-center text-center px-4">
            <div className="relative mb-12">
              <div className="absolute inset-0 bg-amber-400/20 rounded-full blur-3xl animate-pulse"></div>
              <Loader2 className="w-32 h-32 text-amber-400 animate-spin relative z-10" />
            </div>
            <h2 className="text-5xl font-royal font-black text-white mb-6">
              Verifying <span className="text-amber-400">Clearance</span>
            </h2>
            <div className="max-w-md w-full space-y-4">
              <div className="flex items-center gap-3 justify-center text-red-100/40 font-bold uppercase tracking-[0.2em] text-sm">
                <Receipt className="w-4 h-4" /> TXN: {activeTransactionId}
              </div>
              <p className="text-red-100/30 text-lg font-light leading-relaxed">
                Communicating with the secure banking nodes. Please maintain
                your session connection...
              </p>
              <div className="pt-8 flex justify-center gap-2">
                <div className="w-2 h-2 bg-amber-400 rounded-full animate-bounce delay-75"></div>
                <div className="w-2 h-2 bg-amber-400 rounded-full animate-bounce delay-150"></div>
                <div className="w-2 h-2 bg-amber-400 rounded-full animate-bounce delay-300"></div>
              </div>
            </div>
          </div>
        )}

        {view === "verify-payment" && (
          <div className="max-w-3xl mx-auto px-4 py-24">
            <div className="text-center mb-16">
              <h2 className="text-5xl font-royal font-black text-white mb-4">
                Payment <span className="text-amber-400">Verifier</span>
              </h2>
              <p className="text-red-100/40 text-lg font-light">
                Verify the status of any transaction within the imperial ledger.
              </p>
            </div>

            <div className="glass-dark p-12 rounded-[4rem] shadow-2xl border border-white/10 mb-12">
              <form
                onSubmit={verifyPayment}
                className="flex flex-col sm:flex-row gap-4"
              >
                <input
                  type="text"
                  placeholder="Enter Transaction ID (e.g. TXN-XXXXXX)"
                  value={verificationId}
                  onChange={(e) => setVerificationId(e.target.value)}
                  className="flex-grow px-8 py-5 rounded-[2rem] bg-black/60 border-none outline-none focus:ring-2 focus:ring-amber-400 transition-all text-white font-bold text-center uppercase tracking-widest"
                />
                <button
                  type="submit"
                  className="px-12 py-5 bg-amber-400 text-red-950 rounded-[2rem] font-black text-lg hover:bg-white transition-all shadow-xl active:scale-95 flex items-center justify-center gap-3"
                >
                  <SearchCheck className="w-5 h-5" /> Query Ledger
                </button>
              </form>
            </div>

            {verificationResult && (
              <div className="glass-dark p-12 rounded-[4rem] shadow-2xl border border-amber-400/20 animate-in fade-in zoom-in-95 duration-500">
                <div className="flex justify-between items-start mb-10">
                  <div>
                    <span className="text-[10px] font-black uppercase text-amber-400/40 tracking-[0.3em]">
                      Transaction Record
                    </span>
                    <h3 className="text-3xl font-royal font-bold text-white mt-2">
                      {verificationResult.id}
                    </h3>
                  </div>
                  <div
                    className={`px-6 py-2 rounded-xl text-xs font-black uppercase tracking-widest ${
                      verificationResult.status === PaymentStatus.COMPLETED
                        ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30"
                        : verificationResult.status === PaymentStatus.FAILED
                          ? "bg-rose-500/20 text-rose-400 border border-rose-500/30"
                          : "bg-amber-500/20 text-amber-400 border border-amber-500/30"
                    }`}
                  >
                    {verificationResult.status}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-10 mb-10">
                  <div>
                    <p className="text-[10px] uppercase font-black text-red-200/30 mb-2">
                      Subject Identity
                    </p>
                    <p className="text-white font-bold">
                      {verificationResult.userEmail}
                    </p>
                  </div>
                  <div>
                    <p className="text-[10px] uppercase font-black text-red-200/30 mb-2">
                      Acquisition Date
                    </p>
                    <p className="text-white font-bold">
                      {new Date(verificationResult.timestamp).toLocaleString()}
                    </p>
                  </div>
                </div>

                <div>
                  <p className="text-[10px] uppercase font-black text-red-200/30 mb-4">
                    Acquired Resources
                  </p>
                  <div className="space-y-3">
                    {verificationResult.items.map((item, idx) => (
                      <div
                        key={idx}
                        className="flex items-center gap-3 text-red-100/70 py-2 border-b border-white/5 last:border-none"
                      >
                        <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                        <span className="text-sm font-medium">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-12 pt-8 border-t border-white/10 flex justify-between items-baseline">
                  <span className="text-[10px] font-black text-amber-400/40 uppercase tracking-[0.2em]">
                    Total Assessment
                  </span>
                  <span className="text-4xl font-royal font-black text-white">
                    ${verificationResult.amount.toFixed(2)}
                  </span>
                </div>
              </div>
            )}
          </div>
        )}

        {view === "admin" && user?.role === "admin" && (
          <div className="max-w-7xl mx-auto px-4 py-20">
            <div className="flex items-center justify-between mb-16">
              <div>
                <h1 className="text-5xl font-royal font-black text-white">
                  Imperial Console
                </h1>
                <p className="text-red-200/50 mt-3 font-light">
                  Omnipotent management of the project ecosystem.
                </p>
              </div>
              <button
                onClick={() => setView("catalog")}
                className="px-8 py-3 font-bold text-amber-400 border border-amber-400/20 rounded-2xl hover:bg-white/5 transition-all"
              >
                Live Repository
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
              <div className="lg:col-span-5 xl:col-span-4">
                <div className="glass-dark p-10 rounded-[3rem] shadow-2xl h-fit sticky top-28 border border-white/5">
                  <h2 className="text-2xl font-royal font-bold mb-10 flex items-center gap-3 text-amber-400">
                    <Plus className="w-6 h-6" /> Forge Artifact
                  </h2>
                  <form
                    className="space-y-6"
                    onSubmit={async (e) => {
                      e.preventDefault();
                      const form = e.currentTarget;
                      const formData = new FormData(form);
                      const newProject: Project = {
                        id: Date.now().toString(),
                        title: formData.get("title") as string,
                        description: formData.get("description") as string,
                        category: formData.get("category") as ProjectCategory,
                        price: parseFloat(formData.get("price") as string),
                        techStack: (formData.get("tech") as string)
                          .split(",")
                          .map((t) => t.trim()),
                        features: ["Imperial Source Access"],
                        imageUrl:
                          adminImagePreview ||
                          `https://picsum.photos/seed/${Date.now()}/800/600`,
                        fileUrl: adminFileMetadata?.data || "",
                        fileName: adminFileMetadata
                          ? adminFileMetadata.isFolder
                            ? `Folder: ${adminFileMetadata.name} (${adminFileMetadata.count} files)`
                            : adminFileMetadata.name
                          : "No files",
                        createdAt: new Date().toISOString(),
                      };
                      addProject(newProject);
                      form.reset();
                      setAdminImagePreview(null);
                      setAdminFileMetadata(null);
                    }}
                  >
                    {/* Media Upload Section */}
                    <div className="grid grid-cols-3 gap-3">
                      <div
                        onClick={() => imageInputRef.current?.click()}
                        className={`relative aspect-square rounded-[1.5rem] border-2 border-dashed flex flex-col items-center justify-center cursor-pointer transition-all ${adminImagePreview ? "border-amber-400 bg-amber-400/10" : "border-white/10 hover:border-amber-400/50 hover:bg-white/5"}`}
                      >
                        {adminImagePreview ? (
                          <img
                            src={adminImagePreview}
                            className="w-full h-full object-cover rounded-[1.5rem]"
                          />
                        ) : (
                          <div className="text-center p-2">
                            <Upload className="w-6 h-6 text-amber-400/20 mx-auto mb-1" />
                            <span className="text-[8px] font-black uppercase text-amber-400/40">
                              Image
                            </span>
                          </div>
                        )}
                        <input
                          ref={imageInputRef}
                          type="file"
                          accept="image/*"
                          onChange={handleImageChange}
                          className="hidden"
                        />
                      </div>

                      <div
                        onClick={() => fileInputRef.current?.click()}
                        className={`relative aspect-square rounded-[1.5rem] border-2 border-dashed flex flex-col items-center justify-center cursor-pointer transition-all ${adminFileMetadata && !adminFileMetadata.isFolder ? "border-emerald-400 bg-emerald-400/10" : "border-white/10 hover:border-amber-400/50 hover:bg-white/5"}`}
                      >
                        {adminFileMetadata && !adminFileMetadata.isFolder ? (
                          <div className="text-center p-2">
                            <FileArchive className="w-6 h-6 text-emerald-400 mx-auto mb-1" />
                            <span className="text-[8px] font-black uppercase text-emerald-400 leading-tight block truncate w-full px-1">
                              {adminFileMetadata.name}
                            </span>
                          </div>
                        ) : (
                          <div className="text-center p-2">
                            <FileCode className="w-6 h-6 text-amber-400/20 mx-auto mb-1" />
                            <span className="text-[8px] font-black uppercase text-amber-400/40">
                              Zip/File
                            </span>
                          </div>
                        )}
                        <input
                          ref={fileInputRef}
                          type="file"
                          accept=".zip,.rar,.7z,.pdf"
                          onChange={handleFileChange}
                          className="hidden"
                        />
                      </div>

                      <div
                        onClick={() => folderInputRef.current?.click()}
                        className={`relative aspect-square rounded-[1.5rem] border-2 border-dashed flex flex-col items-center justify-center cursor-pointer transition-all ${adminFileMetadata && adminFileMetadata.isFolder ? "border-amber-500 bg-amber-500/10" : "border-white/10 hover:border-amber-400/50 hover:bg-white/5"}`}
                      >
                        {adminFileMetadata && adminFileMetadata.isFolder ? (
                          <div className="text-center p-2">
                            <FolderCode className="w-6 h-6 text-amber-400 mx-auto mb-1" />
                            <span className="text-[8px] font-black uppercase text-amber-400 leading-tight block truncate w-full px-1">
                              {adminFileMetadata.name}
                            </span>
                            <span className="text-[7px] text-white/40">
                              {adminFileMetadata.count} files
                            </span>
                          </div>
                        ) : (
                          <div className="text-center p-2">
                            <FolderPlus className="w-6 h-6 text-amber-400/20 mx-auto mb-1" />
                            <span className="text-[8px] font-black uppercase text-amber-400/40">
                              Folder
                            </span>
                          </div>
                        )}
                        <input
                          ref={folderInputRef}
                          type="file"
                          {...{
                            webkitdirectory: "",
                            directory: "",
                            multiple: true,
                          }}
                          onChange={handleFileChange}
                          className="hidden"
                        />
                      </div>
                    </div>

                    <div className="space-y-4">
                      <input
                        name="title"
                        placeholder="Project Title"
                        required
                        className="w-full p-5 rounded-2xl border-none bg-black/40 focus:ring-2 focus:ring-amber-400 outline-none text-white font-bold placeholder:text-red-200/20"
                      />
                      <input
                        name="price"
                        type="number"
                        step="0.01"
                        placeholder="Valuation ($)"
                        required
                        className="w-full p-5 rounded-2xl border-none bg-black/40 focus:ring-2 focus:ring-amber-400 outline-none text-white font-bold placeholder:text-red-200/20"
                      />
                      <select
                        name="category"
                        className="w-full p-5 rounded-2xl border-none bg-black/40 outline-none font-bold text-amber-400"
                      >
                        {Object.values(ProjectCategory).map((cat) => (
                          <option key={cat} value={cat}>
                            {cat}
                          </option>
                        ))}
                      </select>
                      <input
                        name="tech"
                        placeholder="Stack (React, Python...)"
                        className="w-full p-5 rounded-2xl border-none bg-black/40 focus:ring-2 focus:ring-amber-400 outline-none text-white font-light placeholder:text-red-200/20"
                      />
                      <RichTextEditor
                        name="description"
                        placeholder="Technical narrative and learning outcomes..."
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full py-5 bg-amber-400 text-red-950 rounded-[2rem] font-black text-xl hover:bg-white transition-all shadow-xl active:scale-95"
                    >
                      Authorize Publication
                    </button>
                  </form>
                </div>
              </div>

              <div className="lg:col-span-7 xl:col-span-8 space-y-8">
                <h2 className="text-3xl font-royal font-bold text-white mb-10">
                  Active Repository ({projects.length})
                </h2>
                {projects.map((p) => (
                  <div
                    key={p.id}
                    className="glass-dark p-8 rounded-[3.5rem] flex items-center justify-between group transition-all hover:bg-red-950/40 shadow-2xl border border-white/5"
                  >
                    <div className="flex items-center gap-10">
                      <img
                        src={p.imageUrl}
                        className="w-24 h-24 rounded-[2rem] object-cover bg-black/40 border border-white/10"
                      />
                      <div>
                        <h4 className="font-royal font-bold text-2xl text-white">
                          {p.title}
                        </h4>
                        <div className="flex items-center gap-5 mt-3">
                          <span className="text-[11px] font-black uppercase text-amber-400 bg-amber-400/10 px-4 py-1.5 rounded-xl border border-amber-400/20">
                            {p.category}
                          </span>
                          <span className="text-xl font-bold text-red-200/40">
                            ${p.price.toFixed(2)}
                          </span>
                          {p.fileName && (
                            <div className="flex items-center gap-2 text-[10px] font-black text-emerald-400/60 uppercase tracking-widest border border-emerald-400/20 px-3 py-1 rounded-lg">
                              {p.fileName.includes("Folder") ? (
                                <FolderCode className="w-3 h-3" />
                              ) : (
                                <FileCode className="w-3 h-3" />
                              )}
                              {p.fileName}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                    <button
                      onClick={() =>
                        confirm("Purge artifact permanently?") &&
                        deleteProject(p.id)
                      }
                      className="p-5 text-red-400 hover:text-white hover:bg-red-600 rounded-[1.5rem] transition-all"
                    >
                      <Trash2 className="w-6 h-6" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {view === "login" && (
          <div className="min-h-[85vh] flex items-center justify-center px-4">
            <div className="max-w-md w-full glass-dark p-12 rounded-[4rem] shadow-2xl text-center border border-white/10 animate-in fade-in zoom-in-95 duration-500">
              <div className="bg-amber-400 w-24 h-24 rounded-[2.5rem] flex items-center justify-center mx-auto mb-10 rotate-6 shadow-2xl shadow-black/60">
                <ShieldCheck className="w-12 h-12 text-red-950" />
              </div>
              <h2 className="text-4xl font-royal font-bold text-white mb-6 tracking-tight">
                {isRegistering ? "Scholar Registration" : "Vault Entry"}
              </h2>
              <p className="text-red-100/40 mb-10 font-light leading-relaxed">
                {isRegistering
                  ? "Initiate your academic journey by archiving your identity."
                  : "Select your clearance level to access the repository."}
              </p>

              <div className="flex p-1.5 bg-black/40 rounded-2xl mb-10 border border-white/5">
                <button
                  onClick={() => {
                    setLoginRole("student");
                    setIsRegistering(false);
                  }}
                  className={`flex-1 flex items-center justify-center gap-2 py-3.5 rounded-xl font-black text-xs uppercase tracking-[0.1em] transition-all ${loginRole === "student" ? "bg-amber-400 text-red-950 shadow-lg" : "text-red-100/40 hover:text-white"}`}
                >
                  <GraduationCap className="w-4 h-4" /> Scholar
                </button>
                <button
                  onClick={() => {
                    setLoginRole("admin");
                    setIsRegistering(false);
                  }}
                  className={`flex-1 flex items-center justify-center gap-2 py-3.5 rounded-xl font-black text-xs uppercase tracking-[0.1em] transition-all ${loginRole === "admin" ? "bg-red-800 text-white shadow-lg" : "text-red-100/40 hover:text-white"}`}
                >
                  <Briefcase className="w-4 h-4" /> Architect
                </button>
              </div>

              <form className="space-y-6" onSubmit={handleLogin}>
                <div className="text-left space-y-2">
                  <label className="text-[10px] uppercase tracking-[0.2em] font-black text-amber-400/40 ml-4">
                    Identity Code
                  </label>
                  <input
                    name="email"
                    type="text"
                    placeholder="Identity Code / Email"
                    required
                    className="w-full px-8 py-5 rounded-2xl border-none bg-black/40 outline-none focus:ring-2 focus:ring-amber-400 transition-all font-bold text-white text-center"
                  />
                </div>
                <div className="text-left space-y-2">
                  <label className="text-[10px] uppercase tracking-[0.2em] font-black text-amber-400/40 ml-4">
                    Secure Phrase
                  </label>
                  <input
                    name="password"
                    type="password"
                    placeholder="Secure Phrase"
                    required
                    className="w-full px-8 py-5 rounded-2xl border-none bg-black/40 outline-none focus:ring-2 focus:ring-amber-400 transition-all font-bold text-white text-center"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-6 bg-amber-400 text-red-950 rounded-[2rem] font-black text-2xl hover:bg-white transition-all shadow-2xl active:scale-95 flex items-center justify-center gap-3"
                >
                  {isRegistering ? (
                    <UserPlus className="w-6 h-6" />
                  ) : (
                    <LogIn className="w-6 h-6" />
                  )}
                  {isRegistering
                    ? "Complete Registration"
                    : "Establish Connection"}
                </button>
              </form>

              <div className="mt-10 flex flex-col items-center gap-4">
                {loginRole === "student" && (
                  <button
                    onClick={() => setIsRegistering(!isRegistering)}
                    className="text-amber-400/60 hover:text-amber-400 font-bold text-sm tracking-wide transition-colors"
                  >
                    {isRegistering
                      ? "Already archived? Sign in here."
                      : "First time arrival? Register identity."}
                  </button>
                )}
                <button
                  onClick={() => setView("catalog")}
                  className="text-red-200/30 hover:text-white font-bold text-xs uppercase tracking-[0.3em] transition-colors"
                >
                  Return to Repository
                </button>
              </div>
            </div>
          </div>
        )}

        {view === "cart" && (
          <div className="max-w-6xl mx-auto px-4 py-24">
            <h1 className="text-6xl font-royal font-black mb-20 text-white text-center">
              Your Reservations
            </h1>
            {cart.length === 0 ? (
              <div className="text-center py-40 glass-dark rounded-[4rem] border-2 border-dashed border-white/10">
                <ShoppingCart className="w-24 h-24 text-red-800/20 mx-auto mb-10" />
                <p className="text-red-100/30 text-3xl font-light">
                  No artifacts reserved for acquisition.
                </p>
                <button
                  onClick={() => setView("catalog")}
                  className="mt-16 px-14 py-6 bg-white text-red-950 rounded-[2rem] font-black text-2xl hover:bg-amber-400 shadow-2xl transition-all"
                >
                  Browse Repository
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
                <div className="lg:col-span-2 space-y-10">
                  {cart.map((item) => (
                    <div
                      key={item.project.id}
                      className="glass-dark p-10 rounded-[4rem] flex items-center justify-between shadow-2xl group border border-white/5"
                    >
                      <div className="flex items-center gap-10">
                        <div className="relative overflow-hidden w-32 h-32 rounded-[2.5rem] border border-white/10 shadow-2xl">
                          <img
                            src={item.project.imageUrl}
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                          />
                        </div>
                        <div>
                          <h4 className="font-royal font-bold text-3xl text-white">
                            {item.project.title}
                          </h4>
                          <div className="flex items-center gap-4">
                            <p className="text-amber-400 font-black text-3xl mt-3">
                              ${(item.project.price * item.quantity).toFixed(2)}
                            </p>
                            {item.quantity > 1 && (
                              <span className="text-red-200/30 mt-4 text-sm font-bold">
                                ({item.quantity} units)
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                      <button
                        onClick={() => handleRemoveFromCart(item.project.id)}
                        className="p-5 text-red-300 hover:text-white transition-colors"
                      >
                        <Trash2 className="w-8 h-8" />
                      </button>
                    </div>
                  ))}
                </div>
                <div className="lg:col-span-1">
                  <div className="bg-red-950/80 p-12 rounded-[4rem] text-white shadow-2xl border border-white/10 sticky top-28 backdrop-blur-3xl">
                    <h3 className="text-4xl font-royal font-bold mb-12 text-amber-100">
                      Settlement
                    </h3>
                    <div className="space-y-8 mb-16">
                      <div className="flex justify-between text-red-100/40">
                        <span className="font-light">Treasury Assessment</span>
                        <span className="font-bold text-white">
                          ${cartTotal.toFixed(2)}
                        </span>
                      </div>
                      <div className="flex justify-between text-red-100/40">
                        <span className="font-light">Encrypted Delivery</span>
                        <span className="font-bold text-emerald-400 uppercase tracking-widest text-xs">
                          Verified Instant
                        </span>
                      </div>
                      <div className="border-t border-white/10 pt-10 flex justify-between font-black text-5xl">
                        <span className="tracking-tighter">Total</span>
                        <span className="text-amber-400">
                          ${cartTotal.toFixed(2)}
                        </span>
                      </div>
                    </div>
                    <button
                      onClick={handleCheckoutInit}
                      className="w-full py-8 bg-amber-400 text-red-950 rounded-[2.5rem] font-black text-3xl hover:bg-white transition-all shadow-2xl active:scale-95"
                    >
                      Initialize Acquisition
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {view === "checkout-success" && (
          <div className="min-h-[90vh] flex flex-col items-center justify-center px-4 text-center">
            <div className="bg-amber-400 w-40 h-40 rounded-[4rem] flex items-center justify-center mb-12 rotate-12 animate-pulse shadow-2xl shadow-amber-400/20">
              <CheckCircle2 className="w-20 h-20 text-red-950" />
            </div>
            <h1 className="text-7xl md:text-9xl font-royal font-black text-white mb-10 tracking-tighter">
              Acquisition <span className="text-amber-400">Complete</span>
            </h1>
            <p className="text-3xl text-red-100/40 mb-16 max-w-3xl font-light leading-relaxed">
              Artifact source code and technical documentation has been
              successfully moved to your digital secure storage.
            </p>

            <div className="flex flex-col items-center gap-8 w-full max-w-lg">
              <div className="glass-dark p-6 rounded-2xl w-full border border-amber-400/20">
                <span className="text-[10px] font-black uppercase text-amber-400/40 tracking-widest block mb-2">
                  Vault Reference
                </span>
                <p className="text-white font-mono text-xl">
                  {activeTransactionId}
                </p>
                <p className="text-[10px] text-red-200/20 mt-2">
                  Use this code in the Payment Verifier to track your
                  settlement.
                </p>
              </div>
              <button
                onClick={() => setView("catalog")}
                className="px-20 py-8 bg-white text-red-950 rounded-[3rem] font-black text-3xl hover:bg-amber-400 shadow-2xl transition-all hover:scale-105 active:scale-95"
              >
                Return to Repository
              </button>
            </div>
          </div>
        )}
      </main>

      <footer className="bg-black/40 border-t border-white/5 py-32 backdrop-blur-2xl">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <div className="flex flex-col items-center gap-12">
            <div className="flex items-center gap-4 group cursor-default">
              <div className="bg-red-900 p-3 rounded-xl border border-white/10 group-hover:rotate-12 transition-transform">
                <Package className="w-8 h-8 text-amber-400" />
              </div>
              <span className="text-4xl font-royal font-black text-white tracking-tighter">
                ProjectHub
              </span>
            </div>
            <p className="text-red-100/30 max-w-2xl mx-auto leading-relaxed text-xl font-light italic">
              "The most prestigious repository of high-performance artifacts for
              elite scholars."
            </p>
            <div className="flex flex-wrap justify-center gap-16 mt-6">
              {["Terms of Service"].map((item) => (
                <a
                  key={item}
                  href="#"
                  className="text-red-200/20 hover:text-amber-400 font-bold text-sm uppercase tracking-[0.4em] transition-colors"
                >
                  {item}
                </a>
              ))}
            </div>
            <div className="mt-20 pt-12 border-t border-white/5 text-red-100/10 text-[11px] font-black uppercase tracking-[0.6em]">
              &copy; MMXXIV ProjectHub Imperial Repositories
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
