// import { useState } from 'react'
import { Routes, Route } from 'react-router-dom';
import Heading from './components/Heading.jsx';
import Header from './components/Header.jsx';
import Person from './components/Person.jsx';
import PersonList from './components/PersonList.jsx';
import './App.css'

function App() {
  return (
    <>
      <Header />
      <div className="container mt-4">
        <Routes>
          <Route
            path="/person"
            element={
              <>
                <div className="row mb-3">
                  <Heading text="New Person" level={1} className="text-primary" />
                </div>
                <Person />
              </>
            }
          />
          <Route path="/person-list" element={<PersonList />} />
        </Routes>
      </div>
    </>
  );
}

export default App
