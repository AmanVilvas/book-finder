import { useState } from "react";

function App() {
  const [query, setQuery] = useState("");
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const searchBooks = async () => {
    if (!query) return;
    setLoading(true);
    setError("");
    try {
      const res = await fetch(
        `https://openlibrary.org/search.json?title=${query}`
      );
      const data = await res.json();
      if (data.docs.length === 0) {
        setBooks([]);
        setError("No results found");
      }
      setBooks(data.docs.slice(0, 12));
    } catch (err) {
      setError("Failed to fetch data");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    searchBooks();
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center p-6">
      <h1 className="text-3xl font-bold mb-6">📚 Book Finder</h1>

      <form onSubmit={handleSubmit} className="flex gap-2 mb-6">
        <input
          type="text"
          placeholder="Search by title..."
          className="border p-2 rounded-lg w-64"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button
          type="submit"
          className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600"
        >
          Search
        </button>
      </form>

      {loading && <p>Loading...</p>}
      {error && <p className="text-red-500">{error}</p>}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {books.map((book) => (
          <div
            key={book.key + book.cover_i}
            className="bg-white shadow-md p-4 rounded-lg text-center"
          >
            {book.cover_i ? (
              <img
                src={`https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`}
                alt={book.title}
                className="mx-auto mb-2 h-40 object-contain"
              />
            ) : (
              <div className="h-40 flex items-center justify-center text-gray-400">
                No Image
              </div>
            )}
            <h2 className="font-semibold">{book.title}</h2>
            <p className="text-sm text-gray-600">
              {book.author_name ? book.author_name[0] : "Unknown Author"}
            </p>
            <p className="text-sm">{book.first_publish_year || "N/A"}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
