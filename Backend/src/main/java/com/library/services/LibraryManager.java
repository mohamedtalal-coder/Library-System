package com.library.services;

import com.library.api.dto.updateBook;
import com.library.api.dto.UpdateUser;
import com.library.core.BookTrie;
import com.library.exceptions.BookNotFoundException;
import com.library.exceptions.DuplicateBookException;
import com.library.models.Book;
import com.library.models.User;
import java.util.Map;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import com.library.utils.JsonHandler;
import com.library.exceptions.DuplicateUserException;
import java.util.UUID;

public class LibraryManager {
    private Map<String, Book> books;
    private BookTrie searchIndex;
    private Map<String, User> users;

    public LibraryManager() {
        this.books = new HashMap<>();
        this.searchIndex = new BookTrie();
        this.users = new HashMap<>();

        List<Book> loadedBooks = JsonHandler.loadBooks();
        for (Book book : loadedBooks) this.internalAddBook(book);

        List<User> loadUsers = JsonHandler.loadUsers();
        for (User user : loadUsers) this.users.put(user.getId(), user);
    }

    public User registerUser(User newUser) {
        if (newUser == null || newUser.getEmail() == null || newUser.getEmail().isBlank())
            throw new IllegalArgumentException("invalid user data");

        for (User existing : this.users.values()) {
            if (existing.getEmail() != null && existing.getEmail().equalsIgnoreCase(newUser.getEmail()))
                throw new DuplicateUserException(newUser.getEmail());
        }

        if (newUser.getId() == null || newUser.getId().isBlank())
            newUser.setId(UUID.randomUUID().toString());

        this.users.put(newUser.getId(), newUser);
        sync();
        return newUser;
    }

    public User updateUser(String id, UpdateUser dto) {
        User user = users.get(id);
        if (user == null) throw new IllegalArgumentException("User not found.");

        if (dto.getName() != null && !dto.getName().isBlank()) user.setName(dto.getName());
        if (dto.getEmail() != null && !dto.getEmail().isBlank()) user.setEmail(dto.getEmail());
        if (dto.getPassword() != null && !dto.getPassword().isBlank()) user.setPassword(dto.getPassword());
        if (dto.getReadingGoal() != null && dto.getReadingGoal() >= 0) user.setReadingGoal(dto.getReadingGoal());

        sync();
        return user;
    }

    public User getUserById(String id) {
        User user = users.get(id);
        if (user == null) throw new IllegalArgumentException("User with ID '" + id + "' not found.");
        return user;
    }

    public User logInUser(String email, String password) {
        for (User user : this.users.values()) {
            if (user.getEmail() != null && user.getPassword() != null
                    && user.getEmail().equalsIgnoreCase(email)
                    && user.getPassword().equals(password))
                return user;
        }
        throw new IllegalArgumentException("Invalid email or password.");
    }

    private void internalAddBook(Book book) {
        this.books.put(book.getIsbn(), book);
        this.searchIndex.insert(book);
    }

    public String addBook(Book book) {
        if (book == null || book.getIsbn() == null) throw new IllegalArgumentException("invalid book data");
        if (books.containsKey(book.getIsbn())) throw new DuplicateBookException(book.getIsbn());
        internalAddBook(book);
        sync();
        return "Book '" + book.getTitle() + "' added successfully.";
    }

    public List<Book> searchBooks(String prefix) {
        if (prefix == null || prefix.isBlank()) return new ArrayList<>();
        return this.searchIndex.search(prefix.trim().toLowerCase());
    }

    public Book getBookByIsbn(String isbn) {
        Book book = books.get(isbn);
        if (book == null) throw new BookNotFoundException(isbn);
        return book;
    }

    public String borrowBook(String isbn, User user) {
        Book book = this.books.get(isbn);
        if (book == null) throw new BookNotFoundException(isbn);
        if (user == null) throw new IllegalArgumentException("invalid user data");

        User borrower = null;
        if (user.getId() != null && !user.getId().isBlank()) borrower = this.users.get(user.getId());
        if (borrower == null && user.getEmail() != null) {
            for (User existing : this.users.values()) {
                if (existing.getEmail() != null && existing.getEmail().equalsIgnoreCase(user.getEmail())) {
                    borrower = existing;
                    break;
                }
            }
        }
        if (borrower == null) {
            borrower = user;
        }

        if (book.isAvailable()) {
            book.setAvailable(false);
            book.setCurrentBorrower(borrower);
            borrower.getBorrowedBooks().add(book);
        } else if (book.getCurrentBorrower() != null && book.getCurrentBorrower().getId().equals(borrower.getId())) {
            return borrower.getName() + " has already borrowed " + book.getTitle();
        } else {
            book.addToWaitlist(borrower);
        }

        if (borrower.getId() != null && !users.containsKey(borrower.getId())) this.users.put(borrower.getId(), borrower);
        sync();
        return borrower.getName() + " has borrowed " + book.getTitle();
    }

