import React, { lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { UserProvider } from './context/UserContext';
import Navbar from './components/Navbar';

const Home = lazy(() => import('./pages/Home'));
const Wizard = lazy(() => import('./pages/Wizard'));
const Chatbot = lazy(() => import('./pages/Chatbot'));
const Timeline = lazy(() => import('./pages/Timeline'));
const FAQ = lazy(() => import('./pages/FAQ'));

const LoadingFallback = () => (
  <div className="flex items-center justify-center min-h-[60vh]">
    <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-brand-primary"></div>
  </div>
);

function App() {
  return (
    <UserProvider>
      <Router>
        <div className="min-h-screen bg-slate-50 text-slate-900 font-sans">
          <Navbar />
          <main className="container mx-auto px-4 py-8 max-w-4xl">
            <Suspense fallback={<LoadingFallback />}>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/wizard" element={<Wizard />} />
                <Route path="/chatbot" element={<Chatbot />} />
                <Route path="/timeline" element={<Timeline />} />
                <Route path="/faq" element={<FAQ />} />
              </Routes>
            </Suspense>
          </main>
        </div>
      </Router>
    </UserProvider>
  );
}

export default App;
