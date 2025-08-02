import React, { useState } from 'react';
import axios from 'axios';

function UpdateUser() {
    const [id, setId] = useState('');
    const [name, setName] = useState('');

    const handleUpdate = (e) => {
        e.preventDefault();
        axios.put(`${import.meta.env.VITE_API_URL}/update/${id}`, { name })
            .then(res => alert(res.data))
            .catch(err => alert("Error updating user"));
    };

    return (
        <div>
            <h2>Update User Name</h2>
            <form onSubmit={handleUpdate}>
                <input
                    type="number"
                    placeholder="Enter User ID"
                    value={id}
                    onChange={(e) => setId(e.target.value)}
                    required
                />
                <br />
                <input
                    type="text"
                    placeholder="Enter New Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                />
                <br />
                <button type="submit">Update</button>
            </form>
        </div>
    );
}

export default UpdateUser;
