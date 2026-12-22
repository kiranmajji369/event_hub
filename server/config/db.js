const mysql=require('mysql2/promise');require('dotenv').config();
const pool=mysql.createPool({host:process.env.DB_HOST||'127.0.0.1',port:process.env.DB_PORT||3306,user:process.env.DB_USER||'root',password:process.env.DB_PASSWORD||'',database:process.env.DB_NAME||'event_hub_db',waitForConnections:true,connectionLimit:10});
async function checkDatabase(){try{const c=await pool.getConnection();await c.query('SELECT 1');c.release();return true}catch(e){return false}}
module.exports={pool,checkDatabase};
