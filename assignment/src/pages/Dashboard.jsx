import React, { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import SearchBar from '../components/SearchBar';
import UserTable from '../components/UserTable';

const Dashboard = () => {
  const [users, setUsers] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortConfig, setSortConfig] = useState({ key: 'name', direction: 'asc' });
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/users')
      .then((res) => res.json())
      .then((data) => {
        setUsers(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  const filteredAndSortedUsers = useMemo(() => {
    let result = [...users];

    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      result = result.filter(user =>
        user.name.toLowerCase().includes(term) || 
        user.email.toLowerCase().includes(term)
      );
    }

    result.sort((a, b) => {
      const valA = sortConfig.key === 'name' ? a.name : a.company.name;
      const valB = sortConfig.key === 'name' ? b.name : b.company.name;

      if (valA < valB) return sortConfig.direction === 'asc' ? -1 : 1;
      if (valA > valB) return sortConfig.direction === 'asc' ? 1 : -1;
      return 0;
    });

    return result;
  }, [users, searchTerm, sortConfig]);

  const handleSort = (key) => {
    setSortConfig(prev => ({
      key,
      direction: prev.key === key && prev.direction === 'asc' ? 'desc' : 'asc'
    }));
  };

  const handleViewDetail = (user) => {
    navigate(`/user/${user.id}`);
  };

  if (loading) {
    return <div className="container" style={{ textAlign: 'center', padding: '80px' }}>Loading users...</div>;
  }

  return (
    <div className="container">
      <Header />
      <SearchBar searchTerm={searchTerm} onSearchChange={setSearchTerm} />

      <UserTable 
        users={filteredAndSortedUsers}
        sortConfig={sortConfig}
        onSort={handleSort}
        onViewDetail={handleViewDetail}
      />
    </div>
  );
};

export default Dashboard;