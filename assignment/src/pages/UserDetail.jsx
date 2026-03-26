import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

const UserDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`https://jsonplaceholder.typicode.com/users/${id}`)
      .then(res => res.json())
      .then(data => {
        setUser(data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, [id]);

  if (loading) {
    return <div className="container" style={{ textAlign: 'center', padding: '100px' }}>Loading user details...</div>;
  }

  if (!user) {
    return <div className="container" style={{ textAlign: 'center', color: 'red' }}>User not found!</div>;
  }

  return (
    <div className="detail-container">
      <button className="back-btn" onClick={() => navigate('/')}>
        ← Back to Dashboard
      </button>

      <div className="detail-card">
        <div className="detail-header">
          <div className="avatar">
            {user.name.split(' ').map(n => n[0]).join('')}
          </div>
          <div>
            <h1>{user.name}</h1>
            <p style={{ color: '#666', fontSize: '1.2rem' }}>@{user.username}</p>
          </div>
        </div>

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

export default UserDetail;