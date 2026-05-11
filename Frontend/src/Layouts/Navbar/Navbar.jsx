import React, { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import Button from "../../Common/Components/Buttons/Button";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import useAuthStore from "../../Common/Store/useAuthStore";
import { searchBook } from "../../Features/Library/api/booksApi";

const Navbar = () => {
  const location = useLocation();
  const loggedIn = useAuthStore((state) => state.isLoggedIn);
  const navigate = useNavigate();
  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);
  const isLibrarian = user?.priority === 1;
  const isAuthPage = location.pathname === "/auth";

  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [showResults, setShowResults] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const searchRef = useRef(null);
  const userMenuRef = useRef(null);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Library", path: "/library" },
    { name: "Profile", path: "/profile" },
  ];

  useEffect(() => {
    const handleClick = (e) => {
      if (searchRef.current && !searchRef.current.contains(e.target)) setShowResults(false);
      if (userMenuRef.current && !userMenuRef.current.contains(e.target)) setShowUserMenu(false);
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  useEffect(() => {
    if (!searchQuery.trim()) { setSearchResults([]); setShowResults(false); return; }
    const timer = setTimeout(() => {
      searchBook(searchQuery.trim())
        .then((res) => { setSearchResults(res.data || []); setShowResults(true); })
        .catch(() => setSearchResults([]));
    }, 300);
    return () => clearTimeout(timer);
  }, [searchQuery]);

  const handleLogout = () => { logout(); setShowUserMenu(false); navigate("/"); };

  // Fix 6: if already on /auth, use setIsLogin state instead of navigate
  const handleAuthNav = (isLogin) => {
    if (isAuthPage) {
      // dispatch a custom event AuthPage listens to
      window.dispatchEvent(new CustomEvent("auth-switch", { detail: { isLogin } }));
    } else {
      navigate("/auth", { state: { isLogin } });
    }
  };

  return (
    <nav className="fixed top-0 w-full z-50 backdrop-blur-md h-16 flex items-center nav-glass">
      <div className="grid grid-cols-[1fr_auto_1fr] items-center w-full mx-auto px-6 md:px-12 gap-4">
        {/* Brand */}
        <div className="text-2xl font-bold tracking-tight text-[#111827] shrink-0">
          <a href="/">Book Haven</a>
        </div>

        {/* Nav Links */}
        <ul className="hidden md:flex items-center justify-center gap-8 shrink-0">
          {navLinks.map((link) => (
            <li key={link.name}>
              <NavLink
                to={link.path}
                className={({ isActive }) =>
                  `nav-link relative pb-1 text-sm font-medium transition-colors ${isActive ? "text-primary nav-link-active" : "text-zinc-500 hover:text-primary"}`
                }
              >
                {({ isActive }) => (
                  <>
                    {link.name}
                    {isActive && (
                      <motion.div layoutId="underline" className="absolute left-0 right-0 -bottom-1 h-[2px] bg-primary rounded-full" />
                    )}
                  </>
                )}
              </NavLink>
            </li>
          ))}
        </ul>

        {/* Right Side */}
        <div className="flex items-center justify-end gap-4">
          {/* Search Bar — right side, before auth */}
          <div className="hidden md:flex w-56 lg:w-64 relative shrink-0" ref={searchRef}>
          <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400 text-sm">search</span>
          <input
            type="text" value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search titles..."
            className="w-full bg-zinc-100 border-none rounded-full py-2 pl-10 pr-4 text-xs font-medium focus:ring-2 focus:ring-primary/20 outline-none transition-all"
          />
          {showResults && searchResults.length > 0 && (
            <div className="absolute top-full right-0 mt-2 w-72 bg-white rounded-2xl shadow-xl border border-zinc-100 overflow-hidden z-50">
              {searchResults.map((book) => (
                <div
                  key={book.isbn}
                  onClick={() => { setSearchQuery(""); setShowResults(false); navigate("/library"); }}
                  className="flex items-center gap-3 px-4 py-3 hover:bg-zinc-50 cursor-pointer transition-colors"
                >
                  <img src={book.imageURL} alt={book.title} className="w-8 h-10 object-cover rounded-lg bg-zinc-200" />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-bold text-zinc-900 truncate">{book.title}</p>
                    <p className="text-[10px] text-zinc-400">{book.author}</p>
                  </div>
                  <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full shrink-0 ${book.available ? "bg-green-50 text-green-600" : "bg-orange-50 text-orange-500"}`}>
                    {book.available ? "Available" : "In Use"}
                  </span>
                </div>
              ))}
            </div>
          )}
          {showResults && searchResults.length === 0 && searchQuery.trim() && (
            <div className="absolute top-full right-0 mt-2 w-72 bg-white rounded-2xl shadow-xl border border-zinc-100 px-4 py-3 z-50">
              <p className="text-xs text-zinc-400">No books found for "{searchQuery}"</p>
            </div>
          )}
          </div>

          {/* Auth / User */}
          {loggedIn ? (
            <div className="relative shrink-0" ref={userMenuRef}>
              <div
                onClick={() => setShowUserMenu((v) => !v)}
                className="w-10 h-10 rounded-full bg-primary flex items-center justify-center cursor-pointer hover:opacity-80 transition-opacity"
              >
                {user?.imageURL ? (
                  <img src={user.imageURL} alt={user.name} className="w-10 h-10 rounded-full object-cover" />
                ) : (
                  <span className="text-white font-bold text-sm">{user?.name?.charAt(0).toUpperCase()}</span>
                )}
              </div>
              {showUserMenu && (
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-2xl shadow-xl border border-zinc-100 overflow-hidden z-50">
                  <div className="px-4 py-3 border-b border-zinc-100">
                    <p className="text-xs font-bold text-zinc-900 truncate">{user?.name}</p>
                    <p className="text-[10px] text-zinc-400 truncate">{user?.email}</p>
                  </div>
                  <button onClick={() => { navigate("/profile"); setShowUserMenu(false); }} className="w-full text-left px-4 py-3 text-xs font-medium text-zinc-700 hover:bg-zinc-50 flex items-center gap-2">
                    <span className="material-symbols-outlined text-[16px]">person</span> My Profile
                  </button>
                  {isLibrarian && (
                    <button onClick={() => { navigate("/dashboard"); setShowUserMenu(false); }} className="w-full text-left px-4 py-3 text-xs font-medium text-zinc-700 hover:bg-zinc-50 flex items-center gap-2">
                      <span className="material-symbols-outlined text-[16px]">dashboard</span> Dashboard
                    </button>
                  )}
                  <button onClick={handleLogout} className="w-full text-left px-4 py-3 text-xs font-medium text-red-500 hover:bg-red-50 flex items-center gap-2">
                    <span className="material-symbols-outlined text-[16px]">logout</span> Log Out
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="flex items-center gap-3 shrink-0">
              <Button onClick={() => handleAuthNav(true)} variant="ghost" size="md">Log In</Button>
              <Button onClick={() => handleAuthNav(false)} variant="primary" size="md">Get Started</Button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
