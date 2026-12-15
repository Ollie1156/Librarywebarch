# Functional description

## Overview

**My Library** is a web application where readers manage their personal book collection, track their reading, rate books and share their opinions with other readers.

## Problem

Readers often lose track of:
- the books they own or want to read,
- the books they have already finished,
- what they thought about a book after reading it.

Existing notes, spreadsheets or memory are not enough to keep this information organized, and they do not let readers share their opinions with others.

## Needs addressed

| Need | How My Library answers it |
|---|---|
| Keep a single, up-to-date list of my books | A personal library, available from any browser |
| Know which books I still have to read | A reading status for each book: to read, reading, read |
| Remember what I thought of a book | A rating from 1 to 5 |
| Discover other readers' opinions | Public comments on each book |
| See how my reading is going | A profile page with statistics and charts |

## Users

- **Visitor**: can create an account and log in.
- **Reader** (logged-in user): manages their own library, rates books, posts comments and views their profile.

## Features

### Account
- Create an account (username, email, password)
- Log in and log out
- Passwords are stored securely (hashed, never in clear text)

### Catalog
- Browse all books of the application in a sortable, filterable table
- Add a new book with its title, author, genre and publication year
- Add a book to my personal library

### My Library
- View all the books in my library in a table
- Change a book's reading status: `TO_READ`, `READING`, `READ`
- Rate a book from 1 to 5
- Remove a book from my library

### Book detail
- See a book's information: title, author, genre, publication year
- See its average rating
- Read the comments of all readers
- Post a comment

### Profile
- Number of books read
- Books read by genre (chart)
- Distribution of my books by reading status (chart)
- Number of comments posted
- Average rating I give

## Pages

| Page | Content |
|---|---|
| **Login / Register** | Log in or create an account |
| **Catalog** | ag-grid table of all books, "Add book" form, "Add to my library" button |
| **My Library** | ag-grid table of my books, with reading status and rating editable directly in the table |
| **Book detail** | Book information, average rating and comments |
| **Profile** | Highcharts charts: books read by genre, books by status, comments posted, average rating |

## User stories

- As a **visitor**, I want to create an account so that I can keep my own library.
- As a **reader**, I want to add a book to the catalog so that it becomes available to everyone.
- As a **reader**, I want to add a book to my library so that I can track my reading.
- As a **reader**, I want to change a book's reading status so that I know where I am.
- As a **reader**, I want to rate a book from 1 to 5 so that I remember what I thought of it.
- As a **reader**, I want to comment on a book so that I can share my opinion.
- As a **reader**, I want to see my statistics so that I can follow my reading habits.

## Technical stack

| Layer | Technology |
|---|---|
| Frontend | Angular (SPA), ag-grid, Highcharts |
| Front/back glue | OpenAPI (Swagger), generated TypeScript client |
| Backend | Node.js, NestJS |
| ORM | TypeORM |
| Database | PostgreSQL (Docker) |
| Authentication | JWT |