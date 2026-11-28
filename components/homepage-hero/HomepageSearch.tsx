"use client";

import { useState } from "react";
import { Search } from "lucide-react";
import { useRouter } from "next/navigation";

const HomepageSearch = () => {
  const [query, setQuery] = useState("");
  const router = useRouter();

  const q = query.trim();

  const handleSearch = () => {
    if (q) {
      router.push(`/search?q=${encodeURIComponent(q)}`);
    }
  };

  return (
    <div className="w-full mx-auto flex justify-center max-w-9/10">
      <div className="w-full relative flex items-center justify-center my-4">
        <input
          className="border-4 border-light-gold w-full py-2 px-4 pr-14 rounded-full text-sm text-primary  focus:border-transparent bg-white placeholder:text-primary"
          type="text"
          placeholder="search by title, author, topic or keyword..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSearch()}
          id="homepage-search"
        ></input>
        <button
          className="absolute right-1 h-9 w-9 pl-1 bg-primary rounded-r-full text-white cursor-pointer hover:bg-secondary transition-colors duration-300"
          onClick={handleSearch}
          disabled={!q}
          aria-label="Search"
        >
          <Search className="text-white" />
        </button>
      </div>
    </div>
  );
};

export default HomepageSearch;
