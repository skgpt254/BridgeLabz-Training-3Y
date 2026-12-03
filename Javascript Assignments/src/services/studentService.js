const studentsUrl = "http://127.0.0.1:3001/students";

async function request(url, options) {
  const response = await fetch(url, options);

  // Fetch can return an HTTP error response, so check it before reading the data.
  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`);
  }

  return response;
}

export async function getStudents() {
  const response = await request(studentsUrl);
  return response.json();
}

export function addStudent(student) {
  return request(studentsUrl, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(student)
  });
}

export function updateStudent(id, student) {
  return request(`${studentsUrl}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(student)
  });
}

export function deleteStudent(id) {
  return request(`${studentsUrl}/${id}`, { method: "DELETE" });
}
