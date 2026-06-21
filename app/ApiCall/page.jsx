"use client"

import axios from "axios"
import { useEffect, useState } from "react"

const ApiCall = () => {

    const [data, setData] = useState([])
    const [inp,setinp]=useState()
    const [inp1,setinp1]=useState()

    useEffect(() => {
        axios.get("http://localhost:3000/api/users")
            .then((res) => {
                setData(res.data.data)
                console.log(res)
            })
            .catch((err) => console.log(err))
    }, [])


    const addNewUser=()=>{
         axios.post("http://localhost:3000/api/users",{
            name:inp,email:inp1
         })
            .then((res) => {
                setData(res.data.data)
                console.log(res)
            })
            .catch((err) => console.log(err))
    }

    return (
        <>
            <h1>First Backend Api Call</h1>
            <input type="text" placeholder="Enter Name" value={inp} onChange={(e)=>setinp(e.target.value)}  />
            <input type="email" placeholder="Enter Email" value={inp1} onChange={(e)=>setinp1(e.target.value)} />
            <button onClick={()=>addNewUser()}>Add new User</button>

            {
                data.map((v,i)=>{
                    return(
                        <div key={i}>
                        <h1>{v.name}</h1>
                        <h1>{v.email}</h1>

                        </div>
                    )
                })
            }

        </>
    )
}
export default ApiCall