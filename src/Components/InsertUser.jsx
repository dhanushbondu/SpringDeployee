import axios from 'axios';
import React, { useState } from 'react';

function InsertUser() {
    const [id, setId] = useState('');
    const [name, setName] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        axios.post(`${import.meta.env.VITE_API_URL}/insert`, {
            id,
            name
        })
            .then(res => alert(res.data))
            .catch(err => alert("Error"));
    };

    return (
        <div>
            <h2>Insert User</h2>
            <form onSubmit={handleSubmit}>
                <input type="number" placeholder="ID" value={id} onChange={(e) => setId(e.target.value)} required />
                <input type="text" placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} required />
                <button type="submit">Insert</button>
            </form>
        </div>
    );
}

export default InsertUser;
