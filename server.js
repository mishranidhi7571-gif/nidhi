const express = require("express");
const cors = require("cors");
const db = require("./database");

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static("public"));

function generateSchedule(child_id, dob){

const vaccines = [
{ name:"BCG", weeks:0 },
{ name:"Hepatitis B", weeks:0 },
{ name:"OPV-0", weeks:0 },

{ name:"OPV-1", weeks:6 },
{ name:"Pentavalent-1", weeks:6 },
{ name:"Rotavirus-1", weeks:6 },

{ name:"OPV-2", weeks:10 },
{ name:"Pentavalent-2", weeks:10 },

{ name:"OPV-3", weeks:14 },
{ name:"Pentavalent-3", weeks:14 },

{ name:"MR-1", weeks:36 },
{ name:"DPT Booster-1", weeks:72 }
];

let birth = new Date(dob);

vaccines.forEach(v=>{

let due = new Date(birth);

due.setDate(due.getDate() + v.weeks*7);

db.run(
`INSERT INTO vaccine_schedule (child_id,vaccine_name,due_date)
VALUES (?,?,?)`,
[child_id, v.name, due.toISOString().split("T")[0]],
(err)=>{
    if(err){
        console.log("Schedule insert error:", err.message);
    }
});

});

}

app.get("/", (req, res) => {
    res.send("Smart Child Vaccination System Server Running");
});

const PORT = 3000;

app.get("/children", (req, res) => {

    const query = "SELECT * FROM child";

    db.all(query, [], (err, rows) => {

        if(err){
            res.send(err.message);
        }
        else{
            res.json(rows);
        }

    });

});

app.post("/register-child", (req, res) => {

    const { name, dob, gender } = req.body;

    const query = `
        INSERT INTO child (name, dob, gender)
        VALUES (?, ?, ?)
    `;

    db.run(query, [name, dob, gender], function(err){

        if(err){
            res.send(err.message);
        } else {

            generateSchedule(this.lastID, dob);

            res.json({message:"Child registered successfully"});

        }

    });

});

app.get("/schedule", (req, res) => {

    const query = `
SELECT vaccine_schedule.*, child.name
FROM vaccine_schedule
JOIN child ON vaccine_schedule.child_id = child.child_id
`;

    db.all(query, [], (err, rows) => {

        if(err){
            res.send(err.message);
        } else {
            res.json(rows);
        }

    });

});

app.get("/search-child", (req, res) => {

const search = req.query.search;

const query = `
SELECT * FROM child
WHERE name LIKE ? OR child_id = ?
`;

db.all(query, [`%${search}%`, search], (err, rows) => {

if(err){
res.send(err.message);
}
else{
res.json(rows);
}

});

});

app.put("/complete-vaccine/:id",(req,res)=>{

const id=req.params.id;

db.run(
`UPDATE vaccine_schedule
SET status='Completed'
WHERE schedule_id=?`,
[id],
function(err){

if(err){
res.send(err.message);
}
else{
res.json({message:"Vaccine completed"});
}

});

});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});