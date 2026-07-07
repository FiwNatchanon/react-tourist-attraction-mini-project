import Header from "./components/Header/Header";
import SearchBar from "./components/SearchBar/SearchBar";
import TripList from "./components/TripList/TripList";
import { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [searchTerm, setSearchTerm] = useState("");
  const [trips, setTrips] = useState([]);
  const [copyMessage, setCopyMessage] = useState("");

  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
  }

  const handleTagClick = (tag) => {
    setSearchTerm((prev) => {
      const keywords = prev.trim().split(" ").filter(Boolean);
  
      if (keywords.includes(tag)) {
        return prev; 
      }
  
      return prev.trim() === "" ? tag : `${prev} ${tag}`;
    });
  };

  const handleCopyLink = async (url) => {
    try {
      await navigator.clipboard.writeText(url);
      setCopyMessage("คัดลอกลิงก์แล้ว!");
      setTimeout(() => setCopyMessage(""), 2000);
    } catch (error) {
      setCopyMessage("คัดลอกไม่สำเร็จ");
      setTimeout(() => setCopyMessage(""), 2000);
      console.error("Copy failed", error);
    }
  };
  
  useEffect(() => {
    const fetchTrips = async () => {
      try {
        const response = await axios.get(
          `http://localhost:4001/trips?keywords=${searchTerm}`
        );
        setTrips(response.data.data);
      } catch (error) {
        console.error(error);
      }
    };

    fetchTrips();
  }, [searchTerm]);

  return (
    <div className="min-h-screen">
      <Header />
      <main className="w-full">
        <SearchBar value={searchTerm} onChange={handleSearch}/>
        <TripList trips={trips} onTagClick={handleTagClick} onCopyLink={handleCopyLink}/>
      </main>
      {copyMessage && (
        <p
          role="status"
          aria-live="polite"
          className="fixed bottom-6 left-1/2 -translate-x-1/2 rounded-lg bg-primary px-6 py-3 text-white shadow-lg"
        >
          {copyMessage}
        </p>
      )}
    </div>
  );
}

export default App;
