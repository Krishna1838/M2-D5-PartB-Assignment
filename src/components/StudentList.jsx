function StudentCard({ name, department }) {
  return (
    <div className="card">
      <h3>{name}</h3>
      <p>{department}</p>
    </div>
  );
}

function StudentList() {
  const students = [
    { id: 1, name: "Krishna", department: "CSE" },
    { id: 2, name: "Rahul", department: "ECE" },
    { id: 3, name: "Priya", department: "IT" },
    { id: 4, name: "Arjun", department: "EEE" },
    { id: 5, name: "Sneha", department: "CSE" }
  ];

  return (
    <div className="cards">
      {students.length === 0 && <p>No students found</p>}

      {students.map((student) => (
        <StudentCard
          key={student.id}
          name={student.name}
          department={student.department}
        />
      ))}
    </div>
  );
}

export default StudentList;