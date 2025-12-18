import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import './AddProduct.css';

const AddProduct = () => {
    const [formData, setFormData] = useState({
        name: '',
        price: '',
        description: '',
        category: '',
        image: null
    });
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleFileChange = (e) => {
        setFormData({ ...formData, image: e.target.files[0] });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const data = new FormData();
        data.append('name', formData.name);
        data.append('price', formData.price);
        data.append('description', formData.description);
        data.append('category', formData.category);
        data.append('image', formData.image);

        try {
            await axios.post('http://localhost:5000/api/products', data, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });
            alert('Product Added!');
            navigate('/');
        } catch (err) {
            console.error(err);
            alert('Error adding product');
        }
    };

    return (
        <div className="form-container">
            <h1>Add New Product</h1>
            <form onSubmit={handleSubmit}>
                <input type="text" name="name" placeholder="Product Name" onChange={handleChange} required />
                <input type="number" name="price" placeholder="Price" onChange={handleChange} required />
                <textarea name="description" placeholder="Description" onChange={handleChange} required></textarea>
                <input type="text" name="category" placeholder="Category" onChange={handleChange} />
                <input type="file" name="image" onChange={handleFileChange} required />
                <button type="submit">Upload Product</button>
            </form>
        </div>
    );
};

export default AddProduct;
