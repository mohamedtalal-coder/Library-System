# LibrarySystemFixed (DSA Focus)

This project is a library system designed to demonstrate data structures and algorithmic behavior in a realistic application. The emphasis is on the core structures, their invariants, and time complexity, while the UI and API serve as a driver for those structures.

## DSA Highlights (Core Structures)

### 1) Book Search Index: Trie

Location: Backend/src/main/java/com/library/core/BookTrie.java

Purpose:
- Prefix search for book titles (autocomplete behavior).

Operations:
- insert(book) -> $O(L)$
- delete(book) -> $O(L)$
- search(prefix) -> $O(L + K)$ where $L$ is prefix length and $K$ is number of matches

Notes:
- Titles are normalized to lowercase.
- Trie is rebuilt only on add/delete or title update.

### 2) Book Storage: HashMap (ISBN -> Book)

Location: Backend/src/main/java/com/library/services/LibraryManager.java

Purpose:
- Fast lookup by ISBN.

Operations:
- getBookByIsbn -> average $O(1)$
- addBook/removeBook -> average $O(1)$

Invariants:
- ISBN is unique.
- Duplicate ISBN throws DuplicateBookException.

### 3) User Storage: HashMap (User ID -> User)

Location: Backend/src/main/java/com/library/services/LibraryManager.java

Purpose:
- Fast user lookup and update.

Operations:
- register, update, login -> average $O(1)$ lookup, except login which scans users by email in current implementation ($O(N)$).

Note:
- Borrow/return resolves the persisted user instance to keep updates consistent.

### 4) Waitlist: PriorityQueue

Location: Backend/src/main/java/com/library/models/Book.java

Purpose:
- Fair queue based on user priority (lower priority value means higher priority).

Operations:
- addToWaitlist(user) -> $O(\log N)$
- getNextInLine() -> $O(\log N)$

Invariants:
- Queue is ordered by User.compareTo (priority integer).
- When a book is returned, the next user is promoted.

### 5) Borrowed Books: ArrayList

Location: Backend/src/main/java/com/library/models/User.java

Purpose:
- Track books currently borrowed by a user.

Operations:
- add -> amortized $O(1)$
- remove by ISBN -> $O(M)$ where $M$ is borrowed list size

### 6) Reading Goal Counter

Location:
- Backend: User.booksRead, User.readingGoal
- Frontend: Profile goal progress

Behavior:
- booksRead increments on return.
- booksRead is capped at readingGoal if goal is set.

## Algorithmic Workflows

### Borrow

1) HashMap lookup for ISBN.
2) If available, set currentBorrower and push to user.borrowedBooks.
3) Else, push user into the book waitlist (PriorityQueue).

Complexity:
- Available: $O(1)$
- Waitlist: $O(\log N)$

### Return

1) Remove the book from borrower list (linear scan on borrowed list).
2) If waitlist not empty, promote next user (PriorityQueue poll).
3) Increment booksRead (capped by readingGoal).

Complexity:
- Remove borrowed book: $O(M)$
- Promote from waitlist: $O(\log N)$

### Prefix Search

1) Traverse trie for prefix ($O(L)$)
2) Collect results under that node ($O(K)$)

Complexity:
- $O(L + K)$

## Data Model Summary

### Book

Fields:
- isbn, imageURL, title, category, author, available
- currentBorrower: User
- waitlist: PriorityQueue<User>

### User

Fields:
- id, name, email, password, priority
- borrowedBooks: List<Book>
- readingGoal: Integer
- booksRead: int

## Data Persistence

Backend/data/
- books.json: serialized Book list
- users.json: serialized User list

Notes:
- Data is stored in JSON for transparency in a DSA course.
- No database is required.

## Where to Look (Code Map)

- BookTrie implementation: Backend/src/main/java/com/library/core/BookTrie.java
- Core operations: Backend/src/main/java/com/library/services/LibraryManager.java
- Models: Backend/src/main/java/com/library/models/Book.java, Backend/src/main/java/com/library/models/User.java

## Build and Run (Minimal)

Backend:
```bash
cd Backend
mvn spring-boot:run
```

Frontend:
```bash
cd Frontend
npm install
npm run dev
```

## Application Overview (Full Stack)

Full-stack library system with a Spring Boot backend and a React + Vite frontend. This section documents the runtime flows, API endpoints, UI features, and configuration so the application remains fully reproducible for course demos.

### Requirements

- Java 17 (compiler target in Backend/pom.xml)
- Maven
- Node.js and npm

### Backend Run

```bash
cd Backend
mvn spring-boot:run
```

