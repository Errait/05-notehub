import { useDebouncedCallback } from 'use-debounce';
import css from './SearchBox.module.css';

interface SearchBarProps {
  onText: (value: string) => void;
}

export default function SearchBox({ onText }: SearchBarProps) {
  const debouncedSearch = useDebouncedCallback(
    (value: string) => onText(value),
    300
  );

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    debouncedSearch(event.target.value);
  };

  return (
    <input
      className={css.input}
      type="text"
      placeholder="Search notes"
      onChange={handleChange}
    />
  );
}
