// ### The library

/*
Objective:

Learn and apply the four pillars of OOP: Encapsulation, Abstraction, Inheritance, and Polymorphism.

Instructions:

Create a base class LibraryItem with private fields for title and author, and a method getInfo() to return a string with the item's title and author.

Since we are using private class fields, we need to create special functions called getters to get the info securely from other classes that inherit from it.

Create a subclass Book that inherits from LibraryItem and adds a private field pages and a public method getInfo() that extends getInfo() to include the number of pages.

Create another subclass Member with private fields name and booksCheckedOut (an array to store Book objects). Add public methods checkOutBook(book), returnBook(book), and listBooks() to manage the books a member has checked out.

In this example, the getInfo() method in LibraryItem and Book classes is a form of polymorphism. Remember, objects responding differently to the same methods.
*/


class LibraryItem {
    #title;
    #author;

    constructor(title, author) {
        this.#title = title;
        this.#author = author;
    }

    getTitle() {
        return this.#title;
    }

    getAuthor() {
        return this.#author;
    }

    getInfo() {
        return `Title: ${this.#title}, Author: ${this.#author}`;
    }
}

class Book extends LibraryItem {
    #pages;

    constructor(title, author, pages) {
        super(title, author);
        this.#pages = pages;
    }

    getPages() {
        return this.#pages;
    }

    getInfo() {
        return `${super.getInfo()}, Pages: ${this.#pages}`;
    }
}

class Member {
    #name;
    #booksCheckedOut = [];

    constructor(name) {
        this.#name = name;
    }

    checkOutBook(book) {
        this.#booksCheckedOut.push(book);
    }

    returnBook(book) {
        const index = this.#booksCheckedOut.indexOf(book);
        if (index !== -1) {
            this.#booksCheckedOut.splice(index, 1);
        }
    }

    listBooks() {
        this.#booksCheckedOut.forEach((book) => {
            console.log(book.getInfo());
        });
    }
}

const book1 = new Book("Dune", "Frank Herbert", 412);
const book2 = new Book("1984", "George Orwell", 328);
const member = new Member("Sebastian");

member.checkOutBook(book1);
member.checkOutBook(book2);
member.listBooks();
member.returnBook(book1);
member.listBooks();

// polymorphism check:
const item = new LibraryItem("Some Map", "Unknown");
[item, book1].forEach((x) => console.log(x.getInfo()));