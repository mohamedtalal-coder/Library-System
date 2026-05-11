import React, { useState } from "react";

const BorrowedBookCard = ({ title, author, image, isbn, onReturn }) => {
  const [returning, setReturning] = useState(false);
  const [done, setDone] = useState(false);

  const handleReturn = () => {
    setReturning(true);
    Promise.resolve(onReturn(isbn)).finally(() => {
      setReturning(false);
      setDone(true);
    });
  };

  if (done) return null;

  return (
    <div className="bg-zinc-50 p-4 rounded-2xl flex gap-4 border border-zinc-100/50">
      <img
        src={image}
        alt={title}
        className="w-16 h-20 object-cover rounded-xl shadow-sm bg-zinc-200"
      />
      <div className="flex-1 py-1 flex flex-col justify-between">
        <div>
          <p className="text-sm font-bold text-zinc-900 line-clamp-1 mb-0.5">{title}</p>
          <p className="text-xs text-zinc-500">{author}</p>
        </div>
        <button
          onClick={handleReturn}
          disabled={returning}
          className="mt-3 w-full py-1.5 rounded-xl text-xs font-bold bg-primary text-white hover:bg-primary/90 transition-all disabled:opacity-50"
        >
          {returning ? "Returning..." : "Return Book"}
        </button>
      </div>
    </div>
  );
};

export default BorrowedBookCard;
