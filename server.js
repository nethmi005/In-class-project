//port config
const port = 3001;
//express config
const exp = require('express');
//config the server application
const app = exp();

app.use(exp.json());



// declare variables
// constatnts
let name = "Nethmi";
let batch = "24.1";

// //old way
//app.listen(port,()=>{
//    console.log("Server At Port: $(port)");
//})

app.get('/',(req,re)=>{
    resizeBy.json({message:"HELLO"});
})

//my day
app.listen(port,()=>{
    console.log(`Server Standard At Port: ${port}./n Enter ctrl+C to stop the server`);
    console.log(`Name:${name}`);
    console.log(`Batch:${batch}`);

});



// // new way
// app.listen(port);