
const mysql = require('mysql2/promise');
const dotenv = require('dotenv');
dotenv.config();

async function connectDB() {
    try {
        const db = await mysql.createConnection({
            host: process.env.DB_HOST,
            port: process.env.DB_PORT,
            user: process.env.DB_USER,
            password: process.env.DB_PASSWORD,
            database: process.env.DB_NAME
        });
        return db;
    } catch (err) {
        console.log("Error:", err.message);
    }
}


async function getAllModules() {
    try {
        const db = await connectDB();

        const [rows, cols] = await db.execute(
            'SELECT * FROM modules'
        );

        console.log("All Modules:");
        console.log(rows);

        await db.end();
        return rows;

    } catch (err) {
        console.log("Error:", err.message);
    }
}

async function getModuleById(moduleId) {
    try {
        const db = await connectDB();

        const [rows, cols] = await db.execute(
            'SELECT * FROM modules WHERE moduleId=?',
            [moduleId]
        );

        console.log("Module By ID:");
        console.log(rows[0] || null);

        await db.end();
        return rows[0] || null;

    } catch (err) {
        console.log("Error:", err.message);
    }
}

async function getModulesByCourse(courseId) {
    try {
        const db = await connectDB();

        const [rows, cols] = await db.execute(
            'SELECT * FROM modules WHERE courseId=?',
            [courseId]
        );

        console.log("Modules By Course:");
        console.log(rows);

        await db.end();
        return rows;

    } catch (err) {
        console.log("Error:", err.message);
    }
}

async function createModule(courseId, moduleName,
    description, plannedHours) {

    try {
        const db = await connectDB();

        const [rows, cols] = await db.execute(
            'INSERT INTO modules(courseId, moduleName, description, plannedHours) VALUES(?,?,?,?)',
            [courseId, moduleName, description, plannedHours]
        );

        console.log("Inserted Module ID:", rows.insertId);

        await db.end();
        return rows.insertId;

    } catch (err) {
        console.log("Error:", err.message);
    }
}

async function updateModule(moduleId, moduleName,
    description, plannedHours) {

    try {
        const db = await connectDB();

        const [rows, cols] = await db.execute(
            'UPDATE modules SET moduleName=?, description=?, plannedHours=? WHERE moduleId=?',
            [moduleName, description, plannedHours, moduleId]
        );

        console.log("Affected Rows:", rows.affectedRows);

        await db.end();
        return rows.affectedRows;

    } catch (err) {
        console.log("Error:", err.message);
    }
}

async function updateModuleStatus(moduleId, status) {
    try {
        const db = await connectDB();

        const [rows, cols] = await db.execute(
            'UPDATE modules SET status=? WHERE moduleId=?',
            [status, moduleId]
        );

        console.log("Affected Rows:", rows.affectedRows);

        await db.end();
        return rows.affectedRows;

    } catch (err) {
        console.log("Error:", err.message);
    }
}

async function deleteModule(moduleId) {
    try {
        const db = await connectDB();

        const [rows, cols] = await db.execute(
            'DELETE FROM modules WHERE moduleId=?',
            [moduleId]
        );

        console.log("Affected Rows:", rows.affectedRows);

        await db.end();
        return rows.affectedRows;

    } catch (err) {
        console.log("Error:", err.message);
    }
}

getAllModules();
getModuleById(1);
getModulesByCourse(3);
createModule(3, 'React JS','Introduction to React and Components', 25);
updateModule(1, 'Advanced Java','Advanced Java and Collections', 40);
updateModuleStatus(1,'INACTIVE');
deleteModule(2);