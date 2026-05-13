const books = []

const getBooks = (request, response) => {
response.json({allBooks:books});
}

const postBook = (request, response) => {
    const title = request.body.title || 'Untitled Book';
    const author = request.body.author || 'Unknown Author';
    const publicationYear = request.body.publicationYear || 'Unknown Year';

    const newBook = {'title': title, 'author': author, 'publicationYear': publicationYear};
    books.push(newBook);
    response.json({message: 'Book created successfully'});
}
const deleteBook = (request, response) => {
    const title = request.body.title;
    const index = books.findIndex(book => book.title === title);
    if (index !== -1) {
        books.splice(index, 1);
        response.json({message: 'Book deleted successfully'});
    } else {
        response.status(404).json({message: 'Book not found'});
    }
}

module.exports={
    getBooks,
    postBook,
    deleteBook
};