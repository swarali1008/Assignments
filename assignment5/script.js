const students = [
{
id: 1,
name: "Rahul Patil",
email: "rahul@gmail.com",
course: "MERN Stack",
marks: 85,
city: "Pune",
isActive: true,
},
{
id: 2,
name: "Priya Sharma",
email: "priya@gmail.com",
course: "Java",
marks: 92,
city: "Mumbai",
isActive: true,
},
{
id: 3,
name: "Amit Deshmukh",
email: "amit@gmail.com",
course: "Python",
marks: 68,
city: "Pune",
isActive: false,
},
{
id: 4,
name: "Sneha Joshi",
email: "sneha@gmail.com",
course: "MERN Stack",
marks: 75,
city: "Nashik",
isActive: true,
},
{
id: 5,
name: "Rohan Shinde",
email: "rohan@gmail.com",
course: "Java",
marks: 55,
city: "Mumbai",
isActive: true,
},
{
id: 6,
name: "Neha Pawar",
email: "neha@gmail.com",
course: "Python",
marks: 88,
city: "Pune",
isActive: true,
},
];
// Q1
for(let s of students){
    console.log("student record=",s);
}

 //Q2
 students.map((s)=>"Student name:"+s.name+
 "  , Student Email:"+s.email+
 "  , Student Course:"+s.course).forEach((s)=>console.log(s))

// //Q3
 students.filter((s)=>s.course ==="MERN Stack").forEach((s)=>console.log("student Name:"+s.name))

//Q4
 const s=students.filter((s)=>s.marks>75);
 console.log(s);

//Q5
 const s2 = students.find((s)=>s.id===3);
console.log("Student name:"+s2.name);
//Q6
const s1=students.sort((a,b)=>b.marks-a.marks);
console.log(s1);

 //Q7
const s7=students.map((s)=>s.name.toUpperCase());
console.log(s7);



