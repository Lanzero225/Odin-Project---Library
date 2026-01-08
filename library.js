crypto.randomUUID();

const myLibrary = [];

function Book(bookParams) {
    this.id = crypto.randomUUID();
    this.title = bookParams.name;
    this.author = bookParams.author;
    this.pages = bookParams.pages;
    this.read = false;
}

document.getElementById('book-form').addEventListener('submit', (e) => {
    e.preventDefault();
    addBookToLibrary();
});

function addBookToLibrary() {
    const bookParams = {};
    document.getElementById('book-form').querySelectorAll('input').forEach(input => {
        const { name, type, value, checked } = input;
        bookParams[name] = type === 'checkbox' ? checked : value;
    });    

    const newBook = new Book(bookParams);
    myLibrary.push(newBook);
    saveLibrary();
    renderBooks();
}
function renderBooks() {
    const book_list = document.getElementById('book-list');
    book_list.innerHTML = '';

    myLibrary.forEach(book => {
        const bookElement = document.createElement('div');
        bookElement.innerText = `${book.title} by ${book.author}, ${book.pages} pages, Read: ${book.read}`;
        const readButton = document.createElement('button');
        readButton.innerText = book.read ? 'Mark as Unread' : 'Mark as Read';
        readButton.addEventListener('click', () => {
            book.read = !book.read;
            saveLibrary();
            renderBooks();
        });
        const deleteButton = document.createElement('button');
        deleteButton.innerText = 'Delete Book';
        deleteButton.addEventListener('click', () => {
            const index = myLibrary.findIndex(b => b.id === book.id);
            myLibrary.splice(index, 1);
            saveLibrary();
            renderBooks();
        });
                
        bookElement.appendChild(readButton);
        bookElement.appendChild(deleteButton);
        book_list.appendChild(bookElement);
    });
}



document.addEventListener('DOMContentLoaded', () => {
    const saved = JSON.parse(localStorage.getItem('library')) || [];
    myLibrary.push(...saved);
    renderBooks();
});

function saveLibrary() {
    localStorage.setItem('library', JSON.stringify(myLibrary));
}
