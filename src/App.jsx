import { useState } from 'react'

import './App.css'
import Card from './Card'
import Searchform from './Searchform'
import axios from 'axios'

import CardList from './CardList'

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const fetchUserData = async (username) => { 
    setLoading(true);
    setError('');
    try {
      const response = await axios.get(`https://api.github.com/users/${username}`);
      // console.log(response.data);
      setUser(response.data)
    } catch (err) {
      setError('User not found .');
      console.log(err);
      
      setUser(null)
    }
    
      setLoading(false);
    };
  

  return ( 
    <>
      <Searchform onSearch={fetchUserData} />
      {!user && <CardList />}          //logical and rendering
      {user &&  <Card profile={user}/> }

      </>

      
  
  )
}

export default App
