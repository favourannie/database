// Import Express
const express = require("express");
const { v4: uuid } = require("uuid");
const PORT = 5050;
const studentDB = require("./studentDB.json");
const app = express();
const fs = require("fs");

// Use the express body parser
app.use(express.json());

// welcome page response
app.get("/", (req, res) => {
  res.send("Welcome To Festac Hub");
});

const writeToDB = (content) => {
  fs.writeFile(
    "./studentDB.json",
    JSON.stringify(content, null, 2),
    "utf-8",
    (error, data) => {
      if (error) {
        console.log("Error writing to file", error.message);
      } else {
        data;
      }
    }
  );
};
// Create a new student
app.post("/create-student", (req, res) => {
  const { name, isMarried, role, gender, age } = req.body;
  const student = {
    id: uuid(),
    name,
    gender,
    role,
    age,
    isMarried,
  };
  studentDB.push(student);
  writeToDB(studentDB);
  res.status(201).json({
    message: "Student created successfully",
    data: student,
  });
});

app.get("/view-students", (req, res) => {
  res.status(201).json({
    message: "All students below",
    data: studentDB,
  });
});

app.get("/student/:id", (req, res) => {
  const studentId = req.params.id;
  const student = studentDB.find((student) => student.id === studentId);
  // console.log(student);
  if (!student) {
    res.status(404).json({
      message: "Not found",
    });
  } else {
    res.status(200).json({
      message: "Student found",
      data: student,
    });
  }
});

app.put("/update-student/:id", (req, res) => {
    const studentId = req.params.id;
    const studentIndex = studentDB.findIndex((student) => student.id === studentId);
    
    if (studentIndex === -1) {
        res.status(404).json({
        message: "Student not found",
        });
    } else {
        const updatedStudent = { ...studentDB[studentIndex], ...req.body,};
        studentDB[studentIndex] = updatedStudent;
        writeToDB(studentDB);
        res.status(200).json({
        message: "Student updated successfully",
        data: updatedStudent,
        });
    }
    })

app.delete("/delete-student/:id", (req, res) => {
  const studentId = req.params.id;
  const studentIndex = studentDB.findIndex((student) => student.id === studentId);
  
  if (studentIndex === -1) {
    res.status(404).json({
      message: "Not found",
    });
  } else {
    studentDB.splice(studentIndex, 1);
    writeToDB(studentDB);
    res.status(200).json({
      message: "Student deleted successfully",
    });
  }
});

// Listen to the port
app.listen(PORT, () => {
  console.log(`Server is running on PORT: ${PORT}`);
});
