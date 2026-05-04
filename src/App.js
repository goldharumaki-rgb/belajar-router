import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home';
import About from './pages/About';
import Proyek from './pages/Proyek';
import Kontak from './pages/Kontak';

function App() {
  return (
    <BrowserRouter>
      {/* Navbar */}
      <nav style={{backgroundColor: '#1D9E75', padding: '16px 32px',
        display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
        <h1 style={{color: 'white', margin: 0, fontSize: '24px'}}>AliDev</h1>
        <div style={{display: 'flex', gap: '24px'}}>
          <Link to="/" style={{color: 'white', textDecoration: 'none', fontSize: '16px'}}>Home</Link>
          <Link to="/about" style={{color: 'white', textDecoration: 'none', fontSize: '16px'}}>About</Link>
          <Link to="/proyek" style={{color: 'white', textDecoration: 'none', fontSize: '16px'}}>Proyek</Link>
          <Link to="/kontak" style={{color: 'white', textDecoration: 'none', fontSize: '16px'}}>Kontak</Link>
        </div>
      </nav>

      {/* Halaman */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/proyek" element={<Proyek />} />
        <Route path="/kontak" element={<Kontak />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;