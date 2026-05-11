package com.library.api.dto;

import jakarta.validation.constraints.Size;
public class updateBook {
    @Size(min=1, max=50 ,message = "Title must be between 1 and 50 characters")
    private String title;
    @Size(min=1, max=50 ,message = "Author name must be between 1 and 50 characters")
    private String author;
    @Size(min=1, max=50 ,message = "Category must be between 1 and 50 characters")
    private String category;
    private String imageURL;

    private Boolean isAvailable;

    public String getTitle() {
        return title;
    }

    public void setImageURL(String imageURL) {
        this.imageURL = imageURL;
    }

    public String getImageURL() {
        return imageURL;
    }

    public String getCategory() {
        return category;
    }

    public void setCategory(String category) {
        this.category = category;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public String getAuthor() {
        return author;
    }

    public void setAuthor(String author) {
        this.author = author;
    }

    public Boolean isAvailable() {
        return isAvailable;
    }

    public void setAvailable(Boolean available) {
        isAvailable = available;
    }

    
}

