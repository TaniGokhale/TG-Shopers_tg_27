import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Admin.css";

const emptyForm = {
  title: "",
  description: "",
  price: "",
  image: "",
  category: "",
};

export default function Admin() {
  const navigate = useNavigate();

  const [form, setForm] = useState({ ...emptyForm });
  const [productId, setProductId] = useState("");
  const [message, setMessage] = useState("");

  /* ===== helpers ===== */

  const apiBase = form.category
    ? `http://localhost:2000/api/${form.category}`
    : "";

  const handleChange = (e) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value || "",
    }));
  };

  /* ===== category change => reset form ===== */

  useEffect(() => {
    setForm((prev) => ({
      ...emptyForm,
      category: prev.category,
    }));
    setProductId("");
  }, [form.category]);



  const addProduct = async () => {
    try {
      if (!apiBase) return alert("Select category");

      const res = await fetch(apiBase, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message);

      setMessage("✅ Product Added Successfully");
      setForm({ ...emptyForm });
    } catch (err) {
      setMessage("❌ " + err.message);
    }
  };



  const fetchById = async () => {
    try {
      if (!productId || !apiBase) return;

      const res = await fetch(`${apiBase}/${productId}`);
      const data = await res.json();
      if (!res.ok) throw new Error(data.message);

      setForm({
        title: data.title || "",
        description: data.description || "",
        price: data.price || "",
        image: data.image || "",
        category: form.category,
      });

      setMessage("📦 Product Loaded");
    } catch (err) {
      setMessage("❌ " + err.message);
    }
  };

  /* ===== UPDATE ===== */

  const updateProduct = async () => {
    try {
      if (!productId) return alert("Enter Product ID");

      const res = await fetch(`${apiBase}/${productId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message);

      setMessage("✏️ Product Updated Successfully");
    } catch (err) {
      setMessage("❌ " + err.message);
    }
  };


  const deleteProduct = async () => {
    try {
      if (!productId) return alert("Enter Product ID");
      if (!window.confirm("Delete this product?")) return;

      const res = await fetch(`${apiBase}/${productId}`, {
        method: "DELETE",
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message);

      setMessage("🗑️ Product Deleted");
      setForm({ ...emptyForm });
      setProductId("");
    } catch (err) {
      setMessage("❌ " + err.message);
    }
  };
 return (
  <div className="admin-container">
    <div className="admin-card">

      <h1>ADMIN PANEL</h1>
      {message && <p>{message}</p>}

      <select name="category" value={form.category} onChange={handleChange}>
        <option value="">Select Category</option>
        <option value="men">Men</option>
        <option value="women">Women</option>
        <option value="kids">Kids</option>
        <option value="others">Others</option>
      </select>

      <div className="fetch-row">
        <input
          placeholder="Enter Product ID"
          value={productId}
          onChange={(e) => setProductId(e.target.value)}
        />
        <button onClick={fetchById}>FETCH</button>
      </div>

      <input name="title" placeholder="Title" value={form.title} onChange={handleChange} />
      <input name="description" placeholder="Description" value={form.description} onChange={handleChange} />
      <input name="price" placeholder="Price" value={form.price} onChange={handleChange} />
      <input name="image" placeholder="Image URL" value={form.image} onChange={handleChange} />

      <div className="action-buttons">
        <button onClick={addProduct}>ADD</button>
        <button onClick={updateProduct}>UPDATE</button>
        <button className="delete-btn" onClick={deleteProduct}>DELETE</button>
      </div>

      <hr />

      <button className="user-view-btn" onClick={() => navigate("/home")}>
        👤 USER VIEW
      </button>

    </div>
  </div>
);

}
