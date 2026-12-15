import { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import Header from './components/layout/Header';
import { links } from './data/navigation';
import HomePage from './pages/HomePage';
import { buildLoginUrl } from './utils/utility';

export default function App() {
  const [query, setQuery] = useState('');
  const signInHref = buildLoginUrl(links.signIn, query);

  return (
    <MotionConfig reducedMotion="user">
      <Header signInHref={signInHref} />
      <main>
        <HomePage query={query} onSearch={setQuery} />
      </main>
    </MotionConfig>
  );
}
