"use client"

import { useState } from "react"
import axios from "axios"

const LoginUser = () => {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  const LoginUserfunc = () => {
    let data = JSON.stringify({
      "email": email,
      "password": password
    });

    let config = {
      method: 'post',
      maxBodyLength: Infinity,
      url: 'http://localhost:3000/api/Login',
      headers: {
        'Content-Type': 'application/json'
      },
      data: data
    };

    axios.request(config)
      .then((response) => {
        console.log(JSON.stringify(response.data));
      })
      .catch((error) => {
        console.log(error);
      });

  }

  return (
    <>
      <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
      <input type="text" value={password} onChange={(e) => setPassword(e.target.value)} />
      <button onClick={() => LoginUserfunc()}>LoginUserfunc</button>

    </>
  )
}

export default LoginUser