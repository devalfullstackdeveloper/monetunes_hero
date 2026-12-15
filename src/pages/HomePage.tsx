import Hero from '../components/sections/Hero';

interface HomePageProps {
  query: string;
  onSearch: (query: string) => void;
}

export default function HomePage({ query, onSearch }: HomePageProps) {
  return <Hero query={query} onSearch={onSearch} />;
}
