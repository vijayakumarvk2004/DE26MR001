import { useEffect, useState } from "react"

export default function Fetch(){
    const [data,setData]=useState('')
    const [isLoading,setIsLoading]=useState(true)
    useEffect(()=>{
        setData("From use effect")
        fetch("http://jsonplaceholder.typicode.com/users")
            .then(res=>res.json())
            .then(value=>{
                console.log(value)
                setData(value)
                setIsLoading(false)
            })
            .catch(err=>setData("Error in fetching"))
    },[])
    return <div>
        <h3>Working with backend api calls</h3>
        <h3>Using fetch() function to get the data from backend</h3>
        <table className="table">
            <thead className="table-dark">
                <tr>
                    <th>Name</th>
                    <th>Username</th>
                    <th>Email</th>
                    <th>Mobile</th>
                </tr>
            </thead>
            {isLoading&&
                <div class="spinner-grow text-success" role="status">
                    <span class="sr-only">Loading...</span>
                </div>
            }
            {!isLoading&&<tbody className="table-primary">
                {data.map((user,ind)=>{
                    return <tr key={ind}>
                        <td>{user.name}</td>
                        <td>{user.username}</td>
                        <td>{user.email}</td>
                        <td>{user.phone}</td>
                    </tr>
                })}
            </tbody>}
        </table>
    </div>
}