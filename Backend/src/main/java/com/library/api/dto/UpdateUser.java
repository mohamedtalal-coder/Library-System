package com.library.api.dto;

public class UpdateUser {
    private String name;
    private String email;
    private String password;
    private String imageURL;
    private Integer readingGoal;

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }
    public String getPassword() { return password; }
    public void setPassword(String password) { this.password = password; }
    public String getImageURL() { return imageURL; }
    public void setImageURL(String imageURL) { this.imageURL = imageURL; }
    public Integer getReadingGoal() { return readingGoal; }
    public void setReadingGoal(Integer readingGoal) { this.readingGoal = readingGoal; }
}
