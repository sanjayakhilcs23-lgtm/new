const express = require("express");
const mongoose = require("mongoose");
const jwt = require("jsonwebtoken");
const app = express();

app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/studentdb")
    .then(() => console.log("MongoDB connected"))
    .catch(err => console.log("DB Connection Error:", err));

const studentSchema = new mongoose.Schema({
    name: String,
    age: Number,
    department: String,
    roll_no: String
})
const Student = mongoose.model("Student", studentSchema);

app.post('/insert', verifytoken, insertdata);

app.post('/login', (req, res) => {
    let {username, password} = req.body;
    if(username == "admin" && password == "admin@123") {
        let token = jwt.sign({username}, "SECRETKEY", {
            expiresIn : '1h'
        });
        res.send(token);
    }
});

function verifytoken(req, res, next) {
    let token = req.body.token;
        if(!token) return res.send("No token provided");
        jwt.verify(token, "SECRETKEY", (err, decoded) => {
            if(err) {
                console.log(err);
                return res.send("Invalid token");
            }
            console.log(decoded);
            next();
        });
}

async function insertdata(req, res) {
    const { name, age, department, roll_no } = req.body;
    const newStudent = new Student({ name, age, department, roll_no });
    try {
        await newStudent.save();
        res.status(201).send("Student inserted");
    } catch (error) {
        res.status(400).send("Error inserting student");
    } 
}


app.get('/getAllStudent', async (req, res) => {
    try {
        const data = await Student.find();
        res.send(data);
    }
    catch (error) {
        res.status(500).send("Error fetching students");
    }
})

app.get('/getStudentByRollNo', async (req, res) => {
    try {
        const { roll_no } = req.body;
        const data = await Student.findOne({ roll_no });
        if (data) {
            res.send(data);
        }
        else {
            res.status(404).send("Student Not Found");
        }
    }
    catch (error) {
        res.status(500).send("Error fetching students");
    }
})

app.delete('/deleteStudentByRollNo', async (req, res) => {
    const { roll_no } = req.body;
    try {
        const deleteStudent = await Student.findOneAndDelete({ roll_no });
        console.log(deleteStudent, roll_no);

        if (deleteStudent) {
            res.send("Student deleted");
        }
        else {
            res.status(404).send("Student Not Found");
        }
    }
    catch (error) {
        res.send("Error in deleting student");
    }
})

app.get('/getStudentbyParams/:roll_no', async (req, res) => {
    try {
        const { roll_no } = req.params;
        const data = await Student.findOne({ roll_no });

        if (data) {
            res.send(data);
        }
        else {
            res.status(404).send("Student Not Found");
        }
    }
    catch (error) {
        res.send("Error Fetching students");
    }
})

app.get('/getStudentbyQuery', async (req, res) => {
    try {
        const { roll_no } = req.query;
        const data = await Student.findOne({ roll_no });

        if (data) {
            res.send(data);
        }
        else {
            res.status(404).send("Student Not Found");
        }
    }
    catch (error) {
        res.send("Error Fetching students");
    }
})

app.put('/updateStudent', async (req, res) => {
    const { roll_no, name, age, department } = req.body;
    try {
        const updateStudent = await Student.findOneAndUpdate(
            { roll_no },
            { name, age, department },
            { new: true }
        );
        if (updateStudent) {
            res.send("Student updated");
        }
        else {
            res.status(404).send("Student Not Found");
        }
    } catch (error) {
        res.status(400).send("Error inserting student");
    }
});


app.listen(3000);