import axios from 'axios';
import React, { useEffect, useState } from 'react'

export default function CardList() {
  const [users, setUser] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get('https://api.github.com/users')
      .then((response) => {
        setUser(response.data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching users:", error);
        setLoading(false);
      });
  }, []);

//   console.log(users);

  return (
    <div>
      {users.map((profile, index) =>
        <div className="profile-details" key={index}>
          <img src={profile.avatar_url} alt={profile.login} />
          <div className="profile-data">
            <h3>UserName: {profile.login}</h3>
            <h3>UserId: {profile.id}</h3>
            <a href={profile.html_url} target="_blank" rel="noreferrer">
              See Details
            </a>
          </div>
        </div>
      )}
    </div>
  )
}
