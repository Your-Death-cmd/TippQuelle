const fs=require('node:fs');const path=require('node:path');
let pool=null;const file=path.join(__dirname,'local-data.json');let memory={};try{memory=JSON.parse(fs.readFileSync(file,'utf8'))}catch{}
async function init(){if(process.env.DATABASE_URL){const {Pool}=require('pg');pool=new Pool({connectionString:process.env.DATABASE_URL,ssl:{rejectUnauthorized:false},max:4});await pool.query('CREATE TABLE IF NOT EXISTS tq_users (username TEXT PRIMARY KEY, payload JSONB NOT NULL)');console.log('Postgres persistence enabled');}else console.warn('LOCAL TEST MODE: profiles stored in local-data.json; not durable on Render Free');}
async function get(key){if(pool){const r=await pool.query('SELECT payload FROM tq_users WHERE username=$1',[key]);return r.rows[0]?.payload||null;}return memory[key]||null;}
async function set(key,value){if(pool){await pool.query('INSERT INTO tq_users(username,payload) VALUES($1,$2::jsonb) ON CONFLICT(username) DO UPDATE SET payload=EXCLUDED.payload',[key,JSON.stringify(value)]);}else{memory[key]=value;fs.writeFileSync(file,JSON.stringify(memory,null,2));}}
async function all(){if(pool){const r=await pool.query('SELECT payload FROM tq_users');return r.rows.map(x=>x.payload);}return Object.values(memory);}
module.exports={init,get,set,all};
