const express = require("express");

const router = express.Router();

const {
    createStudent,
    getStudents,
    getStudentid,
    updatestudent
} = require("../controllers/studentController");

router.post("/", createStudent);

router.get("/",getStudents);

router.get("/:id", getStudentid);

router.put(":/id", updatestudent);


module.exports = router;