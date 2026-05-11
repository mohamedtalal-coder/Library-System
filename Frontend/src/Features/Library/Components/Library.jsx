import BookCard from "./BookCard";
import Button from "../../../Common/Components/Buttons/Button";
import Modal from "../../../Common/Components/Modal/Modal";
import { addBook, getBooks } from "../api/booksApi";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import useAuthStore from "../../../Common/Store/useAuthStore";

const Library = () => {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formError, setFormError] = useState(null);
  const [formLoading, setFormLoading] = useState(false);
  const user = useAuthStore((state) => state.user);
  const isLoggedIn = useAuthStore((state) => state.isLoggedIn);
  const navigate = useNavigate();

  const [newBook, setNewBook] = useState({
    isbn: "", title: "", author: "", category: "", imageURL: "", available: true,
  });

  const fetchBooks = () => {
    getBooks()
      .then((response) => setBooks(response.data))
      .catch((err) => setError(err))
      .finally(() => setLoading(false));
  };

  useEffect(() => { fetchBooks(); }, []);

  const handleAddBook = () => {
    setFormError(null);
    if (!newBook.isbn || !newBook.title || !newBook.author) {
      setFormError("ISBN, title, and author are required.");
      return;
    }
    setFormLoading(true);
    addBook(newBook)
      .then(() => {
        setIsModalOpen(false);
        setNewBook({ isbn: "", title: "", author: "", category: "", imageURL: "", available: true });
        fetchBooks();
      })
      .catch((err) => {
        const data = err.response?.data;
        setFormError(typeof data === "object" ? data.error || "Failed to add book." : data || "Failed to add book.");
      })
      .finally(() => setFormLoading(false));
  };

  const canAddBook = isLoggedIn && user?.priority === 1;

  return (
    <div className="max-w-full mx-auto px-4 md:px-12">
      <div className="grid grid-cols-12 gap-8 items-start">
        {/* LEFT: Book Gallery */}
        <section className="col-span-12 lg:col-span-9">
          <div className="flex justify-between items-end mb-10 pt-2 gap-4 flex-wrap">
            <h1 className="text-5xl font-bold font-heading text-zinc-900 tracking-tight">
              Explore Library
            </h1>
            {canAddBook && (
              <button
                onClick={() => setIsModalOpen(true)}
                className="flex items-center gap-2 px-6 py-3 bg-primary text-white rounded-2xl font-bold hover:bg-primary/90 transition-all shadow-lg shadow-primary/20"
              >
                <span className="material-symbols-outlined">add</span>
                Add New Book
              </button>
            )}
          </div>

          {loading && <p className="text-zinc-400 text-sm">Loading books...</p>}
          {error && <p className="text-red-500 text-sm">Failed to load books.</p>}
          {!loading && books.length === 0 && (
            <p className="text-zinc-400 text-sm">No books found.</p>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {books.map((book) => (
              <BookCard key={book.isbn} book={book} onReturn={fetchBooks} />
            ))}
          </div>
        </section>

        {/* RIGHT: Sidebar */}
        <aside className="col-span-12 lg:col-span-3 space-y-6 pt-2 sticky top-24 self-start">
          <div className="bg-white rounded-[32px] p-8 border border-zinc-100 shadow-sm">
            <h2 className="text-2xl font-bold mb-6 font-heading tracking-tight">Your Stats</h2>
            <div className="space-y-4">
              <StatItem icon="menu_book" label="Books Borrowed" value={user?.borrowedBooks?.length ?? 0} />
            </div>
            <Button variant="ghost" onClick={() => navigate("/profile")} className="w-full mt-8 border border-zinc-200 rounded-2xl text-zinc-600 font-bold text-sm py-4">
              View All Reports
            </Button>
          </div>

          <div className="bg-white rounded-[32px] p-8 border border-zinc-100 shadow-sm">
            <h2 className="text-2xl font-bold mb-6 font-heading tracking-tight">Library Info</h2>
            <div className="space-y-3">
              <InfoItem label="Total Books" value={books.length} />
              <InfoItem label="Available" value={books.filter((b) => b.available).length} />
              <InfoItem label="Borrowed" value={books.filter((b) => !b.available).length} />
            </div>
          </div>
        </aside>
      </div>

      {/* Add Book Modal */}
      <Modal isOpen={isModalOpen} onClose={() => { setIsModalOpen(false); setFormError(null); }} title="Add New Book">
        <div className="space-y-4">
          {formError && <p className="text-red-500 text-sm">{formError}</p>}
          {[
            { label: "ISBN *", key: "isbn", placeholder: "978-0000000000" },
            { label: "Title *", key: "title", placeholder: "Book title" },
            { label: "Author *", key: "author", placeholder: "Author name" },
            { label: "Category", key: "category", placeholder: "e.g. Fiction" },
            { label: "Image URL", key: "imageURL", placeholder: "https://..." },
          ].map(({ label, key, placeholder }) => (
            <div key={key}>
              <label className="block text-xs font-bold text-zinc-500 uppercase mb-1">{label}</label>
              <input
                type="text" placeholder={placeholder} value={newBook[key]}
                onChange={(e) => setNewBook((prev) => ({ ...prev, [key]: e.target.value }))}
                className="w-full p-3 bg-zinc-50 border border-zinc-200 rounded-xl focus:ring-2 focus:ring-primary/30 outline-none text-sm"
              />
            </div>
          ))}
          <div className="flex items-center gap-3 pt-1">
            <input
              type="checkbox" id="available" checked={newBook.available}
              onChange={(e) => setNewBook((prev) => ({ ...prev, available: e.target.checked }))}
              className="accent-primary w-4 h-4"
            />
            <label htmlFor="available" className="text-sm font-medium text-zinc-700">Available immediately</label>
          </div>
          <div className="flex gap-3 pt-2">
            <Button variant="secondary" className="flex-1" onClick={() => { setIsModalOpen(false); setFormError(null); }}>Cancel</Button>
            <Button variant="primary" className="flex-1" onClick={handleAddBook} disabled={formLoading}>
              {formLoading ? "Adding..." : "Add Book"}
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

const StatItem = ({ icon, label, value }) => (
  <div className="flex items-center gap-4 p-4 bg-zinc-50 rounded-2xl">
    <div className="size-10 rounded-xl bg-white flex items-center justify-center text-primary shadow-sm">
      <span className="material-symbols-outlined text-[20px]">{icon}</span>
    </div>
    <div>
      <p className="text-[9px] uppercase font-bold text-zinc-400 tracking-widest leading-none mb-1">{label}</p>
      <p className="text-xl font-bold text-zinc-900 leading-none">{value}</p>
    </div>
  </div>
);

const InfoItem = ({ label, value }) => (
  <div className="flex justify-between items-center py-2 border-b border-zinc-100 last:border-0">
    <span className="text-xs text-zinc-500 font-medium">{label}</span>
    <span className="text-sm font-bold text-zinc-900">{value}</span>
  </div>
);

export default Library;
