import React, { useEffect, useState, useRef } from "react";
import axios from "axios";

function Dashboard() {
  const [subjects, setSubjects] = useState([]);
  const scrollRef = useRef();

  useEffect(() => {
    axios.get("http://localhost:5000/api/subjects")
      .then(res => setSubjects(res.data))
      .catch(err => console.log(err));
  }, []);

  const scrollLeft = () => {
    scrollRef.current.scrollBy({ left: -300, behavior: "smooth" });
  };

  const scrollRight = () => {
    scrollRef.current.scrollBy({ left: 300, behavior: "smooth" });
  };

  return (
    <div>

      {/* Navbar */}
      <div className="navbar">
        <div className="logo">🎓</div>
        <div className="title">Believe Academy</div>
        <input type="text" placeholder="Search..." className="search" />
        <button className="btn">Login</button>
        <button className="btn">Signup</button>
      </div>

      {/* Scroll Section */}
      <div className="scroll-container">
        
        <button className="scroll-btn left" onClick={scrollLeft}>◀</button>

        <div className="card-container" ref={scrollRef}>
          {subjects.map((sub) => (
            <div className="card" key={sub.id}>
              <img src={sub.image_url} alt="" />
              <h3>{sub.name}</h3>
            </div>
          ))}
        </div>

        <button className="scroll-btn right" onClick={scrollRight}>▶</button>

      </div>

    </div>
  );
}

export default Dashboard;