const express=require('express')
const app =express()
const port =5000
const mongodb=require('./db');

mongodb();

app.use(express.json());
app.use('/api',require("./Routes/CreatUser"));
app.get('/',(req,res)=>{
    res.send('Hello World!')
})

app.listen(port,()=>{
    console.log(`server is runing at port ${port}`)
})