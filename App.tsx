
import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import VideoPage from './pages/VideoPage';
import AuthPage from './pages/AuthPage';
import ChannelPage from './pages/ChannelPage';
import CreateChannel from './pages/CreateChannel';

const App: React.FC = () => {
  return (
    <AppProvider>
      <Router>
        <Layout>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/video/:id" element={<VideoPage />} />
            <Route path="/auth" element={<AuthPage />} />
            <Route path="/channel/:id" element={<ChannelPage />} />
            <Route path="/create-channel" element={<CreateChannel />} />
            {/* Fallback */}
            <Route path="*" element={<div className="p-8 text-center text-zinc-500">Page under construction</div>} />
          </Routes>
        </Layout>
      </Router>
    </AppProvider>
  );
};

export default App;
