import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import WeatherApp from "./components/thoitiet";
import StudentApp from "./components/dssinhvien";
import NewsApp from "./components/tintuc";

const App: React.FC = () => {
  return (
    <Router>
      <div style={{ padding: "20px" }}>
        <h1>Bài thực hành 02:</h1>
        <nav style={{ marginBottom: "20px" }}>
          <Link to="/weather" style={{ marginRight: "10px" }}>
            Bài 1 - Thời tiết
          </Link>
          <Link to="/students" style={{ marginRight: "10px" }}>
            Bài 2 - Danh sách sinh viên
          </Link>
          <Link to="/news">
            Bài 3 - Tin tức
          </Link>
        </nav>

        <Routes>
          <Route path="/" element={
            <div>
              
            </div>
  
          } />
          <Route path="/weather" element={<WeatherApp />} />
          <Route path="/students/*" element={<StudentApp />} />
          <Route path="/news" element={<NewsApp />} />
        </Routes>
      </div>
    </Router>
  );
};

export default App;