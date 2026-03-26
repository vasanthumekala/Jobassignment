import React from 'react';

const UserTable = ({ users, sortConfig, onSort, onViewDetail }) => {
  return (
    <div className="table-container">
      <table>
        <thead>
          <tr>
            <th onClick={() => onSort('name')}>
              Name {sortConfig.key === 'name' && (sortConfig.direction === 'asc' ? '↑' : '↓')}
            </th>
            <th>Email</th>
            <th>Phone</th>
            <th onClick={() => onSort('company')}>
              Company {sortConfig.key === 'company' && (sortConfig.direction === 'asc' ? '↑' : '↓')}
            </th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user.id}>
              <td>{user.name}</td>
              <td>
                <a href={`mailto:${user.email}`} style={{ color: '#3498db' }}>
                  {user.email}
                </a>
              </td>
              <td>{user.phone}</td>
              <td>{user.company.name}</td>
              <td>
                <button 
                  className="action-btn"
                  onClick={() => onViewDetail(user)}
                >
                  View Details
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {users.length === 0 && (
        <div style={{ padding: '50px', textAlign: 'center', color: '#666' }}>
          No users found matching your search.
        </div>
      )}
    </div>
  );
};

export default UserTable;