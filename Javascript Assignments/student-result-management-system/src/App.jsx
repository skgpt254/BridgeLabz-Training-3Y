import React, { useState } from "react";
import StudentList from "./components/StudentList.jsx";
import StudentForm from "./components/StudentForm.jsx";
import StudentDetails from "./components/StudentDetails.jsx";
import * as studentService from "./services/studentService.js";

export default function App() {
  const [students, setStudents] = useState(null);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [screen, setScreen] = useState("list");
  const [busy, setBusy] = useState(false);

  function openScreen(nextScreen, student = null) {
    setSelectedStudent(student);
    setScreen(nextScreen);
  }

  async function loadStudents() {
    setBusy(true);
    try {
      const records = await studentService.getStudents();
      setStudents(records);
    } catch {
      alert("Could not load students. Make sure npm run api is running.");
    } finally {
      setBusy(false);
    }
  }

  async function saveStudent(student) {
    setBusy(true);
    try {
      if (selectedStudent) {
        await studentService.updateStudent(selectedStudent.id, student);
      } else {
        await studentService.addStudent(student);
      }
      alert("Student saved. Click Load Students to see the updated list.");
      setStudents(null);
      openScreen("list");
    } catch {
      alert("Could not save the student. Check that JSON Server is running.");
    } finally {
      setBusy(false);
    }
  }

  async function deleteStudent(student) {
    if (!confirm(`Delete the record for ${student.name}?`)) {
      return;
    }

    setBusy(true);
    try {
      await studentService.deleteStudent(student.id);
      alert("Student deleted. Click Load Students to see the updated list.");
      setStudents(null);
    } catch {
      alert("Could not delete the student. Try loading the student list again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <main>
      <h1>Student Result Management System</h1>

      {screen === "list" && (
        <StudentList
          students={students}
          busy={busy}
          onLoad={loadStudents}
          onAdd={() => openScreen("form")}
          onEdit={(student) => openScreen("form", student)}
          onView={(student) => openScreen("details", student)}
          onDelete={deleteStudent}
        />
      )}

      {screen === "form" && (
        <StudentForm
          student={selectedStudent}
          busy={busy}
          onSave={saveStudent}
          onCancel={() => openScreen("list")}
        />
      )}

      {screen === "details" && (
        <StudentDetails
          student={selectedStudent}
          onBack={() => openScreen("list")}
        />
      )}
    </main>
  );
}
