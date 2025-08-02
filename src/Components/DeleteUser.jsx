import React, { useState } from 'react';
import axios from 'axios';

function DeleteUser() {
    const [id, setId] = useState('');

    const handleDelete = (e) => {
        e.preventDefault();
        axios.delete(`${import.meta.env.VITE_API_URL}/delete/${id}`)
            .then(res => alert(res.data))
            .catch(err => alert("Error deleting user"));
    };

    return (
        <div>
            <h2>Delete User</h2>
            <form onSubmit={handleDelete}>
                <input
                    type="number"
                    placeholder="Enter ID to delete"
                    value={id}
                    onChange={(e) => setId(e.target.value)}
                    required
                />
                <button type="submit">Delete</button>
            </form>
        </div>
    );
}

export default DeleteUser;
