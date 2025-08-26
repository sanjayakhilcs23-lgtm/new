let data = [];
function getStudentByRollNo(req, res) {
    console.log("[INFO] Entered into Get Student By Roll No");
    const roll_no = req.body.roll_no;
    const student = data.find(student => student.roll_no === roll_no);
    if (student) {
        console.log("[SUCCESS] Student Found");
        res.status(200).send(student);
    } else {
        console.log("[ERROR] Student Not Found");
        res.status(404).send("Student Not Found");
    }
}

function getAllStudents(req, res) {
    console.log("[INFO] Entered into Get All Students");
    res.send(data);
}

function insertdata(req, res) {
    console.log("[INFO] Entered into Insert Data");
    let isDuplicate = checkIfDataIsPresent(req.body.roll_no);
    if (!isDuplicate) {
        console.log("[INFO] No Duplicate Found");
        data.push(req.body);
        console.log("[SUCCESS] Data Inserted Successfully");
        res.send('Data Inserted');
    }
    else {
        console.log("[INFO] Duplicate Record Found");
        res.send("Record Already Exists");
    }
}
function checkIfDataIsPresent(roll_no) {
    for (let i of data) {
        if (i.roll_no === roll_no) {
            return true;
        }
    }
    return false;
}

function deleteStudent(req, res) {
    let roll_no = req.body.roll_no;
    let index = data.findIndex(s => s.roll_no === roll_no);
    if (index !== -1) {
        data.splice(index, 1);
        res.send("Student Deleted");
    } else {
        res.status(404).send("Student Not Found");
    }
}

function editStudent(req,res){
    let roll_no =req.body.roll_no;
    let index = data.findIndex(s => s.roll_no === roll_no);
    if(index !== -1){
        data[index] =req.body;
        res.send("Student Updated");
    }
    else{
        res.statusl(404).send("Student Not Found")
    }
}
module.exports = { getStudentByRollNo, insertdata, deleteStudent, getAllStudents ,editStudent};