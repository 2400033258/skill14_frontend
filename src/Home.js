import { useEffect } from "react";
import Navbar from "./Navbar";

function Home() {
  useEffect(() => {
    if (!localStorage.getItem("userId")) {
      window.location = "/";
    }
  }, []);

  return (
    <>
      <Navbar />
      <div className="container">
        <h1>Welcome Home 🎉</h1>
      </div>
    </>
  );
}

export default Home;