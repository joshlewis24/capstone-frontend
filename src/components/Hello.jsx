import React, { useState, useEffect } from 'react';
import api from '../services/api';

const Hello = () => {
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchHello = async () => {
      try {
        const response = await api.get('/api/hello');
        setMessage(response.data);
      } catch (err) {
        setError('Failed to fetch protected data.');
      }
    };
    fetchHello();
  }, []);

  return (
    <div>
      <h2>Protected Page</h2>
      {message && <p>{message}</p>}
      {error && <p style={{ color: 'red' }}>{error}</p>}
    </div>
  );
};

export default Hello;