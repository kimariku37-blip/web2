const form = document.querySelector("#book-form");
const bookTitleInput = document.querySelector("#book-title");
const authorInput = document.querySelector("#author");
const genreInput = document.querySelector("#genre");
const priceInput = document.querySelector("#price");

form.addEventListener("submit", registerBook);

function registerBook(event) {
    event.preventDefault();

    const bookTitle = bookTitleInput.value;
    const author = authorInput.value;
    const genre = genreInput.value;
    const price = priceInput.value;

    console.log(`書籍名：${bookTitle}`);
    console.log(`著者名：${author}`);
    console.log(`ジャンル：${genre}`);
    console.log(`価格：${price}円`);
}