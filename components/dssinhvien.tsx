import React, { useEffect, useState } from "react";
import { Routes, Route, Link, useParams } from "react-router-dom";
import { getStudentsApi, getStudentByIdApi } from "../sever/api";
import type { Student } from "../types/sv";
const StudentList: React.FC = () => {
  const [students, setStudents] = useState<Student[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchStudents = async () => {
      try {
        const response = await getStudentsApi();
        setStudents(response.data);
      } catch (err) {
        setError("Lỗi khi tải danh sách sinh viên");
        console.error("Lỗi:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchStudents();
  }, []);

  if (loading) {
    return <div className="loading">Đang tải danh sách sinh viên...</div>;
  }

  if (error) {
    return <div className="error">{error}</div>;
  }

  return (
    <div className="student-list">
      <h2>Bài 2: Danh sách sinh viên</h2>
      <div className="student-grid">
        {students.map((student) => (
          <div key={student.id} className="student-card">
            <Link to={`${student.id}`} className="student-link">
              <h3>{student.name}</h3>
              <p>Email: {student.email}</p>
              <span className="view-details">Xem chi tiết →</span>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

const StudentDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [student, setStudent] = useState<Student | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchStudent = async () => {
      if (!id) return;
      
      try {
        const response = await getStudentByIdApi(id);
        setStudent(response.data);
      } catch (err) {
        setError("Không tìm thấy thông tin sinh viên");
        console.error("Lỗi:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchStudent();
  }, [id]);

  if (loading) {
    return <div className="loading">Đang tải thông tin sinh viên...</div>;
  }

  if (error || !student) {
    return (
      <div className="error">
        {error || "Không tìm thấy thông tin sinh viên"}
        <br />
        <Link to="/students" className="back-link">
          ← Quay lại danh sách
        </Link>
      </div>
    );
  }

  return (
    <div className="student-detail">
      <Link to="/students" className="back-link">
        ← Quay lại danh sách
      </Link>
      
      <h2>Thông tin chi tiết sinh viên</h2>
      
      <div className="student-info">
        <div className="info-section">
          <h3>Thông tin cá nhân</h3>
          <p><strong>Họ tên:</strong> {student.name}</p>
          <p><strong>Email:</strong> {student.email}</p>
          <p><strong>Điện thoại:</strong> {student.phone}</p>
          {student.website && (
            <p><strong>Website:</strong> {student.website}</p>
          )}
        </div>

        {student.address && (
          <div className="info-section">
            <h3>Địa chỉ</h3>
            <p><strong>Đường:</strong> {student.address.street}</p>
            <p><strong>Thành phố </strong> {student.address.city}</p>
          </div>
        )}
      </div>
    </div>
  );
};

const StudentApp: React.FC = () => {
  return (
    <Routes>
      <Route path="/" element={<StudentList />} />
      <Route path="/:id" element={<StudentDetail />} />
    </Routes>
  );
};

export default StudentApp;