const mysql=require('mysql2/promise');
const dotenv=require('dotenv');
dotenv.config();

async function connectDB(){
    try{
        const db= await mysql.createConnection({
            host:process.env.DB_HOST,
            port:process.env.DB_PORT,
            user:process.env.DB_USER,
            password:process.env.DB_PASSWORD,
            database:process.env.DB_NAME
        })
        return db;
    }catch(err){
        console.log("Error:",err.message);
    }
}
        
async function getAllCourses(){
    try{
    const db=await connectDB()
    const[rows,cols]=await db.execute('SELECT * FROM courses');

    console.log(rows);
    console.log(".....................");
    console.log(cols)

    await db.end();
} catch(err){
    console.log("Error",err.message);
}
}

async function getCourseById(courseId){
    try{
        const db=await connectDB();
        const [rows,cols]=await db.execute('SELECT * FROM courses WHERE courseId=?',[courseId]);

        console.log(rows)
        console.log('..........................');
        console.log(cols);

       await db.end();
    } catch(err){
        console.log("Error",err.message);
    }
}

async function  createCourse(courseName, description, startDate,endDate, totalPlannedHours){
    try{
        const db=await connectDB()
        const[rows,cols]=await db.execute
        ('INSERT INTO courses(courseName, description, startDate,endDate, totalPlannedHours) VALUES(?,?,?,?,?)',
        [courseName, description, startDate,endDate, totalPlannedHours]);
        console.log(rows);
        console.log("..........");
    

        await db.end();
    } catch(err){
        console.log("Error",err.message);
    }
}

async function updateCourse(courseId, courseName, description,
startDate, endDate, totalPlannedHours) {

    try {
        const db = await connectDB();

        const [rows, cols] = await db.execute(
            'UPDATE courses SET courseName=?, description=?, startDate=?, endDate=?, totalPlannedHours=? WHERE courseId=?',
            [courseName, description, startDate, endDate, totalPlannedHours, courseId]
        );

        console.log(rows);
        console.log(".....................");

        await db.end();

    } catch(err) {
        console.log("Error:", err.message);
    }
}

async function updateCourseStatus(courseId, status) {
    try {
        const db = await connectDB();

        const [rows] = await db.execute(
            'UPDATE courses SET status=? WHERE courseId=?',
            [status, courseId]
        );

        console.log("Affected rows:", rows.affectedRows);

        await db.end();

    } catch (err) {
        console.log("Error:", err.message);
    }
}

async function deleteCourse(courseId) {
    try {
        const db = await connectDB();

        const [rows] = await db.execute(
            'DELETE FROM courses WHERE courseId=?',
            [courseId]
        );

        console.log("Affected rows:", rows.affectedRows);

        await db.end();

    } catch (err) {
        console.log("Error:", err.message);
    }
}



console.log("Start")
getAllCourses();
getCourseById(2);
createCourse('MERN','Full Stack development','2026-12-14','2027-01-08',120);
updateCourse(3,'Agentic AI','Advanced AI','2026-12-14','2027-01-08',150);
updateCourseStatus(3, 'INACTIVE');
deleteCourse(9);
console.log("end");