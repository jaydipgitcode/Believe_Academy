import React, { useRef, useState, useEffect } from "react";
import axios from "axios";
import "../App.css";

function Dashboard() {

  const scrollRef1 = useRef(null);
  const scrollRef2 = useRef(null);
  const secondSectionRef = useRef(null);
  const scrollInterval = useRef(null);

  // ===== BASE URL (AUTO SWITCH LOCAL / PRODUCTION) =====
  const BASE_URL =
    window.location.hostname === "localhost"
      ? "http://localhost:5000"
      : "";

  // ===== STATE =====
  const [mainSubjects, setMainSubjects] = useState([]);
  const [subSubjects, setSubSubjects] = useState([]);
  const [selected, setSelected] = useState(null);

  // ===== LOAD MAIN SUBJECTS =====
  useEffect(() => {
    axios.get(`${BASE_URL}/api/subjects`)
      .then(res => {
        console.log("Main Subjects:", res.data);

        setMainSubjects(res.data);

        if (res.data.length > 0) {
          setSelected(res.data[0]);
          fetchSubSubjects(res.data[0].id);
        }
      })
      .catch(err => console.log("Error loading subjects:", err));
  }, []);

  // ===== FETCH SUB SUBJECTS =====
  const fetchSubSubjects = (id) => {
    console.log("Fetching sub subjects for:", id);

    axios.get(`${BASE_URL}/api/sub-subjects/${id}`)
      .then(res => {
        console.log("Sub Subjects:", res.data);
        setSubSubjects(res.data);
      })
      .catch(err => console.log("API Error:", err));
  };

  // ===== SCROLL =====
  const startScroll = (ref, dir) => {
    stopScroll();
    scrollInterval.current = setInterval(() => {
      if (ref.current) {
        ref.current.scrollBy({
          left: dir === "left" ? -10 : 10,
        });
      }
    }, 10);
  };

  const stopScroll = () => {
    clearInterval(scrollInterval.current);
  };

  // ===== CLICK =====
  const handleClick = (item) => {
    console.log("Clicked Subject:", item);

    setSelected(item);
    fetchSubSubjects(item.id);

    if (secondSectionRef.current) {
      secondSectionRef.current.scrollIntoView({
        behavior: "smooth"
      });
    }
  };

  return (
    <div>

      {/* ===== NAVBAR ===== */}
      <div className="navbar">
        <div className="logo">W3</div>
        <div className="academy-name">Believe Academy</div>

        <input className="search-bar" placeholder="Search..." />
        <button className="login-btn">Login</button>
        <button className="signup-btn">Signup</button>
      </div>

      {/* ===== MAIN SUBJECT ===== */}
      <div className="subject-section">

        <button
          className="scroll-btn"
          onMouseDown={() => startScroll(scrollRef1, "left")}
          onMouseUp={stopScroll}
          onMouseLeave={stopScroll}
        >◀</button>

        <div className="subject-container" ref={scrollRef1}>
          {mainSubjects.map((item) => (
            <div
              key={item.id}
              className={`main-box ${selected?.id === item.id ? "active" : ""}`}
              onClick={() => handleClick(item)}
              style={{ background: item.color || "#999" }}
            >
              {item.name}
            </div>
          ))}
        </div>

        <button
          className="scroll-btn"
          onMouseDown={() => startScroll(scrollRef1, "right")}
          onMouseUp={stopScroll}
          onMouseLeave={stopScroll}
        >▶</button>

      </div>

      {/* ===== SUB SUBJECT ===== */}
      <div className="subject-section" ref={secondSectionRef}>

        <button
          className="scroll-btn"
          onMouseDown={() => startScroll(scrollRef2, "left")}
          onMouseUp={stopScroll}
          onMouseLeave={stopScroll}
        >◀</button>

        <div className="subject-container" ref={scrollRef2}>

          {subSubjects.length > 0 ? (
            subSubjects.map((item) => (
              <div
                className="sub-box"
                key={item.id}
                style={{ background: item.color || "#e6f4ea" }}
              >
                {item.name}
              </div>
            ))
          ) : (
            <div style={{ padding: "10px", color: "gray" }}>
              No Sub Subjects Found
            </div>
          )}

        </div>

        <button
          className="scroll-btn"
          onMouseDown={() => startScroll(scrollRef2, "right")}
          onMouseUp={stopScroll}
          onMouseLeave={stopScroll}
        >▶</button>

      </div>

    </div>
  );
}

export default Dashboard;