// ### Classes

/*
Objective:

Repetition is important right? Learn how to initialize objects using classes in JavaScript and understand how to define properties and methods within a class.

Instructions:

Create a class called Book.

The Book class should initialize the following properties:
 * title: a string representing the title of the book.
 * author: a string representing the author of the book.
 * pages: a number representing the total pages in the book.
 * isRead: a boolean indicating if the book has been read or not.

Add a method named summary to the Book class. This method should return a string summarizing the book details in the format:
 * "Title: [title], Author: [author], Pages: [pages], Read: [Yes/No]".
*/


class Book {
    #title;
    #author;
    #pages;
    #isRead;

    constructor (title, author, pages, isRead) {
        this.#title = title;
        this.#author = author;
        this.#pages = pages;
        this.#isRead = isRead;
    }

    getAuthor() {
        return this.#author;
    }

    getTitle() {
        return this.#title;
    }

    getPages() {
        return this.#pages;
    }

    getIsRead() {
        return this.#isRead;
    }

    summary() {
        return `Title: ${this.#title}, Author: ${this.#author}, Pages: ${this.#pages}, Read: ${(this.#isRead ? 'Yes' : 'No')}`;
    }
}

const book1 = new Book ('The Lord of the Rings', 'J.R.R. Tolkien', 1234, true);
console.log(book1.summary());
