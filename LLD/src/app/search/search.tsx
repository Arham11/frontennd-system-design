"use client";

import { useEffect, useState } from "react";

function Search() {
  const [searchText, setSearchText] = useState<string>("");
  const [searchResults, setSearchResults] = useState<string[]>([]);
  const [isSearchVisible, setIsSearchVisible] = useState<boolean>(false);
  const [cache, setCache] = useState<Record<string, string[]>>({});

  useEffect(() => {
    const fetchSearchResults = async function () {
      if (cache[searchText]) {
        setSearchResults(cache[searchText]);
        return;
      }

      const data = await fetch(
        `https://www.google.com/complete/search?client=firefox&q=${searchText}`,
      );
      const json = await data.json();
      setSearchResults(json[1]);
      cache[searchText] = json[1];

      console.log(cache);
      if (json[1].length) {
        setIsSearchVisible(true);
      }
    };

    const s = setTimeout(() => {
      fetchSearchResults();
    }, 200);

    return () => clearTimeout(s);
  }, [searchText]);

  return (
    <div>
      <input
        onChange={(e) => setSearchText(e.target.value)}
        onFocus={() => setIsSearchVisible(true)}
        onBlur={() => setIsSearchVisible(false)}

        className="rounded-md border p-3"
      />
      {!!searchResults.length && isSearchVisible && (
        <ul className="border px-4">
          {searchResults.map((value, index) => (
            <li
              key={index}
              className="border-gray-500 py-1.5 not-last:border-b"
            >
              {value}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default Search;
