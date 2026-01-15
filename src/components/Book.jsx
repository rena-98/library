import "./css/Book.css";

function Book() {
  return (
    <>
      <div className="book">
        <img
          src="https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1398034300i/5107.jpg"
          alt="book.img"
        />
        <h4>17.99 AZN</h4>
        <button>Add Basket</button>
      </div>
    </>
  );
}
export default Book;
