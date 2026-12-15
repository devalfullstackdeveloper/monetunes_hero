import { useRef, useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { links } from '../../data/navigation';
import { cn } from '../../utils/cn';
import { buildLoginUrl } from '../../utils/utility';

interface SearchFormProps {
  query: string;
  /** Called with the trimmed artist name / Spotify link, or '' when the visitor edits the field. */
  onSearch: (query: string) => void;
}

export default function SearchForm({ query, onSearch }: SearchFormProps) {
  const input = useRef<HTMLInputElement>(null);
  const [value, setValue] = useState('');
  const [error, setError] = useState(false);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const q = value.trim();
    if (!q) {
      setError(true);
      input.current?.focus();
      return;
    }
    onSearch(q);
  };

  return (
    <div className="w-full max-w-xl">
      <form
        role="search"
        noValidate
        onSubmit={submit}
        className={cn(
          'flex flex-col gap-2 sm:flex-row sm:rounded-2xl sm:border sm:bg-surface/80 sm:p-2 sm:backdrop-blur sm:transition-[border-color,box-shadow] sm:focus-within:border-brand/70 sm:focus-within:shadow-[0_0_40px_-10px] sm:focus-within:shadow-brand/60',
          error ? 'sm:border-brand' : 'sm:border-line',
        )}
      >
        <label className="relative flex-1">
          <span className="sr-only">Artist name or Spotify link</span>
          <svg
            viewBox="0 0 24 24"
            className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-muted"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-4-4" />
          </svg>
          <input
            ref={input}
            type="text"
            value={value}
            aria-invalid={error}
            aria-describedby="search-message"
            autoComplete="off"
            placeholder="Artist name or Spotify link"
            onChange={(e) => {
              setValue(e.target.value);
              setError(false);
              if (query) onSearch('');
            }}
            className={cn(
              'h-14 w-full rounded-xl border bg-surface pl-12 pr-4 text-left text-base text-fg placeholder:text-muted sm:h-12 sm:border-transparent sm:bg-transparent sm:focus-visible:outline-transparent',
              error ? 'border-brand' : 'border-line',
            )}
          />
        </label>
        <motion.button
          type="submit"
          whileHover={{ y: -1 }}
          whileTap={{ scale: 0.97 }}
          className="group inline-flex h-14 items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-brand px-6 font-semibold text-white transition-colors hover:bg-brand-hover sm:h-12"
        >
          Find my royalties
          <svg
            viewBox="0 0 24 24"
            className="size-4 transition-transform group-hover:translate-x-1"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M5 12h14m-6-6 6 6-6 6" />
          </svg>
        </motion.button>
      </form>

      <div id="search-message" role="status" className="text-sm">
        <AnimatePresence>
          {(error || query) && (
            <motion.p
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="pt-2.5 text-brand-soft"
            >
              {error ? (
                'Enter an artist name or paste a Spotify link.'
              ) : (
                <a
                  href={buildLoginUrl(links.signIn, query)}
                  className="inline-flex min-h-11 items-center font-semibold underline underline-offset-4"
                >
                  Continue to Monetunes to run your scan →
                </a>
              )}
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
