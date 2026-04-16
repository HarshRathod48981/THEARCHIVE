import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Landing from './pages/Landing';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Board from './pages/Board';
import Profile from './pages/Profile';
import Explore from './pages/Explore';
import Navbar from './components/Navbar';
import PageArrows from './components/PageArrows';
import { getAuth, isAuthenticated } from './utils/auth';

const PrivateRoute = ({ children }) => {
  if (!isAuthenticated()) {
    return <Navigate to="/login" replace />;
  }
  return children;
};

const PublicAuthRoute = ({ children }) => {
  if (isAuthenticated()) {
    const username = getAuth()?.username;
    return <Navigate to={username ? `/profile/${username}` : '/explore'} replace />;
  }
  return children;
};

function App() {
  return (
    <Router>
      <Navbar />
      <PageArrows />
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<PublicAuthRoute><Login /></PublicAuthRoute>} />
        <Route path="/signup" element={<PublicAuthRoute><Signup /></PublicAuthRoute>} />
        <Route path="/board/:boardId" element={<PrivateRoute><Board /></PrivateRoute>} />
        <Route path="/profile/:username" element={<Profile />} />
        <Route path="/explore" element={<Explore />} />
      </Routes>
    </Router>
  );
}

export default App;
