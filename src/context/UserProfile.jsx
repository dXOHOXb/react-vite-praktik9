// File: src/components/UserProfile.jsx

import React, { useState } from 'react';
import { useTheme } from './ThemeContext';
import { useUser } from './UserContext';

const UserProfile = () => {
  const { theme } = useTheme();
  // Mengambil state dan fungsi dari UserContext
  const { user, isAuthenticated, login, logout, updateProfile, isLoading } = useUser();
  
  // State untuk form login
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  // State untuk edit profile
  const [editMode, setEditMode] = useState(false);
  const [name, setName] = useState(user?.name || '');

  const handleLogin = (e) => {
    e.preventDefault();
    login(email, password); // Memanggil fungsi login dari Context
    setEmail('');
    setPassword('');
  };

  const handleUpdateProfile = (e) => {
    e.preventDefault();
    updateProfile(name); // Memanggil fungsi updateProfile dari Context
    setEditMode(false);
  };

  // Jika belum terautentikasi, tampilkan form login
  if (!isAuthenticated) {
    return (
      <div className={`user-profile ${theme}`}>
        <h2>Login</h2>
        <form onSubmit={handleLogin} className="login-form">
          <div className="form-group">
            <label htmlFor="email">Email:</label>
            <input 
              id="email" 
              type="email" 
              value={email} 
              onChange={(e) => setEmail(e.target.value)} 
              required 
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="password">Password:</label>
            <input 
              id="password" 
              type="password" 
              value={password} 
              onChange={(e) => setPassword(e.target.value)} 
              required 
            />
          </div>

          <button type="submit" disabled={isLoading} className="btn-primary">
            {isLoading ? 'Logging in...' : 'Login'}
          </button>
        </form>
        
        <div className="demo-credentials">
          <p><strong>Demo:</strong> Use any email and password</p>
        </div>
      </div>
    );
  }

  // Jika sudah terautentikasi, tampilkan profil atau form edit
  return (
    <div className={`user-profile ${theme}`}>
      <h2>User Profile</h2>
      {editMode ? (
        <form onSubmit={handleUpdateProfile} className="edit-form">
          <div className="form-group">
            <label htmlFor="name">Name:</label>
            <input 
              id="name" 
              type="text" 
              value={name} 
              onChange={(e) => setName(e.target.value)} 
              required 
            />
          </div>
          <div className="form-actions">
            <button type="submit" className="btn btn-primary" disabled={isLoading}>
              {isLoading ? 'Saving...' : 'Save'}
            </button>
            <button type="button" onClick={() => setEditMode(false)} className="btn btn-secondary">
              Cancel
            </button>
          </div>
        </form>
      ) : (
        <div className="profile-info">
          {/* Asumsi user.avatar adalah komponen atau tag gambar */}
          <div className="user-avatar">
            {/* {user.avatar} */}
          </div> 
          <div className="details">
            <p><strong>Name:</strong> {user.name}</p>
            <p><strong>Email:</strong> {user.email}</p>
          </div>
          <button onClick={() => setEditMode(true)} className="btn btn-outline">
            Edit Profile
          </button>
          <button onClick={logout} className="btn btn-danger">
            Logout
          </button>
        </div>
      )}
    </div>
  );
};

export default UserProfile;