import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { borrowBook, returnBook } from "../api/booksApi";
import useAuthStore from "../../../Common/Store/useAuthStore";

const BookCard = ({ book, onReturn }) => {
  const { isbn, title, author, imageURL, category, available: isAvailable, currentBorrower } = book;

  const isLoggedIn = useAuthStore((state) => state.isLoggedIn);
  const user = useAuthStore((state) => state.user);
  const updateUserStore = useAuthStore((state) => state.login);
  const bookmarks = useAuthStore((state) => state.bookmarks);
  const addBookmark = useAuthStore((state) => state.addBookmark);
  const removeBookmark = useAuthStore((state) => state.removeBookmark);

  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const navigate = useNavigate();
  const [available, setAvailable] = useState(isAvailable);
  const [borrower, setBorrower] = useState(currentBorrower);

  const isBookmarked = bookmarks.some((b) => b.isbn === isbn);

  useEffect(() => {
    setAvailable(isAvailable);
    setBorrower(currentBorrower);
  }, [isAvailable, currentBorrower]);

  const isBorrower = Boolean(
    (user?.id && borrower?.id && user.id === borrower.id) ||
    (user?.email && borrower?.email && user.email === borrower.email),
  );

  const clearMessages = () => setTimeout(() => { setError(null); setSuccess(null); }, 3000);

  const extractError = (err) => {
    const data = err?.response?.data;
    if (!data) return "An error occurred.";
    if (typeof data === "string") return data;
    if (typeof data === "object") return data.error || data.message || "An error occurred.";
    return "An error occurred.";
  };

  const handleBorrow = () => {
    if (!isLoggedIn) { navigate("/auth", { state: { isLogin: true } }); return; }
    borrowBook(isbn, user)
      .then((response) => {
        setSuccess(response.data);
        setAvailable(false);
        setBorrower(user);
        if (user) {
          const updatedBorrowed = [...(user.borrowedBooks || []), book];
          updateUserStore({ ...user, borrowedBooks: updatedBorrowed });
        }
        clearMessages();
      })
      .catch((err) => { setError(extractError(err)); clearMessages(); });
  };

  const handleJoinWaitlist = () => {
    if (!isLoggedIn) { navigate("/auth", { state: { isLogin: true } }); return; }
    borrowBook(isbn, user)
      .then((response) => {
        setSuccess(response.data);
        clearMessages();
      })
      .catch((err) => { setError(extractError(err)); clearMessages(); });
  };

  const handleReturn = () => {
    returnBook(isbn)
      .then((response) => {
        setSuccess(response.data);
        setAvailable(true);
        setBorrower(null);
        if (user) {
          const updatedBorrowed = (user.borrowedBooks || []).filter((b) => b.isbn !== isbn);
          const updatedBooksRead = (user.booksRead || 0) + 1;
          updateUserStore({ ...user, borrowedBooks: updatedBorrowed, booksRead: updatedBooksRead });
        }
        if (onReturn) onReturn();
        clearMessages();
      })
      .catch((err) => { setError(extractError(err)); clearMessages(); });
  };

  const handleBookmark = () => {
    if (!isLoggedIn) { navigate("/auth", { state: { isLogin: true } }); return; }
    if (isBookmarked) {
      removeBookmark(isbn);
    } else {
      addBookmark(book);
    }
  };

  return (
    <div className="bg-white rounded-[32px] overflow-hidden border border-zinc-100 shadow-sm flex flex-col h-full hover:shadow-md transition-shadow duration-300">
      <div className="relative aspect-[3/4] bg-zinc-900 flex items-center justify-center overflow-hidden">
        <span className={`absolute top-4 right-4 px-3 py-1 rounded-full text-[9px] font-bold uppercase tracking-widest z-10 border ${
          available ? "bg-green-50 text-green-600 border-green-100" : "bg-orange-50 text-orange-600 border-orange-100"
        }`}>
          {available ? "Available" : "In Use"}
        </span>
        <img src={imageURL} alt={title} className="w-full h-full object-cover transition-transform duration-500 hover:scale-105" />
      </div>

      <div className="p-6 flex flex-col flex-1">
        <h3 className="text-xl font-bold text-zinc-900 truncate font-heading">{title}</h3>
        <p className="text-zinc-500 text-sm font-body">{author}</p>
        {category && <p className="text-zinc-400 text-xs mt-1">{category}</p>}

        <div className="mt-8">
          {error && <p className="text-red-500 text-xs mt-1 mb-2">{error}</p>}
          {success && <p className="text-green-500 text-xs mt-1 mb-2">{success}</p>}
          <div className="flex gap-2">
            <button
              onClick={available ? handleBorrow : isBorrower ? handleReturn : handleJoinWaitlist}
              className={`flex-1 py-3 rounded-xl text-sm font-bold transition-all ${
                available
                  ? "bg-primary text-white shadow-lg shadow-primary/20 hover:bg-primary/90"
                  : isBorrower
                    ? "bg-green-500 text-white shadow-lg shadow-green-500/20 hover:bg-green-600"
                    : "bg-zinc-900 text-white hover:bg-zinc-800"
              }`}
            >
              {available ? "Borrow" : isBorrower ? "Return" : "Join Waitlist"}
            </button>
            <button
              onClick={handleBookmark}
              className={`px-3 py-3 border-2 rounded-xl transition-all ${
                isBookmarked
                  ? "border-primary text-primary bg-primary/5"
                  : "border-zinc-100 text-zinc-400 hover:text-primary hover:border-primary/20"
              }`}
            >
              <span className="material-symbols-outlined text-[20px]">
                {isBookmarked ? "bookmark_added" : "bookmark"}
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookCard;
