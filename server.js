const cors = require('cors')
const express = require('express')
const app = express()

app.use(cors({
    origin: ['http://localhost:5500', 'http://127.0.0.1:5500']
}))

app.use(express.json())

app.get('/', (req, res) => {
    res.send('Hello from Express..Larry')
})

/*
app.get('/', (req, res) => {
    res.send("Here we go...Getting better everyday!!")
})
    */ 
app.get('/about', (req,res) => {
    res.send("We are on the about page now...")
})

app.get('/products', (req, res) => {
    res.json([
        { id: 1, name: 'Laptop', price: 1340},
        { id: 2, name: 'Mouse', price: 100},
        { id: 3, name: 'Monitor', price: 900 }
    
    ])
})

app.get('/products/:id', (req, res) => {
    const id = Number(req.params.id)

    const products = [
        { id: 1, name: 'Laptop', price: 1340},
        { id: 2, name: 'Mouse', price: 100},
        { id: 3, name: 'Monitor', price: 900 }
    ]

    const requestedProduct = products.find((product) => product.id === id)
    res.json(requestedProduct)
     
})

app.get('/message', (req, res) => {
    res.json({ message: "Hello from your express backend ..,"})
})

app.post('/message', (req,res) => {
    const { fname, sname, message } = req.body

    console.log("New message from here: ", fname, sname, message )
    res.json({ message: 'Thank you for your message' })
})

app.listen(3000, () => {
    console.log('The server is running on..here!') 
}) 