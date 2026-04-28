import React, { useEffect, useState } from "react";
import axios from "axios";
import Productmanager from "./Productmanager";

function App() {


  const [data, setData] = useState([]);
  const [form, setForm] = useState({
    ProductName: "",
    Cost: "",
    StockCount: "",
    expiryDate: ""
  });

  const [editId, setEditId] = useState(null);

  // FETCH DATA
  const getData = async () => {
    const res = await axios.get("http://localhost:9000/details");
    setData(res.data);
  };

  useEffect(() => {
    getData();
  }, []);

  // HANDLE INPUT
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // ADD or UPDATE
  const handleSubmit = async () => {
    if (editId) {
      await axios.put(`http://localhost:9000/update/${editId}`, form);
      setEditId(null);
    } else {
      await axios.post("http://localhost:9000/detail", form);
    }

    setForm({
      ProductName: "",
      Cost: "",
      StockCount: "",
      expiryDate: ""
    });

    getData();
  };

  // DELETE
  const handleDelete = async (id) => {
    await axios.delete(`http://localhost:9000/delete/${id}`);
    getData();
  };

  // EDIT
  const handleEdit = (item) => {
    setForm(item);
    setEditId(item._id);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Product Manager</h2>

      {/* INPUTS (NO FORM TAG) */}
      <input name="ProductName" placeholder="Name" value={form.ProductName} onChange={handleChange} />
      <br />

      <input name="Cost" placeholder="Cost" value={form.Cost} onChange={handleChange} />
      <br />

      <input name="StockCount" placeholder="Stock" value={form.StockCount} onChange={handleChange} />
      <br />

      <input type="date" name="expiryDate" value={form.expiryDate} onChange={handleChange} />
      <br />

      <button onClick={handleSubmit}>
        {editId ? "Update" : "Add"}
      </button>

      <hr />

      {/* TABLE */}
      <table border="1">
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
          {data.map((item) => (
            <tr key={item._id}>
              <td>{item.ProductName}</td>
              <td>{item.Cost}</td>
              <td>{item.StockCount}</td>
              <td>{new Date(item.expiryDate).toLocaleDateString()}</td>
              <td>
                <button onClick={() => handleEdit(item)}>Edit</button>
                <button onClick={() => handleDelete(item._id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;