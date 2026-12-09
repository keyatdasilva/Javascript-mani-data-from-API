const BASE_URL = "https://matthew-dean-brown.github.io/lifechoices_api/";

// Gets one collection (books, authors, members or loans) from the data
async function getCollection(name) {
  const response = await fetch(BASE_URL);

  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`);
  }

  const data = await response.json();
  return data[name];
}

async function run() {
  try {
    // Fetch all books and use filter() to keep only the Fantasy books
    const books = await getCollection("books");
    const fantasyBooks = books.filter((book) => book.genre === "Fantasy");
    console.log("Fantasy books:");
    fantasyBooks.forEach((book) => console.log(`- ${book.title}`));

    // Use sort() to order the books by rating, highest first
    // [...books] makes a copy, so sort() doesn't change the original list
    const booksByRating = [...books].sort((a, b) => b.rating - a.rating);
    console.log("Books by rating, highest first:");
    booksByRating.forEach((book) =>
      console.log(`- ${book.title} (${book.rating})`),
    );

    // Use find() to get the first book published before 1950
    const oldBook = books.find((book) => book.year < 1950);
    console.log(
      `First book published before 1950: ${oldBook.title} (${oldBook.year})`,
    );

    // Use reduce() to work out the average number of pages, rounded to one decimal place
    const totalPages = books.reduce((total, book) => total + book.pages, 0);
    const averagePages = Math.round((totalPages / books.length) * 10) / 10;
    console.log(`Average number of pages: ${averagePages}`);

    // Fetch the authors and add an authorName property to each book using its authorId
    const authors = await getCollection("authors");
    const booksWithAuthors = books.map((book) => {
      const author = authors.find((item) => item.id === book.authorId);
      return { ...book, authorName: author ? author.name : "Unknown author" };
    });
    console.log("Books with authorName:", booksWithAuthors);

    // Fetch a single author by id (/authors/6) and use filter() on the books to list the titles they wrote
    const author6 = authors.find((author) => author.id === 6);
    if (!author6) {
      throw new Error("No author with id 6");
    }
    const author6Books = books.filter((book) => book.authorId === author6.id);
    console.log(`Books written by ${author6.name}:`);
    author6Books.forEach((book) => console.log(`- ${book.title}`));

    // Fetch the loans for one member (/loans?memberId=1) and log how many books they have borrowed
    const loans = await getCollection("loans");
    const member1Loans = loans.filter((loan) => loan.memberId === 1);
    console.log(`Member 1 has borrowed ${member1Loans.length} book(s)`);
  } catch (error) {
    console.log("Sorry, something went wrong while getting the data.");
    console.log("Details:", error.message);
  }
}

run();
