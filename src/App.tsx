import { useState } from 'react';
import { SearchBar } from './components/common/SearchBar';
import { FilmsList } from './components/films/FilmsList';
import { DetailModal } from './components/details/DetailModal';
import { ModalProvider } from './context/ModalContext';

function Dashboard() {
  const [search, setSearch] = useState('');

  return (
    <>
      <header className="top-0 z-10 bg-sw-dark border-b border-saber-yellow/20 sticky">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <h1 className="text-4xl font-starwars text-saber-yellow text-center mb-6 tracking-widest">
            Star Wars
          </h1>
          <SearchBar
            value={search}
            onChange={setSearch}
            placeholder="Search films by title..."
          />
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        <FilmsList search={search} />
      </main>

      <DetailModal />
    </>
  );
}

function App() {
  return (
    <ModalProvider>
      <Dashboard />
    </ModalProvider>
  );
}

export default App
