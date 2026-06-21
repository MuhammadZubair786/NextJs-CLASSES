"use client"

import axios from "axios"
import { useState, useEffect } from "react"
import { useParams } from "next/navigation"

const StudDetails = () => {
    const { stdid } = useParams()
    console.log( )
    const [stddata, setstdData] = useState()

    useEffect(() => {
        ApiFetch()
    }, [])

    const ApiFetch = () => {
        axios.get(`https://jsonplaceholder.typicode.com/users/${stdid}`)
            .then((json) => {
                setstdData(json.data)
            })
            .catch((err) => console.log(err))
        console.log("test")
    }
    return (
        <>
            <h1>Student Details</h1>
            <h2>{stddata?.name}</h2>
            <h2>{stddata?.email}</h2>
            <h2>{stddata?.phone}</h2>
            <h2>{stddata?.website}</h2>


        </>
    )
}

export default StudDetails