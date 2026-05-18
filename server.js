const express = require('express')
const path=require('path')
const app=express()

app.use(express.static('.'));

app.listen(4000,()=>{
    console.log('server running at http://localhost:4000');
    
})

