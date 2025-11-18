import React from "react";
import Card from "./components/Card";
import "./App.css";

const cards = [
  { title: "Photography", description: "Landscape & street photography.", image: "https://via.placeholder.com/400x250?text=Photography" },
  { title: "Web Dev", description: "Building apps with React and Vite.", image: "https://via.placeholder.com/400x250?text=Web+Dev" },
  { title: "Music", description: "Guitar & music production.", image: "https://via.placeholder.com/400x250?text=Music" },
  { title: "Travel", description: "Exploring new places.", image: "https://via.placeholder.com/400x250?text=Travel" }
];

function App() {
  return (
    <div className="app">
      <header className="header"><h1>Your Name</h1></header>
      <main className="grid">
        {cards.map((c, i) => <Card key={i} {...c} />)}
      </main>
    </div>
  );
}

export default App;
