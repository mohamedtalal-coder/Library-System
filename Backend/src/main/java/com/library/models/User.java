package com.library.models;

import java.util.ArrayList;
import java.util.List;
import com.fasterxml.jackson.annotation.JsonIdentityInfo;
import com.fasterxml.jackson.annotation.ObjectIdGenerators;

@JsonIdentityInfo(generator = ObjectIdGenerators.PropertyGenerator.class, property = "id")
public class User implements Comparable<User> {
    private String id;
    private String name;
    private String email;
    private String password;
    private int priority;
    private List<Book> borrowedBooks;
    private Integer readingGoal;
    private int booksRead;

    public User(String id, String name, String email, String password, int priority, List<Book> borrowedBooks) {
        this.id = id;
        this.name = name;
        this.email = email;
        this.password = password;
        this.priority = priority;
        this.borrowedBooks = borrowedBooks != null ? borrowedBooks : new ArrayList<>();
        this.booksRead = 0;
    }

    public User() {
        this.borrowedBooks = new ArrayList<>();
        this.booksRead = 0;
    }

    public String getId() { return id; }
    public String getName() { return name; }
    public String getEmail() { return email; }

    public String getPassword() { return password; }

    public int getPriority() { return priority; }
    public List<Book> getBorrowedBooks() { return borrowedBooks != null ? borrowedBooks : new ArrayList<>(); }
    public Integer getReadingGoal() { return readingGoal; }
    public int getBooksRead() { return booksRead; }

    public void setId(String id) { this.id = id; }
    public void setName(String name) { this.name = name; }
    public void setEmail(String email) { this.email = email; }
    public void setPassword(String password) { this.password = password; }
    public void setPriority(int priority) { this.priority = priority; }
    public void setBorrowedBooks(List<Book> borrowedBooks) { this.borrowedBooks = borrowedBooks != null ? borrowedBooks : new ArrayList<>(); }
    public void setReadingGoal(Integer readingGoal) { this.readingGoal = readingGoal; }
    public void setBooksRead(int booksRead) { this.booksRead = booksRead; }

    @Override
    public int compareTo(User other) {
        return Integer.compare(this.priority, other.priority);
    }
}
