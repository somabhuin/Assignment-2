import { useState } from "react";
import { ArrowDownUp, Users } from "lucide-react";
import StudentCard from "./StudentCard";

function StudentList({ students }) {
  const [sortOrder, setSortOrder] = useState("default");

  const sortedStudents = [...students].sort((a, b) => {
    if (sortOrder === "ascending") return a.cgpa - b.cgpa;
    if (sortOrder === "descending") return b.cgpa - a.cgpa;
    return a.id - b.id;
  });

  return (
    <section className="student-section">
      <div className="section-heading">
        <div>
          <h2>Student Directory</h2>
          <p>Explore academic profiles of our students.</p>
        </div>

        <div className="student-count">
          <Users size={18} />
          {students.length} Students
        </div>
      </div>

      <div className="list-toolbar">
        <span>All Students</span>

        <label className="sort-control">
          <ArrowDownUp size={17} />
          <select
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value)}
          >
            <option value="default">Default Order</option>
            <option value="ascending">CGPA: Low to High</option>
            <option value="descending">CGPA: High to Low</option>
          </select>
        </label>
      </div>

      <div className="student-grid">
        {sortedStudents.map((student) => (
          <StudentCard key={student.id} student={student} />
        ))}
      </div>
    </section>
  );
}

export default StudentList;