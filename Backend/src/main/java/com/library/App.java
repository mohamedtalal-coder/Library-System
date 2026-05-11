package com.library;

import java.util.Scanner;
import java.util.ArrayList;
import java.util.List; // Don't forget this import!

import com.library.api.dto.updateBook;
import com.library.models.Book;
import com.library.models.User;
import com.library.services.LibraryManager;

public class App {
    public static void main(String[] args) {
        LibraryManager manager = new LibraryManager();
        Scanner input = new Scanner(System.in);

        boolean Running = true;
        while (Running) {
            System.out.println("Please select an option:");
            System.out.println("1. List all books");
            System.out.println("2. Search for a book");
            System.out.println("3. Add a new book");
            System.out.println("4. Borrow a book");
            System.out.println("5. Return a book");
            System.out.println("6. Delete a book");
            System.out.println("7. Update a book");
            System.out.println("8. Exit");

            int choice = input.nextInt();
            input.nextLine();

            switch (choice) {
                case 1:
                    displayBooks(manager.listAllBooks());
                    break;
                case 2:
                    System.out.print("Enter book title or prefix: ");
                    String prefix = input.nextLine();
                    displayBooks(manager.searchBooks(prefix));
                    break;
                case 3:
                    handleAddBook(manager, input);
                    break;
                case 4:
                    handleBorrow(manager, input);
                    break;
                case 5:
                    handleReturn(manager, input);
                    break;      
                case 6:
                    System.out.print("Enter ISBN of the book to delete: ");
                    String isbnToDelete = input.nextLine();
                    manager.deleteBook(isbnToDelete);
                    break;
                case 7:
                    System.out.println("Enter the ISBN of the book to update: ");
                    handleUpdate(manager, input);
                    break;
                case 8:
                    Running = false;
                    System.out.println("Exiting the system. Goodbye!");
                    break;
                default:
                    System.out.println("Invalid choice. Please try again.");
            }
        }
        input.close();
    } // End of main method



private static void handleAddBook(LibraryManager manager, Scanner input) {
    System.out.println("\n--- Add New Book ---");
    
    System.out.print("Enter ISBN: ");
    String isbn = input.nextLine();
    
    System.out.print("Enter title: ");
    String title = input.nextLine();
    
    System.out.print("Enter author: ");
    String author = input.nextLine();
    
    System.out.print("Enter image URL: ");
    String imageURL = input.nextLine();
    
    System.out.print("Enter category: ");
    String category = input.nextLine();
    
    System.out.print("Is available (true/false): ");
    boolean isAvailable = Boolean.parseBoolean(input.nextLine());

    Book book = new Book(isbn, imageURL, title, category, author, isAvailable);
    
    manager.addBook(book);
    System.out.println("Book added successfully!");
}
    private static void displayBooks(List<Book> books) {
        if (books.isEmpty()) {
            System.out.println("No books found.");
        } else {
            System.out.println("Available Books:");
            for (Book book : books) {
                System.out.println(book.getTitle() + " by " + book.getAuthor() + " (ISBN: " + book.getIsbn() + ")");
            }
        }
    } // End of displayBooks

private static void handleUpdate(LibraryManager manager, Scanner input) {
    System.out.print("Enter ISBN of the book to update: ");
    String isbnToUpdate = input.nextLine();
    System.out.println("Enter the title to update (or leave blank to skip): ");
    String newTitle = input.nextLine();
    System.out.println("Enter the author to update (or leave blank to skip): ");
    String newAuthor = input.nextLine();
    System.out.println("Enter the availability (true/false): ");
    String availabilityInput = input.nextLine();
       // Create and populate the DTO
    updateBook dto = new updateBook();
    dto.setTitle(newTitle);
    dto.setAuthor(newAuthor);
    dto.setAvailable(Boolean.parseBoolean(availabilityInput));

    // Pass the DTO to the manager
    manager.updateBook(isbnToUpdate,dto);
}

    public static void handleBorrow(LibraryManager manager , Scanner input) {
        System.out.print("Enter your name: ");
        String name = input.nextLine();
        System.out.println("Enter your priority for the waitlist (lower number means higher priority): ");
        int priority = input.nextInt();
        input.nextLine();
        System.out.println("Enter your ID: ");
        String id = input.nextLine();
        System.out.println("Enter your email: ");
        String email = input.nextLine();
        System.out.println("Enter your password: ");
        String password = input.nextLine();
        System.out.println("Enter the ISBN of the book you want to borrow: ");
        String isbnToBorrow = input.nextLine();
        Book bookToBorrow = manager.getBookByIsbn(isbnToBorrow);
        User user = new User(id, name, email, password, priority, List.of(bookToBorrow));
        manager.borrowBook(isbnToBorrow, user);

    }

    public static void handleReturn(LibraryManager manager , Scanner input) {
        System.out.print("Enter ISBN of the book to return: ");
        String isbnToReturn = input.nextLine();
        manager.returnBook(isbnToReturn);
    }

} 