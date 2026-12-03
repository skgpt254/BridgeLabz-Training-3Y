import React from "react";

export default function StudentList({
  students, busy, onLoad, onAdd, onEdit, onView, onDelete
}) {
  return (
    <section>
      <button onClick={onLoad} disabled={busy}>Load Students</button>
      <button onClick={onAdd} disabled={busy}>Add Student</button>

      {students === null && <p>Click Load Students to see the saved records.</p>}
      {students?.length === 0 && <p>No students have been added yet.</p>}

      {students?.length > 0 && (
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Section</th>
                <th>Marks</th>
                <th>Grade</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {students.map((student) => (
                <tr key={student.id}>
                  <td>{student.name}</td>
                  <td>{student.section}</td>
                  <td>{student.marks}</td>
                  <td>{student.grade}</td>
                  <td>
                    <button onClick={() => onView(student)} disabled={busy}>
                      View Details
                    </button>
                    <button onClick={() => onEdit(student)} disabled={busy}>Edit</button>
                    <button onClick={() => onDelete(student)} disabled={busy}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
