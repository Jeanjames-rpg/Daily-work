const Student = require("../models/students");

exports.createStudent = async (req , res) => {
    try {
        const student = await Student.create(req.body);

        res.status(201).json(student);

    } catch (error) {
        res.status(400).json({
            message : error.message
        });
    }
};


exports.getStudents = async (req, res) => {
    try {
        const students = await Student.find();

        res.status(201).json(students);
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

exports.getStudentid = async (req, res) => {
    try {
        const student =  await Student.findById(req.params.id);

        if (!student) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        res.status(200).json(student);
    } catch (error) {
        res.status(400).json({
            message: "Invalid student Id"
        });
    }
};

exports.updatestudent = async (req, res) => {
    try {
        const student = await Student.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!student) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        res.status(200).json(student);
    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
};

exports.deletestudent = async (req, res) => {
    try {
        const student = Student.findByIdAndDelete(req.params.id);

        if (!student) {
            res.status(404).json({
                message: "Student not found"
            });
        }

        res.status(200).json({
            message: "Student deleted successfully"
        });
    } catch (error) {
        res.status(400).json({
            message: "Invalid student ID"
        });
    }
};