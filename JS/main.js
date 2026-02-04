import { db } from "./firebaseconfig.js";
import { BookList, Book } from "./bookList.js";
import { filterBooks, sortBooks } from "./sortfilter.js";

const list = document.querySelector("#booksList");
const form = document.querySelector("#booksForm");
const filterSelect = document.querySelector("#filterBooks");
const sortSelect = document.querySelector("#sortBooks");

const bookList = new BookList(db);
// const seperateBook = new Book
let curentList = [];

bookList.listen((books) => {
  curentList = books;
  render();
});

filterSelect.addEventListener("change", render);
sortSelect.addEventListener("change", render);

// Renderingsfunktion - visar böcker i DOM:en och applicerar sortering och filtrering
function render() {
  list.innerHTML = "";
  const filteredBooks = filterBooks(curentList, filterSelect.value);
  const sortedBooks = sortBooks(filteredBooks, sortSelect.value);

  sortedBooks.forEach((book) => {
    console.log(book)
    const h2 = document.createElement("h2");
    h2.id = "bookListTitle";
    const delBtn = document.createElement("button");
    delBtn.id = "deleteBtn";
    const favLabel = document.createElement("label");
    favLabel.id = "favoriteLabel";
    const favCheckbox = document.createElement("input");
    favCheckbox.type = "checkbox";
    favCheckbox.id = "favoriteCheckbox";

    h2.textContent = `${book.title} av ${book.author}`;
    delBtn.textContent = "Ta bort";
    favLabel.textContent = "Favorit:";
    favCheckbox.checked = book.favorite;

    favCheckbox.addEventListener("change", () => {
      book.toggleFavorite()

    });
    delBtn.addEventListener("click", () => {
      book.deleteBook()
    });
    
    list.append(h2, favLabel, favCheckbox, delBtn);
  });
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  bookList.addBook(bookTitle.value.trim(), bookAuthor.value.trim());
  form.reset();
});
