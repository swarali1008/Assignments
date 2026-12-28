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

async function getAllUsers() {
    try {
        const db = await connectDB();
        const [rows, cols] = await db.execute('SELECT * FROM users');

        console.log(rows);
        console.log(".....................");
        console.log(cols);

        await db.end();
        return rows;

    } catch (err) {
        console.log("Error:", err.message);
    }
}

async function getUserById(userId) {
    try {
        const db = await connectDB();
        const [rows, cols] = await db.execute(
            'SELECT * FROM users WHERE id=?',
            [userId]
        );

        console.log(rows[0] || null);

        await db.end();
        return rows[0] || null;

    } catch (err) {
        console.log("Error:", err.message);
    }
}

async function getUserByEmail(email) {
    try {
        const db = await connectDB();
        const [rows, cols] = await db.execute(
            'SELECT * FROM users WHERE email=?',
            [email]
        );

        console.log(rows[0] || null);

        await db.end();
        return rows[0] || null;

    } catch (err) {
        console.log("Error:", err.message);
    }
}

async function createUser(name, email, password, phone, designation, role) {
    try {
        const db = await connectDB();
        const [rows, cols] = await db.execute(
            'INSERT INTO users(name, email, password, phone, designation, role) VALUES(?,?,?,?,?,?)',
            [name, email, password, phone, designation, role]
        );

        console.log("Inserted User ID:", rows.insertId);

        await db.end();
        return rows.insertId;

    } catch (err) {
        console.log("Error:", err.message);
    }
}

async function updateUser(userId, name, phone, designation) {
    try {
        const db = await connectDB();
        const [rows, cols] = await db.execute(
            'UPDATE users SET name=?, phone=?, designation=? WHERE id=?',
            [name, phone, designation, userId]
        );

        console.log("Affected Rows:", rows.affectedRows);

        await db.end();
        return rows.affectedRows;

    } catch (err) {
        console.log("Error:", err.message);
    }
}

async function updateUserStatus(userId, status) {
    try {
        const db = await connectDB();
        const [rows, cols] = await db.execute(
            'UPDATE users SET status=? WHERE id=?',
            [status, userId]
        );

        console.log("Affected Rows:", rows.affectedRows);

        await db.end();
        return rows.affectedRows;

    } catch (err) {
        console.log("Error:", err.message);
    }
}

async function deleteUser(userId) {
    try {
        const db = await connectDB();
        const [rows, cols] = await db.execute(
            'DELETE FROM users WHERE id=?',
            [userId]
        );

        console.log("Affected Rows:", rows.affectedRows);

        await db.end();
        return rows.affectedRows;

    } catch (err) {
        console.log("Error:", err.message);
    }
}

console.log("Start");

getAllUsers();
getUserById(3);
getUserByEmail("nitin@gmail.com");
createUser("abc", "abc@gmail.com", "abc123", 1234567890, "Pune", "ADMIN");
updateUser(3, "Nitin", 9876543210, "Developer");
updateUserStatus(3, "INACTIVE");
console.log("End");