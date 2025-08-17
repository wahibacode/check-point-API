import React, { useEffect, useState } from "react";
import axios from "axios";

const UserList = () => {
  // State to store the users we get from the API
  const [listOfUser, setListOfUser] = useState([]);

  // useEffect runs once when the component loads
  useEffect(() => {
    axios
      .get("https://jsonplaceholder.typicode.com/users") // API request
      .then((response) => {
        setListOfUser(response.data); // Save data into state
      })
      .catch((error) => {
        console.error("Error fetching users:", error);
      });
  }, []); // [] means run only once at the start

  return (
    <div style={{ padding: "20px" }}>
      <h2 style={{ color:  "rgba(76, 93, 238, 1)3, 148, 218, 1)ff"}}>User List</h2>
      <ul style={{ listStyleType: "none", padding: 0 }}>
        {listOfUser.map((user) => (
          <li
            key={user.id}
            style={{
              border: "1px solid #ccc",
              marginBottom: "10px",
              padding: "10px",
              borderRadius: "8px",
              backgroundColor: "rgba(141, 146, 192, 1)3, 148, 218, 1)ff",
            }}
          >
            <h3 style={{ color: "blue" }}>{user.name}</h3>
            <p>Email: {user.email}</p>
            <p>City: {user.address.city}</p>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default UserList;