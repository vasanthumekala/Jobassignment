import React from 'react';

const UserModal = ({ user, isOpen, onClose }) => {
  if (!user || !isOpen) return null;

  return (
    <div className={`modal ${isOpen ? 'show' : ''}`}>
      <div className="modal-content">
        <span className="close-btn" onClick={onClose}>&times;</span>
        
        <h2>{user.name}</h2>
        <p style={{ color: '#666', fontSize: '1.1rem' }}>@{user.username}</p>

        <div className="info-grid">
          <div className="info-item">
            <strong>Email</strong>
            <a href={`mailto:${user.email}`}>{user.email}</a>
          </div>
          <div className="info-item">
            <strong>Phone</strong>
            {user.phone}
          </div>
          <div className="info-item">
            <strong>Website</strong>
            <a href={`https://${user.website}`} target="_blank" rel="noopener noreferrer">
              {user.website}
            </a>
          </div>
          <div className="info-item">
            <strong>Address</strong>
            {user.address.suite}, {user.address.street}<br />
            {user.address.city}, {user.address.zipcode}
          </div>
        </div>

        <div className="company-box">
          <strong>Company:</strong> {user.company.name}<br />
          <em>"{user.company.catchPhrase}"</em><br />
          <small>{user.company.bs}</small>
        </div>
      </div>
    </div>
  );
};

export default UserModal;