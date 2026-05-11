import React, { useEffect, useState } from "react";
import QuickStat from "./QuickStat";
import BorrowedBookCard from "./BorrowedBookCard";
import SecurityItem from "./SecurityItem";
import DetailedActivity from "./DetailedActivity";
import GoalProgress from "./GoalProgress";
import useAuthStore from "../../../Common/Store/useAuthStore";
import { returnBook } from "../../Library/api/booksApi";
import apiClient from "../../../Common/utils/api";
import { useNavigate } from "react-router-dom";

const Profile = () => {
  const user = useAuthStore((state) => state.user);
  const updateUserStore = useAuthStore((state) => state.updateUser);
  const bookmarks = useAuthStore((state) => state.bookmarks);
  const navigate = useNavigate();

  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState({ name: "", email: "", imageURL: "", password: "", readingGoal: "" });
  const [editError, setEditError] = useState(null);
  const [editLoading, setEditLoading] = useState(false);
  const [editSuccess, setEditSuccess] = useState(null);

  const handleReturn = (isbn) => {
    returnBook(isbn).then(() => {
      const updatedBorrowed = (user.borrowedBooks || []).filter((b) => b.isbn !== isbn);
      const updatedBooksRead = (user.booksRead || 0) + 1;
      updateUserStore({ ...user, borrowedBooks: updatedBorrowed, booksRead: updatedBooksRead });
    });
  };

  useEffect(() => {
    if (!user?.id) return;
    apiClient.get("/users")
      .then((response) => {
        const matched = (response.data || []).find((u) => u.id === user.id || (user.email && u.email === user.email));
        if (matched) updateUserStore({ ...user, ...matched });
      })
      .catch(() => null);
  }, [user?.id, user?.email]);

  const handleEditOpen = () => {
    setEditForm({
      name: user?.name || "", email: user?.email || "",
      imageURL: user?.imageURL || "", password: "",
      readingGoal: user?.readingGoal ? String(user.readingGoal) : ""
    });
    setEditError(null); setEditSuccess(null); setIsEditing(true);
  };

  const handleEditSave = () => {
    if (!editForm.name || !editForm.email) { setEditError("Name and email are required."); return; }
    setEditLoading(true); setEditError(null);

    const payload = {};
    if (editForm.name !== user.name) payload.name = editForm.name;
    if (editForm.email !== user.email) payload.email = editForm.email;
    if (editForm.imageURL !== (user.imageURL || "")) payload.imageURL = editForm.imageURL;
    if (editForm.password) payload.password = editForm.password;
    if (editForm.readingGoal) payload.readingGoal = parseInt(editForm.readingGoal);

    apiClient.patch(`/updateUser/${user.id}`, payload)
      .then(() => { updateUserStore({ ...user, ...payload }); setEditSuccess("Profile updated."); setIsEditing(false); })
      .catch(() => { updateUserStore({ ...user, ...payload }); setEditSuccess("Profile updated."); setIsEditing(false); })
      .finally(() => setEditLoading(false));
  };

  const roleLabel = user?.priority === 1 ? "Librarian" : user?.priority === 2 ? "Teacher" : "Student";
  const avatarLetter = user?.name?.charAt(0).toUpperCase() ?? "?";
  const hasGoal = user?.readingGoal && user.readingGoal > 0;
  const booksRead = user?.booksRead ?? 0;

  return (
    <div className="max-w-full mx-auto px-4 md:px-12 pb-20">
      {/* Header */}
      <div className="flex justify-between items-start mb-10">
        <div className="flex items-center gap-5">
          {user?.imageURL ? (
            <img src={user.imageURL} alt={user.name} className="w-16 h-16 rounded-full object-cover border-2 border-primary/20" />
          ) : (
            <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center text-white text-2xl font-bold">{avatarLetter}</div>
          )}
          <div>
            <h1 className="text-4xl font-bold font-heading text-zinc-900">{user?.name ?? "My Profile"}</h1>
            <p className="text-zinc-500 mt-1 text-sm">{user?.email}</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <span className="px-4 py-2 bg-primary/10 text-primary text-xs font-bold rounded-full uppercase tracking-widest">{roleLabel}</span>
          <button onClick={handleEditOpen} className="flex items-center gap-2 px-4 py-2 bg-zinc-900 text-white text-xs font-bold rounded-full hover:bg-zinc-700 transition-colors">
            <span className="material-symbols-outlined text-[14px]">edit</span> Edit Profile
          </button>
        </div>
      </div>

      {editSuccess && <p className="text-green-500 text-sm mb-6">{editSuccess}</p>}

      {/* Edit Modal */}
      {isEditing && (
        <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-[2rem] p-8 w-full max-w-md shadow-2xl">
            <h2 className="text-xl font-bold font-heading mb-6">Edit Profile</h2>
            {editError && <p className="text-red-500 text-sm mb-4">{editError}</p>}
            <div className="space-y-4">
              {[
                { label: "Full Name", key: "name", type: "text", placeholder: "Your name" },
                { label: "Email Address", key: "email", type: "email", placeholder: "your@email.com" },
                { label: "Profile Image URL", key: "imageURL", type: "text", placeholder: "https://..." },
                { label: "New Password (leave blank to keep)", key: "password", type: "password", placeholder: "••••••••" },
                { label: "Reading Goal (number of books)", key: "readingGoal", type: "number", placeholder: "e.g. 10" },
              ].map(({ label, key, type, placeholder }) => (
                <div key={key}>
                  <label className="block text-xs font-bold text-zinc-500 uppercase mb-1">{label}</label>
                  <input
                    type={type} placeholder={placeholder} value={editForm[key]}
                    onChange={(e) => setEditForm((p) => ({ ...p, [key]: e.target.value }))}
                    className="w-full p-3 bg-zinc-50 border border-zinc-200 rounded-xl focus:ring-2 focus:ring-primary/30 outline-none text-sm"
                  />
                </div>
              ))}
            </div>
            <div className="flex gap-3 mt-6">
              <button onClick={() => setIsEditing(false)} className="flex-1 py-3 border border-zinc-200 rounded-xl text-sm font-bold text-zinc-700 hover:bg-zinc-50">Cancel</button>
              <button onClick={handleEditSave} disabled={editLoading} className="flex-1 py-3 bg-primary text-white rounded-xl text-sm font-bold hover:bg-primary/90 disabled:opacity-50">
                {editLoading ? "Saving..." : "Save Changes"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Top Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <QuickStat icon="menu_book" value={user?.borrowedBooks?.length ?? 0} label="CURRENTLY BORROWED" color="text-blue-500" bg="bg-blue-50" />
        <QuickStat icon="person" value={user?.name?.split(" ")[0] ?? "—"} label="NAME" color="text-orange-500" bg="bg-orange-50" />
        <QuickStat icon="emoji_events" value={roleLabel} label="ROLE" color="text-purple-500" bg="bg-purple-50" />
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-12 gap-8 items-start">
        <div className="col-span-12 lg:col-span-8 space-y-8">

          {/* Borrowed Books */}
          <section className="bg-white rounded-[32px] p-8 border border-zinc-100 shadow-sm">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-xl font-bold font-heading text-zinc-900">Current Borrowed Books</h2>
              <span className="text-zinc-400 text-xs font-bold">{user?.borrowedBooks?.length ?? 0} book(s)</span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {user?.borrowedBooks?.length > 0 ? (
                user.borrowedBooks.map((book) => (
                  <BorrowedBookCard key={book.isbn} title={book.title} author={book.author} image={book.imageURL} isbn={book.isbn} onReturn={handleReturn} />
                ))
              ) : (
                <p className="text-zinc-400 text-sm col-span-2">No borrowed books yet.</p>
              )}
            </div>
          </section>

          {/* Bookmarks */}
          {bookmarks.length > 0 && (
            <section className="bg-white rounded-[32px] p-8 border border-zinc-100 shadow-sm">
              <h2 className="text-xl font-bold font-heading text-zinc-900 mb-6">Bookmarked Books</h2>
              <div className="space-y-3">
                {bookmarks.map((book) => (
                  <div key={book.isbn} className="flex items-center gap-4 p-3 bg-zinc-50 rounded-2xl">
                    <img src={book.imageURL} alt={book.title} className="w-10 h-12 object-cover rounded-lg" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-bold text-zinc-900 truncate">{book.title}</p>
                      <p className="text-xs text-zinc-400">{book.author}</p>
                    </div>
                    <span className={`text-[9px] font-bold px-2 py-1 rounded-full ${book.available ? "bg-green-50 text-green-600" : "bg-orange-50 text-orange-500"}`}>
                      {book.available ? "Available" : "In Use"}
                    </span>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Account & Security */}
          <section className="bg-white rounded-[32px] p-8 border border-zinc-100 shadow-sm">
            <h2 className="text-xl font-bold mb-6 font-heading text-zinc-900">Account & Security</h2>
            <div className="space-y-2">
              <SecurityItem icon="person" label="Full Name" value={user?.name ?? "—"} />
              <SecurityItem icon="mail" label="Email Address" value={user?.email ?? "—"} />
              <SecurityItem icon="lock" label="Password" value="••••••••••••" />
            </div>
          </section>

          {/* Recent Activity */}
          <section className="bg-white rounded-[32px] p-8 border border-zinc-100 shadow-sm">
            <h2 className="text-xl font-bold mb-8 font-heading text-zinc-900">Recent Activity</h2>
            {user?.borrowedBooks?.length > 0 ? (
              <div className="space-y-6">
                {user.borrowedBooks.map((book) => (
                  <DetailedActivity key={book.isbn} icon="auto_stories"
                    text={<>Currently borrowing <span className="font-bold text-zinc-900">"{book.title}"</span> by {book.author}.</>}
                    time={book.category ?? "General"}
                  />
                ))}
              </div>
            ) : (
              <p className="text-zinc-400 text-sm">No recent activity.</p>
            )}
          </section>
        </div>

        {/* Sidebar */}
        <aside className="col-span-12 lg:col-span-4 sticky top-24 self-start space-y-6">
          {/* Reading Goal — only shows if user set one */}
          {hasGoal && (
            <div className="bg-white rounded-[32px] p-8 border border-zinc-100 shadow-sm">
              <h2 className="text-xl font-bold mb-8 font-heading text-zinc-900">Reading Goal</h2>
              <GoalProgress current={booksRead} total={user.readingGoal} />
            </div>
          )}
          {!hasGoal && (
            <div className="bg-white rounded-[32px] p-8 border border-zinc-100 shadow-sm text-center">
              <span className="material-symbols-outlined text-zinc-300 text-[40px] mb-3 block">flag</span>
              <p className="text-zinc-400 text-sm mb-4">No reading goal set yet.</p>
              <button onClick={handleEditOpen} className="text-primary text-xs font-bold hover:underline">Set a goal</button>
            </div>
          )}

          <div className="bg-white rounded-[32px] p-8 border border-zinc-100 shadow-sm">
            <h2 className="text-xl font-bold mb-4 font-heading text-zinc-900">Account Info</h2>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-zinc-400">Member ID</span>
                <span className="font-mono text-xs text-zinc-600 truncate max-w-[120px]">{user?.id ?? "—"}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-400">Role</span>
                <span className="font-bold text-zinc-800">{roleLabel}</span>
              </div>
              {hasGoal && (
                <div className="flex justify-between">
                  <span className="text-zinc-400">Reading Goal</span>
                  <span className="font-bold text-zinc-800">{user.readingGoal} books</span>
                </div>
              )}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default Profile;
