import { useEffect, useState } from "react";

// A custom hook to debounce search input
// It takes a delay in milliseconds as an argument and returns the debounced value and a function to update the search value
// Usage:
// const { debouncedValue, onSearchChange } = useDebounceSearch(500);
// <input type="text" onChange={(e) => onSearchChange(e.target.value)} />
export const useDebounceSearch = (delay = 500) => {
  const [searchValue, setSearchValue] = useState("");
  const [debouncedValue, setDebouncedValue] = useState("");

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(searchValue);
    }, delay);

    return () => {
      clearTimeout(handler);
    };
  }, [searchValue, delay]);

  const onSearchChange = (value: string) => {
    setSearchValue(value);
  };

  return { debouncedValue, onSearchChange };
};
