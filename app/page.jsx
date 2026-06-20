"use client"

import Header from "./components/Header"
import './app.css'
import { useEffect, useState } from "react"
import Image from "next/image"
import Link from "next/link"


const App = () => {
  let [count, setCount] = useState(0)
  let [arr, setArr] = useState([
    {
      name: "test",
      age: 20
    },
    {
      name: "test",
      age: 20
    },
    {
      name: "test",
      age: 20
    },
    {
      name: "test",
      age: 20
    }
  ])
  useEffect(() => {
    alert("test")
  }, [])

  return (
    <>
      <h1 style={{ color: "red" }}>Hello user</h1>
      <p className="new">Lorem ipsum dolor sit amet consectetur adipisicing elit. Numquam accusantium labore atque vero. Aliquam ipsam tempore sint totam quia perspiciatis? Voluptatum commodi unde ea, alias quisquam expedita placeat amet harum!</p>
      <Header />
      <input type="text" />
      {arr.map((v, i) => {
        return (
          <li key={i}>Name :  {v.name} : age : {v.age} </li>


        )
      })}
      <br />
      <br />
      <br />
      <br />
      <br />
      <Image src={"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQP0lpREwbjM5ZFUMrn4mYNnZGdriCPrqawdg_e3BvNCW-oNpNpH7KjJ-19&s=10"}
        width={200}
        alt="test"
        height={200}
      />

      <Image src={"https://cdn.gobankingrates.com/wp-content/uploads/2023/04/dollar-tree-storefront-michigan_iStock-1401244356.jpg?w=675&quality=75&webp=1"}
        width={200}
        height={200}
        alt="test"
      ></Image>

      <Image src={"/assets/images.jfif"} width={200}
        height={200} alt="test"></Image>

        <Link href={"/About"}>About page</Link>
        <Link href={"/Contact"}>Contact page</Link>
        <Link href={"/Contact/UserContact"}>user Contact page</Link>


      
    </>
  )
}
export default App