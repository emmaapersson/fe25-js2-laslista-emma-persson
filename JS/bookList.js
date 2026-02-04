import {
  ref,
  onValue,
  push,
  update,
  remove,
} from "https://www.gstatic.com/firebasejs/12.8.0/firebase-database.js";
import { booksRef, db } from "./firebaseconfig.js";

export class BookList {
  constructor(db) {
    this.db = db;
    this.booksRef = booksRef;
    this.books = [];
  }

  // Lyssna på ändringar i boklistan
  listen(callback) {
    onValue(this.booksRef, (snapshot) => {
      const booksData = snapshot.val() || {};
      console.log(Object.entries(booksData))

      this.books = Object.entries(booksData).map( ([key, value]) => {
        return new Book(key, value.title, value.author, value.favorite, this.db)
      });


      //se till att this.books innehåller en array med instanser från Book-classen
      // this.books = Object.entries(booksData).map(([id, books]) => ({
      //   id,
      //   ...books,
      // }));
      callback(this.books);
      console.log(this.books);
    });
  }

  // Lägg till bok
  addBook(title, author) {
    return push(this.booksRef, {
      title,
      author,
      favorite: false,
    });
  }
}

//Skapa en Book-class med title author favorite och id
//Flytta över toggleFavorite och deleteBook till den
//

export class Book {
  constructor(id, title, author, favorite, db) {
    this.id = id;
    this.title = title;
    this.author = author;
    this.favorite = favorite;
    this.db = db;

    this.reference = ref(db,`/books/`+this.id);
  }


    // Favoritmarkera bok
  toggleFavorite() {
    return update(this.reference, {
      favorite: !this.favorite,
    });
  }
  // Ta bort bok
  deleteBook() {
    return remove(this.reference);
  }
}
