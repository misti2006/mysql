const mysql2 = require('mysql2');
const connection = mysql2.createConnection({
    host: 'localhost',
    user: 'root',
    password: '@05042006',
    database: 'democlass'
})
connection.connect(function(err){
    if(err) throw err;
    return;
})
console.log('connection succesful');

connection.query("delete name, emp_id, department, salary, exp,",function(error,results,fields){
    if(error) throw error;
    console.log(results);

    connection.end();
})