import { Link } from "react-router-dom";
import { getAvailableCopies, getGenreName } from "../api/normalizers";

function initials(title = "Book") {
  return title.trim().split(/\s+/).slice(0, 2).map((part) => part[0]).join("").toUpperCase();
}

export default function BookCard({ book }) {
  const available = getAvailableCopies(book);
  const genre = getGenreName(book);
  const title = book.title || "Untitled book";

  return (
    <article className="book-card h-100">
      <div className="book-cover" aria-hidden="true">
        {book.coverUrl || book.coverImage ? (
          <img src={book.coverUrl || book.coverImage} alt="" loading="lazy" />
        ) : (
          <span>{initials(title)}</span>
        )}
      </div>
      <div className="book-card-body">
        <span className="genre-pill">{genre}</span>
        <h2 className="book-card-title">{title}</h2>
        <p className="book-author">by {book.author || "Unknown author"}</p>
        <div className="book-card-bottom">
          <span className={`availability ${available === 0 ? "unavailable" : ""}`}>
            {available === null ? "Availability not listed" : available === 0 ? "Currently unavailable" : `${available} available`}
          </span>
          <Link className="text-link" to={`/books/${book.id}`}>Details <span aria-hidden="true">→</span></Link>
        </div>
      </div>
    </article>
  );
}