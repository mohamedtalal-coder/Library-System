package com.library.core;

import com.library.models.Book;
import java.util.Map;
import java.util.List;
import java.util.HashMap;
import java.util.ArrayList;

public class BookTrie {

    private class TrieNode {
        private Map<Character, TrieNode> children;
        private List<Book> books;
        private boolean isEndOfWord;
        
        public TrieNode() {
            this.children = new HashMap<>();
            this.books = new ArrayList<>();
            this.isEndOfWord = false;
        }
    }

    private final TrieNode root;

    public BookTrie() {
        this.root = new TrieNode();
    }

    public void insert(Book book) {
        String title = book.getTitle().toLowerCase();
        TrieNode curr = root;

        for (char c : title.toCharArray()) {
            curr.children.putIfAbsent(c, new TrieNode());
            curr = curr.children.get(c);
        }

        curr.isEndOfWord = true;
        curr.books.add(book);
    }

    public List<Book> search(String prefix) {
        List<Book> result = new ArrayList<>();
        TrieNode curr = root;

        for (char c : prefix.toLowerCase().toCharArray()) {
            curr = curr.children.get(c);
            if (curr == null) {
                return result; 
            }
        }

        // --- THE FINAL LINK ---
        // Start gathering all books from the node we arrived at
        collectBooks(curr, result);

        return result;
    }

    private void collectBooks(TrieNode node, List<Book> result) {
        if (node.isEndOfWord) {
            result.addAll(node.books);
        }
        
        for (TrieNode child : node.children.values()) {
            collectBooks(child, result);
        }
    }

    public void delete(Book book) {
        
        
        if (book == null || book.getTitle() == null) {
         System.out.println("The book is already deleted or does not exist.");
            return; 
        }
      
        String title = book.getTitle().toLowerCase();
        
        delete(root , title , 0);
    }

    private boolean delete(TrieNode current, String title, int index) {
        // 1. BASE CASE: Reached the end of the title
        if (index == title.length()) {
            if (!current.isEndOfWord) {
                return false; 
            }
            current.isEndOfWord = false;
            current.books.clear(); 
            // If this node has no other children, tell the parent to delete it
            return current.children.isEmpty();
        }

        // 2. NAVIGATE: Find the next character
        char c = title.charAt(index);
        TrieNode child = current.children.get(c);

        if (child == null) {
            return false; // Book title not found in Trie
        }

        // 3. RECURSE: Go deeper and wait for the answer
        boolean shouldDeleteChild = delete(child, title, index + 1);

        // 4. PRUNE: Clean up on the way back up
        if (shouldDeleteChild) {
            current.children.remove(c);
            
            // This is the "Stop Sign": Only delete THIS node if:
            // 1. It has no more children left
            // 2. It is NOT the end of another, shorter word (like "Java" inside "Javascript")
            return current.children.isEmpty() && !current.isEndOfWord;
        }       

        return false;
    }

//     public void deleteBookTitle(String title, String isbn) {
//     TrieNode curr = root;
//     // 1. Climb down the tree to the end of the title
//     for (char c : title.toLowerCase().toCharArray()) {
//         curr = curr.children.get(c);
//         if (curr == null) return; // Title path doesn't exist
//     }

//     // 2. Surgical removal: Only remove the book that matches this ISBN
//     // This prevents deleting other books that might share the same title
//     curr.books.removeIf(b -> b.getIsbn().equals(isbn));

//     // 3. Cleanup: If no more books are at this title, mark it as not a word
//     if (curr.books.isEmpty()) {
//         curr.isEndOfWord = false;
//     }
// }
}
