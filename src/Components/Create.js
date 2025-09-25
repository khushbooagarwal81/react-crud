import React, { useState } from 'react';
import axios from "axios";
import { useNavigate } from 'react-router-dom';

const Create = () => {
    const [name, setName] = useState("")
    const [email, setEmail] = useState("");
    const header = {"Access-Control-Allow-Orign": "*"};
    const history = useNavigate();   

    const handleSubmit = (e) =>{
        e.preventDefault();
        console.log("clicked");
        axios.post('https://68d38fc1214be68f8c664216.mockapi.io/crud_op', {
            name : name, 
            email : email,
            header,
        })
        .then(() => {
            history("/read");
        });
    };
    return (
        <>
        <h2>Create</h2>
        <form>
        <div className="mb-3">
            <label className="form-label">Name</label>
            <input className="form-control" onChange={(e) => setName(e.target.value)}/>
        </div>
        <div className="mb-3">
            <label className="form-label">Email address</label>
            <input type="email" className="form-control" aria-describedby="emailHelp" onChange={(e) => setEmail(e.target.value)} />
        </div>
        <button type="submit" className="btn btn-primary" onClick={handleSubmit}>Submit</button>
        </form>
        </>
    )
}

export default Create;