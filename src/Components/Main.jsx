import React from "react";
import './Main.css';
import { useNavigate } from "react-router-dom";

const Home = () => {
    const navigate = useNavigate();

    const insertUser = () => {
        navigate("/insert");
    };
    const updateUser = () =>{
        navigate("/update");
    };

    const deleteUser = () =>{
        navigate("/delete");
    };
    const retrieveUsers = () =>{
        navigate("/retrieve");
    };

    return (
        <>
            <button onClick={insertUser}>Insert</button>
            <button onClick={updateUser}>Update</button>
            <button onClick={deleteUser}>Delete</button>
            <button onClick={retrieveUsers}>Retrieve</button>

        </>
    );
};

export default Home;
