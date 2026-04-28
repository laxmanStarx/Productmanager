//first require express
const express=require('express')

//second we need app
// const Form = require('./model/TodoSchema')
const app = express()


const cors = require('cors') //we need cors for running app on browser
const dbConnect = require('./db')
const Form = require('./Model/ProductManager')


app.use(express.json())  //middleware
app.use(cors())

const port = 9000 //port number

dbConnect()

app.post('/detail', async(req,res)=>{
    const {ProductName,Cost,StockCount,expiryDate} = req.body
    const details = new Form({ProductName,Cost,StockCount,expiryDate})
    await details.save()

        res.status(201).json({
        message:"data submitted successfuly",
        data: details
    })


})


// app.post('/detail',async(req,res)=>{
//     const {title, description,RollNumber} = req.body

//     const details = new Form({title, description,RollNumber})
//     await details.save()

//     res.status(201).json({
//         message:"data submitted successfuly",
//         data: details
//     })

// })

// app.delete('/delete/:id', async(req,res)=>{
//     const {id} = req.params
//     await Form.findByIdAndDelete(id);

//     res.status(200).json({
//         "message": "item deleted successfully"
//     })


// })


// GET all products
app.get('/details', async (req, res) => {
    const data = await Form.find();
    res.json(data);
});

// UPDATE product
app.put('/update/:id', async (req, res) => {
    const { id } = req.params;

    try {
        const updated = await Form.findByIdAndUpdate(
            id,
            req.body,
            { new: true }
        );

        res.json({
            message: "Updated successfully",
            data: updated
        });
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

// DELETE product
app.delete('/delete/:id', async (req, res) => {
    const { id } = req.params;

    await Form.findByIdAndDelete(id);

    res.json({
        message: "Deleted successfully"
    });
});

//run the webapp in this port
app.listen(port,()=>{
    console.log(`server is listening at PORT : ${port}`)
})
