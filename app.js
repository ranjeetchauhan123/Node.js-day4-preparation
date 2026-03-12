// const EventEmitter = require('events')
// const event = new EventEmitter()

// event.on('user',()=>{
//     console.log('hello world');    
// })
// event.emit('user')

//.......................... buffer..............................

// const buffer = Buffer.from('hello')
// console.log(buffer)
// console.log(buffer.toString());


//..........................Stream..............................

// const fs = require('fs')

// const readStream = fs.createReadStream('./folder/simple.text' , {encoding :'utf-8' , highWaterMark: 2})
// const writeStream = fs.createWriteStream('./folder/myText.text')

// readStream.on('data', (chunk)=>{
//     console.log(chunk.toString())
//     writeStream.write(chunk);    
    
// })
// readStream.on('end', ()=>{
//     console.log('file reading complate');    
// })


// ..................................URL Model........................................

// const url = require('url')

// const myUrl = url.parse('http://localhost:3000/products?id=10&name=phone',true)
// console.log(myUrl);

// ...................................URL with Query Paramiter  & env Vriable.............................................

// const http = require('http')
// const url = require('url')
// require('dotenv').config()

// const port = process.env.PORT 

// const server = http.createServer((req, res)=>{        
        
//     if(req.url.startsWith('/')){
//         const myUrl = url.parse(req.url,true)
//         res.write(`<h1>Url is : ${myUrl.pathname}</h1>`)
//         res.write(`<h1>Id is : ${myUrl.query.id}</h1>`)
//         res.write(`<h1>Name is : ${myUrl.query.name}</h1>`)
//     }
//     res.end()
// })
// server.listen( port ,()=>{
//     console.log('server is listen on port ', port);    
// })
