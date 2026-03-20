import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Marketplace from './pages/Marketplace';
import AgentDetails from './pages/AgentDetails';
import AddAgent from './pages/AddAgent';
import AiToolsPage from './pages/AiToolsPage';
import './index.css';

function App() {
  return (
    <BrowserRouter>
      <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
        <Navbar />
        <main style={{ flex: 1 }} className="page-transition">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/marketplace" element={<Marketplace />} />
            <Route path="/tools" element={<AiToolsPage />} />
            <Route path="/agent/:id" element={<AgentDetails />} />
            <Route path="/add-agent" element={<AddAgent />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
