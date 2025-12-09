import React, { useEffect, useState } from "react";
const UseEffectComponent=()=>{
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    
    useEffect(() => {
        fetchData();
    }, []);
    
    const fetchData = async () => {
        try {
            const response = await fetch("https://jsonplaceholder.typicode.com/users");
            const data = await response.json();
            setUsers(data);
            setLoading(false);
        } catch (error) {
            console.log("Error:", error);
            setLoading(false);
        }
    };
    
    if (loading) return <h1>Loading...</h1>;
    
    return (
        <div>
            <h1>Users from API</h1>
            <ul>
                {users.map((user) => (
                    <li key={user.id}>{user.name} - {user.email}</li>
                ))}
            </ul>
        </div>
    );
};

export default UseEffectComponent;