    public String returnBook(String isbn) {
        Book book = books.get(isbn);
        if (book == null) throw new BookNotFoundException(isbn);

        User currentBorrower = book.getCurrentBorrower();
        User persistedBorrower = null;
        if (currentBorrower != null && currentBorrower.getId() != null) {
            persistedBorrower = this.users.get(currentBorrower.getId());
        }
        if (persistedBorrower == null && currentBorrower != null && currentBorrower.getEmail() != null) {
            for (User existing : this.users.values()) {
                if (existing.getEmail() != null && existing.getEmail().equalsIgnoreCase(currentBorrower.getEmail())) {
                    persistedBorrower = existing;
                    break;
                }
            }
        }
        if (persistedBorrower == null) persistedBorrower = currentBorrower;
        String message;
        User nextUser = book.getNextInLine();
        User persistedNextUser = null;
        if (nextUser != null && nextUser.getId() != null) persistedNextUser = this.users.get(nextUser.getId());
        if (persistedNextUser == null && nextUser != null && nextUser.getEmail() != null) {
            for (User existing : this.users.values()) {
                if (existing.getEmail() != null && existing.getEmail().equalsIgnoreCase(nextUser.getEmail())) {
                    persistedNextUser = existing;
                    break;
                }
            }
        }
        if (persistedNextUser == null) persistedNextUser = nextUser;

        if (persistedNextUser != null) {
            book.setCurrentBorrower(persistedNextUser);
            book.setAvailable(false);
            if (persistedNextUser.getBorrowedBooks().stream().noneMatch((b) -> b.getIsbn().equals(book.getIsbn()))) {
                persistedNextUser.getBorrowedBooks().add(book);
            }
            if (persistedNextUser.getId() != null && !users.containsKey(persistedNextUser.getId())) {
                this.users.put(persistedNextUser.getId(), persistedNextUser);
            }
            message = persistedNextUser.getName() + " has been notified that " + book.getTitle() + " is now available for borrowing.";
        } else {
            book.setAvailable(true);
            book.setCurrentBorrower(null);
            message = book.getTitle() + " has been returned and is now available for borrowing.";
        }

        if (persistedBorrower != null) {
            persistedBorrower.getBorrowedBooks().remove(book);
            int nextCount = persistedBorrower.getBooksRead() + 1;
            Integer goal = persistedBorrower.getReadingGoal();
            if (goal != null && goal > 0 && nextCount > goal) {
                nextCount = goal;
            }
            persistedBorrower.setBooksRead(nextCount);
            if (persistedBorrower.getId() != null && !users.containsKey(persistedBorrower.getId())) {
                this.users.put(persistedBorrower.getId(), persistedBorrower);
            }
        }
        sync();
        return message;
    }

    public String deleteBook(String isbn) {
        Book book = this.books.get(isbn);
        if (book == null) throw new BookNotFoundException(isbn);
        Book deletedBook = this.books.remove(isbn);
        this.searchIndex.delete(deletedBook);

        User nextUser;
        StringBuilder message = new StringBuilder();
        while ((nextUser = book.getNextInLine()) != null) {
            message.append(nextUser.getName()).append(" notified about deletion of ").append(book.getTitle()).append("\n");
        }

        sync();
        return message.toString().isBlank() ? "Book deleted successfully." : message.toString();
    }

    public List<Book> listAllBooks() { return new ArrayList<>(this.books.values()); }

    public String updateBook(String isbn, updateBook updatedBook) {
        Book book = getBookByIsbn(isbn);

        if (updatedBook.getTitle() != null && !updatedBook.getTitle().isBlank()) {
            searchIndex.delete(book);
            book.setTitle(updatedBook.getTitle());
            searchIndex.insert(book);
        }
        if (updatedBook.getAuthor() != null && !updatedBook.getAuthor().isBlank()) book.setAuthor(updatedBook.getAuthor());
        if (updatedBook.isAvailable() != null) book.setAvailable(updatedBook.isAvailable());
        if (updatedBook.getCategory() != null && !updatedBook.getCategory().isBlank()) book.setCategory(updatedBook.getCategory());
        if (updatedBook.getImageURL() != null && !updatedBook.getImageURL().isBlank()) book.setImageURL(updatedBook.getImageURL());

        sync();
        return "Book updated successfully.";
    }

    public List<User> listAllUsers() { return new ArrayList<>(this.users.values()); }

    public void sync() {
        JsonHandler.saveBooks(new ArrayList<>(this.books.values()));
        JsonHandler.saveUsers(new ArrayList<>(this.users.values()));
    }
}
