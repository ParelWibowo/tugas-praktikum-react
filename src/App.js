import React from 'react';
import './App.css';

function App() {
  return (
    <div className="app-container">
      <div className="profile-card">
        <div className="header-section">
          <h1>Tugas Praktikum</h1>
          <span className="badge">React Deployment</span>
        </div>
        
        <div className="info-section">
          <div className="info-item">
            <span className="label">Nama Mahasiswa</span>
            <span className="value">Mochammad Farrel Nandana Wibowo</span>
          </div>
          <div className="info-item">
            <span className="label">Program Studi</span>
            <span className="value">Teknik Informatika</span>
          </div>
          <div className="info-item">
            <span className="label">Status Deployment</span>
            <span className="value success">Active - Vercel</span>
          </div>
        </div>

        <div className="footer-section">
          <p>Tugas praktikum ini berhasil di-deploy menggunakan Vercel dan terintegrasi dengan GitHub.</p>
        </div>
      </div>
    </div>
  );
}

export default App;