import { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "./Navbar";

function Profile() {
  const [user, setUser] = useState({});

  useEffect(() => {
    const id = localStorage.getItem("userId");

    if (!id) {
      window.location = "/";
    } else {
      axios
        .get(`http://localhost:8080/api/users/${id}`)
        .then((res) => setUser(res.data));
    }
  }, []);

  return (
    <>
      <Navbar />
      <div className="profile-box">
        <h2>Profile</h2>
        <p><b>Username:</b> {user.username}</p>
        <p><b>Email:</b> {user.email}</p>
      </div>
    </>
  );
}

export default Profile;