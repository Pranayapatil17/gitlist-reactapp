import React, { useState } from 'react'

export default function Searchform({onSearch}) {
  const[query,setQuery]=useState('');
  const handleSubmit=(e)=>{
    e.preventDefault()
   onSearch(query)  //passing the query app.jsx

  }
  const handleChange=(e)=>{
    const value = e.target.value;
    setQuery(value);
    if (value.trim()==='') {
      onSearch('');
    }
  };
  return (
    <div>
        <form onSubmit={handleSubmit}>
            <input type='text'placeholder='Search User' 
            value={query}onChange={handleChange}/>
            <button type='Submit'>Search</button>
        </form>
    </div>
  )
}
