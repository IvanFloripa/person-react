import React, { useEffect, useState } from 'react';
import axios from 'axios';

function PersonList() {
  const [persons, setPersons] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get('http://localhost:3000/person')
      .then(response => {
        setPersons(response.data);
        setLoading(false);
      })
      .catch(error => {
        console.error('Error fetching persons:', error);
        setLoading(false);
      });
  }, []);

  if (loading) return <p>Loading persons...</p>;

  return (
    <div className="container mt-4">
      <h2>Person List</h2>
      {persons.length === 0 ? (
        <p>No persons found.</p>
      ) : (
        <table className="table table-bordered">
          <thead>
            <tr>
              <th>Name</th>
              <th>Age</th>
              <th>CPF</th>
              <th>Date of Birth</th>
              <th>City</th>
              <th>State</th>
            </tr>
          </thead>
          <tbody>
            {persons.map(person => (
              <tr key={person.id}>
                <td>{person.name}</td>
                <td>{person.age}</td>
                <td>{person.cpf}</td>
                <td>{new Date(person.dateBirth).toLocaleDateString('en-US')}</td>
                <td>{person.city}</td>
                <td>{person.state}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default PersonList;
