const { Pool } = require("pg");


const isProduction = !!process.env.DATABASE_URL;

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: isProduction
    ? { rejectUnauthorized: false }
    : false,



  // for local
  // user: "postgres",
  // host: "localhost",
  // database: "people-connect",
  // password: "bts@2025",
  // port: 5432,
});

module.exports = pool;
``