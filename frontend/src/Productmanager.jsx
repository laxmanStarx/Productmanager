import { useEffect, useState } from "react"
import axios from "axios"

function Productmanager(){

    const [form, setForm] = useState({
        ProductName: "",
            Cost: "",
          StockCount: "",
          expiryDate: ""
    })

    const [data, setData] = useState([])

    const [editId, setEditId] = useState(null)

    const fetchData = async()=>{
       const res =  await axios.get("http://localhost:2709/details")

        setData(res.data)

    }
    useEffect(()=>{
        fetchData()
    },[])

    const handleInput = (e)=>{
        setForm(prev =>({ ...form,
        [e.target.name]: e.target.value
    }))
}

    const handleSubmit = async()=>{
        if(editId){
            await axios.put(`http://localhost:9000/update/${editId}`, from)
            setEditId(null);
        }

            else{
                await axios.post(`http://localhost:9000/detail`,form)
            }

        

        setForm(       
         { ProductName: "",
            Cost: "",
          StockCount: "",
          expiryDate: ""})
          

          fetchData()

          

         
        }
 



        const deleteItem = async(id)=>{
            await axios.delete(`http://localhost:9000/delete/${id}`)

            fetchData()


        }

        const editItem = (item)=>{
            setForm(item)
            setEditId(item._id)
        } 
    

    return(
        <>

        <div>
            <p>ProductName:</p>
            <input name = "ProductName" value = {form.ProductName} onChange={handleInput}  placeholder="ProductName"/>

                        <p>Cost:</p>
            <input name = "Cost"  type= "number" value = {form.Cost} onChange={handleInput}placeholder="ProductName"/>

                        <p>StockCount:</p>
            <input  name = "StockCount" type="number" onChange={handleInput} value = {form.StockCount} placeholder="ProductName"/>
            <br />
                        <p>Expiry Date:</p>
            <input type="date" name = "expiryDate" onChange={handleInput} value = {form.expiryDate} placeholder="expiryDate"/>
            <br/>

            <button onClick={handleSubmit}>{editId?"update": "Add"}</button>


        </div>
        <br />

        <table border= "1">
            <thead>
           <tr>
             <th>Name</th>
             <th>Cost</th>
            <th>Stock</th>
             <th>Date</th>
             <th>Action</th>
          </tr>
 
            </thead>

         <tbody>
           {data.map((item) => (         <tr key={item._id}>           <td>{item.ProductName}</td>
               <td>{item.Cost}</td>
               <td>{item.StockCount}</td>           <td>{new Date(item.expiryDate).toLocaleDateString()}</td>         <td>
                 <button onClick={() => handleEdit(item)}>Edit</button>             <button onClick={() => handleDelete(item._id)}>Delete</button>          </td>
             </tr>
          ))}
         </tbody>
        </table>
        
        
        </>
    )
}

export default Productmanager