The API runs at http://localhost:8080 and uses CORS for http://localhost:5173.

### Frontend Run

```bash
cd Frontend
npm install
npm run dev
```

App runs at http://localhost:5173.

### Frontend Build

```bash
npm run build
npm run preview
```

### API Endpoints

Base URL: http://localhost:8080/api/library

- POST /register
  - Body: User
  - Response: User
- POST /login
  - Body: { email, password }
  - Response: User
- PATCH /updateUser/{id}
  - Body: UpdateUser
  - Response: User
- GET /books
  - Response: List<Book>
- GET /book/{isbn}
  - Response: Book
- GET /users
  - Response: List<User>
- GET /search?prefix={prefix}
  - Response: List<Book>
- POST /borrow/{isbn}
  - Body: User
  - Response: String message
- POST /return/{isbn}
  - Response: String message
- POST /add
  - Body: Book
  - Response: String message
- PATCH /update/{isbn}
  - Body: updateBook
  - Response: String message
- DELETE /delete/{isbn}
  - Response: String message

### DTOs

- UpdateUser
  - name, email, password, imageURL, readingGoal
- updateBook
  - title, author, category, imageURL, isAvailable
  - Validation: title, author, category must be 1-50 chars when provided

### Frontend Dependencies

- react, react-dom, react-router-dom
- axios
- zustand (auth and bookmarks store)
- framer-motion
- tailwindcss v4 with @tailwindcss/vite

### Routing

Routes are registered in AppRoutes:
- / (Landing)
- /library
- /dashboard
- /profile
- /auth
- /privacy
- /terms
- /contact
- /help

### UI Features

- Animated navbar with centered links and hover glow
- Loading screen for lazy routes
- Buttons with post-click burst animation
- Landing hero and CTA sections
- Library page with book cards, add book modal, stats sidebar
- Dashboard for librarians (add/update/delete books)
- Profile page with borrowed books, goal progress, bookmarks
- Legal/support pages linked from footer

### Auth and State

Zustand store (Common/Store/useAuthStore.js):
- isLoggedIn, user, bookmarks
- login/logout/updateUser

AuthPage toggles login/register forms and supports navigation state for default tab.

### Reading Goal

- Users can set readingGoal from the profile edit modal.
- booksRead increments when a user returns a book.
- UI progress uses booksRead / readingGoal.
- booksRead is capped at readingGoal in the backend.

### Waitlist Behavior

- Join Waitlist button calls the borrow endpoint but does not locally mark the book as borrowed.
- When a book is returned, the next user in waitlist becomes the borrower on the backend.
- Profile refresh pulls updated user data from /users on load.

### Configuration

- API base URL: Frontend/src/Common/utils/api.js
  - http://localhost:8080/api/library

### Known Warnings

- Backend pom has a duplicate spring-boot-starter-validation dependency (Maven warns).
- External book image URLs are hosted on Amazon; some may return 404.

### Common Workflows

- Register:
  - /api/library/register
  - User is persisted to users.json
- Login:
  - /api/library/login
  - Match by email/password
- Borrow:
  - /api/library/borrow/{isbn}
  - Updates books.json and users.json
- Return:
  - /api/library/return/{isbn}
  - Updates books.json and users.json
  - Increments booksRead
- Update book:
  - /api/library/update/{isbn}
  - Avoid sending empty strings for validated fields

## Key Invariants (Checklist)

- ISBNs are unique in books map.
- Book availability matches currentBorrower:
  - available == true -> currentBorrower == null
  - available == false -> currentBorrower != null
- Waitlist order respects User priority.
- booksRead never exceeds readingGoal when a goal is set.

## Suggested DSA Exercises

- Replace linear email search with a HashMap keyed by email.
- Add a MinHeap/MaxHeap for most borrowed books.
- Add a balanced BST or TreeMap for category counts.
- Add a graph of related books (author/category similarity).

## Data Files Reference

Example book record:
```
{
  "isbn": "9780132350884",
  "imageURL": "https://...",
  "title": "Clean Code",
  "category": "Programming",
  "author": "Robert C. Martin",
  "waitlist": [],
  "currentBorrower": null,
  "available": true
}
```

Example user record:
```
{
  "id": "...",
  "name": "...",
  "email": "...",
  "password": "...",
  "priority": 3,
  "borrowedBooks": [],
  "readingGoal": 2,
  "booksRead": 0
}
```

## Notes

- All data is stored in JSON files for this project.
- No database is required.
- Backend uses Jackson for serialization.
- Frontend uses Tailwind utility classes in global.css and component markup.
