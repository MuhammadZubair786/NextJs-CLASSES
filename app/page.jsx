import Link from "next/link"

const App=()=>{
  return(
    <>
    <h1>Main Page</h1>
    <nav>
      <Link href={"/About"}>About</Link>
      <Link href={"/Contact"}>Contact Page</Link>
      <Link href={"/Contact/UserContact"}>New Contact Page</Link>
      <Link href={"/Students"}>fetch api</Link>
      <Link href={"/ApiCall"}>First Backend Api call</Link>

    </nav>
    </>
  )
}

export default App