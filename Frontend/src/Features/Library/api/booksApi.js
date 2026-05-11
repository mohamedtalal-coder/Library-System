import apiClient from "../../../Common/utils/api";

export const getBooks = () => {
    return apiClient.get("/books");
};

export const getBookByISBN = (isbn) => {
    return apiClient.get(`/book/${isbn}`);
};

export const borrowBook = (isbn, user) => {
    return apiClient.post(`/borrow/${isbn}`, user);
};

export const returnBook = (isbn) => {
    return apiClient.post(`/return/${isbn}`);
};

export const addBook = (bookData) => {
    return apiClient.post("/add", bookData);
};

export const deleteBook = (isbn) => {
    return apiClient.delete(`/delete/${isbn}`);
};

export const updateBook = (isbn, bookData) => {
    return apiClient.patch(`/update/${isbn}`, bookData);
};

// Fixed: backend uses ?prefix= query param, not a path segment
export const searchBook = (prefix) => {
    return apiClient.get(`/search?prefix=${encodeURIComponent(prefix)}`);
};
