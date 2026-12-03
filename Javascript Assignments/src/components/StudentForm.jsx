import React, { useState } from "react";

export default function StudentForm({ student, busy, onSave, onCancel }) {
  // An edit starts with the saved values. A new record starts with empty fields.
  const [name, setName] = useState(student?.name ?? "");
  const [section, setSection] = useState(student?.section ?? "");
  const [marks, setMarks] = useState(student?.marks ?? "");
  const [grade, setGrade] = useState(student?.grade ?? "");

  function handleSubmit(event) {
    event.preventDefault();

    if (!name.trim() || !section.trim() || !grade.trim()) {
      alert("Enter a name, section, and grade.");
      return;
    }

    onSave({
      name: name.trim(),
      section: section.trim(),
      marks: Number(marks),
      grade: grade.trim()
    });
  }

  return (
    <section>
      <h2>{student ? "Edit Student" : "Add Student"}</h2>
      <form onSubmit={handleSubmit}>
        <label>
          Name
          <input value={name} onChange={(event) => setName(event.target.value)} required />
        </label>
        <label>
          Section
          <input value={section} onChange={(event) => setSection(event.target.value)} required />
        </label>
        <label>
          Marks (out of 100)
          <input
            type="number"
            min="0"
            max="100"
            step="any"
            value={marks}
            onChange={(event) => setMarks(event.target.value)}
            required
          />
        </label>
        <label>
          Grade
          <input value={grade} onChange={(event) => setGrade(event.target.value)} required />
        </label>
        <button type="submit" disabled={busy}>Save</button>
        <button type="button" onClick={onCancel} disabled={busy}>Cancel</button>
      </form>
    </section>
  );
}
