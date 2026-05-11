package com.library.utils;

import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.library.models.Book;
import com.library.models.User;

import java.io.File;
import java.io.IOException;
import java.util.ArrayList;
import java.util.List;

public class JsonHandler {
    private static final String BOOKS_PATH = "data/books.json";
    private static final String USERS_PATH = "data/users.json";
    private static final ObjectMapper mapper = new ObjectMapper();

// New method to save users
public static void saveUsers(List<User> users) {
    try {
        mapper.writeValue(new File(USERS_PATH), users);
    } catch (IOException e) {
        System.out.println("Error saving users: " + e.getMessage());
    }
}

// New method to load users
public static List<User> loadUsers() {
    File file = new File(USERS_PATH);
    if (!file.exists()) return new ArrayList<>();
    try {
        return mapper.readValue(file, new TypeReference<List<User>>(){});
    } catch (IOException e) {
        return new ArrayList<>();
    }
}

    // Save: Like JSON.stringify()
    public static void saveBooks(List<Book> books) {
        try {
            mapper.writerWithDefaultPrettyPrinter().writeValue(new File(BOOKS_PATH), books);
        } catch (IOException e) {
            System.out.println("Error saving to JSON: " + e.getMessage());
        }
    }

    // Load: Like JSON.parse()
    public static List<Book> loadBooks() {
        File file = new File(BOOKS_PATH);
        if (!file.exists()) return new ArrayList<>();

        try {
            return mapper.readValue(file, new TypeReference<List<Book>>(){});
        } catch (IOException e) {
            System.out.println("Error loading JSON: " + e.getMessage());
            return new ArrayList<>();
        }
    }
}