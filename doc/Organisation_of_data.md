# Data organization

This document describes how the application's data is structured: the conceptual model (MCD), the tables in the database (MLD), and the business rules on the data.

## 1. Conceptual data model (MCD)

![MCD](MCD-my-library.png)

Source file: [MCD-my-library.drawio](MCD-my-library.drawio)

### Entities

| Entity | Description | Attributes |
|---|---|---|
| **USER** | A person with an account | <u>id_user</u>, username, email, password_hash, created_at |
| **BOOK** | A book of the shared catalog | <u>id_book</u>, title, publication_year |
| **AUTHOR** | The person who wrote a book | <u>id_author</u>, name |
| **GENRE** | The literary category of a book | <u>id_genre</u>, name |
| **COMMENT** | A public text written by a user about a book | <u>id_comment</u>, content, created_at |

### Associations

| Association | Cardinalities | Meaning |
|---|---|---|
| **WRITES** | AUTHOR (0,n) — BOOK (1,1) | An author writes zero or more books. A book has exactly one author. |
| **CLASSIFIES** | GENRE (0,n) — BOOK (1,1) | A genre groups zero or more books. A book has exactly one genre. |
| **HAS_IN_LIBRARY** | USER (0,n) — BOOK (0,n) | A user has zero or more books in their library. A book is in zero or more libraries. Carries: status, rating, added_date, read_date. |
| **POSTS** | USER (0,n) — COMMENT (1,1) | A user posts zero or more comments. A comment is written by exactly one user. |
| **CONCERNS** | BOOK (0,n) — COMMENT (1,1) | A book receives zero or more comments. A comment is about exactly one book. |

### Design choices

- **HAS_IN_LIBRARY carries attributes.** The reading status, rating and dates belong neither to the user alone nor to the book alone, but to the pair *(user, book)*: two users can have different statuses and ratings for the same book. In the code, this association becomes the **LibraryEntry** entity.
- **COMMENT is an entity, not an association.** A user can post several comments on the same book, so a comment needs its own identifier.
- **GENRE is an entity, not a fixed list.** New genres can be added without changing the code.

## 2. Logical data model (MLD)

PK = primary key, FK = foreign key.

| Table | Columns |
|---|---|
| **user** | **id** (PK), username (unique), email (unique), password_hash, created_at |
| **author** | **id** (PK), name (unique) |
| **genre** | **id** (PK), name (unique) |
| **book** | **id** (PK), title, publication_year, *author_id* (FK → author), *genre_id* (FK → genre) |
| **library_entry** | **id** (PK), *user_id* (FK → user), *book_id* (FK → book), status, rating, added_date, read_date — unique (user_id, book_id) |
| **comment** | **id** (PK), content, created_at, *user_id* (FK → user), *book_id* (FK → book) |

### From MCD to MLD

- A **(1,1) — (0,n)** association becomes a **foreign key** on the (1,1) side: `book.author_id`, `book.genre_id`, `comment.user_id`, `comment.book_id`.
- A **(0,n) — (0,n)** association becomes a **new table** holding both foreign keys and the association's attributes: `library_entry`.

```mermaid
erDiagram
    USER ||--o{ LIBRARY_ENTRY : owns
    BOOK ||--o{ LIBRARY_ENTRY : "appears in"
    AUTHOR ||--o{ BOOK : writes
    GENRE ||--o{ BOOK : classifies
    USER ||--o{ COMMENT : posts
    BOOK ||--o{ COMMENT : receives

    USER {
        int id PK
        string username UK
        string email UK
        string password_hash
        datetime created_at
    }
    AUTHOR {
        int id PK
        string name UK
    }
    GENRE {
        int id PK
        string name UK
    }
    BOOK {
        int id PK
        string title
        int publication_year
        int author_id FK
        int genre_id FK
    }
    LIBRARY_ENTRY {
        int id PK
        int user_id FK
        int book_id FK
        enum status
        int rating
        date added_date
        date read_date
    }
    COMMENT {
        int id PK
        string content
        datetime created_at
        int user_id FK
        int book_id FK
    }
```

## 3. Business rules on the data

| Rule | Enforced by |
|---|---|
| `status` is one of `TO_READ`, `READING`, `READ` | Enum column in the database |
| `status` is `TO_READ` by default when a book is added to a library | Default value |
| `rating` is an integer from 1 to 5, or empty | Validation in the backend (`rate()` method) |
| `read_date` is only set when `status` is `READ` | `markAsRead()` method in the domain |
| A user has a given book at most once in their library | Unique constraint on (user_id, book_id) |
| `username`, `email`, author `name` and genre `name` are unique | Unique constraints |
| A book always has an author and a genre | Foreign keys `NOT NULL` |
| Passwords are never stored in clear text | Only a bcrypt hash is stored (`password_hash`) |

## 4. Derived data (not stored)

The **Profile** statistics are **computed** from existing tables rather than stored, so they are always up to date:

| Statistic | Computed from |
|---|---|
| Number of books read | `library_entry` where status = `READ` |
| Books by genre | `library_entry` joined with `book` and `genre` |
| Books by reading status | `library_entry` grouped by status |
| Comments posted | `comment` count for the user |
| Average rating | average of `library_entry.rating` for the user |

## 5. Implementation

- **Database:** PostgreSQL, run with Docker.
- **ORM:** TypeORM. Each table is a TypeScript class decorated with `@Entity()`. Tables and constraints are generated from these classes, so no SQL is written by hand.