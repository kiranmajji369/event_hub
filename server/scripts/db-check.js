const {pool}=require('../config/db');
(async()=>{try{const [rows]=await pool.query('SELECT 1 AS connected');console.log(JSON.stringify({database:process.env.DB_NAME||'event_hub_db',connected:rows[0].connected===1}));}catch(e){console.error('Database unavailable:',e.message);process.exitCode=1}finally{await pool.end()}})();
