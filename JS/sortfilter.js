// Filtrering av böcker
export const filterBooks = (books, filter) => {
  if (filter === "favorites") {
    return books.filter((book) => book.favorite);
  }
  return [...books]; // Ingen filtrering, returnera alla böcker
};

// Sortering av böcker
export const sortBooks = (books, sort) => {
  const sortedBooks = [...books];
  switch (sort) {
    default: //Äldst tillagda först
      return sortedBooks;
    case "addedDesc": //Senaste tillagda först
      return sortedBooks.reverse();
    case "titleAsc": //Titel A-Ö
      return sortedBooks.sort((a, b) => a.title.localeCompare(b.title, "sv"));
    case "titleDesc": //Titel Ö-A
      return sortedBooks.sort((a, b) => b.title.localeCompare(a.title, "sv"));
    case "authorAsc": //Författare A-Ö
      return sortedBooks.sort((a, b) => a.author.localeCompare(b.author, "sv"));
    case "authorDesc": //Författare Ö-A
      return sortedBooks.sort((a, b) => b.author.localeCompare(a.author, "sv"));
  }
};
