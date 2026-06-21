"use client"

import axios from "axios"
import Link from "next/link"
import { useEffect,useState } from "react"

const Student = () => {

    const [data, setData] = useState([])

    useEffect(() => {
        ApiFetch()
    }, [])
    const ApiFetch = () => {
        axios.get("https://jsonplaceholder.typicode.com/users")
            .then((json) => {
                setData(json.data)
            })
            .catch((err) => console.log(err))
    }
    return (
        <>
         <h1>Api call</h1>
         {
            data.map((v,i)=>{
                return(
                    <h1 key={i}>Student Name : ${v.name}
                    <button>
                        <Link href={`/Students/${v.id}`}>Details</Link>
                        </button>
                    </h1>

                )
            })
         }
    
        </>
       
    )
}

export default Student

// student =>assignments=>[assid]=>details=>[stdid]
// [stdid]=>id=>12345
// [quizid]=>id=>45678
// student/ass=>pages
// std/quiz/[quiz1] =>pages.jsx=>