import axios from 'axios';
import React, { useState } from 'react';

function InsertUser() {
    const [id, setId] = useState('');
    const [name, setName] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        axios.post(`http://ec2-44-247-106-44.us-west-2.compute.amazonaws.com:8080
insert`, {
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
