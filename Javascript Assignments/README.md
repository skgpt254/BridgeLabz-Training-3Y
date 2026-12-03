# Student Result Management System

This beginner React project lets you add, list, view, edit, and delete student records. Each record has a name, section, marks out of 100, and a grade you type in.

## Run the project

1. Install Node.js 22 or later. Extract the ZIP and open the `student-result-app` folder in VS Code. The terminal should be in the folder that contains `package.json`.
2. Run `npm install` once.
3. Run `npm run api` in one terminal. Keep it open.
4. Run `npm run dev` in a second terminal in the same folder. Open <http://127.0.0.1:5173> in your browser.
5. Click **Load Students** to see the sample records. After saving or deleting a record, click **Load Students** again to see the changes.

## Read the code

- `src/App.jsx` keeps track of the current screen and the records using `useState`. Start with the `loadStudents` function and follow what happens when you click **Load Students**.
- `src/components/StudentList.jsx` displays the records and their action buttons.
- `src/components/StudentForm.jsx` uses the same form for adding and editing.
- `src/components/StudentDetails.jsx` shows a single record.
- `src/services/studentService.js` uses `fetch` for GET, POST, PUT, and DELETE. JSON Server saves the changes in `db.json`.
