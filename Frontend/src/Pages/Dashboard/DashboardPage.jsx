import React, { useEffect, useState } from "react";
import StatCardGrid from "../../Features/Dashboard/Components/StatCardGrid";
import QuickActions from "../../Features/Dashboard/Components/QuickActions";
import ActivityList from "../../Features/Dashboard/Components/ActivityList";
import { getBooks, addBook, updateBook, deleteBook } from "../../Features/Library/api/booksApi";
import { getUsers } from "../../Features/Dashboard/api/dashboardApi";
import useAuthStore from "../../Common/Store/useAuthStore";
import Modal from "../../Common/Components/Modal/Modal";
import Button from "../../Common/Components/Buttons/Button";

const DashboardPage = () => {
  const user = useAuthStore((state) => state.user);
  const isLibrarian = user?.priority === 1;

  const [books, setBooks] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  // Modal state
  const [modal, setModal] = useState(null); // "add" | "update" | "delete"
  const [formError, setFormError] = useState(null);
  const [formLoading, setFormLoading] = useState(false);

  const [newBook, setNewBook] = useState({ isbn: "", title: "", author: "", category: "", imageURL: "", available: true });
  const [updateIsbn, setUpdateIsbn] = useState("");
  const [updateData, setUpdateData] = useState({ title: "", author: "", category: "", imageURL: "" });
  const [deleteIsbn, setDeleteIsbn] = useState("");

  const fetchData = () => {
    Promise.all([getBooks(), getUsers()])
      .then(([booksRes, usersRes]) => {
        setBooks(booksRes.data);
        setUsers(usersRes.data);
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => { fetchData(); }, []);

  const closeModal = () => { setModal(null); setFormError(null); };

  const normalizeError = (err, fallback) => {
    const data = err.response?.data;
    if (typeof data === "string") return data;
    if (data && typeof data === "object") return data.message || data.error || fallback;
    return fallback;
  };

  const buildUpdatePayload = (data) => {
    const payload = {};
    Object.entries(data).forEach(([key, value]) => {
      if (typeof value === "string") {
        const trimmed = value.trim();
        if (trimmed) payload[key] = trimmed;
      }
    });
    return payload;
  };

  const handleAddBook = () => {
    if (!newBook.isbn || !newBook.title || !newBook.author) {
      setFormError("ISBN, title, and author are required."); return;
    }
    setFormLoading(true);
    addBook(newBook)
      .then(() => { closeModal(); setNewBook({ isbn: "", title: "", author: "", category: "", imageURL: "", available: true }); fetchData(); })
      .catch((err) => setFormError(normalizeError(err, "Failed to add book.")))
      .finally(() => setFormLoading(false));
  };

  const handleUpdateBook = () => {
    if (!updateIsbn) { setFormError("ISBN is required."); return; }
    const payload = buildUpdatePayload(updateData);
    if (Object.keys(payload).length === 0) {
      setFormError("Provide at least one field to update.");
      return;
    }
    setFormLoading(true);
    updateBook(updateIsbn, payload)
      .then(() => { closeModal(); setUpdateIsbn(""); setUpdateData({ title: "", author: "", category: "", imageURL: "" }); fetchData(); })
      .catch((err) => setFormError(normalizeError(err, "Failed to update book.")))
      .finally(() => setFormLoading(false));
  };

  const handleDeleteBook = () => {
    if (!deleteIsbn) { setFormError("ISBN is required."); return; }
    setFormLoading(true);
    deleteBook(deleteIsbn)
      .then(() => { closeModal(); setDeleteIsbn(""); fetchData(); })
      .catch((err) => setFormError(normalizeError(err, "Failed to delete book.")))
      .finally(() => setFormLoading(false));
  };

  const stats = [
    { label: "Total Users", value: loading ? "..." : users.length, icon: "group" },
    { label: "Total Books", value: loading ? "..." : books.length, icon: "auto_stories" },
    { label: "Available", value: loading ? "..." : books.filter((b) => b.available).length, icon: "check_circle" },
    { label: "Borrowed", value: loading ? "..." : books.filter((b) => !b.available).length, icon: "schedule" },
  ];

  const recentActivity = books.slice(-5).reverse().map((b, i) => ({
    id: i,
    title: b.title,
    meta: `by ${b.author} · ${b.category || "General"}`,
    status: b.available ? "Available" : "Borrowed",
    time: "In library",
  }));

  const actions = isLibrarian ? [
    { label: "Add Book", icon: "add", meta: "Create", onClick: () => setModal("add") },
    { label: "Update Book", icon: "edit", meta: "Modify", onClick: () => setModal("update") },
    { label: "Delete Book", icon: "delete", meta: "Remove", onClick: () => setModal("delete") },
  ] : [];

  return (
    <div className="px-4 md:px-12 py-6 space-y-8">
      <div>
        <h1 className="text-4xl font-bold font-heading text-zinc-900">Dashboard</h1>
        <p className="text-zinc-500 mt-1 text-sm">
          {isLibrarian ? "Librarian view — manage your library." : "Welcome back, " + (user?.name || "reader") + "."}
        </p>
      </div>

      <StatCardGrid stats={stats} />

      <div className="grid grid-cols-12 gap-8">
        <div className="col-span-12 lg:col-span-8">
          <ActivityList items={recentActivity} />
        </div>
        {isLibrarian && (
          <div className="col-span-12 lg:col-span-4">
            <QuickActions actions={actions} />
          </div>
        )}
      </div>

      {/* Add Book Modal */}
      <Modal isOpen={modal === "add"} onClose={closeModal} title="Add New Book">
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
                onChange={(e) => setNewBook((p) => ({ ...p, [key]: e.target.value }))}
                className="w-full p-3 bg-zinc-50 border border-zinc-200 rounded-xl focus:ring-2 focus:ring-primary/30 outline-none text-sm"
              />
            </div>
          ))}
          <div className="flex gap-3 pt-2">
            <Button variant="secondary" className="flex-1" onClick={closeModal}>Cancel</Button>
            <Button variant="primary" className="flex-1" onClick={handleAddBook} disabled={formLoading}>
              {formLoading ? "Adding..." : "Add Book"}
            </Button>
          </div>
        </div>
      </Modal>

      {/* Update Book Modal */}
      <Modal isOpen={modal === "update"} onClose={closeModal} title="Update Book">
        <div className="space-y-4">
          {formError && <p className="text-red-500 text-sm">{formError}</p>}
          <div>
            <label className="block text-xs font-bold text-zinc-500 uppercase mb-1">ISBN *</label>
            <input
              type="text" placeholder="ISBN of book to update" value={updateIsbn}
              onChange={(e) => setUpdateIsbn(e.target.value)}
              className="w-full p-3 bg-zinc-50 border border-zinc-200 rounded-xl focus:ring-2 focus:ring-primary/30 outline-none text-sm"
            />
          </div>
          {[
            { label: "New Title", key: "title", placeholder: "Leave blank to keep" },
            { label: "New Author", key: "author", placeholder: "Leave blank to keep" },
            { label: "New Category", key: "category", placeholder: "Leave blank to keep" },
            { label: "New Image URL", key: "imageURL", placeholder: "Leave blank to keep" },
          ].map(({ label, key, placeholder }) => (
            <div key={key}>
              <label className="block text-xs font-bold text-zinc-500 uppercase mb-1">{label}</label>
              <input
                type="text" placeholder={placeholder} value={updateData[key]}
                onChange={(e) => setUpdateData((p) => ({ ...p, [key]: e.target.value }))}
                className="w-full p-3 bg-zinc-50 border border-zinc-200 rounded-xl focus:ring-2 focus:ring-primary/30 outline-none text-sm"
              />
            </div>
          ))}
          <div className="flex gap-3 pt-2">
            <Button variant="secondary" className="flex-1" onClick={closeModal}>Cancel</Button>
            <Button variant="primary" className="flex-1" onClick={handleUpdateBook} disabled={formLoading}>
              {formLoading ? "Updating..." : "Update Book"}
            </Button>
          </div>
        </div>
      </Modal>

      {/* Delete Book Modal */}
      <Modal isOpen={modal === "delete"} onClose={closeModal} title="Delete Book">
        <div className="space-y-4">
          {formError && <p className="text-red-500 text-sm">{formError}</p>}
          <p className="text-sm text-zinc-500">Enter the ISBN of the book you want to permanently delete.</p>
          <div>
            <label className="block text-xs font-bold text-zinc-500 uppercase mb-1">ISBN *</label>
            <input
              type="text" placeholder="978-0000000000" value={deleteIsbn}
              onChange={(e) => setDeleteIsbn(e.target.value)}
              className="w-full p-3 bg-zinc-50 border border-zinc-200 rounded-xl focus:ring-2 focus:ring-red-300 outline-none text-sm"
            />
          </div>
          <div className="flex gap-3 pt-2">
            <Button variant="secondary" className="flex-1" onClick={closeModal}>Cancel</Button>
            <Button variant="primary" className="flex-1 bg-red-500 hover:bg-red-600" onClick={handleDeleteBook} disabled={formLoading}>
              {formLoading ? "Deleting..." : "Delete Book"}
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default DashboardPage;
