package com.library.models;


import java.util.List;
import java.util.PriorityQueue;
import com.fasterxml.jackson.annotation.JsonIgnore;
import com.fasterxml.jackson.annotation.JsonIdentityInfo;
import com.fasterxml.jackson.annotation.ObjectIdGenerators;
@JsonIdentityInfo(generator = ObjectIdGenerators.PropertyGenerator.class, property = "isbn")
public class Book {
    //Declare the attributes of the Book class
    private String isbn;
    private String imageURL;
    private String title;
    private String category;
    private String author;
    private boolean isAvailable;
    private PriorityQueue<User> waitlist;
    private User currentBorrower;
    
    
    //Constructor to initialize the Book object
    public Book(String isbn, String imageURL, String title, String category, String author, boolean isAvailable) {
        this.isbn = isbn;
        this.imageURL = imageURL;
        this.title = title;
        this.category = category;
        this.author = author;
        this.isAvailable = isAvailable;
        this.waitlist = new PriorityQueue<>();
    }

    //Getters for the attributes
    public String getIsbn() {return isbn;}
    public String getImageURL() {return imageURL;}
    public String getTitle() {return title;}
    public String getCategory() {return category;}
    public String getAuthor() {return author;}
    public Boolean isAvailable() {return isAvailable;}
    public User getCurrentBorrower() {return currentBorrower;}
    public PriorityQueue<User> getWaitlist() {return waitlist;}

    public void setAvailable(boolean available) {
        this.isAvailable = available;
    }
    public void setTitle(String title) {
        this.title = title;
    }

    public void setImageURL(String imageURL) {
        this.imageURL = imageURL;
    }
    public void setAuthor(String author) {
        this.author = author;
    }

    public void setCategory(String category) {
        this.category = category;
    }

    //Method to add a user to the waitlist
    public void addToWaitlist(User user){
        this.waitlist.add(user);
    }
    
    public void setCurrentBorrower(User user) {
        this.currentBorrower = user;
    }

    // This lets us get the next person in line when the book is returned
    @JsonIgnore
    public User getNextInLine() {
    return this.waitlist.poll(); 
}

public void setWaitlist(List<User> users) {
    this.waitlist = new PriorityQueue<>();
    if (users != null) {
        this.waitlist.addAll(users);
    }
}

public Book() {
    this.waitlist = new PriorityQueue<>();
}

}