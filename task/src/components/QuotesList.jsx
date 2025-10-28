import React, { useEffect, useState } from "react";

function QuotesList() {
  const [quotes, setQuotes] = useState([]);

  useEffect(() => {
    fetch("https://dummyjson.com/quotes")
      .then((res) => res.json())
      .then((data) => {
        // take first 10 quotes
        setQuotes(data.quotes.slice(0, 10));
      })
      .catch((err) => console.error("Error fetching quotes:", err));
  }, []); // runs once when page loads

  return (
    <div style={{ textAlign: "center", marginTop: "30px" }}>
      <h2>Quotes List</h2>
      {quotes.map((q) => (
        <h1 key={q.id} style={{ fontSize: "20px", margin: "10px 0" }}>
          “{q.quote}”
        </h1>
      ))}
    </div>
  );
}

export default QuotesList;
