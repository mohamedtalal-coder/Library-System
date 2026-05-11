package com.library.api;

import com.library.models.Book;
import java.util.List;
import org.springframework.web.bind.annotation.*;
import com.library.services.LibraryManager;
import com.library.models.User;
import com.library.api.dto.updateBook;
import com.library.api.dto.UpdateUser;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import jakarta.validation.Valid;

@CrossOrigin(origins = "http://localhost:5173")
@SpringBootApplication(scanBasePackages = "com.library")
@RestController
@RequestMapping("/api/library")
public class ApiApplication {
    public static void main(String[] args) {
        SpringApplication.run(ApiApplication.class, args);
    }

    private final LibraryManager manager = new LibraryManager();

    @PostMapping("/register")
    public ResponseEntity<User> registerUser(@RequestBody User newUser) {
        return ResponseEntity.ok(manager.registerUser(newUser));
    }

    @PostMapping("/login")
    public ResponseEntity<User> logInUser(@RequestBody User request) {
        return ResponseEntity.ok(manager.logInUser(request.getEmail(), request.getPassword()));
    }

    @PatchMapping("/updateUser/{id}")
    public ResponseEntity<User> updateUser(@PathVariable("id") String id, @RequestBody UpdateUser dto) {
        return ResponseEntity.ok(manager.updateUser(id, dto));
    }

    @GetMapping("/search")
    public ResponseEntity<List<Book>> search(@RequestParam("prefix") String prefix) {
        return ResponseEntity.ok(manager.searchBooks(prefix));
    }

    @PostMapping("/borrow/{isbn}")
    public ResponseEntity<String> borrow(@PathVariable("isbn") String isbn, @RequestBody User user) {
        return ResponseEntity.ok(manager.borrowBook(isbn, user));
    }

    @PostMapping("/return/{isbn}")
    public ResponseEntity<String> returnBook(@PathVariable("isbn") String isbn) {
        return ResponseEntity.ok(manager.returnBook(isbn));
    }

    @PostMapping("/add")
    public ResponseEntity<String> addBook(@RequestBody Book book) {
        return ResponseEntity.status(HttpStatus.CREATED).body(manager.addBook(book));
    }

    @DeleteMapping("/delete/{isbn}")
    public ResponseEntity<String> removeBook(@PathVariable("isbn") String isbn) {
        return ResponseEntity.ok(manager.deleteBook(isbn));
    }

    @PatchMapping("/update/{isbn}")
    public ResponseEntity<String> updateBook(@PathVariable("isbn") String isbn,
           @Valid @RequestBody updateBook updatedBook) {
        return ResponseEntity.ok(manager.updateBook(isbn, updatedBook));
    }

    @GetMapping("/books")
    public ResponseEntity<List<Book>> getAllBooks() {
        return ResponseEntity.ok(manager.listAllBooks());
    }

    @GetMapping("/users")
    public ResponseEntity<List<User>> getAllUsers() {
        return ResponseEntity.ok(manager.listAllUsers());
    }

    @GetMapping("/book/{isbn}")
    public ResponseEntity<Book> getBookByIsbn(@PathVariable("isbn") String isbn) {
        if (isbn == null || isbn.isBlank()) return ResponseEntity.badRequest().build();
        return ResponseEntity.ok(manager.getBookByIsbn(isbn));
    }
}
