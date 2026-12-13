import { GraduationCap, Hash, BookOpen, Award } from "lucide-react";

function StudentCard({ student }) {
  return (
    <article className="student-card">
      <div className="student-photo">
        <img
          src={student.photo}
          alt={student.name}
          onError={(e) => {
            e.currentTarget.src = "https://placehold.co/300x300?text=Student";
          }}
        />
      </div>

      <div className="student-details">
        <h3>{student.name}</h3>
        <p className="student-department">{student.department}</p>

        <div className="student-info">
          <p><Hash size={16} /> Roll No: {student.rollNumber}</p>
          <p><BookOpen size={16} /> Semester: {student.semester}</p>
          <p><GraduationCap size={16} /> Department: {student.department}</p>
        </div>

        <div className="cgpa">
          <Award size={18} />
          <span>CGPA</span>
          <strong>{student.cgpa.toFixed(2)}</strong>
        </div>
      </div>
    </article>
  );
}

export default StudentCard;